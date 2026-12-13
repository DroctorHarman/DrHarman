import { describe, expect, it } from "vitest";
import { getClinicDayForDate, isClinicOpenOn, whatsappUrl } from "./clinic";

describe("getClinicDayForDate", () => {
  it("returns weekday for valid dates", () => {
    expect(getClinicDayForDate("2026-12-12")).toBe("Saturday");
    expect(getClinicDayForDate("2026-12-10")).toBe("Thursday");
  });

  it("rejects invalid / impossible dates", () => {
    expect(getClinicDayForDate("2026-02-30")).toBeNull();
    expect(getClinicDayForDate("2026-13-01")).toBeNull();
    expect(getClinicDayForDate("12/12/2026")).toBeNull();
    expect(getClinicDayForDate("")).toBeNull();
  });
});

describe("isClinicOpenOn", () => {
  it("open Sat-Wed, closed Thu-Fri", () => {
    expect(isClinicOpenOn("2026-12-12")).toBe(true); // Sat
    expect(isClinicOpenOn("2026-12-14")).toBe(true); // Mon
    expect(isClinicOpenOn("2026-12-10")).toBe(false); // Thu
    expect(isClinicOpenOn("2026-12-11")).toBe(false); // Fri
    expect(isClinicOpenOn("invalid")).toBe(false);
  });
});

describe("whatsappUrl", () => {
  it("encodes the prefilled message", () => {
    expect(whatsappUrl("hello world")).toBe("https://wa.me/9647503577951?text=hello%20world");
    expect(whatsappUrl()).toBe("https://wa.me/9647503577951");
  });
});
