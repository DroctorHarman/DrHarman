import { describe, expect, it } from "vitest";

import {
  formatIraqClock,
  formatIraqStamp,
  IRAQ_TIME_ZONE,
  IRAQ_ZONE_LABEL,
} from "./clinic-hours";

describe("formatIraqClock", () => {
  it("shows the clinic wall clock for a known instant", () => {
    const clock = formatIraqClock(new Date("2026-12-24T18:14:00.000Z"));

    expect(clock.time).toBe("21:14");
    expect(clock.dateLabel).toBe("Thu 24 Dec");
    expect(clock.dateKey).toBe("2026-12-24");
  });

  it("rolls the date over at Iraq midnight", () => {
    // 21:30 UTC on 24 Dec is already 00:30 on 25 Dec in Baghdad.
    const clock = formatIraqClock(new Date("2026-12-24T21:30:00.000Z"));

    expect(clock.time).toBe("00:30");
    expect(clock.dateKey).toBe("2026-12-25");
    expect(clock.dateLabel).toBe("Fri 25 Dec");
  });

  it("zero-pads the hour and minute", () => {
    const clock = formatIraqClock(new Date("2026-12-24T04:05:00.000Z"));

    expect(clock.time).toBe("07:05");
  });

  it("labels the fixed zone — Iraq has no daylight saving", () => {
    const clock = formatIraqClock(new Date("2026-12-24T18:14:00.000Z"));

    expect(clock.zoneLabel).toBe(IRAQ_ZONE_LABEL);
    expect(clock.zoneLabel).toBe("Iraq time · GMT+3");
    expect(clock.timeZone).toBe(IRAQ_TIME_ZONE);
  });

  it("agrees with the clinic hours engine", () => {
    // 14:00 UTC is 17:00 in Baghdad — inside the 16:00–19:30 session.
    const clock = formatIraqClock(new Date("2026-12-24T14:00:00.000Z"));

    expect(clock.time).toBe("17:00");
    expect(clock.dateKey).toBe("2026-12-24");
    expect(clock.dateLabel).toBe("Thu 24 Dec");
  });

  it("uses a single-digit day without padding in the label", () => {
    const clock = formatIraqClock(new Date("2027-01-05T10:00:00.000Z"));

    expect(clock.dateLabel).toBe("Tue 5 Jan");
    expect(clock.dateKey).toBe("2027-01-05");
  });

  it("defaults to the current instant when called without arguments", () => {
    const clock = formatIraqClock();

    expect(clock.time).toMatch(/^\d{2}:\d{2}$/);
    expect(clock.dateKey).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("formatIraqStamp", () => {
  it("writes the clinic's wall clock as YYYY-MM-DD HH:MM", () => {
    expect(formatIraqStamp("2026-12-24T18:14:00.000Z")).toBe("2026-12-24 21:14");
  });

  it("zero-pads both parts", () => {
    expect(formatIraqStamp("2026-12-24T04:05:00.000Z")).toBe("2026-12-24 07:05");
  });

  it("rolls the date over at Iraq midnight", () => {
    expect(formatIraqStamp("2026-12-24T21:30:00.000Z")).toBe("2026-12-25 00:30");
  });

  it("accepts a Date as well as an ISO string", () => {
    expect(formatIraqStamp(new Date("2026-12-24T18:14:00.000Z"))).toBe("2026-12-24 21:14");
  });

  it("returns null for a missing or unreadable instant", () => {
    // `new Date(null)` is the epoch, not "unknown" — the guard matters.
    expect(formatIraqStamp(null)).toBeNull();
    expect(formatIraqStamp(undefined)).toBeNull();
    expect(formatIraqStamp("")).toBeNull();
    expect(formatIraqStamp("nonsense")).toBeNull();
  });
});
