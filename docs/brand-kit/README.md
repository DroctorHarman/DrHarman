# Dr. Harman × CMC — Visual Brand Kit (Instagram + A6 Reception QR)

Calm Authority design system applied to ready-to-post **PNGs** and **Figma-importable SVGs** (`#0F4C48` pine · `#0E2A28` deep pine · `#F8F7F4` canvas · real clinic portrait).

> **Clinical sign-off required:** All symptom lists, red flags and care statements are conservative educational drafts for **Dr. Harman Saber Nanekeli's medical review** before paid boosting or clinic-wide distribution. See [`../brand-qa/README.md`](../brand-qa/README.md).

![Contact sheet of all 51 designs](preview/contact-sheet.jpg)

## 1. Deliverables

| Folder | Files | Exact size | Use |
|---|---|---|---|
| `instagram/carousel-1-gallbladder-red-flags/` | `slide-01-cover` … `slide-05-cta-save` (`.png` + `.svg`) | **1080 × 1350** (4:5) | Saveable symptom/red-flag carousel; pairs with Reel 01–03 & Carousel 1 in `docs/instagram-growth/02-30-day-content-calendar-scripts.md`. |
| `instagram/carousel-2-appointment-checklist/` | `slide-01-cover` … `slide-05-book-whatsapp` (`.png` + `.svg`) | **1080 × 1350** (4:5) | "4 things to bring to CMC" checklist; drives bio-link taps & pre-visit WhatsApp reports. |
| `instagram/carousel-3-urgent-signs/` | `slide-01-cover` … `slide-08-cta-save` (`.png` + `.svg`) | **1080 × 1350** (4:5) | Month-2 saveable: 6 urgent signs → **ER now** (emergency-routing only, never "book a visit"). Calendar: `../instagram-growth/06-month-2-content-calendar-scripts.md`. |
| `instagram/carousel-4-post-op-care/` | `slide-01-cover` … `slide-05-cta-save` (`.png` + `.svg`) | **1080 × 1350** (4:5) | Month-2 saveable: after-surgery care checklist (meds · wound/scar · activity · when to call). |
| `instagram/reel-kit/` | `reel-cover-gallbladder-9x16`, `reel-end-card-cta-9x16` (`.png` + `.svg`) | **1080 × 1920** (9:16) | Cover frame + 2–3 s end card for Reels. End card holds hours, closed days, phone & bio-link CTA. |
| `instagram/reel-covers-batch-2/` | `reel-07-cover-recovery` … `reel-12-cover-qa` (`-9x16` `.png` + `.svg`) | **1080 × 1920** (9:16) | Hook covers for calendar Reels 7–12 (weeks 3–4); `reel-11-cover-ercp` carries the «هاوکاری لەگەڵ @cmch.private.hospital» collab credit. Captions + schedule: [`../instagram-growth/05-batch-2-posting-pack.md`](../instagram-growth/05-batch-2-posting-pack.md). |
| `instagram/reel-covers-month-2/` | `reel-13-cover-mesh` … `reel-24-cover-qa2` (`-9x16` `.png` + `.svg`) | **1080 × 1920** (9:16) | Hook covers for calendar Reels 13–24 (weeks 5–8). Scripts: [`../instagram-growth/06-month-2-content-calendar-scripts.md`](../instagram-growth/06-month-2-content-calendar-scripts.md). |
| `instagram/highlights/` | `highlight-1-booking` (`نۆرە \| حجز`), `highlight-2-gallbladder-hernia` (`زەرداو و فتق`), `highlight-3-bariatric` (`قەڵەوی \| السمنة`), `highlight-4-credentials` (`بروانامەکان`) | **1080 × 1080** (1:1) | Highlight covers; all icon + type sit inside the central circle-safe zone (`r ≤ 300 px` inside a `r = 430 px` ring). |
| `print/` | `cmc-reception-qr-a6-print.pdf`, `cmc-reception-qr-a6-300dpi.png`, `cmc-reception-qr-a6.svg` | **105 × 148 mm** · **1240 × 1748 px @ 300 DPI** | CMC reception counter card (KU / AR / EN) with real portrait, ORCID-verified credentials, hours & tracked QR. |
| `preview/contact-sheet.jpg` | 51-up overview | auto grid | Fast review in chat / Figma / WhatsApp. |

## 2. Figma import (no font breakage)

1. In Figma: **File → Place image…** (or drag `.svg` straight onto the canvas). Each SVG imports at its exact pixel frame size.
2. **All Arabic/Sorani and Latin copy is vector outlines** (`<path>`, zero `<text>` nodes), shaped with **HarfBuzz** using **Noto Sans Arabic**, **Noto Naskh Arabic** and **Inter** (SIL Open Font License). Figma cannot substitute a font or break `ڕ، ڵ، ێ، ۆ، ە` joining on import.
3. Mixed RTL/LTR lines (`@doctorharman`, `Scan to book or WhatsApp`, phone/hours) use Unicode bidi run itemization + `LRI…PDI` isolation where needed. Do **not** apply letter-spacing to Sorani/Arabic if you retype anything.
4. **To edit wording in Figma:** either
   - update the string in [`scripts/design/generate_brand_assets.py`](../../scripts/design/generate_brand_assets.py) and re-run (preferred — re-checks margins, glyph coverage and contrast automatically), or
   - retype over the outline using **Noto Sans Arabic Bold/Medium** or **Noto Naskh Arabic Medium** (available free in Figma Google Fonts), keeping logical RTL order and wrapping phone/handles in LTR isolation. Exact source strings per slide are logged in [`../brand-qa/graphic-copy-manifest.json`](../brand-qa/graphic-copy-manifest.json).
