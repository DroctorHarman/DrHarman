import { and, asc, desc, eq, ilike, lt, sql } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { reminderOutbox } from "@/db/schema";
import { getStaffSession } from "@/lib/admin-auth";
import { parseQueueQuery, queueOffset, type QueueStatus } from "@/lib/dashboard/ops-overview";
import { parseAttemptsLog, type AttemptEntry } from "@/lib/reminder-queue";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };
const MAX_ERROR_LENGTH = 160;

/** Rows returned to the client: references, dates and delivery state only. */
export type QueueRow = {
  id: number;
  patientRef: string;
  dueDate: string;
  status: string;
  attempts: number;
  lastError: string | null;
  /** Bounded delivery-attempt history, newest last. */
  attemptLog: AttemptEntry[];
  createdAt: string;
  sentAt: string | null;
};

function truncate(value: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (trimmed.length <= MAX_ERROR_LENGTH) return trimmed;
  return `${trimmed.slice(0, MAX_ERROR_LENGTH - 1)}…`;
}

/**
 * Paginated reminder queue for the operations page.
 *
 * `?status=pending|failed|sent&page=&pageSize=&q=&minAgeHours=`. Deliberately omits patient
 * names, phones and the stored payload — the row carries just enough to
 * identify the reminder and, via `patientRef`, link through to the patient.
 */
export async function GET(request: Request) {
  const session = await getStaffSession();
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: NO_STORE });
  }

  const query = parseQueueQuery(request.url);
  const status: QueueStatus = query.status;

  try {
    const db = getDb();
    const conditions = [eq(reminderOutbox.status, status)];

    if (query.search) {
      // LIKE wildcards in a reference are data, not syntax.
      const pattern = `%${query.search.replace(/[\\%_]/g, (character) => `\\${character}`)}%`;
      conditions.push(ilike(reminderOutbox.patientRef, pattern));
    }

    if (query.minAgeHours !== null) {
      conditions.push(
        lt(reminderOutbox.createdAt, new Date(Date.now() - query.minAgeHours * 3_600_000)),
      );
    }

    const where = and(...conditions);

    const [countRow] = await db
      .select({ total: sql<number>`count(*)::int` })
      .from(reminderOutbox)
      .where(where);

    const total = countRow?.total ?? 0;
    // Pending/failed: oldest first (most overdue at the top).
    // Sent: newest first.
    const order = status === "sent" ? desc(reminderOutbox.sentAt) : asc(reminderOutbox.createdAt);

    const rows = await db
      .select({
        id: reminderOutbox.id,
        patientRef: reminderOutbox.patientRef,
        dueDate: reminderOutbox.dueDate,
        status: reminderOutbox.status,
        attempts: reminderOutbox.attempts,
        lastError: reminderOutbox.lastError,
        attemptsLog: reminderOutbox.attemptsLog,
        createdAt: reminderOutbox.createdAt,
        sentAt: reminderOutbox.sentAt,
      })
      .from(reminderOutbox)
      .where(where)
      .orderBy(order)
      .limit(query.pageSize)
      .offset(queueOffset(query));

    const payload: QueueRow[] = rows.map((row) => ({
      id: row.id,
      patientRef: row.patientRef,
      dueDate: row.dueDate,
      status: row.status,
      attempts: row.attempts,
      lastError: truncate(row.lastError),
      attemptLog: parseAttemptsLog(row.attemptsLog).map((entry) => ({
        at: entry.at,
        ok: entry.ok,
        error: truncate(entry.error),
      })),
      createdAt: new Date(row.createdAt).toISOString(),
      sentAt: row.sentAt ? new Date(row.sentAt).toISOString() : null,
    }));

    return NextResponse.json(
      {
        status,
        page: query.page,
        pageSize: query.pageSize,
        // Echoed back so the client can show which filters are in force.
        search: query.search,
        minAgeHours: query.minAgeHours,
        total,
        rows: payload,
      },
      { headers: NO_STORE },
    );
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500, headers: NO_STORE });
  }
}
