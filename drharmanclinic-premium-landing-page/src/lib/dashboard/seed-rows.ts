/**
 * Converts the synthetic clinic dataset into database rows for `npm run db:seed`.
 *
 * Pure functions so the mapping is unit-testable and the script stays thin.
 * Only the demo registry tables are seeded — `appointments` is deliberately
 * excluded because it is populated by the public booking form.
 */

import type { ClinicData } from "./types";

export type PatientSeedRow = {
  patientRef: string;
  name: string;
  age: number;
  sex: string;
  phone: string;
  conditions: string[];
  lastVisitDateKey: string | null;
  followUpDateKey: string | null;
  endoscopy: string;
  biopsy: string;
  reminderEnabled: boolean;
  notesCount: number;
};

export type CaseSeedRow = {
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
  notes: string;
  anaesthetist: string;
};

export function buildPatientSeedRows(data: Pick<ClinicData, "patients">): PatientSeedRow[] {
  return data.patients.map((patient) => ({
    patientRef: patient.id,
    name: patient.name,
    age: patient.age,
    sex: patient.sex,
    phone: patient.phone,
    conditions: [...patient.conditions],
    lastVisitDateKey: patient.lastVisitDateKey,
    followUpDateKey: patient.followUpDateKey,
    endoscopy: patient.endoscopy,
    biopsy: patient.biopsy,
    reminderEnabled: patient.reminderEnabled,
    notesCount: patient.notesCount,
  }));
}

export function buildCaseSeedRows(data: Pick<ClinicData, "cases">): CaseSeedRow[] {
  return data.cases.map((item) => ({
    caseRef: item.id,
    patientId: item.patientId,
    patientName: item.patientName,
    procedure: item.procedure,
    caseDate: item.dateKey,
    caseTime: item.time,
    theatreRoom: item.theatre,
    stagePreOp: item.stages.preOp,
    stageConsent: item.stages.consent,
    stageTheatre: item.stages.theatre,
    stageFollowUp: item.stages.followUp,
    followUpDate: item.followUpDateKey,
    notes: item.notes,
    anaesthetist: item.anaesthetist,
  }));
}
