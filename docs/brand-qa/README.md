# Brand, Medical-Facts, Contrast & Sorani-Shaping QA Report

**Scope:** `@doctorharman` visual kit (`docs/brand-kit/`), A6 CMC reception QR card, and trilingual Phase-2 condition pages (`/{lang}/gallbladder`, `/{lang}/bariatric`) on branch `arena/fddad514-drharman`.
**Figma status:** Figma connector is enabled. No CMC `figma.com/design/<file-key>` URL has been shared yet, so no existing Figma file was read or commented on (file keys are never guessed). All new SVGs import directly into Figma with outlined text; §6 provides ready-to-pin frame comments once a file URL is supplied.

## Executive summary

- **Automated gates:** `tsc --noEmit` ✅ · `eslint .` ✅ · `next build` (16 static pages) ✅ · **152/152 brand/medical/glyph/print/privacy checks PASS** ([`qa-results.json`](qa-results.json)) · **110/110 read-only HTTP/SEO/JSON-LD checks PASS** ([`http-smoke-results.json`](http-smoke-results.json)).
- **Accessibility:** all **171** generated-graphic text/background pairs measure **≥ 6.05:1** (WCAG AA normal text requires ≥ 4.5:1); all text pairs used on the new condition pages pass ≥ 4.5:1 ([`contrast-matrix.csv`](contrast-matrix.csv)); interactive targets are **44–52 px**.
- **Human sign-offs still open (6):** Dr. Harman's clinical copy sign-off; confirmation of `MRCS` / `ڕاوێژکاری` before using them in the IG bio; confirmation of second IG number `07707501414`; CMC's typo on collab post `DEASB9OIkky`; Facebook / directory old-address & closed-Thursday cleanup; Figma designer token guardrail (`white` on `emerald-600`).

## 1. Canonical NAP, spelling & credentials

| Field | Canonical value | Automated enforcement |
|---|---|---|
| Name (KU / AR) | `د. هەرمان صابر نانەکەلی` | Blocks `سابڕ`, `هەرمان سابر`, Arabic-kaf `نانەكەلی` across `src/` + all rendered graphic strings. |
| Name (EN) | `Dr. Harman Saber Nanekeli` | Single source in `src/lib/clinic.ts`. |
| Author name (ORCID only) | `Harman Saber Maaroof` | Retained only for ORCID / publication `sameAs` & `alternateName` — never used as clinic NAP. |
| Verified title | `پسپۆڕی باڵا` · `Senior Specialist` · `أخصائي أقدم` | Blocks unverified `ڕاوێژکاری`, `استشاري`, `Consultant` in `src/` + print/Reel graphics. |
| Verified post-nominals | `MBChB · FICMS-GS · FICS · FMAS · DMAS · FGIE · FLBS` | Mirrors `src/lib/qualifications.ts` (ORCID `0009-0005-2460-2297`). `MRCS` blocked in `src/` + graphics pending certificate confirmation. Bariatric/print surfaces `FLBS`; laparoscopic surfaces `FMAS · DMAS`. |
| Phone / WhatsApp | `+964 750 357 7951` · `tel:+9647503577951` · `wa.me/9647503577951` | Normalized scan of all graphic numbers → only `7503577951`. Rendered with `<bdi dir="ltr" class="ltr-isolate">` in RTL pages. |
| Address | CMC Private Hospital, Koya St (`شەقامی کۆیە` / `ڕێگای کۆیە` / `شارع كويه`), Erbil | Blocks legacy `Safeen`, `Zanist`, `Doctors' St` markers. |
| Hours | **Sat–Wed 16:00–19:30** (`Asia/Baghdad`); **Thu & Fri closed** | `clinic.ts` weekday map asserted; graphics state closed days explicitly in KU & EN; condition pages render all 7 days from `clinic.hours`. |
| QR UTM | `https://dr-harman.vercel.app/ku?utm_source=clinic_qr&utm_medium=print` | Decoded from final 300-DPI PNG at 100% & 50% scale with OpenCV. |

## 2. WCAG 2.1 AA contrast (measured sRGB relative luminance)

Full 100+ pair matrix: [`contrast-matrix.csv`](contrast-matrix.csv). Key pairs in active use:

