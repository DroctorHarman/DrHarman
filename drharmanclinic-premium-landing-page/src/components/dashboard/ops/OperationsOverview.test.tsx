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

import { OperationsOverview, type OpsOverviewPayload } from "./OperationsOverview";

const SUMMARY: OpsOverviewPayload = {
  queue: {
    pending: 3,
    sent: 12,
    failed: 2,
    retryable: 1,
    exhausted: 1,
    oldestPendingHours: 26,
  },
  staleRequests: { count: 4, oldestHours: 50 },
  staleCases: { count: 1, oldestDays: 6 },
  generatedAt: "2026-12-24T10:00:00.000Z",
};

const CLEAR: OpsOverviewPayload = {
  queue: { pending: 0, sent: 0, failed: 0, retryable: 0, exhausted: 0, oldestPendingHours: null },
  staleRequests: { count: 0, oldestHours: null },
  staleCases: { count: 0, oldestDays: null },
  generatedAt: "2026-12-24T10:00:00.000Z",
};

function mockFetch(payload: unknown, ok = true) {
  return vi.fn().mockResolvedValue({
    ok,
    json: async () => payload,
  });
}

beforeEach(() => {
  h.syncMode = "server";
  vi.stubGlobal("fetch", mockFetch(SUMMARY));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("OperationsOverview", () => {
  it("renders the queue, delivery and stale-request figures", async () => {
    render(<OperationsOverview />);

    await waitFor(() => expect(screen.getByText("Operations health")).toBeTruthy());
    expect(screen.getByText("Queued reminders")).toBeTruthy();
    expect(screen.getByText("Delivered")).toBeTruthy();
    expect(screen.getByText("Failed")).toBeTruthy();
    expect(screen.getByText("Stale requests")).toBeTruthy();
  });

  it("flags delivery failures and exhausted retries", async () => {
    render(<OperationsOverview />);

    await waitFor(() =>
      expect(screen.getByText("2 reminders failed to deliver")).toBeTruthy(),
    );
    expect(screen.getAllByText(/1 exhausted after 5 attempts/).length).toBeGreaterThan(0);
  });

  it("flags stale requests and overdue follow-ups with links", async () => {
    render(<OperationsOverview />);

    await waitFor(() => expect(screen.getByText(/4 requests unprocessed/)).toBeTruthy());
    expect(screen.getByText("Open the pipeline")).toBeTruthy();
    expect(screen.getByText("Open the case registry")).toBeTruthy();
  });

  it("shows the all-clear state when nothing needs attention", async () => {
    vi.stubGlobal("fetch", mockFetch(CLEAR));
    render(<OperationsOverview />);

    await waitFor(() => expect(screen.getByText("All clear")).toBeTruthy());
    expect(screen.getByText(/No queued reminders/)).toBeTruthy();
  });

  it("shows an error state when the summary cannot be read", async () => {
    vi.stubGlobal("fetch", mockFetch({ error: "server_error" }, false));
    render(<OperationsOverview />);

    await waitFor(() => expect(screen.getByText("Operations summary unavailable")).toBeTruthy());
    expect(screen.getByText("Retry")).toBeTruthy();
  });

  it("shows an error state when the request throws", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("network down")),
    );
    render(<OperationsOverview />);

    await waitFor(() => expect(screen.getByText("Operations summary unavailable")).toBeTruthy());
  });

  it("derives the summary locally in demo mode without calling the API", async () => {
    const fetchMock = mockFetch(SUMMARY);
    h.syncMode = "local";
    vi.stubGlobal("fetch", fetchMock);

    render(<OperationsOverview />);

    await waitFor(() => expect(screen.getByText("Operations health")).toBeTruthy());
    expect(screen.getByText("Demo data")).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();

    // The synthetic outbox has two queued and two failed reminders.
    expect(screen.getByText("Queued reminders")).toBeTruthy();
    expect(screen.getByText("2 reminders failed to deliver")).toBeTruthy();
  });

  it("shows no error state in demo mode even with an unreachable API", async () => {
    h.syncMode = "local";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("network down")),
    );

    render(<OperationsOverview />);

    await waitFor(() => expect(screen.getByText("Demo data")).toBeTruthy());
    expect(screen.queryByText("Operations summary unavailable")).toBeNull();
  });
});
