// @vitest-environment jsdom

import { act, cleanup, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ClinicClock } from "./ClinicClock";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-24T18:14:00.000Z"));
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("ClinicClock", () => {
  it("renders a neutral placeholder on the server so hydration matches", () => {
    const html = renderToStaticMarkup(<ClinicClock />);

    expect(html).toContain("Clinic time");
    expect(html).toContain("—");
    expect(html).not.toContain("<time");
  });

  it("fills in the clinic wall clock after mount", () => {
    const { container } = render(<ClinicClock />);

    act(() => {
      vi.advanceTimersByTime(0);
    });

    const time = container.querySelector("time");
    expect(time).toBeTruthy();
    expect(time?.textContent).toBe("Thu 24 Dec · 21:14");
    expect(time?.getAttribute("dateTime")).toBe("2026-12-24");
  });

  it("labels the Iraq zone explicitly", () => {
    render(<ClinicClock />);
    act(() => vi.advanceTimersByTime(0));

    expect(screen.getByText(/Iraq time · GMT\+3/)).toBeTruthy();
  });

  it("keeps ticking so the clock stays current", () => {
    render(<ClinicClock />);
    act(() => vi.advanceTimersByTime(0));
    expect(screen.getByText(/21:14/)).toBeTruthy();

    act(() => {
      vi.setSystemTime(new Date("2026-12-24T18:44:00.000Z"));
      vi.advanceTimersByTime(30_000);
    });

    expect(screen.getByText(/21:44/)).toBeTruthy();
  });

  it("stops the interval when unmounted", () => {
    const { unmount } = render(<ClinicClock />);
    act(() => vi.advanceTimersByTime(0));

    const clearSpy = vi.spyOn(window, "clearInterval");
    unmount();
    expect(clearSpy).toHaveBeenCalled();
    clearSpy.mockRestore();
  });
});
