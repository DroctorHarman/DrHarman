# Instagram → Clinic Booking Execution Pack (`@doctorharman`)

Goal: turn **333,276 existing followers** into tracked **Call / WhatsApp / Booking** conversions on `https://dr-harman.vercel.app`.

> **Medical & language review:** All Sorani/Arabic scripts and DM replies in this folder are educational drafts (`NEEDS DOCTOR REVIEW`). Dr. Harman reviews/adjusts wording before filming or activating automation. No diagnosis, pricing promises, or guaranteed outcomes are ever sent by automation.

---

## 1. What is already built into the website (shipped in code)

| Feature | How it works | Where to see it |
|---|---|---|
| **UTM attribution (`src/lib/analytics.ts`)** | Captures `utm_source`, `utm_medium`, `utm_campaign` on landing (`fbclid` → `meta_ads`, `gclid` → `google_ads` fallback). Persists for the browser session across `/ku` ↔ `/ar` switches. Sanitized to lowercase `[a-z0-9._-]` (max 48 chars). | Automatically attached to **every** `whatsapp_tap`, `call_tap`, `form_start`, `booking_submit`, `booking_success`, `message_*` event |
| **`campaign_landing` event** | Fires **once per session per campaign** when a visitor arrives from a tagged Instagram/DM/ad link. | Vercel → `dr-harman` → **Analytics → Events → `campaign_landing`** |
| **No PII / no health data** | Patient names, phones, notes, selected service/condition, and raw `fbclid`/`gclid` values are **never** sent to analytics. | `src/lib/analytics.ts` |
| **GA4 / GTM / Meta CAPI ready** | Every event + `source`/`medium`/`campaign` also pushes to `window.dataLayer`. | Browser `dataLayer` |

---

## 2. Master Execution Checklist (Who does what)

### A. Done by agent (in this PR)
- [x] UTM + session source attribution wired into all conversion events (`analytics.ts`, `SiteClient.tsx`).
- [x] Copy-paste Instagram Name / Bio / Links, pinned-post CTAs, Facebook NAP fix sheet, and CMC WhatsApp brief → **`01-profile-facebook-cmc-copy.md`**.
- [x] 30-day calendar: **12 word-for-word Reel teleprompter scripts + 2 saveable carousels**, shot lists, hooks, CTAs, clean hashtags → **`02-30-day-content-calendar-scripts.md`**.
- [x] ManyChat DM automation flows (`زەرداو`, `قەڵەوی`, `نۆرە`) + safety guardrails + Meta Pixel handoff → **`03-dm-automation-meta-pixel-setup.md`**.
- [x] 13-week KPI tracker with working spreadsheet formulas → **`04-weekly-kpi-tracker.csv`**.
- [x] **Batch-2 posting pack (weeks 3–4):** 6 hook covers for Reels 7–12 (`docs/brand-kit/instagram/reel-covers-batch-2/`) + copy-paste captions, story frames & collab checklist → **`05-batch-2-posting-pack.md`**.
- [x] **Month-2 content (weeks 5–8):** 12 Reel teleprompter scripts (Reels 13–24) + Carousels 3–4 slide copy → **`06-month-2-content-calendar-scripts.md`**; graphics (2 carousels + 12 hook covers) → `docs/brand-kit/instagram/carousel-3-urgent-signs/`, `carousel-4-post-op-care/`, `reel-covers-month-2/`.
- [x] **Month-2 posting pack (weeks 5–8):** copy-paste captions for Reels 13–24 + Carousels 3–4, schedule, story frames, Q&A-harvesting checklist & compliance reminders (all `NEEDS DOCTOR REVIEW`) → **`07-month-2-posting-pack.md`**.
- [x] **Phase-2 (condition-pages & brand-kit PR):** trilingual `/{lang}/gallbladder` & `/{lang}/bariatric` guides (SEO + JSON-LD + sitemap + `?service=` booking preselect) → `drharmanclinic-premium-landing-page/src/lib/conditions.ts`; **19 ready-to-post PNG + Figma-outline SVG designs** (2 carousels, Reel cover/end card, 4 Highlight covers) → **`docs/brand-kit/README.md`**; **A6 reception QR** (PDF + 300-DPI PNG + SVG) → `docs/brand-kit/print/`; **152-check brand/medical/contrast/Sorani/print/privacy QA + 110-check HTTP suite** → **`docs/brand-qa/README.md`**.

### B. You / your secretary (no writing needed — just copy, paste, tap)
- [ ] **Day 1 (10 min, Instagram app):** Paste Name + Bio + Bio link; unpin Eid greeting (`DH3AiRXsY89`); pin CTA comments on top Reels. → `01-profile-facebook-cmc-copy.md` §1–§2
- [ ] **Day 1 (5 min, Facebook app/Meta Business Suite):** Fix `DrHarmanClinic` address, Thu/Fri closed hours, and website link. → `01-profile-facebook-cmc-copy.md` §3
- [ ] **Day 1 (2 min, WhatsApp):** Forward the ready Sorani brief to CMC's social-media admin. → `01-profile-facebook-cmc-copy.md` §4
- [ ] **Day 2 (2 min, Instagram app):** Screenshot the 4 private Insights screens into Arena so we verify local-follower % and baseline CTR. → `01-profile-facebook-cmc-copy.md` §5
- [ ] **Week 1 & Week 3 (45 min each at CMC):** Film Batch 1 (Reels 1–6) and Batch 2 (Reels 7–12) using any teleprompter app. → `02-30-day-content-calendar-scripts.md`
- [ ] **Week 3 (20 min, ManyChat):** Connect `@doctorharman` to ManyChat and paste the 3 keyword flows. → `03-dm-automation-meta-pixel-setup.md` §1–§3
- [ ] **Month 2 (when ready to run retargeting ads):** Create Meta Pixel ID in Events Manager and send the ID here — agent mounts `next/script` pixel behind `NEXT_PUBLIC_META_PIXEL_ID`. → `03-dm-automation-meta-pixel-setup.md` §4
- [ ] **Every Sunday (5 min):** Enter the week's 6 numbers into `04-weekly-kpi-tracker.csv` (Google Sheets) and read the auto-calculated rates.

