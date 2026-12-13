# AR/KU REVIEW CHECKLIST — strings awaiting native clinical sign-off

> **Round 1 corrections received from Dr. Harman (2026-12-13) — ✅ APPLIED everywhere:**
> - Ultrasound = **سۆنار** (banned: ئەڵتڕاساوند) — fixed in site copy (`conditions.ts`, live),
>   IG scripts, DM flows, brand-kit generator + all 3 regenerated slides, QA suites.
> - "Save this post" = **هەلیگرە لای خۆت** (banned: پاشەکەوت بکە) — fixed in both carousel
>   CTAs + IG scripts; brand assets regenerated (149 QA PASS · 0 FAIL).
> - Locked into `docs/atlas-md/TRANSLATION-GLOSSARY.md`. Two open questions listed there.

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
