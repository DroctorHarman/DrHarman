/**
 * Instant lead alerts — speed-to-lead (< 5 min WhatsApp / < 30 min human callback).
 *
 * Two independent channels, both fire-and-forget, both optional:
 *   1. Telegram (Dr. Harman's choice, 2026-12-13): TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
 *      → https://api.telegram.org/bot<token>/sendMessage (plain-text, safe for all clients).
 *      TELEGRAM_CHAT_ID may be comma-separated ("id1, id2") to fan out to several
 *      of the operator's own chats/devices; each id is delivered independently.
 *   2. Generic JSON webhook: LEAD_WEBHOOK_URL (Make.com / n8n / GHL relay).
 *
 * Runs via `after()` so the patient's response is never delayed or failed by alerts.
 *
 * PHI minimization (non-negotiable): the payload carries appointment logistics
 * ONLY — never the patient's symptom notes. Symptom notes stay in the medical
 * channel (Postgres → /admin), never in notification relays.
 */

export type LeadAlertPayload = {
  type: "appointment";
  reference: string;
  fullName: string;
  phone: string;
  service: string;
  preferredDate: string | null;
  preferredTime: string | null;
  language: string;
  createdAt: string;
  source: string;
};

const TIMEOUT_MS = 4_000;

async function postJson(url: string, body: unknown, headers?: Record<string, string>): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: "no-store",
    });
  } catch {
    // Alert delivery must never surface to the patient or block the booking.
    // The appointment remains visible in /admin regardless.
  } finally {
    clearTimeout(timer);
  }
}

export function alertChannelsConfigured(): { telegram: boolean; webhook: boolean } {
  return {
    telegram: Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID),
    webhook: Boolean(process.env.LEAD_WEBHOOK_URL),
  };
}

function telegramText(p: LeadAlertPayload): string {
  const slot = p.preferredDate
    ? `${p.preferredDate}${p.preferredTime ? ` ${p.preferredTime}` : ""}`
    : "any clinic time";
  // Plain text (no parse_mode) — robust across Telegram clients. Logistics only.
  return [
    "New appointment request — dr-harman.vercel.app",
    `Ref: ${p.reference}`,
    `Name: ${p.fullName}`,
    `Phone: ${p.phone}`,
    `Service: ${p.service}`,
    `Preferred: ${slot}`,
    `Language: ${p.language}`,
    "Open /admin to manage.",
  ].join("\n");
}

export async function notifyNewAppointment(payload: LeadAlertPayload): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const webhook = process.env.LEAD_WEBHOOK_URL;

  const jobs: Promise<void>[] = [];
  if (token && chatId) {
    for (const id of chatId.split(",").map((s) => s.trim()).filter(Boolean)) {
      jobs.push(
        postJson(`https://api.telegram.org/bot${token}/sendMessage`, {
          chat_id: id,
          text: telegramText(payload),
        }),
      );
    }
  }
  if (webhook) {
    jobs.push(postJson(webhook, payload));
  }
  await Promise.all(jobs);
}
