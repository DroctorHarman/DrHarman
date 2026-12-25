import { describe, expect, it } from "vitest";

import {
  QUEUE_EXPORT_HEADER,
  formatAttemptLog,
  queueCsv,
  queueExportFilename,
  type QueueExportRow,
} from "./queue-export";

function row(overrides: Partial<QueueExportRow> = {}): QueueExportRow {
  return {
    patientRef: "PT-4821",
    dueDate: "2026-12-26",
    status: "pending",
    attempts: 1,
    lastError: null,
    attemptLog: [],
    createdAt: "2026-12-24T07:00:00.000Z",
    sentAt: null,
    ...overrides,
  };
}

describe("formatAttemptLog", () => {
  it("returns nothing for a row with no attempts", () => {
    expect(formatAttemptLog([])).toBe("");
  });

  it("writes each attempt on the clinic's clock", () => {
    const log = formatAttemptLog([
      { at: "2026-12-24T07:00:00.000Z", ok: false, error: "Telegram timeout" },
      { at: "2026-12-24T08:30:00.000Z", ok: true },
    ]);

    expect(log).toBe(
      "2026-12-24 10:00 failed: Telegram timeout; 2026-12-24 11:30 delivered",
    );
  });

  it("omits the reason when a failure has none", () => {
    expect(formatAttemptLog([{ at: "2026-12-24T07:00:00.000Z", ok: false }])).toBe(
      "2026-12-24 10:00 failed",
    );
  });

  it("rolls the date over at Iraq midnight", () => {
    // 21:30 UTC on 24 Dec is 00:30 on 25 Dec in Baghdad.
    expect(formatAttemptLog([{ at: "2026-12-24T21:30:00.000Z", ok: true }])).toBe(
      "2026-12-25 00:30 delivered",
    );
  });
});

describe("queueCsv", () => {
  it("always writes a header row", () => {
    const csv = queueCsv([]);

    expect(csv.split("\n")).toHaveLength(1);
    expect(csv).toBe(QUEUE_EXPORT_HEADER.map((label) => `"${label}"`).join(","));
  });

  it("writes one line per reminder after the header", () => {
    expect(queueCsv([row(), row({ patientRef: "PT-1002" })]).split("\n")).toHaveLength(3);
  });

  it("quotes every cell and carries the attempt history", () => {
    const line = queueCsv([
      row({
        status: "failed",
        attempts: 3,
        lastError: "Telegram timeout",
        attemptLog: [{ at: "2026-12-24T07:00:00.000Z", ok: false, error: "Telegram timeout" }],
      }),
    ]).split("\n")[1];

    expect(line).toBe(
      '"2026-12-24 10:00","PT-4821","2026-12-26","failed","3","Telegram timeout",' +
        '"2026-12-24 10:00 failed: Telegram timeout",""',
    );
  });

  it("writes the delivered time for a sent reminder", () => {
    const line = queueCsv([
      row({ status: "sent", sentAt: "2026-12-24T09:00:00.000Z" }),
    ]).split("\n")[1];

    expect(line.endsWith('"2026-12-24 12:00"')).toBe(true);
  });

  it("keeps commas and quotes inside a cell", () => {
    const csv = queueCsv([
      row({ lastError: 'said "no", then hung up', attemptLog: [] }),
    ]);

    expect(csv.split("\n")).toHaveLength(2);
    expect(csv).toContain('"said ""no"", then hung up"');
  });

  it("never writes a patient name, phone or note", () => {
    const raw = queueCsv([row()]).toLowerCase();

    for (const forbidden of ["phone", "name", "note", "payload"]) {
      expect(raw).not.toContain(forbidden);
    }
  });
});

describe("queueExportFilename", () => {
  it("names the file after the clinic's day and the tab", () => {
    expect(queueExportFilename("2026-12-24", "failed")).toBe(
      "reminder-queue-2026-12-24-failed.csv",
    );
  });

  it("adds the filters that narrowed the export", () => {
    expect(queueExportFilename("2026-12-24", "all", ["PT 4821", "24h"])).toBe(
      "reminder-queue-2026-12-24-all-pt-4821-24h.csv",
    );
  });

  it("drops blank filter parts", () => {
    expect(queueExportFilename("2026-12-24", "all", [null, ""])).toBe(
      "reminder-queue-2026-12-24-all.csv",
    );
  });
});
