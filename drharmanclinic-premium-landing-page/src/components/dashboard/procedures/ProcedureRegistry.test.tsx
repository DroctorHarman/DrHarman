// @vitest-environment jsdom

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  moves: [] as Array<{ id: string; stage: string; state: string }>,
  caseState: { preOp: "pending", consent: "in_progress", theatre: "complete", followUp: "blocked" },
  status: "ready" as "ready" | "loading" | "error",
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/procedures",
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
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

vi.mock("../providers/ToastProvider", () => ({
  useToast: () => ({ toast: vi.fn() }),
}));

vi.mock("../providers/ClinicProvider", () => ({
  useClinic: () => ({
    status: h.status,
    cases: [
      {
        id: "CASE-1",
        patientId: "PT-4821",
        patientName: "Sara Test",
        procedure: "lap_chole",
        dateKey: "2026-12-26",
        time: "09:00",
        theatre: "CMC Theatre 1",
        stages: h.caseState,
        followUpDateKey: "2027-01-09",
        notes: "Synthetic note",
        anaesthetist: "Dr. Test",
      },
    ],
    now: new Date("2026-12-24T10:00:00.000Z"),
    reload: vi.fn(),
    moveCaseStage: (id: string, stage: string, state: string) => {
      h.moves.push({ id, stage, state });
    },
    caseSyncMode: "local",
    caseSyncError: null,
    clearCaseSyncError: vi.fn(),
  }),
}));

import { ProcedureRegistry } from "./ProcedureRegistry";

function renderRegistry() {
  return render(<ProcedureRegistry />);
}

// The registry renders both the desktop table and the mobile card list, so every
// control exists twice; tests act on the first match.
function firstButton(name: string | RegExp) {
  const matches = screen.getAllByRole("button", { name });
  return matches[0];
}

function queryButton(name: string | RegExp) {
  const matches = screen.queryAllByRole("button", { name });
  return matches.length ? matches[0] : null;
}

async function expandRow() {
  const button = screen.getAllByRole("button", { name: /Expand case CASE-1/ })[0];
  fireEvent.click(button);
}

describe("ProcedureRegistry keyboard stage moves", () => {
  beforeEach(() => {
    h.moves = [];
    h.status = "ready";
    h.caseState = { preOp: "pending", consent: "in_progress", theatre: "complete", followUp: "blocked" };
  });

  afterEach(() => cleanup());

  it("moves a pending stage forward and records it", async () => {
    renderRegistry();
    await expandRow();

    fireEvent.click(
      firstButton("Move Sara Test's Pre-op assessment to In progress"),
    );

    expect(h.moves).toEqual([{ id: "CASE-1", stage: "preOp", state: "in_progress" }]);
  });

  it("moves a completed stage backward", async () => {
    renderRegistry();
    await expandRow();

    fireEvent.click(
      firstButton("Move Sara Test's Theatre back to In progress"),
    );
    expect(h.moves.at(-1)).toEqual({ id: "CASE-1", stage: "theatre", state: "in_progress" });
  });

  it("unblocks a blocked stage", async () => {
    renderRegistry();
    await expandRow();

    fireEvent.click(
      firstButton("Unblock Sara Test's Post-op follow-up"),
    );
    expect(h.moves.at(-1)).toEqual({ id: "CASE-1", stage: "followUp", state: "pending" });
  });

  it("offers no forward control at the terminal stage", async () => {
    renderRegistry();
    await expandRow();

    expect(queryButton(/Theatre back to/)).toBeTruthy();
    expect(
      queryButton("Move Sara Test's Theatre to Complete"),
    ).toBeNull();
  });

  it("announces the change and undoes it through the same path", async () => {
    renderRegistry();
    await expandRow();

    fireEvent.click(
      firstButton("Move Sara Test's Pre-op assessment to In progress"),
    );

    const status = screen.getByRole("status");
    expect(within(status).getByText(/Pre-op assessment to In progress/)).toBeTruthy();

    fireEvent.click(within(status).getByRole("button", { name: "Undo" }));
    expect(h.moves).toEqual([
      { id: "CASE-1", stage: "preOp", state: "in_progress" },
      { id: "CASE-1", stage: "preOp", state: "pending" },
    ]);
  });

  it("dismisses the undo bar", async () => {
    renderRegistry();
    await expandRow();

    fireEvent.click(
      firstButton("Move Sara Test's Pre-op assessment to In progress"),
    );
    fireEvent.click(screen.getByRole("button", { name: "Dismiss undo" }));
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("does not move when the stage is already in that state", async () => {
    renderRegistry();
    await expandRow();

    expect(
      queryButton("Move Sara Test's Pre-op assessment back to Pending"),
    ).toBeNull();
    expect(h.moves).toEqual([]);
  });
});
