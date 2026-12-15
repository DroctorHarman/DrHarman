import { describe, expect, it } from "vitest";

import { clinic } from "./clinic";
import { FAQ_PAGES, FAQ_SLUGS, findFaqPage } from "./faq-pages";
import { buildFaqPageJsonLd, faqPageUrl } from "./seo";
import { SERVICE_ORDER } from "./validation";

describe("faq pages", () => {
  it("has one page per specialty service, complete in all three locales", () => {
    expect(FAQ_PAGES.length).toBe(SERVICE_ORDER.length);
    expect(new Set(FAQ_SLUGS).size).toBe(FAQ_PAGES.length);
    for (const page of FAQ_PAGES) {
      expect(page.slug).toMatch(/^[a-z0-9-]+$/);
      expect(SERVICE_ORDER).toContain(page.service);
      for (const lang of ["en", "ar", "ku"] as const) {
        const c = page[lang];
        expect(c.metaTitle.length).toBeGreaterThan(10);
        expect(c.metaDescription.length).toBeGreaterThan(50);
        expect(c.faqs.length).toBeGreaterThanOrEqual(6);
        for (const f of c.faqs) {
          expect(f.q.length).toBeGreaterThan(10);
          expect(f.a.length).toBeGreaterThan(40);
        }
        expect(c.ctaTitle.length).toBeGreaterThan(5);
        expect(c.ctaBody.length).toBeGreaterThan(30);
        expect(c.disclaimer.length).toBeGreaterThan(30);
      }
    }
  });

  it("buildFaqPageJsonLd emits WebPage + BreadcrumbList + FAQPage", () => {
    for (const page of FAQ_PAGES) {
      const ld = buildFaqPageJsonLd("en", page) as { "@graph": Array<Record<string, unknown>> };
      expect(ld["@graph"].map((n) => n["@type"])).toEqual(["WebPage", "BreadcrumbList", "FAQPage"]);
      const web = ld["@graph"][0] as { url: string };
      expect(web.url).toBe(faqPageUrl("en", page.slug));
      const faq = ld["@graph"][2] as { mainEntity: Array<Record<string, unknown>> };
      expect(faq.mainEntity.length).toBe(page.en.faqs.length);
    }
  });

  it("findFaqPage resolves slugs and clinic identity is present", () => {
    for (const slug of FAQ_SLUGS) expect(findFaqPage(slug)).toBeTruthy();
    expect(findFaqPage("no-such-slug")).toBeUndefined();
    expect(clinic.phone).toContain("750");
  });
});
