# Dr. Harman Saber Nanekeli Clinic — UX, Conversion & Trilingual Redesign Specification

**Audit baseline:** commit `2a0bcfe` on `main` (live at `https://dr-harman.vercel.app`), plus local runtime verification.
**Stack (verified from repo):** Next.js `16.2.6` (App Router, Turbopack), React `19.2.6`, Tailwind CSS `v4.1.17` (`@import "tailwindcss"` only — no custom theme), Drizzle ORM `0.45.2` + `pg` (PostgreSQL), deployed on Vercel Hobby (`dr-harman`, root `drharmanclinic-premium-landing-page`, Node `24.x`).
**Companion files:**
- `docs/ux-redesign/design-tokens.json` — machine-readable tokens (color, per-script type, spacing, sizing, motion).
- `docs/ux-redesign/trilingual-copy-deck.csv` — all 128 UI strings in EN | AR | KU-Sorani with review status and idiom/assumption flags.

> **Release gate (non-negotiable):** Nothing in this document has been merged to `main`. Every AR and KU string in the copy deck is marked **NEEDS REVIEW** until signed off by a native-speaking reviewer with medical literacy (ideally Dr. Harman and one clinic staff member), and device rendering checks on iOS Safari + Android Chrome are recorded. Per the brief, unreviewed translations do not ship.

---

## Filled-in Context & Explicit Assumptions

| Brief placeholder | Value / documented assumption |
|---|---|
| **Brand assets** | None in repo: no logo file, no brand fonts, **no `public/` directory at all**. Recommend a typographic monogram/wordmark (`HSN` seal + full name), Direction A palette, real portrait + CMC clinic photography. |
| **Constraints / must-keeps** | Official clinic/practice name: **Dr. Harman Saber Nanekeli** (`د. هەرمان صابر نانەکەلی` pending script-spelling sign-off). Academic publications indexed as **Harman Saber Maaroof** (both valid, confirmed by doctor). All ORCID credentials preserved verbatim (`MBChB, FICMS-GS, FICS, FMAS, DMAS, FGIE, FLBS`; Transplant fellowship `2025–present` = **in progress**). Clinic hours **Sat–Wed 16:00–19:30, Thu/Fri closed (Asia/Baghdad, GMT+3)**. Phone **+964 750 357 7951**. |
| **Assumption A1 — WhatsApp** | WhatsApp/Viber is the dominant patient communication channel in Erbil. **Unconfirmed** whether `+964 750 357 7951` is WhatsApp-enabled. Design includes a WhatsApp entry point behind a config flag (`NEXT_PUBLIC_WHATSAPP_ENABLED`) that stays off until the clinic confirms. |
| **Assumption A2 — Case-mix priority** | Service ordering (gallbladder → hernia → laser proctology → thyroid → breast → bariatric → laparoscopic → GI/oncology → diabetic foot/wounds → skin lumps) reflects typical private general-surgery demand in Erbil, not clinic data. Reorder after reviewing 90 days of `/admin` booking reasons. |
| **Assumption A3 — Surgery location** | Copy says consultations and surgery at CMC Private Hospital (where he is Senior Specialist & former Head of Surgical Departments). Confirm all operating hospitals before publishing surgery-location claims. |
| **Assumption A4 — Callback window** | Confirmation copy states callbacks occur during clinic hours (Sat–Wed 16:00–19:30 GMT+3). If staff confirm earlier in the day, change to "within one working day". |
| **Assumption A5 — Numerals & email** | Per brief: **Western Arabic numerals (0–9)** in all three locales (replaces current `١٥ / ٥` in AR/KU). **No clinic email exists** — omitted everywhere; never invent one. |
| **Assumption A6 — Medical advertising / privacy** | No guaranteed cures, no "best surgeon" superlatives, no fabricated patient counts or testimonials, explicit emergency disclaimer, informed contact consent, and authenticated storage/viewing of patient requests. Clinic legal sign-off required on `/privacy`. |

---

# PHASE 1 — BRUTALLY HONEST AUDIT

## 1.1 Scores (1–10) against the 6 mission criteria

| Criterion | Score | Verdict (evidence, not politeness) |
|---|---:|---|
| **1. Conclusive (conversion clarity)** | **5 / 10** | Header and hero have Book/Call CTAs, and Thursdays-off is now enforced both client- and server-side. But "Can he treat my problem?" (Services) sits **below** a long bio and a 17-item CV wall; the Contact form competes beside Booking; there is **no persistent mobile Call/Book bar**; Contact form reports success even when the network request fails. |
| **2. Eye-catching (premium credibility)** | **4 / 10** | Teal/slate foundation is respectable, but **both primary images (`/images/hero.jpg`, `/images/clinic.jpg`) return HTTP 404** because `public/` was never committed. The About "Clinic" image renders as a broken/empty frame; social shares on WhatsApp/Facebook pull a **404 Open Graph image**. Logo is a plain `H` in a teal square. |
| **3. Well-organized (IA & scannability)** | **4 / 10** | Content is accurate, not prioritized for an anxious patient. Order is Hero → About → full ORCID CV → Services → Hours → Booking+Contact. All 10 services carry equal weight with clinical labels first, symptoms second. On mobile/tablet (`<lg`) **navigation links disappear entirely** with no menu replacement. |
| **4. Perfectly designed (precision & consistency)** | **5 / 10** | Desktop spacing uses consistent Tailwind utilities, but there are **zero design tokens** (`globals.css` is one line), no typography scale per script, and header crowding risk at `lg` (5 nav links + 3 language pills + Book button + doctor name) in longer Arabic/Kurdish labels. |
| **5. Easy on the eyes (calm & readable)** | **6 / 10** | Generous section padding (`py-16 sm:py-24`) and restrained palette. Hurt by acronym overload (`MBChB · FICMS-GS · FICS · FMAS · DMAS · FGIE · FLBS` shown three separate times on one page), dense About paragraph (~130 words EN), and `text-xs` (12px) helper/legal text. |
| **6. Easy to use (mobile & WCAG 2.2 AA)** | **3 / 10** | Serious blockers: `<html lang="en">` never changes in AR/KU; forms use **placeholders instead of `<label>`**; "Closed" uses `text-slate-400` (**2.56:1** on white — fails 4.5:1 AA); language buttons are ~28px tall (<44px); language resets to English on every refresh; no spam protection; **patient appointment data is exposed without authentication**. |
| **Overall (weighted to trust + mobile conversion)** | **4.5 / 10** | Solid factual raw material (verified ORCID credentials, real booking DB, correct hours) wrapped in a starter-template UX that leaks trust, hides services, and has one critical privacy defect. |

## 1.2 Top 10 issues — ranked by impact on trust, clarity & booking conversion

1. **CRITICAL — Unauthenticated patient data exposure (`/admin` + `GET /api/appointments`).**
   - *Evidence:* `src/app/admin/page.tsx` renders names, phone numbers, cities, services, symptoms/notes and messages with **no auth check**. `GET()` in `src/app/api/appointments/route.ts` returns up to 200 patient rows to anyone; `GET /api/messages` behaves similarly. Verified locally: `/admin` → `200`, `/api/appointments` → `200`.
   - *Impact:* Patient confidentiality breach; once Vercel SSO is disabled for the public site, anyone can read patient phone numbers and medical complaints. Nothing destroys healthcare trust faster.
   - *Fix (Day 0 blocker):* Require session auth (e.g., Auth.js credentials/passkey or Vercel/Edge-signed admin cookie backed by `ADMIN_SESSION_SECRET`) on `/admin`, `GET /api/appointments`, and `GET /api/messages`; return `401` unauthenticated; add `Cache-Control: no-store` and `robots: noindex` on admin routes.

2. **CRITICAL — Public access gate & broken visual first impression.**
   - *Evidence:* Vercel project `ssoProtection: null` inherits team default (`all_except_custom_domains`), gating patients behind a Vercel login unless changed at team/project level. Separately, `curl /images/hero.jpg` and `/images/clinic.jpg` both return **404**; `openGraph.images` points to the same missing `hero.jpg`.
   - *Impact:* Patients either hit a Vercel login wall, or see an image-less dark hero and an empty broken image box in About — reads as an unfinished site, not a senior surgeon's practice.
   - *Fix:* Set project/team Deployment Protection → Vercel Authentication **Disabled** for production; add real optimized AVIF/WebP portrait + clinic photos in `public/images/` (until real photos are supplied, remove the broken `<Image fill>` frame rather than shipping 404s or cheesy stock).

3. **Services are buried below ~6–8 mobile screens of biography and CV.**
   - *Evidence:* `SiteClient.tsx` renders About (bio + 4 creds + 4 buttons) then `QualificationsSection` (2 degree cards + 6 fellowship cards + 5 memberships + 4 appointments + publication) **before** Services.
   - *Impact:* A patient with right-upper-quadrant pain wants to know *"Does he treat gallstones?"* in <10 seconds. Making them scroll past `FGIE` and a 2026 renal-transplant DOI first bleeds mobile attention before service match.
   - *Fix:* Move full CV/memberships/appointments/publication to `/{locale}/doctor`. Keep a compact **trust summary** (portrait, 2-sentence bio, 3 credential seals: `FICMS-GS`, `FICS`, `WLH India Fellowships`, link to full CV) **below** Services on Home.

4. **No persistent mobile conversion path — and no mobile navigation.**
   - *Evidence:* Nav is `hidden … lg:flex`; below 1024px there are no links to Conditions, Doctor, or Visit. Phone CTA exists only in Hero and Hours; after scrolling into Services/Qualifications, calling requires scrolling back up or reaching the bottom.
   - *Impact:* On phones (primary device in Erbil), both "find my condition" and "call now" vanish exactly when the patient is deciding.
   - *Fix:* Sticky bottom bar on `<lg` (`[Call Clinic] [Book Appointment]`, 52px targets, safe-area padding, auto-hidden while a form field has keyboard focus) + compact accessible mobile menu (`<details>`/disclosure with 44px rows).

5. **Trilingual implementation is a client toggle, not real trilingual architecture.**
   - *Evidence:* `useState<Lang>("en")` resets on reload/share; no `navigator.language` detection; no `/en`, `/ar`, `/ku` URLs or `hreflang`; `<html lang="en">` stays English while `dir` flips on an inner `<div>`. Hardcoded English strings render inside AR/KU pages: `"Erbil · CMC Private Hospital"` (header) and `"📍 Inside CMC Private Hospital, Erbil"` (contact box). Copy lives in TS objects, not locale JSON.
   - *Impact:* Screen readers pronounce Sorani/Arabic as English (WCAG 3.1.1/3.1.2 failure); Kurdish/Arabic speakers can't share or bookmark their language; mixed-language strings violate the no-mixed-pages rule; Google can't index AR/KU properly.
   - *Fix:* App Router `src/app/[locale]/` with `generateStaticParams`, `proxy.ts` locale negotiation + cookie persistence, `<html lang={locale} dir={locale === 'en' ? 'ltr' : 'rtl'}>` in `[locale]/layout.tsx`, JSON dictionaries, `alternates.languages` (`en`, `ar`, `ku`, `x-default: en`), and zero hardcoded UI strings in components.