| Foreground | Background | Ratio | AA normal (≥4.5) | Where used |
|---|---|---|---:|---|
| `on-dark` `#F5F8F7` | `pine-950` `#0E2A28` | **14.24:1** | PASS (AAA) | Heroes, footer, dark CTA cards |
| `on-dark` `#F5F8F7` | `pine-800` `#0F4C48` | **9.15:1** | PASS (AAA) | Carousel cover, QR header, end card |
| `on-dark-2` `#BCCDC9` | `pine-950` `#0E2A28` | **9.21:1** | PASS (AAA) | Home hero/footer secondary text |
| `on-dark-2` `#BCCDC9` | `pine-800` `#0F4C48` | **5.92:1** | PASS | Home gradient lightest stop |
| `pine-100` `#D7EAE5` | `pine-800` `#0F4C48` | **7.82:1** | PASS (AAA) | Condition hero / rail secondary text |
| `gold-light` `#F3E6C8` | `pine-950` `#0E2A28` | **12.29:1** | PASS (AAA) | Hours / accent headline on dark |
| `gold-light` `#F3E6C8` | `pine-800` `#0F4C48` | **7.90:1** | PASS (AAA) | QR hours strip |
| `ink` `#14201F` | `canvas` `#F8F7F4` / `#FFFFFF` | **15.60:1 / 16.72:1** | PASS (AAA) | Body headings |
| `ink-2` `#445250` | `canvas` `#F8F7F4` / `pine-50` `#EFF6F4` | **7.63:1 / 7.46:1** | PASS (AAA) | Body copy, Naskh slide copy |
| `pine-700` `#175C55` | `#FFFFFF` / `pine-50` `#EFF6F4` | **7.78:1 / 7.10:1** | PASS (AAA) | Links, eyebrows, service CTAs |
| `seal` `#8A5A16` | `seal-bg` `#FBF5E9` | **5.44:1** | PASS | ORCID seal card |
| `alert-text` `#B42318` | `alert-bg` `#FEF3F2` / `#FFFFFF` | **6.05:1 / 6.57:1** | PASS | Red-flag headings & carousel warnings |
| `alert-deep` `#7A271A` | `alert-bg` `#FEF3F2` / `#FFFFFF` | **9.06:1 / 9.85:1** | PASS (AAA) | Condition red-flag list items |
| `#FFFFFF` | `alert-deep` `#7A271A` | **9.85:1** | PASS (AAA) | Red-flag action bar |
| `#FFFFFF` | `pine-800` `#0F4C48` | **9.15:1** | PASS (AAA) | Primary buttons / active locale pill |
| `emerald-800` `#065F46` / `emerald-700` `#047857` | `#FFFFFF` | **7.68:1 / 5.48:1** | PASS | WhatsApp buttons |

**Figma token guardrail:** `#FFFFFF` on `emerald-600` (`#059669`) = **3.77:1** — passes AA **large** text (≥3:1) only; never use for normal-size button/body text (use `emerald-700`/`emerald-800` text on white, or `emerald-500/15` tint + `on-dark` text on dark pine as implemented). `#FFFFFF` on `pine-500` (`#22736B`) = **5.63:1** (passes AA normal).

## 3. Sorani / Arabic typography & bidirectional QA

- **Fonts:** Noto Sans Arabic (500/700), Noto Naskh Arabic (500), Inter (500/700) — OFL variable fonts instanced with `fontTools` and shaped with **HarfBuzz** (`kern`, `liga`, `calt`, monotone character clusters).
- **Extended Sorani cmap:** `ڕ ڵ ێ ۆ ە ھ ڤ گ چ پ ژ` verified present in both Arabic fonts; **0 `.notdef` glyphs** and **0 missing cmap characters** across all Arabic-script canvas strings.
- **Right-joining letters:** `هەرمان`, `ڕێنمایی`, `پرسیار`, `ژان` checked at the shaped-glyph level — the letter following `ڕ` / `ژ` never takes a medial form. Words exercising `چ، پ، گ، ڤ، ۆ، ێ، ە` (`چارەسەری`, `بروانامەکان`, `زەرداو`, `قەڵەوی`, `ئەڵتڕاساوند`, `ڤیتامین`) shape cleanly and were visually inspected in rendered PNGs.
- **Bidi isolation:** mixed lines itemize strong `R/AL/AN` vs `L/EN` runs with UBA N1/N2 neutral resolution plus `LRI…PDI` support, fixing two real bugs caught in visual QA: `@doctorharman` reversing to `doctorharman@`, and embedded English (`Scan to book or WhatsApp`) reversing inside an RTL buffer.
- **Figma safety:** all 19 SVGs parse as XML and contain **0 `<text>` nodes**; PNG dimensions match SVG viewBoxes exactly (QA caught and fixed a `sharp density:96` upscale from `1080×1350` → `1440×1800`; renderer now enforces exact pixel size).
- **Website RTL:** `[dir="rtl"]` keeps `letter-spacing: 0`; `.tap-target` ≥ 44 px; primary CTAs ≥ 48–52 px; phone/times/ORCID wrapped in `<bdi dir="ltr" class="ltr-isolate">`.

