// @vitest-environment jsdom

import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  syncMode: "server" as "server" | "local",
  now: new Date("2026-12-24T10:00:00.000Z"),
}));

vi.mock("@/components/dashboard/providers/ClinicProvider", () => ({
  useClinic: () => ({
    syncMode: h.syncMode,
    requests: [],
    cases: [],
    now: h.now,
  }),
}));

import { ReminderKpi } from "./ReminderKpi";
import { remindersWaiting } from "./useOpsOverview";

type QueueShape = {
  pending: number;
  sent: number;
  failed: number;
  retryable: number;
  exhausted: number;
  oldestPendingHours: number | null;
};

function summary(overrides: Partial<QueueShape> = {}) {
  return {
    queue: {
      pending: 4,
      sent: 9,
      failed: 1,
      retryable: 1,
      exhausted: 0,
      oldestPendingHours: 6,
      ...overrides,
    },
    staleRequests: { count: 0, oldestHours: null },
    staleCases: { count: 0, oldestDays: null },
    generatedAt: "2026-12-24T09:00:00.000Z",
  };
}

function stubFetch(payload: unknown, ok = true) {
  return vi.fn().mockResolvedValue({
    ok,
    json: async () => payload,
  });
}

beforeEach(() => {
  h.syncMode = "server";
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("ReminderKpi", () => {
  it("adds queued and failed reminders into one number", async () => {
    vi.stubGlobal("fetch", stubFetch(summary()));

    render(<ReminderKpi />);

    await waitFor(() => expect(screen.getByText("Reminders waiting")).toBeTruthy());
    expect(screen.getByText("5")).toBeTruthy();
    expect(screen.getByText("1 failed · 4 queued")).toBeTruthy();
  });

  it("reads the queue as quiet when nothing is waiting", async () => {
    vi.stubGlobal(
      "fetch",
      stubFetch(summary({ pending: 0, failed: 0, sent: 12 })),
    );

    render(<ReminderKpi />);

    await waitFor(() => expect(screen.getByText("Nothing waiting")).toBeTruthy());
    expect(screen.getByText("0")).toBeTruthy();
  });

  it("shows the synthetic queue in demo mode without calling the API", async () => {
    const fetchMock = stubFetch(summary());
    h.syncMode = "local";
    vi.stubGlobal("fetch", fetchMock);

    render(<ReminderKpi />);

    await waitFor(() => expect(screen.getByText("Reminders waiting")).toBeTruthy());
    expect(fetchMock).not.toHaveBeenCalled();
    // The synthetic outbox has two queued and two failed reminders.
    expect(screen.getByText("4")).toBeTruthy();
    expect(screen.getByText("2 failed · 2 queued")).toBeTruthy();
  });

  it("degrades to an unavailable state when the API fails", async () => {
    vi.stubGlobal("fetch", stubFetch({ error: "unauthorized" }, false));

    render(<ReminderKpi />);

    await waitFor(() => expect(screen.getByText("—")).toBeTruthy());
    expect(screen.getByText("Reminder queue unavailable")).toBeTruthy();
  });

  it("links through to the operations page", async () => {
    vi.stubGlobal("fetch", stubFetch(summary()));

    render(<ReminderKpi />);

    await waitFor(() => expect(screen.getByText("Reminders waiting")).toBeTruthy());
    const card = screen.getByText("Reminders waiting").closest("a");
    expect(card?.getAttribute("href")).toBe("/ops");
  });
});

describe("remindersWaiting", () => {
  it("adds queued and failed, and ignores delivered", () => {
    expect(remindersWaiting({ pending: 4, sent: 99, failed: 1, retryable: 0, exhausted: 0, oldestPendingHours: 3 })).toBe(5);
  });

  it("is zero when the queue is clear", () => {
    expect(remindersWaiting({ pending: 0, sent: 12, failed: 0, retryable: 0, exhausted: 0, oldestPendingHours: null })).toBe(0);
  });
});
