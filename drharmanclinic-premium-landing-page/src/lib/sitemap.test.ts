import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";

/**
 * Sitemap guards — a future `lastmod` is treated as invalid by search engines
 * (regression: LAST_MODIFIED was once set 5 days in the future), and hreflang
 * alternates are what make the trilingual site show the right locale in
 * search results.
 */
describe("sitemap", () => {
  const entries = sitemap();

  it("never emits a future lastModified", () => {
    const now = Date.now();
    for (const entry of entries) {
      if (entry.lastModified instanceof Date) {
        expect(entry.lastModified.getTime()).toBeLessThanOrEqual(now);
      }
    }
  });

  it("emits site-host URLs with ku/en/ar hreflang alternates on home entries", () => {
    const home = entries.filter((e) => /^https:\/\/dr-harman\.vercel\.app\/(en|ku|ar)$/.test(e.url));
    expect(home.length).toBe(3);
    for (const entry of home) {
      const langs = Object.keys(entry.alternates?.languages ?? {});
      expect(langs).toEqual(expect.arrayContaining(["en", "ku", "ar"]));
    }
  });
});
