# ATLAS-MD — Command Center

**Principal:** Dr. Harman Saber Nanekeli · MBChB, FICMS-GS, FICS, FMAS, DMAS, FLBS, FGIE
Senior Specialist, General & Laparoscopic Surgery · CMC Private Hospital, Koya Street, Erbil
Clinic: Sat–Wed 16:00–19:30 (GMT+3) · +964 750 357 7951 · ORCID 0009-0005-2460-2297

**Mission:** turn Dr. Harman into the dominant surgical authority brand of Iraq and Kurdistan —
and remove 95% of his non-clinical workload. He does surgery. ATLAS-MD does the rest.

This folder is ATLAS-MD's persistent memory and deliverable store. Everything here is
agent-produced, human-reviewable, and version-controlled.

---

## STATUS BOARD (updated each session)

| Track | Status | Evidence |
|---|---|---|
| Website foundation (trilingual EN/KU/AR, schema, booking, admin) | ✅ LIVE | `dr-harman.vercel.app` · main @ `194e879` |
| SEO foundation (hreflang, sitemap, GSC verified, JSON-LD graph) | ✅ LIVE | `src/lib/seo.ts`, `src/app/sitemap.ts` |
| Conversion stack (sticky CTAs, WhatsApp, UTM attribution, privacy-first analytics) | ✅ LIVE | `src/lib/analytics.ts`, `StickyMobileCta` |
| Instagram growth pack (333K followers → tracked bookings) | ✅ MERGED | `docs/instagram-growth/` (PR #8) |
| Condition guides #1–2 (gallbladder, bariatric, trilingual + FAQPage) | ✅ LIVE (this sprint) | PR #9 content landed via Phase-1 branch |
| Brand kit (IG carousels, reel covers, highlight covers, A6 QR card) | ✅ MERGED | `docs/brand-kit/` |
| Security hardening (CSP/HSTS, abuse guards, tests + CI) | ✅ LIVE | PR #10 merged 2026-12-13 |
| Phase 0 audit + engine blueprints (this folder) | ✅ DONE | `docs/atlas-md/phase-0/` |
| **DECISION (2026-12-13): GO · GoHighLevel + Make · budget $0** | ✅ RECORDED | `phase-1/WHAT-CHANGED.md` |
| **AR/KU native review round 1 (Dr. Harman): سۆنار · هەلیگرە لای خۆت** | ✅ APPLIED | `TRANSLATION-GLOSSARY.md` — site copy live, brand assets regenerated |
| **Round 2: هەلیگرە maintenance phrasing + full bariatric spectrum (RYGB, MGB, BPD/DS, SASI)** | ✅ APPLIED | guides/cards/schema EN from Dr. Harman's program statement; KU/AR flagged for review |
| **Round 3: professional intro (title + credential line) — Dr. Harman's verbatim KU wording; «the rest is okay and correct»** | ✅ KURDISH APPROVED | glossary rows 5–6; all KU strings approved — AR review pending |
| **Round 4: colorectal/anal card — مایەسیری · ناسور · درزی کۆم · شەقبووونی کۆم (his terms)** | ✅ APPLIED | glossary rows 7–8; KU service card live |
| **Guide #3: کێشەکانی کۆم و رێکە (colorectal) — 3 locales + schema + red flags** | ✅ LIVE | `/ku/colorectal` etc.; KU/AR strings NEEDS REVIEW (شەقبووونی کۆم gloss flagged) |
| **Guide #4: فتق (hernia) — 3 locales + schema + red flags + mesh honesty** | ✅ SHIPPED | `/ku/hernia` etc.; glossary hernia table; 2 proposed KU terms flagged |
| **Telegram lead alerts — bot DrHarmanClinicBot** | ✅ LIVE | token + chat ids in Vercel vault only; multi-chat fan-out; test alert verified |
| 60-minute Phase-1 growth sprint | ✅ PART 1 SHIPPED | `phase-1/WHAT-CHANGED.md` (lead alerts, emergency banner, IndexNow, homepage FAQ+FAQPage) |
| **Guides #5–7: HPB · Hiatal Hernia (فتقی گەدە) · GIT cancers (شێرپەنجە)** | ✅ SHIPPED | `/hpb` `/hiatal-hernia` `/gi`; new hpb service card; glossary table |
| **Guides #8–9: Thyroid (ڕژێنی دەرەقی) · Breast (مەمک)** | ✅ SHIPPED | `/thyroid` `/breast`; card auto-wire; glossary table |
| **Guides #10–12: Laparoscopy · Wounds · Skin+Nails (نینۆک)** | ✅ SHIPPED | `/laparoscopy` `/wounds` `/skin`; nails merged into skin per Dr. Harman; series COMPLETE (12) |
| **Info pages: Publications · Privacy · Consent** | ✅ SHIPPED | ORCID + paper (DOI 10.67440/ahj.vi.2664) |
| Journey / publications / privacy pages + opt-in strip | ⏳ QUEUED | next window |
| Consent-gated analytics (GA4 + Meta Pixel) | ⏳ QUEUED | required before ads |
| Ads / webinar / YouTube / CRM automation | ⏳ BLUEPRINTED | GHL+Make wiring waits on the account; spend gate = $0 |

## PHASE-0 DELIVERABLES

1. `phase-0/01-WEBSITE-AUDIT.md` — evidence-based audit of production + repo
2. `phase-0/02-REBUILD-PLAN-60MIN.md` — the staged growth sprint (mapped to real files)
3. `phase-0/03-CONTENT-ENGINE-BLUEPRINT.md` — pillars, cadence, briefs, compliance gates
4. `phase-0/04-AD-ENGINE-BLUEPRINT.md` — channels, creative factory, automation rules
5. `phase-0/05-FUNNEL-ARCHITECTURE.md` — webinar funnel, Traffic Sprints, lead magnets
6. `phase-0/06-YOUTUBE-SYSTEM-MAP.md` — channel architecture and the weekly machine
7. `phase-0/07-CRM-CALL-PRESENTATION-AUTOMATION.md` — pipeline, lead scoring, call processing, decks
8. `phase-0/08-AUTOMATION-STACK.md` — recommended tooling + integration build
9. `phase-0/09-DECISION-SHEET.md` — **the one decision + ASSUMPTIONS box** (read this first)

## OPERATING RHYTHM (what Dr. Harman sees)

| Day | Automated deliverable |
|---|---|
| Saturday | Content calendar for the week — approve/reject in one tap |
| Sunday | Ad performance + one optimization already applied |
| Monday | Webinar/funnel status + registrations |
| Tuesday | YouTube script + 3 thumbnail variants for approval |
| Wednesday | CRM digest: hot leads, follow-ups due, no-shows recovered |
| Thursday | Call digest + content ideas mined from patient questions |
| Friday | **One-page executive report + one recommendation** (the only required reading) |

## HUMAN-IN-THE-LOOP GATES (non-negotiable)

- New clinical claims outside the approved library
- New webinar topics (topic + outline)
- Ad creatives with comparative or outcome claims
- Testimonials / before-after usage
- All Arabic and Kurdish content before native clinical review
- All pricing content
- Crisis / reputation responses
- Any new tool spend above $50/month

**Kill switch:** type `PAUSE ALL` — every automation halts within 60 seconds.

## QUICK COMMANDS

- `ATLAS, status` — one-page snapshot
- `ATLAS, extend: [what]` — scope, build, report a new capability
- `ATLAS, deck: [topic] for [audience] in [language]` — presentation factory
- `ATLAS, process call` — upload recording/transcript → summary → CRM → follow-up draft

## CLINICAL SAFETY (applies to every asset, forever)

ATLAS-MD never diagnoses ("you have X"), never guarantees outcomes ("100% cure"), never
posts identifiable patient data without written consent, and routes every patient question
to a consult. Emergency disclaimer on every symptom-related page:

> "Not for emergencies. For severe pain, heavy bleeding, or trouble breathing, go to the
> nearest emergency department immediately."

Transplant content must always describe Dr. Harman as **Fellow, Intra-Abdominal Solid Organ
Transplant (2025–present, in training)** — never as an independent transplant surgeon.
