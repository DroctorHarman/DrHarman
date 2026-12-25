import { asc } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { appointments, reminderOutbox, surgicalCases } from "@/db/schema";
import { getStaffSession } from "@/lib/admin-auth";
import {
  buildOpsOverview,
  type OpsCaseRow,
  type OpsOutboxRow,
  type OpsRequestRow,
} from "@/lib/dashboard/ops-overview";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };
const LIMIT = 1000;

/**
 * Staff-only operations summary.
 *
 * Deliberately counts and ages only — no patient names, phones or notes — so the
 * page can be shown on a wide screen in a shared clinic room without exposing
 * identifying detail. Detail lives behind /appointments and /procedures.
 */
export async function GET() {
  const session = await getStaffSession();
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: NO_STORE });
  }

  try {
    const db = getDb();
    const [requestRows, caseRows, outboxRows] = await Promise.all([
      db
        .select({ status: appointments.pipelineStage, createdAt: appointments.createdAt })
        .from(appointments)
        .limit(LIMIT),
      db
        .select({ followUpDate: surgicalCases.followUpDate, stageFollowUp: surgicalCases.stageFollowUp })
        .from(surgicalCases)
        .limit(LIMIT),
      db
        .select({ status: reminderOutbox.status, attempts: reminderOutbox.attempts, createdAt: reminderOutbox.createdAt })
        .from(reminderOutbox)
        .orderBy(asc(reminderOutbox.createdAt))
        .limit(LIMIT),
    ]);

    const overview = buildOpsOverview({
      requests: requestRows as OpsRequestRow[],
      cases: caseRows as OpsCaseRow[],
      outbox: outboxRows as OpsOutboxRow[],
    });

    return NextResponse.json(overview, { headers: NO_STORE });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500, headers: NO_STORE });
  }
}
