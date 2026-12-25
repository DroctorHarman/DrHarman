// @vitest-environment jsdom

/**
 * Automated accessibility sweep across every dashboard route.
 *
 * Each page is rendered inside the real shell/providers and audited with
 * axe-core in both themes. Colour contrast is skipped: jsdom does not compute
 * stylesheets, so that rule can only be checked in a real browser.
 */

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import axe from "axe-core";
import { cleanup, render, waitFor } from "@testing-library/react";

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

import DashboardPage from "@/app/(clinic)/dashboard/page";
import AppointmentsPage from "@/app/(clinic)/appointments/page";
import ProceduresPage from "@/app/(clinic)/procedures/page";
import PatientsPage from "@/app/(clinic)/patients/page";
import ConditionsPage from "@/app/(clinic)/conditions/page";
import SettingsPage from "@/app/(clinic)/settings/page";
import OperationsPage from "@/app/(clinic)/ops/page";
import { AppShell } from "./shell/AppShell";
import { ClinicProvider } from "./providers/ClinicProvider";
import { ToastProvider } from "./providers/ToastProvider";
import { ThemeProvider } from "./theme/ThemeProvider";

const ROUTES: Array<{ name: string; element: () => ReactNode; settled: RegExp }> = [
  { name: "/dashboard", element: () => <DashboardPage />, settled: /Clinic schedule|Clinic overview/ },
  { name: "/appointments", element: () => <AppointmentsPage />, settled: /Appointment requests/ },
  { name: "/procedures", element: () => <ProceduresPage />, settled: /Procedures & endoscopy/ },
  { name: "/patients", element: () => <PatientsPage />, settled: /Patient directory/ },
  { name: "/conditions", element: () => <ConditionsPage />, settled: /Condition/ },
  { name: "/settings", element: () => <SettingsPage />, settled: /Clinic settings|Clinic hours/ },
  { name: "/ops", element: () => <OperationsPage />, settled: /Operations health/ },
];

const THEMES = ["light", "dark"] as const;

/** jsdom cannot compute stylesheets, so contrast is verified in the browser instead. */
const AXE_OPTIONS: axe.RunOptions = {
  rules: { "color-contrast": { enabled: false } },
};

beforeAll(() => {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  // The operations page reads the summary and the queue from the API.
  vi.stubGlobal(
    "fetch",
    vi.fn().mockImplementation((input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/api/admin/ops/queue")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({ status: "pending", page: 1, pageSize: 10, total: 0, rows: [] }),
        });
      }
      if (url.includes("/api/admin/ops")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            queue: { pending: 0, sent: 0, failed: 0, retryable: 0, exhausted: 0, oldestPendingHours: null },
            staleRequests: { count: 0, oldestHours: null },
            staleCases: { count: 0, oldestDays: null },
            generatedAt: "2026-12-24T10:00:00.000Z",
          }),
        });
      }
      return Promise.resolve({ ok: true, json: async () => ({}) });
    }),
  );
});

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("data-theme");
});

describe.each(THEMES)("accessibility sweep — %s theme", (theme) => {
  it.each(ROUTES)("audits $name", async ({ element, settled }) => {
    document.documentElement.setAttribute("data-theme", theme);

    const { container } = render(
      <ThemeProvider>
        <ClinicProvider>
          <ToastProvider>
            <AppShell>{element()}</AppShell>
          </ToastProvider>
        </ClinicProvider>
      </ThemeProvider>,
    );

    await waitFor(
      () => {
        expect(container.textContent ?? "").toMatch(settled);
      },
      { timeout: 5000 },
    );

    const results = await axe.run(container, AXE_OPTIONS);
    const violations = results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(" ")),
    }));

    expect(violations).toEqual([]);
  });
});
