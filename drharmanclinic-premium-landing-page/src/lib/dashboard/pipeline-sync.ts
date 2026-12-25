/**
 * Bridge between the clinic database (`appointments`) and the dashboard's
 * appointment pipeline.
 *
 * Pure functions only — no DB, no React — so the mapping is unit-testable and
 * can be reused by the route handler and the client provider.
 *
 * Privacy: the dashboard must not widen what is stored. These helpers only
 * read/write the pipeline stage; symptom notes stay in the medical channel.
 */

import { getIraqNow } from "./clinic-hours";
import {
  REQUEST_STATUSES,
  type AppointmentRequest,
  type ConditionKey,
  type RequestStatus,
} from "./types";

/** Shape of an `appointments` row as returned by `GET /api/appointments`. */
export type PipelineRow = {
  id: number;
  fullName: string;
  phone: string;
  city: string | null;
  service: string;
  preferredDate: string | null;
  preferredTime: string | null;
  notes: string | null;
  language: string;
  status: string;
  pipelineStage: string;
  createdAt: string | Date;
  stageUpdatedAt: string | Date;
};

const STATUS_SET = new Set<string>(REQUEST_STATUSES);

export function isRequestStatus(value: unknown): value is RequestStatus {
  return typeof value === "string" && STATUS_SET.has(value);
}

/**
 * Public booking stores a human-readable service title, not a dashboard
 * condition key. Best-effort keyword match; anything the dashboard does not
 * model (laparoscopy, GI, HPB, wound care, skin) falls back to `unsure` rather
 * than being mislabelled.
 *
 * Assumption: the public form submits one combined "OGD & Colonoscopy" service.
 * The colonoscopy keyword is checked first, so that combined label lands on
 * `colonoscopy`; staff refine the endoscopy split on the request itself.
 */
const CONDITION_RULES: ReadonlyArray<readonly [RegExp, ConditionKey]> = [
  [/colonoscop/i, "colonoscopy"],
  [/gallbladder|cholecyst/i, "gallbladder"],
  [/hernia/i, "hernia"],
  [/colorectal|proctolog|piles|haemorrhoid|hemorrhoid|fistula|fissure/i, "colorectal"],
  [/thyroid|parathyroid/i, "thyroid"],
  [/breast/i, "breast"],
  [/bariatric|weight-loss|weight loss|sleeve|bypass/i, "bariatric"],
  [/ogd|gastroscop|upper endoscop/i, "ogd"],
];

export function serviceToCondition(service: string): ConditionKey {
  for (const [pattern, key] of CONDITION_RULES) {
    if (pattern.test(service)) return key;
  }
  return "unsure";
}

function toIso(value: string | Date): string {
  if (value instanceof Date) return value.toISOString();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
}

/** `APT-1001` — the same reference format the booking API already returns. */
export function requestIdFor(id: number): string {
  return `APT-${id}`;
}

export function dbIdFromRequestId(requestId: string): number | null {
  const match = /^APT-(\d+)$/.exec(requestId);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

/** DB row → dashboard request. Stage comes from the database, never the mock. */
export function rowToRequest(row: PipelineRow): AppointmentRequest {
  const stage: RequestStatus = isRequestStatus(row.pipelineStage) ? row.pipelineStage : "new";
  return {
    id: requestIdFor(row.id),
    dbId: row.id,
    patientId: `PT-${String(row.id).padStart(4, "0")}`,
    patientName: row.fullName,
    phone: row.phone,
    condition: serviceToCondition(row.service),
    note: row.notes ?? "",
    preferredDateKey: row.preferredDate ?? getIraqNow().dateKey,
    preferredTime: row.preferredTime ?? "Any time",
    status: stage,
    receivedAt: toIso(row.createdAt),
    channel: "Website",
    urgency: "routine",
  };
}

export function rowsToRequests(rows: readonly PipelineRow[]): AppointmentRequest[] {
  return rows.map(rowToRequest);
}

/** Endpoint the dashboard PATCHes when a real (DB-backed) request changes stage. */
export function stageEndpoint(requestId: string): string | null {
  const id = dbIdFromRequestId(requestId);
  return id === null ? null : `/api/admin/appointments/${id}`;
}
