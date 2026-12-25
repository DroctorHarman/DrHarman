// @vitest-environment jsdom

import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { RecentActivity } from "./RecentActivity";

function event(overrides: Record<string, unknown> = {}) {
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

function stubFetch(events: unknown[], ok = true) {
  return vi.fn().mockResolvedValue({ ok, json: async () => ({ events }) });
}

beforeEach(() => {
  vi.stubGlobal("fetch", stubFetch([event()]));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("RecentActivity", () => {
  it("lists the newest changes with their actor", async () => {
    render(<RecentActivity />);

    await waitFor(() =>
      expect(
        screen.getAllByText((_, element) =>
          (element?.textContent ?? "").includes("PT-4821 · Stage changed"),
        ).length,
      ).toBeGreaterThan(0),
    );
    expect(screen.getByText(/→ confirmed · owner/)).toBeTruthy();
  });

  it("links each reference to the page that owns it", async () => {
    render(<RecentActivity />);

    await waitFor(() => expect(screen.getByText(/PT-4821/)).toBeTruthy());
    const link = screen.getByRole("link", { name: "Open PT-4821 in appointments" });
    expect(link.getAttribute("href")).toBe("/appointments?q=PT-4821");
  });

  it("asks for a short page, not the whole trail", async () => {
    const fetchMock = stubFetch([event()]);
    vi.stubGlobal("fetch", fetchMock);

    render(<RecentActivity />);

    await waitFor(() => expect(screen.getByText(/PT-4821/)).toBeTruthy());
    const url = String(fetchMock.mock.calls[0]?.[0]);
    expect(url).toContain("/api/admin/audit?limit=6");
  });

  it("points at the full trail in settings", async () => {
    render(<RecentActivity />);

    await waitFor(() => expect(screen.getByText(/PT-4821/)).toBeTruthy());
    expect(screen.getByRole("link", { name: /Full trail/ }).getAttribute("href")).toBe("/settings");
  });

  it("says when nothing has changed yet", async () => {
    vi.stubGlobal("fetch", stubFetch([]));

    render(<RecentActivity />);

    await waitFor(() => expect(screen.getByText(/Nothing has changed yet/)).toBeTruthy());
  });

  it("degrades quietly when the trail is unavailable", async () => {
    vi.stubGlobal("fetch", stubFetch([], false));

    render(<RecentActivity />);

    await waitFor(() => expect(screen.getByText(/Activity is available to signed-in staff/)).toBeTruthy());
  });
});