---

## 3. Official UTM Link Registry (use ONLY these exact links)

Keep slugs lowercase with underscores so Vercel Analytics groups them cleanly.

| Placement | Exact URL | Expected `source` / `medium` / `campaign` |
|---|---|---|
| **Instagram bio (primary)** | `https://dr-harman.vercel.app/ku?utm_source=instagram&utm_medium=bio&utm_campaign=clinic_launch` | `instagram` / `bio` / `clinic_launch` |
| **Instagram bio (optional 2nd link — Arabic)** | `https://dr-harman.vercel.app/ar?utm_source=instagram&utm_medium=bio_ar&utm_campaign=clinic_launch` | `instagram` / `bio_ar` / `clinic_launch` |
| **ManyChat / manual DM — gallbladder** | `https://dr-harman.vercel.app/ku/gallbladder?utm_source=instagram&utm_medium=dm&utm_campaign=gallbladder` *(guide lands + preselects booking after Phase-2 merge; `/ku?…` home variant also works)* | `instagram` / `dm` / `gallbladder` |
| **ManyChat / manual DM — bariatric** | `https://dr-harman.vercel.app/ku/bariatric?utm_source=instagram&utm_medium=dm&utm_campaign=bariatric` *(after Phase-2 merge; `/ku?…` home variant also works)* | `instagram` / `dm` / `bariatric` |
| **ManyChat / manual DM — general booking** | `https://dr-harman.vercel.app/ku?utm_source=instagram&utm_medium=dm&utm_campaign=booking` | `instagram` / `dm` / `booking` |
| **Facebook page website button** | `https://dr-harman.vercel.app/ku?utm_source=facebook&utm_medium=page&utm_campaign=clinic_launch` | `facebook` / `page` / `clinic_launch` |
| **CMC Collab caption / link sticker** | `https://dr-harman.vercel.app/ku?utm_source=instagram&utm_medium=cmc_collab&utm_campaign=doctor_reels` | `instagram` / `cmc_collab` / `doctor_reels` |
| **CMC reception A6 QR card** | `https://dr-harman.vercel.app/ku?utm_source=clinic_qr&utm_medium=print` | `clinic_qr` / `print` / *(none)* |

*Why `/ku` instead of `/`?* `/` redirects based on browser language; many Kurdish patients run their phone browser in Arabic or English. Linking straight to `/ku` (200 OK, no redirect) lands them in Sorani immediately, with the **کوردی | العربية | English** switcher at the top if they prefer Arabic.

---

## 4. How to read Instagram ROI in Vercel (every Sunday)

1. Open **Vercel → `dr-harman` → Analytics → Events**.
2. Select **`campaign_landing`** → filter/break down by **`source = instagram`** → split by **`medium`** (`bio` vs `dm` vs `cmc_collab`). This is **Instagram landing sessions**.
3. Select **`whatsapp_tap`**, **`call_tap`**, **`booking_submit`**, and **`booking_success`** → filter **`source = instagram`**.
   - For **walk-in reception scans**, run the same breakdown with **`source = clinic_qr`** (`medium = print`) — separates QR-driven WhatsApp/calls/bookings from Instagram.
4. Compute:
   - **CTA activation rate** = (`whatsapp_tap` + `call_tap` + `booking_submit` from IG) ÷ IG `campaign_landing`
   - **Booking completion rate** = IG `booking_success` ÷ IG `campaign_landing`
   - *(Note: `booking_success` with `has_reference=false` includes bot-honeypot drops — ignore `has_reference=false` when counting real patients.)*

---

## 5. KPI Spreadsheet Formulas (built into `04-weekly-kpi-tracker.csv`)

Import `04-weekly-kpi-tracker.csv` into **Google Sheets → File → Import → Upload**. Enter only columns **C–N**; columns **O–T** calculate automatically:

- **O — Bio CTR %** = `External link taps (F) / Profile visits (E)`
- **P — Save+Share Rate %** = `(Saves (K) + Shares (L)) / Accounts reached (J)`
- **Q — IG CTA Activation %** = `(IG WhatsApp taps (M) + IG Call taps (N)) / IG Landing sessions (G)`
- **R — IG Booking Conv %** = `IG Real bookings (I) / IG Landing sessions (G)`
- **S — Cost per Booking (IQD)** = `Ad spend IQD (D) / IG Real bookings (I)` (leave blank when spend = 0)
- **T — Weekly Status** = `PASS` when Bio CTR ≥ 8%, Save+Share ≥ 1.5%, and Reel 3s hold (H) ≥ 65%; otherwise `FIX`