6. **No Arabic/Sorani font system — Sorani glyph coverage and tracking are uncontrolled.**
   - *Evidence:* No `next/font` at all; RTL wrapper uses `font-sans [text-wrap:balance]`; Latin `tracking-widest` uppercase eyebrows are applied to Arabic/Kurdish; Eastern numerals (`١٥`, `٥`) are mixed with Western times.
   - *Impact:* Windows/Android fallback fonts can render inconsistent or disconnected forms for `ڕ ڵ ێ ۆ ە`; Latin letter-spacing on Arabic looks amateurish and hurts legibility; line-heights tuned for Latin clip Arabic diacritics.
   - *Fix:* Load `Inter` + `Source Serif 4` (EN) and `Noto Sans Arabic` + `Noto Naskh Arabic` (AR/KU) via `next/font/google` with explicit subsets; per-script CSS variables (`line-height: 1.85/1.9`, `letter-spacing: 0`, no uppercase); automated glyph smoke test for `ڕ(U+0695) ڵ(U+06B5) ێ(U+06CE) ۆ(U+06C6) ە(U+06D5)`.

7. **Booking form creates friction and accessibility failures.**
   - *Evidence:* Placeholders used as labels (no `<label htmlFor>`); missing `autoComplete="name"`/`"tel"` and `inputMode="tel"`; unnecessary **City** field; date input allows **past dates**; service `<option value={localizedTitle}>` stores mixed EN/KU/AR strings in one DB column; error text lacks `role="alert"` / `aria-describedby` linkage; no consent/privacy line; reset button after success reads `"Send request"` instead of `"Submit another request"`.
   - *Impact:* Screen-reader users lose field names once typing; mobile users don't get the numeric keypad autofill; admin can't reliably group requests by procedure; anxious users hesitate over data privacy.
   - *Fix:* Visible labels, 52px inputs, 3 required fields (Name, Mobile, Reason — with "Not sure yet"), optional grouped scheduling + notes, stable service keys, Iraq phone normalization, `min` = today in `Asia/Baghdad`, consent line, focus-to-first-error, `aria-live` status.

8. **Contact form silently lies about success — and competes with Booking.**
   - *Evidence:* `ContactForm.submit` runs `await fetch("/api/messages", …); setSent(true);` without checking `res.ok` or `try/catch`. Any 500/network failure still shows `"Message sent. Thank you!"`.
   - *Impact:* A patient asking about a biopsy report believes the clinic received it when nothing arrived — a genuine patient-safety and trust hazard. Two equal-weight forms side by side also split conversion intent.
   - *Fix:* On Home, replace the second form with direct contact cards (Call, optional WhatsApp, Directions) + "what to bring". Move any message form to `/[locale]/contact` with proper `res.ok` handling, preserved values on error, and fallback Call CTA.

9. **Hours/location block misses "open now?", exact arrival info, and contrast rules.**
   - *Evidence:* Static 7-row table; "Closed" in `text-slate-400` (2.56:1); no timezone stated; Maps link is a generic search query (`/maps/search/?api=1&query=CMC+Private+Hospital+Koya+Street+Erbil`), not a verified place ID; no floor/reception/landmark instructions.
   - *Impact:* Patients in Erbil (and diaspora in Europe/Gulf booking for parents) misjudge local time and whether Thursday is off; generic map search can open the wrong pin; low contrast fails low-vision users.
   - *Fix:* Live **Open now / Closed now — next clinic Saturday 16:00 (GMT+3)** computed in `Asia/Baghdad`; condensed `Sat–Wed 16:00–19:30` primary line with expandable full week; verified Google Maps `place_id`; clinic-provided floor/room/landmark note; `#445250` closed text (7.4:1).

10. **Zero conversion measurement, no spam/rate protection, and uncontrolled social preview.**
    - *Evidence:* Vercel project has Speed Insights & Web Analytics IDs provisioned (`features.webAnalytics: false`), but neither `@vercel/analytics` nor `@vercel/speed-insights` is in `package.json`. `POST /api/appointments` and `/api/messages` have no rate limit, honeypot, or bot challenge. `metadataBase` unset (build warning).
    - *Impact:* Cannot tell whether bookings come from hero, service cards, or calls; public POST endpoints are open to spam flooding the clinic dashboard (or DB exhaustion); shared links lack absolute OG URLs.
    - *Fix:* `@vercel/analytics` + `@vercel/speed-insights` with custom events (Section 5.8), IP+phone rate limiting (e.g., 5 requests / 10 min / IP, 3 / day / phone via Upstash Ratelimit) + honeypot + minimum-fill-time check, `metadataBase: new URL("https://dr-harman.vercel.app")`.

### Additional mobile / loading / consistency flags
- **Tap targets:** language pills (`px-2.5 py-1.5 text-xs`) ≈ 28px tall — below 44×44px guidance. Social/ORCID pills in About are ~36px tall.
- **Small type:** `text-xs` (12px) used for emergency warning, disclaimers, hours summary and location sublines — raise floor to 14–15px.
- **Focus states:** inputs have `focus:ring-2`, but buttons/links rely on browser defaults inconsistently against dark teal — standardize a 2px high-contrast focus ring + 2px offset everywhere.
- **Image alt text:** `alt="Clinic"` is non-descriptive; `alt=""` on hero background is acceptable only if purely decorative.
- **Hero stats:** `"10 Core surgical services"` and `"5 Clinic days per week"` describe the website's menu and schedule, not why a patient should trust the surgeon.
- **Admin UI:** hardcoded English `text-left` table (fine for internal staff if EN-only, but must be access-controlled and `no-store`).

---

# PHASE 2 — STRATEGY

## 2.1 The single 5-second core message
> **"Board-certified general & keyhole surgeon in Erbil — Dr. Harman Saber Nanekeli (FICMS-GS, FICS), 15+ years' experience, seeing patients at CMC Private Hospital, Sat–Wed 16:00–19:30. Request an appointment or call +964 750 357 7951."**

Every pixel above the fold answers five questions without scrolling:
1. **Who?** Dr. Harman Saber Nanekeli — Iraqi Board (FICMS-GS), International Fellow (FICS).
2. **What?** General & laparoscopic (keyhole) surgery — honest advice on whether surgery is needed.
3. **Where?** CMC Private Hospital, Koya Street, Erbil.
4. **When?** Sat–Wed 16:00–19:30 (GMT+3), Thu/Fri closed + live Open/Closed status.
5. **How?** `[Request an Appointment]` primary · `[Call +964 750 357 7951]` secondary.

## 2.2 Revised information architecture (locale-prefixed, 3 languages)

**Decision: split full credentials onto a dedicated `/{locale}/doctor` page.** Rationale: credentials are a *verification* asset, not the *first* task. Patients scan 3 trust seals on Home; referrers, diaspora families, and cautious patients can open the full ORCID-backed CV in one tap. This removes ~1,800px of mobile scrolling before Services without hiding a single credential.

| Route (`en` / `ar` / `ku`) | Purpose | ONE primary action |
|---|---|---|
| `/` → 307/rewrite to `/en` (or browser `Accept-Language` `ar`/`ku` on first visit; explicit switch sets cookie) | Root negotiator: cookie → `Accept-Language` (`ar*`, `ku`/`ckb*`) → `en` fallback. | Land in preferred language |
| `/{locale}` (Home) | 5-second positioning → condition match → trust summary → visit logistics → booking | **Request an appointment** |
| `/{locale}/doctor` | Full verified CV: degrees, board, fellowships (official English + localized gloss), memberships, appointments, publication + academic-name note | **Request a consultation with Dr. Harman** |
| `/{locale}/services` | All 10 services + "not sure" path, symptom-first filters | **Select condition → prefill booking** |
| `/{locale}/services/[slug]` (Strategic, top 5 first: `gallbladder`, `hernia`, `laser-proctology`, `thyroid`, `breast-lumps`) | SEO + high-intent landing: symptoms, when to seek urgent care, what consultation includes, treatment options (no promises), surgeon credentials, FAQ | **Request visit for [condition]** |
| `/{locale}/book` | Dedicated distraction-free booking page (same component as Home `#book`, with `?service=gallbladder` prefill) + visit info | **Submit appointment request** |
| `/{locale}/contact` | Call / WhatsApp (if enabled) / Directions / non-urgent message form | **Call clinic** (secondary: send message) |
| `/{locale}/privacy` | What data is collected, why, who can access it, retention, patient rights, emergency disclaimer | Build trust at point of consent |
| `/admin` (no locale) | Staff-only dashboard — authenticated, `noindex`, `no-store` | Manage requests securely |

## 2.3 Conversion narrative by scroll depth (mobile)

| Scroll depth | Patient's internal question | What they see / feel | Next step driven |
|---|---|---|---|
| **0% (above fold)** | *"Is this a real, qualified surgeon near me who can see me?"* | Calm authority: real portrait of Dr. Harman, hospital anchor (CMC Erbil), FICMS-GS + FICS + 15+ yrs, honest "whether you need surgery" reassurance, hours right under CTAs. | Tap **Book** / **Call** immediately (high-intent) or scroll to check condition |
| **~25%** | *"Can he treat MY problem — gallstones / hernia / piles / lump?"* | **Find your condition**: top 6 conditions in symptom-first tiles + "View all 10" + **"Not sure what you need?"** reassurance. | Tap condition tile → scrolls to `#book` with reason **preselected** |
| **~50%** | *"Why should I trust him with an operation?"* | Compact surgeon summary: portrait, Iraqi Board 2016, FICS, India fellowships 2023, CMC Senior Specialist & former Head of Surgical Departments, link to Full CV + ORCID. | Confidence to book (or verify CV on `/doctor`) |
| **~70%** | *"Where exactly do I go, and when is he there?"* | Visit card: **Open now / Closed now (GMT+3)**, Sat–Wed 16:00–19:30 (Thu/Fri Closed), CMC Koya Street address, verified Get Directions. | Logistics resolved — no excuse left to postpone |
| **~85%** | *"Is booking quick? Will I be pressured? What happens next?"* | Single grouped form (≤60s), "Not sure yet" allowed, phone-privacy helper, 3-step "What happens next", emergency guardrail. | **Send Appointment Request** |
| **100% (footer)** | *"Can I double-check privacy or switch language?"* | Language switcher, ORCID/social links, Privacy, medical disclaimer. | Reinforced legitimacy |

## 2.4 Three visual directions → recommendation

