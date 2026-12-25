import { describe, expect, it } from "vitest";

import { auditGroupSuffix, groupAuditEvents, type AuditGroupInput } from "./audit-group";

function row(overrides: Partial<AuditGroupInput> = {}): AuditGroupInput {
  return {
    id: 1,
    entityType: "appointment",
    entityRef: "PT-4821",
    action: "stage_changed",
    detail: "→ confirmed",
    actor: "owner",
    createdAt: "2026-12-24T09:00:00.000Z",
    ...overrides,
  };
}

describe("groupAuditEvents", () => {
  it("returns an empty list for no events", () => {
    expect(groupAuditEvents([])).toEqual([]);
  });

  it("keeps a single row as a group of one", () => {
    const groups = groupAuditEvents([row()]);

    expect(groups).toHaveLength(1);
    expect(groups[0]?.count).toBe(1);
    expect(groups[0]?.older).toEqual([]);
  });

  it("collapses a run of identical changes into one group", () => {
    const groups = groupAuditEvents([
      row({ id: 3, createdAt: "2026-12-24T11:00:00.000Z" }),
      row({ id: 2, createdAt: "2026-12-24T10:00:00.000Z" }),
      row({ id: 1, createdAt: "2026-12-24T09:00:00.000Z" }),
    ]);

    expect(groups).toHaveLength(1);
    expect(groups[0]?.count).toBe(3);
    // The newest row is the headline; the rest follow oldest-first.
    expect(groups[0]?.newest.id).toBe(3);
    expect(groups[0]?.older.map((event) => event.id)).toEqual([2, 1]);
  });

  it("keeps the newest row's detail as the headline", () => {
    const groups = groupAuditEvents([
      row({ id: 2, detail: "→ surgery", createdAt: "2026-12-24T11:00:00.000Z" }),
      row({ id: 1, detail: "→ confirmed", createdAt: "2026-12-24T10:00:00.000Z" }),
    ]);

    expect(groups[0]?.newest.detail).toBe("→ surgery");
  });

  it("does not merge different entities", () => {
    const groups = groupAuditEvents([
      row({ id: 2, entityRef: "PT-4821" }),
      row({ id: 1, entityRef: "PT-1002" }),
    ]);

    expect(groups).toHaveLength(2);
  });

  it("does not merge different actions on the same entity", () => {
    const groups = groupAuditEvents([
      row({ id: 2, action: "reminder_updated", detail: "enabled" }),
      row({ id: 1, action: "stage_changed" }),
    ]);

    expect(groups).toHaveLength(2);
  });

  it("does not merge different entity types that share a reference", () => {
    const groups = groupAuditEvents([
      row({ id: 2, entityType: "case" }),
      row({ id: 1, entityType: "appointment" }),
    ]);

    expect(groups).toHaveLength(2);
  });

  it("does not merge rows that are only separated by another entity", () => {
    const groups = groupAuditEvents([
      row({ id: 3, entityRef: "PT-4821" }),
      row({ id: 2, entityRef: "PT-1002" }),
      row({ id: 1, entityRef: "PT-4821" }),
    ]);

    expect(groups.map((group) => group.count)).toEqual([1, 1, 1]);
  });

  it("gives every group a distinct key", () => {
    const groups = groupAuditEvents([row({ id: 2 }), row({ id: 1 })]);

    expect(new Set(groups.map((group) => group.key)).size).toBe(groups.length);
  });

  it("preserves the incoming order of groups", () => {
    const groups = groupAuditEvents([
      row({ id: 4, entityRef: "PT-9001" }),
      row({ id: 3, entityRef: "PT-9001" }),
      row({ id: 2, entityRef: "PT-4821" }),
    ]);

    expect(groups.map((group) => group.entityRef)).toEqual(["PT-9001", "PT-4821"]);
  });
});

describe("auditGroupSuffix", () => {
  it("adds nothing for a single change", () => {
    expect(auditGroupSuffix(1)).toBe("");
  });

  it("counts a collapsed run", () => {
    expect(auditGroupSuffix(3)).toBe(" · 3 in total");
  });

  it("treats a zero count as a single change", () => {
    expect(auditGroupSuffix(0)).toBe("");
  });
});
