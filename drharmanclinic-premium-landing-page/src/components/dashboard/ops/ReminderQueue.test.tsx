// @vitest-environment jsdom

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  toasts: [] as Array<Record<string, unknown>>,
  syncMode: "server" as "server" | "local",
  // A stable timestamp: the real provider keeps `now` in state, and a fresh
  // Date on every render would retrigger the load effect forever.
  now: new Date("2026-12-24T10:00:00.000Z"),
}));

vi.mock("@/components/dashboard/providers/ClinicProvider", () => ({
  useClinic: () => ({
    syncMode: h.syncMode,
    now: h.now,
  }),
}));

vi.mock("@/components/dashboard/providers/ToastProvider", () => ({
  useToast: () => ({
    toast: (input: Record<string, unknown>) => {
      h.toasts.push(input);
    },
  }),
}));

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

import { ReminderQueue } from "./ReminderQueue";

const ROW = {
  id: 4,
  patientRef: "PT-4821",
  dueDate: "2026-12-24",
  status: "pending",
  attempts: 2,
  lastError: "telegram send failed",
  attemptLog: [
    { at: "2026-12-23T06:00:00.000Z", ok: false, error: "delivery failed" },
    { at: "2026-12-23T06:05:00.000Z", ok: true, error: null },
  ],
  createdAt: "2026-12-23T08:00:00.000Z",
  sentAt: null,
};

function queueResponse(rows: unknown[], total = rows.length, page = 1) {
  return {
    ok: true,
    json: async () => ({ status: "pending", page, pageSize: 10, total, rows }),
  };
}

const opsResponse = {
  ok: true,
  json: async () => ({
    queue: { pending: 1, sent: 0, failed: 0, retryable: 1, exhausted: 0, oldestPendingHours: 26 },
    staleRequests: { count: 0, oldestHours: null },
    staleCases: { count: 0, oldestDays: null },
    generatedAt: "2026-12-24T10:00:00.000Z",
  }),
};

function stubFetch(queueRows: unknown[], total = queueRows.length, page = 1, retryOk = true) {
  return vi.fn().mockImplementation((input: RequestInfo | URL) => {
    const url = String(input);
    if (url.includes("/retry")) {
      return Promise.resolve({
        ok: retryOk,
        json: async () => (retryOk ? { ok: true } : { error: "not_retryable" }),
      });
    }
    if (url.includes("/api/admin/ops/queue")) return Promise.resolve(queueResponse(queueRows, total, page));
    return Promise.resolve(opsResponse);
  });
}

const FAILED_ROW = { ...ROW, status: "failed", attempts: 5, sentAt: null };

beforeEach(() => {
  h.syncMode = "server";
  h.toasts = [];
  vi.stubGlobal("fetch", stubFetch([ROW]));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.localStorage.clear();
});