| Direction | Mood | Palette | Typography (EN / AR-KU) | Imagery style | Verdict |
|---|---|---|---|---|---|
| **A. CMC Calm Authority** *(RECOMMENDED)* | Quiet confidence of a senior consultant's private practice; warm, precise, humane — never cold hospital blue, never spa-like. | Warm porcelain `#F8F7F4` (60%), deep pine `#0F4C48` (30%), ink `#14201F`, restrained brass seal `#8A5A16` (≤5–10%, badges only). | **Source Serif 4** headings + **Inter** body / **Noto Naskh Arabic** headings + **Noto Sans Arabic** body. | Real environmental portrait of Dr. Harman in consultation or at CMC (soft daylight, eye-level, unhurried), real reception/corridor detail. No staged surgery gore, no stock doctors with crossed arms & stethoscopes. | **Best fit.** Serif headings + brass credential seals communicate academic seniority (Iraqi Board + FICS); porcelain + pine lower patient anxiety and differentiate from every generic blue clinic template. |
| **B. Clinical Precision** | Institutional, hospital-grade, ultra-clear and technical. | Pure white `#FFFFFF`, deep navy `#10233F`, sage `#4F7A6A`, cool grey `#EEF2F5`. | **IBM Plex Sans** throughout / **Noto Kufi Arabic** + **Noto Sans Arabic**. | Clean architectural CMC interiors + crisp studio portrait on light grey. | Strong runner-up; slightly colder and closer to hospital-corporate than a personal surgeon relationship. |
| **C. Warm Boutique Care** | Soft, hospitality-led, family-oriented. | Sand `#FAF6F0`, espresso `#2B2320`, olive `#46624F`, clay `#B07D62`. | **Fraunces** + **DM Sans** / **Noto Naskh Arabic** + **Noto Sans Arabic**. | Warm lifestyle tones, hands/consultation close-ups. | Too wellness/dental-spa leaning for oncologic, transplant-fellowship and acute general surgery authority. |

---

# PHASE 3 — DESIGN SYSTEM ("CMC Calm Authority")

## 3.1 Color system & 60/30/10 rules (WCAG-verified pairs)

| Token | Hex | Contrast | Usage rule |
|---|---|---|---|
| `--bg-canvas` | `#F8F7F4` | — | **60%** dominant page background — reduces glare vs stark white on mobile screens at night. |
| `--bg-surface` | `#FFFFFF` | — | Form panels, credential cards, sticky header (with `backdrop-blur` at 92% opacity). |
| `--bg-subtle` | `#EFF3F1` | — | Alternating bands (Visit/Hours) and chip fills — use on **one** section per scroll, not every card. |
| `--brand-700` | `#0F4C48` | **9.7:1** on white | **30%** structural authority: primary buttons, active nav underline, footer/hero deep-pine `#0E2A28` panels, key headings. |
| `--brand-600` | `#175C55` | **7.0:1** on white | Inline links on light backgrounds (always underlined on hover/focus; underline inline text links by default). |
| `--brand-800` | `#0B3B38` | **12.4:1** on white | Primary button hover/active. |
| `--text-primary` | `#14201F` | **15.2:1** on canvas | All headings and body copy. |
| `--text-secondary` | `#445250` | **7.4:1** on canvas | Supporting copy, "Closed" status, metadata — replaces failing `slate-400`. |
| `--text-muted` | `#5B6866` | **5.3:1** on canvas | Least-emphasis captions (still ≥4.5:1 AA). Never go lighter for text. |
| `--accent-seal` | `#8A5A16` on `#FBF5E9` | **5.9:1** | **≤10% (target ≤3%)**: board/fellowship seal icons & hairline accents only. Never use for buttons or long text. |
| `--error` | `#B42318` on `#FEF3F2` | **7.2:1** | Field errors — always paired with an icon + text (`aria-invalid="true"`). |
| `--success` | `#157347` on `#ECFDF3` | **5.3:1** | Confirmation + "Open now" — always paired with check/dot + text. |
| `--warning` | `#92400E` on `#FFFBEB` | **6.4:1** | "In progress" fellowship & Thursday/Friday closed-day warning. |
| `--border-input` | `#8A9995` on `#FFFFFF` | **3.0:1** | Meets WCAG 1.4.11 non-text contrast for input boundaries (current `slate-200` fails at ~1.3:1). |
| `--focus` | `#22736B` | ≥3:1 vs surface | `outline: 2px solid; outline-offset: 2px` (on dark pine: `#7FD4C7`). |

## 3.2 Typography & per-script scale

Load via `next/font/google` (self-hosted at build, zero CLS, `display: swap`):
- **EN:** `Source_Serif_4` (weights 600, 700; subsets `latin`) + `Inter` (400, 500, 600, 700; `latin`).
- **AR & KU:** `Noto_Naskh_Arabic` (500, 600, 700; `arabic`) for headings + `Noto_Sans_Arabic` (400, 500, 600, 700; `arabic`) for UI/body.
  - *Why Noto over IBM Plex Sans Arabic for Kurdish:* Noto's `arabic` subset explicitly ships the extended Arabic block needed for Sorani (`ڕ U+0695`, `ڵ U+06B5`, `ێ U+06CE`, `ۆ U+06C6`, `ە U+06D5`, `ڤ U+06A4`). Verify in a `/dev/glyphs` test page on iOS Safari & Android Chrome before sign-off; keep `Noto Kufi Arabic` + `Tahoma` in the fallback stack so a missing glyph never renders as tofu.

| Role | EN (LTR) | AR / KU-Sorani (RTL) |
|---|---|---|
| H1 | `clamp(34px, 5vw, 56px)` / lh `1.12` / w600 / ls `-0.02em` | `clamp(31–32px, 5vw, 48–50px)` / lh `1.45–1.50` / w600 / ls `0` |
| H2 | `clamp(26px, 3vw, 36px)` / lh `1.20` / ls `-0.015em` | `clamp(25–26px, 3vw, 32–34px)` / lh `1.50–1.55` / ls `0` |
| H3 / Card title | `20px` / lh `1.35` / w600 | `20px` / lh `1.60–1.65` / w600 / ls `0` |
| Lead | `19px` / lh `1.60` / w400 | `18–19px` / lh `1.85` / w400 |
| Body | `17px` / lh `1.65` | `17px` / lh `1.85–1.90` |
| Small / helper | `15px` / lh `1.50` | `15px` / lh `1.75–1.80` |
| Eyebrow | `13px` / w600 / `uppercase` / ls `0.08em` | `14px` / w600 / **`text-transform: none`** / ls `0` |
| Button / input | `16px` / w600 (prevents iOS Safari auto-zoom on `<16px` inputs!) | `16px` / w600 / lh `1.7` |
| Data / times / phone / DOI / acronyms | `font-variant-numeric: tabular-nums`, wrapped `<bdi dir="ltr">` (Western digits `0–9` in all locales) | Same — isolated with `<bdi dir="ltr">`, never shaped into surrounding RTL order |

**Prose rules:** `max-width: 64ch` EN / `56ch` AR-KU; `text-align: start`; **never** `text-justify`; no negative tracking in RTL; balance only short Latin headings (`[dir="ltr"] h1, [dir="ltr"] h2 { text-wrap: balance }`), not Arabic paragraphs.

## 3.3 Spacing & layout (8pt grid)

- **Container:** `max-width: 1200px`, centered; inline padding `20px` (mobile) → `32px` (`md`) → `40px` (`lg`).
- **Section rhythm:** `padding-block: 64px` mobile / `96px` desktop. Inside a section: eyebrow → `12px` → H2 → `16px` → lead → `32px` → content grid.
- **Grids:** 1-col mobile → 2-col `md` → 3-col `lg` (services/fellowships); gap `16px` mobile / `24px` desktop.
- **Cards:** padding `20px` mobile / `28px` desktop; radius `16px`; `1px solid #D8E0DD`; resting shadow `shadow-card` (subtle, never heavy drop shadows).
- **Mobile sticky bar clearance:** add `padding-block-end: calc(84px + env(safe-area-inset-bottom))` to `<main>` on `<lg` so footer/consent content is never covered.

## 3.4 Component library (all states)

1. **Buttons** (`min-height: 52px` primary / `44px` compact; `padding-inline: 20–24px`; radius `12px`; `font-size: 16px`; width sized by longest locale — KU `"داواکردنی نۆرەکەت"` / AR `"إرسال طلب الموعد"`):
   - *Primary (Book / Submit):* bg `#0F4C48`, text `#FFFFFF`; hover `#0B3B38`; active `translate-y-px` + `#093330`; disabled `opacity: .55` + `cursor: not-allowed` (prefer keeping enabled and validating on submit so users discover errors); loading `aria-busy="true"` + inline spinner + `"Sending your request…"`.
   - *Secondary (Call):* transparent/white bg, `1.5px solid #0F4C48`, text `#0F4C48`; on dark hero: `1.5px solid rgba(255,255,255,.45)`, text `#F5F8F7`, hover `rgba(255,255,255,.10)`. Phone icon does **not** mirror.
   - *Tertiary (text link):* `#175C55`, underlined, `min-height: 44px` hit area via inline padding.
   - *Focus-visible (all):* `2px solid #22736B`, `offset: 2px` (`#7FD4C7` on dark).
2. **Header / Nav:** sticky top, height `72px` desktop / `64px` mobile; wordmark = pine square seal `HSN` (not mirrored) + doctor name (2 lines max). Desktop `lg+` shows 4 links + Book CTA; below `lg` shows Book button + 44px menu button (`aria-expanded`, `aria-controls`, Escape closes, focus returns to trigger). Language switcher = labeled `<button>` group or `<select>` with 44px pills `English · العربية · کوردی`, `aria-pressed`/`aria-current`.
3. **Condition / Service tile:** full-card `<a>`/`<button>` (44px+ — entire card clickable), plain condition title (`20px`), 2-line symptom copy (`15–16px`), footer row `"Request visit for this condition →"` (arrow flips in RTL). Hover: border `#AED5CD`, no layout-shifting lift (use `box-shadow`/`border-color`, not `-translate-y-1` which can cause motion discomfort).
4. **Credential seal / badge:** compact horizontal strip — brass check/seal icon + official acronym `<bdi dir="ltr">FICMS-GS</bdi>` + plain gloss. On Home show **3 seals max** + "View full CV". Full acronym string appears once in the About/Doctor header, not repeated in three sections.
5. **Hours widget:** live status pill (dot + `Open now — closes 19:30 GMT+3` / `Closed now — next clinic {day} 16:00`), primary summary `Sat–Wed 16:00 – 19:30`, `Thu–Fri Closed`, `<details>` "See full weekly hours" containing a semantic `<table>` with `<th scope="row">` days and `<td dir="ltr">16:00 – 19:30</td>`.
6. **Form controls:** visible `<label>` (`15px`, w600) above control; `height: 52px`; `font-size: 16px`; border `#8A9995`; radius `12px`; focus border `#0F4C48` + `3px` soft ring `rgba(34,115,107,.18)`; error border `#B42318` + error icon + `15px` error text linked via `aria-describedby`; helper text `15px #445250`. Phone/email inputs always `dir="ltr"` with `text-align: start` (in RTL, LTR phone text starts at right edge or left consistently — spec: keep input box full width, `dir="ltr"` so `+964` reads left-to-right).
7. **Sticky mobile action bar (`<lg`):** fixed bottom, white surface, top border `#D8E0DD`, `padding: 8px 12px calc(8px + env(safe-area-inset-bottom))`, 2 equal buttons (`Call` secondary / `Book` primary, `min-height: 52px`). Hidden when booking form is on screen & virtual keyboard opens (`focusin` on input/select/textarea) and once `#book` submit button is fully visible.
8. **Toast / inline status:** never rely on toast alone for booking confirmation — render an inline confirmation card in place of the form with `role="status"`, focus moved to its heading, reference ID, summary, and Call fallback.
9. **Footer:** deep pine `#0E2A28`, text `#F5F8F7` / `#BCCDC9`, 3 columns → stacked on mobile: Clinic identity + hours/phone, Quick links + Privacy, Language switcher + ORCID/Instagram/Facebook + medical disclaimer.

