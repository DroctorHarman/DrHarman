/**
 * Clinic opening-hours engine — Iraq time (Asia/Baghdad, UTC+3, no DST).
 *
 * Pure and deterministic: every function takes the current instant as an
 * argument, which keeps it unit-testable and avoids server/client drift.
 */

export const IRAQ_TIME_ZONE = "Asia/Baghdad";
export const IRAQ_UTC_OFFSET_MINUTES = 180;

export type DayKey = "sat" | "sun" | "mon" | "tue" | "wed" | "thu" | "fri";

/** Display order — the clinic week starts on Saturday. */
export const DAY_ORDER: DayKey[] = ["sat", "sun", "mon", "tue", "wed", "thu", "fri"];

export const DAY_LABELS: Record<DayKey, { long: string; short: string }> = {
  sat: { long: "Saturday", short: "Sat" },
  sun: { long: "Sunday", short: "Sun" },
  mon: { long: "Monday", short: "Mon" },
  tue: { long: "Tuesday", short: "Tue" },
  wed: { long: "Wednesday", short: "Wed" },
  thu: { long: "Thursday", short: "Thu" },
  fri: { long: "Friday", short: "Fri" },
};

export type DayHours = {
  day: DayKey;
  /** "HH:MM" 24h in Iraq local time, or null when closed. */
  open: string | null;
  close: string | null;
};

export const DEFAULT_CLINIC_HOURS: DayHours[] = [
  { day: "sat", open: "16:00", close: "19:30" },
  { day: "sun", open: "16:00", close: "19:30" },
  { day: "mon", open: "16:00", close: "19:30" },
  { day: "tue", open: "16:00", close: "19:30" },
  { day: "wed", open: "16:00", close: "19:30" },
  { day: "thu", open: null, close: null },
  { day: "fri", open: null, close: null },
];

export type IraqNow = {
  dateKey: string;
  day: DayKey;
  /** Minutes since local midnight. */
  minutes: number;
  hour: number;
  minute: number;
};