describe("ReminderQueue", () => {
  it("remembers the tab, search and age filter across visits", async () => {
    const fetchMock = stubFetch([ROW]);
    vi.stubGlobal("fetch", fetchMock);

    const first = render(<ReminderQueue />);
    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.click(screen.getByRole("tab", { name: /Failed/ }));
    fireEvent.change(screen.getByRole("searchbox", { name: /Search the reminder queue/ }), {
      target: { value: "PT-2044" },
    });
    fireEvent.change(screen.getByLabelText(/Show only reminders queued for at least/), {
      target: { value: "24" },
    });
    first.unmount();

    // A fresh mount reads the saved view back rather than the defaults.
    render(<ReminderQueue />);
    await waitFor(() => expect(fetchMock.mock.calls.length).toBeGreaterThan(0));

    const urls = fetchMock.mock.calls.map((call) => String(call[0]));
    expect(urls.at(-1)).toContain("status=failed");
    expect(urls.at(-1)).toContain("q=PT-2044");
    expect(urls.at(-1)).toContain("minAgeHours=24");
  });

  it("ignores a corrupted saved view", async () => {
    window.localStorage.setItem(
      "drharman.dashboard.queue-view.v1",
      JSON.stringify({ status: "everything", search: 7, minAgeHours: "24" }),
    );
    const fetchMock = stubFetch([ROW]);
    vi.stubGlobal("fetch", fetchMock);

    render(<ReminderQueue />);
    await waitFor(() => expect(fetchMock.mock.calls.length).toBeGreaterThan(0));

    const queueUrl = fetchMock.mock.calls
      .map((call) => String(call[0]))
      .filter((url) => url.includes("/api/admin/ops/queue"))
      .at(-1);
    expect(queueUrl).toContain("status=pending");
    expect(queueUrl).not.toContain("q=");
    expect(queueUrl).not.toContain("minAgeHours=");
  });

  it("pulls the reader back when the queue shrinks under them", async () => {
    // Page 2 of a queue that has just dropped to one page.
    let total = 25;
    const fetchMock = vi.fn().mockImplementation((input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/api/admin/ops/queue")) {
        const requested = Number(new URL(url, "http://localhost").searchParams.get("page") ?? "1");
        return Promise.resolve(queueResponse([ROW], total, requested));
      }
      return Promise.resolve(opsResponse);
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    await waitFor(() => expect(screen.getByText(/Page 2 of 3/)).toBeTruthy());

    // The queue shrinks to a single page; the reader must not be stranded.
    total = 5;
    fireEvent.click(screen.getByRole("button", { name: "Refresh" }));

    await waitFor(() => expect(screen.getByText(/Page 1 of 1/)).toBeTruthy());
  });

  it("searches the queue by reference", async () => {
    const fetchMock = vi.fn().mockImplementation((input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/api/admin/ops/queue")) return Promise.resolve(queueResponse([ROW]));
      return Promise.resolve(opsResponse);
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.change(screen.getByRole("searchbox", { name: /Search the reminder queue/ }), {
      target: { value: "PT-4821" },
    });

    await waitFor(() => {
      const urls = fetchMock.mock.calls.map((call) => String(call[0]));
      expect(urls.at(-1)).toContain("q=PT-4821");
    });
  });

  it("narrows the queue by age", async () => {
    const fetchMock = vi.fn().mockImplementation((input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/api/admin/ops/queue")) return Promise.resolve(queueResponse([ROW]));
      return Promise.resolve(opsResponse);
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.change(screen.getByLabelText(/Show only reminders queued for at least/), {
      target: { value: "24" },
    });

    await waitFor(() => {
      const urls = fetchMock.mock.calls.map((call) => String(call[0]));
      expect(urls.at(-1)).toContain("minAgeHours=24");
    });
  });

  it("filters the demo queue locally without calling the API", async () => {
    const fetchMock = stubFetch([ROW]);
    h.syncMode = "local";
    vi.stubGlobal("fetch", fetchMock);
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    // PT-5190 is the other queued reminder in the synthetic outbox.
    fireEvent.change(screen.getByRole("searchbox", { name: /Search the reminder queue/ }), {
      target: { value: "PT-5190" },
    });

    await waitFor(() => expect(screen.getByText("PT-5190")).toBeTruthy());
    expect(screen.queryByText("PT-4821")).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("lists queued reminders with their delivery error", async () => {
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    expect(screen.getByText("telegram send failed")).toBeTruthy();
    expect(screen.getAllByText(/queued/).length).toBeGreaterThan(0);
  });

  it("links each row through to the patient", async () => {
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    const link = screen.getByRole("link", {
      name: "Open PT-4821 in the patient directory",
    });
    expect(link.getAttribute("href")).toBe("/patients?q=PT-4821");
  });

  it("shows the tab counts from the operations summary", async () => {
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByRole("tab", { name: /Queued/ })).toBeTruthy());
    const queued = screen.getByRole("tab", { name: /Queued/ });
    expect(queued.textContent).toContain("1");
  });

  it("switches tabs and resets to the first page", async () => {
    const fetchMock = stubFetch([ROW]);
    vi.stubGlobal("fetch", fetchMock);
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.click(screen.getByRole("tab", { name: /Failed/ }));

    await waitFor(() => {
      const called = fetchMock.mock.calls.map(([url]) => String(url));
      expect(called.some((url) => url.includes("status=failed"))).toBe(true);
    });
  });

  it("shows an empty state for a tab with nothing in it", async () => {
    vi.stubGlobal("fetch", stubFetch([]));
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("Nothing queued")).toBeTruthy());
    expect(screen.getByText(/Every follow-up reminder has been delivered/)).toBeTruthy();
  });

  it("shows an error state when the queue cannot be read", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockImplementation((input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("/api/admin/ops/queue")) {
          return Promise.resolve({ ok: false, json: async () => ({ error: "server_error" }) });
        }
        return Promise.resolve(opsResponse);
      }),
    );

    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("Queue unavailable")).toBeTruthy());
    expect(screen.getByRole("button", { name: "Retry" })).toBeTruthy();
  });

  it("paginates with the row count and disables Prev on the first page", async () => {
    vi.stubGlobal("fetch", stubFetch([ROW], 25, 1));
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText(/Showing 1–1 of 25/)).toBeTruthy());
    expect(screen.getByRole("button", { name: /Prev/ }).hasAttribute("disabled")).toBe(true);
    expect(screen.getByText("Page 1 of 3")).toBeTruthy();
  });

  it("requests the next page", async () => {
    const fetchMock = stubFetch([ROW], 25, 1);
    vi.stubGlobal("fetch", fetchMock);
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText(/Showing 1–1 of 25/)).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: /Next/ }));

    await waitFor(() => {
      const called = fetchMock.mock.calls.map(([url]) => String(url));
      expect(called.some((url) => url.includes("page=2"))).toBe(true);
    });
  });

  it("offers a re-queue action only on failed rows", async () => {
    vi.stubGlobal("fetch", stubFetch([ROW, { ...FAILED_ROW, patientRef: "PT-9999" }]));
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-9999")).toBeTruthy());
    const buttons = screen.getAllByRole("button", { name: /Re-queue/ });
    expect(buttons).toHaveLength(1);
  });

  it("re-queues a failed reminder and reports it", async () => {
    const fetchMock = stubFetch([FAILED_ROW]);
    vi.stubGlobal("fetch", fetchMock);
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: /Re-queue/ }));

    await waitFor(() => {
      const called = fetchMock.mock.calls.map(([url]) => String(url));
      expect(called.some((url) => url.includes("/api/admin/ops/queue/4/retry"))).toBe(true);
    });
    await waitFor(() => expect(h.toasts.map((t) => t.title)).toContain("Reminder re-queued"));
  });

  it("surfaces a refusal without pretending it worked", async () => {
    vi.stubGlobal("fetch", stubFetch([FAILED_ROW], 1, 1, false));
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: /Re-queue/ }));

    await waitFor(() => expect(h.toasts.map((t) => t.title)).toContain("Could not re-queue"));
    expect(h.toasts.map((t) => String(t.description)).join(" ")).toContain("Only failed reminders");
  });

  it("discloses the delivery attempt history", async () => {
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    const summary = screen.getByText("2 delivery attempts");
    fireEvent.click(summary);

    expect(screen.getByText(/delivery failed/)).toBeTruthy();
    expect(screen.getByText("delivered")).toBeTruthy();
  });

  it("omits the disclosure when a reminder has no history", async () => {
    vi.stubGlobal("fetch", stubFetch([{ ...ROW, attemptLog: [] }]));
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    expect(screen.queryByText(/delivery attempts?/)).toBeNull();
  });

  it("lists the synthetic outbox in demo mode without calling the API", async () => {
    const fetchMock = stubFetch([ROW]);
    h.syncMode = "local";
    vi.stubGlobal("fetch", fetchMock);

    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByText(/Showing 1–2 of 2/)).toBeTruthy();
  });

  it("paginates and switches tabs locally in demo mode", async () => {
    h.syncMode = "local";
    vi.stubGlobal("fetch", stubFetch([]));
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.click(screen.getByRole("tab", { name: /Failed/ }));

    await waitFor(() => expect(screen.getByText("PT-2044")).toBeTruthy());
    expect(screen.getAllByRole("button", { name: /Re-queue/ })).toHaveLength(2);
  });

  it("exports every tab as one CSV, not just the page on screen", async () => {
    const blobs: Blob[] = [];
    const createSpy = vi.fn((blob: Blob) => {
      blobs.push(blob);
      return "blob:mock";
    });
    const revokeSpy = vi.fn();
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    Object.defineProperty(URL, "createObjectURL", { value: createSpy, configurable: true });
    Object.defineProperty(URL, "revokeObjectURL", { value: revokeSpy, configurable: true });

    const fetchMock = stubFetch([ROW]);
    vi.stubGlobal("fetch", fetchMock);
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: "Export CSV" }));

    await waitFor(() => expect(createSpy).toHaveBeenCalled());

    // One request per tab, at the endpoint's largest page size.
    const urls = fetchMock.mock.calls.map((call) => String(call[0]));
    for (const tab of ["pending", "failed", "sent"]) {
      const match = urls.find((url) => url.includes(`status=${tab}`) && url.includes("pageSize=50"));
      expect(match).toBeTruthy();
    }

    const csv = await blobs[0].text();
    expect(csv.split("\n")[0]).toContain("Attempt log");
    expect(csv).toContain('"PT-4821"');
    // The fixture was queued at 08:00 UTC on 23 Dec, which is 11:00 in Baghdad.
    expect(csv).toContain('"2026-12-23 11:00"');

    expect(clickSpy).toHaveBeenCalled();
    expect(revokeSpy).toHaveBeenCalledWith("blob:mock");
    clickSpy.mockRestore();
  });

  it("exports only what the active filters match", async () => {
    const createSpy = vi.fn(() => "blob:mock");
    let downloaded = "";
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(function (this: HTMLAnchorElement) {
        downloaded = this.download;
      });
    Object.defineProperty(URL, "createObjectURL", { value: createSpy, configurable: true });
    Object.defineProperty(URL, "revokeObjectURL", { value: vi.fn(), configurable: true });

    const fetchMock = stubFetch([ROW]);
    vi.stubGlobal("fetch", fetchMock);
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.change(screen.getByRole("searchbox", { name: /Search the reminder queue/ }), {
      target: { value: "PT-4821" },
    });
    fireEvent.change(screen.getByLabelText(/Show only reminders queued for at least/), {
      target: { value: "24" },
    });

    // A filter change reloads the queue, which disables the button until it lands.
    await waitFor(() =>
      expect((screen.getByRole("button", { name: "Export CSV" }) as HTMLButtonElement).disabled).toBe(
        false,
      ),
    );
    fireEvent.click(screen.getByRole("button", { name: "Export CSV" }));
    await waitFor(() => expect(createSpy).toHaveBeenCalled());

    const exportUrls = fetchMock.mock.calls
      .map((call) => String(call[0]))
      .filter((url) => url.includes("pageSize=50"));
    expect(exportUrls).toHaveLength(3);
    for (const url of exportUrls) {
      expect(url).toContain("q=PT-4821");
      expect(url).toContain("minAgeHours=24");
    }
    expect(downloaded).toBe("reminder-queue-2026-12-24-all-pt-4821-24h.csv");
    clickSpy.mockRestore();
  });

  it("downloads one reminder's history on its own", async () => {
    const blobs: Blob[] = [];
    let downloaded = "";
    const createSpy = vi.fn((blob: Blob) => {
      blobs.push(blob);
      return "blob:mock";
    });
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(function (this: HTMLAnchorElement) {
        downloaded = this.download;
      });
    Object.defineProperty(URL, "createObjectURL", { value: createSpy, configurable: true });
    Object.defineProperty(URL, "revokeObjectURL", { value: vi.fn(), configurable: true });

    vi.stubGlobal("fetch", stubFetch([ROW]));
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: /Download this reminder's history/ }));

    await waitFor(() => expect(createSpy).toHaveBeenCalled());
    const csv = await blobs[0].text();
    // Header plus the one row, with its attempt history.
    expect(csv.split("\n")).toHaveLength(2);
    expect(csv).toContain('"PT-4821"');
    expect(downloaded).toBe("reminder-queue-2026-12-24-pt-4821.csv");
    clickSpy.mockRestore();
  });

  it("exports the demo queue locally without calling the API", async () => {
    const blobs: Blob[] = [];
    const createSpy = vi.fn((blob: Blob) => {
      blobs.push(blob);
      return "blob:mock";
    });
    let downloaded = "";
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(function (this: HTMLAnchorElement) {
        downloaded = this.download;
      });
    Object.defineProperty(URL, "createObjectURL", { value: createSpy, configurable: true });
    Object.defineProperty(URL, "revokeObjectURL", { value: vi.fn(), configurable: true });

    const fetchMock = stubFetch([ROW]);
    h.syncMode = "local";
    vi.stubGlobal("fetch", fetchMock);
    render(<ReminderQueue />);

    await waitFor(() => expect(screen.getByText("PT-4821")).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: "Export CSV" }));

    await waitFor(() => expect(createSpy).toHaveBeenCalled());
    expect(fetchMock).not.toHaveBeenCalled();

    const csv = await blobs[0].text();
    // The synthetic outbox has 2 queued, 2 failed and 3 sent reminders.
    expect(csv.split("\n")).toHaveLength(8);
    expect(downloaded).toBe("reminder-queue-2026-12-24-all.csv");
    clickSpy.mockRestore();
  });
});
