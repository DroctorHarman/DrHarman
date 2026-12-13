# 90-Day Growth Execution — ManyChat DM Funnel & Meta Retargeting

---

## §1. ManyChat Setup (20 minutes — Week 3, after 2 weeks of Reels are live)

1. Go to **manychat.com** → **Get Started Free** → sign in with the Facebook account that manages `@doctorharman` (Professional/Creator or Business account connected to the FB page).
2. Choose **Instagram** → grant permissions.
3. Open **Automation → Flows → + New Flow** for each keyword below → trigger **"User comments on your Post or Reel"** (select specific Reel or all Reels) + **"User sends a direct message containing keyword"**.
4. Keep the **Free plan** limits in mind (number of contacts); upgrade only if comment-to-DM volume exceeds the free cap and is producing WhatsApp taps.

### Hard Medical Guardrails (built into every flow)
- **Never** diagnose, interpret labs/images, or promise surgical outcomes or prices in auto-DM.
- Every auto-DM ends with the disclaimer: general info only; surgeon decides after exam.
- **Red-flag escalation rule:** if user replies with `تا` / `فever` / `حمه` / `هەناسەڕەشک` / `يرقان` / `ژانی توند` / `ألم شديد`, skip normal flow and immediately show the urgent-care message (Flow 4).

---

## §2. Copy-Paste Automation Flows (Sorani + Arabic)

### Flow 1 — Keyword: `زەرداو` (Gallbladder — attach to Reels 2 & 7)
**Public auto-comment (vary across 3 options so IG doesn't flag spam):**
- `نێردرا بۆ دەقی تایبەت (DM) 📩`
- `زانیارییەکان بۆ دەقت نێردران 📲`
- `تکایە دەقی تایبەتت ببینە ✅`

**Auto-DM Message 1 (immediately):**
> سڵاو 👋 سوپاس بۆ پرسیارەکەت دەربارەی بەردی زەرداو.
> بۆ ئەوەی سکرتێر یارمەتیت بدات، تکایە وەڵامی ئەم ٢ پرسیارە بدەرەوە:
> ١) لە کام شار دەژیت؟
> ٢) ئەڵتڕاساوندت هەیە و ژانت هەیە یان تەنها هەڕەمەکی دەرکەوتووە؟
> *(ئەم نامەیە زانیاری گشتییە و جێگای پشکنینی پزیشکی ناگرێتەوە.)*

**Follow-up card / button in same DM:**
- Button text: `📲 نۆرە و واتساپ`
- URL (condition guide, live when the Phase-2 PR merges): `https://dr-harman.vercel.app/ku/gallbladder?utm_source=instagram&utm_medium=dm&utm_campaign=gallbladder` *(before merge, use `https://dr-harman.vercel.app/ku?utm_source=instagram&utm_medium=dm&utm_campaign=gallbladder`)*
- Secondary text under button: `یان ڕاستەوخۆ واتساپ: https://wa.me/9647503577951?text=%D8%B3%DA%B5%D8%A7%D9%88%20%D8%AF.%20%D9%87%DB%95%D8%B1%D9%85%D8%A7%D9%86%D8%8C%20%D9%84%DB%95%20%D8%A6%DB%8C%D9%86%D8%B3%D8%AA%D8%A7%DA%AF%D8%B1%D8%A7%D9%85%DB%95%D9%88%DB%95%20%D8%AF%DB%95%D9%85%DB%95%D9%88%DB%8E%D8%AA%20%D8%AF%DB%95%D8%B1%D8%A8%D8%A7%D8%B1%DB%95%DB%8C%20%D8%A8%DB%95%D8%B1%D8%AF%DB%8C%20%D8%B2%DB%95%D8%B1%D8%AF%D8%A7%D9%88%20%D9%BE%D8%B1%D8%B3%DB%8C%D8%A7%D8%B1%20%D8%A8%DA%A9%DB%95%D9%85.`

### Flow 2 — Keyword: `قەڵەوی` (Bariatric — attach to Reels 4 & 9)
**Auto-DM Message 1:**
> سڵاو 👋 سوپاس بۆ پرسیارەکەت دەربارەی نەشتەرگەری قەڵەوی (بچووککردنەوەی گەدە).
> بۆ هەڵسەنگاندنی سەرەتایی لەگەڵ سکرتێر:
> ١) لە کام شار دەژیت؟
> ٢) بەرزی و کێشت چەندە؟ و نەخۆشی وەک شەکرە یان فشارت هەیە؟
> پاشان دەتوانیت کاتی سەردان دیاری بکەیت بۆ هەڵسەنگاندنی تەواو لە CMC.
> *(بڕیاری گونجاوی نەشتەرگەری تەنها دوای پشکنین و پشکنینی پزیشکی دەدرێت.)*

**Button:** `📲 دیاریکردنی سەردان / واتساپ`
- URL (condition guide, live when the Phase-2 PR merges): `https://dr-harman.vercel.app/ku/bariatric?utm_source=instagram&utm_medium=dm&utm_campaign=bariatric` *(before merge, use `https://dr-harman.vercel.app/ku?utm_source=instagram&utm_medium=dm&utm_campaign=bariatric`)*
- Direct WhatsApp: `https://wa.me/9647503577951?text=%D8%B3%DA%B5%D8%A7%D9%88%20%D8%AF.%20%D9%87%DB%95%D8%B1%D9%85%D8%A7%D9%86%D8%8C%20%D9%84%DB%95%20%D8%A6%DB%8C%D9%86%D8%B3%D8%AA%D8%A7%DA%AF%D8%B1%D8%A7%D9%85%DB%95%D9%88%DB%95%20%D8%AF%DB%95%D8%B1%D8%A8%D8%A7%D8%B1%DB%95%DB%8C%20%D9%86%DB%95%D8%B4%D8%AA%DB%95%D8%B1%DA%AF%DB%95%D8%B1%DB%8C%20%D9%82%DB%95%DA%B5%DB%95%D9%88%DB%8C%20%D9%BE%D8%B1%D8%B3%DB%8C%D8%A7%D8%B1%D9%85%20%D9%87%DB%95%DB%8C%DB%95.`

