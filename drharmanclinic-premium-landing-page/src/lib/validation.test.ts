import { describe, expect, it } from "vitest";
import {
  getClinicStatus,
  isPastDate,
  looksLikeBot,
  normalizePhone,
  todayInIraq,
} from "./validation";

describe("normalizePhone", () => {
  it("normalizes Iraqi local format", () => {
    expect(normalizePhone("0750 357 7951")).toBe("+9647503577951");
    expect(normalizePhone("0770 123 4567")).toBe("+9647701234567");
  });

  it("normalizes +964 / 00964 / 964 prefixes", () => {
    expect(normalizePhone("+964 750 357 7951")).toBe("+9647503577951");
    expect(normalizePhone("009647503577951")).toBe("+9647503577951");
    expect(normalizePhone("9647503577951")).toBe("+9647503577951");
  });

  it("accepts international E.164 for diaspora", () => {
    expect(normalizePhone("+44 20 7946 0958")).toBe("+442079460958");
  });

  it("rejects invalid numbers", () => {
    expect(normalizePhone("")).toBeNull();
    expect(normalizePhone("abc")).toBeNull();
    expect(normalizePhone("123")).toBeNull();
    expect(normalizePhone("+964 123")).toBeNull();
  });
});

describe("todayInIraq / isPastDate", () => {
  it("returns a YYYY-MM-DD date", () => {
    expect(todayInIraq(new Date("2026-12-12T12:00:00Z"))).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("flags past dates, not today or future", () => {
    const now = new Date("2026-12-12T12:00:00Z"); // Saturday in Baghdad
    expect(isPastDate("2026-12-11", now)).toBe(true);
    expect(isPastDate("2026-12-12", now)).toBe(false);
    expect(isPastDate("2026-12-13", now)).toBe(false);
  });

  it("returns false for invalid dates (caller validates format separately)", () => {
    expect(isPastDate("not-a-date")).toBe(false);
    expect(isPastDate("2026-02-30")).toBe(false);
  });
});

describe("getClinicStatus", () => {
  // 2026-12-12 is a Saturday; 2026-12-10 Thu, 2026-12-11 Fri (Baghdad, UTC+3)
  it("is open Sat 17:00 Baghdad", () => {
    const s = getClinicStatus(new Date("2026-12-12T14:00:00Z")); // 17:00 +03
    expect(s.isOpen).toBe(true);
    expect(s.nextDayKey).toBe("Saturday");
  });

  it("is closed Thu/Fri and points to Saturday", () => {
    const s = getClinicStatus(new Date("2026-12-10T14:00:00Z")); // Thu 17:00
    expect(s.isOpen).toBe(false);
    expect(s.nextDayKey).toBe("Saturday");
  });

  it("is closed before opening and points to today", () => {
    const s = getClinicStatus(new Date("2026-12-12T10:00:00Z")); // Sat 13:00
    expect(s.isOpen).toBe(false);
    expect(s.nextDayKey).toBe("Saturday");
  });

  it("is closed at/after 19:30 and points to next open day", () => {
    const s = getClinicStatus(new Date("2026-12-12T16:30:00Z")); // Sat 19:30
    expect(s.isOpen).toBe(false);
    expect(s.nextDayKey).toBe("Sunday");
  });
});

describe("looksLikeBot", () => {
  it("flags honeypot fills", () => {
    expect(looksLikeBot({ website: "http://spam" })).toBe(true);
    expect(looksLikeBot({ website: "  " })).toBe(false);
  });

  it("flags sub-2.5s submissions", () => {
    expect(looksLikeBot({ startedAt: Date.now() - 100 })).toBe(true);
    expect(looksLikeBot({ startedAt: Date.now() - 10_000 })).toBe(false);
  });

  it("ignores missing / future startedAt", () => {
    expect(looksLikeBot({})).toBe(false);
    expect(looksLikeBot({ startedAt: Date.now() + 60_000 })).toBe(false);
  });
});
