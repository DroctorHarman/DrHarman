"use client";

import { track } from "@vercel/analytics";
import type { Lang } from "./i18n";

/**
 * Privacy-first conversion analytics for a medical website.
 * NEVER send patient names, phone numbers, free-text notes, or selected medical
 * conditions to third-party analytics — only UI location, locale, and status codes.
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
  | "footer"
  | "sticky_bar";

type EventMap = {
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

export function trackEvent<K extends keyof EventMap>(name: K, props: EventMap[K]): void {
  if (typeof window === "undefined") return;
  try {
    // Vercel Web Analytics custom events (visible once Web Analytics is enabled in Vercel).
    track(name, props as Record<string, string | number | boolean | null>);
  } catch {
    // Analytics must never break patient flows.
  }
  try {
    // Also expose to dataLayer so GA4 / Google Tag Manager can subscribe later without code changes.
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event: name, ...props });
  } catch {
    // ignore
  }
}
