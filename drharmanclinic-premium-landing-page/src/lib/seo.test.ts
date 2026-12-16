import { describe, expect, it } from "vitest";

import { buildConditionJsonLd, buildJsonLd, conditionUrl, localeUrl } from "./seo";
import { CONDITIONS, type ConditionSlug } from "./conditions";

const SLUGS = Object.keys(CONDITIONS) as ConditionSlug[];
const TYPES = ["Hospital", "MedicalClinic", ["Physician", "Person"], "MedicalCondition", "MedicalProcedure", "FAQPage", "BreadcrumbList", "MedicalWebPage"];

describe("buildConditionJsonLd", () => {
  it("emits the full entity graph for every guide and locale", () => {
    for (const slug of SLUGS) {
      for (const lang of ["en", "ar", "ku"] as const) {
        const ld = buildConditionJsonLd(lang, slug) as {
          "@graph": Array<Record<string, unknown>>;
        };
        const types = ld["@graph"].map((n) => n["@type"]);
        expect(types).toEqual(TYPES);
        const page = ld["@graph"][7] as { url: string; about: unknown[] };
        expect(page.url).toBe(conditionUrl(lang, slug));
        expect(page.about.length).toBe(2);
        const breadcrumb = ld["@graph"][6] as { itemListElement: Array<{ item: string }> };
        expect(breadcrumb.itemListElement[0].item).toBe(localeUrl(lang));
      }
    }
  });

  it("FAQPage mirrors the guide FAQ count and MedicalCondition carries symptoms", () => {
    const ld = buildConditionJsonLd("en", "gallbladder") as {
      "@graph": Array<Record<string, unknown>>;
    };
    const faq = ld["@graph"][5] as { mainEntity: unknown[] };
    expect(faq.mainEntity.length).toBe(CONDITIONS.gallbladder.en.faqs.length);
    expect(faq.mainEntity.length).toBeGreaterThan(0);
    const condition = ld["@graph"][3] as { signOrSymptom: unknown[] };
    expect(condition.signOrSymptom.length).toBe(CONDITIONS.gallbladder.en.symptoms.length);
  });
});

describe("buildJsonLd — GBP parity (his pin data, 2026-12-16)", () => {
  const graph = (buildJsonLd("en") as { "@graph": Array<Record<string, unknown>> })["@graph"];
  const clinicNode = graph.find((n) => n["@type"] === "MedicalClinic") as Record<string, unknown>;
  const physician = graph.find((n) => Array.isArray(n["@type"]) && n["@type"].includes("Physician")) as Record<string, unknown>;

  it("carries the exact GBP pin coordinates on clinic + physician", () => {
    for (const node of [clinicNode, physician]) {
      expect(node.geo).toEqual({
        "@type": "GeoCoordinates",
        latitude: 36.1998049,
        longitude: 44.0809287,
      });
    }
  });

  it("lists all three GBP medical specialties", () => {
    const expected = [
      "https://schema.org/Surgical",
      "https://schema.org/Gastroenterologic",
      "https://schema.org/Oncologic",
    ];
    expect(clinicNode.medicalSpecialty).toEqual(expected);
    expect(physician.medicalSpecialty).toEqual(expected);
  });

  it("carries the GBP postal code and GBP name variant + CMC clinic-detail sameAs", () => {
    expect(JSON.stringify(graph)).toContain('"postalCode":"44001"');
    expect(JSON.stringify(graph)).toContain("دكتور هەرمان صابر معروف");
    expect(JSON.stringify(graph)).toContain("https://www.cmcph.net/clinic-detail?Jimara=22");
    expect(physician.hospitalAffiliation).toBeDefined();
  });
});
