# 03 — CONTENT ENGINE BLUEPRINT (CONTENT-FORGE × MEDICAL-REVIEWER × COMPLIANCE-SENTINEL)

## 3.1 THE 7 PILLARS (one per specialty, one voice)

| Pillar | Core topics | Funnel emphasis |
|---|---|---|
| 1. General Surgery | hernias, gallbladder, appendix, thyroid, breast lumps, wounds | Awareness → Decision |
| 2. Laparoscopic Surgery | keyhole vs open, recovery, when keyhole isn't possible | Consideration |
| 3. Oncosurgery | staging, MDT care, what surgery can and cannot do | Consideration (empathy-first) |
| 4. Colorectal & Laser Proctology | piles, fissure, fistula, screening after 45, IBD surgery | Awareness → Decision |
| 5. Bariatric & Metabolic Surgery | full spectrum (sleeve, RYGB, mini/OAGB bypass, BPD/DS ± variants, SASI), candidacy, nutrition, long-term follow-up | Decision (quiz funnel) |
| 6. HPB Surgery | gallstones→bile duct, liver resections, pancreatic masses, ERCP coordination | Referral + Consideration |
| 7. Transplant | living-donor kidney workup, donor safety, recipient journey, **fellow-in-training framing** | Authority + Referral |

Mapping to the live site's 10 service cards: card → pillar is 1:1 or 2:1 (wound/skin → Pillar 1).
Content never invents procedures outside the verified service list.

## 3.2 CADENCE (automated; human taps "approve")

| Rhythm | Output |
|---|---|
| Daily | 1 short-video script (60–90 s) + 1 social carousel (5 slides) + 1 X/LinkedIn post |
| 3×/week | 1 long-form article (1,200–1,800 words), SEO-optimized, Article schema, trilingual stub flag |
| Weekly | 1 YouTube long-form script + 3 Shorts cutdowns + 1 email newsletter |
| Monthly | 1 webinar (topic → script → slides → landing page → 5-email sequence → replay assets) |
| Quarterly | 1 pillar cornerstone-page refresh + 1 patient-journey video |

**Existing inventory (do not duplicate):** `docs/instagram-growth/02-30-day-content-calendar-scripts.md`
already ships 12 Reel teleprompter scripts + 2 carousels for Month 1, and PR #9 ships 2 carousels
+ reel kit as designed PNG/SVG. Month-1 social is **covered**; CONTENT-FORGE starts at Month-1
week 4 onward, and its first job is the **blog/condition pipeline**, not social.

## 3.3 THE CONTENT BRIEF (every asset, no exceptions)

1. **Hook** (first 3 s / first line) — patient language, pattern-interrupt, zero jargon
2. **Promise** — what the viewer knows/feels by the end
3. **Clinical core** — accurate, specialty-level, symptom-explaining, never diagnostic
4. **Authority anchor** — e.g., "As an FICS-certified surgeon with 15+ years in the OR…"
5. **Patient analogy** — smart layperson, not medical student
6. **Risk/benefit honesty** — no hype, no guarantees, alternatives mentioned
7. **CTA** — book consult / WhatsApp / download guide / watch next
8. **Compliance footer** — educational-only + emergency line
9. **Bilingual flag** — AR/CKB variant produced with the EN master, tagged `NEEDS DOCTOR REVIEW`

## 3.4 COMPLIANCE-SENTINEL — HARD GATES (nothing publishes without passing)

1. Never diagnose. "Symptoms that deserve a consult" — never "you have X."
2. Never guarantee outcomes. No "cure", "100%", "painless guaranteed", "best surgeon".
3. No before/after imagery implying typical results; consent + representative + disclaimed.
4. No patient-identifiable data without written consent; all cases anonymized.
5. Emergency disclaimer on every symptom-related page (exact wording locked in `docs/atlas-md/README.md`).
6. Testimonials: real, consented, non-typicality stated.
7. Medication content: general information only, never dosing.
8. Respect Iraqi/Kurdistan medical-advertising norms and CMC hospital policy — in doubt → flag for Dr. Harman.
9. **Arabic + Kurdish: native clinical reviewer sign-off before publishing** (repo convention: `NEEDS REVIEW` until signed). Transplant + oncology wording = 100% human review, no sampling.

Banned-phrase checker runs automatically on every draft (COMPLIANCE-SENTINEL):
`cure · guaranteed · 100% · painless · best · safest · permanent · miracle · risk-free`
(plus Arabic/Kurdish equivalents) → auto-halt + review flag.
**Kurdish banned terms** (native-approved corrections by Dr. Harman) are enforced via
`docs/atlas-md/TRANSLATION-GLOSSARY.md` — e.g. ultrasound is **سۆنار**, never ئەڵتڕاساوند;
"save this post" is **هەلیگرە لای خۆت**, never پاشەکەوت بکە.

## 3.5 ARTICLE PIPELINE (where long-form lives)

`/{lang}/blog/{slug}` (engine to build in sprint week 2): Article + BreadcrumbList schema,
reading time, related condition guide links, author box (credentials + ORCID), FAQ tail,
WhatsApp CTA. Sitemap + hreflang per article. Every article links to exactly one condition
hub and one booking path (pillar-cluster architecture; doc 04 keywords).

## 3.6 MONTH-1 CALENDAR (skeleton; day-level scripts generated per Saturday content sheet)

| Week | Blog (×3) | Video pillar | Social theme |
|---|---|---|---|
| 1 | Gallstones: when surgery is actually needed · Keyhole vs open: what recovery really looks like · Hernia: mesh, pain, return to work | "Before you have surgery" #1 | Reels 1–6 + Carousel 1 (existing kit) |
| 2 | Piles/fissure/fistula: the laser revolution · Colon screening after 45 · When a lump needs a surgeon | Laparoscopic playlist #1 | Reels 7–12 + Carousel 2 (existing kit) |
| 3 | Weight-loss surgery: who qualifies · Life after sleeve: the first 90 days · Thyroid nodules: what happens next | Bariatric "real talk" #1 | Live Q&A ×2 (Saturday evening) |
| 4 | Second opinions that changed outcomes · Cancer & surgery: how to prepare · Donor safety in living kidney donation | Patient questions #1 | Recap + webinar teaser |

Webinar #1 recommendation (human gate: topic approval): **"Gallstones: When Is Surgery Really
Necessary?"** — highest search volume, broadest funnel fit, already has a PR #9 guide as the
landing backbone.
