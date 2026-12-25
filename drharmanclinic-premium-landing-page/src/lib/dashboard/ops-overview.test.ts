import { describe, expect, it } from "vitest";

import {
  MAX_QUEUE_AGE_HOURS,
  MAX_QUEUE_SEARCH_LENGTH,
  buildOpsOverview,
  countStaleRequests,
  followUpAgeDays,
  isOverdueFollowUp,
  clampQueuePage,
  normaliseRequestStatus,
  parseQueueQuery,
  queueOffset,
  type OpsCaseRow,
  type OpsOutboxRow,
  type OpsRequestRow,
} from "./ops-overview";

const NOW = new Date("2026-12-24T10:00:00.000Z");
const HOUR = 3_600_000;
const DAY = 86_400_000;

function request(status: string, hoursAgo: number): OpsRequestRow {
  return { status, createdAt: new Date(NOW.getTime() - hoursAgo * HOUR).toISOString() };
}

function outbox(status: string, attempts: number, hoursAgo = 1): OpsOutboxRow {
  return { status, attempts, createdAt: new Date(NOW.getTime() - hoursAgo * HOUR).toISOString() };
}

function surgicalCase(followUpDate: string | null, stageFollowUp = "pending"): OpsCaseRow {
  return { followUpDate, stageFollowUp };
}

describe("buildOpsOverview — reminder queue", () => {
  it("counts each outbox status", () => {
    const summary = buildOpsOverview(
      {
        requests: [],
        cases: [],
        outbox: [outbox("sent", 1), outbox("sent", 1), outbox("pending", 0), outbox("failed", 5)],
      },
      NOW,
    );

    expect(summary.queue.sent).toBe(2);
    expect(summary.queue.pending).toBe(1);
    expect(summary.queue.failed).toBe(1);
  });

  it("treats an exhausted row as no longer retryable", () => {
    const summary = buildOpsOverview(
      { requests: [], cases: [], outbox: [outbox("pending", 5), outbox("pending", 1)] },
      NOW,
    );

    expect(summary.queue.pending).toBe(2);
    expect(summary.queue.retryable).toBe(1);
  });

  it("counts exhausted failures separately", () => {
    const summary = buildOpsOverview(
      {
        requests: [],
        cases: [],
        outbox: [outbox("failed", 5), outbox("failed", 3)],
      },
      NOW,
    );

    expect(summary.queue.failed).toBe(2);
    expect(summary.queue.exhausted).toBe(1);
  });

  it("reports the age of the oldest pending row in whole hours", () => {
    const summary = buildOpsOverview(
      {
        requests: [],
        cases: [],
        outbox: [outbox("pending", 0, 26), outbox("pending", 0, 3)],
      },
      NOW,
    );

    expect(summary.queue.oldestPendingHours).toBe(26);
  });

  it("returns null oldest age when nothing is queued", () => {
    const summary = buildOpsOverview({ requests: [], cases: [], outbox: [] }, NOW);
    expect(summary.queue.oldestPendingHours).toBeNull();
  });

  it("treats an unknown status as still queued", () => {
    const summary = buildOpsOverview(
      { requests: [], cases: [], outbox: [outbox("queued", 0)] },
      NOW,
    );
    expect(summary.queue.pending).toBe(1);
  });
});

describe("buildOpsOverview — stale requests", () => {
  it("counts pending-stage requests older than 24 hours", () => {
    const summary = buildOpsOverview(
      {
        requests: [request("new", 30), request("callback", 2), request("confirmed", 40)],
        cases: [],
        outbox: [],
      },
      NOW,
    );

    expect(summary.staleRequests.count).toBe(1);
  });

  it("reports the oldest stale age", () => {
    const summary = buildOpsOverview(
      {
        requests: [request("new", 30), request("reviewed", 50)],
        cases: [],
        outbox: [],
      },
      NOW,
    );

    expect(summary.staleRequests.oldestHours).toBe(50);
  });

  it("ignores confirmed and completed requests", () => {
    const summary = buildOpsOverview(
      {
        requests: [request("confirmed", 200), request("completed", 200), request("no_show", 200)],
        cases: [],
        outbox: [],
      },
      NOW,
    );

    expect(summary.staleRequests.count).toBe(0);
    expect(summary.staleRequests.oldestHours).toBeNull();
  });

  it("treats an unrecognised stage as New", () => {
    expect(normaliseRequestStatus("nonsense")).toBe("new");
    const summary = buildOpsOverview(
      { requests: [request("nonsense", 30)], cases: [], outbox: [] },
      NOW,
    );
    expect(summary.staleRequests.count).toBe(1);
  });
});

