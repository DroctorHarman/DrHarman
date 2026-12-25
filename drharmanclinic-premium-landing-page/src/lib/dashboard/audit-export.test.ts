import { describe, expect, it } from "vitest";

import {
  AUDIT_EXPORT_HEADER,
  auditCsv,
  auditExportFilename,
  type AuditExportRow,
} from "./audit-export";

function row(overrides: Partial<AuditExportRow> = {}): AuditExportRow {
  return {
    createdAt: "2026-12-24T18:14:00.000Z",
    entityType: "appointment",
    entityRef: "PT-4821",
    action: "stage_changed",
    detail: "→ confirmed",
    actor: "owner",
    ...overrides,
  };
}

describe("auditCsv", () => {
  it("always writes a header row", () => {
    const csv = auditCsv([]);

    expect(csv.split("\n")).toHaveLength(1);
    expect(csv).toBe(AUDIT_EXPORT_HEADER.map((label) => `"${label}"`).join(","));
  });

  it("writes one line per event after the header", () => {
    const csv = auditCsv([row(), row({ entityRef: "PT-1002" })]);

    expect(csv.split("\n")).toHaveLength(3);
  });

  it("quotes every cell", () => {
    const line = auditCsv([row()]).split("\n")[1];

    expect(line).toBe('"2026-12-24 21:14","appointment","PT-4821","stage_changed","→ confirmed","owner"');
  });

  it("writes the clinic's wall clock, not UTC", () => {
    // 21:30 UTC on 24 Dec is 00:30 on 25 Dec in Baghdad.
    const line = auditCsv([row({ createdAt: "2026-12-24T21:30:00.000Z" })]).split("\n")[1];

    expect(line).toContain('"2026-12-25 00:30"');
  });

  it("doubles inner quotes so a cell can never break the row", () => {
    const line = auditCsv([row({ detail: 'said "confirmed" on the phone' })]).split("\n")[1];

    expect(line).toContain('"said ""confirmed"" on the phone"');
    expect(line.split('","')).toHaveLength(6);
  });

  it("keeps commas inside a detail line inside its cell", () => {
    const csv = auditCsv([row({ detail: "confirmed, then surgery" })]);

    expect(csv.split("\n")).toHaveLength(2);
    expect(csv).toContain('"confirmed, then surgery"');
  });

  it("writes an empty cell for a missing detail or actor", () => {
    const line = auditCsv([row({ detail: null, actor: null })]).split("\n")[1];

    expect(line).toBe('"2026-12-24 21:14","appointment","PT-4821","stage_changed","",""');
  });

  it("writes an empty timestamp for an unreadable instant", () => {
    const line = auditCsv([row({ createdAt: "nonsense" })]).split("\n")[1];

    expect(line.startsWith('"","appointment"')).toBe(true);
  });
});

describe("auditExportFilename", () => {
  it("names the file after the clinic's day", () => {
    expect(auditExportFilename("2026-12-24")).toBe("audit-trail-2026-12-24.csv");
  });

  it("adds the active filter", () => {
    expect(auditExportFilename("2026-12-24", { filter: "case" })).toBe(
      "audit-trail-2026-12-24-case.csv",
    );
  });

  it("skips the all filter", () => {
    expect(auditExportFilename("2026-12-24", { filter: "all" })).toBe(
      "audit-trail-2026-12-24.csv",
    );
  });

  it("adds a slugified search term", () => {
    expect(auditExportFilename("2026-12-24", { filter: "appointment", search: "PT 4821" })).toBe(
      "audit-trail-2026-12-24-appointment-pt-4821.csv",
    );
  });

  it("strips punctuation that is unsafe in a filename", () => {
    expect(auditExportFilename("2026-12-24", { search: "nurse.ahmed/../x" })).toBe(
      "audit-trail-2026-12-24-nurse-ahmed-x.csv",
    );
  });

  it("caps the search slug", () => {
    const name = auditExportFilename("2026-12-24", { search: "a".repeat(80) });

    expect(name.endsWith(`${"a".repeat(32)}.csv`)).toBe(true);
  });

  it("ignores a blank search", () => {
    expect(auditExportFilename("2026-12-24", { search: "   " })).toBe(
      "audit-trail-2026-12-24.csv",
    );
  });
});
