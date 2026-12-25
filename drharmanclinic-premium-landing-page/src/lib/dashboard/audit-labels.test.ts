import { describe, expect, it } from "vitest";

import { AUDIT_ACTION_LABELS, auditActionLabel } from "./audit-labels";

describe("auditActionLabel", () => {
  it("names every action the dashboard can record", () => {
    for (const action of [
      "stage_changed",
      "reminder_updated",
      "account_created",
      "account_enabled",
      "account_disabled",
      "password_reset",
      "reminder_requeued",
    ]) {
      expect(auditActionLabel(action)).not.toBe(action);
    }
  });

  it("falls back to the raw action for anything unknown", () => {
    expect(auditActionLabel("something_new")).toBe("something_new");
    expect(auditActionLabel("")).toBe("");
  });

  it("gives every label a distinct string", () => {
    const labels = Object.values(AUDIT_ACTION_LABELS);

    expect(new Set(labels).size).toBe(labels.length);
  });
});
