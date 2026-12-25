import { and, asc, eq, isNotNull, isNull, lt, lte, or, sql } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { patients, reminderOutbox } from "@/db/schema";
import { notifyFollowUpReminder, type FollowUpReminderPayload } from "@/lib/lead-alert";
import { SITE_URL } from "@/lib/seo";
import { appendAttempt, MAX_ATTEMPTS, nextStatus, parsePayload } from "@/lib/reminder-queue";
import { todayInIraq } from "@/lib/validation";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };
const MAX_BATCH = 50;

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

/**
 * Scheduled follow-up reminders (Vercel Cron, daily).
 *
 * Two phases, so an alert-channel outage cannot lose a reminder:
 *   1. enqueue every patient whose follow-up is due (one row per patient+date)
 *   2. drain the outbox — deliver pending rows, retrying until MAX_ATTEMPTS
 *
 * `?dryRun=1` reports the due list and queue depth without sending or writing.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return json({ error: "not_configured" }, 503);
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return json({ error: "unauthorized" }, 401);
  }

  const dryRun = new URL(request.url).searchParams.get("dryRun") === "1";
  const today = todayInIraq();
  const source = SITE_URL.replace(/^https?:\/\//, "");

  try {
    const due = await getDb()
      .select({
        id: patients.id,
        patientRef: patients.patientRef,
        name: patients.name,
        phone: patients.phone,
        followUpDateKey: patients.followUpDateKey,
      })
      .from(patients)
      .where(
        and(
          eq(patients.reminderEnabled, true),
          isNotNull(patients.followUpDateKey),
          lte(patients.followUpDateKey, today),
          or(
            isNull(patients.reminderSentAt),
            sql`${patients.reminderSentAt}::date < ${patients.followUpDateKey}::date`,
          ),
        ),
      )
      .orderBy(asc(patients.followUpDateKey))
      .limit(MAX_BATCH);

    // Dry run: report only — no enqueue, no send, no stamp.
    if (dryRun) {
      const queued = await getDb()
        .select({ id: reminderOutbox.id })
        .from(reminderOutbox)
        .where(eq(reminderOutbox.status, "pending"))
        .limit(MAX_BATCH);
      return json({
        ok: true,
        dryRun: true,
        due: due.length,
        pending: queued.length,
        patients: due.map((row) => ({ ref: row.patientRef, due: row.followUpDateKey })),
      });
    }

    // Phase 1 — enqueue. The unique (patient_id, due_date) index makes re-runs idempotent.
    for (const row of due) {
      const dueDate = row.followUpDateKey ?? today;
      const payload: FollowUpReminderPayload = {
        type: "follow_up",
        reference: `FU-${row.id}`,
        patientRef: row.patientRef,
        fullName: row.name,
        phone: row.phone,
        dueDate,
        createdAt: new Date().toISOString(),
        source,
      };
      await getDb()
        .insert(reminderOutbox)
        .values({
          patientId: row.id,
          patientRef: row.patientRef,
          dueDate,
          payload: payload as unknown as Record<string, unknown>,
          status: "pending",
          attempts: 0,
        })
        .onConflictDoNothing();
    }

    // Phase 2 — drain.
    const pending = await getDb()
      .select()
      .from(reminderOutbox)
      .where(
        and(eq(reminderOutbox.status, "pending"), lt(reminderOutbox.attempts, MAX_ATTEMPTS)),
      )
      .orderBy(asc(reminderOutbox.createdAt))
      .limit(MAX_BATCH);

    let sent = 0;
    let failed = 0;

    for (const item of pending) {
      const payload = parsePayload(item.payload);
      const delivered = payload ? await notifyFollowUpReminder(payload) : false;
      const status = nextStatus(delivered, item.attempts);
      const error = delivered ? null : payload ? "delivery failed" : "invalid payload";

      await getDb()
        .update(reminderOutbox)
        .set({
          status,
          attempts: item.attempts + 1,
          lastError: error,
          sentAt: delivered ? new Date() : null,
          // Bounded history so the operations page can show every attempt.
          attemptsLog: appendAttempt(item.attemptsLog, {
            at: new Date().toISOString(),
            ok: delivered,
            error,
          }),
        })
        .where(eq(reminderOutbox.id, item.id));

      if (delivered) {
        await getDb()
          .update(patients)
          .set({ reminderSentAt: new Date() })
          .where(eq(patients.id, item.patientId));
        sent += 1;
      } else {
        failed += 1;
      }
    }

    return json({ ok: failed === 0, due: due.length, sent, failed });
  } catch {
    return json({ error: "server_error" }, 500);
  }
}
