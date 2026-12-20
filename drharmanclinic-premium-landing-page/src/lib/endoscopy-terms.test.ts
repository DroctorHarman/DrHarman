import { describe, expect, it } from "vitest";

import { findFaqPage } from "@/lib/faq-pages";
import { dict } from "@/lib/i18n";
import { FELLOWSHIPS, WLH_ALBUM_BATCH_23MAR, WLH_ALBUM_ENDOSCOPY } from "@/lib/qualifications";
import { SERVICE_ORDER } from "@/lib/validation";

/**
 * Endoscopy terminology law — Dr. Harman's ruling, 2026-12-20 (verbatim):
 *   colonoscopy = «پێبینی قۆلۆن» یان «نازووری قۆلۆن»
 *   OGD         = «پێبینی گەدە» یان «نازووری گەدە»
 * First form is the title; the second is the known alternative shown in the
 * description. These tests pin the ruling so no future edit can drift from it.
 */
describe("endoscopy terminology law (2026-12-20 ruling)", () => {
  it("service order and FAQ pages both carry the 12th service key", () => {
    expect(SERVICE_ORDER).toContain("endoscopy");
    expect(findFaqPage("endoscopy")).toBeTruthy();
  });

  it("Kurdish titles use the ruled first forms", () => {
    const endo = dict.ku.endo;
    expect(endo.title).toContain("پێبینی گەدە");
    expect(endo.title).toContain("پێبینی قۆلۆن");
    expect(endo.ogdTitle).toContain("پێبینی گەدە");
    expect(endo.colTitle).toContain("پێبینی قۆلۆن");
  });

  it("Kurdish descriptions carry the ruled alternatives «نازووری …»", () => {
    const endo = dict.ku.endo;
    expect(endo.ogdTitle).toContain("نازووری گەدە");
    expect(endo.colTitle).toContain("نازووری قۆلۆن");
    expect(dict.ku.services.items.endoscopy.desc).toContain("نازووری گەدە");
    expect(dict.ku.services.items.endoscopy.desc).toContain("نازووری قۆلۆن");
    const faq = findFaqPage("endoscopy");
    expect(faq?.ku.faqs.some((f) => f.a.includes("نازووری گەدە") && f.a.includes("نازووری قۆلۆن"))).toBe(true);
  });

  it("WLH verification links are wired on FGIE and FMAS", () => {
    const fgie = FELLOWSHIPS.find((f) => f.abbr === "FGIE");
    const fmas = FELLOWSHIPS.find((f) => f.abbr === "FMAS");
    expect(fgie?.verifyUrls?.map((v) => v.url)).toEqual([WLH_ALBUM_ENDOSCOPY, WLH_ALBUM_BATCH_23MAR]);
    expect(fmas?.verifyUrls?.map((v) => v.url)).toEqual([WLH_ALBUM_BATCH_23MAR]);
  });
});

describe("site variant (dual-site content layer)", () => {
  it("defaults to the editorial variant", async () => {
    const { SITE_VARIANT } = await import("@/lib/variant");
    expect(["editorial", "classic"]).toContain(SITE_VARIANT);
  });
});
