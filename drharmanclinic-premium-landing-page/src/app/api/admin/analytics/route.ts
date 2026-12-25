import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { appointments, surgicalCases } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { buildLiveAnalytics } from "@/lib/dashboard/analytics-aggregate";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

/**
 * Staff-only analytics aggregation for /conditions.
 *
 * Reads only aggregate columns (`service`, `pipeline_stage`, `created_at`,
 * `procedure`) — never names, phones or notes — and returns the same shape the
 * demo dataset uses so the page renders either source.
 */
export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: NO_STORE });
  }

  try {
    const [appointmentRows, caseRows] = await Promise.all([
      getDb()
        .select({
          service: appointments.service,
          pipelineStage: appointments.pipelineStage,
          createdAt: appointments.createdAt,
        })
        .from(appointments)
        .limit(2000),
      getDb().select({ procedure: surgicalCases.procedure }).from(surgicalCases).limit(2000),
    ]);

    const analytics = buildLiveAnalytics({ appointments: appointmentRows, cases: caseRows });
    return NextResponse.json({ analytics, live: true }, { headers: NO_STORE });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500, headers: NO_STORE });
  }
}
