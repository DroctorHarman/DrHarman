// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RequestCard } from "./RequestCard";
import type { AppointmentRequest, RequestStatus } from "@/lib/dashboard/types";

function request(overrides: Partial<AppointmentRequest> = {}): AppointmentRequest {
  return {
    id: "REQ-1",
    patientId: "PT-4821",
    patientName: "Sara Test",
    phone: "+9647500000000",
    condition: "gallbladder",
    note: "Right upper quadrant pain after fatty meals.",
    preferredDateKey: "2026-12-26",
    preferredTime: "17:00",
    status: "reviewed",
    receivedAt: "2026-12-24T09:00:00.000Z",
    channel: "Website",
    urgency: "routine",
    ...overrides,
  };
}

function renderCard(status: RequestStatus, onMove = vi.fn()) {
  render(
    <RequestCard
      request={request({ status })}
      onOpen={vi.fn()}
      onMove={onMove}
      onDragStart={vi.fn()}
    />,
  );
  return onMove;
}

afterEach(() => cleanup());

describe("RequestCard keyboard stage moves", () => {
  it("offers both directions for a mid-pipeline request", () => {
    renderCard("reviewed");
    expect(
      screen.getByRole("button", { name: "Move Sara Test back to New" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Move Sara Test to Callback pending" }),
    ).toBeTruthy();
  });

  it("moves back and forward through onMove", () => {
    const onMove = renderCard("callback");
    fireEvent.click(screen.getByRole("button", { name: /back to Reviewed/ }));
    expect(onMove).toHaveBeenCalledWith("REQ-1", "reviewed");

    fireEvent.click(screen.getByRole("button", { name: /to Confirmed/ }));
    expect(onMove).toHaveBeenLastCalledWith("REQ-1", "confirmed");
  });

  it("hides the back control at the first stage", () => {
    renderCard("new");
    expect(screen.queryByRole("button", { name: /back to/ })).toBeNull();
    expect(screen.getByRole("button", { name: /to Reviewed/ })).toBeTruthy();
  });

  it("hides the forward control at the terminal stage", () => {
    renderCard("completed");
    expect(screen.getByRole("button", { name: /back to Confirmed/ })).toBeTruthy();
    expect(screen.queryByRole("button", { name: /^Move Sara Test to / })).toBeNull();
  });

  it("labels the primary action with the destination stage", () => {
    renderCard("confirmed");
    const button = screen.getByRole("button", { name: /to Completed/ });
    expect(button.textContent).toContain("Completed");
  });
});
