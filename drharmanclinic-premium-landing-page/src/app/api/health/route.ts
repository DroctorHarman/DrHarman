import { getDb } from "@/db";
import { sql } from "drizzle-orm";
import { alertChannelsConfigured } from "@/lib/lead-alert";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await getDb().execute(sql`select 1`);
    return Response.json({ ok: true, alerts: alertChannelsConfigured() });
  } catch {
    return Response.json({ ok: false, alerts: alertChannelsConfigured() }, { status: 500 });
  }
}
