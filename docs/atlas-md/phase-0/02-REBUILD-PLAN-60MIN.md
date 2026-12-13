# 02 — THE 60-MINUTE GROWTH SPRINT (REBUILD/MODIFY PLAN)

**Decision taken:** *modify in place*, not full rebuild. The live site already runs the
mandate's "premium medical-authority template" (Next.js + Tailwind, trilingual, schema-rich).
A teardown would destroy shipped SEO equity for zero gain. A full visual-refresh variant
remains available on request ("ATLAS, rebuild: [direction]") using `docs/ux-redesign/design-tokens.json`.

Everything below is mapped to real files and real PRs. Items already built are marked —
the sprint **lands and extends**, it does not re-do.

---

## MINUTES 0–10 — LAND + PROTECT (ship immediately)

| # | Task | State | Detail |
|---|---|---|---|
| 1 | Merge PR #10 (hardening) then PR #9 (guides + brand kit) | 🔶 built | `gh pr merge 10 --merge`, then `gh pr merge 9 --merge`. Order matters: #10 touches `sitemap/seo/proxy` shared files. Preview deployments already verified READY |
| 2 | **Instant lead alert** on new appointment | ❌ new | Fire-and-forget webhook after `INSERT` in `src/app/api/appointments/route.ts` → env `LEAD_WEBHOOK_URL` (Make/n8n/GHL/Telegram). Message: reference, service, preferred slot, phone, language — **no symptom notes in the ping** (PHI minimization). Failure must never block the booking |
| 3 | Emergency disclaimer → top banner on every route | ❌ new | One line in `SiteClient` header region + i18n keys ×3 (flagged `MT + human review` for AR/KU per house rule) |
| 4 | IndexNow endpoint + Bing Webmaster submit | ❌ new | `src/app/api/indexnow/route.ts` (static key file in `public/`), ping on deploy |
| 5 | Consent-gated analytics foundation | ❌ new | `next/script` slots behind `NEXT_PUBLIC_META_PIXEL_ID` / `NEXT_PUBLIC_GA4_ID` env flags + first-visit consent bar (no cookies set until accept — GDPR-adjacent best practice) |

## MINUTES 10–30 — HIGH-IMPACT CONTENT + CONVERSION

| # | Task | Detail |
|---|---|---|
| 6 | Homepage FAQ block + FAQPage schema | 8 compliant, symptom-level Q&As (never diagnostic), EN/KU/AR, `FAQPage` JSON-LD appended to `buildJsonLd()` |
| 7 | Condition guides batch 2 (pattern of PR #9 `ConditionPageClient`) | Hernia repair · Colorectal & laser proctology (piles/fissure/fistula) — full trilingual, red-flag panel, MedicalCondition + FAQPage + BreadcrumbList, booking preselect `?service=…#book` |
| 8 | Condition guides batch 3 (stubs acceptable at 300+ words) | Thyroid & parathyroid · Breast · GI & oncologic — same pattern; HPB + transplant wording reviewed line-by-line (fellowship-in-progress language) |
| 9 | Trust strip upgrade | Add FMAS · DMAS · FLBS · FGIE · 15+ years · ORCID to the hero credential row (partially present — normalize across locales) |
| 10 | WhatsApp intake template | Pre-filled message already exists; extend with concern template: "Hello, I'd like to book with Dr. Harman. My concern is: ___" |

## MINUTES 30–50 — AUTHORITY LAYER

| # | Task | Detail |
|---|---|---|
| 11 | `/[lang]/journey` — Patient Journey page | consult → workup → surgery → recovery → follow-up; the single most linkable patient asset |
| 12 | `/[lang]/publications` — Research page | ORCID + DOI 10.67440/ahj.vi.2664 + "research in progress" slot for the transplant fellowship output |
| 13 | `/[lang]/privacy` — Privacy & data page | Clinic-legal sign-off flagged; required before pixel/ads activation |
| 14 | Newsletter/WhatsApp opt-in strip | "Surgical tips in your language, once a week" — email + WhatsApp opt-in (double confirmation), feeds EMAIL-MAESTRO |

## MINUTES 50–60 — LAUNCH & VERIFY

| # | Task | Detail |
|---|---|---|
| 15 | Merge → production deploy → cache purge | Vercel prod = `main`; PR previews give pre-merge verification |
| 16 | Verify | sitemap re-fetch in GSC, IndexNow ping, JSON-LD rich-result test, Lighthouse mobile pass, `typecheck` + vitest green (PR #10 CI) |
| 17 | One-page "What changed" report | Delivered to this folder + Friday one-pager |

## NOT IN THIS SPRINT (queued behind the decision sheet)

Ad accounts, WhatsApp Business API, CRM import, webinar platform, YouTube uploads —
these need Dr. Harman's accounts/budget (doc 09). The website half is agent-executable
end-to-end; the distribution half starts the hour he says GO with a stack choice.

## ACCEPTANCE CRITERIA (every sprint, always)

- `npm run typecheck` + `npm run lint` + vitest green
- Every new page in `sitemap.ts` with hreflang alternates, self-canonical
- Every new symptom-level page: emergency disclaimer + no-diagnosis wording + FAQPage
- Every new AR/KU string tagged `NEEDS DOCTOR REVIEW` in the copy deck until signed off
- No PHI in analytics events (existing `analytics.ts` policy is the law of the land)
