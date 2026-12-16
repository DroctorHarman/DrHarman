# AR/KU REVIEW CHECKLIST — strings awaiting native clinical sign-off

> **Round 1 corrections received from Dr. Harman (2026-12-13) — ✅ APPLIED everywhere:**
> - Ultrasound = **سۆنار** (banned: ئەڵتڕاساوند) — fixed in site copy (`conditions.ts`, live),
>   IG scripts, DM flows, brand-kit generator + all 3 regenerated slides, QA suites.
> - "Save this post" = **هەلیگرە لای خۆت** (banned: پاشەکەوت بکە) — fixed in both carousel
>   CTAs + IG scripts; brand assets regenerated (149 QA PASS · 0 FAIL).
> - Locked into `docs/atlas-md/TRANSLATION-GLOSSARY.md`. Two open questions listed there.
>
> **Round 2 (2026-12-13) — ✅ APPLIED:**
> - "Keep results after surgery" = **ئەنجامەکانی پاش نەشتەرگەری، لای خۆت هەلیگرە** — both
>   flagged IG script lines rewritten with his exact phrasing (glossary open-Q1 closed).
> - Bariatric program scope confirmed: **full metabolic & bariatric spectrum** — sleeve,
>   Roux-en-Y + mini (one-anastomosis) gastric bypass, BPD/DS incl. combined/variant
>   approaches, SASI. Site guides + cards + schema updated (EN master from Dr. Harman's
>   own program statement; 🟡 KU/AR program wording below awaits native review).
>
> 🟡 **NEW STRINGS AWAITING REVIEW (round-2):** bariatric `lead`, `options[3]`, the new
> "which procedure is right for me" FAQ, metaDescription + service-card copy in
> **Kurdish and Arabic** (`src/lib/conditions.ts`, `src/lib/i18n.ts`). English source =
> Dr. Harman's own words. Also confirm: **gastric banding** is no longer in the program
> statement — should it be removed everywhere or kept as "selected cases"?
>
> **Round 3 (2026-12-13) — ✅ KURDISH REVIEW COMPLETE:**
> Dr. Harman reviewed the Kurdish content and confirmed **«the rest is okay, and correct»**.
> One correction applied everywhere (hero title/subtitle/portraitAlt, about, KU SEO title/
> description/jobTitle, copy deck, IG bio): the professional **title + credential line** now
> use his verbatim wording (glossary rows 5–6). **→ All remaining KU strings APPROVED as-is,
> including the round-2 bariatric program wording above.** Round-2 KU/AR flags: KU half closed.
> **Round 5 (2026-12-13) — ✅ FOUR RESOLUTIONS + one spelling correction:**
> 1. **Gastric banding = NOT offered anymore** — only **band removal** for bands causing
>    complications or failing («we do remove for them»). Removal FAQ + option-4 line added
>    to the bariatric guide ×3; banding removed from all "we do" lists. ✅ CLOSED
> 2. **MRCS = does NOT hold it** — never list; ORCID list is complete. ✅ CLOSED
> 3. **Webinar program = DECLINED** («No webinar»). ✅ CLOSED — remove from all plans.
> 4. **«شەقبووونی کۆم» = anal fissure** (NOT anal stenosis — my gloss was wrong and is
>    removed from the guide). **«تەسکبوونی کۆم» = anal stenosis** (recorded for future use).
> 5. **Spelling:** «هاوەل - چاندنی ئەندامە پتەوەکانی ناو سک» = correct transplant line (applied
>    to qualifications + about body). Note: he spells "fellow" هاوەل here vs هاوەڵی in the
>    FICS line — both kept verbatim, one tap to unify.
> 6. **Telegram:** bot name = **`DrHarmanClinicBot`** (not the suggested name), on his
>    account (07503577951). Setup guide updated. He still runs the 2 BotFather steps.
>
> Still open: **Arabic review**, EN distinction
> between درزی کۆم / شەقبووونی کۆم (both currently "anal fissure").
>
> **Round 4 (2026-12-13) — ✅ colorectal/anal service card corrected:**
> Dr. Harman fixed the card title + condition list (screenshot review of the live card):
> «چارەسەری کێشەکانی کۆم و رێکە، بە شێوازی ئاسایی و بە لەیزەر» / «مایەسیری، ناسور، درزی کۆم،
> شەقبووونی کۆم، کیسەی مووینە (ناسور)، بە شێوازی نەشتەرگەری ئاسایه و بە لەیزەر» — applied to
> the KU service card (all surfaces) + copy deck; new clinical terms locked in the glossary.
>
> **Round 5 (2026-12-13) — 🆕 patient guide #3 «کێشەکانی کۆم و رێکە» built (3 locales):**
> Uses Dr. Harman's round-4 terms verbatim (مایەسیری · ناسور · درزی کۆم · شەقبووونی کۆم ·
> کیسەی مووینە (ناسور)). 🟡 **NEEDS REVIEW:** full KU + AR guide strings (`conditions.ts`
> COLORECTAL block). **One glossed term to confirm:** «شەقبووونی کۆم» is rendered in EN as
> *"anal stenosis"* and AR as *"تضيق الشرج"* — one tap to correct if the intended meaning
> differs (KU keeps his word verbatim, zero risk).

