/**
 * Bounded change history for a staff account.
 *
 * The global audit trail answers "what happened across the clinic"; this answers
 * "what has happened to *this* account". Pure functions only — no database, no
 * React — so the rules (shape, cap, ordering) are unit-testable.
 */

/** Kinds of account change recorded against a staff row. */
export const STAFF_EVENT_ACTIONS = [
  "account_created",
  "account_enabled",
  "account_disabled",
  "password_reset",
] as const;

export type StaffEventAction = (typeof STAFF_EVENT_ACTIONS)[number];

export type StaffEventEntry = {
  at: string;
  action: StaffEventAction;
  actor: string;
  /** Free-text context; never contains a password. */
  detail?: string | null;
};

/** How many entries are kept per account. */
export const MAX_STAFF_EVENTS = 10;

const ACTION_SET = new Set<string>(STAFF_EVENT_ACTIONS);

export function isStaffEventAction(value: unknown): value is StaffEventAction {
  return typeof value === "string" && ACTION_SET.has(value);
}

function isStaffEventEntry(value: unknown): value is StaffEventEntry {
  if (typeof value !== "object" || value === null) return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.at === "string" &&
    entry.at.length > 0 &&
    isStaffEventAction(entry.action) &&
    typeof entry.actor === "string" &&
    entry.actor.length > 0 &&
    (entry.detail === undefined || entry.detail === null || typeof entry.detail === "string")
  );
}

/**
 * Defensive read of the stored JSONB history: malformed entries are dropped
 * rather than rendered, and only the most recent `MAX_STAFF_EVENTS` are kept.
 */
export function parseStaffEvents(value: unknown): StaffEventEntry[] {
  if (!Array.isArray(value)) return [];
  const entries = value.filter(isStaffEventEntry);
  return entries.length > MAX_STAFF_EVENTS ? entries.slice(-MAX_STAFF_EVENTS) : entries;
}

/** Appends one entry, keeping only the most recent `max`. */
export function appendStaffEvent(
  existing: unknown,
  entry: StaffEventEntry,
  max: number = MAX_STAFF_EVENTS,
): StaffEventEntry[] {
  if (!isStaffEventEntry(entry)) return parseStaffEvents(existing);
  const history = [...parseStaffEvents(existing), entry];
  return history.length > max ? history.slice(-max) : history;
}

/**
 * The most recent entry, or null when the account has no history yet.
 *
 * `parseStaffEvents` keeps entries oldest-first, so the newest one is last.
 */
export function latestStaffEvent(events: readonly StaffEventEntry[]): StaffEventEntry | null {
  return events.length > 0 ? (events[events.length - 1] as StaffEventEntry) : null;
}

/**
 * The one wording both surfaces use for an account change.
 *
 * The global audit feed and the per-account history describe the same events, so
 * they must read the same sentence. The actor keeps its own field rather than
 * being repeated inside the detail, and nothing here ever contains a password.
 */
export function staffEventDetail(
  action: StaffEventAction,
  role?: string | null,
): string | null {
  switch (action) {
    case "account_created":
      return role ? `role ${role}` : null;
    case "account_enabled":
      return "access restored";
    case "account_disabled":
      return "access revoked";
    case "password_reset":
      return "password replaced; existing sessions revoked";
    default:
      return null;
  }
}
