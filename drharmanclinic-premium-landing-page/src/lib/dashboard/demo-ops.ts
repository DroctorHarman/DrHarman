/**
 * Demo-mode data for the operations page.
 *
 * In local mode the dashboard runs on synthetic clinic data (no database), so the
 * operations page would otherwise show only an error state. These helpers build
 * the same shapes the API returns — a synthetic reminder outbox plus the real
 * request/case lists from the clinic provider — so `/ops` is meaningful offline.
 *
 * Pure and deterministic for a given `now`, which keeps the page and the tests
 * in agreement.
 */

import type { OpsCaseRow, OpsOverview, OpsRequestRow } from "./ops-overview";
import { buildOpsOverview } from "./ops-overview";
import type { AttemptEntry } from "@/lib/reminder-queue";

export type DemoQueueRow = {
  id: number;
  patientRef: string;
  dueDate: string;
  status: "pending" | "failed" | "sent";
  attempts: number;
  lastError: string | null;
  attemptLog: AttemptEntry[];
  createdAt: string;
  sentAt: string | null;
};

const HOUR = 3_600_000;
const DAY = 86_400_000;

function iso(now: Date, offsetMs: number): string {
  return new Date(now.getTime() + offsetMs).toISOString();
}

/**
 * A small, fixed outbox: two queued, two failed (one exhausted, one still
 * retrying), three delivered — enough to exercise every tab and state.
 */
export function demoOutboxRows(now: Date = new Date()): DemoQueueRow[] {
  return [
    {
      id: 1,
      patientRef: "PT-4821",
      dueDate: "2026-12-24",
      status: "pending",
      attempts: 1,
      lastError: null,
      attemptLog: [{ at: iso(now, -26 * HOUR), ok: false, error: "delivery failed" }],
      createdAt: iso(now, -30 * HOUR),
      sentAt: null,
    },
    {
      id: 2,
      patientRef: "PT-5190",
      dueDate: "2026-12-25",
      status: "pending",
      attempts: 0,
      lastError: null,
      attemptLog: [],
      createdAt: iso(now, -3 * HOUR),
      sentAt: null,
    },
    {
      id: 3,
      patientRef: "PT-2044",
      dueDate: "2026-12-23",
      status: "failed",
      attempts: 5,
      lastError: "telegram send failed: chat not found",
      attemptLog: [
        { at: iso(now, -50 * HOUR), ok: false, error: "telegram send failed: chat not found" },
        { at: iso(now, -46 * HOUR), ok: false, error: "telegram send failed: chat not found" },
        { at: iso(now, -42 * HOUR), ok: false, error: "delivery failed" },
      ],
      createdAt: iso(now, -52 * HOUR),
      sentAt: null,
    },
    {
      id: 4,
      patientRef: "PT-3388",
      dueDate: "2026-12-22",
      status: "failed",
      attempts: 5,
      lastError: "delivery failed",
      attemptLog: [
        { at: iso(now, -70 * HOUR), ok: false, error: "delivery failed" },
        { at: iso(now, -66 * HOUR), ok: false, error: "delivery failed" },
      ],
      createdAt: iso(now, -72 * HOUR),
      sentAt: null,
    },
    {
      id: 5,
      patientRef: "PT-1180",
      dueDate: "2026-12-21",
      status: "sent",
      attempts: 1,
      lastError: null,
      attemptLog: [{ at: iso(now, -60 * HOUR), ok: true, error: null }],
      createdAt: iso(now, -62 * HOUR),
      sentAt: iso(now, -60 * HOUR),
    },
    {
      id: 6,
      patientRef: "PT-6612",
      dueDate: "2026-12-20",
      status: "sent",
      attempts: 2,
      lastError: null,
      attemptLog: [
        { at: iso(now, -4 * DAY), ok: false, error: "delivery failed" },
        { at: iso(now, -4 * DAY + HOUR), ok: true, error: null },
      ],
      createdAt: iso(now, -4 * DAY - HOUR),
      sentAt: iso(now, -4 * DAY + HOUR),
    },
    {
      id: 7,
      patientRef: "PT-7701",
      dueDate: "2026-12-19",
      status: "sent",
      attempts: 1,
      lastError: null,
      attemptLog: [{ at: iso(now, -5 * DAY), ok: true, error: null }],
      createdAt: iso(now, -5 * DAY - HOUR),
      sentAt: iso(now, -5 * DAY),
    },
  ];
}

/** Rows shaped for `buildOpsOverview` (queue counting). */
function outboxForOverview(rows: DemoQueueRow[]): Array<{ status: string; attempts: number; createdAt: string }> {
  return rows.map((row) => ({
    status: row.status,
    attempts: row.attempts,
    createdAt: row.createdAt,
  }));
}

/**
 * Builds the same summary the API returns, from the clinic provider's own
 * request/case lists plus the synthetic outbox.
 */
export function buildDemoOverview(
  input: { requests: readonly OpsRequestRow[]; cases: readonly OpsCaseRow[] },
  now: Date = new Date(),
): OpsOverview {
  return buildOpsOverview(
    {
      requests: input.requests,
      cases: input.cases,
      outbox: outboxForOverview(demoOutboxRows(now)),
    },
    now,
  );
}

export type DemoQueueStatus = "pending" | "failed" | "sent";

export type DemoQueueFilter = {
  status: DemoQueueStatus;
  page: number;
  pageSize: number;
  /** Free-text match on the reference, mirroring `q` on the endpoint. */
  search?: string;
  /** Only rows queued at least this many hours ago, mirroring `minAgeHours`. */
  minAgeHours?: number | null;
};

/**
 * Filters the demo outbox exactly like the queue endpoint does.
 *
 * Same three predicates — status, reference, age — so demo mode and the real
 * endpoint cannot drift apart.
 */
export function filterDemoQueue(
  rows: readonly DemoQueueRow[],
  filter: DemoQueueFilter,
): { rows: DemoQueueRow[]; total: number } {
  const needle = (filter.search ?? "").trim().toLowerCase();
  const now = Date.now();

  const matching = rows.filter((row) => {
    if (row.status !== filter.status) return false;
    if (needle && !row.patientRef.toLowerCase().includes(needle)) return false;
    if (filter.minAgeHours) {
      const ageHours = (now - Date.parse(row.createdAt)) / 3_600_000;
      if (!Number.isFinite(ageHours) || ageHours < filter.minAgeHours) return false;
    }
    return true;
  });

  const start = (filter.page - 1) * filter.pageSize;
  return { rows: matching.slice(start, start + filter.pageSize), total: matching.length };
}

/** Paginates an already-filtered list — the demo twin of `LIMIT`/`OFFSET`. */
export function paginateDemoRows<T>(
  rows: readonly T[],
  page: { page: number; pageSize: number },
): { rows: T[]; total: number } {
  const start = (page.page - 1) * page.pageSize;
  return { rows: rows.slice(start, start + page.pageSize), total: rows.length };
}
