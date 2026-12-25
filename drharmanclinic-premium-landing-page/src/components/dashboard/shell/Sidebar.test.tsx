// @vitest-environment jsdom

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_CLINIC_HOURS } from "@/lib/dashboard/clinic-hours";
import { DEFAULT_SETTINGS } from "@/lib/dashboard/settings";

vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    prefetch,
    children,
    ...rest
  }: { href: string; prefetch?: boolean; children?: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const h = vi.hoisted(() => ({
  syncMode: "server" as "server" | "local",
  requests: [] as Array<{ status: string; receivedAt: string }>,
  patients: [] as Array<{ followUpDateKey: string | null }>,
}));

vi.mock("../providers/ClinicProvider", () => ({
  useClinic: () => ({
    syncMode: h.syncMode,
    requests: h.requests,
    cases: [],
    patients: h.patients,
    now: new Date("2026-12-24T10:00:00.000Z"),
    hours: DEFAULT_CLINIC_HOURS,
    status: "ready",
    settings: DEFAULT_SETTINGS,
  }),
}));

import { Sidebar } from "./Sidebar";

function summary(pending: number, failed: number) {
  return {
    queue: { pending, sent: 9, failed, retryable: 1, exhausted: 0, oldestPendingHours: 6 },
    staleRequests: { count: 0, oldestHours: null },
    staleCases: { count: 0, oldestDays: null },
    generatedAt: "2026-12-24T09:00:00.000Z",
  };
}

beforeEach(() => {
  h.syncMode = "server";
  h.requests = [];
  h.patients = [];
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

/** The Operations nav link, found by its visible label. */
function operationsLink() {
  const link = screen.getByText("Operations health").closest("a");
  if (!link) throw new Error("Operations nav link not rendered");
  return link;
}

describe("Sidebar reminder badge", () => {
  it("counts queued and failed reminders on the Operations item", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => summary(4, 1) }),
    );

    render(<Sidebar />);

    await waitFor(() => expect(operationsLink().textContent).toContain("5"));
  });

  it("names the badge for screen readers", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => summary(1, 0) }),
    );

    render(<Sidebar />);

    const badge = await screen.findByLabelText("1 reminder waiting");
    expect(badge.textContent).toBe("1");
  });

  it("pluralises the badge label", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => summary(3, 2) }),
    );

    render(<Sidebar />);

    expect(await screen.findByLabelText("5 reminders waiting")).toBeTruthy();
  });

  it("hides the badge when the queue is clear", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => summary(0, 0) }),
    );

    render(<Sidebar />);

    await waitFor(() => expect(screen.queryByLabelText(/reminder/)).toBeNull());
  });

  it("derives the badge from the demo outbox without calling the API", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => summary(0, 0) });
    h.syncMode = "local";
    vi.stubGlobal("fetch", fetchMock);

    render(<Sidebar />);

    // The synthetic outbox has two queued and two failed reminders.
    await waitFor(() => expect(screen.getByLabelText("4 reminders waiting")).toBeTruthy());
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("keeps the existing pending and follow-up badges labelled", async () => {
    h.requests = [
      { status: "new", receivedAt: "2026-12-24T08:00:00.000Z" },
      { status: "new", receivedAt: "2026-12-24T09:00:00.000Z" },
      { status: "confirmed", receivedAt: "2026-12-20T09:00:00.000Z" },
    ];
    h.patients = [{ followUpDateKey: "2026-12-25" }];
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => summary(0, 0) }),
    );

    render(<Sidebar />);

    expect(await screen.findByLabelText("2 pending confirmations")).toBeTruthy();
    expect(screen.getByLabelText("1 follow-up due within 7 days")).toBeTruthy();
  });

  it("says how much of the pending count is overdue", async () => {
    h.requests = [
      { status: "new", receivedAt: "2026-12-24T08:00:00.000Z" },
      { status: "reviewed", receivedAt: "2026-12-22T08:00:00.000Z" },
    ];
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => summary(0, 0) }),
    );

    render(<Sidebar />);

    const badge = await screen.findByLabelText("2 pending confirmations, 1 overdue");
    expect(badge.textContent).toBe("2");
    // One number, tinted rather than duplicated.
    expect(badge.className).toContain("dash-rose");
  });

  it("leaves the pending badge neutral when nothing is overdue", async () => {
    h.requests = [{ status: "new", receivedAt: "2026-12-24T08:00:00.000Z" }];
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => summary(0, 0) }),
    );

    render(<Sidebar />);

    const badge = await screen.findByLabelText("1 pending confirmation");
    expect(badge.className).not.toContain("dash-rose");
  });

  it("says how many follow-ups are past their date", async () => {
    h.patients = [
      { followUpDateKey: "2026-12-20" }, // past due
      { followUpDateKey: "2026-12-26" }, // upcoming
      { followUpDateKey: "2027-01-20" }, // outside the window
      { followUpDateKey: null },
    ];
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => summary(0, 0) }),
    );

    render(<Sidebar />);

    const badge = await screen.findByLabelText("2 follow-ups due within 7 days, 1 overdue");
    expect(badge.className).toContain("dash-rose");
  });

  it("leaves the follow-up badge neutral when nothing has slipped", async () => {
    h.patients = [{ followUpDateKey: "2026-12-26" }];
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => summary(0, 0) }),
    );

    render(<Sidebar />);

    const badge = await screen.findByLabelText("1 follow-up due within 7 days");
    expect(badge.className).not.toContain("dash-rose");
  });

  it("does not count a confirmed request as overdue", async () => {
    h.requests = [{ status: "confirmed", receivedAt: "2026-12-01T08:00:00.000Z" }];
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => summary(0, 0) }),
    );

    render(<Sidebar />);

    await waitFor(() => expect(screen.queryByLabelText(/overdue/)).toBeNull());
  });
});