## 4. Phase-2 condition pages — SEO, clinical & conversion QA

| Route set | Locales | Verified behavior |
|---|---|---|
| `/{lang}/gallbladder` | `/en`, `/ku`, `/ar` | Direct 200 SSR with `<html lang dir>` (proxy matcher widened to `/{lang}/:path*`); localized title (62–67 ch) & meta description (**159–166 ch**); self-canonical; `en`/`ku`/`ar` hreflang + **`x-default` → `/en/gallbladder`** (not `/`). |
| `/{lang}/bariatric` | `/en`, `/ku`, `/ar` | Same SSR/canonical/hreflang guarantees; `x-default` → `/en/bariatric`; surfaces verified `FLBS` bariatric fellowship. |
| JSON-LD | Per page | One `@graph`: `Hospital`, `MedicalClinic`, `Physician` (stable `#hospital` / `#clinic` / `#physician` `@id`s + ORCID), `MedicalCondition`, `MedicalProcedure`, `FAQPage` (**5 Q&A per locale**), `BreadcrumbList`, `MedicalWebPage`; `<` escaped via `safeJsonLd`. |
| Sitemap | `/sitemap.xml` | **9 URLs** (3 locale homes + 6 condition URLs), each with 4 `xhtml:link` alternates; GSC HTML verification file & `robots.txt` verified intact. |
| Internal links | Home + guides | `ServicesSection` Gallbladder & Weight-Loss cards link to guides (cards converted from nested-anchor risk `<a>` to `<article>` + separate booking `<a>` + guide `<Link>`; **0 nested `<a>`** on all pages); footer links both guides in every locale; guides cross-link each other and back to `#services` / `#qualifications`. |
| Booking deep-link | `/{lang}?service=gallbladder#book` & `?service=bariatric#book` | Post-hydration `requestAnimationFrame` validates with `isBookingServiceKey` and preselects the controlled `<select id="bk-service">` without SSR hydration mismatch or React sync-effect lint violation. |
| Attribution | `initAttribution(lang)` on home & guides | Session UTM persistence carries into Call / WhatsApp / directions / booking events (`location: "condition_page"` or `"sticky_bar"`). `condition_select` sends `{locale}` only; `EventMap` contains **no** name, phone, notes, message or service key. |
| Clinical guardrails | All 6 pages + carousels | Red-flag box sits immediately below hero; directs emergencies to hospital ER (never clinic hours / DM). Asymptomatic gallstones ≠ automatic surgery; ERCP distinguished from cholecystectomy; blood thinners not stopped unilaterally. Bariatric BMI ≥40 / ≥35 with comorbidity + selected 30–34.9 metabolic cases framed as assessment criteria; no fixed kg/% loss promise; diabetes/OSA improvement not guaranteed; sleeve non-reversibility, leak/VTE/reflux/micronutrient risks & lifelong vitamins stated. |
| Negative routes | `/en/hernia`, `/fr/gallbladder`, `GET /api/appointments` | `404`, `404`, `401` — smoke test performs **zero** writes to any database. |

## 5. Open action items (6)

| # | Owner | Item | Action / why it matters |
|---|---|---|---|
| 1 | **Dr. Harman** | Clinical sign-off on Carousel 1 & 2, Reel scripts, `/gallbladder` & `/bariatric` copy | Confirm thresholds, ERCP/duct wording, bariatric pre-op workup & emergency phrasing match his CMC practice before paid boosting / bulk printing. |
| 2 | **Dr. Harman** | `MRCS` & `ڕاوێژکاری / Consultant` in IG bio draft (`docs/instagram-growth/01`) | CMC's collab poster uses `استشاري`, whereas ORCID/site verify **Senior Specialist / پسپۆڕی باڵا / أخصائي أقدم**, and `MRCS` is absent from ORCID. Confirm certificate + one consistent public title, or paste the **141-char ORCID-verified fallback bio** now added to `docs/instagram-growth/01` §1. |
| 3 | **Reception / Dr. Harman** | Second IG number `07707501414` | Not on website or GBP; kept off print & condition pages until ownership/role is confirmed (otherwise patients split across two numbers and attribution blurs). |
| 4 | **CMC social/design** | Collab static `instagram.com/p/DEASB9OIkky` misspells `ھەرمان سابڕ نانەکەلی` + phone only | Fix master template to `د. هەرمان صابر نانەکەلی`, add Koya St + Sat–Wed hours + tracked `cmc_collab` link (`docs/instagram-growth/README.md`). |
| 5 | **Page admin** | Facebook `DrHarmanClinic` & `findhealthclinics.org` mirror show old Doctors' St address + Thursday closed | Update FB NAP/hours first (copy table in `docs/instagram-growth/01`), then request third-party directory refresh. |
| 6 | **Designer (Figma)** | Token misuse risk: `white` on `emerald-600` (3.77:1) | Lock button styles to verified pairs above; see §6 comment template. |

