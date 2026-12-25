import { sql } from "drizzle-orm";

import { getDb } from "@/db";
import { isAdminConfigured } from "@/lib/admin-auth";
import { classifyDbError, dbProviderHint } from "@/lib/db-errors";
import { alertChannelsConfigured } from "@/lib/lead-alert";

export const dynamic = "force-dynamic";

/**
 * Public uptime probe.
 *
 * Reports booleans only — never tokens, chat ids, webhook URLs or the database
 * connection string. Uptime monitors assert on `ok: true`.
 */
export async function GET() {
  const alerts = alertChannelsConfigured();
  const config = {
    auth: isAdminConfigured(),
    siteUrl: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
    commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
  };

  try {
    await getDb().execute(sql`select 1`);
    return Response.json({ ok: true, db: "up", alerts, config });
  } catch (e) {
    // `db` is a coarse failure class only (never the driver message — it can
    // contain the connection host/user). Uptime monitors assert on "ok":true.
    return Response.json(
      {
        ok: false,
        db: classifyDbError(e),
        dbProvider: dbProviderHint(process.env.DATABASE_URL),
        alerts,
        config,
      },
      { status: 500 },
    );
  }
}