## 3.5 Imagery & iconography guidelines

- **Must-have real photos (ask clinic to supply):**
  1. **Portrait of Dr. Harman** (vertical 4:5, ≥1600×2000px, eye-level, consulting room or CMC, warm daylight, shirt/tie or clean white coat without theatrical props). Used in Hero/About; crop `object-position: 50% 20%`.
  2. **CMC clinic reception / consultation room** (4:3, ≥1600×1200px) for Visit section — helps patients recognize where to arrive.
  3. **Optional:** Dr. Harman speaking with a consenting adult patient/relative (no identifiable patient face without written consent).
- **Until real photos arrive:** use a refined typographic/seal hero on porcelain/deep-pine (no broken `<Image>` and no generic stock surgery photos).
- **Format & delivery:** source JPG → convert to AVIF/WebP via `next/image`; `priority` + `fetchPriority="high"` only on LCP portrait; `sizes="(max-width: 1024px) 100vw, 42vw"`; lazy-load below-fold images; explicit width/height or `fill` inside aspect-ratio box to guarantee `CLS < 0.02`.
- **Icons:** single consistent 1.75px stroke set (Lucide). Never use emojis (`📞 📷 📍` in current contact box look inconsistent across iOS/Android and cheapen the brand). Do **not** mirror: phone, clock, pin/map, logo, external-link `↗`. **Do** mirror: directional arrows `→`/`←`, chevrons for back/next.

## 3.6 Motion principles

- Durations `120–180ms`, easing `cubic-bezier(0.2, 0, 0, 1)`. Animate only `color`, `background-color`, `border-color`, `opacity`.
- No parallax, no auto-playing carousels, no count-up number animations (delay comprehension and feel gimmicky in healthcare).
- Smooth anchor scroll only when `prefers-reduced-motion: no-preference`; offset anchors with `scroll-margin-top: 88px` so the sticky header never covers section headings.

---

# PHASE 4 — PAGE-BY-PAGE REDESIGN (WIREFRAMES + COPY + ONE ACTION)

All copy strings below reference IDs in `trilingual-copy-deck.csv`. Credentials and publication titles stay verbatim from ORCID.

## 4.1 Homepage — Mobile-first (`/{locale}`, 360–430px wide)
**ONE ACTION:** Submit appointment request (with tap-to-call always one thumb-tap away).

```
┌──────────────────────────────────────────────┐
│ [Skip to main content] (visible on focus)    │
├──────────────────────────────────────────────┤
│ [HSN] Dr. Harman Saber Nanekeli   [Book][☰]  │  ← sticky 64px; name truncates cleanly, never wraps over icons
├──────────────────────────────────────────────┤
│ English · العربية · کوردی   (in ☰ sheet)     │  ← 44px targets; also in desktop header & footer
├──────────────────────────────────────────────┤
│ HERO (porcelain #F8F7F4, subtle pine frame)  │
│ ● CMC Private Hospital · Koya Street, Erbil  │  hero.eyebrow (14px)
│                                              │
│ Specialist General & Keyhole                 │  hero.h1 (serif EN / Naskh AR-KU)
│ Surgery in Erbil                             │
│                                              │
│ Dr. Harman Saber Nanekeli — Iraqi Board-     │  hero.sub (3-line clamp NOT used; full but concise)
│ certified (FICMS-GS) & FICS, 15+ yrs. Clear  │
│ diagnosis & honest advice on surgery.        │
│                                              │
│ ┌──────────────────────────────────────────┐ │
│ │     Request an Appointment               │ │  cta.book — full width, 52px
│ └──────────────────────────────────────────┘ │
│ ┌──────────────────────────────────────────┐ │
│ │  ☎  Call +964 750 357 7951               │ │  cta.call — full width, 52px, number dir=ltr
│ └──────────────────────────────────────────┘ │
│ Sat–Wed 16:00–19:30 (GMT+3) · Thu/Fri Closed │  hero.micro
│                                              │
│ ┌──────────────────────────────────────────┐ │
│ │   [Real 4:5 portrait of Dr. Harman]      │ │  LCP image, priority, real photo
│ └──────────────────────────────────────────┘ │
├──────────────────────────────────────────────┤
│ TRUST STRIP (white, 1 col → 2×2 grid ≥480px) │
│ ✓ 15+ years surgical practice                │  trust.years
│ ✓ Iraqi Board (FICMS-GS) · FICS              │  trust.board / trust.intl
│ ✓ CMC Private Hospital, Erbil                │  trust.hospital
├──────────────────────────────────────────────┤
│ FIND YOUR CONDITION (porcelain)              │  ← moved ABOVE long bio/CV!
│ How Dr. Harman Can Help                      │
│ Find your condition                          │  services.h2
│ [Common reasons patients visit…]             │  services.sub
│ ┌──────────────────────────────────────────┐ │
│ │ Gallstones & Gallbladder                 │ │  svc.gallbladder.*
│ │ Pain after meals, nausea, stones on US…  │ │
│ │ Request visit for this condition →       │ │  → preselects 'gallbladder' & scrolls #book
│ └──────────────────────────────────────────┘ │
│ [Hernia] [Piles/Fissure Laser] [Thyroid]     │  top 6 shown on Home
│ [Breast Lumps] [Weight-Loss Surgery]         │
│ [ View all 10 surgical services → ]          │  → /{locale}/services
│ ┌──────────────────────────────────────────┐ │
│ │ Not sure what you need?                  │ │  svc.unsure.*
│ │ Describe symptoms or call — no diagnosis │ │
│ │ needed before booking. [Start request →] │ │  → preselects 'unsure'
│ └──────────────────────────────────────────┘ │
├──────────────────────────────────────────────┤
│ MEET YOUR SURGEON (white — compact summary)  │
│ [Small portrait/seal]  Meet Your Surgeon     │
│ Experienced, board-certified care in Erbil   │  about.h2
│ MBChB · FICMS-GS · FICS (+4 fellowships)     │  3 seals + count, not 7 pills repeated
│ [3-sentence bio summary]                     │  about.bodyShort (trimmed to ~65–80 words on Home)
│ [View Full Qualifications & CV →] [ORCID ↗]  │  → /{locale}/doctor
├──────────────────────────────────────────────┤
│ PLAN YOUR VISIT (subtle sage #EFF3F1)        │
│ ● Closed now — next clinic: Sat 16:00 GMT+3  │  visit.openNow / visit.closedNow
│ CMC Private Hospital, Koya Street, Erbil     │  visit.h2
│ Sat–Wed   16:00 – 19:30                      │  high-emphasis primary hours
│ Thu–Fri   Closed                             │
│ ▸ See full weekly hours                      │  <details> table (LTR times)
│ Erbil, Koya Street — inside CMC Hospital     │  visit.address (+ floor/room TBD)
│ [ Get Directions ]  [ Call Clinic ]          │  verified place_id + tel:
├──────────────────────────────────────────────┤
│ REQUEST YOUR APPOINTMENT (white card)        │  see §4.5 for full booking wireframe
│ 1. Your details (Name*, Mobile*, Reason*)    │
│ 2. Preferred visit (Day chips, Time, Notes)  │
│ [ ] Consent line + Privacy link              │
│ [ Send Appointment Request ]                 │
│ What happens next: ① We review → ② We call   │
│ to confirm → ③ You visit CMC                 │
│ ⚠ Not for emergencies — go to nearest ER.    │  book.emergency
├──────────────────────────────────────────────┤
│ QUESTIONS BEFORE YOU BOOK? (no 2nd form!)    │
│ Call +964 750 357 7951 · WhatsApp (if on)    │  contact.*
├──────────────────────────────────────────────┤
│ FOOTER (deep pine #0E2A28)                   │
│ Name · CMC address · Hours · Phone           │
│ Links: Conditions · Doctor/CV · Book ·       │
│ Contact · Privacy                            │
│ English · العربية · کوردی                    │  persistent switcher #2
│ ORCID · Instagram · Facebook                 │
│ Medical disclaimer · © 2026                  │
├──────────────────────────────────────────────┤
│ [ ☎ Call Clinic ] [ Request Appointment ]    │  ← fixed bottom bar (<lg), safe-area padded
└──────────────────────────────────────────────┘
```

**Homepage — Desktop (`≥1024px`) enhancement**
```
HEADER: [HSN Name + CMC Erbil] | Conditions · About Dr. Harman · Hours & Location · FAQ | EN/AR/KU | [Book]
HERO (2 cols, 7:5): Left = eyebrow, H1, sub, [Request Appointment] [Call +964…], hours micro
                    Right = 4:5 portrait in rounded-2xl frame + floating verified seal card (FICMS-GS · FICS)
TRUST STRIP: 4 equal columns with hairline dividers (15+ yrs | FICMS-GS | Intl Fellowships | CMC Hospital)
CONDITIONS: 3-col grid (6 featured) + full-width "Not sure?" band → link to all 10
SURGEON SUMMARY: 2 cols (5:7) — portrait/detail | bio + 3 credential seals + [Full CV] [ORCID]
VISIT: 2 cols (7:5) — Hours widget + Open/Closed status | Address card + static map thumbnail linking to Maps
BOOKING: 2 cols (7:5) — Form card | Sticky sidebar: "What happens next" (3 steps), Call/WhatsApp card,
         hospital affiliation, emergency notice. (Only ONE form on screen.)
FOOTER: 4 columns + bottom legal/language bar. No sticky bottom bar ≥1024px.
```
*Visual treatment:* alternating porcelain → white → porcelain → white → sage → white → pine keeps a calm rhythm with only 2 background neutrals + pine; max 1 accent seal color on credential badges.

