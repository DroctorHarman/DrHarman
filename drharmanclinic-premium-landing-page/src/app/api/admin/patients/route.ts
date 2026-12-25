import { asc } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { patients } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

/** Staff-only patient directory read for /patients. */
export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: NO_STORE });
  }

  try {
    const rows = await getDb()
      .select()
      .from(patients)
      .orderBy(asc(patients.followUpDateKey))
      .limit(300);
    return NextResponse.json({ patients: rows }, { headers: NO_STORE });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500, headers: NO_STORE });
  }
}
