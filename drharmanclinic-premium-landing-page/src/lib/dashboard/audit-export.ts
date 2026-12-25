/**
 * CSV export of the operational audit trail.
 *
 * Pure string building — the caller owns the download — so the exact bytes are
 * unit-testable. Timestamps are written on the clinic's wall clock, because a
 * spreadsheet opened in another time zone must not silently re-date the trail.
 */

import { csvDocument, csvFilename, slugify, type CsvValue } from "./csv";
import { formatIraqStamp } from "./clinic-hours";

export type AuditExportRow = {
  createdAt: string;
  entityType: string;
  entityRef: string;
  action: string;
  detail?: string | null;
  actor?: string | null;
};

export const AUDIT_EXPORT_HEADER = [
  "When (Iraq time)",
  "Entity",
  "Reference",
  "Action",
  "Detail",
  "Actor",
] as const;

/** Rows fetched per request while paging through the trail. */
export const AUDIT_EXPORT_PAGE_SIZE = 100;

/**
 * Ceiling on one export, so a very long trail cannot turn into an unbounded
 * request storm. The confirmation says when the ceiling was reached.
 */
export const AUDIT_EXPORT_MAX_ROWS = 1000;

export function auditCsv(rows: readonly AuditExportRow[]): string {
  return csvDocument(
    AUDIT_EXPORT_HEADER,
    rows.map((row) => [
      formatIraqStamp(row.createdAt) ?? "",
      row.entityType,
      row.entityRef,
      row.action,
      row.detail ?? "",
      row.actor ?? "",
    ] satisfies CsvValue[]),
  );
}

export type AuditExportName = {
  /** The active entity filter, or "all". */
  filter?: string | null;
  /** The active search term, if any. */
  search?: string | null;
};

/**
 * `audit-trail-2026-12-24-case-pt-4821.csv` — the clinic's day, plus whatever
 * narrowed the export, so two files from the same day are distinguishable.
 */
export function auditExportFilename(dateKey: string, name: AuditExportName = {}): string {
  return csvFilename("audit-trail", dateKey, [
    name.filter && name.filter !== "all" ? name.filter : null,
    name.search ? slugify(name.search) : null,
  ]);
}
