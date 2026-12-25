/**
 * Aggregates the Conditions analytics page from live clinic tables.
 *
 * Pure functions only — the route handler supplies rows, this module shapes
 * them into the same `Analytics` contract the demo dataset uses, so the page
 * renders either source without branching on the data shape.
 *
 * Not derivable from the database (returned empty/zero, and the page says so):
 *   - common patient questions (front-desk notes, not structured)
 *   - condition-card taps (no click tracking wired)
 */

import { addDaysToKey, getIraqNow } from "./clinic-hours";
import { formatDateKey } from "./format";
import { serviceToCondition } from "./pipeline-sync";
import {
  PROCEDURE_META,
  type Analytics,
  type ConditionDemandPoint,
  type ConditionKey,
  type RequestStatus,
  type WeeklyVolumePoint,
} from "./types";

export type LiveAppointmentRow = {
  service: string;
  pipelineStage: string;
  createdAt: string | Date;
};

export type LiveCaseRow = {
  procedure: string;
};

export type LiveAnalyticsInput = {
  appointments: readonly LiveAppointmentRow[];
  cases: readonly LiveCaseRow[];
};

const WEEKS = 8;
const DAY_MS = 86_400_000;
const CONFIRMED_STAGES: ReadonlySet<string> = new Set(["confirmed", "completed"]);

function dayIndex(dateKey: string, todayKey: string): number {
  const date = Date.parse(`${dateKey}T00:00:00Z`);
  const today = Date.parse(`${todayKey}T00:00:00Z`);
  if (!Number.isFinite(date) || !Number.isFinite(today)) return Number.NaN;
  return Math.floor((today - date) / DAY_MS);
}

function percent(part: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((part / total) * 1000) / 10;
}

export function buildLiveAnalytics(
  input: LiveAnalyticsInput,
  now: Date = new Date(),
): Analytics {
  const todayKey = getIraqNow(now).dateKey;

  // --- weekly volume (current week first, chart renders oldest → newest) ---
  const weekly: WeeklyVolumePoint[] = Array.from({ length: WEEKS }, (_, index) => {
    const weekOf = addDaysToKey(todayKey, -7 * (WEEKS - 1 - index));
    return { label: formatDateKey(weekOf, "short"), weekOf, requests: 0, confirmed: 0 };
  });

  let total = 0;
  let newCount = 0;
  let confirmedCount = 0;
  let completedCount = 0;
  const byCondition = new Map<ConditionKey, { requests: number; confirmed: number }>();

  for (const row of input.appointments) {
    const stage = row.pipelineStage as RequestStatus;
    const isConfirmed = CONFIRMED_STAGES.has(stage);
    total += 1;
    if (stage === "new") newCount += 1;
    if (isConfirmed) confirmedCount += 1;
    if (stage === "completed") completedCount += 1;

    const condition = serviceToCondition(row.service);
    const bucket = byCondition.get(condition) ?? { requests: 0, confirmed: 0 };
    bucket.requests += 1;
    if (isConfirmed) bucket.confirmed += 1;
    byCondition.set(condition, bucket);

    const dateKey = getIraqNow(row.createdAt instanceof Date ? row.createdAt : new Date(row.createdAt)).dateKey;
    const daysAgo = dayIndex(dateKey, todayKey);
    if (Number.isFinite(daysAgo) && daysAgo >= 0 && daysAgo < WEEKS * 7) {
      const weekIndex = WEEKS - 1 - Math.floor(daysAgo / 7);
      const point = weekly[weekIndex];
      if (point) {
        point.requests += 1;
        if (isConfirmed) point.confirmed += 1;
      }
    }
  }

  const conditionDemand: ConditionDemandPoint[] = [...byCondition.entries()]
    .map(([condition, bucket]) => ({
      condition,
      requests: bucket.requests,
      conversion: percent(bucket.confirmed, bucket.requests),
    }))
    .sort((a, b) => b.requests - a.requests || a.condition.localeCompare(b.condition));

  // --- procedure mix + endoscopy split from the case registry ---
  const procedureCounts = new Map<string, number>();
  let ogd = 0;
  let colonoscopy = 0;

  for (const item of input.cases) {
    if (item.procedure === "ogd") ogd += 1;
    if (item.procedure === "colonoscopy") colonoscopy += 1;
    procedureCounts.set(item.procedure, (procedureCounts.get(item.procedure) ?? 0) + 1);
  }

  const procedureMix = [...procedureCounts.entries()]
    .filter(([key]) => key in PROCEDURE_META)
    .map(([key, value]) => {
      const meta = PROCEDURE_META[key as keyof typeof PROCEDURE_META];
      return { label: meta.short, value, color: meta.color };
    })
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));

  return {
    weeklyVolume: weekly,
    procedureMix,
    endoscopy: { ogd, colonoscopy },
    funnel: [
      { stage: "Request", value: total, hint: "All channels, last 8 weeks" },
      { stage: "Reviewed", value: total - newCount, hint: "Read by clinic staff" },
      { stage: "Confirmed", value: confirmedCount, hint: "Slot agreed with patient" },
      { stage: "Completed", value: completedCount, hint: "Attended clinic" },
    ],
    conditionDemand,
    questions: [],
    cardTaps: 0,
    cardTapsToRequests: 0,
    conversionRate: percent(confirmedCount, total),
    periodLabel: "Live · last 8 weeks",
  };
}
