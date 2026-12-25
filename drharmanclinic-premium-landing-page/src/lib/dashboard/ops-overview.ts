/**
 * Operations health for the clinic dashboard.
 *
 * Pure functions only — the route handler supplies rows, this module turns them
 * into counts and ages so the page can render without branching on the data
 * shape, and so the rules (what counts as stale) are unit-testable.
 *
 * No patient names, phones or notes are produced here: the page shows counts
 * and ages only, and links through to the detail views.
 */

import { getIraqNow } from "./clinic-hours";
import { PENDING_STATUSES, REQUEST_STATUSES, type RequestStatus } from "./types";
import { isRetryable, MAX_ATTEMPTS } from "@/lib/reminder-queue";

/** A request that has sat in a pending stage this long is worth chasing. */
export const STALE_REQUEST_HOURS = 24;

/** A case whose follow-up has slipped this many days is worth chasing. */
export const STALE_CASE_DAYS = 0;

const PENDING_SET = new Set<string>(PENDING_STATUSES);
const STATUS_SET = new Set<string>(REQUEST_STATUSES);

export type OpsRequestRow = {
  status: string;
  createdAt: string | Date;
};

export type OpsCaseRow = {
  followUpDate: string | null;
  stageFollowUp: string;
};

export type OpsOutboxRow = {
  status: string;
  attempts: number;
  createdAt: string | Date;
};

export type OpsOverview = {
  queue: {
    pending: number;
    sent: number;
    failed: number;
    retryable: number;
    /** Rows that will never be retried again. */
    exhausted: number;
    /** Age of the oldest still-pending row, in hours. */
    oldestPendingHours: number | null;
  };
  staleRequests: {
    count: number;
    oldestHours: number | null;
  };
  staleCases: {
    count: number;
    oldestDays: number | null;
  };
  generatedAt: string;
};

