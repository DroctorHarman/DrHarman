/**
 * Bridge between the `patients` table and the dashboard directory.
 *
 * Pure functions only — no DB, no React — so the mapping is unit-testable and
 * shared by the route handler and the client provider.
 */

import {
  CONDITION_KEYS,
  type BiopsyStatus,
  type ConditionKey,
  type EndoscopyStatus,
  type Patient,
} from "./types";

export type PatientDbRow = {
  id: number;
  patientRef: string;
  name: string;
  age: number;
  sex: string;
  phone: string;
  conditions: string[] | null;
  lastVisitDateKey: string | null;
  followUpDateKey: string | null;
  endoscopy: string;
  biopsy: string;
  reminderEnabled: boolean;
  notesCount: number;
  createdAt: string | Date;
  updatedAt: string | Date;
};

const CONDITION_SET = new Set<string>(CONDITION_KEYS);
const ENDOSCOPY_SET = new Set<string>(["none", "ogd_booked", "colonoscopy_booked", "completed"]);
const BIOPSY_SET = new Set<string>(["none", "pending", "result_ready"]);

export function isConditionKey(value: unknown): value is ConditionKey {
  return typeof value === "string" && CONDITION_SET.has(value);
}

export function isEndoscopyStatus(value: unknown): value is EndoscopyStatus {
  return typeof value === "string" && ENDOSCOPY_SET.has(value);
}

export function isBiopsyStatus(value: unknown): value is BiopsyStatus {
  return typeof value === "string" && BIOPSY_SET.has(value);
}

/** `PT-4821` → 4821. Rejects anything that is not a plain patient reference. */
export function patientDbIdFromRef(patientRef: string): number | null {
  const match = /^PT-(\d+)$/.exec(patientRef);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export function patientEndpoint(patientRef: string): string | null {
  const id = patientDbIdFromRef(patientRef);
  return id === null ? null : `/api/admin/patients/${id}`;
}

function toConditions(value: string[] | null): ConditionKey[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isConditionKey);
}

export function rowToPatient(row: PatientDbRow): Patient {
  return {
    id: row.patientRef,
    dbId: row.id,
    name: row.name,
    age: Number.isFinite(row.age) && row.age >= 0 ? row.age : 0,
    sex: row.sex === "F" ? "F" : "M",
    phone: row.phone,
    conditions: toConditions(row.conditions),
    lastVisitDateKey: row.lastVisitDateKey,
    followUpDateKey: row.followUpDateKey,
    endoscopy: isEndoscopyStatus(row.endoscopy) ? row.endoscopy : "none",
    biopsy: isBiopsyStatus(row.biopsy) ? row.biopsy : "none",
    reminderEnabled: Boolean(row.reminderEnabled),
    notesCount: Number.isFinite(row.notesCount) && row.notesCount > 0 ? row.notesCount : 0,
  };
}

export function rowsToPatients(rows: readonly PatientDbRow[]): Patient[] {
  return rows.map(rowToPatient);
}
