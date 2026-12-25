// @vitest-environment jsdom

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: { href: string; children?: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { DEFAULT_CLINIC_HOURS } from "@/lib/dashboard/clinic-hours";
import { DEFAULT_SETTINGS } from "@/lib/dashboard/settings";

vi.mock("@/components/dashboard/providers/ClinicProvider", () => ({
  useClinic: () => ({
    status: "ready",
    settings: DEFAULT_SETTINGS,
    hours: DEFAULT_CLINIC_HOURS,
    requests: [],
    cases: [],
    patients: [],
    now: new Date("2026-12-24T10:00:00.000Z"),
    setHours: vi.fn(),
    saveSettings: vi.fn(),
    resetDemo: vi.fn(),
  }),
}));

vi.mock("@/components/dashboard/providers/ToastProvider", () => ({
  useToast: () => ({ toast: vi.fn() }),
}));

vi.mock("@/components/dashboard/theme/ThemeProvider", () => ({
  useTheme: () => ({ theme: "light", setTheme: vi.fn(), toggleTheme: vi.fn() }),
}));

const h = vi.hoisted(() => ({
  auditUrls: [] as string[],
  suggestionsOk: true,
  events: [] as unknown[],
  staff: [] as unknown[],
}));

import SettingsPage from "./page";

function stubFetch() {
  return vi.fn().mockImplementation((input: RequestInfo | URL) => {
    const url = String(input);
    if (url.includes("/api/admin/integrations")) {
      return Promise.resolve({
        ok: true,
        json: async () => ({ database: true, telegram: false, whatsapp: false, siteUrl: false }),
      });
    }
    // Checked before the feed: the suggestions path also contains "/audit".
    if (url.includes("/api/admin/audit/suggestions")) {
      if (!h.suggestionsOk) {
        return Promise.resolve({ ok: false, json: async () => ({ error: "server_error" }) });
      }
      return Promise.resolve({
        ok: true,
        json: async () => ({ references: ["PT-4821", "SG-201"], actors: ["owner", "nurse.ahmed"] }),
      });
    }
    if (url.includes("/api/admin/audit")) {
      h.auditUrls.push(url);
      // Honour paging the way the real endpoint does, so export tests can
      // exercise the loop rather than a stub that returns everything.
      const parsed = new URL(url, "http://localhost");
      const limit = Number(parsed.searchParams.get("limit") ?? h.events.length);
      const offset = Number(parsed.searchParams.get("offset") ?? "0");
      const page = h.events.slice(offset, offset + limit);
      return Promise.resolve({ ok: true, json: async () => ({ events: page }) });
    }
    if (url.includes("/api/admin/staff")) {
      return Promise.resolve({ ok: true, json: async () => ({ staff: h.staff }) });
    }
    return Promise.resolve({ ok: true, json: async () => ({}) });
  });
}

beforeEach(() => {
  h.auditUrls = [];
  h.suggestionsOk = true;
  h.events = [];
  h.staff = [];
  vi.stubGlobal("fetch", stubFetch());
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.localStorage.clear();
});

describe("audit feed filters", () => {
  it("renders a chip for every entity type", async () => {
    render(<SettingsPage />);

    const group = await screen.findByRole("group", { name: "Filter activity by type" });
    for (const label of ["All", "Appointments", "Cases", "Patients", "Staff", "Reminders"]) {
      expect(group.textContent).toContain(label);
    }
  });

  it("loads unfiltered activity first", async () => {
    render(<SettingsPage />);

    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));
    expect(h.auditUrls[0]).toContain("/api/admin/audit?limit=12");
    expect(h.auditUrls[0]).not.toContain("entity=");
  });

  it("refetches with the chosen entity", async () => {
    render(<SettingsPage />);

    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));
    fireEvent.click(screen.getByRole("button", { name: "Cases" }));

    await waitFor(() => expect(h.auditUrls.at(-1)).toContain("entity=case"));
    expect(screen.getByRole("button", { name: "Cases" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("searches the trail by reference, staff or detail", async () => {
    render(<SettingsPage />);
    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));

    fireEvent.change(screen.getByRole("combobox", { name: /Search activity/ }), {
      target: { value: "PT-4821" },
    });

    await waitFor(() => expect(h.auditUrls.at(-1)).toContain("q=PT-4821"));
  });

  it("offers references and usernames from the whole trail as suggestions", async () => {
    render(<SettingsPage />);

    await waitFor(() => {
      const list = document.getElementById("audit-search-options");
      expect(list?.children.length).toBeGreaterThan(0);
    });

    const values = Array.from(
      document.querySelectorAll("#audit-search-options option"),
    ).map((option) => option.getAttribute("value"));

    expect(values).toContain("PT-4821");
    expect(values).toContain("nurse.ahmed");
  });

  it("still searches when the suggestions endpoint fails", async () => {
    h.suggestionsOk = false;
    render(<SettingsPage />);
    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));

    fireEvent.change(screen.getByRole("combobox", { name: /Search activity/ }), {
      target: { value: "PT-4821" },
    });

    await waitFor(() => expect(h.auditUrls.at(-1)).toContain("q=PT-4821"));
    expect(document.getElementById("audit-search-options")?.children).toHaveLength(0);
  });

  it("shows a search-specific empty state with a way back", async () => {
    render(<SettingsPage />);
    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));

    fireEvent.change(screen.getByRole("combobox", { name: /Search activity/ }), {
      target: { value: "nothing-matches-this" },
    });

    const empty = await screen.findByText(/No activity matches/);
    expect(empty.textContent).toContain("nothing-matches-this");

    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    await waitFor(() => expect(h.auditUrls.at(-1)).not.toContain("q="));
  });

  it("remembers the filter and search between visits", async () => {
    window.localStorage.setItem(
      "drharman.dashboard.audit-view.v1",
      JSON.stringify({ filter: "case", search: "SG-201" }),
    );

    render(<SettingsPage />);

    await waitFor(() => {
      const url = decodeURIComponent(h.auditUrls.at(-1) ?? "");
      expect(url).toContain("entity=case");
      expect(url).toContain("q=SG-201");
    });
  });

  it("ignores a corrupted saved audit view", async () => {
    window.localStorage.setItem(
      "drharman.dashboard.audit-view.v1",
      JSON.stringify({ filter: "everything", search: 7 }),
    );

    render(<SettingsPage />);
    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));

    const url = decodeURIComponent(h.auditUrls.at(-1) ?? "");
    expect(url).not.toContain("entity=");
    expect(url).not.toContain("q=");
  });

  it("links a feed row to the page that owns the record", async () => {
    h.events = [
      {
        id: 1,
        entityType: "case",
        entityRef: "SG-201",
        action: "stage_changed",
        detail: "consent: → complete",
        actor: "owner",
        createdAt: "2026-12-24T09:00:00.000Z",
      },
    ];

    render(<SettingsPage />);

    const link = await screen.findByRole("link", { name: "Open SG-201 in the procedure registry" });
    expect(link.getAttribute("href")).toBe("/procedures?q=SG-201");
  });

  it("pages back through older activity", async () => {
    h.events = Array.from({ length: 12 }, (_, index) => ({
      id: 100 - index,
      entityType: "appointment",
      entityRef: `PT-${1000 + index}`,
      action: "stage_changed",
      detail: "→ confirmed",
      actor: "owner",
      createdAt: "2026-12-24T09:00:00.000Z",
    }));

    render(<SettingsPage />);
    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));

    const more = await screen.findByRole("button", { name: "Load older activity" });
    fireEvent.click(more);

    await waitFor(() => {
      const urls = h.auditUrls.map((url) => decodeURIComponent(url));
      expect(urls.at(-1)).toContain("offset=12");
    });
  });

  it("hides the load-older control on a short page", async () => {
    h.events = [
      {
        id: 1,
        entityType: "appointment",
        entityRef: "PT-4821",
        action: "stage_changed",
        detail: "→ confirmed",
        actor: "owner",
        createdAt: "2026-12-24T09:00:00.000Z",
      },
    ];

    render(<SettingsPage />);
    await waitFor(() => expect(screen.getByText(/PT-4821/)).toBeTruthy());

    expect(screen.queryByRole("button", { name: "Load older activity" })).toBeNull();
  });

  it("collapses a burst of identical changes into one line", async () => {
    h.events = [
      { id: 3, entityType: "appointment", entityRef: "PT-4821", action: "stage_changed", detail: "→ surgery", actor: "owner", createdAt: "2026-12-24T11:00:00.000Z" },
      { id: 2, entityType: "appointment", entityRef: "PT-4821", action: "stage_changed", detail: "→ confirmed", actor: "owner", createdAt: "2026-12-24T10:00:00.000Z" },
      { id: 1, entityType: "appointment", entityRef: "PT-4821", action: "stage_changed", detail: "→ reviewed", actor: "owner", createdAt: "2026-12-24T09:00:00.000Z" },
    ];

    render(<SettingsPage />);

    // The headline is the newest row; the count says how many it stands for.
    const headline = await screen.findByText((_, element) => {
      const text = element?.textContent ?? "";
      return element?.tagName === "P" && text.includes("PT-4821") && text.includes("3 in total");
    });
    // The headline row carries the newest detail, not the oldest.
    expect(screen.getByText(/→ surgery/)).toBeTruthy();

    // The older rows are behind a disclosure, not rendered up front.
    expect(screen.queryByText(/→ reviewed/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show 2 earlier" }));

    expect(screen.getByText(/→ reviewed/)).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hide earlier changes" })).toBeTruthy();
  });

  it("exports the filtered trail as CSV on the clinic's clock", async () => {
    const blobs: Blob[] = [];
    const createSpy = vi.fn((blob: Blob) => {
      blobs.push(blob);
      return "blob:mock";
    });
    const revokeSpy = vi.fn();
    let downloaded = "";
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(function (this: HTMLAnchorElement) {
        downloaded = this.download;
      });
    Object.defineProperty(URL, "createObjectURL", { value: createSpy, configurable: true });
    Object.defineProperty(URL, "revokeObjectURL", { value: revokeSpy, configurable: true });

    h.events = [
      {
        id: 1,
        entityType: "appointment",
        entityRef: "PT-4821",
        action: "stage_changed",
        detail: "→ confirmed",
        actor: "owner",
        createdAt: "2026-12-24T21:30:00.000Z",
      },
    ];

    render(<SettingsPage />);
    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));

    fireEvent.click(screen.getByRole("button", { name: "Cases" }));
    await waitFor(() => expect(h.auditUrls.at(-1)).toContain("entity=case"));

    fireEvent.click(screen.getByRole("button", { name: "Export CSV" }));

    await waitFor(() => expect(createSpy).toHaveBeenCalled());
    // The export pages through the trail instead of taking one page.
    expect(h.auditUrls.at(-1)).toContain("limit=100");
    expect(h.auditUrls.at(-1)).toContain("entity=case");

    const csv = await blobs[0].text();
    expect(csv.split("\n")[0]).toContain("When (Iraq time)");
    // 21:30 UTC on 24 Dec is 00:30 on 25 Dec in Baghdad.
    expect(csv).toContain('"2026-12-25 00:30"');
    expect(csv).toContain('"PT-4821"');

    // The filename says which filter the file holds.
    expect(downloaded).toBe("audit-trail-2026-12-24-case.csv");
    expect(revokeSpy).toHaveBeenCalledWith("blob:mock");
    clickSpy.mockRestore();
  });

  it("pages through the whole trail when exporting", async () => {
    // 250 events: three pages of 100, the last one short, so the loop stops.
    h.events = Array.from({ length: 250 }, (_, index) => ({
      id: 1000 - index,
      entityType: "appointment",
      entityRef: `PT-${index}`,
      action: "stage_changed",
      detail: "→ confirmed",
      actor: "owner",
      createdAt: "2026-12-24T09:00:00.000Z",
    }));
    const createSpy = vi.fn(() => "blob:mock");
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    Object.defineProperty(URL, "createObjectURL", { value: createSpy, configurable: true });
    Object.defineProperty(URL, "revokeObjectURL", { value: vi.fn(), configurable: true });

    render(<SettingsPage />);
    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));
    h.auditUrls.length = 0;

    fireEvent.click(screen.getByRole("button", { name: "Export CSV" }));

    await waitFor(() => expect(createSpy).toHaveBeenCalled());
    // Pages at offset 0, 100 and 200 — and no fourth request.
    const offsets = h.auditUrls
      .map((url) => decodeURIComponent(url))
      .map((url) => url.match(/offset=(\d+)/)?.[1] ?? "none");
    expect(offsets).toEqual(["none", "100", "200"]);
    clickSpy.mockRestore();
  });

  it("keeps a change of action on the same entity as its own line", async () => {
    h.events = [
      { id: 2, entityType: "appointment", entityRef: "PT-4821", action: "reminder_updated", detail: "enabled", actor: "owner", createdAt: "2026-12-24T11:00:00.000Z" },
      { id: 1, entityType: "appointment", entityRef: "PT-4821", action: "stage_changed", detail: "→ confirmed", actor: "owner", createdAt: "2026-12-24T10:00:00.000Z" },
    ];

    render(<SettingsPage />);

    await waitFor(() => expect(screen.getByText(/Reminder updated/)).toBeTruthy());
    expect(screen.getByText(/Stage changed/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: /earlier/ })).toBeNull();
  });

  it("labels an old event with the clinic's calendar day, not the UTC one", async () => {
    // 21:30 UTC on 5 Jan is already 6 Jan in Baghdad.
    h.events = [
      {
        id: 1,
        entityType: "appointment",
        entityRef: "PT-4821",
        action: "stage_changed",
        detail: "→ confirmed",
        actor: "owner",
        createdAt: "2020-01-05T21:30:00.000Z",
      },
    ];

    render(<SettingsPage />);

    await waitFor(() => expect(screen.getByText("6 Jan")).toBeTruthy());
    expect(screen.queryByText("5 Jan")).toBeNull();
  });

  it("shows the first-run empty state when nothing has happened yet", async () => {
    render(<SettingsPage />);

    await waitFor(() => expect(screen.getByText("No activity yet")).toBeTruthy());
    expect(screen.queryByRole("button", { name: "Show all activity" })).toBeNull();
  });

  it("shows a filtered empty state with a way back to everything", async () => {
    render(<SettingsPage />);

    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));
    fireEvent.click(screen.getByRole("button", { name: "Reminders" }));

    await waitFor(() => expect(screen.getByText("No reminders activity yet")).toBeTruthy());
    expect(screen.getByRole("button", { name: "Show all activity" })).toBeTruthy();
  });

  it("returns to the unfiltered feed from the empty state", async () => {
    render(<SettingsPage />);

    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));
    fireEvent.click(screen.getByRole("button", { name: "Reminders" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Show all activity" })).toBeTruthy());

    fireEvent.click(screen.getByRole("button", { name: "Show all activity" }));

    await waitFor(() => {
      const last = h.auditUrls.at(-1) ?? "";
      expect(last).not.toContain("entity=");
    });
    expect(screen.getByRole("button", { name: "All" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("keeps the All chip as a reset", async () => {
    render(<SettingsPage />);

    await waitFor(() => expect(h.auditUrls.length).toBeGreaterThan(0));
    fireEvent.click(screen.getByRole("button", { name: "Staff" }));
    await waitFor(() => expect(h.auditUrls.at(-1)).toContain("entity=staff"));

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    await waitFor(() => {
      const last = h.auditUrls.at(-1) ?? "";
      expect(last).not.toContain("entity=");
    });
  });

  it("discloses a staff account's change history", async () => {
    h.staff = [
      {
        id: 7,
        username: "nurse.ahmed",
        displayName: "Ahmed (reception)",
        role: "staff",
        active: true,
        createdAt: "2026-12-24T08:00:00.000Z",
        events: [
          { at: "2026-12-20T08:00:00.000Z", action: "account_created", actor: "admin" },
          { at: "2026-12-24T08:00:00.000Z", action: "password_reset", actor: "admin" },
        ],
      },
    ];

    render(<SettingsPage />);

    const summary = await screen.findByText((_, element) => {
      const text = element?.textContent ?? "";
      return element?.tagName === "SUMMARY" && text.includes("2 account changes");
    });
    expect(summary.closest("summary")).toBeTruthy();
    fireEvent.click(summary);

    // Each list item is composed of several text nodes, so match on the row.
    const rows = screen.getAllByText((_, element) => {
      const text = element?.textContent ?? "";
      return text.includes("Password reset") || text.includes("Account created");
    });
    expect(rows.length).toBeGreaterThan(0);
  });

  it("shows the detail line the global audit feed keeps for every row", async () => {
    h.staff = [
      {
        id: 8,
        username: "nurse.ahmed",
        displayName: "Ahmed (reception)",
        role: "staff",
        active: true,
        createdAt: "2026-12-24T08:00:00.000Z",
        events: [
          {
            at: "2026-12-24T08:00:00.000Z",
            action: "password_reset",
            actor: "owner",
            detail: "password replaced; existing sessions revoked",
          },
        ],
      },
    ];

    render(<SettingsPage />);

    const summary = await screen.findByText((_, element) => {
      const text = element?.textContent ?? "";
      return element?.tagName === "SUMMARY" && text.includes("1 account change");
    });
    fireEvent.click(summary);

    expect(
      screen.getAllByText((_, element) =>
        (element?.textContent ?? "").includes("password replaced; existing sessions revoked"),
      ).length,
    ).toBeGreaterThan(0);
  });

  it("hides the history disclosure for an account with no changes", async () => {
    h.staff = [
      {
        id: 8,
        username: "doctor",
        displayName: null,
        role: "owner",
        active: true,
        createdAt: "2026-12-24T08:00:00.000Z",
        events: [],
      },
    ];

    render(<SettingsPage />);

    await screen.findByText("doctor");
    expect(screen.queryByText(/account changes?/)).toBeNull();
  });
});
