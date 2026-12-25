import { describe, expect, it } from "vitest";

import {
  addDaysToKey,
  DEFAULT_CLINIC_HOURS,
  getClinicStatus,
  getFocusClinicDay,
  getIraqNow,
  getUpcomingClinicDays,
  isValidDateKey,
  type DayHours,
} from "./clinic-hours";

/** Iraq is UTC+3 year-round, so local time = UTC instant + 3h. */
const at = (iso: string) => new Date(iso);

describe("getIraqNow", () => {
  it("converts a UTC instant to Erbil wall-clock time", () => {
    const now = getIraqNow(at("2026-12-24T15:00:00Z")); // 18:00 Thursday in Erbil
    expect(now).toMatchObject({
      dateKey: "2026-12-24",
      day: "thu",
      hour: 18,
      minute: 0,
      minutes: 18 * 60,
    });
  });

  it("rolls the calendar day forward across midnight Erbil time", () => {
    const now = getIraqNow(at("2026-12-24T21:30:00Z")); // 00:30 Friday in Erbil
    expect(now.dateKey).toBe("2026-12-25");
    expect(now.day).toBe("fri");
  });
});

describe("getClinicStatus", () => {
  it("is closed on Thursday and points at Saturday 16:00", () => {
    const status = getClinicStatus(at("2026-12-24T15:00:00Z"));
    expect(status.state).toBe("closed");
    if (status.state !== "closed") return;
    expect(status.reason).toBe("closed_day");
    expect(status.nextDateKey).toBe("2026-12-26");
    expect(status.nextDay).toBe("sat");
    expect(status.nextOpen).toBe("16:00");
    expect(status.minutesUntil).toBe(46 * 60); // Thu 18:00 -> Sat 16:00
  });

  it("is open mid-session on Saturday with a closing countdown", () => {
    const status = getClinicStatus(at("2026-12-26T14:00:00Z")); // 17:00 Sat
    expect(status.state).toBe("open");
    if (status.state !== "open") return;
    expect(status.closesAt).toBe("19:30");
    expect(status.minutesRemaining).toBe(150);
  });

  it("opens later the same day when before hours", () => {
    const status = getClinicStatus(at("2026-12-26T11:00:00Z")); // 14:00 Sat
    expect(status.state).toBe("closed");
    if (status.state !== "closed") return;
    expect(status.reason).toBe("before_hours");
    expect(status.nextDateKey).toBe("2026-12-26");
    expect(status.minutesUntil).toBe(120);
  });

  it("rolls to Sunday after Saturday closing", () => {
    const status = getClinicStatus(at("2026-12-26T17:00:00Z")); // 20:00 Sat
    expect(status.state).toBe("closed");
    if (status.state !== "closed") return;
    expect(status.reason).toBe("after_hours");
    expect(status.nextDateKey).toBe("2026-12-27");
    expect(status.nextDay).toBe("sun");
    expect(status.minutesUntil).toBe(20 * 60);
  });

  it("skips the Thursday/Friday weekend when Wednesday closes", () => {
    const status = getClinicStatus(at("2026-12-30T16:30:00Z")); // 19:30 Wed
    expect(status.state).toBe("closed");
    if (status.state !== "closed") return;
    expect(status.nextDateKey).toBe("2027-01-02");
    expect(status.minutesUntil).toBe(2 * 1440 + 20 * 60 + 30);
  });

  it("treats the closing minute as closed", () => {
    const status = getClinicStatus(at("2026-12-26T16:30:00Z")); // 19:30 Sat
    expect(status.state).toBe("closed");
  });

  it("respects edited hours from settings", () => {
    const saturdayClosed: DayHours[] = DEFAULT_CLINIC_HOURS.map((entry) =>
      entry.day === "sat" ? { ...entry, open: null, close: null } : entry,
    );
    const status = getClinicStatus(at("2026-12-26T14:00:00Z"), saturdayClosed);
    expect(status.state).toBe("closed");
    if (status.state !== "closed") return;
    expect(status.nextDateKey).toBe("2026-12-27");
    expect(status.nextDay).toBe("sun");
  });

  it("degrades safely when every day is marked closed", () => {
    const allClosed: DayHours[] = DEFAULT_CLINIC_HOURS.map((entry) => ({
      ...entry,
      open: null,
      close: null,
    }));
    const status = getClinicStatus(at("2026-12-26T14:00:00Z"), allClosed);
    expect(status.state).toBe("closed");
  });
});

describe("getUpcomingClinicDays", () => {
  it("returns open days starting from the next session", () => {
    const days = getUpcomingClinicDays(at("2026-12-24T15:00:00Z"), DEFAULT_CLINIC_HOURS, 5);
    expect(days.map((day) => day.dateKey)).toEqual([
      "2026-12-26",
      "2026-12-27",
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
    ]);
    expect(days[0]).toMatchObject({ day: "sat", open: "16:00", close: "19:30" });
  });
});

describe("getFocusClinicDay", () => {
  it("uses today when the clinic is open", () => {
    expect(getFocusClinicDay(at("2026-12-26T14:00:00Z"))).toEqual({
      dateKey: "2026-12-26",
      isToday: true,
    });
  });

  it("uses the next session when the clinic is closed", () => {
    expect(getFocusClinicDay(at("2026-12-24T15:00:00Z"))).toEqual({
      dateKey: "2026-12-26",
      isToday: false,
    });
  });
});

describe("date helpers", () => {
  it("adds days across a month boundary", () => {
    expect(addDaysToKey("2026-12-30", 4)).toBe("2027-01-03");
  });

  it("validates date keys", () => {
    expect(isValidDateKey("2026-12-24")).toBe(true);
    expect(isValidDateKey("2026-02-30")).toBe(false);
    expect(isValidDateKey("24-12-2026")).toBe(false);
    expect(isValidDateKey(null)).toBe(false);
  });
});
