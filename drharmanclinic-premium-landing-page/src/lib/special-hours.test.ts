import { describe, expect, it } from "vitest";

import {
  isClinicOpenOn,
  specialHoursFor,
  specialHoursSpecs,
  type SpecialHoursEntry,
} from "./clinic";
import { getClinicStatus } from "./validation";

const RAMADAN: SpecialHoursEntry = {
  validFrom: "2027-02-17",
  validThrough: "2027-03-19",
  label: { en: "Ramadan hours", ku: "کاتی رەمەزان", ar: "ساعات رمضان" },
  opens: "13:00",
  closes: "15:00",
};

const HOLIDAY_CLOSED: SpecialHoursEntry = {
  validFrom: "2027-01-01",
  validThrough: "2027-01-01",
  label: { en: "New Year — closed", ku: "ساڵی نوێ — داخراوە", ar: "رأس السنة — مغلق" },
  days: ["Thursday"],
  opens: null,
  closes: null,
};

describe("specialHoursFor", () => {
  it("matches only inside the valid range", () => {
    expect(specialHoursFor("2027-02-16", "Wednesday", [RAMADAN])).toBeNull();
    expect(specialHoursFor("2027-02-17", "Wednesday", [RAMADAN])).toBe(RAMADAN);
    expect(specialHoursFor("2027-03-19", "Friday", [RAMADAN])).toBe(RAMADAN);
    expect(specialHoursFor("2027-03-20", "Saturday", [RAMADAN])).toBeNull();
  });

  it("honors the days filter when present", () => {
    expect(specialHoursFor("2027-01-01", "Thursday", [HOLIDAY_CLOSED])).toBe(HOLIDAY_CLOSED);
    expect(specialHoursFor("2027-01-01", "Friday", [HOLIDAY_CLOSED])).toBeNull();
  });
});

describe("isClinicOpenOn with overrides", () => {
  it("closes a normally-open day when the override says closed", () => {
    // 2027-01-04 is a Monday — normally open.
    expect(isClinicOpenOn("2027-01-04", [])).toBe(true);
    const jan4Closed: SpecialHoursEntry = {
      validFrom: "2027-01-04",
      validThrough: "2027-01-04",
      label: RAMADAN.label,
      opens: null,
      closes: null,
    };
    expect(isClinicOpenOn("2027-01-04", [jan4Closed])).toBe(false);
  });

  it("opens a normally-closed day when the override sets times", () => {
    // 2027-01-07 is a Thursday — normally closed.
    expect(isClinicOpenOn("2027-01-07", [])).toBe(false);
    const thuOpen: SpecialHoursEntry = {
      validFrom: "2027-01-07",
      validThrough: "2027-01-07",
      label: RAMADAN.label,
      opens: "16:00",
      closes: "18:00",
    };
    expect(isClinicOpenOn("2027-01-07", [thuOpen])).toBe(true);
  });

  it("keeps the normal schedule when no override applies", () => {
    expect(isClinicOpenOn("2027-02-15", [RAMADAN])).toBe(true); // Monday, before the range
    expect(isClinicOpenOn("2027-02-18", [])).toBe(false); // Thursday, normal weekly closure
  });
});

describe("getClinicStatus with overrides", () => {
  it("uses override times instead of 16:00–19:30", () => {
    // 2026-12-14 is a Monday, 11:00Z = 14:00 Iraq — normally closed (before 16:00).
    const now = new Date("2026-12-14T11:00:00Z");
    expect(getClinicStatus(now, []).isOpen).toBe(false);
    const override: SpecialHoursEntry = {
      validFrom: "2026-12-14",
      validThrough: "2026-12-14",
      label: RAMADAN.label,
      opens: "13:00",
      closes: "15:00",
    };
    expect(getClinicStatus(now, [override]).isOpen).toBe(true);
  });

  it("treats a closed-by-override day as closed and walks to the next open day", () => {
    // 2026-12-14 Monday 17:00 Iraq — normally open; override closes it → next open day = Tuesday.
    const now = new Date("2026-12-14T14:00:00Z");
    const closed: SpecialHoursEntry = {
      validFrom: "2026-12-14",
      validThrough: "2026-12-14",
      label: RAMADAN.label,
      opens: null,
      closes: null,
    };
    const s = getClinicStatus(now, [closed]);
    expect(s.isOpen).toBe(false);
    expect(s.nextDayKey).toBe("Tuesday");
  });
});

describe("specialHoursSpecs", () => {
  it("emits dated OpeningHoursSpecification entries for timed overrides only", () => {
    const specs = specialHoursSpecs([RAMADAN, HOLIDAY_CLOSED]);
    expect(specs).toHaveLength(1);
    expect(specs[0]).toEqual({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Sunday",
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
        "https://schema.org/Saturday",
      ],
      opens: "13:00",
      closes: "15:00",
      validFrom: "2027-02-17",
      validThrough: "2027-03-19",
    });
  });

  it("limits dayOfWeek to the entry's days when given", () => {
    const thuOnly: SpecialHoursEntry = { ...RAMADAN, days: ["Thursday"] };
    expect(specialHoursSpecs([thuOnly])[0].dayOfWeek).toEqual(["https://schema.org/Thursday"]);
  });
});
