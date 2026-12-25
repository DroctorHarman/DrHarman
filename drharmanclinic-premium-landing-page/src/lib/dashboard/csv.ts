/**
 * One CSV writer for every export in the dashboard.
 *
 * Five places used to carry their own copy of the quoting rule; a fix in one
 * (say, escaping a formula-leading cell) would silently miss the others. These
 * are the only copies now.
 *
 * Pure string building — the caller owns the download — so the exact bytes are
 * unit-testable.
 */

/** A value that can go in a cell. */
export type CsvValue = string | number | null | undefined;

/**
 * Quotes one cell: wrapped in double quotes, with inner quotes doubled, so a
 * comma or newline in the value can never split the row apart.
 */
export function csvCell(value: CsvValue): string {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

/**
 * A full document: header row, then one line per row.
 *
 * Returns just the header when there are no rows, so an empty export is still a
 * readable file rather than an empty download.
 */
export function csvDocument(
  header: readonly string[],
  rows: ReadonlyArray<readonly CsvValue[]>,
): string {
  return [header.map(csvCell).join(","), ...rows.map((row) => row.map(csvCell).join(","))].join("\n");
}

/** Slugs a value for a filename: lowercase, dashes, no punctuation. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
}

/**
 * `audit-trail-2026-12-24-case-pt-4821.csv` — a prefix, the clinic's day, then
 * whatever narrowed the export. Blank parts are dropped, so the name never
 * grows a stray dash.
 */
export function csvFilename(
  prefix: string,
  dateKey: string,
  parts: ReadonlyArray<string | null | undefined> = [],
): string {
  const slugged = parts.map((part) => (part ? slugify(part) : "")).filter(Boolean);
  return `${[prefix, dateKey, ...slugged].join("-")}.csv`;
}