5. **Layer naming:** SVG filenames map 1:1 to slide order (`slide-01` … `slide-05`). When building a Figma library page, create one top-level frame per filename (`C1 / 01 Cover`, `C1 / 02 Flag 1`, …) so pinned review comments attach cleanly.

## 3. Publishing & safe zones

- **Carousels:** 88 px outer margin; progress dots + CMC footer sit above `y = 1266`. Post PNGs in numeric order. Put the booking link + `زەرداو` / `نۆرە` comment prompt in the caption (see `docs/instagram-growth/02` & `03`).
- **Reel cover (1080 × 1920):** title block sits in `y = 980–1380`, clear of the top status/UI band and bottom caption/Reels rail. In IG's **Edit cover → Profile grid crop (3:4)**, keep the title inside the central ~1080 × 1440 window (portrait + `بەردی زەرداو` remain visible).
- **Reel end card:** hold **2.5–3 s**; primary CTA sits at `y = 1180–1310`, above the bottom UI zone.
- **Highlights:** circular ring `r = 430 px`; all text within `r ≤ 300 px` so IG's circle crop never clips labels.
- **Medical accuracy rule:** red-flag slides and condition guides route severe/persistent pain, fever, jaundice or inability to keep fluids down to **emergency care immediately**, never to "wait for clinic hours / DM".

## 4. A6 reception QR card — print & attribution

- **Trim size:** exact **A6 (105.0 × 148.0 mm)** — verified from PDF MediaBox (`297.60 × 419.52 pt`).
- **Raster:** `1240 × 1748 px` at **300 DPI**; internal safe margin **90 px (~7.6 mm)** on all sides; QR quiet zone **48 px** inside a white rounded card; QR module matrix generated with boosted error correction (`segno`) and **round-trip decoded from the rendered PNG at 100% and 50% scale**.
- **QR target (exact):**
  ```
  https://dr-harman.vercel.app/ku?utm_source=clinic_qr&utm_medium=print
  ```
  `/ku` is direct SSR Sorani RTL (no root redirect needed) and `initAttribution` stores `{source: "clinic_qr", medium: "print"}` for the session, attaching it to `call_tap`, `whatsapp_tap`, `form_start`, `booking_submit` and `booking_success`.
- **Print instructions:** print **Actual size / 100%** (disable "Fit to page"), 250–300 gsm matte stock; matte lamination reduces phone-camera glare at reception. **Bleed:** file is exact trim size without bleed; safe for office/digital A6 printing with small white border or trim. If a commercial press requires **3 mm bleed**, extend the background only (never scale the QR below ~25 mm; printed QR here is ~47 mm wide including card).
- **ROI readout (Vercel Web Analytics → Events):** filter `campaign_landing` by `source = clinic_qr`, then compare `whatsapp_tap` / `call_tap` / `booking_success` with the same `source`. Zero patient PII or selected condition is sent to analytics.

## 5. Verified brand facts used everywhere

- **Name:** `د. هەرمان صابر نانەکەلی` / `Dr. Harman Saber Nanekeli` (never CMC poster typo `ھەرمان سابڕ نانەکەلی`).
- **Verified title:** `پسپۆڕی باڵا` · `Senior Specialist` · `أخصائي أقدم` + ORCID credentials (`MBChB · FICMS-GS · FICS · FLBS` shown on bariatric/print; full list `MBChB · FICMS-GS · FICS · FMAS · DMAS · FGIE · FLBS`). Unverified `MRCS` / `ڕاوێژکاری` are intentionally excluded pending doctor confirmation.
- **Clinic:** CMC Private Hospital, Koya St (`شەقامی کۆیە` / `ڕێگای کۆیە` / `شارع كويه`), Erbil · `www.cmcph.net`.
- **Phone / WhatsApp:** `+964 750 357 7951` (`wa.me/9647503577951`). IG second number `07707501414` excluded pending confirmation.
- **Hours:** Saturday–Wednesday **16:00–19:30** (`Asia/Baghdad`); **Thursday & Friday closed**.

## 6. Regenerating & re-running QA

Fonts are not vendored into Git; fetch the three OFL variable TTFs from `github.com/google/fonts` (`ofl/notosansarabic`, `ofl/notonaskharabic`, `ofl/inter`) into `/tmp/design-tools/fonts/`:

```bash
python3 -m venv /tmp/design-venv
/tmp/design-venv/bin/pip install uharfbuzz fonttools pillow segno opencv-python-headless pypdf

FONT_DIR=/tmp/design-tools/fonts /tmp/design-venv/bin/python scripts/design/generate_brand_assets.py
FONT_DIR=/tmp/design-tools/fonts /tmp/design-venv/bin/python scripts/design/qa_brand.py
```

The generator fails loudly on missing glyphs, margin overflow, >max wrapped lines, or any text pair below WCAG AA. `sharp` rasterization is pinned to **density 72 + explicit target width/height** so IG PNGs export at exact `1080×…` (not `1440×…`).
