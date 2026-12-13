# 04 — AD ENGINE BLUEPRINT (AD-ENGINE)

*Channels, creative factory, and automation rules. All spend activates only after the
budget decision (doc 09) and consent-layer landing (sprint item 5).*

## 4.1 CHANNEL MIX & BUDGET LOGIC

| Tier | Channel | Role |
|---|---|---|
| 1 — Always-on | Meta (IG+FB) · Google Search | Erbil/Sulaymaniyah/Duhok + diaspora; high-intent "surgeon in Erbil", "gallstones surgery Iraq", "sleeve gastrectomy Kurdistan" |
| 2 — Scale when CPA < target | TikTok · YouTube in-feed/Shorts · Snapchat | Short-form education → guides; youth + Gulf reach |
| 3 — Test budget | LinkedIn · X · WhatsApp broadcast (opted-in) | Physician-referral network, authority, retention |

**Optimization event:** *booked appointment* (not form submit) — LEAD-SCORER feedback loop
closes via the appointment webhook (sprint item 2) once CRM tagging exists.
**CPA tiering (refine after 14 days):** General/Laparoscopic lowest; Bariatric medium;
Oncosurgery/HPB/Transplant = high-value, long-cycle — optimize for *qualified consult*.
Baseline targets to confirm in week 2 from real data (⚠ assumption until then).

## 4.2 CREATIVE FACTORY (every campaign ships a matrix)

- 3 hooks (question · statistic · patient story — anonymized)
- 3 visuals (doctor-to-camera · procedure b-roll w/ consent · animated explainer/text-on-screen)
- 3 primary texts (short/medium/long) · 3 headlines · 1 CTA set (Book · WhatsApp · Learn more)
- Auto subtitles EN/AR/KU · UTM-tagged links from the **official registry**
  (`docs/instagram-growth/README.md` §3 — never invent a URL)
- A/B matrix = hook × visual × CTA ≥ 9 combos per ad set

**Compliance:** no outcome claims, no before/after, no price promises, credential strip visible,
emergency line on symptom creative, landing page must match the promise (doc 05).

## 4.3 LANDING PAGE FACTORY

Every ad points at a **condition guide or dedicated landing page**, never the homepage:
guide hero + "what you'll learn" (3 bullets) + credential strip + consented social proof +
form (name, phone, condition prefilled via `?service=`) + WhatsApp button + FAQ (schema) +
emergency disclaimer + post-submit: alert webhook → CRM → callback task.
PR #9's `ConditionPageClient` is the template; each new guide is automatically ad-ready.

## 4.4 AUTOMATION RULES (no human needed)

- Daily 08:00 Iraq time: pull yesterday → pause ads CPA > 1.5× target after 100 clicks →
  scale CPA < 0.8× by +20% (cap +20%/day)
- Creative fatigue: rotate when frequency > 2.5 or CTR drops > 25% week-over-week
- Lead-quality feedback: LEAD-SCORER tags (doc 07) feed negative/positive audiences
- Weekly one-pager: spend · leads · booked · CPA · top 3 creatives · top 3 audiences ·
  one recommendation (REPORT-SMITH format, doc 07 §7)

## 4.5 TRACKING STACK (order of operations)

1. Consent bar live (sprint item 5) → 2. GA4 + Meta Pixel + Google Ads tag (consented) +
   CAPI via `window.dataLayer` events already emitted by `src/lib/analytics.ts` →
   3. Offline conversion import (booked appointments) back to Meta/Google → 4. Looker
   Studio one-pager.

**Privacy law of the land (from `analytics.ts`, extended to ads):** no patient names,
phones, symptom notes, or selected conditions ever reach ad platforms — only campaign
attribution (utm_source/medium/campaign) and aggregate conversion labels.
