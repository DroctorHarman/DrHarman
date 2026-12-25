import { describe, expect, it } from "vitest";

import { csvCell, csvDocument, csvFilename, slugify } from "./csv";

describe("csvCell", () => {
  it("wraps a plain value in quotes", () => {
    expect(csvCell("PT-4821")).toBe('"PT-4821"');
  });

  it("doubles inner quotes", () => {
    expect(csvCell('said "no"')).toBe('"said ""no"""');
  });

  it("writes numbers without decoration", () => {
    expect(csvCell(7)).toBe('"7"');
  });

  it("writes null and undefined as an empty cell", () => {
    expect(csvCell(null)).toBe('""');
    expect(csvCell(undefined)).toBe('""');
  });

  it("keeps a comma inside the cell", () => {
    expect(csvCell("a, b")).toBe('"a, b"');
  });

  it("keeps a newline inside the cell", () => {
    expect(csvCell("line one\nline two")).toBe('"line one\nline two"');
  });
});

describe("csvDocument", () => {
  it("writes just the header when there are no rows", () => {
    expect(csvDocument(["A", "B"], [])).toBe('"A","B"');
  });

  it("writes one line per row", () => {
    const csv = csvDocument(
      ["A", "B"],
      [
        ["1", "2"],
        ["3", "4"],
      ],
    );

    expect(csv.split("\n")).toEqual(['"A","B"', '"1","2"', '"3","4"']);
  });

  it("joins with commas and no trailing separator", () => {
    const csv = csvDocument(["A"], [["x"]]);

    expect(csv).toBe('"A"\n"x"');
  });
});

describe("slugify", () => {
  it("lowercases and dashes punctuation", () => {
    expect(slugify("Nurse.Ahmed")).toBe("nurse-ahmed");
  });

  it("collapses runs of separators", () => {
    expect(slugify("a  --  b")).toBe("a-b");
  });

  it("trims leading and trailing dashes", () => {
    expect(slugify("../x/")).toBe("x");
  });

  it("caps the length", () => {
    expect(slugify("a".repeat(80))).toHaveLength(32);
  });

  it("returns nothing for a blank value", () => {
    expect(slugify("   ")).toBe("");
  });
});

describe("csvFilename", () => {
  it("names a plain export after the clinic's day", () => {
    expect(csvFilename("audit-trail", "2026-12-24")).toBe("audit-trail-2026-12-24.csv");
  });

  it("adds the parts that narrow the export", () => {
    expect(csvFilename("audit-trail", "2026-12-24", ["case", "PT 4821"])).toBe(
      "audit-trail-2026-12-24-case-pt-4821.csv",
    );
  });

  it("drops blank parts", () => {
    expect(csvFilename("audit-trail", "2026-12-24", ["", null, "case"])).toBe(
      "audit-trail-2026-12-24-case.csv",
    );
  });

  it("slugifies each part", () => {
    expect(csvFilename("reminder-queue", "2026-12-24", ["all"])).toBe(
      "reminder-queue-2026-12-24-all.csv",
    );
  });
});
