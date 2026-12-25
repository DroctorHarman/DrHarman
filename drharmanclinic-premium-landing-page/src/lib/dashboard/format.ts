/**
 * Presentation helpers. All dates are handled as Iraq-local YYYY-MM-DD keys.
 *
 * Instants (ISO timestamps) are converted to a calendar day in Asia/Baghdad
 * before they are labelled — never by slicing the UTC string, which is a
 * different day for anything after 21:00 UTC.
 */

import { getIraqNow } from "./clinic-hours";

const DATE_KEY_FORMATTER_CACHE = new Map<string, Intl.DateTimeFormat>();

function formatter(options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const cacheKey = JSON.stringify(options);
  const cached = DATE_KEY_FORMATTER_CACHE.get(cacheKey);
  if (cached) return cached;
  const created = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options });
  DATE_KEY_FORMATTER_CACHE.set(cacheKey, created);
  return created;
}

export function dateKeyToUtcDate(dateKey: string): Date {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function formatDateKey(
  dateKey: string,
  style: "full" | "medium" | "short" | "weekday" = "medium",
): string {
  const date = dateKeyToUtcDate(dateKey);
  switch (style) {
    case "full":
      return formatter({ weekday: "long", day: "numeric", month: "long" }).format(date);
    case "short":
      return formatter({ day: "numeric", month: "short" }).format(date);
    case "weekday":
      return formatter({ weekday: "long" }).format(date);
    case "medium":
    default:
      return formatter({ weekday: "short", day: "numeric", month: "short" }).format(date);
  }
}

export function formatTodayLong(dateKey: string): string {
  return formatter({ weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(
    dateKeyToUtcDate(dateKey),
  );
}

/** 24h clock, tabular by design at the call site. */
export function formatClock(hhmm: string): string {
  return hhmm;
}

export function formatCountdown(minutes: number): string {
  const safe = Math.max(0, Math.round(minutes));
  const days = Math.floor(safe / 1440);
  const hours = Math.floor((safe % 1440) / 60);
  const mins = safe % 60;
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${String(mins).padStart(2, "0")}m`;
  return `${mins}m`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-GB").format(value);
}

export function formatPercent(value: number, digits = 0): string {
  return `${value.toFixed(digits)}%`;
}

/** "12 min ago" / "2 h ago" / "Yesterday" — relative to a supplied instant. */
export function formatRelativeTime(isoTimestamp: string, now: Date = new Date()): string {
  const then = new Date(isoTimestamp);
  const diffMinutes = Math.max(0, Math.round((now.getTime() - then.getTime()) / 60_000));
  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes} min ago`;
  const hours = Math.floor(diffMinutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return formatDateKey(iraqDateKeyOf(then) ?? isoTimestamp.slice(0, 10), "short");
}

/** The clinic calendar day an instant falls on, or null when the instant is unreadable. */
export function iraqDateKeyOf(value: Date): string | null {
  return Number.isNaN(value.getTime()) ? null : getIraqNow(value).dateKey;
}

export function maskPhone(phone: string): string {
  const compact = phone.replace(/\s+/g, "");
  if (compact.length < 7) return phone;
  const last4 = compact.slice(-4);
  return `+964 750 ••• ${last4}`;
}

export function maskPatientId(id: string): string {
  const parts = id.split("-");
  const last = parts[parts.length - 1] ?? id;
  return `PT-••••-${last}`;
}

export function initialsOf(name: string): string {
  const cleaned = name.replace(/^(Dr|Mr|Mrs|Ms|Prof)\.?\s+/i, "").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "—";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/** Inclusive day difference between two date keys (b - a). */
export function daysBetweenKeys(a: string, b: string): number {
  const start = dateKeyToUtcDate(a).getTime();
  const end = dateKeyToUtcDate(b).getTime();
  return Math.round((end - start) / 86_400_000);
}

export function relativeDayLabel(dateKey: string, todayKey: string): string {
  const diff = daysBetweenKeys(todayKey, dateKey);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";
  if (diff > 1) return `In ${diff} days`;
  return `${Math.abs(diff)} days ago`;
}
