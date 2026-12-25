import { describe, expect, it } from "vitest";

import {
  CASE_STAGE_KEYS,
  caseDbIdFromRef,
  caseStageEndpoint,
  isCaseStageKey,
  isProcedureKey,
  isStageState,
  rowToCase,
  rowsToCases,
  stagePatchBody,
  STAGE_STATES,
  type CaseRow,
} from "./case-sync";

function row(overrides: Partial<CaseRow> = {}): CaseRow {
  return {
    id: 41,
    caseRef: "SG-201",
    patientId: "PT-0041",
    patientName: "Omar Test",
    procedure: "hernia_mesh",
    caseDate: "2026-12-28",
    caseTime: "17:30",
    theatreRoom: "CMC Theatre 2",
    stagePreOp: "complete",
    stageConsent: "in_progress",
    stageTheatre: "pending",
    stageFollowUp: "blocked",
    followUpDate: "2027-01-11",
    notes: "Day-case list.",
    anaesthetist: "Dr. Sherzad A.",
    createdAt: new Date("2026-12-20T08:00:00.000Z"),
    updatedAt: new Date("2026-12-24T08:00:00.000Z"),
    ...overrides,
  };
}

describe("case stage validation", () => {
  it("accepts the four stages and four states", () => {
    expect(CASE_STAGE_KEYS).toEqual(["preOp", "consent", "theatre", "followUp"]);
    expect(STAGE_STATES).toEqual(["pending", "in_progress", "complete", "blocked"]);
    for (const stage of CASE_STAGE_KEYS) expect(isCaseStageKey(stage)).toBe(true);
    for (const state of STAGE_STATES) expect(isStageState(state)).toBe(true);
  });

  it("rejects unknown values", () => {
    for (const bad of ["status", "PreOp", "", null, undefined, 7]) {
      expect(isCaseStageKey(bad)).toBe(false);
      expect(isStageState(bad)).toBe(false);
    }
  });

  it("accepts only known procedures", () => {
    expect(isProcedureKey("lap_chole")).toBe(true);
    expect(isProcedureKey("colonoscopy")).toBe(true);
    expect(isProcedureKey("open_heart")).toBe(false);
    expect(isProcedureKey("")).toBe(false);
    expect(isProcedureKey(null)).toBe(false);
  });
});

describe("case reference ↔ db id", () => {
  it("round-trips SG- references", () => {
    expect(caseDbIdFromRef("SG-201")).toBe(201);
    expect(caseStageEndpoint("SG-201")).toBe("/api/admin/cases/201");
  });

  it("rejects anything that is not a plain reference", () => {
    for (const bad of ["CASE-201", "SG-0", "SG-abc", "SG--5", "", "SG-1.5"]) {
      expect(caseDbIdFromRef(bad)).toBeNull();
      expect(caseStageEndpoint(bad)).toBeNull();
    }
  });
});

describe("rowToCase", () => {
  it("maps a row to a registry case", () => {
    const item = rowToCase(row());
    expect(item).not.toBeNull();
    expect(item).toMatchObject({
      id: "SG-201",
      dbId: 41,
      patientId: "PT-0041",
      patientName: "Omar Test",
      procedure: "hernia_mesh",
      dateKey: "2026-12-28",
      time: "17:30",
      theatre: "CMC Theatre 2",
      followUpDateKey: "2027-01-11",
      anaesthetist: "Dr. Sherzad A.",
    });
    expect(item?.stages).toEqual({
      preOp: "complete",
      consent: "in_progress",
      theatre: "pending",
      followUp: "blocked",
    });
  });

  it("rejects rows with a procedure the dashboard does not model", () => {
    expect(rowToCase(row({ procedure: "open_heart" }))).toBeNull();
    expect(rowToCase(row({ procedure: "" }))).toBeNull();
  });

  it("degrades unknown stages to pending", () => {
    const item = rowToCase(row({ stagePreOp: "done", stageConsent: "hacked" }));
    expect(item?.stages.preOp).toBe("pending");
    expect(item?.stages.consent).toBe("pending");
  });

  it("falls back to Theatre 1 for an unrecognised room", () => {
    expect(rowToCase(row({ theatreRoom: "Ward 3" }))?.theatre).toBe("CMC Theatre 1");
  });

  it("tolerates nullable clinical fields", () => {
    const item = rowToCase(row({ caseTime: null, followUpDate: null, notes: null, anaesthetist: null }));
    expect(item?.time).toBe("Any time");
    expect(item?.followUpDateKey).toBeNull();
    expect(item?.notes).toBe("");
    expect(item?.anaesthetist).toBe("");
  });

  it("drops only the invalid rows when mapping a list", () => {
    const cases = rowsToCases([
      row({ caseRef: "SG-1", procedure: "lap_chole" }),
      row({ caseRef: "SG-2", procedure: "nope" }),
      row({ caseRef: "SG-3", procedure: "ogd" }),
    ]);
    expect(cases.map((item) => item.id)).toEqual(["SG-1", "SG-3"]);
  });
});

describe("stagePatchBody", () => {
  it("builds the PATCH payload", () => {
    expect(stagePatchBody("consent", "complete")).toEqual({ stage: "consent", value: "complete" });
  });
});
