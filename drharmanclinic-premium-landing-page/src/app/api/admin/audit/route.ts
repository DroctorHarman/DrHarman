import { NextResponse } from "next/server";

import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listRecentAudit } from "@/lib/audit";
import {
  auditFilterEntity,
  parseAuditFilter,
  parseAuditQuery,
} from "@/lib/dashboard/audit-filter";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

/** Staff-only operational audit feed for the Settings screen. */
export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: NO_STORE });
  }

  const params = new URL(request.url).searchParams;
  const requested = Number(params.get("limit") ?? "25");
  const limit = Number.isFinite(requested) ? requested : 25;
  const filter = parseAuditFilter(params.get("entity"));
  const search = parseAuditQuery(params.get("q"));
  // Paging back through history; clamped so a query string cannot ask for an
  // absurd scan.
  const requestedOffset = Number(params.get("offset") ?? "0");
  const offset = Number.isFinite(requestedOffset)
    ? Math.min(Math.max(Math.trunc(requestedOffset), 0), 10_000)
    : 0;

  try {
    const events = await listRecentAudit(limit, auditFilterEntity(filter), search, offset);
    return NextResponse.json({ events }, { headers: NO_STORE });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500, headers: NO_STORE });
  }
}
