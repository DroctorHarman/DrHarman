import { describe, expect, it } from "vitest";
import { detectBrowserLang, isLang, isRtl } from "./i18n";

describe("detectBrowserLang", () => {
  it("maps ku/ckb to ku, ar to ar, en to en", () => {
    expect(detectBrowserLang("ku-IQ,ar;q=0.9")).toBe("ku");
    expect(detectBrowserLang("ckb")).toBe("ku");
    expect(detectBrowserLang("ar-IQ")).toBe("ar");
    expect(detectBrowserLang("en-US")).toBe("en");
  });

  it("respects q-values", () => {
    expect(detectBrowserLang("en;q=0.5,ar;q=0.9")).toBe("ar");
    expect(detectBrowserLang("ar;q=0,ku;q=0.8")).toBe("ku");
  });

  it("falls back to en", () => {
    expect(detectBrowserLang(null)).toBe("en");
    expect(detectBrowserLang("fr-FR")).toBe("en");
    expect(detectBrowserLang("")).toBe("en");
  });
});

describe("isLang / isRtl", () => {
  it("validates language codes", () => {
    expect(isLang("en")).toBe(true);
    expect(isLang("ku")).toBe(true);
    expect(isLang("ar")).toBe(true);
    expect(isLang("fr")).toBe(false);
    expect(isLang(undefined)).toBe(false);
  });

  it("marks ar/ku as RTL", () => {
    expect(isRtl("en")).toBe(false);
    expect(isRtl("ar")).toBe(true);
    expect(isRtl("ku")).toBe(true);
  });
});
