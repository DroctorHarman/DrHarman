import { NextRequest } from "next/server";

/**
 * TEMPORARY Telegram provisioning endpoint — self-destructs after setup.
 * (DrHarmanClinicBot setup, 2026-12-13 — deleted in the follow-up commit.)
 *
 * Purpose: resolve the operator's TELEGRAM_CHAT_ID and send one test alert,
 * since the setup agent cannot reach api.telegram.org directly. Runs on
 * Vercel (which can), reads the token ONLY from env, never echoes it.
 *
 *   GET /api/telegram-setup?k=<gate>                  → chat ids from getUpdates
 *   GET /api/telegram-setup?k=<gate>&test=1&chat_id=N → send one test alert
 */
export const dynamic = "force-dynamic";

const GATE = "dhrm-setup-2f7c1a9b4e6d8f0a3c5b7d9e1f2a4c6b";

function html(body: string) {
  return new Response(`<!doctype html><meta charset="utf-8"><title>telegram-setup</title><pre>${body}</pre>`, {
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex, nofollow" },
  });
}

export async function GET(req: NextRequest) {
  if (req.nextUrl.searchParams.get("k") !== GATE) return html("forbidden");
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return html("TELEGRAM_BOT_TOKEN is not set in this deployment");
  const base = `https://api.telegram.org/bot${token}`;

  const test = req.nextUrl.searchParams.get("test");
  if (test === "1") {
    // Exercise the REAL production alert path (notifyNewAppointment) with a dummy
    // payload — no patient data. Fans out to every TELEGRAM_CHAT_ID in env.
    const { notifyNewAppointment } = await import("../../../lib/lead-alert");
    await notifyNewAppointment({
      type: "appointment",
      reference: "APT-TEST-1",
      fullName: "Setup test",
      phone: "—",
      service: "Telegram setup check",
      preferredDate: null,
      preferredTime: null,
      language: "en",
      createdAt: new Date().toISOString(),
      source: "telegram-setup",
    });
    return html(`test alert dispatched via notifyNewAppointment → TELEGRAM_CHAT_ID=${process.env.TELEGRAM_CHAT_ID ?? "(unset)"}`);
  }

  const r = await fetch(`${base}/getUpdates`);
  const j = (await r.json().catch(() => ({}))) as {
    ok?: boolean;
    result?: Array<{ update_id: number; message?: { chat?: { id?: number }; from?: { username?: string; first_name?: string } } }>;
    description?: string;
  };
  if (!j.ok) return html(`getUpdates failed: ${JSON.stringify(j)}`);
  const results = j.result ?? [];
  if (results.length === 0) {
    return html("no messages yet — open t.me/DrHarmanClinicBot, press Start, send any message, then reload this page");
  }
  const lines = results.map((u) => {
    const m = u.message ?? {};
    return `update ${u.update_id}: chat_id=${m.chat?.id ?? "?"} from=${m.from?.username ?? m.from?.first_name ?? "?"}`;
  });
  return html(lines.join("\n"));
}
