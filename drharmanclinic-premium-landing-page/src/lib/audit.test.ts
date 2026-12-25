import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  inserted: [] as Array<Record<string, unknown>>,
  fail: false,
}));

vi.mock("@/db", () => ({
  getDb: () => ({
    insert: () => ({
      values: async (values: Record<string, unknown>) => {
        if (h.fail) throw new Error("database unreachable");
        h.inserted.push(values);
      },
    }),
  }),
}));

import { recordAudit, STAFF_ACTOR } from "./audit";

describe("recordAudit", () => {
  beforeEach(() => {
    h.inserted = [];
    h.fail = false;
  });

  it("writes a narrow operational record with the default actor", async () => {
    await recordAudit({
      entityType: "appointment",
      entityId: 12,
      entityRef: "APT-12",
      action: "stage_changed",
      detail: "→ confirmed",
    });

    expect(h.inserted).toHaveLength(1);
    expect(h.inserted[0]).toEqual({
      entityType: "appointment",
      entityId: 12,
      entityRef: "APT-12",
      action: "stage_changed",
      detail: "→ confirmed",
      actor: STAFF_ACTOR,
    });
  });

  it("normalises missing detail and honours a custom actor", async () => {
    await recordAudit({
      entityType: "case",
      entityId: 41,
      entityRef: "SG-41",
      action: "stage_changed",
      actor: "reception",
    });
    expect(h.inserted[0].detail).toBeNull();
    expect(h.inserted[0].actor).toBe("reception");
  });

  it("never fails the caller when the audit write breaks", async () => {
    h.fail = true;
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);

    await expect(
      recordAudit({ entityType: "patient", entityId: 77, entityRef: "PT-4821", action: "reminder_updated" }),
    ).resolves.toBeUndefined();

    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
