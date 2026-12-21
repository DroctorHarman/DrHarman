import { describe, expect, it } from "vitest";

import { CONDITION_UI } from "@/lib/conditions";
import { FAQ_PAGES } from "@/lib/faq-pages";
import { dict, type Lang } from "@/lib/i18n";
import { HOME_FAQ } from "@/lib/home-faq";

/**
 * Trilingual parity guards — a missing translation key is a visibly broken
 * page on a 3-language site. These are pure regression guards: they pass
 * today, and fail CI the moment a new string is added to one language only.
 */

function leafPaths(obj: unknown, prefix = ""): string[] {
  if (obj && typeof obj === "object" && !Array.isArray(obj)) {
    return Object.entries(obj).flatMap(([k, v]) => leafPaths(v, prefix ? `${prefix}.${k}` : k));
  }
  return [prefix];
}

const LANGS: Lang[] = ["en", "ku", "ar"];

describe("i18n parity", () => {
  it("dict leaf keys are identical across en/ku/ar", () => {
    const paths = Object.fromEntries(LANGS.map((l) => [l, leafPaths(dict[l]).sort()]));
    expect(paths.ku).toEqual(paths.en);
    expect(paths.ar).toEqual(paths.en);
  });

  it("HOME_FAQ items are parallel across languages", () => {
    const counts = LANGS.map((l) => HOME_FAQ[l].items.length);
    expect(new Set(counts).size).toBe(1);
    for (const l of LANGS) {
      for (const item of HOME_FAQ[l].items) {
        expect(item.q.length).toBeGreaterThan(5);
        expect(item.a.length).toBeGreaterThan(10);
      }
    }
  });

  it("CONDITION_UI keys are identical across languages", () => {
    const keys = LANGS.map((l) => Object.keys(CONDITION_UI[l]).sort());
    expect(keys[1]).toEqual(keys[0]);
    expect(keys[2]).toEqual(keys[0]);
  });

  it("every FAQ page has all three locales with equal question counts", () => {
    for (const page of FAQ_PAGES) {
      expect(page.en.faqs.length).toBe(page.ar.faqs.length);
      expect(page.en.faqs.length).toBe(page.ku.faqs.length);
    }
  });
});