## 6. Ready-to-pin Figma comments (when a `figma.com/design/<key>` link is shared)

Pin to **top-level frames** (`node_id` in `1:2` form via Figma `post_comment`):

1. **Carousel 1 — Cover & Flag slides:** `"Brand QA ✅ Name: د. هەرمان صابر نانەکەلی (not سابڕ). Min contrast 6.05:1 on alert boxes / ≥9:1 on dark. Keep 88px margins. Medical sign-off needed from Dr. Harman on the 4 red flags + 'ER immediately, do not wait for clinic hours' action line before boosting."`
2. **Carousel 2 — Checklist & CTA:** `"NAP QA ✅ CMC Koya St · Sat–Wed 16:00–19:30 · Thu & Fri closed · +964 750 357 7951. Keep @doctorharman LTR-isolated inside RTL line (avoid doctorharman@). Sorani text is HarfBuzz-outlined; if retyping use Noto Sans Arabic with 0 letter-spacing."`
3. **Reel cover & end card:** `"Safe-zone QA ✅ Main hook y=980–1380 (inside 3:4 grid preview); end-card CTA y=1180–1310 above bottom Reels UI. Verified credentials only: پسپۆڕی باڵا + MBChB · FICMS-GS · FICS · FLBS (MRCS excluded pending confirmation). Hold end card 2.5–3s."`
4. **Highlights (4 covers):** `"Crop QA ✅ Icon + bilingual label sit within r≤300px of 1080×1080 canvas (ring r=430px). Labels: نۆرە | حجز · زەرداو و فتق · قەڵەوی | السمنة · بروانامەکان."`
5. **A6 reception QR:** `"Print QA ✅ Trim 105×148mm (PDF MediaBox verified), 1240×1748 @300DPI, ≥7.6mm safe margin, white quiet zone; QR decodes at 100% & 50% to /ku?utm_source=clinic_qr&utm_medium=print. Print 100% Actual size on matte stock; extend background only if 3mm bleed is required."`
6. **Design tokens / Variables:** `"WCAG AA guardrail: white on emerald-600 #059669 = 3.77:1 (large text only). Use emerald-700 #047857 (5.48:1) / emerald-800 #065F46 (7.68:1) text on white, or on-dark #F5F8F7 on pine-800 #0F4C48 (9.78:1). Full matrix in docs/brand-qa/contrast-matrix.csv."`
7. **Condition pages (`/gallbladder`, `/bariatric`):** `"SEO/clinical QA ✅ EN/KU/AR canonical + x-default→/en/<slug>, MedicalCondition+MedicalProcedure+Physician+FAQPage (5 Q&A) JSON-LD, red-flag panel directly below hero, booking deep-link /{lang}?service=<slug>#book preselects service without sending condition keys to analytics. Pending Dr. Harman clinical sign-off."`

## 7. Reproduce

```bash
# App gates
cd drharmanclinic-premium-landing-page
npm run typecheck && npm run lint
DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy" npm run build

# With `next start` running locally (read-only; no POST requests):
cd ..
BASE_URL=http://localhost:3000 QA_OUT=docs/brand-qa/http-smoke-results.json \
  python3 scripts/qa/http_smoke.py

# Brand / medical / contrast / Sorani / print / privacy gates
FONT_DIR=/tmp/design-tools/fonts /tmp/design-venv/bin/python scripts/design/qa_brand.py
```

Artifacts: [`qa-results.json`](qa-results.json) · [`contrast-matrix.csv`](contrast-matrix.csv) · [`graphic-contrast-checks.json`](graphic-contrast-checks.json) · [`graphic-copy-manifest.json`](graphic-copy-manifest.json) · [`http-smoke-results.json`](http-smoke-results.json).
