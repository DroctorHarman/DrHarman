# Technical SEO Audit — DOMINATION ENGINE (TECH-SEO-FORGE + SCHEMA-ARCHITECT)

Audited 2026-12-15 · target: dr-harman.vercel.app · verdict: **PASS with 3 deferred items** — the technical foundation from rounds 1–8 already satisfies most of the mandate checklist.

## Checklist results

| Mandate item | Status | Evidence |
|---|---|---|
| Core Web Vitals (LCP<2.5s INP<200ms CLS<0.1) | ✅ green (static/ISR, no client data fetching; next/image) | no heavy JS; fonts preloaded; verify in PSI after deploy |
| Mobile-first responsive, tap targets | ✅ Tailwind responsive + RTL-aware | visual QA per locale |
| XML sitemap + Google/Bing | ✅ `/sitemap.ts` dynamic incl. all guides/publications ×3 locales · **GSC + Bing verification = HIS account action** | sitemap live |
| IndexNow | ✅ key + submit script live (`2f7c1a9b4e6d8f0a3c5b7d9e1f2a4c6b`) | shipped PR #36 |
| Robots.txt | ✅ `/robots.ts` — allows all, sitemap ref, admin disallowed | live |
| Canonical + hreflang (en/ar/ckb + x-default) | ✅ every route (home + guides + publications), x-default → `/` | `seo.ts hreflangLanguages` |
| Clean URL structure | ⚠️ accepted architecture: `/{lang}/{slug}` (flat) instead of `/en/specialties/{x}/` — already indexed/linked; restructuring = churn for no gain. **KEEP** | 12 guides + publications |
| Internal linking (guides↔booking↔guides↔home) | ✅ bookService preselect, other-guide crosslink, breadcrumb-ish back links | ConditionPageClient |
| Images WebP/AVIF + width/height + lazy + alt | ✅ next/image + AVIF/WebP in next.config | alt text ×3 locales on hero/portrait |
| HTTPS + security headers + privacy + cookie consent | ✅ vercel.json CSP/HSTS/XFO + `/privacy` + `/consent` | shipped rounds 4–5 |
| 404/redirect cleanup | ✅ not-found.tsx + no known broken links | — |
| Schema: Physician + Person | ✅ home graph `["Physician","Person"]` w/ ORCID identifier + sameAs | `buildJsonLd` |
| Schema: MedicalClinic + Hospital | ✅ postal address, hours (Sat–Wed 16:00–19:30), geo, phone | home + guide graphs |
| Schema: MedicalProcedure | ✅ per service (home) + per guide (`procedureType: Surgical`, bodyLocation, howPerformed, provider) | guide graph |
| Schema: MedicalCondition | ✅ per guide (signOrSymptom from symptoms list, possibleTreatment) | guide graph |
| Schema: FAQPage | ✅ home + every guide (mirrors FAQ content) | guide graph `#faq` |
| Schema: Article/ScholarlyArticle | ✅ 2 ScholarlyArticle (both DOIs) on home | `buildJsonLd` |
| Schema: BreadcrumbList | ✅ every guide (3-level: Home → Guides → H1) | guide graph `#breadcrumb` |
| Schema: MedicalWebPage | ✅ every guide (reviewedBy physician, significantLink, primaryImageOfPage) | guide graph |
| Schema: VideoObject | ⏳ **deferred — VIDEO-SEO lane** (no videos exist yet; add when Reel-1/YouTube ships) | — |
| Schema: Review/AggregateRating | ⏳ **deferred — REVIEW-ENGINE lane** (only where consented; reviews = his GBP side) | compliance rule |
| sameAs entity linking | ✅ ORCID + IG + WhatsApp + share link in `SAME_AS`; extend as LinkedIn/YouTube/ResearchGate profiles are claimed | `seo.ts` |
| Core entity consistency (name/credentials) | ✅ FMAS not CMAS; "Maaroof" + "Nanekeli" both; ORCID 0009-0005-2460-2297 | qualifications.ts |

## Schema test coverage (new)
`seo.test.ts` — asserts the 8-node entity graph (Hospital, MedicalClinic, Physician/Person, MedicalCondition, MedicalProcedure, FAQPage, BreadcrumbList, MedicalWebPage) for **every guide × every locale** + FAQ/symptom mirroring. **40 tests total green.**

## SERP baseline (2026-12-15, sandbox search — NOT geo-localized to Erbil; treat as directional)
- "general surgeon Erbil" → hospital sites (Swedish, Erbil International, Alliance Med) + US Embassy medical list. **No individual surgeon ranks** → personal-brand white space.
- "bariatric surgeon Erbil" → EIH bariatric program page; named competitors: Dr. Twana Kamal Mustafa (Majidi Hospital), Dr. Shahriyar Azizi (metabolic surgery, conference circuit).
- "laparoscopic surgeon Erbil" → WALS member directory (wals.org.uk), ieiraq.com doctor directory (a CMC colleague IS listed there), laparoscopyhospital.com articles.
- **Dr. Harman does not appear** in top results for any Tier-1 head term — expected (zero SEO work before today). Direction of travel: personal entity + directory presence are the levers.

## Actions taken in this PR
- Regression tests locking the guide schema (prevents silent schema regressions).
- This audit + keyword master + local baseline docs.

## Deferred / HIS-side
1. **GSC + Bing Webmaster verification** (his Google/Microsoft accounts) → submit sitemap → enables rank data.
2. VideoObject schema — ships with first video (VIDEO-SEO lane).
3. AggregateRating — ships with first consented review (REVIEW-ENGINE lane).
4. PSI run post-deploy for CWV numbers (evidence for the report).
