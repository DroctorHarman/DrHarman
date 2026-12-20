import {
  getClinicDayForDate,
  SERVICE_KEYS,
  specialHoursFor,
  SPECIAL_HOURS,
  type ServiceKey,
  type SpecialHoursEntry,
} from "./clinic";
import { dict } from "./i18n";

export const IRAQ_TIME_ZONE = "Asia/Baghdad";

/** Demand-ordered services (assumption A2 — reorder from real booking data). */
export const SERVICE_ORDER: readonly ServiceKey[] = [
  "gallbladder",
  "hernia",
  "colorectal",
  "thyroid",
  "breast",
  "bariatric",
  "laparoscopy",
  "gi",
  "hpb",
  "wounds",
  "skin",
  "endoscopy",
] as const;

export const UNSURE_KEY = "unsure" as const;
export type BookingServiceKey = ServiceKey | typeof UNSURE_KEY;

export const TIME_SLOTS = ["16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00"] as const;
export const ANY_TIME = "any" as const;

export function isBookingServiceKey(value: string): value is BookingServiceKey {
  return value === UNSURE_KEY || (SERVICE_KEYS as readonly string[]).includes(value);
}

/** Canonical English label stored in DB so admin rows are consistent across EN/AR/KU submissions. */
export function canonicalServiceLabel(key: BookingServiceKey): string {
  return key === UNSURE_KEY ? "General surgical consultation (reason unsure)" : dict.en.services.items[key].title;
}

/**
 * Normalizes Iraqi mobile numbers (0750…, 00964750…, 964750…, +964 750…) to +9647XXXXXXXX,
 * and accepts international E.164 (+44…, +49…, +971…) for diaspora patients booking for family.
 */
export function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !/^\+?[\d\s().-]+$/.test(trimmed)) return null;
  let digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+") && !digits.startsWith("964") && !digits.startsWith("0")) {
    return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : null;
  }
  if (digits.startsWith("00964")) digits = digits.slice(5);
  else if (digits.startsWith("964")) digits = digits.slice(3);
  else if (digits.startsWith("00")) {
    const intl = digits.slice(2);
    return /^[1-9]\d{7,14}$/.test(intl) ? `+${intl}` : null;
  } else if (digits.startsWith("0")) digits = digits.slice(1);
  return /^7[3-9]\d{8}$/.test(digits) ? `+964${digits}` : null;
}

/** Current calendar date (YYYY-MM-DD) in Iraq (GMT+3), independent of visitor/server timezone. */
export function todayInIraq(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: IRAQ_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function isPastDate(dateStr: string, now: Date = new Date()): boolean {
  if (!getClinicDayForDate(dateStr)) return false;
  return dateStr < todayInIraq(now);
}

export type ClinicStatus = {
  isOpen: boolean;
  /** English day key (Saturday..Friday) of the next clinic session when closed. */
  nextDayKey: string;
};

const DAY_KEYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
const SHORT_TO_KEY: Record<string, (typeof DAY_KEYS)[number]> = {
  Sun: "Sunday",
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
};

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** Live open/closed state for Sat–Wed 16:00–19:30 in Asia/Baghdad, honoring SPECIAL_HOURS overrides. */
export function getClinicStatus(
  now: Date = new Date(),
  entries: SpecialHoursEntry[] = SPECIAL_HOURS,
): ClinicStatus {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: IRAQ_TIME_ZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const todayKey = SHORT_TO_KEY[get("weekday")] ?? "Saturday";
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  const todayStr = todayInIraq(now);
  const override = specialHoursFor(todayStr, todayKey, entries);

  let openMin = 16 * 60;
  let closeMin = 19 * 60 + 30;
  let isOpenDay = !["Thursday", "Friday"].includes(todayKey);
  if (override) {
    isOpenDay = Boolean(override.opens && override.closes);
    if (isOpenDay) {
      openMin = toMinutes(override.opens as string);
      closeMin = toMinutes(override.closes as string);
    }
  }

  if (isOpenDay && minutes >= openMin && minutes < closeMin) {
    return { isOpen: true, nextDayKey: todayKey };
  }
  if (isOpenDay && minutes < openMin) {
    return { isOpen: false, nextDayKey: todayKey };
  }
  let idx = DAY_KEYS.indexOf(todayKey);
  for (let step = 1; step <= 7; step++) {
    const key = DAY_KEYS[(idx + step) % 7];
    const dayOverride = specialHoursFor(addDays(todayStr, step), key, entries);
    if (dayOverride) {
      if (dayOverride.opens && dayOverride.closes) return { isOpen: false, nextDayKey: key };
      continue; // closed by override
    }
    if (key !== "Thursday" && key !== "Friday") return { isOpen: false, nextDayKey: key };
  }
  return { isOpen: false, nextDayKey: "Saturday" };
}

/** Returns true for bot submissions (honeypot filled or impossibly fast autofill). */
export function looksLikeBot(body: Record<string, unknown>): boolean {
  if (typeof body.website === "string" && body.website.trim() !== "") return true;
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : NaN;
  if (Number.isFinite(startedAt)) {
    const elapsed = Date.now() - startedAt;
    if (elapsed >= 0 && elapsed < 2500) return true;
  }
  return false;
}
