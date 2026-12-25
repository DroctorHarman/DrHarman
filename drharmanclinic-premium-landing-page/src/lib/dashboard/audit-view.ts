/**
 * The activity feed's remembered view: which entity filter, what search.
 *
 * Same idea as the queue's saved view, and the same rule: anything read back
 * from storage is untrusted, so it is validated field by field here — pure and
 * testable — rather than trusted in the component.
 */

import {
  AUDIT_FILTERS,
  MAX_AUDIT_QUERY_LENGTH,
  parseAuditFilter,
  parseAuditQuery,
  type AuditFilter,
} from "./audit-filter";

export type AuditView = {
  filter: AuditFilter;
  search: string;
};

export const DEFAULT_AUDIT_VIEW: AuditView = {
  filter: "all",
  search: "",
};

const FILTER_SET = new Set<string>(AUDIT_FILTERS);

/**
 * Validates a value read from storage.
 *
 * Each field is checked independently, so one bad field does not discard the
 * rest of the saved view.
 */
export function parseAuditView(value: unknown): AuditView {
  if (typeof value !== "object" || value === null) return DEFAULT_AUDIT_VIEW;

  const raw = value as Record<string, unknown>;

  const filter =
    typeof raw.filter === "string" && FILTER_SET.has(raw.filter)
      ? parseAuditFilter(raw.filter)
      : DEFAULT_AUDIT_VIEW.filter;

  const search =
    typeof raw.search === "string" ? parseAuditQuery(raw.search) : DEFAULT_AUDIT_VIEW.search;

  return { filter, search };
}
