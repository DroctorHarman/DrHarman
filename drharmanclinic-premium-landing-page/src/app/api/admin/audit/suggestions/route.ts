import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { auditEvents } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  AUDIT_SUGGESTION_SCAN,
  collectSuggestions,
} from "@/lib/dashboard/audit-suggestions";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

/**
 * Autocomplete values for the audit search box.
 *
 * Reads the newest slice of the trail and returns the references and actors
 * that actually appear in it — never patient names, phones or notes, which are
 * not columns this query selects.
 */
export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: NO_STORE });
  }

  try {
    const rows = await getDb()
      .select({ entityRef: auditEvents.entityRef, actor: auditEvents.actor })
      .from(auditEvents)
      .orderBy(desc(auditEvents.createdAt))
      .limit(AUDIT_SUGGESTION_SCAN);

    return NextResponse.json(collectSuggestions(rows), { headers: NO_STORE });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500, headers: NO_STORE });
  }
}