> **Guide #4 (2026-12-13) — 🆕 patient guide #4 «فتق» (hernia) built (3 locales):**
> Full guide at `/ku/hernia` etc. (open mesh · laparoscopic TEP/TAPP · tissue repair ·
> emergency strangulation red flags · 6 FAQs · schema). Uses native Sorani terms found
> in Kurdish medical press (فتق · فتقی ناوک · فتقی نەشتەرگەری · فتقی سک · فتقی گەدە ·
> دەرپەڕیو · بەستنی پشتوێنی · لێکەوتەکان). 🟡 **NEEDS REVIEW:** all KU + AR guide strings (AR entirely MT + human review pending).
> ✅ **Round 7 (2026-12-13) resolved the two proposals:** inguinal = **«فتقی سەرمیزەلان»**
> (his term, applied ×7); mesh = **«مێش» و «شەبەکە» both correct** (applied); mesh-quality
> statement (best available quality mesh, international standards, open + laparoscopic)
> added to option 2 + mesh FAQ ×3; «هەلیگرە» spelling unified; هاوەل/هاوەڵ both correct;
> FMAS never CMAS.

> **Guides #5–7 (2026-12-13) — 🆕 three new sections shipped (3 locales each):**
> `/hpb` (liver-pancreas-bile duct — jaundice, duct stones/strictures, tumours, ERCP
> coordination, honest complex-cancer framing), `/hiatal-hernia` («فتقی گەدە» — reflux
> pathway, PPI honesty, laparoscopic repair ± fundoplication, chest-pain = heart first),
> `/gi` (GIT cancers — pathology-first diagnosis, staging-before-treatment, stoma honesty,
> team care, screening). New bookable service key **hpb** (+ card ×3). 🟡 NEEDS REVIEW:
> all new KU + AR strings; glossary Guides-#5–7 table flags proposed coinages
> («دەرگای خواردن», «ناوپەنچک/کونی ناوپەنچک», loanwords) for one-tap.

> **Guides #8–9 (2026-12-13) — 🆕 two new sections shipped (3 locales each):**
> `/thyroid` («ڕژێنی دەرەقی» — nodules/goitre/hyper, FNA-Bethesda honesty, nerve &
> calcium risks at consent, lifelong-hormone honesty) and `/breast` («نەشتەرگەری مەمک» —
> triple assessment, pathology-first cancer pathway, breast-conserving vs mastectomy,
> sentinel node, stoma-equivalent: no surprises). Book under existing thyroid/breast
> services; cards auto-link. 🟡 NEEDS REVIEW: all new KU + AR strings; glossary
> Guides-#8–9 table flags proposed coinages (کەمکاری، پاراستنی مەمک، وەرمکردنی دەست،
> loanwords) for one-tap. Card-established terms (ڕژێنی دەرەقی/سستبوون/ژەهراویبوون/
> مەمک/بن کەوش) reused verbatim.

> **Guides #10–12 (2026-12-13) — 🆕 COMPLETE the series (3 locales each):**
> `/laparoscopy` (نەشتەرگەری بە نازوور — technique guide; honest open-vs-keyhole +
> conversion-is-a-safety-decision framing), `/wounds` (چاودێری برین — cause-first;
> diabetic foot = urgent; no quick-cure promises), `/skin` (**merged nails section** —
> پێست/شانەی نەرم/نینۆک: lumps + lesions + **ingrown toenail special surgery**
> (partial nail avulsion ± matricectomy — the regrowth-prevention step) + nail removal).
> Skin service card renamed/expanded ×3 («پێست، شانەی نەرم و نینۆک») — 🟡 one-tap.
> ✅ nail terms CORRECTED by Dr. Harman (2026-12-13):
> نینۆک · نینۆک-چەقیوی ناو گۆشت · رەگی نینۆک — applied verbatim everywhere; ORCID page keeps BOTH
> names (Maaroof + Nanekeli). 🟡 NEEDS REVIEW: remaining new KU + AR strings.

Per repo policy and the ATLAS-MD compliance gates, these agent-drafted Arabic and Kurdish
strings ship flagged **NEEDS DOCTOR/NATIVE REVIEW**. English sources are recombinations of
already-approved site copy (no new clinical claims). To approve: reply "AR/KU approved" or
send corrections — corrected strings replace these within one working day.

## `src/lib/home-faq.ts` — homepage FAQ (6 Q&A per locale)

### Kurdish (Sorani) — questions
1. ئایا هەمیشە پێویستە بۆ بەردی زەرداو نەشتەرگەری بکەم؟
2. نەشتەرگەری نازوور (لاپاراسکۆپی) چییە؟
3. ئایا پێویستە پێش بووکردن دیاگنۆزم بێت؟
4. چۆن نۆرە دەبەخشم و دواتر چی ڕوودەدات؟
5. لە کاتی فریاگوزاری چی بکەم؟ *(verbatim approved emergency wording)*
6. نۆرینگەکە لە کوێیە؟

### Arabic — questions
1. هل يجب دائمًا إجراء جراحة للمرارة؟
2. ما هي جراحة المنظار (التنظيرية)؟
3. هل أحتاج إلى تشخيص قبل الحجز؟
4. كيف أحجز وماذا يحدث بعد ذلك؟
5. ماذا أفعل في حال الطوارئ؟ *(verbatim approved emergency wording)*
6. أين تقع العيادة؟

### Answer bodies
Full answer texts live beside the questions in `src/lib/home-faq.ts` (search `HOME_FAQ`).
The two emergency answers are the exact strings already approved in `src/lib/i18n.ts`
(`book.emergency`) — no review needed.

## Already-approved, no action needed
- Emergency top banner (`SiteClient.tsx`) reuses `t.book.emergency` verbatim in all locales.
