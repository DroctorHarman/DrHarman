import type { Lang } from "./i18n";

/**
 * Homepage FAQ (visible copy + FAQPage JSON-LD).
 *
 * MEDICAL REVIEW STATUS: every answer is a recombination of copy already approved
 * on the live site (hero, service cards, booking "what happens next", emergency
 * line) or the exact approved emergency disclaimer. No new clinical claims.
 * KU/AR strings are drafts marked NEEDS NATIVE CLINICAL REVIEW per repo policy —
 * they mirror existing reviewed site strings where possible.
 * Compliance: symptom-level only, never diagnostic, never outcome guarantees.
 */

export type HomeFaqItem = { q: string; a: string };
export type HomeFaqCopy = {
  eyebrow: string;
  heading: string;
  items: HomeFaqItem[];
};

const EMERGENCY_EN =
  "Not for emergencies. For severe pain, heavy bleeding or trouble breathing, go to the nearest emergency department immediately.";
const EMERGENCY_KU =
  "ئەم فۆڕمە بۆ فریاگوزاری نییە. لە کاتی ئازاری توند، خوێنبەربوونی زۆر یان تەنگە نەفەسیدا، دەستبەجێ بڕۆ بۆ نزیکترین بەشی فریاگوزاری.";
const EMERGENCY_AR =
  "هذا النموذج غير مخصص للطوارئ. عند وجود ألم شديد أو نزيف حاد أو صعوبة في التنفس، توجه فوراً إلى أقرب قسم طوارئ.";

