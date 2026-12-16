/**
 * Regression guard for Dr. Harman's correction waves.
 *
 * 2026-12-16: 16 pairs — "I put the wrong one, and then followed by the correct
 * ones" (wrong live text → Standard Kurdish (Sorani) Correction). If any retired
 * form re-enters src/, this suite fails. Rulings recorded in
 * docs/atlas-md/TRANSLATION-GLOSSARY.md ("CORRECTION WAVE 2026-12-16").
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const SRC = path.join(process.cwd(), "src");

function collect(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(p, out);
    else if (/\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)) out.push(p);
  }
  return out;
}

const files = collect(SRC);
const corpus = files.map((f) => ({ f: path.relative(SRC, f), s: fs.readFileSync(f, "utf8") }));

const FORBIDDEN: Array<[string, RegExp]> = [
  ["typo hall «هۆڵی جۆر» (pair 2)", /هۆڵی جۆر/],
  ["«تەمبەڵی» thyroid symptom (pair 7)", /تەمبەڵی/],
  ["«خاوێنکردنەوەی بن کەوش» (pair 9)", /خاوێنکردنەوەی بن کەوش/],
  ["«برینی سەرجێ» (pair 10)", /برینی سەرجێ/],
  ["bare «داهاتووی نۆرینگە» (pair 12)", /(?<!کاتی )داهاتووی نۆرینگە/],
  ["«نقابەی پزیشکان» (pair 14)", /نقابەی پزیشکان/],
  ["spaced «بەڕێوە دە» verb prefix (pair 15)", /بەڕێوە دە/],
  ["undashed «(digit)ەوە» (pair 16)", /\dەوە/],
  ["wrong negative «نانووسە» (his note 2026-12-16)", /نانووسە/],
  ["foreign-D «کارڈ» (pair 4)", /کارڈ/],
  ["spaced «تەنگە نەفەسی» (pair 3)", /تەنگە نەفەسی/],
  ["«پیچاندنی ئەندامە» (pair 1)", /پیچاندنی ئەندامە/],
  ["«درزی قوون» (pair 6)", /درزی قوون/],
  ["«چارەسەری قەڵەوی» heading (pair 8)", /چارەسەری قەڵەوی/],
  [
    "retired sleeve name «بچووککردنەوەی گەدە» (pair 8; mini-OAGB «گەدەی بچووک» allowed)",
    /بچووککردنەوەی گەدە(?!ی بچووک)/,
  ],
  ["retired «پسپۆڕ» spelling (round-13)", /پسپۆڕ/],
];

const REQUIRED: Array<[string, RegExp]> = [
  ["joined «تەنگەنەفەسی» (pair 3)", /تەنگەنەفەسی/],
  ["«کاتی داهاتووی نۆرینگە» (pair 12)", /کاتی داهاتووی نۆرینگە/],
  ["«سەندیکای پزیشکانی» (pair 14)", /سەندیکای پزیشکانی/],
  ["joined «بەڕێوەدە» (pair 15)", /بەڕێوەدە/],
  ["dashed «2020ـەوە» (pair 16)", /2020ـەوە/],
  ["imperative «مەنوسە» (his note 2026-12-16)", /مەنوسە/],
  ["sleeve name «بڕینی گەدە (سلیڤ)» (pair 8)", /بڕینی گەدە \(سلیڤ\)/],
  ["bypass «گۆڕینی رێڕەوی گەدە (بایپاس)» (pair 8)", /گۆڕینی رێڕەوی گەدە \(بایپاس\)/],
  ["«پاککردنەوەی لیمفەگرێکانی بن باڵ» (pair 9)", /پاککردنەوەی لیمفەگرێکانی بن باڵ/],
  ["«برینی جێگا (پاڵکەوتن)» (pair 10)", /برینی جێگا \(پاڵکەوتن\)/],
  ["«سستبوون» (pair 7)", /سستبوون/],
  ["thyroid card title «رژێنی دەرەقی (غودە)» (pair 7)", /رژێنی دەرەقی \(غودە\)/],
  ["«هۆڵی نەشتەرگەری» (pair 2)", /هۆڵی نەشتەرگەری/],
  ["«چاندنی ئەندامە پتەوەکانی ناو سک» (pair 1)", /چاندنی ئەندامە پتەوەکانی ناو سک/],
];

describe("Kurdish correction wave 2026-12-16 (Dr. Harman's 16 pairs)", () => {
  it("scans the whole src tree", () => {
    expect(files.length).toBeGreaterThan(20);
  });

  for (const [label, re] of FORBIDDEN) {
    it(`rejects ${label}`, () => {
      const bad = corpus.filter(({ s }) => re.test(s)).map(({ f }) => f);
      expect(bad, `retired form found in: ${bad.join(", ")}`).toEqual([]);
    });
  }

  for (const [label, re] of REQUIRED) {
    it(`keeps ${label}`, () => {
      const hit = corpus.some(({ s }) => re.test(s));
      expect(hit, `ruled form missing from src`).toBe(true);
    });
  }
});