describe("buildOpsOverview — stale cases", () => {
  it("counts follow-ups that are overdue and not complete", () => {
    const summary = buildOpsOverview(
      {
        requests: [],
        cases: [
          surgicalCase("2026-12-20"),
          surgicalCase("2026-12-20", "complete"),
          surgicalCase("2026-12-30"),
          surgicalCase(null),
        ],
        outbox: [],
      },
      NOW,
    );

    expect(summary.staleCases.count).toBe(1);
  });

  it("reports how many days overdue the oldest case is", () => {
    const summary = buildOpsOverview(
      {
        requests: [],
        cases: [surgicalCase("2026-12-18"), surgicalCase("2026-12-22")],
        outbox: [],
      },
      NOW,
    );

    expect(summary.staleCases.count).toBe(2);
    expect(summary.staleCases.oldestDays).toBe(6);
  });

  it("does not count a follow-up due today", () => {
    const summary = buildOpsOverview(
      { requests: [], cases: [surgicalCase("2026-12-24")], outbox: [] },
      NOW,
    );

    expect(summary.staleCases.count).toBe(0);
  });

  it("ignores an unparseable follow-up date", () => {
    const summary = buildOpsOverview(
      { requests: [], cases: [surgicalCase("not-a-date")], outbox: [] },
      NOW,
    );

    expect(summary.staleCases.count).toBe(0);
    expect(summary.staleCases.oldestDays).toBeNull();
  });
});

describe("buildOpsOverview — shape", () => {
  it("stamps when it ran", () => {
    const summary = buildOpsOverview({ requests: [], cases: [], outbox: [] }, NOW);
    expect(summary.generatedAt).toBe(NOW.toISOString());
  });

  it("reports zeros for an empty clinic", () => {
    const summary = buildOpsOverview({ requests: [], cases: [], outbox: [] }, NOW);
    expect(summary.queue).toEqual({
      pending: 0,
      sent: 0,
      failed: 0,
      retryable: 0,
      exhausted: 0,
      oldestPendingHours: null,
    });
    expect(summary.staleRequests).toEqual({ count: 0, oldestHours: null });
    expect(summary.staleCases).toEqual({ count: 0, oldestDays: null });
  });

  it("uses whole-day arithmetic across a month boundary", () => {
    const summary = buildOpsOverview(
      { requests: [], cases: [surgicalCase("2026-11-30")], outbox: [] },
      NOW,
    );

    expect(summary.staleCases.oldestDays).toBe(24);
  });

  it("does not go negative for a future-dated row", () => {
    const summary = buildOpsOverview(
      { requests: [], cases: [], outbox: [outbox("pending", 0, -5)] },
      NOW,
    );

    expect(summary.queue.oldestPendingHours).toBe(0);
  });

  it("keeps the day constant aligned with the calendar", () => {
    expect(DAY).toBe(24 * HOUR);
  });
});

describe("parseQueueQuery", () => {
  it("defaults to the queued tab on the first page", () => {
    expect(parseQueueQuery("http://localhost/api/admin/ops/queue")).toEqual({
      status: "pending",
      page: 1,
      pageSize: 10,
      search: "",
      minAgeHours: null,
    });
  });

  it("accepts each known status", () => {
    for (const status of ["pending", "failed", "sent"]) {
      expect(parseQueueQuery(`http://x/?status=${status}`).status).toBe(status);
    }
  });

  it("falls back to queued for an unknown status", () => {
    expect(parseQueueQuery("http://x/?status=everything").status).toBe("pending");
  });

  it("accepts a supported page size and rejects the rest", () => {
    expect(parseQueueQuery("http://x/?pageSize=25").pageSize).toBe(25);
    expect(parseQueueQuery("http://x/?pageSize=7").pageSize).toBe(10);
  });

  it("clamps page numbers below one", () => {
    expect(parseQueueQuery("http://x/?page=0").page).toBe(1);
    expect(parseQueueQuery("http://x/?page=-9").page).toBe(1);
  });

  it("ignores a non-numeric page", () => {
    expect(parseQueueQuery("http://x/?page=abc").page).toBe(1);
  });

  it("accepts a URL instance", () => {
    expect(parseQueueQuery(new URL("http://x/?status=failed&page=3")).status).toBe("failed");
  });
});

