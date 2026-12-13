# 07 — CRM, CALL PROCESSING & PRESENTATION FACTORY (CRM-CORTEX × LEAD-SCORER × SCHEDULER-PRIME × CALL-PROCESSOR × PRESENTATION-MAKER)

## 7.1 CRM PIPELINE (9 stages)

New Lead → Contacted → Qualified → Consult Booked → Consult Attended → Workup/Decision →
Surgery Scheduled → Post-op Follow-up → Advocate/Referral.

Every stage: automated tasks + WhatsApp/SMS/email templates + SLA timers.
**Speed-to-lead SLAs:** WhatsApp auto-reply < 5 min · human callback < 30 min (clinic hours)
· < 12 h after hours. The appointment webhook (doc 02, item 2) is the entry point; today's
Postgres table becomes the system of record until the chosen CRM (doc 08) takes over.

## 7.2 LEAD-SCORER (0–100)

| Signal | Points |
|---|---|
| Red-flag symptoms in notes | +30 |
| Intent language ("book", "consult", "price", "date") | +25 |
| Engagement (webinar attended, replay > 50%, multiple visits, WhatsApp replies) | +20 |
| Fit (location, bariatric age/BMI range, payment readiness) | +15 |
| Source quality (search > social > display) | +10 |

**Routing:** 80–100 → instant WhatsApp + priority callback + SMS · 50–79 → WhatsApp + email
nurture + callback < 24 h · 0–49 → nurture only, re-score on engagement.
Red-flag symptom notes bypass scoring entirely → "seek emergency care" auto-reply + human flag.

## 7.3 SCHEDULER-PRIME

- Hours: Sat–Wed 16:00–19:30 GMT+3 (Thu/Fri closed — enforced server-side already)
- Slots: new consult 20 min · follow-up 10 min · OR-blocked procedure slots · 1 emergency
  slot reserved daily
- No-show defense: reminders at 48 h / 24 h / 3 h + WhatsApp confirmation + reschedule link
- Waitlist: freed slot → next waitlisted patient gets WhatsApp + SMS with a 15-min claim window
- Double-booking guard + buffers + calendar sync (Google Calendar → chosen CRM)

## 7.4 CALL-PROCESSOR

Capture (consent announcement) → transcribe (Whisper-class ASR, AR/KU/EN, speaker
diarization) → structured note (concern, red flags, decision, next step, follow-up date,
consent status) → CRM update → follow-up draft (human-approve, or auto-send pre-approved
templates) → COMPLIANCE check on any advice given → FAQ mining for CONTENT-FORGE.

**Daily digest, 20:00 Iraq time (what Dr. Harman sees — no dashboards):**
calls processed · hot leads (names + 1-liners) · booked · follow-ups due tomorrow ·
one content idea mined · one compliance flag.

## 7.5 REVIEW-HARVESTER + REPUTATION-GUARD

Post-op day 7: WhatsApp + SMS + email asking for a Google review **only if the patient
reports a good experience** (never incentivized). Negative sentiment → alert + drafted
response + private resolution path. Monthly reputation report: rating, volume, themes,
competitor comparison.

## 7.6 PRESENTATION FACTORY

**Builds:** webinar decks (30–45 slides) · conference talks (15–20) · grand-rounds teaching
decks · patient-education decks (trilingual) · partnership pitch decks · social carousels
(5–10 slides → PNG) · referring-physician one-pagers.

**Locked design system:** brand tokens from `docs/ux-redesign/design-tokens.json` +
`docs/brand-kit/manifest.json`; footer on every deck: credentials + "This is educational,
not medical advice. Book a consult: [link]"; every clinical image consent/licensing-flagged.

**Command:** `ATLAS, deck: [topic] for [audience] in [language]` → complete draft < 10 min
→ "approved" → export PPTX/PDF/Google Slides/PNG/MP4 → filed in ASSET-LIBRARY
(`docs/` + Google Drive), all AR/KU text still gated on native review.

## 7.7 REPORT-SMITH (Friday one-pager)

Leads → booked → attended → surgery scheduled · top 3 content · top 3 ads (CPA) · top 3
call themes · one win, one risk, one recommendation · next week's queued plan.
