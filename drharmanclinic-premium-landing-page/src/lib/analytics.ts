"use client";

import { track } from "@vercel/analytics";
import type { Lang } from "./i18n";

/**
 * Privacy-first conversion analytics for a medical website.
 * NEVER send patient names, phone numbers, free-text notes, or selected medical
 * conditions to third-party analytics — only UI location, locale, status codes,
 * and sanitized marketing campaign tags (utm_source / medium / campaign).
 */
export type CtaLocation =
  | "header"
  | "mobile_menu"
  | "hero"
  | "services_unsure"
  | "about"
  | "hours"
  | "booking_card"
  | "booking_success"
  | "contact_card"
  | "qualifications"
  | "condition_page"
  | "faq_page"
  | "footer"
  | "sticky_bar";

export type Attribution = {
  source: string;
  medium?: string;
  campaign?: string;
};

type EventMap = {
  campaign_landing: { locale: Lang; source: string; medium: string; campaign: string };
  call_tap: { locale: Lang; location: CtaLocation };
  whatsapp_tap: { locale: Lang; location: CtaLocation };
  directions_tap: { locale: Lang; location: CtaLocation };
  google_profile_tap: { locale: Lang; location: CtaLocation };
  language_switch: { from: Lang; to: Lang; location: "header" | "mobile_menu" | "footer" };
  condition_select: { locale: Lang };
  services_expand: { locale: Lang; expanded: boolean };
  form_start: { form: "booking" | "message"; locale: Lang };
  booking_submit: { locale: Lang };
  booking_success: { locale: Lang; has_reference: boolean };
  booking_error: { locale: Lang; code: string };
  message_submit: { locale: Lang };
  message_success: { locale: Lang };
  message_error: { locale: Lang; code: string };
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const STORAGE_KEY = "dh_utm_v1";
const LANDING_PREFIX = "dh_utm_landed_v1:";
let memoryAttribution: Attribution | null = null;
let initialized = false;
const landedInMemory = new Set<string>();

/**
 * Allow only safe marketing slug characters (lowercase letters, digits, `.`, `_`, `-`),
 * max 48 chars. Strips `@`, `+`, whitespace, non-ASCII and arbitrary query junk from
 * ever reaching third-party analytics if someone shares a malformed UTM link.
 */
function cleanTag(raw: string | null): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 48);
  return cleaned || undefined;
}

function readStoredAttribution(): Attribution | null {
  if (memoryAttribution) return memoryAttribution;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Attribution>;
    const source = cleanTag(parsed.source ?? null);
    if (!source) return null;
    memoryAttribution = {
      source,
      medium: cleanTag(parsed.medium ?? null),
      campaign: cleanTag(parsed.campaign ?? null),
    };
    return memoryAttribution;
  } catch {
    return null;
  }
}

function persistAttribution(attr: Attribution): void {
  memoryAttribution = attr;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attr));
  } catch {
    // In-app browsers / private mode may block sessionStorage; memory fallback still works.
  }
}

export function getAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;
  return memoryAttribution ?? readStoredAttribution();
}

/**
 * First-touch-wins within the browser session: captures utm_source / utm_medium /
 * utm_campaign on landing (falls back to fbclid -> meta_ads, gclid -> google_ads when
 * utm_source is absent), keeps them across client-side locale switches, and fires
 * `campaign_landing` once per session per source/medium/campaign tuple.
 */
export function initAttribution(locale: Lang): void {
  if (typeof window === "undefined") return;

  if (!initialized) {
    initialized = true;
    const existing = readStoredAttribution();
    const params = new URLSearchParams(window.location.search);
    const explicitSource = cleanTag(params.get("utm_source"));
    const inferredSource = params.has("fbclid")
      ? "meta_ads"
      : params.has("gclid")
        ? "google_ads"
        : undefined;
    const source = explicitSource ?? inferredSource;

    // A new explicit utm_source wins; click IDs (fbclid/gclid) only fill an unattributed session.
    if (source && (!existing || explicitSource)) {
      persistAttribution({
        source,
        medium: cleanTag(params.get("utm_medium")) ?? (inferredSource && !explicitSource ? "cpc" : undefined),
        campaign: cleanTag(params.get("utm_campaign")),
      });
    }
  }

  const attr = getAttribution();
  if (!attr) return;

  const fingerprint = `${attr.source}|${attr.medium ?? ""}|${attr.campaign ?? ""}`;
  if (landedInMemory.has(fingerprint)) return;
  try {
    if (window.sessionStorage.getItem(LANDING_PREFIX + fingerprint)) {
      landedInMemory.add(fingerprint);
      return;
    }
    window.sessionStorage.setItem(LANDING_PREFIX + fingerprint, "1");
  } catch {
    // Storage blocked (private mode / in-app webview): landedInMemory still dedupes this tab.
  }
  landedInMemory.add(fingerprint);

  trackEvent("campaign_landing", {
    locale,
    source: attr.source,
    medium: attr.medium ?? "none",
    campaign: attr.campaign ?? "none",
  });
}

export function trackEvent<K extends keyof EventMap>(name: K, props: EventMap[K]): void {
  if (typeof window === "undefined") return;
  const attr = name === "campaign_landing" ? null : getAttribution();
  const payload: Record<string, string | number | boolean> = {
    ...(props as Record<string, string | number | boolean>),
    ...(attr?.source ? { source: attr.source } : {}),
    ...(attr?.medium ? { medium: attr.medium } : {}),
    ...(attr?.campaign ? { campaign: attr.campaign } : {}),
  };

  try {
    // Vercel Web Analytics custom events.
    track(name, payload);
  } catch {
    // Analytics must never break patient flows.
  }
  try {
    // Also expose to dataLayer so GA4 / Google Tag Manager / Meta CAPI can subscribe later.
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event: name, ...payload });
    // Cap growth when no tag manager is installed to consume events.
    if (window.dataLayer.length > 100) window.dataLayer.splice(0, window.dataLayer.length - 100);
  } catch {
    // ignore
  }
}