describe("queueOffset", () => {
  it("offsets by page size", () => {
    expect(queueOffset({ status: "pending", page: 1, pageSize: 10, search: "", minAgeHours: null })).toBe(0);
    expect(queueOffset({ status: "pending", page: 3, pageSize: 25, search: "", minAgeHours: null })).toBe(
      50,
    );
  });
});

describe("clampQueuePage", () => {
  it("keeps a valid page unchanged", () => {
    expect(clampQueuePage(2, 30, 10)).toBe(2);
  });

  it("clamps past the last page", () => {
    expect(clampQueuePage(9, 25, 10)).toBe(3);
  });

  it("clamps below the first page", () => {
    expect(clampQueuePage(0, 25, 10)).toBe(1);
  });

  it("never returns zero for an empty queue", () => {
    expect(clampQueuePage(1, 0, 10)).toBe(1);
  });

  it("survives a zero page size", () => {
    expect(clampQueuePage(4, 10, 0)).toBe(4);
  });

  it("reads a reference search, trimmed and capped", () => {
    expect(parseQueueQuery(new URL("http://x/?q=PT-4821")).search).toBe("PT-4821");
    expect(parseQueueQuery(new URL("http://x/?q=%20%20PT%204821%20")).search).toBe("PT 4821");
    expect(parseQueueQuery(new URL(`http://x/?q=${"a".repeat(200)}`)).search).toHaveLength(
      MAX_QUEUE_SEARCH_LENGTH,
    );
    expect(parseQueueQuery(new URL("http://x/")).search).toBe("");
  });

  it("reads an age floor and rejects junk", () => {
    expect(parseQueueQuery(new URL("http://x/?minAgeHours=24")).minAgeHours).toBe(24);
    expect(parseQueueQuery(new URL("http://x/?minAgeHours=0")).minAgeHours).toBeNull();
    expect(parseQueueQuery(new URL("http://x/?minAgeHours=-5")).minAgeHours).toBeNull();
    expect(parseQueueQuery(new URL("http://x/?minAgeHours=nope")).minAgeHours).toBeNull();
    expect(parseQueueQuery(new URL("http://x/")).minAgeHours).toBeNull();
  });

  it("caps an absurd age floor", () => {
    expect(parseQueueQuery(new URL("http://x/?minAgeHours=999999")).minAgeHours).toBe(
      MAX_QUEUE_AGE_HOURS,
    );
  });
});

describe("countStaleRequests", () => {
  it("counts only pending rows past the threshold", () => {
    const result = countStaleRequests(
      [
        { status: "new", createdAt: new Date(NOW.getTime() - 30 * HOUR) },
        { status: "reviewed", createdAt: new Date(NOW.getTime() - 25 * HOUR) },
        { status: "confirmed", createdAt: new Date(NOW.getTime() - 90 * HOUR) },
        { status: "new", createdAt: new Date(NOW.getTime() - 2 * HOUR) },
      ],
      NOW,
    );

    expect(result.count).toBe(2);
    expect(result.oldestHours).toBe(30);
  });

  it("reports nothing when the queue is fresh", () => {
    expect(countStaleRequests([], NOW)).toEqual({ count: 0, oldestHours: null });
  });

  it("ignores a row with an unreadable timestamp", () => {
    expect(countStaleRequests([{ status: "new", createdAt: "nonsense" }], NOW)).toEqual({
      count: 0,
      oldestHours: null,
    });
  });
});

describe("follow-up age rules", () => {
  it("reports days since the follow-up date", () => {
    expect(followUpAgeDays("2026-12-20", "2026-12-24")).toBe(4);
    expect(followUpAgeDays("2026-12-30", "2026-12-24")).toBe(-6);
  });

  it("is overdue only once the date has passed", () => {
    expect(isOverdueFollowUp("2026-12-20", "2026-12-24")).toBe(true);
    expect(isOverdueFollowUp("2026-12-24", "2026-12-24")).toBe(false);
    expect(isOverdueFollowUp("2026-12-30", "2026-12-24")).toBe(false);
  });
});
