import { describe, expect, it } from "vitest";

import {
  AUDIT_FILTERS,
  AUDIT_FILTER_LABELS,
  MAX_AUDIT_QUERY_LENGTH,
  auditFilterEntity,
  parseAuditFilter,
  parseAuditQuery,
} from "./audit-filter";

describe("parseAuditFilter", () => {
  it("defaults to all for a missing value", () => {
    expect(parseAuditFilter(null)).toBe("all");
    expect(parseAuditFilter(undefined)).toBe("all");
    expect(parseAuditFilter("")).toBe("all");
  });

  it("accepts every known filter", () => {
    for (const filter of AUDIT_FILTERS) {
      expect(parseAuditFilter(filter)).toBe(filter);
    }
  });

  it("is case and whitespace insensitive", () => {
    expect(parseAuditFilter("  CASE ")).toBe("case");
    expect(parseAuditFilter("Reminder")).toBe("reminder");
  });

  it("falls back to all for an unknown value", () => {
    expect(parseAuditFilter("everything")).toBe("all");
    expect(parseAuditFilter("appointment; DROP TABLE audit_events")).toBe("all");
  });
});

describe("auditFilterEntity", () => {
  it("maps the all filter to no database predicate", () => {
    expect(auditFilterEntity("all")).toBeUndefined();
  });

  it("maps each concrete filter to its entity type", () => {
    expect(auditFilterEntity("appointment")).toBe("appointment");
    expect(auditFilterEntity("case")).toBe("case");
    expect(auditFilterEntity("patient")).toBe("patient");
    expect(auditFilterEntity("staff")).toBe("staff");
    expect(auditFilterEntity("reminder")).toBe("reminder");
  });
});

describe("AUDIT_FILTER_LABELS", () => {
  it("labels every filter", () => {
    for (const filter of AUDIT_FILTERS) {
      expect(AUDIT_FILTER_LABELS[filter]).toBeTruthy();
    }
  });

  it("keeps labels distinct", () => {
    const labels = AUDIT_FILTERS.map((filter) => AUDIT_FILTER_LABELS[filter]);
    expect(new Set(labels).size).toBe(labels.length);
  });
});

describe("parseAuditQuery", () => {
  it("treats a missing or blank value as no search", () => {
    expect(parseAuditQuery(null)).toBe("");
    expect(parseAuditQuery(undefined)).toBe("");
    expect(parseAuditQuery("")).toBe("");
    expect(parseAuditQuery("   ")).toBe("");
  });

  it("trims and collapses internal whitespace", () => {
    expect(parseAuditQuery("  PT-4821   owner ")).toBe("PT-4821 owner");
  });

  it("caps an over-long term", () => {
    const capped = parseAuditQuery("x".repeat(500));

    expect(capped).toHaveLength(MAX_AUDIT_QUERY_LENGTH);
  });

  it("keeps punctuation a reference might contain", () => {
    expect(parseAuditQuery("SG-201")).toBe("SG-201");
    expect(parseAuditQuery("nurse.ahmed")).toBe("nurse.ahmed");
  });
});
