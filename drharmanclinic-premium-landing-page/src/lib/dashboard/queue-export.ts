/**
 * CSV export of the reminder queue.
 *
 * Pure string building — the caller owns the download — so the exact bytes are
 * unit-testable. The queue is the one surface where delivery failures matter
 * most, so the attempt history travels with each row instead of being left
 * behind in the UI.
 *
 * Counts, references and delivery state only: no patient names, phones or the
 * stored message payload.
 */

import { csvDocument, csvFilename, type CsvValue } from "./csv";
import { formatIraqStamp } from "./clinic-hours";

export type QueueExportAttempt = {
  at: string;
  ok: boolean;
  error?: string | null;
};

export type QueueExportRow = {
  patientRef: string;
  dueDate: string;
  status: string;
  attempts: number;
  lastError: string | null;
  attemptLog: readonly QueueExportAttempt[];
  createdAt: string;
  sentAt: string | null;
};

export const QUEUE_EXPORT_HEADER = [
  "Queued (Iraq time)",
  "Reference",
  "Due",
  "Status",
  "Attempts",
  "Last error",
  "Attempt log",
  "Delivered (Iraq time)",
] as const;

/** Largest page the queue endpoint serves, so an export is one request. */
export const QUEUE_EXPORT_PAGE_SIZE = 50;

/** "2026-12-24 09:00 delivered; 2026-12-24 09:05 failed: Telegram timeout" */
export function formatAttemptLog(attempts: readonly QueueExportAttempt[]): string {
  return attempts
    .map((attempt) => {
      const when = formatIraqStamp(attempt.at) ?? "";
      if (attempt.ok) return `${when} delivered`.trim();
      const reason = attempt.error ? `: ${attempt.error}` : "";
      return `${when} failed${reason}`.trim();
    })
    .join("; ");
}

export function queueCsv(rows: readonly QueueExportRow[]): string {
  return csvDocument(
    QUEUE_EXPORT_HEADER,
    rows.map((row) => [
      formatIraqStamp(row.createdAt) ?? "",
      row.patientRef,
      row.dueDate,
      row.status,
      row.attempts,
      row.lastError ?? "",
      formatAttemptLog(row.attemptLog),
      formatIraqStamp(row.sentAt) ?? "",
    ] satisfies CsvValue[]),
  );
}

/**
 * `reminder-queue-2026-12-24-all.csv`, plus the filters that narrowed it:
 * `reminder-queue-2026-12-24-all-pt-4821.csv`.
 */
export function queueExportFilename(
  dateKey: string,
  status: string,
  parts: ReadonlyArray<string | null | undefined> = [],
): string {
  return csvFilename("reminder-queue", dateKey, [status, ...parts]);
}
