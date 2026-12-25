import { describe, expect, it } from "vitest";

import { DEFAULT_QUEUE_VIEW, parseQueueView } from "./queue-view";

describe("parseQueueView", () => {
  it("falls back to the default for anything unreadable", () => {
    expect(parseQueueView(null)).toEqual(DEFAULT_QUEUE_VIEW);
    expect(parseQueueView(undefined)).toEqual(DEFAULT_QUEUE_VIEW);
    expect(parseQueueView("pending")).toEqual(DEFAULT_QUEUE_VIEW);
    expect(parseQueueView(42)).toEqual(DEFAULT_QUEUE_VIEW);
    expect(parseQueueView([])).toEqual(DEFAULT_QUEUE_VIEW);
  });

  it("round-trips a saved view", () => {
    const saved = { status: "failed", search: "PT-4821", minAgeHours: 24 };

    expect(parseQueueView(saved)).toEqual(saved);
  });

  it("keeps every supported tab", () => {
    for (const status of ["pending", "failed", "sent"] as const) {
      expect(parseQueueView({ status }).status).toBe(status);
    }
  });

  it("rejects an unknown tab but keeps the rest of the view", () => {
    const view = parseQueueView({ status: "everything", search: "PT-4821", minAgeHours: 6 });

    expect(view.status).toBe("pending");
    expect(view.search).toBe("PT-4821");
    expect(view.minAgeHours).toBe(6);
  });

  it("trims and caps the search", () => {
    expect(parseQueueView({ search: "  PT  4821 " }).search).toBe("PT 4821");
    expect(parseQueueView({ search: "a".repeat(200) }).search).toHaveLength(60);
  });

  it("rejects a non-string search", () => {
    expect(parseQueueView({ search: 7 }).search).toBe("");
  });

  it("rejects a bad age floor but keeps the rest", () => {
    expect(parseQueueView({ status: "sent", minAgeHours: 0 }).minAgeHours).toBeNull();
    expect(parseQueueView({ status: "sent", minAgeHours: -5 }).minAgeHours).toBeNull();
    expect(parseQueueView({ status: "sent", minAgeHours: "24" }).minAgeHours).toBeNull();
    expect(parseQueueView({ status: "sent", minAgeHours: Number.NaN }).minAgeHours).toBeNull();
    expect(parseQueueView({ status: "sent", minAgeHours: 6 }).status).toBe("sent");
  });

  it("caps an absurd age floor", () => {
    expect(parseQueueView({ minAgeHours: 999_999 }).minAgeHours).toBe(24 * 30);
  });
});
