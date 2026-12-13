# 09 — DECISION SHEET (the one thing that needs Dr. Harman)

Phase 0 is complete: the audit (doc 01), the 60-minute sprint (doc 02), and every engine
blueprint (docs 03–08) are built on verified facts — live site, source code, Vercel project,
and the two open pull requests. Below is the **single decision** the mandate reserves for a
human, followed by the ASSUMPTIONS box.

---

## THE DECISION (3 quick picks)

**A. Execution mode**
1. **GO** — execute the 60-minute sprint and everything agent-executable now (default)
2. WAIT — review the docs first, then give the order

**B. Tool stack** (gates ads, CRM, WhatsApp, email/SMS automation)
1. **GoHighLevel all-in-one + Make** — fastest to a working funnel (~$97–300/mo) *(recommended)*
2. Airtable + Make lean — near-zero fixed cost, more manual follow-up
3. Defer — website + content + YouTube only for now (still fully agent-executable)

**C. Monthly ads + tools budget** (spend never starts without this)
1. < $100 · 2. $100–300 · 3. $300–800 · 4. $800+ · 5. $0 for now

*(Also welcome, but not blocking: a Meta Business + WhatsApp Business confirmation for the
clinic's numbers, and the name of an AR/KU native clinical reviewer for translation sign-off.)*

---

## 📦 ASSUMPTIONS BOX (everything ATLAS-MD is proceeding on, flagged)

| # | Assumption | Impact if wrong | How it gets resolved |
|---|---|---|---|
| 1 | **"Modify in place"** is approved over a visual rebuild (the live site already matches the mandate's premium-template spec) | None — reversible; visual refresh available on request | Say "rebuild: [direction]" |
| 2 | Merging **PR #9 and PR #10** into production is approved (they were built by prior sessions and verified via previews) | Website ships 2 condition guides + security hardening earlier than expected | WAIT overrides; PRs stay open |
| 3 | The clinic phone **+964 750 357 7951** is WhatsApp-enabled (site already deep-links it) | WhatsApp CTAs underperform; switch to API number | Confirm in reply |
| 4 | **Budget = $0 until chosen** — no ad spend, no paid tools are activated in the sprint | Ads/CRM start later | Decision C |
| 5 | Booking notifications may go to a **webhook of Dr. Harman's choosing** (Telegram/Make/WhatsApp); symptom notes excluded | Alerts route elsewhere | Provide the webhook on GO |
| 6 | Bariatric procedures published = those on the live site (**sleeve gastrectomy, gastric banding**); the mandate mentions "bypass" — **not published until Dr. Harman confirms** he performs it | Miss a procedure page or misrepresent scope | One word: "bypass yes/no" |
   → ✅ **RESOLVED 2026-12-13:** full metabolic & bariatric spectrum confirmed (sleeve, RYGB, mini/OAGB, BPD/DS incl. variants, SASI) — published across the site. **Gastric banding RESOLVED same day: NOT offered anymore — only band removal** (for complications or failure; removal FAQ live in the guide ×3). |
| 7 | All **Arabic + Kurdish** content ships tagged `NEEDS DOCTOR REVIEW` until a native clinical reviewer signs off (repo house rule) | Unreviewed translations stay unpublished | Name a reviewer |
| 8 | Transplant content always frames Dr. Harman as **Fellow (2025–present, in training)** — never an independent transplant surgeon | — (non-negotiable compliance rule) | — |
| 9 | Clinic slot logic: new consult 20 min, follow-up 10 min (sprint item for scheduler import) | Slot templates need edit | Reply with real durations |
| 10 | Weekly Friday one-pager is the only required reading; everything else is one-tap approvals | — | — |
| 11 | Pricing/fees are **never published** without explicit human approval (compliance gate) | — | — |
| 12 | "27 sub-agents" is the operating model; in practice one orchestrated agent system executes with the same gates and produces the same deliverables | None functional | — |

## HUMAN-IN-THE-LOOP GATES (restated, non-negotiable)

New clinical claims · new webinar topics · comparative/outcome ad claims · testimonials ·
AR/KU content before native review · pricing · crisis responses · tool spend > $50/mo.

> **Webinar program = DECLINED by Dr. Harman (2026-12-13): «No webinar».** No webinar
> content will be produced; the topic-approval gate is moot. (Blueprint in phase-0 doc 05
> kept for the record only.)

## KILL SWITCH

`PAUSE ALL` — every automation halts within 60 seconds. `ATLAS, status` resumes visibility.

---

**On GO:** sprint items 1–17 (doc 02) execute in order, then the Month-1 content queue
(doc 03 §6) starts. On WAIT: nothing changes until the order comes.
