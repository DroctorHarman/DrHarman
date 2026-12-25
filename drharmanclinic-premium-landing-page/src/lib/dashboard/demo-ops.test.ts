import { describe, expect, it } from "vitest";

import {
  buildDemoOverview,
  demoOutboxRows,
  filterDemoQueue,
  paginateDemoRows,
} from "./demo-ops";

const NOW = new Date("2026-12-24T10:00:00.000Z");

describe("demoOutboxRows", () => {
  it("covers every queue tab", () => {
    const statuses = new Set(demoOutboxRows(NOW).map((row) => row.status));
    expect(statuses).toEqual(new Set(["pending", "failed", "sent"]));
  });

  it("is deterministic for a given time", () => {
    expect(demoOutboxRows(NOW)).toEqual(demoOutboxRows(NOW));
  });

  it("keeps attempt history bounded and ordered", () => {
    for (const row of demoOutboxRows(NOW)) {
      expect(row.attemptLog.length).toBeLessThanOrEqual(5);
      expect(row.attempts).toBeGreaterThanOrEqual(row.attemptLog.length);
    }
  });

  it("only marks a row sent when it has a sent timestamp", () => {
    for (const row of demoOutboxRows(NOW)) {
      expect(row.status === "sent").toBe(row.sentAt !== null);
    }
  });
});

describe("buildDemoOverview", () => {
  it("counts the synthetic queue", () => {
    const summary = buildDemoOverview({ requests: [], cases: [] }, NOW);

    expect(summary.queue.pending).toBe(2);
    expect(summary.queue.failed).toBe(2);
    expect(summary.queue.sent).toBe(3);
    expect(summary.queue.exhausted).toBe(2);
    expect(summary.queue.oldestPendingHours).toBe(30);
  });

  it("derives stale requests from the supplied list", () => {
    const summary = buildDemoOverview(
      {
        requests: [
          { status: "new", createdAt: new Date(NOW.getTime() - 30 * 3_600_000).toISOString() },
          { status: "confirmed", createdAt: new Date(NOW.getTime() - 90 * 3_600_000).toISOString() },
        ],
        cases: [],
      },
      NOW,
    );

    expect(summary.staleRequests.count).toBe(1);
    expect(summary.staleRequests.oldestHours).toBe(30);
  });

  it("derives overdue follow-ups from the supplied cases", () => {
    const summary = buildDemoOverview(
      {
        requests: [],
        cases: [
          { followUpDate: "2026-12-01", stageFollowUp: "pending" },
          { followUpDate: "2026-12-30", stageFollowUp: "pending" },
          { followUpDate: "2026-12-01", stageFollowUp: "complete" },
        ],
      },
      NOW,
    );

    expect(summary.staleCases.count).toBe(1);
    expect(summary.staleCases.oldestDays).toBe(23);
  });
});

describe("filterDemoQueue", () => {
  const rows = demoOutboxRows(NOW);

  it("filters by status", () => {
    const result = filterDemoQueue(rows, { status: "failed", page: 1, pageSize: 10 });
    expect(result.total).toBe(2);
    expect(result.rows.every((row) => row.status === "failed")).toBe(true);
  });

  it("paginates", () => {
    const first = filterDemoQueue(rows, { status: "sent", page: 1, pageSize: 2 });
    expect(first.total).toBe(3);
    expect(first.rows).toHaveLength(2);

    const second = filterDemoQueue(rows, { status: "sent", page: 2, pageSize: 2 });
    expect(second.rows).toHaveLength(1);
  });

  it("returns nothing past the last page", () => {
    const result = filterDemoQueue(rows, { status: "sent", page: 9, pageSize: 10 });
    expect(result.rows).toEqual([]);
    expect(result.total).toBe(3);
  });
});

describe("paginateDemoRows", () => {
  const rows = [1, 2, 3, 4, 5];

  it("slices a page and reports the full total", () => {
    expect(paginateDemoRows(rows, { page: 1, pageSize: 2 })).toEqual({ rows: [1, 2], total: 5 });
    expect(paginateDemoRows(rows, { page: 2, pageSize: 2 })).toEqual({ rows: [3, 4], total: 5 });
    expect(paginateDemoRows(rows, { page: 3, pageSize: 2 })).toEqual({ rows: [5], total: 5 });
  });

  it("returns nothing past the last page", () => {
    expect(paginateDemoRows(rows, { page: 9, pageSize: 10 })).toEqual({ rows: [], total: 5 });
  });

  it("keeps the total when the list is empty", () => {
    expect(paginateDemoRows([], { page: 1, pageSize: 10 })).toEqual({ rows: [], total: 0 });
  });
});
