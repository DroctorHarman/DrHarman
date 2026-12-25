/**
 * Bridge between the `surgical_cases` table and the dashboard case registry.
 *
 * Pure functions only — no DB, no React — so the mapping is unit-testable and
 * shared by the route handler and the client provider.
 */

import {
  PROCEDURE_KEYS,
  type CaseStageKey,
  type ProcedureKey,
  type StageState,
  type SurgicalCase,
} from "./types";

export type CaseRow = {
  id: number;
  caseRef: string;
  patientId: string;
  patientName: string;
  procedure: string;
  caseDate: string;
  caseTime: string | null;
  theatreRoom: string;
  stagePreOp: string;
  stageConsent: string;
  stageTheatre: string;
  stageFollowUp: string;
  followUpDate: string | null;
  notes: string | null;
  anaesthetist: string | null;
  createdAt: string | Date;
  updatedAt: string | Date;
};

export const CASE_STAGE_KEYS = ["preOp", "consent", "theatre", "followUp"] as const;

export const STAGE_STATES = ["pending", "in_progress", "complete", "blocked"] as const;

const STAGE_SET = new Set<string>(CASE_STAGE_KEYS);
const STATE_SET = new Set<string>(STAGE_STATES);
const PROCEDURE_SET = new Set<string>(PROCEDURE_KEYS);

export const THEATRE_ROOMS = ["CMC Theatre 1", "CMC Theatre 2", "Endoscopy suite"] as const;

export function isCaseStageKey(value: unknown): value is CaseStageKey {
  return typeof value === "string" && STAGE_SET.has(value);
}

export function isStageState(value: unknown): value is StageState {
  return typeof value === "string" && STATE_SET.has(value);
}

export function isProcedureKey(value: unknown): value is ProcedureKey {
  return typeof value === "string" && PROCEDURE_SET.has(value);
}

/** Schema property that stores a given stage. */
export const STAGE_FIELD = {
  preOp: "stagePreOp",
  consent: "stageConsent",
  theatre: "stageTheatre",
  followUp: "stageFollowUp",
} as const satisfies Record<CaseStageKey, keyof CaseRow>;

/** `SG-201` → 201. Rejects anything that is not a plain case reference. */
export function caseDbIdFromRef(caseRef: string): number | null {
  const match = /^SG-(\d+)$/.exec(caseRef);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export function caseStageEndpoint(caseRef: string): string | null {
  const id = caseDbIdFromRef(caseRef);
  return id === null ? null : `/api/admin/cases/${id}`;
}

function toTheatreRoom(value: string): SurgicalCase["theatre"] {
  return (THEATRE_ROOMS as readonly string[]).includes(value)
    ? (value as SurgicalCase["theatre"])
    : "CMC Theatre 1";
}

function toStage(value: string): StageState {
  return isStageState(value) ? value : "pending";
}

/** DB row → registry case. Unknown procedures are rejected by `rowsToCases`. */
export function rowToCase(row: CaseRow): SurgicalCase | null {
  if (!isProcedureKey(row.procedure)) return null;
  return {
    id: row.caseRef,
    dbId: row.id,
    patientId: row.patientId,
    patientName: row.patientName,
    procedure: row.procedure,
    dateKey: row.caseDate,
    time: row.caseTime ?? "Any time",
    theatre: toTheatreRoom(row.theatreRoom),
    stages: {
      preOp: toStage(row.stagePreOp),
      consent: toStage(row.stageConsent),
      theatre: toStage(row.stageTheatre),
      followUp: toStage(row.stageFollowUp),
    },
    followUpDateKey: row.followUpDate,
    notes: row.notes ?? "",
    anaesthetist: row.anaesthetist ?? "",
  };
}

export function rowsToCases(rows: readonly CaseRow[]): SurgicalCase[] {
  return rows
    .map(rowToCase)
    .filter((item): item is SurgicalCase => item !== null);
}

export function stagePatchBody(stage: CaseStageKey, value: StageState) {
  return { stage, value };
}
