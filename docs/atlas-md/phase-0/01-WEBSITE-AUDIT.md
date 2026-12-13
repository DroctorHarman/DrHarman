# 01 — WEBSITE AUDIT · dr-harman.vercel.app

**Audit date:** 2026-12-13 · **Method:** live-page fetch + full source review of `main` @ `194e879`
+ Vercel project inspection (`prj_IEjrICf2l3cRUbA32cX3I6e88xH6`, Hobby, Node 24, root
`drharmanclinic-premium-landing-page`) + open-PR review (#9, #10).

**Headline:** the foundation is unusually strong for a private-practice site in Iraq —
trilingual, schema-rich, accessible, conversion-oriented. The gap is no longer *quality of
the site*; it is **content surface area** (one page + 2 pending guides vs. a specialty
content universe) and **lead-response automation** (bookings land in a database nobody is
pinged about). Both are fixable inside the 60-minute plan (doc 02).

---

## A. TECHNICAL AUDIT

| Item | Verdict | Evidence |
|---|---|---|
| Core Web Vitals | ✅ Good (projected) | 56 KB single JPEG served via `next/image`; **system font stack — zero webfont LCP risk**; static locale shells + client islands; no third-party scripts at all |
| Mobile-first | ✅ | Sticky mobile CTA bar (Call · WhatsApp · Book), sticky header, 44px+ touch targets, `pb-safe-sticky` |
| Images | ✅ | `public/images/dr-harman-portrait.jpg` (56 KB) auto-optimized to WebP/AVIF at the CDN by `next/image` |
| Deployment (Vercel) | ✅ | Production = `main`, preview deploys per PR, region `iad1`, Web Analytics + Speed Insights provisioned (Speed Insights still shows no data — needs a traffic check) |
| Sitemap / robots / canonical | ✅ | `src/app/sitemap.ts` (3 locales, hreflang alternates), `robots.ts` (admin/api disallowed), canonical per locale |
| hreflang (en / ku-Sorani / ar) | ✅ | `hreflangLanguages()` — `en`, `ku`, `ar`, `x-default → /` with cookie + Accept-Language redirect (`src/proxy.ts`) |
| Schema.org | ✅ rich graph | `buildJsonLd()`: Hospital, MedicalClinic, Physician+Person, 10× MedicalProcedure, EducationalOccupationalCredential, ScholarlyArticle (DOI), WebSite, WebPage. PR #9 adds MedicalCondition / MedicalWebPage / FAQPage / BreadcrumbList per guide |
| Accessibility | ✅ strong | semantic labels, aria-invalid/describedby error flows, focus management, RTL correctness, contrast tokens (brand QA matrix in PR #9) |
| Security headers | 🔶 **pending** | `next.config.ts` is empty on `main`; **PR #10 ships CSP, HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy** |
| Abuse protection | 🔶 partial | Honeypot + timing bot guard + 3-per-phone/24h cap exist; PR #10 adds body-size + content-type guards + per-IP throttle + 90-day booking horizon |
| SSL / admin auth | ✅ | HTTPS, session cookie auth on `/admin`, PR #10 adds IP-safe login + secret hygiene warnings |
| Privacy / consent | 🔶 | Booking consent checkbox ✅, no-PHI analytics policy ✅ (documented in `analytics.ts`), **no dedicated `/privacy` page, no cookie-consent layer** (needed before ad pixels) |
| Tests / CI | 🔶 **pending** | PR #10 ships vitest suite + GitHub Actions CI + dependabot |
| Error handling | 🔶 **pending** | PR #10 ships `error.tsx` / `not-found.tsx` |

## B. CONTENT AUDIT

**Live today (one page, 3 locales):** hero + credentials strip + 10 service cards + CV/appointments
+ ORCID-verified bio + clinic hours + booking + message form + qualifications wall + publication
(10.67440/ahj.vi.2664) + footer. Accurate, compliant, patient-usable.

**Pending merge (PR #9):** trilingual condition guides `/gallbladder` and `/bariatric` with
red-flag panels, FAQPage, breadcrumbs, booking preselection. **2 of ~12 needed.**

| Gap | Severity | Notes |
|---|---|---|
| Condition/procedure hubs: hernia, colorectal & laser proctology, thyroid/parathyroid, breast, GI & oncologic, HPB (gallstones→bile duct/liver/pancreas), wound/skin | 🔴 high | These are the SEO + patient-intent universe; each earns a trilingual guide like PR #9's pattern |
| Patient-journey page (before → workup → surgery → recovery → follow-up) | 🟠 med | Mandate's most-shared patient asset; kills pre-op anxiety, earns backlinks |
| Standalone Publications & Research page (ORCID + DOI + future work) | 🟠 med | Authority anchor for media, conferences, referrals |
| Privacy policy page (legal sign-off required) | 🟠 med | Required before Meta Pixel / GA4 / ads |
| Blog engine (Article schema, 1,200–1,800 words, 3×/week) | 🔴 high | Zero content velocity today; competitors (Turkey/India medical tourism) publish constantly |
| Bilingual parity flagging | 🟡 low | Guides are trilingual at birth (PR #9 pattern) — keep the rule: **no EN-only page ships** |
| Webinar/replay pages, lead magnets (quiz/checker) | 🟠 med | Funnel layer — see docs 05 |

## C. CONVERSION AUDIT

| Item | Verdict | Evidence / fix |
|---|---|---|
| Primary CTA above fold + sticky mobile | ✅ | Header, hero, `StickyMobileCta` (Call/WhatsApp/Book) |
| One-tap WhatsApp with pre-filled message | ✅ | `wa.me/9647503577951` deep links, tracked `whatsapp_tap` |
| Form friction | ✅ low | name, phone (normalized, +964 default), service dropdown (10), date limited to clinic days, time slots, notes, consent; server-validated |
| **Speed-to-lead (the 60 seconds after submit)** | 🔴 **broken** | `POST /api/appointments` writes to Postgres and returns `APT-####` — **no notification fires**. The clinic learns of a booking only when someone opens `/admin`. Fix: instant alert webhook (WhatsApp/Telegram/email) + SLA timers — item 2 of the 60-min plan |
| Trust signals | ✅ | ORCID verification line, DOI publication, Google Reviews link, CMC affiliation, credentials strip |
| Emergency disclaimer | 🟡 partial | Present at booking + footer; mandate wants a **top-of-page banner** on every route |
| Lead magnet / soft conversion for not-ready visitors | 🔴 missing | "Not sure yet" visitors only get a form; add bariatric quiz + symptom-level checkers (doc 05) |
| Newsletter / WhatsApp opt-in capture | 🔴 missing | No owned audience being built from traffic |

## D. SEO AUDIT

- **Local SEO:** NAP consistent (CMC, Koya Street, Erbil, +964 750 357 7951) across schema,
  site, GBP link present (`share.google/Z4LCv21y8dwWzAICk`). Action: weekly GBP posts + Q&A
  seeding + review responses (REVIEW-HARVESTER).
- **Keyword headroom:** "gallstones surgery Erbil", "hernia repair Kurdistan", "sleeve
  gastrectomy Iraq", "laser hemorrhoid Erbil", "laparoscopic surgeon Erbil" — the site has
  domain authority potential (333K-follower social footprint, ORCID, DOI) but **~3 indexable
  pages**. Each new trilingual guide compounds.
- **Backlinks to earn:** CMC hospital site, ORCID, DOI journal, Kurdistan medical
  directories, syndication of webinar/press.
- **Indexing:** GSC verified (meta + HTML file) ✅. **IndexNow + Bing Webmaster not wired** —
  quick win in the sprint.
- **Competitors:** Turkey/India medical-tourism content farms and other Erbil surgeons are
  thin on trustworthy multilingual content — first-mover advantage in Sorani is real.

## VERDICT

**Site quality: 8.5/10. Growth engine: 2/10.** Ship the pending PRs, fix speed-to-lead,
then win on content volume + funnels + YouTube (docs 03–06). No full rebuild needed —
**modify in place** (justification in doc 02).