export const HOME_FAQ: Record<Lang, HomeFaqCopy> = {
  en: {
    eyebrow: "Common questions",
    heading: "Honest answers to what patients ask before booking.",
    items: [
      {
        q: "Do I always need surgery for gallstones?",
        a: "Not always. Many gallstones cause no symptoms and need no treatment. When gallstones cause pain, inflammation, or bile-duct problems, keyhole gallbladder surgery is usually recommended. Dr. Harman gives you an honest assessment of whether you need surgery at all.",
      },
      {
        q: "What is keyhole (laparoscopic) surgery?",
        a: "Minimally invasive surgery performed through small incisions with a camera — generally meaning smaller scars, less pain and faster recovery than open surgery. Whether keyhole is possible for you depends on your condition and examination.",
      },
      {
        q: "Do I need a diagnosis before booking?",
        a: "No. You do not need a diagnosis before booking — describe your symptoms in the form or call the clinic, and the doctor will assess and examine you at the visit.",
      },
      {
        q: "How do I book, and what happens next?",
        a: "Send an appointment request on this page, or call or WhatsApp the clinic. The team reviews your request and calls your mobile number to confirm the day and time. Clinic hours are Saturday–Wednesday, 16:00–19:30 Iraq time (GMT+3).",
      },
      {
        q: "What should I do in an emergency?",
        a: EMERGENCY_EN,
      },
      {
        q: "Where is the clinic?",
        a: "Inside CMC Private Hospital, Koya Street, Erbil, Kurdistan Region, Iraq. Directions are available from the map link on this page.",
      },
    ],
  },
  ku: {
    eyebrow: "پرسیارە باوەکان",
    heading: "وەڵامی راستەقینە بۆ ئەو پرسیارانەی پێش بووکردن دەکرێن.",
    items: [
      {
        q: "ئایا هەمیشە پێویستە بۆ بەردی زەرداو نەشتەرگەری بکەم؟",
        a: "نەخێر. زۆر بەردی زەرداو هیچ نیشانەیەکان نابەن و پێویستیان بە چارەسەر نییە. کاتێک بەردەکە ئازار، هەوکردن یان کێشەی مێلەی زەرداو دروست بکات، زۆرجار نەشتەرگەری تورەگە بە نازوور پێشنیار دەکرێت. د. هەرمان هەڵسەنگاندنی راستەقینە دەدات دەربارەی ئەوەی پێویستت پێیە یان نا.",
      },
      {
        q: "نەشتەرگەری نازوور (لاپاراسکۆپی) چییە؟",
        a: "نەشتەرگەرییەکی کەم ئازار کە بە کونی بچووک و کامێرا ئەنجام دەدرێت — بە زانیاری گشتی وشەکانی بچووکتر، ئازاری کەمتر و چاکبوونەوەی خێراتر بەرامبەر نەشتەرگەری کراوە. ئەوەی بتوانیت نازوور بیت پێویستی بە پشکنین و نەشتەرگەر هەیە.",
      },
      {
        q: "ئایا پێویستە پێش بووکردن دیاگنۆزم بێت؟",
        a: "نەخێر. پێش بووکردن پێویستت بە دیاگنۆز نییە — نیشانەکانت لە فۆڕمەکە بنووسە یان بە نۆرینگە پەیوەندی بکە، و دکتۆر لە کاتی نۆرەکە هەڵسەنگاندن و پشکنینت دەکات.",
      },
      {
        q: "چۆن نۆرە دەبەخشم و دواتر چی روودەدات؟",
        a: "داواکاری نۆرە لەم پەڕەیە بنێرە، یان بە تەلەفۆن یان واتسئاپ بە نۆرینگە پەیوەندی بکە. تیمەکە داواکاریت پێدەچێتەوە و بە مۆبایلت پەیوەندی دەکاتەوە بۆ دڵنیاکردنەوەی رۆژ و کات. کاتی نۆرینگە شەممە–چوارشەممە 16:00–19:30 بە کاتی عێراقە.",
      },
      {
        q: "لە کاتی فریاگوزاری چی بکەم؟",
        a: EMERGENCY_KU,
      },
      {
        q: "نۆرینگەکە لە کوێیە؟",
        a: "لە ناو نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر، هەرێمی کوردستان، عێراق. ئاراستەکان لە بەستەری نەخشەکە لەم پەڕەیە وەردەگریت.",
      },
    ],
  },
  ar: {
    eyebrow: "أسئلة شائعة",
    heading: "إجابات صادقة عن أكثر الأسئلة التي يطرحها المرضى قبل الحجز.",
    items: [
      {
        q: "هل يجب دائمًا إجراء جراحة للمرارة؟",
        a: "ليس دائمًا. كثير من حصوات المرارة لا تسبب أعراضًا ولا تحتاج إلى علاج. عندما تسبب الحصوات ألمًا أو التهابًا أو مشاكل في القنوات الصفراوية، يُنصح عادةً بجراحة المرارة بالمنظار. يقدّم الدكتور هرمان تقييمًا صادقًا بشأن حاجتك للجراحة أصلًا.",
      },
      {
        q: "ما هي جراحة المنظار (التنظيرية)؟",
        a: "جراحة قليلة البضع تُجرى عبر شقوق صغيرة باستخدام كاميرا — وتعني بشكل عام ندبات أصغر وألمًا أقل وتعافيًا أسرع مقارنة بالجراحة المفتوحة. إمكانية إجرائها لك تعتمد على حالتك ونتائج الفحص.",
      },
      {
        q: "هل أحتاج إلى تشخيص قبل الحجز؟",
        a: "لا. لا تحتاج إلى تشخيص قبل الحجز — اكتب أعراضك في النموذج أو اتصل بالعيادة، وسيقوم الطبيب بالتقييم والفحص عند الزيارة.",
      },
      {
        q: "كيف أحجز وماذا يحدث بعد ذلك؟",
        a: "أرسل طلب موعد في هذه الصفحة، أو اتصل بالعيادة أو راسلها عبر واتساب. يراجع الفريق طلبك ويتصل بهاتفك المحمول لتأكيد اليوم والوقت. مواعيد العيادة السبت–الأربعاء، 16:00–19:30 بتوقيت العراق (GMT+3).",
      },
      {
        q: "ماذا أفعل في حال الطوارئ؟",
        a: EMERGENCY_AR,
      },
      {
        q: "أين تقع العيادة؟",
        a: "داخل مستشفى CMC الأهلي، شارع كويه، أربيل، إقليم كوردستان، العراق. تجد الاتجاهات من رابط الخريطة في هذه الصفحة.",
      },
    ],
  },
};
