import { describe, expect, it } from "vitest";

import { AUDIT_FILTERS, MAX_AUDIT_QUERY_LENGTH } from "./audit-filter";
import { DEFAULT_AUDIT_VIEW, parseAuditView } from "./audit-view";

describe("parseAuditView", () => {
  it("falls back to the default for anything unreadable", () => {
    expect(parseAuditView(null)).toEqual(DEFAULT_AUDIT_VIEW);
    expect(parseAuditView(undefined)).toEqual(DEFAULT_AUDIT_VIEW);
    expect(parseAuditView("staff")).toEqual(DEFAULT_AUDIT_VIEW);
    expect(parseAuditView(7)).toEqual(DEFAULT_AUDIT_VIEW);
    expect(parseAuditView([])).toEqual(DEFAULT_AUDIT_VIEW);
  });

  it("round-trips a saved view", () => {
    const saved = { filter: "case", search: "SG-201" };

    expect(parseAuditView(saved)).toEqual(saved);
  });

  it("keeps every supported filter", () => {
    for (const filter of AUDIT_FILTERS) {
      expect(parseAuditView({ filter }).filter).toBe(filter);
    }
  });

  it("rejects an unknown filter but keeps the search", () => {
    const view = parseAuditView({ filter: "everything", search: "PT-4821" });

    expect(view.filter).toBe("all");
    expect(view.search).toBe("PT-4821");
  });

  it("trims and caps the search", () => {
    expect(parseAuditView({ search: "  PT  4821 " }).search).toBe("PT 4821");
    expect(parseAuditView({ search: "a".repeat(500) }).search).toHaveLength(MAX_AUDIT_QUERY_LENGTH);
  });

  it("rejects a non-string search", () => {
    expect(parseAuditView({ filter: "staff", search: 7 }).search).toBe("");
    expect(parseAuditView({ filter: "staff", search: 7 }).filter).toBe("staff");
  });
});
