import { describe, expect, it } from "vitest";

import { SERVICE_ORDER } from "./validation";
import { buildSpecialtyJsonLd, specialtyUrl } from "./seo";
import { GUIDE_PARENT, SPECIALTIES, SPEC_SLUGS, SPECIALTY_UI, type SpecialtySlug } from "./specialties";

describe("specialty pillars", () => {
  it("every specialty has complete copy in all three locales", () => {
    for (const slug of SPEC_SLUGS) {
      for (const lang of ["en", "ar", "ku"] as const) {
        const s = SPECIALTIES[slug][lang];
        expect(s.metaTitle.length).toBeGreaterThan(10);
        expect(s.metaDescription.length).toBeGreaterThan(50);
        expect(s.h1.length).toBeGreaterThan(5);
        expect(s.overview.length).toBe(2);
        expect(s.conditions.length).toBeGreaterThanOrEqual(5);
        expect(s.procedures.length).toBeGreaterThanOrEqual(4);
        expect(s.when.length).toBeGreaterThanOrEqual(3);
        expect(s.journey.length).toBe(3);
        expect(s.faqs.length).toBeGreaterThanOrEqual(4);
        expect(s.authority.length).toBeGreaterThan(30);
        expect(s.disclaimer.length).toBeGreaterThan(30);
      }
    }
  });

  it("guide links and booking services are valid", () => {
    for (const slug of SPEC_SLUGS) {
      const entry = SPECIALTIES[slug];
      if (entry.bookService) expect(SERVICE_ORDER).toContain(entry.bookService);
      for (const g of entry.guides) expect(g).toBeTruthy();
    }
  });

  it("buildSpecialtyJsonLd emits MedicalWebPage + BreadcrumbList + FAQPage", () => {
    for (const slug of SPEC_SLUGS as readonly SpecialtySlug[]) {
      const ld = buildSpecialtyJsonLd("en", slug) as { "@graph": Array<Record<string, unknown>> };
      expect(ld["@graph"].map((n) => n["@type"])).toEqual(["MedicalWebPage", "BreadcrumbList", "FAQPage"]);
      const page = ld["@graph"][0] as { url: string; about: { name: string }; significantLink: string[] };
      expect(page.url).toBe(specialtyUrl("en", slug));
      expect(page.about.name.length).toBeGreaterThan(3);
      expect(page.significantLink.length).toBe(SPECIALTIES[slug].guides.length);
    }
  });

  it("every guide maps to a valid parent specialty pillar", () => {
    for (const [guide, parent] of Object.entries(GUIDE_PARENT)) {
      expect(guide).toBeTruthy();
      expect(SPEC_SLUGS).toContain(parent);
    }
  });

  it("SPECIALTY_UI covers all locales", () => {
    for (const lang of ["en", "ar", "ku"] as const) {
      expect(SPECIALTY_UI[lang].bookCta.length).toBeGreaterThan(2);
    }
  });
});
