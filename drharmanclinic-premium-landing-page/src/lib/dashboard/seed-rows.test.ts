import { describe, expect, it } from "vitest";

import { createMockClinicData } from "./mock-data";
import { buildCaseSeedRows, buildPatientSeedRows } from "./seed-rows";

const data = createMockClinicData(new Date("2026-12-24T09:00:00.000Z"));

describe("buildPatientSeedRows", () => {
  const rows = buildPatientSeedRows(data);

  it("maps every patient to a unique reference", () => {
    expect(rows).toHaveLength(data.patients.length);
    const refs = rows.map((row) => row.patientRef);
    expect(new Set(refs).size).toBe(refs.length);
    for (const ref of refs) expect(ref).toMatch(/^PT-\d+$/);
  });

  it("carries conditions, statuses and reminder state", () => {
    const row = rows.find((item) => item.patientRef === data.patients[0].id);
    expect(row).toMatchObject({
      name: data.patients[0].name,
      age: data.patients[0].age,
      sex: data.patients[0].sex,
      phone: data.patients[0].phone,
      endoscopy: data.patients[0].endoscopy,
      biopsy: data.patients[0].biopsy,
      reminderEnabled: data.patients[0].reminderEnabled,
    });
    expect(Array.isArray(row?.conditions)).toBe(true);
    expect(row?.conditions).toEqual([...data.patients[0].conditions]);
  });

  it("copies condition arrays rather than sharing references", () => {
    const row = rows[0];
    if (!row) throw new Error("expected at least one patient");
    row.conditions.push("mutation-check");
    expect(data.patients[0].conditions).not.toContain("mutation-check");
  });
});

describe("buildCaseSeedRows", () => {
  const rows = buildCaseSeedRows(data);

  it("maps every case to a unique SG- reference", () => {
    expect(rows).toHaveLength(data.cases.length);
    const refs = rows.map((row) => row.caseRef);
    expect(new Set(refs).size).toBe(refs.length);
    for (const ref of refs) expect(ref).toMatch(/^SG-\d+$/);
  });

  it("flattens the four stages into separate columns", () => {
    const source = data.cases[0];
    const row = rows.find((item) => item.caseRef === source.id);
    expect(row).toMatchObject({
      patientId: source.patientId,
      patientName: source.patientName,
      procedure: source.procedure,
      caseDate: source.dateKey,
      caseTime: source.time,
      theatreRoom: source.theatre,
      stagePreOp: source.stages.preOp,
      stageConsent: source.stages.consent,
      stageTheatre: source.stages.theatre,
      stageFollowUp: source.stages.followUp,
      followUpDate: source.followUpDateKey,
    });
  });

  it("only uses procedures and theatre rooms the schema accepts", () => {
    for (const row of rows) {
      expect(typeof row.procedure).toBe("string");
      expect(["CMC Theatre 1", "CMC Theatre 2", "Endoscopy suite"]).toContain(row.theatreRoom);
      for (const stage of [row.stagePreOp, row.stageConsent, row.stageTheatre, row.stageFollowUp]) {
        expect(["pending", "in_progress", "complete", "blocked"]).toContain(stage);
      }
    }
  });
});
