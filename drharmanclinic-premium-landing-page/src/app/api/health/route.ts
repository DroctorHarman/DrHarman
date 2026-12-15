import { getDb } from "@/db";
import { sql } from "drizzle-orm";
import { alertChannelsConfigured } from "@/lib/lead-alert";
import { classifyDbError, dbProviderHint } from "@/lib/db-errors";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await getDb().execute(sql`select 1`);
    return Response.json({ ok: true, db: "up", alerts: alertChannelsConfigured() });
  } catch (e) {
    // `db` is a coarse failure class only (never the driver message — it can
    // contain the connection host/user). Uptime monitors assert on "ok":true.
    return Response.json(
      {
        ok: false,
        db: classifyDbError(e),
        dbProvider: dbProviderHint(process.env.DATABASE_URL),
        alerts: alertChannelsConfigured(),
      },
      { status: 500 },
    );
  }
}
