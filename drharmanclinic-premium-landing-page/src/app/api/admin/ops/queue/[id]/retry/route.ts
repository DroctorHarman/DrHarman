import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { reminderOutbox } from "@/db/schema";
import { getStaffSession } from "@/lib/admin-auth";
import { recordAudit } from "@/lib/audit";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

/**
 * Re-queues a failed reminder so the next cron run delivers it again.
 *
 * Only `failed` rows can be retried: a `pending` row is already queued and a
 * `sent` row was delivered. The conditional update keeps two staff members from
 * double-submitting the same row.
 */
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getStaffSession();
  if (!session) return json({ error: "unauthorized" }, 401);

  const { id } = await params;
  if (!/^\d+$/.test(id) || Number(id) <= 0) {
    return json({ error: "invalid_id" }, 400);
  }
  const targetId = Number(id);

  try {
    const db = getDb();
    const [row] = await db
      .update(reminderOutbox)
      .set({ status: "pending", attempts: 0, lastError: null })
      .where(and(eq(reminderOutbox.id, targetId), eq(reminderOutbox.status, "failed")))
      .returning({ id: reminderOutbox.id, patientRef: reminderOutbox.patientRef });

    if (!row) {
      const [existing] = await db
        .select({ status: reminderOutbox.status })
        .from(reminderOutbox)
        .where(eq(reminderOutbox.id, targetId))
        .limit(1);
      if (!existing) return json({ error: "not_found" }, 404);
      return json({ error: "not_retryable", status: existing.status }, 409);
    }

    await recordAudit({
      entityType: "reminder",
      entityId: row.id,
      entityRef: row.patientRef,
      action: "reminder_requeued",
      detail: `re-queued by ${session.username}`,
      actor: session.username,
    });

    return json({ ok: true, id: row.id, patientRef: row.patientRef, status: "pending" });
  } catch {
    return json({ error: "server_error" }, 500);
  }
}
