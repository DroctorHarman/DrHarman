import type { FollowUpReminderPayload } from "./lead-alert";

/**
 * Pure helpers for the follow-up reminder outbox.
 *
 * The outbox exists so a Telegram/webhook outage at cron time cannot lose a
 * reminder: failed deliveries stay queued and are retried on the next run,
 * up to MAX_ATTEMPTS.
 */

export const MAX_ATTEMPTS = 5;

export const OUTBOX_STATUSES = ["pending", "sent", "failed"] as const;
export type OutboxStatus = (typeof OUTBOX_STATUSES)[number];

export type OutboxRow = {
  id: number;
  patientId: number;
  patientRef: string;
  dueDate: string;
  payload: unknown;
  status: string;
  attempts: number;
  lastError: string | null;
  createdAt: string | Date;
  sentAt: string | Date | null;
};

/** Defensive parse of the stored JSONB payload. */
export function parsePayload(payload: unknown): FollowUpReminderPayload | null {
  if (typeof payload !== "object" || payload === null) return null;
  const candidate = payload as Record<string, unknown>;
  if (candidate.type !== "follow_up") return null;

  const required = ["reference", "patientRef", "fullName", "phone", "dueDate"] as const;
  for (const key of required) {
    if (typeof candidate[key] !== "string" || candidate[key].length === 0) return null;
  }

  return {
    type: "follow_up",
    reference: String(candidate.reference),
    patientRef: String(candidate.patientRef),
    fullName: String(candidate.fullName),
    phone: String(candidate.phone),
    dueDate: String(candidate.dueDate),
    createdAt:
      typeof candidate.createdAt === "string" ? candidate.createdAt : new Date().toISOString(),
    source: typeof candidate.source === "string" ? candidate.source : "clinic",
  };
}

export function isRetryable(row: { status: string; attempts: number }): boolean {
  return row.status === "pending" && row.attempts < MAX_ATTEMPTS;
}

/** Status after one delivery attempt. */
export function nextStatus(delivered: boolean, attemptsBefore: number): OutboxStatus {
  if (delivered) return "sent";
  return attemptsBefore + 1 >= MAX_ATTEMPTS ? "failed" : "pending";
}

export function summarise(rows: readonly { status: string }[]): {
  pending: number;
  sent: number;
  failed: number;
} {
  return rows.reduce(
    (totals, row) => {
      if (row.status === "sent") totals.sent += 1;
      else if (row.status === "failed") totals.failed += 1;
      else totals.pending += 1;
      return totals;
    },
    { pending: 0, sent: 0, failed: 0 },
  );
}

/**
 * One delivery attempt.
 *
 * `ok` is true when the alert channel accepted the message; `error` carries the
 * human-readable reason otherwise. The list is bounded so a flapping channel
 * cannot grow the column without limit.
 */
export type AttemptEntry = {
  at: string;
  ok: boolean;
  error: string | null;
};

/** How many attempts are kept per reminder. */
export const MAX_ATTEMPT_LOG = 5;

function isAttemptEntry(value: unknown): value is AttemptEntry {
  if (typeof value !== "object" || value === null) return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.at === "string" &&
    entry.at.length > 0 &&
    typeof entry.ok === "boolean" &&
    (entry.error === null || typeof entry.error === "string")
  );
}

/**
 * Defensive read of the stored JSONB history: anything malformed is dropped
 * rather than rendered, and the list is capped to the most recent entries.
 */
export function parseAttemptsLog(value: unknown): AttemptEntry[] {
  if (!Array.isArray(value)) return [];
  const entries = value.filter(isAttemptEntry);
  return entries.length > MAX_ATTEMPT_LOG ? entries.slice(-MAX_ATTEMPT_LOG) : entries;
}

/** Appends one attempt, keeping only the most recent `max` entries. */
export function appendAttempt(
  existing: unknown,
  entry: AttemptEntry,
  max: number = MAX_ATTEMPT_LOG,
): AttemptEntry[] {
  const history = [...parseAttemptsLog(existing), entry];
  return history.length > max ? history.slice(-max) : history;
}
