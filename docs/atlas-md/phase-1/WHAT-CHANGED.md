# PHASE-1 SPRINT — WHAT CHANGED (2026-12-13)

**Decision recorded:** GO · Stack: GoHighLevel + Make (wiring starts when the account exists) · Budget: $0 (no spend activates)

## ✅ Shipped in this sprint

| # | Change | Where | Why it matters |
|---|---|---|---|
| 1 | **PR #10 merged** — security headers (CSP, HSTS, X-Frame-Options DENY, nosniff, Referrer/Permissions-Policy), abuse guards (body-size, per-IP throttle, 90-day horizon), lazy DB init, error/404 boundaries, 28-test vitest suite + CI | production `main` | The site is now hardened against abuse and misconfiguration |
| 2 | **PR #9 landed via this branch** (merge conflicts resolved: `sitemap.ts`, `proxy.ts`) — trilingual condition guides `/gallbladder` + `/bariatric` (MedicalCondition/MedicalProcedure/FAQPage/BreadcrumbList JSON-LD, red-flag panels, booking preselection) + IG/A6 brand kit + brand QA | production `main` | First 2 of 12 patient guides, ad-ready landing pages, Instagram asset kit |
| 3 | **Instant lead alerts** — `POST /api/appointments` now fires a JSON webhook (`LEAD_WEBHOOK_URL` → Make/n8n/GHL/Telegram) the moment a booking is stored, via `after()` so patients never wait. **PHI-minimized:** symptom notes never leave the medical channel | `src/lib/lead-alert.ts`, `api/appointments/route.ts`, `.env.example` | Speed-to-lead: clinic learns of every booking instantly (was: only when someone opened `/admin`) |
| 4 | **Emergency disclaimer — top of every page** (reuses the approved trilingual wording) | `SiteClient.tsx` | Compliance: patients see the emergency line before anything else |
| 5 | **IndexNow** — key file + `/api/indexnow` ping (submits all locale + guide URLs to Bing/IndexNow engines) | `public/2f7c…txt`, `api/indexnow/route.ts` | Faster re-cranking after every content deploy |
| 6 | **Homepage FAQ + FAQPage schema** — 6 honest patient Q&As (trilingual, visible section + JSON-LD), answers recombine only already-approved site copy | `src/lib/home-faq.ts`, `seo.ts`, `SiteClient.tsx` | Rich-result eligibility + conversion answers above the fold of doubt |
| 7 | Sitemap `lastModified` bumped to 2026-12-13 | `sitemap.ts` | Correct freshness signal |

**Verification:** `tsc` ✅ · 28/28 tests ✅ · `eslint` ✅ · `next build` ✅ (all routes) · live-site smoke check ✅

## ⏳ Queued for the next window (Month-1 content queue)

1. Condition guides batch 2–3: **hernia**, **colorectal & laser proctology**, thyroid, breast, GI & oncologic (same PR #9 pattern; HPB/transplant wording = 100% human review)
2. `/journey` (patient journey), `/publications`, `/privacy` pages + opt-in strip
3. Consent-gated analytics layer (GA4 + Meta Pixel behind consent bar — required before any ads)
4. GHL + Make account wiring (needs the account; budget gate = $0 until changed)
5. Webinar #1 ("Gallstones: When Is Surgery Really Necessary?") — needs topic approval tap

## 🩺 Human review requested (one tap each)

- **12 new AR/KU FAQ strings** in `src/lib/home-faq.ts` — exact strings listed in `REVIEW-CHECKLIST.md`
- Bariatric question: do you perform **gastric bypass** in addition to sleeve/banding? (not published until confirmed)
- Clinic alert channel for `LEAD_WEBHOOK_URL` (Telegram bot / Make webhook / GHL webhook — your pick)

## 🔒 Kill switch / controls

`PAUSE ALL` halts automations · `LEAD_WEBHOOK_URL` unset = alerts silently off (bookings unaffected) ·
all changes reversible via git · nothing in this sprint touches patient data flows except the
PHI-minimized alert payload.