## 4.2 Doctor / Full CV page (`/{locale}/doctor`)
**ONE ACTION:** Request a consultation with Dr. Harman (after verifying credentials).
```
BREADCRUMB: Home / About Dr. Harman            (mirrored chevron in RTL)
HEADER (2 cols): Portrait | H1 doctor.h1 + brand.credentials (once) + doctor.academicNote
               + [Request a Consultation] [ORCID ↗]
SUMMARY SEALS: Iraqi Board 2016 · FICS 2021 · WLH India 2023 · Transplant Fellow 2025–present (In progress)
BIOGRAPHY: Full ORCID-aligned bio incl. Egypt laser proctology course (existing clinic info)
DEGREES & BOARD (2 cards): official English title + localized gloss + institution + LTR dates
FELLOWSHIPS & DIPLOMAS (6 cards, 2–3 cols): Transplant (In progress badge) · FICS · FMAS · DMAS · FLBS · FGIE
MEMBERSHIPS (5 rows) | CLINICAL APPOINTMENTS (4 rows) — semantic lists with tabular LTR date badges
SELECTED PUBLICATION: verbatim English title, authors (Harman Saber Maaroof…), Adolescência e Saúde 2026,
                      [Read article (DOI) ↗] → https://doi.org/10.67440/ahj.vi.2664
BOTTOM CTA BAND: "Discuss your case with Dr. Harman" [Request an Appointment] [Call +964 750 357 7951]
```
*Visual treatment:* official English designation in `<span dir="ltr">` first, localized gloss below in muted secondary text — never rewrite a credential into a new claim. Source line links to public ORCID.

## 4.3 Services index (`/{locale}/services`) & Condition landing (`/{locale}/services/[slug]`)
**Services index — ONE ACTION:** pick a condition to prefill booking.
```
H1: Conditions & Surgical Treatments
SUB: Symptom-led intro + "You don't need a confirmed diagnosis to book."
FILTER CHIPS (optional, 44px): All · Abdomen & Digestion · Lumps & Glands · Weight & Wounds
10 CONDITION CARDS (symptom first, service title, 2–3 line plain description, [Request visit →] + [Learn more →] for top 5)
"NOT SURE" BAND + EMERGENCY NOTICE
```
**Condition page (top 5 first) — ONE ACTION:** request a visit for that condition (`?service={key}`).
```
H1: Gallstones & Gallbladder Surgery in Erbil   (localized, paired clinical term where standard)
AT A GLANCE: Seen by Dr. Harman Saber Nanekeli (FICMS-GS, FICS) · CMC Private Hospital · Sat–Wed 16:00–19:30
COMMON SYMPTOMS (plain bullets, patient vocabulary)
WHEN TO SEEK URGENT CARE (red-flag box: fever + severe RUQ pain, jaundice, persistent vomiting → ER)
WHAT HAPPENS AT YOUR CONSULTATION (history, exam, review ultrasound/labs, honest options — surgery only if indicated)
TREATMENT OPTIONS (non-operative observation when appropriate vs laparoscopic cholecystectomy — no recovery guarantees)
MEET YOUR SURGEON (compact credential strip relevant to condition — e.g., FMAS/DMAS for keyhole)
FAQ (3–5 real questions from clinic, marked up with FAQPage JSON-LD only for visible content)
CTA BAND: [Request visit for Gallstones] [Call Clinic]
```
*Rule:* every medical claim reviewed by Dr. Harman; no invented success rates, recovery-day promises, or prices until clinic approves publishing fees.

## 4.4 Contact page (`/{locale}/contact`)
**ONE ACTION:** Call the clinic (secondary: WhatsApp / send non-urgent message / directions).
- Cards: **Call** `+964 750 357 7951`, **WhatsApp** (flag-gated), **Visit** CMC Koya Street + Directions, **Hours** Sat–Wed 16:00–19:30 GMT+3.
- Non-urgent message form (Name, Phone, Message) with proper `res.ok` error handling, rate limit, consent, and clear "Not for appointment confirmation or emergencies — use Request an Appointment / Call".

## 4.5 Booking flow — Mobile-first wireframe (Home `#book` AND `/[locale]/book`)

### 1-step grouped form vs. multi-step wizard — decision

| Model | Pros | Cons for this audience | Verdict |
|---|---|---|---|
| **Multi-step wizard (3 screens)** | Fewer fields per screen; progress feel. | Hides total effort; breaks browser autofill/Back button expectations; RTL step indicators & arrows add failure modes; extra taps on slow 3G/4G; if step 2 fails, context is lost. | **Reject** for a 6-field form. Wizards earn their complexity at 10+ fields or scheduling payments. |
| **1-step, 2-group form with smart defaults & prefill** *(RECOMMENDED)* | Whole task visible at once (~1 mobile screen for required fields); password-manager/contact autofill fills Name+Phone in 1 tap; service preselected from condition card; date/time optional with sensible default `"Any time 16:00–19:30"`; inline errors without step hunting. | Slightly longer scroll (~1.5 screens) if optional section expanded. | **Ship this.** Progressive disclosure: required block first, optional preferences visually lighter but expandable/prefilled — zero dead ends. |

```
┌──────────────────────────────────────────────┐
│ APPOINTMENTS                                 │  book.eyebrow
│ Request your appointment                     │  book.h2 (H2 on Home / H1 on /book)
│ Takes under a minute. The clinic team will   │  book.sub
│ call you to confirm your exact time.         │
│                                              │
│ 1. Your details                              │  book.stepContact
│ Full name *                                  │  <label for="bk-name">
│ ┌──────────────────────────────────────────┐ │
│ │ e.g. Ahmed Kareem                        │ │  autoComplete="name" (52px, 16px)
│ └──────────────────────────────────────────┘ │
│ Mobile number (WhatsApp preferred) *         │  <label for="bk-phone">
│ ┌──────────────────────────────────────────┐ │
│ │ +964 750 123 4567              [LTR]     │ │  dir="ltr" inputMode="tel" autoComplete="tel"
│ └──────────────────────────────────────────┘ │
│ We only use this number to confirm your      │  book.phoneHelp — privacy at hesitation point
│ appointment.                                 │
│ Reason for visit *                           │  <label for="bk-service">
│ ┌──────────────────────────────────────────┐ │
│ │ Gallstones & Gallbladder             ▼   │ │  preselected if arrived from condition card!
│ └──────────────────────────────────────────┘ │
│                                              │
│ 2. Preferred visit (optional)                │  book.stepVisit
│ Preferred day                                │  day chips: [Sat] [Sun] [Mon] [Tue] [Wed]
│ [ Sat ] [ Sun ] [ Mon ] [ Tue ] [ Wed ]      │  + [Pick date ▾] for future weeks
│ Thu & Fri: Closed (disabled, labelled)       │  closed days visible, non-selectable, aria-disabled
│ Preferred time (16:00–19:30)                 │
│ ┌──────────────────────────────────────────┐ │
│ │ Any time between 16:00 and 19:30     ▼   │ │  default = 'any' (no forced slot guess)
│ └──────────────────────────────────────────┘ │
│ Symptoms or reports (optional)               │
│ ┌──────────────────────────────────────────┐ │
│ │ Briefly tell us your symptoms…           │ │  rows=3, auto-expands, max 1000 chars
│ └──────────────────────────────────────────┘ │
│ [honeypot: website — visually hidden,        │  bots fill it → silently drop with 200
│  tabindex=-1, autocomplete=off]              │
│                                              │
│ ☑ I agree the clinic may contact me by       │  book.consent (44px checkbox hit area)
│   phone/WhatsApp to arrange this visit.      │
│   Confidential. [Privacy & Patient Data]     │
│                                              │
│ ┌──────────────────────────────────────────┐ │
│ │      Send Appointment Request            │ │  52px primary, full width
│ └──────────────────────────────────────────┘ │
│ Prefer to talk now? Call +964 750 357 7951   │  book.callInstead
│                                              │
│ ── What happens next ──                      │
│ ① We review your request & reports note      │
│ ② Clinic calls you to confirm day & time     │
│ ③ Meet Dr. Harman at CMC (Koya St., Erbil)   │
│ ⚠ Not for emergencies. Severe pain/bleeding/ │  book.emergency
│   breathing trouble → nearest ER.            │
└──────────────────────────────────────────────┘

SUCCESS STATE (replaces form in place; focus → H3[tabindex=-1]; role="status")
┌──────────────────────────────────────────────┐
│ ✓ Request received — thank you, Ahmed.       │  book.successTitle
│ Ref: #APT-1042                               │  opaque short reference (not raw DB seq exposure)
│ The clinic team will call +964 750 123 4567  │  book.successBody
│ during clinic hours (Sat–Wed 16:00–19:30     │
│ Iraq time) to confirm your slot.             │
│ ──────────────────────────────────────────── │
│ Requested: Gallstones & Gallbladder          │  book.successSummary
│ Preferred: Saturday · Any time 16:00–19:30   │
│ ──────────────────────────────────────────── │
│ [ ☎ Need us sooner? Call +964 750 357 7951 ] │  book.successUrgent
│ [ Submit another request ]                   │  book.successAnother (fixes mislabeled button)
└──────────────────────────────────────────────┘
```

### Exact field set & justification

| Field | Required? | Keep / Drop | Justification & spec |
|---|---|---|---|
| **Full name** | **Yes** | Keep | Staff need to ask for the right person when calling back and register at CMC reception. `autoComplete="name"`, trim, 2–120 chars, allow Arabic/Kurdish/Latin letters, spaces, `'`/`-`. |
| **Mobile number** | **Yes** | Keep | Primary conversion channel is phone confirmation. `type="tel"`, `inputMode="tel"`, `autoComplete="tel"`, `dir="ltr"`. Normalize Iraqi formats → `+9647XXXXXXXX`. |
| **Reason for visit** (10 services + `"unsure"`) | **Yes** (with escape hatch) | Keep, fix values | Routes patient & sets expectations; `"Not sure yet / general consultation"` prevents abandonment. Submit **stable key** (`gallbladder`, `hernia`, …) + store localized label snapshot if desired — never only the translated string. Prefilled via `?service=` or card tap. |
| **Preferred day / date** | No | Keep (optional, upgraded) | Helps staff offer a slot on first call. Day chips Sat–Wed for this week + native date fallback; Thu/Fri disabled & labelled Closed; past dates blocked against `Asia/Baghdad`. |
| **Preferred time** | No | Keep (default `"any"`) | Defaults to `"Any time 16:00–19:30"`; 30-min slots `16:00`–`19:00` LTR. Removes forced precision when clinic confirms manually anyway. |
| **Symptoms / reports** | No | Keep (3 rows) | Lets doctor prioritize urgent red flags and tells patient whether to bring ultrasound/labs. Max 1000 chars. |
| **Consent to contact** | Yes (checkbox or explicit notice per legal review) | **Add** | Builds trust & documents permission to call/WhatsApp about health care. Link `/privacy`. |
| **City** | — | **DROP** | Adds a 4th required-feeling field with near-zero scheduling value; staff can ask on the confirmation call if needed (diaspora/out-of-town patients mention it in notes). |
| **Email** | — | **DROP** | Clinic confirms by phone; most local patients won't check email; no clinic email exists to send from. |
| **Password / account** | — | **DROP** | Never gate anxious patients behind sign-up. |

### Smart validation & normalization
- **Phone (Iraq):** strip spaces, hyphens, parentheses; accept `07XXXXXXXXX`, `009647XXXXXXXXX`, `+9647XXXXXXXXX`, `9647XXXXXXXXX` where mobile prefix is `73x/74x/75x/76x/77x/78x/79x`:
  - Regex after stripping non-digits except leading `+`: `/^(?:(?:\+|00)?964|0)?7[3-9]\d{8}$/`
  - Normalize to E.164: `+964` + last 10 digits (`7XXXXXXXXX`). Display formatted back as `+964 7XX XXX XXXX`.
  - Validate on **blur** (not every keystroke — never interrupt typing) and on **submit**.