function toMs(value: string | Date): number {
  if (value instanceof Date) return value.getTime();
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

function ageInHours(value: string | Date, now: Date): number | null {
  const ms = toMs(value);
  if (!Number.isFinite(ms)) return null;
  const hours = (now.getTime() - ms) / 3_600_000;
  return hours < 0 ? 0 : Math.floor(hours);
}

function daysBetween(dateKey: string, todayKey: string): number | null {
  const from = Date.parse(`${dateKey}T00:00:00Z`);
  const to = Date.parse(`${todayKey}T00:00:00Z`);
  if (!Number.isFinite(from) || !Number.isFinite(to)) return null;
  return Math.round((to - from) / 86_400_000);
}

/** Normalise a pipeline stage; anything unknown is treated as New. */
export function normaliseRequestStatus(value: string): RequestStatus {
  return STATUS_SET.has(value) ? (value as RequestStatus) : "new";
}

/**
 * Days from a follow-up date to today: positive means the date has passed.
 *
 * Exported so the sidebar badge and the operations summary agree on what
 * "overdue" means, instead of each growing its own comparison.
 */
export function followUpAgeDays(followUpDate: string, todayKey: string): number | null {
  return daysBetween(followUpDate, todayKey);
}

/** A follow-up whose date has passed. */
export function isOverdueFollowUp(followUpDate: string, todayKey: string): boolean {
  const days = daysBetween(followUpDate, todayKey);
  return days !== null && days > STALE_CASE_DAYS;
}

/**
 * Requests still sitting in a pending stage after `STALE_REQUEST_HOURS`.
 *
 * Exported so the sidebar badge and the operations summary cannot disagree
 * about what "overdue" means.
 */
export function countStaleRequests(
  rows: readonly OpsRequestRow[],
  now: Date = new Date(),
): { count: number; oldestHours: number | null } {
  let count = 0;
  let oldest: number | null = null;

  for (const row of rows) {
    if (!PENDING_SET.has(normaliseRequestStatus(row.status))) continue;
    const age = ageInHours(row.createdAt, now);
    if (age === null || age < STALE_REQUEST_HOURS) continue;
    count += 1;
    if (oldest === null || age > oldest) oldest = age;
  }

  return { count, oldestHours: oldest };
}

export function buildOpsOverview(
  input: {
    requests: readonly OpsRequestRow[];
    cases: readonly OpsCaseRow[];
    outbox: readonly OpsOutboxRow[];
  },
  now: Date = new Date(),
): OpsOverview {
  const todayKey = getIraqNow(now).dateKey;

  let pending = 0;
  let sent = 0;
  let failed = 0;
  let retryable = 0;
  let exhausted = 0;
  let oldestPendingHours: number | null = null;

  for (const row of input.outbox) {
    if (row.status === "sent") {
      sent += 1;
      continue;
    }
    if (row.status === "failed") {
      failed += 1;
      if (row.attempts >= MAX_ATTEMPTS) exhausted += 1;
      continue;
    }
    // Anything not sent/failed is still in the queue.
    pending += 1;
    if (isRetryable(row)) retryable += 1;
    const age = ageInHours(row.createdAt, now);
    if (age !== null && (oldestPendingHours === null || age > oldestPendingHours)) {
      oldestPendingHours = age;
    }
  }

  const stale = countStaleRequests(input.requests, now);

  let staleCaseCount = 0;
  let staleCaseOldest: number | null = null;

  for (const row of input.cases) {
    if (!row.followUpDate) continue;
    if (row.stageFollowUp === "complete") continue;
    const days = followUpAgeDays(row.followUpDate, todayKey);
    if (days === null || !isOverdueFollowUp(row.followUpDate, todayKey)) continue;
    staleCaseCount += 1;
    if (staleCaseOldest === null || days > staleCaseOldest) staleCaseOldest = days;
  }

  return {
    queue: { pending, sent, failed, retryable, exhausted, oldestPendingHours },
    staleRequests: stale,
    staleCases: { count: staleCaseCount, oldestDays: staleCaseOldest },
    generatedAt: now.toISOString(),
  };
}

/** Queue tabs on the operations page. */
export const QUEUE_STATUSES = ["pending", "failed", "sent"] as const;
export type QueueStatus = (typeof QUEUE_STATUSES)[number];

export const QUEUE_PAGE_SIZES = [10, 25, 50] as const;
export type QueuePageSize = (typeof QUEUE_PAGE_SIZES)[number];
export const DEFAULT_QUEUE_PAGE_SIZE: QueuePageSize = 10;
export const MAX_QUEUE_PAGE_SIZE = 100;

export type QueueQuery = {
  status: QueueStatus;
  page: number;
  pageSize: QueuePageSize;
  /** Free-text match on the patient reference. */
  search: string;
  /** Only rows queued at least this many hours ago. */
  minAgeHours: number | null;
};

/** Longest reference search the queue will accept. */
export const MAX_QUEUE_SEARCH_LENGTH = 60;

/** Age thresholds offered by the queue's filter, in hours. */
export const QUEUE_AGE_OPTIONS = [1, 6, 24, 72] as const;

/** Upper bound for `minAgeHours`, so a query string cannot ask for an absurd window. */
export const MAX_QUEUE_AGE_HOURS = 24 * 30;

/**
 * Reads `?status=&page=&pageSize=` from a request URL, clamping anything
 * out of range instead of trusting the caller.
 */
export function parseQueueQuery(url: string | URL): QueueQuery {
  const params = url instanceof URL ? url.searchParams : new URL(url).searchParams;

  const rawStatus = params.get("status");
  const status: QueueStatus = (QUEUE_STATUSES as readonly string[]).includes(rawStatus ?? "")
    ? (rawStatus as QueueStatus)
    : "pending";

  const rawPage = Number(params.get("page"));
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.trunc(rawPage) : 1;

  const rawSize = Number(params.get("pageSize"));
  const pageSize: QueuePageSize = (QUEUE_PAGE_SIZES as readonly number[]).includes(rawSize)
    ? (rawSize as QueuePageSize)
    : DEFAULT_QUEUE_PAGE_SIZE;

  const rawSearch = params.get("q") ?? "";
  const search = rawSearch.replace(/\s+/g, " ").trim().slice(0, MAX_QUEUE_SEARCH_LENGTH);

  const rawAge = Number(params.get("minAgeHours"));
  const minAgeHours =
    Number.isFinite(rawAge) && rawAge > 0
      ? Math.min(Math.trunc(rawAge), MAX_QUEUE_AGE_HOURS)
      : null;

  return { status, page, pageSize, search, minAgeHours };
}

/** Offset for a clamped page number. */
export function queueOffset(query: QueueQuery): number {
  return (query.page - 1) * query.pageSize;
}

export function clampQueuePage(page: number, total: number, pageSize: number): number {
  const lastPage = Math.max(1, Math.ceil(total / Math.max(pageSize, 1)));
  return Math.min(Math.max(Math.trunc(page) || 1, 1), lastPage);
}
