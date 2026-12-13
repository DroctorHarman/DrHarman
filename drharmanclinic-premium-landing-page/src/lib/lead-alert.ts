/**
 * Instant lead alerts — speed-to-lead (< 5 min WhatsApp / < 30 min human callback).
 *
 * Fires a JSON POST to LEAD_WEBHOOK_URL (Make.com / n8n / GHL / Telegram bot relay)
 * after a successful appointment insert. Runs via `after()` so the patient's
 * response is never delayed or failed by the alert channel.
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

export async function notifyNewAppointment(payload: LeadAlertPayload): Promise<void> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return; // Not configured yet — booking still succeeds silently.

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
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