- **Name:** trim; reject empty/<2 chars or digits-only; do **not** over-restrict Unicode letters.
- **Date:** if supplied, must be valid `YYYY-MM-DD`, `>= today in Asia/Baghdad`, weekday ∈ `{Sat,Sun,Mon,Tue,Wed}` (`isClinicOpenOn` already in `src/lib/clinic.ts` — reuse it and add past-date check in GMT+3).
- **Error UX:** summary/live region `role="alert"` at top of form on failed submit + inline `<p id="err-phone">` under offending field; `aria-invalid="true"` + `aria-describedby="help-phone err-phone"`; move focus to first invalid field. Error icon `⚠` + text — never red border alone.
- **Failure UX:** keep **all** entered values on network/500 error; show `err.network` with retry + clickable `tel:` fallback.
- **Spam & abuse protection (layered, frictionless for real patients):**
  1. Honeypot text input `website` (`tabIndex={-1}`, `autoComplete="off"`, `aria-hidden="true"`, hidden offscreen not `display:none`).
  2. Minimum human fill time (`form_rendered_at` timestamp signed/held in state; reject `< 3s` submissions).
  3. Server rate limit: `5 submissions / 10 min / IP` + `3 submissions / 24h / normalized phone` (Upstash Ratelimit or DB-backed sliding window), returns `429` → `err.rateLimited`.
  4. Input length caps + sanitized plain-text storage (React escapes output; enforce max lengths server-side).
  5. Optional Cloudflare Turnstile (invisible/managed) **only** if spam bypasses layers 1–3 — don't add CAPTCHA friction to anxious patients preemptively.

---

# PHASE 5 — UX, ACCESSIBILITY & TRILINGUAL HARDENING

## 5.1 Navigation & booking entry points (every page)

| Entry point | Behavior |
|---|---|
| **Header Book button** | Always visible on all viewports (`44px` mobile / desktop). Links to `/{locale}/book` (or `#book` on Home with smooth scroll + focus moved to form heading). |
| **Sticky mobile bottom bar (`<lg`)** | `[☎ Call Clinic]` + `[Book Appointment]`. Visible after scrolling 120px down on every page **except** while `#book`/`/book` submit button is in view or any text input is focused (avoids iOS/Android virtual-keyboard overlap). Safe-area inset respected. |
| **Hero CTAs** | Primary `Request an Appointment`, secondary `Call +964 750 357 7951`. Hours directly beneath. |
| **Condition cards** | Whole card activates booking with `?service={key}` preselected and scrolls to `#book` (or navigates to `/{locale}/book?service={key}` from subpages). Fire `service_select`. |
| **Doctor/CV page** | Header CTA + bottom CTA band + sticky mobile bar. |
| **WhatsApp floating/button** | Only if clinic confirms WhatsApp on `+964 750 357 7951`: use a **secondary inline button** in Contact/Visit/Booking fallback rather than a third floating bubble colliding with the sticky bottom bar. Prefill localized text (`"Hello, I would like to request an appointment with Dr. Harman."` — flagged NEEDS REVIEW). |
| **Footer** | Call link, Book link, Directions, language switcher. |

## 5.2 Micro-interactions & feedback states
- **Hover:** border/color transitions `150ms`; no parallax or bouncing cards.
- **Focus-visible:** 2px `#22736B` outline + 2px offset on every interactive element (test on porcelain, white, and deep pine — use `#7FD4C7` on pine).
- **Submit loading:** button enters `aria-busy="true"`, label → `book.sending`, spinner `aria-hidden="true"`, duplicate submissions blocked client- and server-side (idempotency key per form instance).
- **Success:** inline confirmation card replaces form; `focus()` heading; `role="status"` polite announcement; URL not changed so Back doesn't resubmit; `POST` → no browser refresh resubmission trap.
- **Open/Closed badge:** updates on page load and every 60s using `Intl.DateTimeFormat("en-US", { timeZone: "Asia/Baghdad", ... })` — never the visitor's device timezone alone.

## 5.3 WCAG 2.2 AA checklist (implementation gate)
- [x] Spec: semantic landmarks `<header> <nav aria-label> <main id="main"> <section aria-labelledby> <footer>`; exactly one `<h1>` per page; no skipped heading levels.
- [ ] Skip link first in DOM (`#main`), visible on focus.
- [ ] `<html lang="en|ar|ku" dir="ltr|rtl">` set **server-side** per `[locale]` (fixes WCAG 3.1.1/3.1.2).
- [ ] Every input has a persistent visible `<label for>`; placeholders are examples only.
- [ ] Errors linked via `aria-describedby` + `aria-invalid`, summarized/announced via `role="alert"`, focus moved to first invalid field; never color-only.
- [ ] Body text ≥16px (`17px` spec); inputs `16px`+ to stop iOS zoom; helper text ≥14–15px.
- [ ] Contrast: text ≥4.5:1 (`#5B6866` lightest text token on light); large text ≥3:1; input borders & focus rings ≥3:1 (WCAG 1.4.11).
- [ ] Tap targets ≥44×44px (WCAG 2.5.8 exceeds 24px minimum): language pills, menu trigger, day chips, checkboxes, footer links, sticky bar buttons.
- [ ] Full keyboard operability: mobile menu opens/closes with Enter/Space/Escape, focus managed; `<details>` native for weekly hours; no keyboard traps.
- [ ] Alt text: portrait `"Dr. Harman Saber Nanekeli, General & Laparoscopic Surgeon"` (localized); clinic photo describes CMC reception/location; decorative flourishes `alt=""` + `aria-hidden`.
- [ ] `prefers-reduced-motion: reduce` disables smooth scroll & transitions.
- [ ] Touch panning/pinch zoom never disabled (`user-scalable=no` forbidden); supports 200% text zoom & 320px reflow without horizontal scroll (WCAG 1.4.10).
- [ ] Authenticated `/admin` + APIs return `401` without session; patient responses `Cache-Control: no-store`.

## 5.4 Mobile-first responsive rules
- `<640px`: single column everywhere; full-width primary/secondary CTAs; sticky bottom bar; 20px gutters; 64px section padding.
- `640–1023px`: 2-col condition/credential grids; header keeps compact Book + menu; sticky bottom bar remains (tablets held in hand benefit too).
- `≥1024px`: full header nav; 12-col max-1200px layouts; sticky bottom bar removed; booking sidebar `position: sticky; top: 96px`.
- **Maps:** never heavy interactive Google Maps iframe on mobile initial load — use a static map preview card (`loading="lazy"`) or address card with a 52px **Get Directions** external button (`https://www.google.com/maps/place/?q=place_id:{VERIFIED_PLACE_ID}`).
- **Long strings:** test 320px width in KU & AR; buttons wrap gracefully to 2 lines with `min-height: 52px` and `padding-block: 12px` instead of truncating labels.

## 5.5 Performance guardrails
- Fonts via `next/font/google` (`display: swap`, preload only used subsets, CSS variables on `<html>`); zero third-party font CSS blocking render.
- LCP portrait AVIF/WebP ≤120KB at 800w mobile (`priority`, `sizes`), below-fold images lazy; target **LCP <2.5s on 4G**, **INP <200ms**, **CLS <0.05**.
- Static prerender `/{locale}` pages (`generateStaticParams`); `force-dynamic` only on authenticated admin & API POSTs.
- No client-side mega-bundle for i18n: load **only** the active locale JSON server-side (current `dict` ships all 3 languages + all CV strings to every browser).
- Enable `@vercel/speed-insights` to monitor real-user Core Web Vitals in Erbil (mobile networks in IQ are the benchmark, not desktop Wi-Fi).

## 5.6 Trilingual & RTL architecture rules (mandatory)

1. **Routing & negotiation (`/en/...`, `/ar/...`, `/ku/...`):**
   - Move routes under `src/app/[locale]/` with `generateStaticParams()` returning `[{ locale: "en" }, { locale: "ar" }, { locale: "ku" }]` and `dynamicParams = false`.
   - Root `/` negotiator: explicit `NEXT_LOCALE` cookie → `Accept-Language` (`ar` → `ar`; `ku`/`ckb` → `ku`) → `en`. Redirects preserve subpath when switching languages (e.g. `/en/doctor` ↔ `/ku/doctor`).
   - `src/app/[locale]/layout.tsx`: `<html lang={locale} dir={dir} className={fontVars}>`; skip link; header/footer providers receive only `messages[locale]`.
   - `generateMetadata({ params })`: localized title/description, `metadataBase`, and:
     ```ts
     alternates: {
       canonical: `/${locale}${path}`,
       languages: { en: `/en${path}`, ar: `/ar${path}`, ku: `/ku${path}`, "x-default": `/en${path}` },
     }
     ```
     Legacy unprefixed anchors/links 301 to `/en` equivalents so existing shares don't break.
2. **Locale JSON storage:** `src/messages/en.json`, `ar.json`, `ku.json` generated from `trilingual-copy-deck.csv` **only after** review status is `APPROVED`. Typed key access (TS type from `en.json`). Zero hardcoded UI copy in `.tsx` components (including `"Inside CMC Private Hospital, Erbil"`, `"Clinic"`, form button resets, admin labels if localized).
3. **CSS logical properties only:**
   - Use `ms-*`/`me-*` (`margin-inline`), `ps-*`/`pe-*` (`padding-inline`), `start-*`/`end-*` (`inset-inline`), `border-s-*`/`border-e-*`, `text-start`/`text-end`, `rounded-s-*`/`rounded-e-*`.
   - Audit & remove every physical `ml-/mr-/pl-/pr-/left-/right-/text-left/text-right/border-l/border-r` in components (currently `SiteClient.tsx` uses `text-right`/`text-left` ternaries and `admin/page.tsx` hardcodes `text-left`).
4. **What mirrors vs. what never mirrors:**
   - **Mirrors:** column order, nav sequence, form field order, text alignment (`start`), back/next arrows & chevrons (`[dir="rtl"] .flip-rtl { transform: scaleX(-1) }`), breadcrumbs.
   - **Never mirrors:** HSN logo/monogram, phone icon, clock icon, map pin/static map, external-link `↗`, numerals, phone numbers, times, DOIs, Latin acronyms.