### Flow 3 — Keyword: `نۆرە` / `حجز` (General booking — attach to Reels 1, 3, 6, 10, 12)
**Auto-DM Message 1:**
> سڵاو 👋 نۆرینگەی د. هەرمان صابر نانەکەلی — نەخۆشخانەی CMC، ڕێگای کۆیە، هەولێر.
> 🕓 شەممە–چوارشەممە: ٤:٠٠–٧:٣٠ ئێوارە | پێنجشەممە و هەینی: داخراوە.
> دەتوانیت نۆرە تۆمار بکەیت یان ڕاپۆرتەکەت لە واتساپ بنێریت لە لینکەکەی خوارەوە:
> السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً | الخميس والجمعة مغلق.

**Button:** `📲 نۆرە / حجز موعد`
- URL: `https://dr-harman.vercel.app/ku?utm_source=instagram&utm_medium=dm&utm_campaign=booking`

### Flow 4 — Safety Escalation Rule (Condition on reply text)
If reply contains `ژانی توند` / `تا` / `هەناسەڕەشک` / `سڕبوون` / `ألم شديد` / `حرارة` / `يرقان`:
> ⚠️ ئەگەر ژانی توند و بەردەوام، تا، هەناسەڕەشک، یان فتقی سڕبوو و ژاندارت هەیە، تکایە چاوەڕوانی وەڵامی ئۆنلاین مەکە — سەردانی فریاکەوتنی نەخۆشخانە بکە.
> إذا كان لديك ألم شديد ومستمر، حمى، اصفرار بالعينين، أو فتق محبوس ومؤلم، يرجى التوجه إلى الطوارئ فوراً وعدم انتظار رد الإنترنت.

### Secretary Handoff SLA
- Secretary checks IG DM inbox **once at 3:30 PM** before clinic (Sat–Wed) and **once at 10:00 AM**.
- Replies from human secretary always include the booking UTM link (`...utm_medium=dm&utm_campaign=booking`) so manual DM conversions are attributed too.

---

## §3. ManyChat → KPI Check
In ManyChat → **Flow analytics**, record weekly:
- Comments triggering flow → Auto-DMs delivered → **Button clicks** (ManyChat shows click-through per button).
- Cross-check button clicks against Vercel **`campaign_landing` where `medium = dm`**. If ManyChat clicks are much higher than `campaign_landing`, users are tapping the direct `wa.me` link instead of the website button — still a conversion, tracked as WhatsApp conversations by your secretary.

---

## §4. Meta Pixel & Retargeting (Month 2 — only after organic funnel converts)

### Step A — You in Meta Events Manager (10 min)
1. Open **business.facebook.com/events_manager** → **Connect data sources → Web → Meta Pixel**.
2. Name: `Dr Harman CMC Website` → enter `https://dr-harman.vercel.app`.
3. Choose **"Set up manually / partner later"** and copy the **15–16 digit Pixel ID** (numbers only — NOT a secret, safe to send here).
4. Send the Pixel ID in chat: agent will mount `next/script` pixel gated behind `NEXT_PUBLIC_META_PIXEL_ID` in Vercel (Production + Preview), firing `PageView` + standard `Contact` on `whatsapp_tap`/`call_tap` and `Lead` on `booking_success` — **with zero PII or condition parameters**.

### Step B — Retargeting Audiences to Build (Meta Ads Manager)
1. **IG Engagers 30d:** everyone who engaged with `@doctorharman` in the last 30 days, **excluding** existing booking leads.
2. **Reel Viewers 50%+ (30d):** watched at least half of Reels 2, 4, 6, 7 (gallbladder / bariatric / hernia).
3. **Website Visitors 30d:** Pixel `PageView` on `dr-harman.vercel.app` without `Lead` event.

### Step C — First Test Campaign (once audiences ≥ 1,000 people)
- **Objective:** Leads / Messages → **Click to WhatsApp** (`wa.me/9647503577951`) or Website `Lead`.
- **Geo:** Erbil +50 km, Sulaymaniyah, Duhok, Kirkuk (age 25–60 for bariatric/gallbladder).
- **Creative:** Reuse your highest save+share Reel from Weeks 1–4 — do **not** shoot separate "ad-looking" creatives.
- **Budget discipline:** Start small (e.g. $10–15/day × 7 days). Kill any ad set whose **cost per WhatsApp conversation** exceeds your secretary's benchmark from organic DM volume. Optimize on **booked & attended consultations**, never cost-per-like.

---

## §5. Google Business Profile Review Loop (Month 2–3, zero code)
After a patient attends their CMC appointment, secretary sends this WhatsApp message 24 hours later:
> سڵاو [ناوی نەخۆش]، هیوادارین بە باشی بن. ئەگەر ڕازی بوون لە سەردانەکەتان لەگەڵ د. هەرمان، هەڵسەنگاندنەکەتان لە گووگڵ یارمەتی نەخۆشانی تر دەدات:
> https://share.google/Z4LCv21y8dwWzAICk
> زۆر سوپاس 🙏

*Why:* Instagram creates demand → patients Google your name before committing → recent Google reviews + matching CMC hours close the booking.
