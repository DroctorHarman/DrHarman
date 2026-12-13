# 08 — AUTOMATION STACK & INTEGRATION BUILD (INTEGRATION-PLUMBER)

## 8.1 RECOMMENDED STACK

| Layer | Recommendation | Alternative (budget-constrained) | Notes for Iraq |
|---|---|---|---|
| Website | **Next.js on Vercel (keep — already excellent)** | — | Site work is fully agent-executable |
| CRM + funnels + email + SMS + calendars | **GoHighLevel (starter)** | HubSpot free/starter | GHL consolidates 6 tools; one invoice |
| Automation glue | **Make.com** | n8n self-hosted on a $5 VPS | Make has the friendliest Meta/Vercel/GHL modules |
| WhatsApp | GHL-native or 360dialog/Twilio WhatsApp Business API | WhatsApp Business app (manual) | API needs Meta Business verification — start manual, upgrade |
| Email | GHL (nurture) + Resend/Postmark (transactional from the site) | Gmail + Make | Transactional receipts keep site emails out of marketing spam |
| SMS | Twilio or GHL | manual from clinic phone | Local sender-ID rules to verify |
| Calendar | Google Calendar ↔ GHL | Google Calendar alone | Clinic hours already enforced server-side |
| Ads | Meta Ads + Google Ads (API → Make) | Meta only | Requires consent layer first (doc 02 item 5) |
| YouTube | native + vidIQ/TubeBuddy | native | — |
| Analytics | GA4 + Vercel Analytics + GHL + Looker one-pager | Vercel Analytics only (current) | `dataLayer` events already emitted |
| Call processing | Twilio + Whisper-class ASR (or GHL call recording + AI) | manual upload → agent | Consent announcement mandatory |
| Presentations | Gamma/Beautiful.ai + brand templates | agent-built HTML→PDF | Brand kit exists (PR #9) |
| Asset storage | Google Drive + repo `docs/` | repo only | Drive connector available now |

**Primary recommendation: GoHighLevel + Make** — fastest to one working funnel, ~$97–300/mo
all-in. **Lean fallback: Airtable + Make + Gmail + Google Calendar + manual WhatsApp** —
slower follow-ups, near-zero fixed cost. (Final call = doc 09 decision.)

## 8.2 THE 60-MINUTE INTEGRATION BUILD (once accounts exist)

- **0–10:** connect Vercel → GA4 → Make; Meta/Google Ads → Make; GHL → Make; WhatsApp API →
  GHL; Google Calendar → GHL; Twilio → GHL
- **10–25:** import 9-stage pipeline, tags, custom fields; import template library
  (email/SMS/WhatsApp — pre-drafted in this folder on GO); import calendar slots + clinic hours
- **25–40:** wire forms: site `POST /api/appointments` webhook → Make → GHL → WhatsApp/SMS/
  email + callback task; deploy landing/quiz pages from PR #9 templates
- **40–50:** load 9 ad creatives + 3 campaigns (paused, launch on approval); 5-email welcome +
  7-email specialty nurture; review-request automation
- **50–60:** end-to-end test (form → WhatsApp + SMS + email + CRM + callback task; test call →
  transcript → CRM) → go live → Launch Report

If a tool is unavailable or budget = $0: **Airtable + Make + Gmail + Google Calendar +
WhatsApp Business (manual) + human review gates** — slower but functional, upgrade path flagged.

## 8.3 DATA, SAFETY, FAILSAFES

- Patient data: encrypted CRM, access-controlled, consent-logged. **No PHI in ad platforms.**
  No PHI in emails/SMS beyond appointment logistics. Symptom notes stay in the medical
  channel only (minimized in webhooks).
- COMPLIANCE-SENTINEL can halt any publish; MEDICAL-REVIEWER samples 20% of content weekly
  and 100% of new clinical claims; all automations have manual overrides.
- Backup: weekly export of CRM, content library, ad assets (Google Drive + repo).
- **Kill switch: `PAUSE ALL` → everything stops within 60 seconds.**
- New tool spend > $50/month → human approval gate (doc 09).
