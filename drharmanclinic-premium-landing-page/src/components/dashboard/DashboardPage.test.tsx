// @vitest-environment jsdom
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";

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

import { render, screen, waitFor } from "@testing-library/react";

import { AppShell } from "./shell/AppShell";
import { ClinicProvider } from "./providers/ClinicProvider";
import { ToastProvider } from "./providers/ToastProvider";
import { ThemeProvider } from "./theme/ThemeProvider";
import DashboardPage from "@/app/(clinic)/dashboard/page";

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
});

describe("DashboardPage render", () => {
  it("shows layout-matched skeletons, then the clinical overview", async () => {
    render(
      <ThemeProvider>
        <ClinicProvider>
          <ToastProvider>
            <AppShell>
              <DashboardPage />
            </AppShell>
          </ToastProvider>
        </ClinicProvider>
      </ThemeProvider>,
    );

    expect(screen.getByRole("status", { name: "Loading clinic metrics" })).toBeTruthy();

    await waitFor(
      () => {
        expect(screen.getByText("Procedure mix")).toBeTruthy();
      },
      { timeout: 4000 },
    );

    expect(screen.getAllByRole("heading", { name: "Clinic overview", level: 1 }).length).toBeGreaterThan(0);
    expect(screen.getByText("Endoscopy split")).toBeTruthy();
    expect(screen.getByText("Clinic schedule")).toBeTruthy();
    expect(screen.getAllByText("Follow-ups due").length).toBeGreaterThan(0);
    // The reminder queue is summarised on the overview and links through to /ops.
    expect(screen.getByText("Reminders waiting").closest("a")?.getAttribute("href")).toBe("/ops");
    // The newest changes sit next to the numbers they explain.
    expect(screen.getByRole("link", { name: /Full trail/ }).getAttribute("href")).toBe("/settings");
    expect(screen.getAllByText(/Clinic is closed|Clinic is open/).length).toBeGreaterThan(0);
  });

  it("links the quick actions to the operations and staff surfaces", async () => {
    render(
      <ThemeProvider>
        <ClinicProvider>
          <ToastProvider>
            <AppShell>
              <DashboardPage />
            </AppShell>
          </ToastProvider>
        </ClinicProvider>
      </ThemeProvider>,
    );

    await waitFor(
      () => {
        expect(screen.getByText("Clinic schedule")).toBeTruthy();
      },
      { timeout: 4000 },
    );

    // Both labels also appear in the sidebar, so anchor on the quick-action hint.
    const ops = screen.getByText("Queue & overdue work").closest("a");
    expect(ops?.getAttribute("href")).toBe("/ops");

    const staff = screen.getByText("Accounts & audit").closest("a");
    expect(staff?.getAttribute("href")).toBe("/settings");
  });
});
