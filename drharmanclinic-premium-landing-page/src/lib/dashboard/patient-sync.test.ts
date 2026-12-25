import { describe, expect, it } from "vitest";

import {
  isBiopsyStatus,
  isConditionKey,
  isEndoscopyStatus,
  patientDbIdFromRef,
  patientEndpoint,
  rowToPatient,
  rowsToPatients,
  type PatientDbRow,
} from "./patient-sync";

function row(overrides: Partial<PatientDbRow> = {}): PatientDbRow {
  return {
    id: 77,
    patientRef: "PT-4821",
    name: "Hana Test",
    age: 41,
    sex: "F",
    phone: "+9647500000000",
    conditions: ["gallbladder", "ogd"],
    lastVisitDateKey: "2026-12-01",
    followUpDateKey: "2026-12-27",
    endoscopy: "ogd_booked",
    biopsy: "pending",
    reminderEnabled: true,
    notesCount: 2,
    createdAt: new Date("2026-10-01T08:00:00.000Z"),
    updatedAt: new Date("2026-12-20T08:00:00.000Z"),
    ...overrides,
  };
}

describe("patient value validation", () => {
  it("accepts known condition, endoscopy and biopsy values", () => {
    expect(isConditionKey("gallbladder")).toBe(true);
    expect(isEndoscopyStatus("colonoscopy_booked")).toBe(true);
    expect(isBiopsyStatus("result_ready")).toBe(true);
  });

  it("rejects unknown values", () => {
    for (const bad of ["status", "Gallbladder", "", null, undefined, 3]) {
      expect(isConditionKey(bad)).toBe(false);
      expect(isEndoscopyStatus(bad)).toBe(false);
      expect(isBiopsyStatus(bad)).toBe(false);
    }
  });
});

describe("patient reference ↔ db id", () => {
  it("round-trips PT- references", () => {
    expect(patientDbIdFromRef("PT-4821")).toBe(4821);
    expect(patientEndpoint("PT-4821")).toBe("/api/admin/patients/4821");
  });

  it("rejects malformed references", () => {
    for (const bad of ["APT-4821", "PT-0", "PT-abc", "PT--4", "", "PT-1.5"]) {
      expect(patientDbIdFromRef(bad)).toBeNull();
      expect(patientEndpoint(bad)).toBeNull();
    }
  });
});

describe("rowToPatient", () => {
  it("maps a row to a directory patient", () => {
    expect(rowToPatient(row())).toEqual({
      id: "PT-4821",
      dbId: 77,
      name: "Hana Test",
      age: 41,
      sex: "F",
      phone: "+9647500000000",
      conditions: ["gallbladder", "ogd"],
      lastVisitDateKey: "2026-12-01",
      followUpDateKey: "2026-12-27",
      endoscopy: "ogd_booked",
      biopsy: "pending",
      reminderEnabled: true,
      notesCount: 2,
    });
  });

  it("drops condition tags the dashboard does not model", () => {
    expect(rowToPatient(row({ conditions: ["hernia", "unknown", null as unknown as string] })).conditions).toEqual([
      "hernia",
    ]);
  });

  it("degrades unknown endoscopy/biopsy values to none", () => {
    const patient = rowToPatient(row({ endoscopy: "scoped", biopsy: "ready" }));
    expect(patient.endoscopy).toBe("none");
    expect(patient.biopsy).toBe("none");
  });

  it("normalises sex, age and notes count", () => {
    const patient = rowToPatient(row({ sex: "M", age: -3, notesCount: -1 }));
    expect(patient.sex).toBe("M");
    expect(patient.age).toBe(0);
    expect(patient.notesCount).toBe(0);
    expect(rowToPatient(row({ sex: "X" })).sex).toBe("M");
  });

  it("tolerates a null conditions array", () => {
    expect(rowToPatient(row({ conditions: null })).conditions).toEqual([]);
  });

  it("maps every row without reordering", () => {
    const list = rowsToPatients([row({ patientRef: "PT-3" }), row({ patientRef: "PT-1" })]);
    expect(list.map((item) => item.id)).toEqual(["PT-3", "PT-1"]);
  });
});