5. **Bidi isolation:** wrap all Latin/clinical tokens & numbers inside RTL text in `<bdi dir="ltr" className="inline-block tabular-nums">…</bdi>` (or CSS `.ltr { direction: ltr; unicode-bidi: isolate; }`) — e.g. `FICMS-GS`, `CMC`, `+964 750 357 7951`, `16:00 – 19:30`, `ORCID 0009-0005-2460-2297`. This prevents `+` or `–` jumping to the wrong end in RTL.
6. **Forms in RTL:** labels & error text `text-start` (right-aligned visually); grid flows right-to-left; phone input keeps `dir="ltr"` so `+964` is always on the left of the number string.
7. **Hours table:** `<th scope="row">` day on the inline-start (right in RTL), time `<td><bdi dir="ltr">16:00 – 19:30</bdi></td>` on the inline-end.
8. **Invariant facts across all 3 locales:** phone `+964 750 357 7951`, hours `Sat–Wed 16:00 – 19:30 / Thu–Fri Closed`, timezone `GMT+3`, CMC Private Hospital Koya Street Erbil, ORCID `0009-0005-2460-2297`, DOI `10.67440/ahj.vi.2664` — character-for-character identical data values, sourced from one shared constants file (`clinic.ts`).
9. **Strings that cannot be translated literally (flagged in CSV):**
   - *"Keyhole surgery"* → lead with recognized **جراحة المنظار** (AR) / **نەشتەرگەری لاپاراسکۆپی (نازوور)** (KU); gloss as small-incision surgery, never literal "key hole".
   - *"Board-certified"* → **حاصل على البورد العراقي** / **خاوەنی بۆردی عێراقی** (Iraqi Board is the recognized credential in Iraq/KRG, not US "board certified" phrasing).
   - *"Book now"* → **اطلب موعداً / داواکردنی نۆرە** ("Request an appointment"), because confirmation happens by phone — avoids promising an instant confirmed slot.
   - *"Piles"* → **البواسير** (AR, unchanged) / **مایەسیری** (KU — Dr. Harman's approved term, 2026-12-13; «بەواسیر» remains as an SEO search keyword only). Full approved KU card wording: «چارەسەری کێشەکانی کۆم و رێکە، بە شێوازی ئاسایی و بە لەیزەر» / «مایەسیری، ناسور، درزی کۆم، شەقبووونی کۆم، کیسەی مووینە (ناسور)، بە شێوازی نەشتەرگەری ئاسایه و بە لەیزەر».
   - *Name transliteration* → current site `د. هەرمان صابر نانەکەلی` vs brief suggestion `د. هارمان صابر نانەکەلی` / `د. هارمان سابیر نانەکەلی`: **flagged for Dr. Harman's explicit sign-off per script** before shipping.

## 5.7 RTL QA & Trilingual Copy QA sign-off checklists

### RTL QA (verify on iOS Safari + Android Chrome + desktop at 320/390/768/1280px in `/ar` & `/ku`)
- [ ] `<html dir="rtl" lang="ar|ku">` on initial SSR HTML (view-source, not only after JS).
- [ ] Header/nav: logo inline-start, menu/actions inline-end; mobile drawer opens from correct side; Escape & focus return work.
- [ ] Cards & breadcrumbs: order mirrored; arrows flipped; external `↗`, logo, phone/clock/pin icons not flipped.
- [ ] Forms: labels start-aligned; error text aligned; phone field `dir="ltr"` shows `+964 …` correctly; keyboard doesn't hide focused input behind sticky bar (sticky bar hides on focus).
- [ ] Tables (hours): day column inline-start; `16:00 – 19:30` renders LTR without reversed en-dash.
- [ ] Modals/drawers (mobile menu, optional date help): close button inline-end, focus trap/return, body scroll lock.
- [ ] Footer: columns stack/flow RTL; language switcher order `English · العربية · کوردی` intentional and consistent.
- [ ] Sticky CTA bar: equal buttons, safe-area padding on notched iPhones, no horizontal overflow at 320px with longest KU labels.
- [ ] Full booking flow: prefill → blur error → submit → loading → success card (phone, reference, service recap all isolated correctly) → network error preserves inputs.
- [ ] Sorani glyph rendering verified: `ڕ ڵ ێ ۆ ە ڤ گ چ پ ژ` connect properly with zero tofu boxes in headings, buttons, inputs, and badges.

### Trilingual Copy QA (from brief — tracked in `trilingual-copy-deck.csv`)
- [ ] All copy written/verified by native EN, AR, KU-Sorani reviewers with medical literacy — **currently PENDING: all new AR/KU strings marked `NEEDS REVIEW`**.
- [ ] Recognized local medical terms used, paired with English clinical terms where standard in Kurdistan.
- [ ] Doctor's AR & KU name transliteration confirmed by clinic (`هەرمان` vs `هارمان`; `صابر` vs `سابیر`).
- [ ] Credentials and publication title verbatim official form (Transplant = in progress, never completed).
- [ ] Phone, address facts, hours, timezone, and email (none) identical across all 3 locales.
- [ ] Zero mixed-language UI strings on any page (automated lint/test scanning rendered AR/KU DOM for unexpected Latin runs outside allowlisted `.ltr` tokens).
- [ ] AR/Sorani: no justified text, no negative letter-spacing, no all-caps, line-height ≥1.7, glyphs verified on iOS + Android.
- [ ] Numbers/times Western `0–9`, LTR-isolated inside RTL.
- [ ] All 128 strings logged in 3-column CSV; all `NEEDS REVIEW` flags resolved before production merge.
- [ ] Sign-off table completed: Reviewer name / language / medical literacy / date / scope.

## 5.8 Analytics & KPI measurement plan

Use `@vercel/analytics` (`track()`) + `@vercel/speed-insights`. **Privacy rule:** never send name, phone, free-text symptoms, or reference IDs to analytics — only locale, page path, stable service key, and slot bucket.

| Event | Properties (no PII) | When fired |
|---|---|---|
| `cta_click` | `{ placement: header \| hero \| sticky_bar \| footer \| cv_band, action: book \| call \| whatsapp \| directions, locale }` | Every primary/secondary CTA tap |
| `language_switch` | `{ from, to, path }` | Locale switcher change |
| `service_select` | `{ service_key, source: home_tile \| services_page \| condition_page, locale }` | Condition card → booking prefill |
| `booking_form_start` | `{ locale, prefilled_service: string \| "none" }` | First interaction with any booking field (once per session per form) |
| `booking_field_complete` / `booking_field_error` | `{ field: name \| phone \| service \| day \| time \| notes, error_code? }` | On blur (drives drop-off funnel; no field values!) |
| `booking_submit` | `{ locale, service_key, has_day, has_time, has_notes }` | Submit attempt |
| `booking_success` | `{ locale, service_key, time_to_submit_ms_bucket }` | HTTP 201 from `/api/appointments` |
| `booking_error` | `{ locale, error_code: network \| server \| closed_day \| invalid_date \| rate_limited \| validation }` | Failed submit |
| `call_tap` | `{ placement, clinic_open: boolean }` | `tel:+9647503577951` click |
| `scroll_depth` | `{ depth: 25 \| 50 \| 75 \| 100, locale }` | Once per threshold per pageview |

**KPI dashboard (weekly, segmented by locale & mobile/desktop):**
1. **Booking conversion rate** = `booking_success` / unique `/book` + Home sessions (primary KPI; establish 2-week baseline, target **+30–50% relative lift** after IA + sticky bar + prefill).
2. **Form completion rate** = `booking_success` / `booking_form_start` (target **≥70%**).
3. **Field drop-off & error rate** per field (phone format errors should fall after normalization/helper example).
4. **Call CTR** = `call_tap` / sessions (track separately — calls are a *success*, not a form abandonment).
5. **Total contact rate** = (`booking_success` + `call_tap` + `whatsapp_tap`) / sessions.
6. **Service-match engagement** = `service_select` / Home sessions; top requested `service_key` (feeds real demand ranking & condition-page roadmap).
7. **Language distribution & switch rate** (high switch-away rate from auto-detected locale signals bad detection).
8. **Mobile bounce / engagement & CWV:** LCP <2.5s, INP <200ms, CLS <0.1 at p75 for IQ mobile users.
9. **Operational quality (from `/admin`):** % requests called back within target window; % requests converted to attended consultation (manual weekly tally).

---

# PHASE 6 — DELIVERABLES & DEVELOPER HANDOFF

## 6.1 Executive summary
This redesign turns an accurate but template-like single-page site into a calm, trustworthy, mobile-first trilingual surgical practice experience. Today, a patient on a phone must scroll past a long biography and the entire ORCID CV before discovering whether Dr. Harman treats their condition, while broken hero/clinic images, missing labels, hardcoded English metadata in RTL, absent mobile Call/Book persistence, and an unauthenticated admin/API endpoint undermine trust. The new architecture puts the 5-second essentials (who, what, CMC Erbil, Sat–Wed hours, Book/Call) up front, moves **Find your condition** ahead of the biography with one-tap booking prefill and an explicit *"Not sure what you need?"* path, condenses credentials on Home into three verified seals linked to a full `/{locale}/doctor` CV page, replaces competing forms with one grouped ≤60-second booking flow backed by honest phone-confirmation microcopy, and locks down patient data before public growth.

## 6.2 Prioritized action plan

### Quick Wins (≤1 day) — ship first, no unreviewed translation risk
1. **[BLOCKER] Secure patient data:** require auth on `/admin`, `GET /api/appointments`, `GET /api/messages`; return `401`; `no-store` + `noindex`.
2. **[BLOCKER] Fix broken visuals & public access:** confirm Vercel Authentication is off for public production; remove/replace 404 `hero.jpg` & `clinic.jpg` (graceful typographic/portrait layout until real photos supplied); fix `metadataBase` + valid OG image.
3. **Fix Contact form false success:** check `res.ok` + `try/catch`; preserve input on failure; show Call fallback.
4. **Accessibility pass on current page:** visible `<label>`s, `autoComplete`/`inputMode="tel"`, `role="alert"` errors, replace `text-slate-400` on "Closed" with `#445250`, raise language pills & icon links to 44px, fix success reset button label, remove hardcoded English strings in AR/KU, persist language in cookie + update `<html lang/dir>`.
5. **Booking hardening:** drop City (or mark clearly optional), block past dates in `Asia/Baghdad`, submit stable `serviceKey`, add honeypot + min-fill-time + IP/phone rate limit, add consent + emergency copy (EN exact now; AR/KU after native check).
6. **Mobile sticky Call/Book bar** (`<lg`, keyboard-aware) + accessible mobile menu.
7. **Reorder Home sections:** Hero → Trust strip → Conditions → Surgeon summary → Visit → Booking (collapse full CV into 3 seals + link, even before `/doctor` route exists).

### Medium (≤1 week)
1. Migrate to `src/app/[locale]/` (`en`, `ar`, `ku`) with root negotiation, cookie persistence, per-locale `<html lang dir>`, `hreflang` + `x-default`, and legacy redirects.
2. Move copy to `src/messages/{en,ar,ku}.json`; generate from approved CSV; convert all spacing/alignment to CSS logical properties; add `<bdi dir="ltr">` isolation helper.
3. Implement **CMC Calm Authority** tokens in Tailwind v4 `@theme` + `next/font` (`Source Serif 4`, `Inter`, `Noto Naskh Arabic`, `Noto Sans Arabic`) + Sorani glyph test page.
4. Build `/{locale}/doctor` (full ORCID CV + academic name note), `/{locale}/services`, `/{locale}/book` (with `?service=` prefill & day chips), `/{locale}/contact`, `/{locale}/privacy`.
5. Add live Open/Closed status in `Asia/Baghdad` + verified Google Maps `place_id` + clinic floor/reception instructions.
6. Native-speaker medical review of all 128 CSV rows (Dr. Harman + staff reviewer) → mark `APPROVED` → real iOS Safari & Android Chrome RTL QA pass.
7. Instrument `@vercel/analytics` + `@vercel/speed-insights` privacy-safe events & KPI baseline.

### Strategic (1 month+)
1. Commission/obtain real portrait & CMC photography; finalize HSN seal & custom domain (e.g., `drharman…` clinic domain — confirm ownership before DNS changes).
2. Launch top 5 condition landing pages (`gallbladder`, `hernia`, `laser-proctology`, `thyroid`, `breast-lumps`) with Dr.-reviewed medical content, red-flag boxes & visible FAQs; next 5 after reviewing demand data.
3. Add WhatsApp deep-link prefill if clinic enables business WhatsApp on `+964 750 357 7951`; optional SMS/WhatsApp confirmation notifications to staff on new request.
4. A/B test hero CTA wording & day-chip default once traffic supports significance; review KPI dashboard monthly against case mix.

## 6.3 Copy-paste design system — Tailwind CSS v4 (`src/app/globals.css`)

```css
@import "tailwindcss";

@theme {
  /* CMC Calm Authority — see docs/ux-redesign/design-tokens.json */
  --color-canvas: #f8f7f4;
  --color-surface: #ffffff;
  --color-subtle: #eff3f1;
  --color-pine-950: #0e2a28;
  --color-pine-900: #0b3b38;
  --color-pine-800: #0f4c48; /* primary */
  --color-pine-700: #175c55; /* links on light */
  --color-pine-500: #22736b; /* focus ring */
  --color-pine-100: #d7eae5;
  --color-pine-50: #eff6f4;

  --color-ink: #14201f;
  --color-ink-2: #445250;   /* 7.4:1 on canvas — replaces slate-400 */
  --color-ink-3: #5b6866;   /* lightest permitted body text on canvas */
  --color-on-dark: #f5f8f7;
  --color-on-dark-2: #bccdc9;

  --color-seal: #8a5a16;
  --color-seal-bg: #fbf5e9;
  --color-line: #d8e0dd;
  --color-line-input: #8a9995; /* 3:1 non-text contrast */

  --color-danger: #b42318;
  --color-danger-bg: #fef3f2;
  --color-ok: #157347;
  --color-ok-bg: #ecfdf3;
  --color-warn: #92400e;
  --color-warn-bg: #fffbeb;

  --font-serif-en: var(--font-source-serif), "Iowan Old Style", Georgia, serif;
  --font-sans-en: var(--font-inter), system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-serif-rtl: var(--font-noto-naskh), "Noto Kufi Arabic", "Geeza Pro", Tahoma, serif;
  --font-sans-rtl: var(--font-noto-sans-arabic), "Noto Kufi Arabic", "Segoe UI", Tahoma, sans-serif;

  --radius-card: 1rem;
  --shadow-card: 0 1px 2px rgb(14 42 40 / 0.04), 0 4px 16px rgb(14 42 40 / 0.04);
  --shadow-elevated: 0 8px 30px rgb(14 42 40 / 0.10);
}

@layer base {
  html {
    background: var(--color-canvas);
    color: var(--color-ink);
    font-family: var(--font-sans-en);
    font-size: 17px;
    line-height: 1.65;
    -webkit-text-size-adjust: 100%;
  }
  html[dir="rtl"] {
    font-family: var(--font-sans-rtl);
    line-height: 1.85;
    letter-spacing: 0;
  }
  h1, h2 {
    font-family: var(--font-serif-en);
    font-weight: 600;
    text-wrap: balance;
  }
  html[dir="rtl"] h1, html[dir="rtl"] h2 {
    font-family: var(--font-serif-rtl);
    line-height: 1.5;
    letter-spacing: 0;
    text-transform: none;
    text-wrap: pretty;
  }
  h3, h4 { font-weight: 600; }
  html[dir="rtl"] :is(h1, h2, h3, h4, p, li, label, button) { letter-spacing: 0; }
  html[dir="rtl"] .eyebrow { text-transform: none; letter-spacing: 0; line-height: 1.7; }
  p, li { overflow-wrap: break-word; }
  section[id] { scroll-margin-top: 88px; }

  :focus-visible {
    outline: 2px solid var(--color-pine-500);
    outline-offset: 2px;
  }
  .bg-pine-950 :focus-visible, footer :focus-visible {
    outline-color: #7fd4c7;
  }
  input, select, textarea { font-size: 1rem; min-height: 52px; }
  textarea { min-height: 96px; }

  @media (prefers-reduced-motion: no-preference) {
    html { scroll-behavior: smooth; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
}

@layer utilities {
  /* Wrap phone numbers, times, DOIs and Latin acronyms inside RTL prose */
  .ltr-isolate {
    direction: ltr;
    unicode-bidi: isolate;
    font-variant-numeric: tabular-nums;
  }
  .flip-rtl { transition: transform 150ms cubic-bezier(0.2, 0, 0, 1); }
  [dir="rtl"] .flip-rtl { transform: scaleX(-1); }
  .tap-target { min-inline-size: 44px; min-block-size: 44px; }
  .pb-safe-sticky {
    padding-block-end: calc(84px + env(safe-area-inset-bottom));
  }
  @media (min-width: 1024px) {
    .pb-safe-sticky { padding-block-end: 0; }
  }
}
```

### `next/font` wiring (`src/app/[locale]/layout.tsx`)
```tsx
import { Inter, Noto_Naskh_Arabic, Noto_Sans_Arabic, Source_Serif_4 } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-source-serif", display: "swap" });
const notoNaskh = Noto_Naskh_Arabic({ subsets: ["arabic"], weight: ["500", "600", "700"], variable: "--font-noto-naskh", display: "swap" });
const notoSansArabic = Noto_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-noto-sans-arabic", display: "swap" });

// <html lang={locale} dir={locale === "en" ? "ltr" : "rtl"}
//       className={`${inter.variable} ${sourceSerif.variable} ${notoNaskh.variable} ${notoSansArabic.variable}`}>
```

### API validation contract (`POST /api/appointments`)
```ts
// Server-enforced schema (zod or manual equivalent)
{
  fullName: string;             // trim, 2..120
  phone: string;                // normalized to ^\+9647[3-9]\d{8}$
  serviceKey: ServiceKey | "unsure"; // stable enum, never localized text as key
  preferredDate?: string;       // YYYY-MM-DD, >= today(Asia/Baghdad), isClinicOpenOn() === true
  preferredTime?: "any" | "16:00" | "16:30" | "17:00" | "17:30" | "18:00" | "18:30" | "19:00";
  notes?: string;               // max 1000
  language: "en" | "ar" | "ku";
  consent: true;                // must be true
  website?: "";                 // honeypot — if non-empty, drop silently
  startedAt: number;            // reject < 3000ms since form render
  idempotencyKey: string;       // uuid per form instance — prevents double inserts
}
// Responses: 201 { ok: true, reference: "APT-XXXX" } (GET requires admin auth -> 401 otherwise)
// 400 { error: "validation", fieldErrors: { phone?: "phoneInvalid", preferredDate?: "closedDay" | "pastDate" } }
// 429 { error: "rateLimited" } | 500 { error: "serverError" }
```
*DB migration note:* add nullable `service_key`, `reference_code` (unique), `idempotency_key` (unique), `consent_at` columns via Drizzle migration; backfill existing rows safely. Do not expose raw sequential patient IDs in confirmation URLs.

## 6.4 Before / after rationale tied to the 6 criteria

| Criterion | Before (live `2a0bcfe`) | After (this spec) | Why it wins for Erbil patients |
|---|---|---|---|
| **1. Conclusive** | Services below CV; two competing forms; no mobile sticky CTA; Contact lies on error. | Hero Book/Call + persistent mobile bar; Conditions 2nd with 1-tap prefill; single grouped ≤60s form; honest confirmation + Call fallback. | Anxious mobile users move from symptom → trust → request with zero hunting or dead ends. |
| **2. Eye-catching** | 404 hero & clinic images; generic `H` box; default sans everywhere; broken OG share card. | CMC Calm Authority: porcelain + deep pine + editorial serif/Naskh + real portrait + brass board seals + valid OG card. | Looks like an established consultant's practice on WhatsApp shares and first load, not an unfinished template. |
| **3. Well-organized** | Hero → Bio → 17-item CV → 10 flat services → Hours → 2 forms; no mobile nav. | Home: Hero → Trust → Conditions → Surgeon summary → Visit → Book; full CV on `/doctor`; locale routes + mobile menu. | Task order matches patient psychology (problem first, proof second, logistics third, action always near). |
| **4. Perfectly designed** | Ad-hoc utilities; no tokens; header crowding risk; physical L/R classes mixed with RTL. | Token-driven Tailwind v4 `@theme`, 8pt rhythm, logical properties only, per-script type scale, 44px+ targets. | Pixel-consistent across breakpoints and mirrored cleanly without one-off `rtl ?` hacks. |
| **5. Easy on the eyes** | Acronym string repeated 3×; 130-word bio block; 12px captions; stark white/slate. | Acronyms shown once per page + 3 plain-gloss seals; shorter Home bio; 15px min captions; warm porcelain canvas. | Lower cognitive load and night-time glare; credentials reassure instead of overwhelming. |
| **6. Easy to use (AA)** | `<html lang="en">` always; placeholder labels; 2.56:1 "Closed"; 28px pills; unauthenticated PHI; no rate limit. | SSR `lang`/`dir`; real labels + autofill; AAA text contrast; 44–52px targets; locked-down admin/API; layered spam defense; native + device gate. | Safe for patients' data and usable by older relatives, screen-reader users, and one-handed phone users alike. |

---

## Sign-off record template (complete before production release)

| Check | Owner | Status | Date / evidence |
|---|---|---|---|
| `/admin` & GET APIs require auth (401 verified) | Dev | Pending | |
| Real photos / 404s resolved + public Vercel access confirmed | Dev + Clinic | Pending | |
| EN medical & conversion copy review | Dr. Harman | Pending | |
| AR native medical grammar + terminology + name spelling (`هەرمان`/`هارمان`) | Native AR medical reviewer | Pending — all AR strings `NEEDS REVIEW` | |
| KU-Sorani native medical grammar + terminology + name spelling (`صابر`/`سابیر`) | Dr. Harman / native KU medical reviewer | Pending — all KU strings `NEEDS REVIEW` | |
| Sorani glyphs `ڕ ڵ ێ ۆ ە` + Arabic diacritics on iOS Safari & Android Chrome | QA on physical devices | Pending | |
| Full RTL QA checklist (nav, cards, forms, tables, modals, footer, sticky bar, booking flow) | QA | Pending | |
| Privacy policy & consent wording approved | Clinic | Pending | |
| WhatsApp number & surgery hospital(s) confirmed | Clinic | Pending | |