const WEEKDAY_TO_DAY: DayKey[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

const IRAQ_PARTS_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: IRAQ_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Current civil time in Erbil, regardless of where the server/browser runs. */
export function getIraqNow(now: Date = new Date()): IraqNow {
  const parts = IRAQ_PARTS_FORMATTER.formatToParts(now);
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  const year = Number(pick("year"));
  const month = Number(pick("month"));
  const dayOfMonth = Number(pick("day"));
  const hour = Number(pick("hour")) % 24;
  const minute = Number(pick("minute"));

  const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(dayOfMonth).padStart(2, "0")}`;
  const weekdayIndex = new Date(Date.UTC(year, month - 1, dayOfMonth)).getUTCDay();

  return {
    dateKey,
    day: WEEKDAY_TO_DAY[weekdayIndex],
    minutes: hour * 60 + minute,
    hour,
    minute,
  };
}

export function parseTimeToMinutes(value: string | null | undefined): number | null {
  if (!value) return null;
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

export function minutesToTime(minutes: number): string {
  const normalized = ((minutes % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const mins = normalized % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

/** Add whole days to a YYYY-MM-DD key without timezone drift. */
export function addDaysToKey(dateKey: string, days: number): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  return `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, "0")}-${String(
    next.getUTCDate(),
  ).padStart(2, "0")}`;
}

export function dayKeyForDateKey(dateKey: string): DayKey {
  const [year, month, day] = dateKey.split("-").map(Number);
  return WEEKDAY_TO_DAY[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
}

export function isValidDateKey(value: string | null | undefined): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/** Epoch milliseconds for a local Erbil wall-clock time. */
export function iraqWallClockToEpoch(dateKey: string, minutes: number): number {
  const [year, month, day] = dateKey.split("-").map(Number);
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return Date.UTC(year, month - 1, day, hours, mins) - IRAQ_UTC_OFFSET_MINUTES * 60_000;
}

export type ClinicStatus =
  | {
      state: "open";
      today: IraqNow;
      closesAt: string;
      minutesRemaining: number;
    }
  | {
      state: "closed";
      today: IraqNow;
      reason: "before_hours" | "after_hours" | "closed_day";
      nextDateKey: string;
      nextDay: DayKey;
      nextOpen: string;
      minutesUntil: number;
    };

export type ClinicDaySlot = {
  dateKey: string;
  day: DayKey;
  open: string;
  close: string;
};

function hoursFor(hours: DayHours[], day: DayKey): DayHours | null {
  return hours.find((entry) => entry.day === day) ?? null;
}

function nextOpenDay(
  fromDateKey: string,
  fromDay: DayKey,
  hours: DayHours[],
): { dateKey: string; day: DayKey; open: string; close: string } | null {
  const startIndex = DAY_ORDER.indexOf(fromDay);
  for (let offset = 1; offset <= 7; offset += 1) {
    const day = DAY_ORDER[(startIndex + offset) % 7];
    const entry = hoursFor(hours, day);
    const open = parseTimeToMinutes(entry?.open);
    const close = parseTimeToMinutes(entry?.close);
    if (entry?.open && entry.close && open !== null && close !== null) {
      return { dateKey: addDaysToKey(fromDateKey, offset), day, open: entry.open, close: entry.close };
    }
  }
  return null;
}

/** Live open/closed state plus the next session and a minute-accurate countdown. */
export function getClinicStatus(
  now: Date = new Date(),
  hours: DayHours[] = DEFAULT_CLINIC_HOURS,
): ClinicStatus {
  const today = getIraqNow(now);
  const todayHours = hoursFor(hours, today.day);
  const open = parseTimeToMinutes(todayHours?.open);
  const close = parseTimeToMinutes(todayHours?.close);

  if (open !== null && close !== null) {
    if (today.minutes < open) {
      return {
        state: "closed",
        today,
        reason: "before_hours",
        nextDateKey: today.dateKey,
        nextDay: today.day,
        nextOpen: todayHours?.open ?? minutesToTime(open),
        minutesUntil: open - today.minutes,
      };
    }
    if (today.minutes >= close) {
      const next = nextOpenDay(today.dateKey, today.day, hours);
      if (!next) {
        return {
          state: "closed",
          today,
          reason: "after_hours",
          nextDateKey: today.dateKey,
          nextDay: today.day,
          nextOpen: todayHours?.open ?? "16:00",
          minutesUntil: 0,
        };
      }
      const nextOpenMinutes = parseTimeToMinutes(next.open) ?? 0;
      return {
        state: "closed",
        today,
        reason: "after_hours",
        nextDateKey: next.dateKey,
        nextDay: next.day,
        nextOpen: next.open,
        minutesUntil: Math.round(
          (iraqWallClockToEpoch(next.dateKey, nextOpenMinutes) -
            iraqWallClockToEpoch(today.dateKey, today.minutes)) /
            60_000,
        ),
      };
    }
    return {
      state: "open",
      today,
      closesAt: todayHours?.close ?? minutesToTime(close),
      minutesRemaining: close - today.minutes,
    };
  }

  const next = nextOpenDay(today.dateKey, today.day, hours);
  if (!next) {
    return {
      state: "closed",
      today,
      reason: "closed_day",
      nextDateKey: today.dateKey,
      nextDay: today.day,
      nextOpen: "16:00",
      minutesUntil: 0,
    };
  }
  const nextOpenMinutes = parseTimeToMinutes(next.open) ?? 0;
  return {
    state: "closed",
    today,
    reason: "closed_day",
    nextDateKey: next.dateKey,
    nextDay: next.day,
    nextOpen: next.open,
    minutesUntil: Math.round(
          (iraqWallClockToEpoch(next.dateKey, nextOpenMinutes) -
            iraqWallClockToEpoch(today.dateKey, today.minutes)) /
            60_000,
        ),
  };
}

/**
 * Upcoming clinic days (today included when it is an open day), used for the
 * schedule day-switcher and the KPI "next clinic" label.
 */
export function getUpcomingClinicDays(
  now: Date = new Date(),
  hours: DayHours[] = DEFAULT_CLINIC_HOURS,
  count = 5,
): ClinicDaySlot[] {
  const today = getIraqNow(now);
  const days: ClinicDaySlot[] = [];
  let cursor = 0;
  while (days.length < count && cursor < 21) {
    const dateKey = addDaysToKey(today.dateKey, cursor);
    const day = dayKeyForDateKey(dateKey);
    const entry = hoursFor(hours, day);
    if (entry?.open && entry.close) {
      days.push({ dateKey, day, open: entry.open, close: entry.close });
    }
    cursor += 1;
  }
  return days;
}

/** The clinic day a dashboard snapshot should describe: today when open, else the next session. */
export function getFocusClinicDay(
  now: Date = new Date(),
  hours: DayHours[] = DEFAULT_CLINIC_HOURS,
): { dateKey: string; isToday: boolean } {
  const today = getIraqNow(now);
  const entry = hoursFor(hours, today.day);
  if (entry?.open && entry.close) return { dateKey: today.dateKey, isToday: true };
  const next = nextOpenDay(today.dateKey, today.day, hours);
  return { dateKey: next?.dateKey ?? today.dateKey, isToday: false };
}

export type IraqClock = {
  /** "HH:MM" in Iraq local time. */
  time: string;
  /** e.g. "Thu 24 Dec". */
  dateLabel: string;
  /** ISO calendar day in Erbil, e.g. "2026-12-24". */
  dateKey: string;
  /** e.g. "Iraq time · GMT+3". */
  zoneLabel: string;
  /** IANA zone used for every calculation. */
  timeZone: string;
};

/** Human label for the clinic's zone — Iraq has no DST, so the offset is fixed. */
export const IRAQ_ZONE_LABEL = `Iraq time · GMT+${IRAQ_UTC_OFFSET_MINUTES / 60}`;

const IRAQ_DATE_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: IRAQ_TIME_ZONE,
  day: "numeric",
  month: "short",
});

/**
 * Formats the clinic's wall clock for display.
 *
 * Always computed in `Asia/Baghdad`, so a browser or server anywhere in the
 * world shows the same time the clinic staff see on the wall.
 */
export function formatIraqClock(now: Date = new Date()): IraqClock {
  const iraq = getIraqNow(now);
  const time = `${String(iraq.hour).padStart(2, "0")}:${String(iraq.minute).padStart(2, "0")}`;
  const dayOfMonth = Number(iraq.dateKey.slice(8, 10));
  const dateLabel = `${DAY_LABELS[iraq.day].short} ${dayOfMonth} ${IRAQ_DATE_FORMATTER.format(now).split(" ").slice(-1)[0]}`;

  return {
    time,
    dateLabel,
    dateKey: iraq.dateKey,
    zoneLabel: IRAQ_ZONE_LABEL,
    timeZone: IRAQ_TIME_ZONE,
  };
}

/**
 * "YYYY-MM-DD HH:MM" on the clinic's wall clock, for exports and logs.
 *
 * Returns null when the instant cannot be read, so a caller can decide what to
 * write rather than emitting a misleading date.
 */
export function formatIraqStamp(value: string | Date | null | undefined): string | null {
  // `new Date(null)` is the epoch, not "unknown" — guard before parsing.
  if (value === null || value === undefined || value === "") return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const iraq = getIraqNow(date);
  return `${iraq.dateKey} ${String(iraq.hour).padStart(2, "0")}:${String(iraq.minute).padStart(2, "0")}`;
}
