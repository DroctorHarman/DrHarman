import { describe, expect, it } from "vitest";

import { formatDateKey, formatRelativeTime, iraqDateKeyOf } from "./format";

describe("iraqDateKeyOf", () => {
  it("labels an instant with the clinic's calendar day", () => {
    // 21:30 UTC on 24 Dec is already 00:30 on 25 Dec in Baghdad.
    expect(iraqDateKeyOf(new Date("2026-12-24T21:30:00.000Z"))).toBe("2026-12-25");
  });

  it("keeps the same day for an early-UTC instant", () => {
    expect(iraqDateKeyOf(new Date("2026-12-24T04:00:00.000Z"))).toBe("2026-12-24");
  });

  it("returns null for an unreadable instant", () => {
    expect(iraqDateKeyOf(new Date("nonsense"))).toBeNull();
  });
});

describe("formatRelativeTime — calendar fallback", () => {
  it("uses the Iraq day, not the UTC day, for old events", () => {
    // Older than a week, so the relative label falls back to a date.
    const now = new Date("2027-01-10T10:00:00.000Z");
    const lateUtc = "2026-12-24T21:30:00.000Z";

    expect(formatRelativeTime(lateUtc, now)).toBe(formatDateKey("2026-12-25", "short"));
  });

  it("still shows a relative label for recent events", () => {
    const now = new Date("2026-12-24T10:00:00.000Z");

    expect(formatRelativeTime("2026-12-24T09:30:00.000Z", now)).toBe("30 min ago");
    expect(formatRelativeTime("2026-12-24T06:00:00.000Z", now)).toBe("4 h ago");
    expect(formatRelativeTime("2026-12-23T10:00:00.000Z", now)).toBe("Yesterday");
  });

  it("never labels an event in the future as a negative age", () => {
    const now = new Date("2026-12-24T10:00:00.000Z");

    expect(formatRelativeTime("2026-12-24T12:00:00.000Z", now)).toBe("Just now");
  });
});
