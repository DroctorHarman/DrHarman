/**
 * Where an audit row's subject actually lives.
 *
 * The trail names entities by reference (`PT-4821`, `SG-201`) but does not carry
 * a row id, so the link is a search rather than a record URL: each destination
 * page reads `?q=` and opens with that reference in its filter. That keeps the
 * link useful even when the record has moved between views.
 *
 * Pure, so the mapping is testable without a router.
 */

import type { AuditFilter } from "./audit-filter";

/** Pages that accept a `?q=` reference filter. */
const SEARCHABLE_PAGES: Partial<Record<AuditFilter, string>> = {
  appointment: "/appointments",
  patient: "/patients",
  case: "/procedures",
};

/** Destinations that have no per-record view of their own. */
const FIXED_PAGES: Partial<Record<AuditFilter, string>> = {
  reminder: "/ops",
  staff: "/settings",
};

/**
 * The href for an audit row's subject, or null when it has nowhere to go.
 *
 * `entityType` comes from the database and is untrusted, so anything unrecognised
 * returns null rather than building a link to a page that does not exist.
 */
export function entityHref(entityType: string, entityRef: string): string | null {
  const type = entityType.trim().toLowerCase() as AuditFilter;

  const searchable = SEARCHABLE_PAGES[type];
  if (searchable) {
    const ref = entityRef.trim();
    return ref ? `${searchable}?q=${encodeURIComponent(ref)}` : searchable;
  }

  return FIXED_PAGES[type] ?? null;
}

/** Short wording for the link's accessible name. */
export function entityLinkLabel(entityType: string, entityRef: string): string {
  return `Open ${entityRef} in ${entityPageName(entityType)}`;
}

function entityPageName(entityType: string): string {
  switch (entityType.trim().toLowerCase()) {
    case "appointment":
      return "appointments";
    case "patient":
      return "the patient directory";
    case "case":
      return "the procedure registry";
    case "reminder":
      return "the reminder queue";
    case "staff":
      return "settings";
    default:
      return "the dashboard";
  }
}
