/**
 * The reminder queue's remembered view: which tab, what search, how old.
 *
 * Stored in localStorage so a clinician who always works the failed tab does not
 * have to re-select it on every visit. Anything read back is untrusted — a
 * hand-edited or stale value must fall back to the default rather than render a
 * broken queue — so validation lives here, pure and testable.
 */

import { QUEUE_STATUSES, MAX_QUEUE_AGE_HOURS, MAX_QUEUE_SEARCH_LENGTH, type QueueStatus } from "./ops-overview";

export type QueueView = {
  status: QueueStatus;
  search: string;
  minAgeHours: number | null;
};

export const DEFAULT_QUEUE_VIEW: QueueView = {
  status: "pending",
  search: "",
  minAgeHours: null,
};

const STATUS_SET = new Set<string>(QUEUE_STATUSES);

/**
 * Validates a value read from storage.
 *
 * Each field is checked independently, so one bad field does not discard the
 * rest of the saved view.
 */
export function parseQueueView(value: unknown): QueueView {
  if (typeof value !== "object" || value === null) return DEFAULT_QUEUE_VIEW;

  const raw = value as Record<string, unknown>;

  const status =
    typeof raw.status === "string" && STATUS_SET.has(raw.status)
      ? (raw.status as QueueStatus)
      : DEFAULT_QUEUE_VIEW.status;

  const search =
    typeof raw.search === "string"
      ? raw.search.replace(/\s+/g, " ").trim().slice(0, MAX_QUEUE_SEARCH_LENGTH)
      : DEFAULT_QUEUE_VIEW.search;

  const age = typeof raw.minAgeHours === "number" ? raw.minAgeHours : null;
  const minAgeHours =
    age !== null && Number.isFinite(age) && age > 0
      ? Math.min(Math.trunc(age), MAX_QUEUE_AGE_HOURS)
      : DEFAULT_QUEUE_VIEW.minAgeHours;

  return { status, search, minAgeHours };
}
