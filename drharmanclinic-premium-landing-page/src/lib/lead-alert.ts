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

import { SITE_URL } from "@/lib/seo";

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

async function postJson(url: string, body: unknown, headers?: Record<string, string>): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: "no-store",
    });
    return res.ok;
  } catch {
    // Alert delivery must never surface to the patient or block the booking.
    return false;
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
    `New appointment request — ${SITE_URL.replace(/^https?:\/\//, "")}`,
    `Ref: ${p.reference}`,
    `Name: ${p.fullName}`,
    `Phone: ${p.phone}`,
    `Service: ${p.service}`,
    `Preferred: ${slot}`,
    `Language: ${p.language}`,
    "Open /admin to manage.",
  ].join("\n");
}

/**
 * Contact-message alert — same PHI minimization as appointments: logistics
 * ONLY (name + contact channel), NEVER the free-text message body.
 */
export type LeadMessageAlertPayload = {
  type: "message";
  reference: string;
  fullName: string;
  contact: string;
  createdAt: string;
  source: string;
  /** True when the text could NOT be stored (DB outage) — clinic must call back. */
  degraded?: boolean;
};

function messageTelegramText(p: LeadMessageAlertPayload): string {
  // Plain text (no parse_mode) — logistics only, never the message body.
  return [
    `New contact message — ${p.source}`,
    `Ref: ${p.reference}`,
    `Name: ${p.fullName}`,
    `Contact: ${p.contact}`,
    p.degraded
      ? "⚠ NOT saved to database — please call the patient back for the message."
      : "Message saved — open /admin to read it.",
  ].join("\n");
}

async function deliverAlert(text: string, payload: unknown): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const webhook = process.env.LEAD_WEBHOOK_URL;

  const jobs: Promise<boolean>[] = [];
  if (token && chatId) {
    for (const id of chatId.split(",").map((s) => s.trim()).filter(Boolean)) {
      jobs.push(
        postJson(`https://api.telegram.org/bot${token}/sendMessage`, {
          chat_id: id,
          text,
        }),
      );
    }
  }
  if (webhook) {
    jobs.push(postJson(webhook, payload));
  }
  const results = await Promise.all(jobs);
  return results.some(Boolean);
}

/**
 * Returns true when at least one alert channel accepted the payload — the
 * degraded (DB-down) booking path uses this to prove the lead was captured
 * before acknowledging the patient's request.
 */
export async function notifyNewAppointment(payload: LeadAlertPayload): Promise<boolean> {
  return deliverAlert(telegramText(payload), payload);
}

/**
 * Returns true when at least one alert channel accepted the message alert —
 * the degraded (DB-down) contact path uses this the same way.
 */
export async function notifyNewMessage(payload: LeadMessageAlertPayload): Promise<boolean> {
  return deliverAlert(messageTelegramText(payload), payload);
}

/**
 * Follow-up reminder alert — sent by the scheduled cron route when a patient's
 * follow-up date is due. Carries the callback essentials (name + phone) that
 * the clinic needs to act, and never the clinical note.
 */
export type FollowUpReminderPayload = {
  type: "follow_up";
  reference: string;
  patientRef: string;
  fullName: string;
  phone: string;
  dueDate: string;
  createdAt: string;
  source: string;
};

function followUpTelegramText(p: FollowUpReminderPayload): string {
  // Plain text, callback essentials only.
  return [
    `Follow-up due — ${p.source}`,
    `Ref: ${p.reference}`,
    `Patient: ${p.fullName} (${p.patientRef})`,
    `Phone: ${p.phone}`,
    `Due: ${p.dueDate}`,
    "Open /patients to log the call.",
  ].join("\n");
}

export async function notifyFollowUpReminder(payload: FollowUpReminderPayload): Promise<boolean> {
  return deliverAlert(followUpTelegramText(payload), payload);
}
