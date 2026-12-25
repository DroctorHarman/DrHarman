/**
 * Filter vocabulary for the operational audit feed.
 *
 * Pure and dependency-free so the route, the settings UI and the tests all
 * share one definition of which entity types exist and what they are called.
 */

import type { AuditEntity } from "@/lib/audit";

export const AUDIT_FILTERS = ["all", "appointment", "case", "patient", "staff", "reminder"] as const;

export type AuditFilter = (typeof AUDIT_FILTERS)[number];

export const AUDIT_FILTER_LABELS: Record<AuditFilter, string> = {
  all: "All",
  appointment: "Appointments",
  case: "Cases",
  patient: "Patients",
  staff: "Staff",
  reminder: "Reminders",
};

/** Narrows an untrusted query value to a known filter, defaulting to `all`. */
export function parseAuditFilter(value: string | null | undefined): AuditFilter {
  if (!value) return "all";
  const normalised = value.trim().toLowerCase();
  return (AUDIT_FILTERS as readonly string[]).includes(normalised)
    ? (normalised as AuditFilter)
    : "all";
}

/** Longest free-text search the feed will accept. */
export const MAX_AUDIT_QUERY_LENGTH = 60;

/**
 * Narrows an untrusted search box value to something safe to match on.
 *
 * Trims, collapses internal whitespace and caps the length so a pasted novel
 * cannot become an unbounded scan. An empty result means "no search".
 */
export function parseAuditQuery(value: string | null | undefined): string {
  if (!value) return "";
  const trimmed = value.replace(/\s+/g, " ").trim();
  return trimmed.slice(0, MAX_AUDIT_QUERY_LENGTH);
}

/** The database value to filter on, or undefined for "everything". */
export function auditFilterEntity(filter: AuditFilter): AuditEntity | undefined {
  return filter === "all" ? undefined : filter;
}
