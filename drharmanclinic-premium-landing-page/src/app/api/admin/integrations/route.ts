import { NextResponse } from "next/server";

import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import { alertChannelsConfigured } from "@/lib/lead-alert";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

/**
 * Non-secret integration status for the Settings screen.
 *
 * Returns booleans only — never tokens, chat ids, webhook URLs or the database
 * connection string. When the dashboard is open in demo mode (no admin password
 * configured) the status is readable so the preview can show it; otherwise the
 * staff session is required, matching the dashboard's own guard.
 */
export async function GET() {
  if (isAdminConfigured() && !(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: NO_STORE });
  }

  const channels = alertChannelsConfigured();

  return NextResponse.json(
    {
      database: Boolean(process.env.DATABASE_URL),
      telegram: channels.telegram,
      webhook: channels.webhook,
      adminAuth: isAdminConfigured(),
      siteUrl: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
    },
    { headers: NO_STORE },
  );
}
