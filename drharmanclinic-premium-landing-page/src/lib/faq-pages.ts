import type { Lang } from "./i18n";
import type { ServiceKey } from "./clinic";

/**
 * FAQ standalone pages (DOMINATION ENGINE — FAQ-DOMINATOR).
 * One question-hub per specialty, ×3 locales. AR/CKB = MT + human review
 * pending (standing rule). Every page: FAQPage JSON-LD, booking CTA,
 * compliance footer. Rules: word-initial r = plain REH, never U+0695; «نەشتەرگەری بە شێوازی
 * کرانەوە» = open surgery; «نەشتەرگەری بە نازوور» یان «نەشتەرگەری بە سکبین»;
 * «گەڕانەوە» spelling; consultant = «پسپۆری».
 */

export type FaqPageCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  dek: string;
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
  disclaimer: string;
};

export type FaqPage = {
  slug: string;
  service: ServiceKey;
  en: FaqPageCopy;
  ar: FaqPageCopy;
  ku: FaqPageCopy;
};

const DISCLOSURE_EN =
  "This page is guidance and does not replace an in-person assessment. Individual decisions are made at consultation.";
const DISCLOSURE_AR =
  "هذه الصفحة إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة.";
const DISCLOSURE_KU =
  "ئەم پەڕەیە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت.";
const CTA_CLINIC_EN =
  "Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.";
const CTA_CLINIC_AR =
  "العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.";
const CTA_CLINIC_KU =
  "کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.";

export const FAQ_PAGES: FaqPage[] = [
  {
    slug: "gallbladder",
    service: "gallbladder",
    en: {
      metaTitle: "Gallbladder Questions Answered | Dr. Harman Nanekeli, Erbil",
      metaDescription: "Gallstones, attacks, keyhole removal, diet, and recovery — the gallbladder questions patients ask, answered plainly. Dr. Harman Nanekeli, Erbil.",
      title: "Gallbladder Questions, Answered",
      dek: "The questions patients bring to the clinic about stones, attacks, and surgery — answered the same way we answer them in the room.",
      faqs: [
        { q: "Do gallstones always need surgery?", a: "No. Silent stones that never cause attacks can often be watched with dietary advice and a plan. Once attacks start, surgery is recommended before complications arrive." },
        { q: "What does a gallbladder attack feel like?", a: "Meal-triggered pain under the right ribs lasting hours, sometimes reaching the back or shoulder, often with nausea. Pain beyond six hours with fever or jaundice needs same-day assessment." },
        { q: "Is the operation keyhole or open?", a: "Usually keyhole — laparoscopic surgery (by keyhole technique). Open surgery (by the open method) is reserved for situations where it is safer." },
        { q: "What can I eat after gallbladder removal?", a: "Most people return to a normal diet gradually over a month or two — small meals first, fat added slowly. Few stay restricted long-term." },
        { q: "How long is recovery?", a: "Most return to light work within a week and to full activity within two to four weeks after keyhole removal." },
        { q: "What are the emergency signs?", a: "Fever with pain, yellow skin or eyes, uncontrollable vomiting, or severe abdominal pain mean same-day review — do not wait for the next clinic." }
      ],
      ctaTitle: "Your question not on the list?",
      ctaBody: `Ask it in person — bring your ultrasound and attack history. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة المرارة مجابة | د. هرمان نانەکەلی، أربيل",
      metaDescription: "الحصوات، النوبات، الإزالة بالمناظير، الحمية، والتعافي — أسئلة المرارة التي يسألها المرضى، بإجابات واضحة. د. هرمان نانەکەلی، أربيل.",
      title: "أسئلة المرارة، مجابة",
      dek: "الأسئلة التي يحضرها المرضى إلى العيادة عن الحصوات والعمليات — بالإجابة نفسها التي نجيبها في الغرفة.",
      faqs: [
        { q: "هل الحصوات المرارية تحتاج دائماً جراحة؟", a: "لا. الحصوات الصامتة التي لا تسبب نوبات يمكن مراقبتها غالباً بإرشاد غذائي وخطة. بمجرد بدء النوبات، تُوصى الجراحة قبل وصول المضاعفات." },
        { q: "كيف تشعر نوبة المرارة؟", a: "ألم يُثار بالوجبات تحت الأضلاع اليمنى يستمر ساعات، أحياناً يصل للظهر أو الكتف، غالباً مع غثيان. ألم يتجاوز ست ساعات مع حمى أو يرقان يحتاج تقييماً في اليوم نفسه." },
        { q: "هل العملية بالمناظير أم مفتوحة؟", a: "عادةً بالمناظير — جراحة بالمنظار (بالتقنية المفتاحية). الجراحة المفتوحة (بالطريقة المفتوحة) تُحجز للحالات التي تكون فيها أكثر أماناً." },
        { q: "ماذا آكل بعد إزالة المرارة؟", a: "معظم الناس يعودون لغذاء طبيعي تدريجياً خلال شهر أو شهرين — وجبات صغيرة أولاً والدهون تُضاف ببطء. القليل يبقون مقيدين." },
        { q: "كم تستغرق فترة التعافي؟", a: "معظم الناس يعودون للعمل الخفيف خلال أسبوع وللنشاط الكامل خلال أسبوعين إلى أربعة بعد الإزالة بالمناظير." },
        { q: "ما العلامات الطارئة؟", a: "الحمى مع ألم، أو اصفرار الجلد أو العينين، أو تقيؤ لا يُسيطر عليه، أو ألم شديد في البطن تعني مراجعة في اليوم نفسه." }
      ],
      ctaTitle: "سؤالك ليس في القائمة؟",
      ctaBody: `اسأله حضورياً — أحضر الموجات فوق الصوتية وتاريخ النوبات. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی تورەگەی زەرداو | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "بەردەکانی زەرداب، هێرشەکان، لابردنی بە نەشتەرگەری بە نازوور، خواردن، و چاکبوونەوە — پرسیارەکانی تورەگەی زەرداو بە روونی. د. هەرمان نانەکەلی، هەولێر.",
      title: "پرسیارەکانی تورەگەی زەرداو، بە وەڵام",
      dek: "ئەو پرسیارانەی نەخۆشان بۆ کلینیک دەهێنن دەربارەی بەرد، هێرش، و نەشتەرگەری — بە هەمان وەڵامێکی ئەنجامەکان.",
      faqs: [
        { q: "ئایا بەردەکانی زەرداب هەمیشە پێویستیان بە نەشتەرگەرییە؟", a: "نەخێر. بەردی بێ نیشانەی هەرگیز هێرش دروست ناکات دەکرێت بە رێنمایی خواردن و پلانێک سەیر بکرێت. هەرکاتێک هێرش دەستپێکرد، نەشتەرگەری پێشنیار دەکرێت پێش ئەوەی کێشەکان بگەیشن." },
        { q: "هێرشی تورەگەی زەرداو چۆن هەست دەکات؟", a: "ژانێک کە بە خواردن دەستپێدەکات لەژێر قاچی راستەوە چەند کاتژمێرییە، هەندێک جار گەیشتنە پشت یان شانە، زۆرجار لەگەڵ دڵتێکچوون. ژانی زیاتر لە شەش کاتژمێر لەگەڵ تا یان زەردەبوون پێویستی بە هەڵسەنگاندنی هەمان رۆژە." },
        { q: "ئایا کارەکە نەشتەرگەری بە نازوورە یان بە شێوازی کرانەوە؟", a: "زۆرجار بە نەشتەرگەری بە نازوور (نەشتەرگەری بە سکبین). نەشتەرگەری بە شێوازی کرانەوە بۆ دۆخەکان دەمێنێتەوە کە تیایدا سەلامەتتر بێت." },
        { q: "چی دەتوانم بخۆم دوای دەرخستنی تورەگەی زەرداو؟", a: "زۆربەی خەڵک لە ماوەی مانگێک یان دووەکدا بە هێواشی بە خواردنی ئاسایی دەگەڕێنەوە — خواردنی بچووک یەکەم و چەوری بە هێواشی زیاد دەکرێت. کەمێک ماوەی درێژ دەمێننەوە." },
        { q: "چاکبوونەوەکە چەند کات دەخایەنێت؟", a: "زۆربەی خەڵک لە ماوەی هەفتەیەکدا بۆ کاری سووک دەگەڕێنەوە و لە ماوەی دوو تا چوار هەفتەدا بۆ چالاکی تەواو دوای لابردنی بە نەشتەرگەری بە نازوور." },
        { q: "کوو نیشانەی داروخانەن؟", a: "تا لەگەڵ ژان، زەردەبوونی پەست یان چاو، رشانەوەی وەستانە، یان ژانی توند لە سکدا واتای سەردانی هەمان رۆژن." }
      ],
      ctaTitle: "پرسیارەکەت لە لیستەکەدا نییە؟",
      ctaBody: `لە رووبەڕوودا بیپرسە — سۆنارەکەت و مێژووی هێرشەکانت بهێنە. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  },
  {
    slug: "hernia",
    service: "hernia",
    en: {
      metaTitle: "Hernia Questions Answered | Dr. Harman Nanekeli, Erbil",
      metaDescription: "Inguinal, umbilical, and incisional hernias: mesh, keyhole repair, recurrence, and when a bulge becomes an emergency. Dr. Harman Nanekeli, Erbil.",
      title: "Hernia Questions, Answered",
      dek: "Groin bulges, navel hernias, scar hernias, and mesh — the questions, answered plainly.",
      faqs: [
        { q: "Does every hernia need surgery?", a: "No — small symptom-free hernias can be watched with advice on lifting, cough, and weight. Pain, growth, or obstruction-risk signs tip the balance toward repair." },
        { q: "Is mesh always used?", a: "For most repairs yes: high-quality mesh — used for both open surgery (by the open method) and keyhole — keeps the best long-term rates of staying fixed. The choice is made per case." },
        { q: "Keyhole or open repair — which is better?", a: "Keyhole usually means less wound pain and faster recovery; open surgery (by the open method) remains the right choice for some hernias. Your scan and history decide." },
        { q: "Can a hernia come back after repair?", a: "Recurrence risk falls with mesh technique and rises with smoking, uncontrolled cough, constipation, and weight — prevention is a partnership." },
        { q: "When is a hernia an emergency?", a: "A bulge that becomes hard, painful, or does not flatten when you lie down — especially with vomiting or constipation — needs same-day assessment." },
        { q: "How long is recovery after repair?", a: "Most return to desk work within days to a week after keyhole repair, and to lifting within a few weeks — your surgeon sets the exact limits." }
      ],
      ctaTitle: "A bulge you want examined?",
      ctaBody: `One visit — examination and usually ultrasound — settles it. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة الفتق مجابة | د. هرمان نانەکەلی، أربيل",
      metaDescription: "الفتق الإربي والسرري والتجغيبي: الشِبكة، الإصلاح بالمناظير، الانتكاس، ومتى يصبح الانتفاخ حالة طارئة. د. هرمان نانەکەلی، أربيل.",
      title: "أسئلة الفتق، مجابة",
      dek: "انتفاخات الأربية والفتق السرري والندبات والشِبكة — الأسئلة، بإجابات واضحة.",
      faqs: [
        { q: "هل كل فتق يحتاج جراحة؟", a: "لا — الفتق الصغير بلا أعراض يمكن مراقبته مع إرشاد عن الرفع والكحة والوزن. الألم أو النمو أو علامات خطر الانسداد ترجّح الإصلاح." },
        { q: "هل تُستخدم الشِبكة دائماً؟", a: "في معظم الإصلاحات نعم: شِبكة عالية الجودة — تُستخدم للجراحة المفتوحة (بالطريقة المفتوحة) والمناظير — تمنح أفضل نتائج البقاء على المدى الطويل. الاختيار يُتخذ لكل حالة." },
        { q: "المناظير أم المفتوحة — أيهما أفضل؟", a: "المناظير تعادةً ألماً أقل وتعافياً أسرع؛ والجراحة المفتوحة (بالطريقة المفتوحة) تبقى الخيار الصحيح لبعض الفتق. صورتك وتاريخك يقرران." },
        { q: "هل يمكن أن يعود الفتق بعد الإصلاح؟", a: "خطر الانتكاس ينخفض بتقنية الشِبكة ويرتفع مع التدخين والكحة غير المسيطر عليها والإمساك والوزن — المنع شراكة." },
        { q: "متى يكون الفتق حالة طارئة؟", a: "انتفاخ يصبح صلباً أو مؤلماً أو لا يتسطح عند الاستلقاء — خاصة مع التقيؤ أو الإمساك — يحتاج تقييماً في اليوم نفسه." },
        { q: "كم تستغرق فترة التعافي؟", a: "معظم الناس يعودون للمكتب خلال أيام إلى أسبوع بعد الإصلاح بالمناظير، وإلى الرفع خلال أسابيع — جراحك يحدد الحدود." }
      ],
      ctaTitle: "تريد فحص انتفاخ؟",
      ctaBody: `زيارة واحدة — فحص وعادةً موجات فوق الصوتية — تكفي. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی فتق | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "فتقی سەرمیزەلان، فتقی ناوک، و فتقی برینی نەشتەرگەری: مێش (شەبەکە)، چاککردنەوەی بە نەشتەرگەری بە نازوور، دووبارەبوونەوە، و کەی قوڕبوونەوە دەبێتە داروخانەیی. د. هەرمان نانەکەلی، هەولێر.",
      title: "پرسیارەکانی فتق، بە وەڵام",
      dek: "قوڕبوونەوەی سەرمیزەلان، فتقی ناوک، فتقی برین، و مێش — پرسیارەکان، بە روونی.",
      faqs: [
        { q: "ئایا هەموو فتقێک پێویستی بە نەشتەرگەرییە؟", a: "نەخێر — فتقی بچووکی بێ نیشانە دەکرێت سەیر بکرێت لەگەڵ رێنمایی دەربارەی هەڵگرتن و کۆکبوون و کێش. ژان، گەورەبوون، یان نیشانەکانی مەترسی داخستن ئاماژە بۆ چاککردنەوەن." },
        { q: "ئایا مێش هەمیشە بەکاردێت؟", a: "بۆ زۆربەی چاککردنەوەکان بەڵێ: مێشی بەکوالیتی بەرز — بۆ نەشتەرگەری بە شێوازی کرانەوە و نەشتەرگەری بە نازوور — باشترین ئاستی مایەوەی درێژمایی دەدات. هەڵبژاردن بۆ هەر کەسێک جیا دەکرێت." },
        { q: "چاککردنەوەی بە نەشتەرگەری بە نازوور یان بە شێوازی کرانەوە — کام باشترە؟", a: "نەشتەرگەری بە نازوور زۆرجار ژانی برینی کەمتر و چاکبوونەوەی خێراتر؛ و نەشتەرگەری بە شێوازی کرانەوە هێشتا هەڵبژاردنی راستە بۆ هەندێک فتق. وێنەکەت و مێژووت بڕیار دەدەن." },
        { q: "ئایا لەوانەیە فتقەکە دووبارە بێتەوە دوای چاککردنەوە؟", a: "مەترسی دووبارەبوونەوە لەگەڵ تەکنیکی مێش دادەبەزێت و لەگەڵ کەشتن و کۆکبوونی وەستانە و قەپەزبوون و کێش دەکەوێتەوە — پاراستن هاوکارییەکە." },
        { q: "کەی فتق داروخانەییە؟", a: "قوڕبوونەوەیەک کە سەخت دەبێت یان ژان دەدات یان کاتێک دادەنیت پەتی نابێتەوە — بەتایبەت لەگەڵ رشانەوە یان قەپەزبوون — پێویستی بە هەڵسەنگاندنی هەمان رۆژە." },
        { q: "چاکبوونەوەکە چەند کات دەخایەنێت؟", a: "زۆربەی خەڵک لە ماوەی چەند رۆژەوە تا هەفتەیەکدا بۆ کاری میز دوای چاککردنەوەی بە نەشتەرگەری بە نازوور دەگەڕێنەوە، و بۆ هەڵگرتن لە ماوەی چەند هەفتەیەکدا — نەشتەرگەرەکەت سنوورەکان دیاری دەکات." }
      ],
      ctaTitle: "قوڕبوونەوەیەکت دەتەوێت بپچڕێتەوە؟",
      ctaBody: `سەردانێکیەک — پشکنین و زۆرجار سۆنار — بسە. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  },
  {
    slug: "colorectal",
    service: "colorectal",
    en: {
      metaTitle: "Colorectal & Anal Questions Answered | Dr. Harman Nanekeli, Erbil",
      metaDescription: "Hemorrhoids, fissures, fistulas, rectal bleeding, and colonoscopy — the colorectal questions, answered plainly. Dr. Harman Nanekeli, Erbil.",
      title: "Colorectal Questions, Answered",
      dek: "Bleeding, pain, and the questions people hesitate to ask — answered without embarrassment.",
      faqs: [
        { q: "Is rectal bleeding always hemorrhoids?", a: "No — bleeding has many causes and the pattern matters. Any new or changing bleeding deserves examination; bright blood at the end of defecation is often piles, but the assessment is what makes that call." },
        { q: "Do hemorrhoids always need surgery?", a: "Most are managed with fiber, fluids, and habits. Banding is for removal-only cases; surgery is reserved for prolapsed or resistant disease." },
        { q: "What is an anal fissure and why does it hurt so much?", a: "A small tear at the anal margin — pain during and after bowel movements, sometimes with a bright streak of blood. Most heal with stool softening and topical treatment; chronic ones are treated surgically." },
        { q: "When do I need a colonoscopy?", a: "New bleeding after forty-five, changing bowel habits, weight loss, or a family history of cancer or polyps are all reasons to discuss one — it is prevention at its most concrete." },
        { q: "What is anal fistula?", a: "A small infected track near the anus that drains intermittently — it does not heal on its own and is treated with a staged, sphincter-protecting approach." },
        { q: "Are these problems embarrassing to you as a surgeon?", a: "They are everyday surgical problems, assessed with the same professionalism as any other. Coming early is what keeps them simple." }
      ],
      ctaTitle: "Something you have been putting off?",
      ctaBody: `Assessment is quick, professional, and without embarrassment. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة القولون والمستقيم مجابة | د. هرمان نانەکەلی، أربيل",
      metaDescription: "البواسير والشقوق والنواسير ونزيف المستقيم والتنظير القولوني — أسئلة القولون، بإجابات واضحة. د. هرمان نانەکەلی، أربيل.",
      title: "أسئلة القولون والمستقيم، مجابة",
      dek: "النزيف والألم والأسئلة التي يتردد الناس في طرحها — بلا إحراج.",
      faqs: [
        { q: "هل نزيف المستقيم دائماً بواسير؟", a: "لا — للنزيف أسباب كثيرة والنمط مهم. أي نزيف جديد أو متغير يستحق فحصاً؛ الدم الأحمر في نهاية الإخراج غالباً دوالي، لكن التقييم هو ما يحسم." },
        { q: "هل البواسير تحتاج دائماً جراحة؟", a: "أغلبها يُدار بالألياف والسوائل والعادات. الرباط للإزالة فقط؛ والجراحة للحالات النازفة أو المقاومة." },
        { q: "ما هو شق الشرج ولماذا يؤلم كثيراً؟", a: "تمزق صغير عند حافة الشرج — ألم أثناء وبعد الإخراج، أحياناً مع خط أحمر. معظمها يلتئم بتنعيم البراز وعلاج موضعي؛ والمزمن يُعالج جراحياً." },
        { q: "متى أحتاج تنظيراً قولونياً؟", a: "نزيف جديد بعد الأربعين، تغير عادات الإخراج، فقدان وزن، أو تاريخ عائلي للسرطان أو الحليمات — كلها أسباب لمناقشته؛ إنه وقاية بأكثر صورها وضوحاً." },
        { q: "ما هو ناسور الشرج؟", a: "مسار مصغير ملتهب قرب الشرج يفرز بشكل متقطع — لا يلتئم من تلقاء نفسه ويُعالج بمقاربة مرحلية تحمي العاصرة." },
        { q: "هل هذه المشاكل محرجة بالنسبة لك كجراح؟", a: "إنها مشاكل جراحية يومية، تُقيَّم بالاحترافية نفسها. المبادرة المبكرة هي ما يبقيها بسيطة." }
      ],
      ctaTitle: "شيء كنت تؤجله؟",
      ctaBody: `التقييم سريع ومهني وبلا إحراج. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی رێکە و کۆم | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "مایەسیری، شەقبووونی کۆم، ناسور، خوێنرۆشتنی رێکە، و کۆلۆنۆسکۆپ — پرسیارەکانی رێکە، بە روونی. د. هەرمان نانەکەلی، هەولێر.",
      title: "پرسیارەکانی رێکە و کۆم، بە وەڵام",
      dek: "خوێنڕۆشتن، ژان، و ئەو پرسیارانەی خەڵک دودەیان لێ هەیە — بەبێ شەرم.",
      faqs: [
        { q: "ئایا خوێنرۆشتنی رێکە هەمیشە مایەسیرییە؟", a: "نەخێر — خوێنڕۆشتن هۆکاری زۆری هەیە و شێوازەکە گرنگە. هەموو خوێنرۆشتنێکی نوێ یان گۆڕاو شایستەی پشکنینە؛ خوێنی رەنگ تۆخ لە کۆتایی دەرکەوتنەوەدا زۆرجار مایەسیرییە، بەڵام هەڵسەنگاندنەکەیە کە بڕیار دەدات." },
        { q: "ئایا مایەسیری هەمیشە پێویستی بە نەشتەرگەرییە؟", a: "زۆربەیان بە ریشا و خواردنەوە و رەفتار رێک دەخرێنەوە. باندینگ تەنها بۆ لابردنە؛ و نەشتەرگەری بۆ دۆخە خواردەکەوتوو یان بەرگریکارەکان." },
        { q: "شەقبووونی کۆم چییە و بۆچی زۆر ژان دەدات؟", a: "پارێزەیەکی بچووک لە لێوارەی کۆمدا — ژان لە کاتی پیسایی و دواییدا، هەندێک جار لەگەڵ هێڵەکی رەنگ تۆخ. زۆربەیان بە نەرمکردنەوەی پیسایی و چارەسەری دەرمانی چاک دەبنەوە؛ و بەردەوامەکانی نەشتەرگەری دەکرێت." },
        { q: "کەی پێویستم بە کۆلۆنۆسکۆپە؟", a: "خوێنرۆشتنی نوێ دوای چل و پێنج ساڵ، گۆڕانی رەفتاری پیسایی، کەمبوونی کێش، یان مێژووی خێزانی شێرپەنجە یان پۆلیپ — هەمووی هۆکارن بۆ قسەکردن لەسەر یەکێک؛ پاراستنیەکە بە روونترین شێوە." },
        { q: "ناسوری کۆم چییە؟", a: "رێگایەکی بچووکی هەوکراو نزیکی کۆمدا کە بە کاتی جیاواز دەبارێتەوە — بە تەنها چاک نابێتەوە و بە رێگایەکی پلەیی پاراستنی دەکرێت کە دەستگیرەکە دەپارێزێت." },
        { q: "ئایا ئەم کێشانە وەک نەشتەرگەر بۆ تۆ شەرمندەن؟", a: "کێشە نەشتەرگەرییە رۆژانەن، بە هەمان پسپۆری هەڵدەسەنگرێن وەک هەر کێشەیەکی تر. بەرەوپێش هاتن ئەوەیە کە سادەیان دەهێڵێتەوە." }
      ],
      ctaTitle: "شتێکت هەیە کە دووری خستووەتەوە؟",
      ctaBody: `هەڵسەنگاندن خێرا، پسپۆرانە، و بەبێ شەرم. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  },
  {
    slug: "thyroid",
    service: "thyroid",
    en: {
      metaTitle: "Thyroid Surgery Questions Answered | Dr. Harman Nanekeli, Erbil",
      metaDescription: "Thyroid nodules, goiter, surgery, voice and calcium risks, and recovery — the thyroid questions, answered plainly. Dr. Harman Nanekeli, Erbil.",
      title: "Thyroid Questions, Answered",
      dek: "Nodules, goiter, the operation, and the two risks patients ask about most — voice and calcium.",
      faqs: [
        { q: "Does a thyroid nodule mean cancer?", a: "No — most nodules are benign and only a small minority are malignant, most of those indolent and treatable. Ultrasound and, if needed, needle biopsy sort them." },
        { q: "When does a goiter need surgery?", a: "When it compresses the windpipe or esophagus, grows visibly, overproduces hormone, or carries suspicious nodules — size alone is not the only reason." },
        { q: "What are the risks of thyroid surgery?", a: "The two patients ask about most: the voice nerve and the calcium glands. Both are protected at every step — temporary calcium drop is the commoner issue and is monitored and covered." },
        { q: "Why does calcium drop after thyroid surgery?", a: "The tiny calcium glands beside the thyroid can go quiet after the operation — the risk is highest after total thyroid removal, and monitoring catches it early. Our team's published research examined exactly this question." },
        { q: "Will I have a long scar?", a: "The incision is placed low in a natural skin crease and heals finely in most people; scar care guidance is part of follow-up." },
        { q: "How long is recovery?", a: "Most go home within a day or two after surgery and return to light work within one to two weeks, with voice settling over a few weeks." }
      ],
      ctaTitle: "A nodule, a goiter, or a question about your scan?",
      ctaBody: `Bring your ultrasound and reports — the reading is the visit. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة جراحة الغدة الدرقية مجابة | د. هرمان نانەکەلی، أربيل",
      metaDescription: "عقيدات الدرقية والدرقية التضخمية والجراحة ومخاطر الصوت والكالسيوم والتعافي — أسئلة الدرقية، بإجابات واضحة. د. هرمان نانەکەلی، أربيل.",
      title: "أسئلة الدرقية، مجابة",
      dek: "العقيدات والتضخم والعملية والخطران اللذان يسأل عنهما المرضى أكثر — الصوت والكالسيوم.",
      faqs: [
        { q: "هل عقدة الدرقية تعني سرطاناً؟", a: "لا — معظم العقد حميدة وأقلية صغيرة فقط خبيثة، ومعظم تلك هادئة وقابلة للعلاج. الموجات والخزعة عند الحاجة تصنفها." },
        { q: "متى يحتاج التضخم الدرقي جراحة؟", a: "عندما يضغط القصبة أو المريء، أو ينمو بشكل ظاهر، أو يفرز هرموناً بزيادة، أو يحمل عقداً مشبوهة — الحجم وحده ليس السبب الوحيد." },
        { q: "ما مخاطر جراحة الدرقية؟", a: "الخطران اللذان يسأل عنهما المرضى أكثر: العصب الصوتي وغدد الكالسيوم. كلاهما يُحمى في كل خطوة — انخفاض الكالسيوم المؤقت هو الشائعة ويُراقَب ويُغطى." },
        { q: "لماذا ينخفض الكالسيوم بعد جراحة الدرقية؟", a: "غدد الكالسيوم الدقيقة بجوار الدرقية قد تهدأ بعد العملية — الخطر أعلى بعد الاستئصال الكامل، والمراقبة تكتشفه مبكراً. بحث فريقنا المنشور فحص هذا السؤال تحديداً." },
        { q: "هل سيكون لدي ندبة طويلة؟", a: "الشق يُوضع منخفضاً في ثنية طبيعية ويلتئم بدقة عند معظم الناس؛ وإرشادات عناية الندبة جزء من المتابعة." },
        { q: "كم تستغرق فترة التعافي؟", a: "معظم الناس يخرجون خلال يوم أو يومين ويعودون للعمل الخفيف خلال أسبوع إلى أسبوعين، والصوت يستقر عبر أسابيع." }
      ],
      ctaTitle: "عقدة، أو تضخم، أو سؤال عن أشعتك؟",
      ctaBody: `أحضر الموجات والتقارير — القراءة هي الزيارة. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی نەشتەرگەری رژێنی دەرەقی | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "گرێی رژێنی دەرەقی، گەورەبوونی رژێنی دەرەقی، نەشتەرگەری، مەترسی دەنگ و کالسیۆم، و چاکبوونەوە — پرسیارەکانی رژێنی دەرەقی، بە روونی. د. هەرمان نانەکەلی، هەولێر.",
      title: "پرسیارەکانی رژێنی دەرەقی، بە وەڵام",
      dek: "گرێکان، گەورەبوون، نەشتەرگەرییەکە، و ئەو دوو مەترسیانەی نەخۆشان زیاتر دەیانپرسن — دەنگ و کالسیۆم.",
      faqs: [
        { q: "ئایا گرێی رژێنی دەرەقی واتای شێرپەنجەیە؟", a: "نەخێر — زۆربەی گرێکان کەلێنن و تەنها کەمێک خۆنن، و زۆربەی ئەوانیش هێواش و چارەسەرکراون. سۆنار و، ئەگەر پێویست بوو، تیشک وەرگرتنەکەیان دادەبەزێتەوە." },
        { q: "کەی گەورەبوونی رژێنی دەرەقی پێویستی بە نەشتەرگەرییە؟", a: "کاتێک بۆری هەناسە یان سەرەکی دەفشارێت، یان بە روونی گەورە دەبێت، یان زیاتر لە پێوەندی هۆرمۆن دروست دەکات، یان گرێی گومانلێکراوی هەبێت — قەبارە بە تەنها هۆکار نییە." },
        { q: "مەترسییەکانی نەشتەرگەری رژێنی دەرەقی چین؟", a: "ئەو دووانەی نەخۆشان زیاتر دەیانپرسن: عەصبی دەنگ و رژێنەکانی کالسیۆم. هەردووک لە هەر هەنگاوێکدا پاراستراون — کەمبوونی کاتی کالسیۆم باوەترین کێشەیە و سەیر و دەپۆشرێتەوە." },
        { q: "بۆچی کالسیۆم دادەبەزێت دوای نەشتەرگەری رژێنی دەرەقی؟", a: "رژێنەکانی بچووکی کالسیۆم لەتی رژێنی دەرەقی دەتوانن دوای نەشتەرگەرییەکە بەجێ بکەونەوە — مەترسییەکە لە دوای هەڵگرتنی تەواوی رژێنی دەرەقیدا زۆرترە، و چاودێری زوو دەیگیرێتەوە. لێکۆڵینەوەی بڵاوکراوەتەوەی تیمەکەمان راستەوخۆ ئەم پرسیارەیەی لێکۆڵیوەتەوە." },
        { q: "ئایا برینێکی درێژم دەبێت؟", a: "برینەکە لە ژێر هێڵی سروشتی پێست دادەنرێت و لە زۆربەی خەڵکدا بە وردی چاک دەبێتەوە؛ رێنمایی چاودێری برین بەشێکە لە شوێنکەوتن." },
        { q: "چاکبوونەوەکە چەند کات دەخایەنێت؟", a: "زۆربەی خەڵک لە ماوەی یەک یان دوو رۆژدا دەرچن و لە ماوەی یەک تا دوو هەفتەدا بۆ کاری سووک دەگەڕێنەوە، و دەنگ لە ماوەی چەند هەفتەیەکدا دادەنێتەوە." }
      ],
      ctaTitle: "گرێیەک، گەورەبوونێک، یان پرسیارێک دەربارەی وێنەکەت؟",
      ctaBody: `سۆنار و راپۆرتەکانت بهێنە — خوێندنەوەکەیە سەردانەکە. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  },
  {
    slug: "breast",
    service: "breast",
    en: {
      metaTitle: "Breast Questions Answered | Dr. Harman Nanekeli, Erbil",
      metaDescription: "Breast lumps, self-checks, imaging, gynecomastia, and breast cancer surgery — the breast questions, answered plainly. Dr. Harman Nanekeli, Erbil.",
      title: "Breast Questions, Answered",
      dek: "Lumps, checks, imaging, and cancer questions — answered the way we answer them in the room.",
      faqs: [
        { q: "I found a lump — does it mean cancer?", a: "Most breast lumps are benign — cysts and fibroadenomas are far commoner than cancer. Any new lump still deserves examination and imaging; that is what separates the two." },
        { q: "How should I check my breasts?", a: "A monthly self-check a week after your period: look in the mirror, then feel for lumps, skin changes, or nipple discharge. A check brings awareness, not diagnosis — new changes get examined." },
        { q: "What is a mammogram and does it hurt?", a: "Mammography is an X-ray of the breast; compression lasts seconds per view. It is the screening tool that finds changes before they can be felt." },
        { q: "What is gynecomastia and can it be treated?", a: "Male breast enlargement — common in teenagers and with weight or medications. When it persists, liposuction and gland removal give a flat, natural chest contour through small incisions." },
        { q: "Is breast-conserving surgery as safe as mastectomy?", a: "For eligible tumors, survival is equal — the difference is the extent of the operation and the radiotherapy that follows." },
        { q: "When is a breast problem an emergency?", a: "A hot, red, rapidly enlarging breast with fever needs same-day review; and any new lump that grows quickly or dims the skin deserves prompt assessment." }
      ],
      ctaTitle: "A change you noticed?",
      ctaBody: `Examination and imaging in one visit — with a clear answer. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة الثدي مجابة | د. هرمان نانەکەلی، أربيل",
      metaDescription: "كتل الثدي والفحص الذاتي والتصوير والتثدي وجراحة سرطان الثدي — أسئلة الثدي، بإجابات واضحة. د. هرمان نانەکەلی، أربيل.",
      title: "أسئلة الثدي، مجابة",
      dek: "الكتل والفحص والتصوير وأسئلة السرطان — بالإجابة نفسها التي نجيبها في الغرفة.",
      faqs: [
        { q: "وجدت كتلة — هل يعني ذلك سرطاناً؟", a: "أغلب كتل الثدي حميدة — الأكياس والأورام الغدية الليفية أشيع بكثير من السرطان. أي كتلة جديدة تستحق فحصاً وتصويراً؛ وهو ما يفصل بينهما." },
        { q: "كيف أفحص ثديي؟", a: "فحص ذاتي شهري بعد الدورة بأسبوع: انظري في المرآة ثم احسسي بالكتل أو تغيرات الجلد أو إفرازات الحلمة. الفحص يجلب وعي لا تشخيصاً — التغيرات الجديدة تُفحص." },
        { q: "ما هو التصوير الشعاعي للثدي وهل يؤلم؟", a: "التصوير الشعاعي أشعة سينية للثدي؛ والضغط ثوانٍ لكل وضعية. إنه أداة الفحص التي تكتشف التغيرات قبل أن تُلمس." },
        { q: "ما هو تثدي الرجال وهل يُعالج؟", a: "تضخم ثدي الرجل — شائع في المراهقة ومع الوزن أو الأدوية. عندما يستمر، شفط الدهون وإزالة الغدة يمنحان ملمساً مسطحاً وطبيعياً عبر شقوق صغيرة." },
        { q: "هل الجراحة المحافظة على الثدي بقدر أمان الاستئصال؟", a: "للأورام المؤهلة، البقاء متساوٍ — الفرق في اتساع العملية والعلاج الشعاعي الذي يليها." },
        { q: "متى تكون مشكلة الثدي حالة طارئة؟", a: "ثدي أحمر ساخن متضخم بسرعة مع حمى يحتاج مراجعة في اليوم نفسه؛ وأي كتلة جديدة تنمو بسرعة أو تغير لون الجلد تستحق تقييماً عاجلاً." }
      ],
      ctaTitle: "تغير لاحظتيه؟",
      ctaBody: `فحص وتصوير في زيارة واحدة — بإجابة واضحة. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی مەمک | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "گرێی مەمک، پشکنینی خۆیی مەمک، وێنەبرداری مەمک، بە مەمکبوونی پیاوان، و نەشتەرگەری شێرپەنجەی مەمک — پرسیارەکانی مەمک، بە روونی. د. هەرمان نانەکەلی، هەولێر.",
      title: "پرسیارەکانی مەمک، بە وەڵام",
      dek: "گرێ، پشکنین، وێنەبرداری، و پرسیارەکانی شێرپەنجە — بە هەمان وەڵامێکی ئەنجامەکان.",
      faqs: [
        { q: "گرێیەکم دۆزییەوە — ئایا واتای شێرپەنجەیە؟", a: "زۆربەی گرێی مەمک کەلێنن — کیسە و فیبرۆئادینۆما زۆر باوترن لە شێرپەنجە. هەموو گرێیەکی نوێ هێشتا شایستەی پشکنین و وێنەبردارییە؛ ئەوەیە کە جیایان دەکاتەوە." },
        { q: "چۆن مەمکەکانم بپچڕێمەوە؟", a: "پشکنینی خۆیی مانگانە هەفتەیەک دوای مانگانەت: لە ئاوێنەکەدا سەیر بکە، پاشان بگەڕێ بەدوای گرێ یان گۆڕانی پەست یان دەرهێنانی سووکە. پشکنین ئاگاداری دەهێنێت، نەک دیاریکردن — گۆڕانی نوێ دەپچڕێتەوە." },
        { q: "مامۆگرام (وێنەبرداری مەمک) چییە و ئایا ژان دەدات؟", a: "مامۆگرام تیشکی ئیکسرۆنی مەمکە؛ فشارکردنەکە چەند چرکەیە بۆ هەر وێنەیەک. ئامرازی پشکنینەکەیە کە گۆڕانەکان پێش ئەوەی بگیرێنەوە دەدۆزێتەوە." },
        { q: "بە مەمکبوونی پیاوان چییە و ئایا چارەسەر دەکرێت؟", a: "گەورەبوونی مەمکی پیاوان — باوە لە تەمەنیدا و لەگەڵ کێش یان دەرمانەکان. کاتێک بەردەوام بێت، دەرخستنی چەوری و لابردنی رژێن مەمکێکی پەتی و سروشتی دەدات بە برینی بچووک." },
        { q: "ئایا نەشتەرگەری پاراستنی مەمک وەک دەرخستنی مەمک سەلامەتە؟", a: "بۆ گرێ گونجاوەکان، ژیان هاوتایە — جیاوازییەکە لە فراوانی کارەکە و چارەسەری تیشکیی دواییدایە." },
        { q: "کەی کێشەیەکی مەمک داروخانەییە؟", a: "مەمکێکی گەرم، سوور، خێرا گەورەبوو لەگەڵ تا پێویستی بە سەردانی هەمان رۆژە؛ و هەموو گرێیەکی نوێی خێرا گەورەبوو یان پەستی تاریککراو شایستەی هەڵسەنگاندنی خێرايە." }
      ],
      ctaTitle: "گۆڕانێکت هەستی پێ کردووە؟",
      ctaBody: `پشکنین و وێنەبرداری لە یەک سەرداندا — لەگەڵ وەڵامێکی روون. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  },
  {
    slug: "bariatric",
    service: "bariatric",
    en: {
      metaTitle: "Bariatric & Weight-Loss Surgery Questions | Dr. Harman Nanekeli, Erbil",
      metaDescription: "Sleeve, bypass, who qualifies, vitamins, regain, and revision — the weight-loss surgery questions, answered plainly. Dr. Harman Nanekeli, Erbil.",
      title: "Weight-Loss Surgery Questions, Answered",
      dek: "Qualification, methods, life after, and regain — the questions, answered without pressure.",
      faqs: [
        { q: "Who qualifies for weight-loss surgery?", a: "BMI from 40, or from 35 with conditions like diabetes, sleep apnea, or joint disease; earlier in some uncontrolled cases. Assessment includes diet history, tests, and a real conversation." },
        { q: "Which operation is best — sleeve or bypass?", a: "Neither is 'best' in the abstract: sleeve gastrectomy and bypass each suit different profiles; the choice is tailored to your metabolism, reflux, and diabetes status." },
        { q: "Are the results permanent?", a: "The operation is a tool: durable for most who follow the program — protein first, vitamins, follow-up. It is powerful, not magic." },
        { q: "What vitamins will I need?", a: "After any bariatric operation: multivitamin, vitamin D, calcium, and periodic B12 and iron — blood tests at intervals keep the doses right." },
        { q: "What if the weight comes back?", a: "Regain years after surgery is common and treatable — a checkpoint, not a failure. Most turnarounds are medical; revision is case-by-case after full assessment." },
        { q: "Is banding an option?", a: "Banding is performed for removal-only now — modern programs use sleeve, bypass, and tailored procedures instead." }
      ],
      ctaTitle: "Wondering if you qualify?",
      ctaBody: `An honest assessment — including 'not yet' when that is the answer. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة جراحة السمنة وتخسيس الوزن | د. هرمان نانەکەلی، أربيل",
      metaDescription: "الكمّان، المجازة، الأهلية، الفيتامينات، الاسترجاع، والمراجعة — أسئلة جراحة السمنة، بإجابات واضحة. د. هرمان نانەکەلی، أربيل.",
      title: "أسئلة جراحة السمنة، مجابة",
      dek: "الأهلية والطرق والحياة بعدها والاسترجاع — الأسئلة، بلا ضغط.",
      faqs: [
        { q: "من يتأهل لجراحة السمنة؟", a: "مؤشر كتلة من ٤٠، أو من ٣٥ مع حالات كالسكري أو انقطاع النفس النومي أو أمراض المفاصل؛ وأبكر في بعض الحالات غير المسيطر عليها. التقييم يشمل تاريخ الحمية والفحوصات وحواراً حقيقياً." },
        { q: "أي عملية أفضل — الكّمان أم المجازة؟", a: "لا يوجد 'أفضل' مطلقاً: قص المعدة والمجازة تناسبان ملفات مختلفة؛ والاختيار يُفصَّل حسب أيضك والارتجاع وحالة السكري." },
        { q: "هل النتائج دائمة؟", a: "العملية أداة: دائمة لمعظم من يتبع البرنامج — بروتين أولاً، فيتامينات، متابعة. إنها قوية لا سحرية." },
        { q: "ما الفيتامينات التي سأحتاجها؟", a: "بعد أي عملية سمنة: متعدد الفيتامينات، فيتامين د، الكالسيوم، وB12 والحديد دورياً — تحاليل دم دورية تبقي الجرعات صحيحة." },
        { q: "ماذا لو عاد الوزن؟", a: "الاسترجاع بعد سنوات شائع وقابل للعلاج — نقطة تفتيش لا فشلاً. معظم التحسينات طبية؛ والمراجعة الجراحية حالة بحالة بعد تقييم كامل." },
        { q: "هل الحلقة خيار؟", a: "الحلقة تُجرى للإزالة فقط الآن — البرامج الحديثة تستخدم الكّمان والمجازة والإجراءات المفصّلة بدلاً منها." }
      ],
      ctaTitle: "تتساءل إن كنت مؤهلاً؟",
      ctaBody: `تقييم صادق — بما في ذلك 'ليس بعد' عندما تكون تلك الإجابة. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی نەشتەرگەری کێشکەمی | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "نەشتەرگەری گاژە (کەمکردنەوەی کێش)، کام جۆر، چ کەس گونجاوە، ڤیتامین، گەڕانەوەی کێش، و راستکردنەوە — پرسیارەکانی کێشکەمی، بە روونی. د. هەرمان نانەکەلی، هەولێر.",
      title: "پرسیارەکانی نەشتەرگەری کێشکەمی، بە وەڵام",
      dek: "گونجاوی، رێگاکان، ژیانی دواییدا، و گەڕانەوەی کێش — پرسیارەکان، بەبێ فشار.",
      faqs: [
        { q: "چ کەس گونجای نەشتەرگەری کێشکەمییە؟", a: "BMI لە ٤٠ـەوە، یان لە ٣٥ـەوە لەگەڵ دۆخەکان وەک شەکرە، وەستانی هەناسە لە خەو، یان نەخۆشی ئەستوون؛ و لە هەندێک دۆخی وەستانەدا زووتر. هەڵسەنگاندنەکە مێژووی خواردن و تاقیکردنەوەکان و قسەیەکی راستەقینە لەخۆدەگرێت." },
        { q: "کام نەشتەرگەری باشترە — گاژە یان گەڕاندنەوە؟", a: "هیچیان لە بیرۆکەدا 'باشتر' نییە: نەشتەرگەری گاژە و گەڕاندنەوە هەردووک پرۆفایلی جیاواز گونجاون؛ هەڵبژاردن بەپێی میتابۆلیزم و گەڕانەوەی ترشەلۆکی و دۆخی شەکرەت دەکرێت." },
        { q: "ئایا ئەنجامەکان بەردەوامن؟", a: "نەشتەرگەرییەکە ئامرازێکە: بەردەوام بۆ زۆربەی ئەو کەسانەی شوێنی بەرنامەکە دەکەن — پرۆتین یەکەم، ڤیتامین، شوێنکەوتن. بەهێزە، نەک سیحر." },
        { q: "چ ڤیتامینەکانم پێویستە؟", a: "دوای هەموو نەشتەرگەرییەکی کێشکەمی: فرەڤیتامین، ڤیتامین D، کالسیۆم، و B12 و ئاسن بە کاتی جیاواز — تاقیکردنەوەی خوێن بە کاتەکان دە رێژەکان راست دەهێڵێتەوە." },
        { q: "ئەگەر کێشەکە گەڕایەوە چی؟", a: "گەڕانەوەی کێش دوای ساڵان باوە و چارەسەر دەکرێت — خاڵێکی پشکنینە، نەک شکست. زۆربەی گۆڕینەکان پزیشکین؛ و نەشتەرگەری راستکردنەوە بەپێی هەر کەسێک دوای هەڵسەنگاندنی تەواو." },
        { q: "ئایا دەبەکە هەڵبژاردنێکە؟", a: "دەبەکە ئێستا تەنها بۆ لابردن ئەنجام دەدرێت — بەرنامە مۆدێرنەکان لە جیاتیدا نەشتەرگەری گاژە و گەڕاندنەوە و رەفتاری تایبەت بەکاردەهێنن." }
      ],
      ctaTitle: "بیر دەکەیت ئایا گونجایت؟",
      ctaBody: `هەڵسەنگاندنێکی راست — بە تایبەتی "هنێک نەخێر" کاتێک ئەوەیە وەڵامەکە. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  },
  {
    slug: "laparoscopy",
    service: "laparoscopy",
    en: {
      metaTitle: "Keyhole Surgery Questions Answered | Dr. Harman Nanekeli, Erbil",
      metaDescription: "What keyhole surgery is, its advantages, conversion to open, and recovery — the laparoscopic surgery questions, answered plainly. Dr. Harman Nanekeli, Erbil.",
      title: "Keyhole Surgery Questions, Answered",
      dek: "Camera surgery, small incisions, and the honest limits — the questions, answered.",
      faqs: [
        { q: "What is keyhole surgery exactly?", a: "Laparoscopic surgery (by keyhole technique): working through small incisions with a camera and fine instruments. Less pain, shorter stay, earlier return to food and work." },
        { q: "Is it suitable for every operation?", a: "No — it is the standard for most gallbladder, hernia, appendix, and diagnostic work; open surgery (by the open method) is safer for emergencies, large tumors, and dense adhesions." },
        { q: "What does 'conversion to open' mean?", a: "A safety decision made during surgery when keyhole cannot proceed safely — not a failure, and it should be explained to you as one." },
        { q: "Will I be asleep?", a: "Yes — general anesthesia, with the anesthetist with you throughout; some minor procedures use other techniques." },
        { q: "How many incisions and what about scars?", a: "Usually three to four small incisions that heal into fine marks; scar care guidance is part of follow-up." },
        { q: "How fast is recovery?", a: "Most go home the same day or the next after keyhole procedures and return to desk work within days." }
      ],
      ctaTitle: "Is keyhole right for your case?",
      ctaBody: `Bring your scan — an honest answer about both routes. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة الجراحة بالمناظير مجابة | د. هرمان نانەکەلی، أربيل",
      metaDescription: "ما هي جراحة المناظير، مزاياها، التحويل إلى المفتوحة، والتعافي — أسئلة الجراحة بالمنظار، بإجابات واضحة. د. هرمان نانەکەلی، أربيل.",
      title: "أسئلة الجراحة بالمناظير، مجابة",
      dek: "جراحة الكاميرا والشقوق الصغيرة والحدود الصادقة — الأسئلة، مجابة.",
      faqs: [
        { q: "ما هي جراحة المناظير بالضبط؟", a: "جراحة بالمنظار (بالتقنية المفتاحية): العمل عبر شقوق صغيرة بكاميرا وأدوات دقيقة. ألم أقل، إقامة أقصر، عودة أسرع للطعام والعمل." },
        { q: "هل تناسب كل عملية؟", a: "لا — إنها المعيار لمعظم عمل المرارة والفتق والزائدة والتشخيص؛ والجراحة المفتوحة (بالطريقة المفتوحة) أكثر أماناً للطوارئ والأورام الكبيرة والالتصاقات الكثيفة." },
        { q: "ماذا يعني 'التحويل إلى المفتوحة'؟", a: "قرار أمان يُتخذ أثناء الجراحة عندما لا يمكن المضي بالمناظير بأمان — ليس فشلاً، ويجب شرحه لك كذلك." },
        { q: "هل سأنام أثناء العملية؟", a: "نعم — تخدير عام، مع طبيب التخدير معك طوال العملية؛ وبعض الإجراءات البسيطة تستخدم تقنيات أخرى." },
        { q: "كم شقاً وماذا عن الندبات؟", a: "عادةً ثلاثة إلى أربعة شقوق صغيرة تلتئم بعلامات دقيقة؛ وإرشادات عناية الندبة جزء من المتابعة." },
        { q: "ما سرعة التعافي؟", a: "معظم الناس يخرجون في اليوم نفسه أو التالي بعد إجراءات المناظير ويعودون للمكتب خلال أيام." }
      ],
      ctaTitle: "هل المناظير مناسبة لحالتك؟",
      ctaBody: `أحضر صورتك — إجابة صادقة عن المسارين. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی نەشتەرگەری بە نازوور | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "نەشتەرگەری بە نازوور (نەشتەرگەری بە سکبین) چییە، سوودەکانی، گۆڕینەوە بۆ نەشتەرگەری بە شێوازی کرانەوە، و چاکبوونەوە — پرسیارەکان، بە روونی. د. هەرمان نانەکەلی، هەولێر.",
      title: "پرسیارەکانی نەشتەرگەری بە نازوور، بە وەڵام",
      dek: "نەشتەرگەری کامێرا، برینی بچووک، و سنووری راستەقینە — پرسیارەکان، بە وەڵام.",
      faqs: [
        { q: "نەشتەرگەری بە نازوور بە تەواوی چییە؟", a: "نەشتەرگەری بە نازوور (نەشتەرگەری بە سکبین): کارکردن بە برینی بچووک لەگەڵ کامێرا و ئامرازی ورد. ژانی کەمتر، مایەوەی کورتر، گەڕانەوەی خێراتر بۆ خواردن و کار." },
        { q: "ئایا بۆ هەموو نەشتەرگەرییەک گونجایە؟", a: "نەخێر — پێوەنی بنەڕەتییە بۆ زۆربەی کاری تورەگەی زەرداو و فتق و زائیدەی دووایی و دیاریکردن؛ و نەشتەرگەری بە شێوازی کرانەوە سەلامەتترە بۆ داروخانەییەکان و گرێ گەورەکان و لەپەچاندنی قووڵ." },
        { q: "گۆڕینەوە بۆ نەشتەرگەری بە شێوازی کرانەوە واتای چییە؟", a: "بڕیارێکی سەلامەتییە کە لە کاتی نەشتەرگەریدا دەکرێت کاتێک ناتوانرێت بە نەشتەرگەری بە نازوور بە سەلامەتی بەردەوام بێت — شکست نییە، و دەبێت وەک ئەوە روون بکرێتەوە." },
        { q: "ئایا لە کاتی نەشتەرگەریدا دەنۆم؟", a: "بەڵێ — بێهوشی گشتی، لەگەڵ پزیشکی بێهوشکردن لەگەڵتدا لە درێژی کارەکەدا؛ و هەندێک کاری بچووک تەکنیکی تر بەکاردەهێنێت." },
        { q: "چەند برین و ئایا دەربارەی برینەکان؟", a: "زۆرجار سێ تا چوار برینی بچووک کە چاک دەبنەوە بە نیشانەیەکی ورد؛ و رێنمایی چاودێری برین بەشێکە لە شوێنکەوتن." },
        { q: "چاکبوونەوەکە چەند خێرا؟", a: "زۆربەی خەڵک هەمان رۆژ یان رۆژی دووەم دەرچن دوای کارەکانی بە نەشتەرگەری بە نازوور و لە ماوەی چەند رۆژێکدا بۆ کاری میز دەگەڕێنەوە." }
      ],
      ctaTitle: "ئایا نەشتەرگەری بە نازوور بۆ دۆخی تۆ گونجایە؟",
      ctaBody: `وێنەکەت بهێنە — وەڵامێکی راست دەربارەی هەردوو رێگاکە. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  },
  {
    slug: "gi",
    service: "gi",
    en: {
      metaTitle: "Upper-GI & Reflux Questions Answered | Dr. Harman Nanekeli, Erbil",
      metaDescription: "Reflux, hiatal hernia, swallowing problems, stomach and duodenal surgery — the upper-GI questions, answered plainly. Dr. Harman Nanekeli, Erbil.",
      title: "Upper-GI Questions, Answered",
      dek: "Reflux, hernias of the stomach, swallowing, and when surgery joins the plan.",
      faqs: [
        { q: "When is reflux more than heartburn?", a: "When it breaks through medication, disturbs sleep, causes regurgitation or swallowing trouble, or persists for years — reassessment beats silent endurance." },
        { q: "What is a hiatal hernia?", a: "The stomach's opening in the diaphragm widens and the stomach slips upward — the barrier against acid weakens. It is treated with medication, lifestyle, and when needed surgery that repairs the opening." },
        { q: "Is anti-reflux surgery a big operation?", a: "Usually keyhole — laparoscopic surgery (by keyhole technique) — with a short admission. The goal is honest: fewer symptoms and less dependence on pills." },
        { q: "Difficulty swallowing — what should I do?", a: "Progressive difficulty swallowing needs prompt assessment: it has treatable causes from strictures to tumors, and endoscopy sorts them." },
        { q: "Do you operate on stomach and duodenal problems?", a: "Yes — ulcer surgery, obstruction, and selected tumors are operated on, open and by keyhole, with the oncology principles of care where relevant." },
        { q: "When is upper-GI pain an emergency?", a: "Severe pain with rigidity, vomiting blood, black stools, or fainting needs the emergency assessment now — not the next clinic." }
      ],
      ctaTitle: "Reflux or swallowing troubling you?",
      ctaBody: `Assessment with a clear plan at the end. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة الجهاز الهضمي العلوي والارتجاع مجابة | د. هرمان نانەکەلی، أربيل",
      metaDescription: "الارتجاع والفتق الحجابي ومشكلات البلع وجراحة المعدة والاثني عشر — أسئلة الجهاز الهضمي العلوي، بإجابات واضحة. د. هرمان نانەکەلی، أربيل.",
      title: "أسئلة الجهاز الهضمي العلوي، مجابة",
      dek: "الارتجاع وفتق المعدة والبلع ومتى تنضم الجراحة إلى الخطة.",
      faqs: [
        { q: "متى يكون الارتجاع أكثر من حرقة؟", a: "عندما يخترق الدواء، أو يزعج النوم، أو يسبب ارتجاعاً أو مشكلات بلع، أو يستمر لسنوات — إعادة التقييم خير من التحمل الصامت." },
        { q: "ما هو الفتق الحجابي؟", a: "فتحة المعدة في الحجاب الحاجز تتسع والمعدة تنزلق لأعلى — الحاجز ضد الحمض يضعف. يُعالج بالدواء ونمط الحياة، وعند الحاجة بجراحة ترمم الفتحة." },
        { q: "هل جراحة الارتجاع عملية كبيرة؟", a: "عادةً بالمناظير — جراحة بالمنظار (بالتقنية المفتاحية) — بإقامة قصيرة. الهدف صادق: أعراض أقل واعتماد أقل على الأقراص." },
        { q: "صعوبة بلع — ماذا أفعل؟", a: "صعوبة البلع التدريجية تحتاج تقييماً عاجلاً: لها أسباب قابلة للعلاج من التضيقات إلى الأورام، والتنظير يصنفها." },
        { q: "هل تُجري عمليات على مشكلات المعدة والاثني عشر؟", a: "نعم — جراحية القرحة والانسداد والأورام المختارة تُجرى، مفتوحة وبالمناظير، بمبادئ الرعاية الأورامية حيث يلزم." },
        { q: "متى يكون ألم الجهاز العلوي حالة طارئة؟", a: "ألم شديد مع صلابة، أو تقيؤ دم، أو براز أسود، أو إغماء يحتاج تقييم الطوارئ الآن — لا العيادة القادمة." }
      ],
      ctaTitle: "الارتجاع أو البلع يزعجك؟",
      ctaBody: `تقييم بخطة واضحة في النهاية. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی گەشەپێدەری سەرەوە و گەڕانەوەی ترشەلۆکی | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "گەڕانەوەی ترشەلۆکی گەدە، فتقی ناوپەنچک، کێشەکانی دەرخستن، نەشتەرگەری گەدە و دووپاتکردنەوە — پرسیارەکان، بە روونی. د. هەرمان نانەکەلی، هەولێر.",
      title: "پرسیارەکانی گەشەپێدەری سەرەوە، بە وەڵام",
      dek: "گەڕانەوەی ترشەلۆکی، فتقەکانی گەدە، دەرخستن، و کەی نەشتەرگەری دەچێتە ناو پلانەکە.",
      faqs: [
        { q: "کەی گەڕانەوەی ترشەلۆکی زیاترە لە سوزسوزی سنگ؟", a: "کاتێک لە تێپەڕی دەرماندا دەکات، خەوی دەپێچێت، گەڕانەوە یان کێشی دەرخستن دروست دەکات، یان بۆ ساڵان بەردەوام دەبێت — هەڵسەنگاندنەوە باشترە لە ئارامی بێدەنگ." },
        { q: "فتقی ناوپەنچک (فتقی دەرچەوانەی گەدە) چییە؟", a: "کردنەوەی گەدە لە پارچەدارکەردا فراوان دەبێت و گەدەکە بەرەو سەرەوە رادەبەزێت — پاراستنی بەرامبەر ترشە لاواز دەبێت. بە دەرمان و ژیانی ئاسایی چارەسەر دەکرێت، و کاتێک پێویست بوو بە نەشتەرگەرییەک کە کردنەوەکە چاک دەکاتەوە." },
        { q: "ئایا نەشتەرگەری بەرامبەر گەڕانەوەی ترشەلۆکی نەشتەرگەرییەکی گەورەیە؟", a: "زۆرجار بە نەشتەرگەری بە نازوور (نەشتەرگەری بە سکبین) — لەگەڵ مایەوەیەکی کورت. ئامانجەکە راستە: نیشانەی کەمتر و دابەندی کەمتر بەسەر تابلێت." },
        { q: "کێشی دەرخستن — چی بکەم؟", a: "کێشی دەرخستنی بە هێواشی پێویستی بە هەڵسەنگاندنی خێرا هەیە: هۆکاری چارەسەرکراوی هەیە لە تەنکبوونەوەوە تا گرێکان، و ئیندۆسکۆپ دادەیان بەزێتەوە." },
        { q: "ئایا نەشتەرگەری بۆ کێشەکانی گەدە و دووپاتکردنەوە ئەنجام دەدەیت؟", a: "بەڵێ — نەشتەرگەری ئەلسر و داخستن و گرێ هەڵبژێردراوەکان ئەنجام دەدرێن، بە نەشتەرگەری بە شێوازی کرانەوە و بە نەشتەرگەری بە نازوور، لەگەڵ پەیمانەکانی چاودێری ئۆنکۆلۆژیایی کاتێک پێویست بێت." },
        { q: "کەی ژانی گەشەپێدەری سەرەوە داروخانەییە؟", a: "ژانی توند لەگەڵ سەختبوون، خوێنرۆشتنی دەرخستن، پیسایی رەش، یان لەخۆچوون پێویستی بە هەڵسەنگاندنی داروخانەیی ئێستایە — نەک کلینیکی داهاتوو." }
      ],
      ctaTitle: "گەڕانەوەی ترشەلۆکی یان دەرخستن ئازاردەدات؟",
      ctaBody: `هەڵسەنگاندن لەگەڵ پلانێکی روون لە کۆتاییدا. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  },
  {
    slug: "hpb",
    service: "hpb",
    en: {
      metaTitle: "Liver, Bile-Duct & Pancreas Questions | Dr. Harman Nanekeli, Erbil",
      metaDescription: "Bile-duct stones, jaundice, liver cysts and tumors, pancreatitis — the liver-pancreas-bile questions, answered plainly. Dr. Harman Nanekeli, Erbil.",
      title: "Liver, Bile-Duct & Pancreas Questions, Answered",
      dek: "Stones in the duct, jaundice, cysts, and pancreatitis — the questions, answered.",
      faqs: [
        { q: "What does jaundice mean?", a: "Yellow skin and eyes with dark urine and pale stools mean bile is not draining — stones, strictures, or tumors can block the duct. It needs prompt assessment, not watchful waiting." },
        { q: "Can bile-duct stones be removed without open surgery?", a: "Often yes — endoscopic removal clears the duct, and keyhole surgery (laparoscopic — by keyhole technique) handles the gallbladder; open surgery (by the open method) is reserved for complex cases." },
        { q: "What is pancreatitis and why is it serious?", a: "Inflammation of the pancreas — usually from stones or alcohol — ranging from mild to life-threatening. It is a hospital condition; severe cases need specialist critical care." },
        { q: "Do liver cysts need surgery?", a: "Most simple cysts are watched; large or symptomatic ones are drained or removed with keyhole techniques." },
        { q: "Do you operate on liver tumors?", a: "Selected liver and bile-duct tumors are assessed and operated on in coordination with the oncology team — keyhole and open surgery (by the open method), per the case." },
        { q: "What brings to the emergency with abdominal pain and jaundice?", a: "Pain with jaundice, fever, or vomiting may mean an infected blocked duct — same-day emergency assessment." }
      ],
      ctaTitle: "A scan showing a liver or duct problem?",
      ctaBody: `Bring the imaging — the reading and plan come together. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة الكبد والقنوات الصفراء والبنكرياس | د. هرمان نانەکەلی، أربيل",
      metaDescription: "حصوات القنوات الصفراء واليرقان وأكياس وأورام الكبد والتهاب البنكرياس — الأسئلة، بإجابات واضحة. د. هرمان نانەکەلی، أربيل.",
      title: "أسئلة الكبد والقنوات الصفراء والبنكرياس، مجابة",
      dek: "الحصوات في القناة واليرقان والأكياس والتهاب البنكرياس — الأسئلة، مجابة.",
      faqs: [
        { q: "ماذا يعني اليرقان؟", a: "اصفرار الجلد والعينين مع بول داكن وبراز فاتح يعني أن الصفراء لا تُصرف — الحصوات أو التضيقات أو الأورام قد تسد القناة. يحتاج تقييماً عاجلاً لا مراقبة." },
        { q: "هل تُزال حصوات القنوات بدون جراحة مفتوحة؟", a: "غالباً نعم — الإزالة بالمنظار تفرغ القناة، والجراحة بالمناظير (بالتقنية المفتاحية) تتولى المرارة؛ والجراحة المفتوحة (بالطريقة المفتوحة) للحالات المعقّدة." },
        { q: "ما هو التهاب البنكرياس ولماذا هو خطير؟", a: "التهاب البنكرياس — عادةً من الحصوات أو الكحول — يتراوح من خفيف إلى مهدد للحياة. إنه حالة مستشفوية؛ والحالات الشديدة تحتاج رعاية حرجة متخصصة." },
        { q: "هل أكياس الكبد تحتاج جراحة؟", a: "معظم الأكياس البسيطة تُراقب؛ والكبيرة أو المسببة للأعراض تُصرَف أو تُزال بتقنيات المناظير." },
        { q: "هل تُجري عمليات على أورام الكبد؟", a: "أورام الكبد والقنوات المختارة تُقيَّم وتُجرى بالتنسيق مع فريق الأورام — بالمناظير والجراحة المفتوحة (بالطريقة المفتوحة)، حسب الحالة." },
        { q: "متى يُستدعى الطوارئ مع ألم وبطن ويرقان؟", a: "ألم مع يرقان أو حمى أو تقيؤ قد يعني قناة مسدودة ملتهبة — تقييم طوارئ في اليوم نفسه." }
      ],
      ctaTitle: "أشعة تُظهر مشكلة كبد أو قنوات؟",
      ctaBody: `أحضر التصوير — القراءة والخطة معاً. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی جگەر، بۆری زەرداو و پێستک | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "بەردی بۆری زەرداو، زەردەبوون، کیسە و گرێکانی جگەر، هەوکردنی پێستک — پرسیارەکان، بە روونی. د. هەرمان نانەکەلی، هەولێر.",
      title: "پرسیارەکانی جگەر، بۆری زەرداو و پێستک، بە وەڵام",
      dek: "بەرد لە رێگادا، زەردەبوون، کیسەکان، و هەوکردنی پێستک — پرسیارەکان، بە وەڵام.",
      faqs: [
        { q: "زەردەبوون واتای چییە؟", a: "زەردەبوونی پەست و چاو لەگەڵ میزی رەنگ تۆخ و پیسایی رەنگ کال واتای ئەوەیە زەرداب نادەبارێت — بەرد، تەنکبوونەوە، یان گرێ دەتوانن رێگەکە دابن. پێویستی بە هەڵسەنگاندنی خێرا هەیە، نەک چاوەڕێکردن." },
        { q: "ئایا بەردی بۆری زەرداو بەبێ نەشتەرگەری بە شێوازی کرانەوە دەبرێتەوە؟", a: "زۆرجار بەڵێ — لابردنی بە ئیندۆسکۆپ رێگەکە پاک دەکاتەوە، و نەشتەرگەری بە نازوور (نەشتەرگەری بە سکبین) تورەگەی زەرداو دەگرێتەوە؛ نەشتەرگەری بە شێوازی کرانەوە بۆ دۆخە ئاڵۆزەکان دەمێنێتەوە." },
        { q: "هەوکردنی پێستک چییە و بۆچی توندە؟", a: "هەوکردنی پێستک — زۆرجار لە بەرد یان خواردنەوەی مەستکەرەوەوە — لە سووک تا مەترسی ژیان دەگۆڕێت. نەخۆشخانەیەکی پێویستە؛ دۆخە توندەکان پێویستیان بە چاودێری تایبەتی هەند." },
        { q: "ئایا کیسەکانی جگەر پێویستیان بە نەشتەرگەرییە؟", a: "زۆربەی کیسە ئاساییەکان سەیر دەکرێن؛ گەورەکان یان نیشانەدارەکان دەبارێنەوە یان بە تەکنیکی نەشتەرگەری بە نازوور دەبرێنەوە." },
        { q: "ئایا نەشتەرگەری بۆ گرێکانی جگەر ئەنجام دەدەیت؟", a: "گرێ هەڵبژێردراوەکانی جگەر و بۆر بە هاوکاریی تیمی ئۆنکۆلۆژی هەڵدەسەنگرێن و نەشتەرگەری دەکرێن — بە نەشتەرگەری بە نازوور و بە شێوازی کرانەوە، بەپێی دۆخەکە." },
        { q: "کەی داروخانەیی بە ژانی سک و زەردەبوون؟", a: "ژان لەگەڵ زەردەبوون، تا، یان رشانەوە لەوانەیە واتای بۆرێکی داخراوی هەوکراو بێت — هەڵسەنگاندنی داروخانەیی هەمان رۆژ." }
      ],
      ctaTitle: "وێنەیەک نیشانی کێشەی جگەر یان بۆر دەدات؟",
      ctaBody: `وێنەبردارییەکەت بهێنە — خوێندنەوە و پلانەکە لەگەڵ یەکتر. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  },
  {
    slug: "wounds",
    service: "wounds",
    en: {
      metaTitle: "Wound Care Questions Answered | Dr. Harman Nanekeli, Erbil",
      metaDescription: "Surgical wounds, infection signs, dressings, scars, and diabetic foot — the wound-care questions, answered plainly. Dr. Harman Nanekeli, Erbil.",
      title: "Wound Care Questions, Answered",
      dek: "Healing, infection, scars, and the diabetic foot — the questions, answered.",
      faqs: [
        { q: "How do I know my wound is healing normally?", a: "Quiet healing: edges closing, mild redness early that fades, less pain each day. Worsening after day three — spreading redness, warmth, cloudy discharge, fever — means infection." },
        { q: "When is a wound infection an emergency?", a: "Spreading redness with fever, blackening skin, severe disproportionate pain, or deep pus needs same-day surgical review." },
        { q: "Can I shower with a surgical wound?", a: "Usually yes — modern dressings tolerate gentle washing; keep it dry afterwards and follow your dressing instructions specifically." },
        { q: "What helps scars heal well?", a: "Sun protection, massage after closure, silicone where advised, and time — scar care guidance is part of follow-up." },
        { q: "Why are diabetic foot wounds serious?", a: "Reduced sensation and circulation turn small injuries into deep problems; early specialist care saves tissue — and sometimes the limb." },
        { q: "Do you manage chronic and non-healing wounds?", a: "Yes — assessment of cause, circulation, offloading, dressings, and surgical options when needed, in coordination with your physicians." }
      ],
      ctaTitle: "A wound not healing quietly?",
      ctaBody: `Bring a photo today and one from two days ago — the trend is the clue. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة العناية بالجروح مجابة | د. هرمان نانەکەلی، أربيل",
      metaDescription: "الجروح الجراحية وعلامات العوى والضمادات والندبات وقدم السكري — أسئلة العناية بالجروح، بإجابات واضحة. د. هرمان نانەکەلی، أربيل.",
      title: "أسئلة العناية بالجروح، مجابة",
      dek: "الالتئام والعدوى والندبات وقدم السكري — الأسئلة، مجابة.",
      faqs: [
        { q: "كيف أعرف أن جرحي يلتئم بشكل طبيعي؟", a: "التئام هادئ: الحواف تلتئم، احمرار خفيف مبكر يخبو، ألم أقل كل يوم. تفاقم بعد اليوم الثالث — احمرار منتشر، حرارة، إفراز عكر، حمى — يعني عوى." },
        { q: "متى تكون عوى الجرح حالة طارئة؟", a: "احمرار منتشر مع حمى، اسوداد الجلد، ألم شديد مفرط، أو قيح عميق يحتاج مراجعة جراحية في اليوم نفسه." },
        { q: "هل أستحم مع جرح جراحي؟", a: "عادةً نعم — الضمادات الحديثة تحمل الغسل اللطيف؛ أبقه جافاً بعدها واتبع تعليمات ضمادتك تحديداً." },
        { q: "ما الذي يساعد الندبات على الالتئام الجيد؟", a: "حماية الشمس، والتدليك بعد الالتحام، والسيليكون حيث يُنصح، والوقت — إرشادات العناية بالندبة جزء من المتابعة." },
        { q: "لماذا جروح قدم السكري خطيرة؟", a: "انخفاض الإحساس والدورة الدموية يحولان الإصابات الصغيرة إلى مشاكل عميقة؛ والعناية المبكرة المتخصصة تنقذ النسيج — وأحياناً الطرف." },
        { q: "هل تُدار الجروح المزمنة وغير الملتئمة؟", a: "نعم — تقييم السبب والدورة وتخفيف الضغط والضمادات والخيارات الجراحية عند الحاجة، بالتنسيق مع أطبائك." }
      ],
      ctaTitle: "جرح لا يلتئم بهدوء؟",
      ctaBody: `صورة اليوم وصورة قبل يومين — الاتجاه هو الدليل. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی چاودێری برین | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "برینەکانی نەشتەرگەری، نیشانەکانی هەوکردنی برین، پۆشەکان، جێگای برین، و پای شەکرە — پرسیارەکانی چاودێری برین، بە روونی. د. هەرمان نانەکەلی، هەولێر.",
      title: "پرسیارەکانی چاودێری برین، بە وەڵام",
      dek: "چاکبوونەوە، هەوکردن، جێگای برین، و پای شەکرە — پرسیارەکان، بە وەڵام.",
      faqs: [
        { q: "چۆن بزانم برینەکەم بە ئاسایی چاک دەبێتەوە؟", a: "چاکبوونەوەی ئارام: لێوارەکان دادەخرێنەوە، سورییەکی کەمی سەرەتا دەپچڕێتەوە، ژانی کەمتر هەر رۆژ. زیادبوون دوای رۆژی سێیەم — بوونەوەی سوری، گەرمی، دەرهێنانی تۆخ، تا — واتای هەوکردنی برینە." },
        { q: "کەی هەوکردنی برین داروخانەییە؟", a: "بوونەوەی سوری لەگەڵ تا، رەشبوونی پەست، ژانی توندی نەگونجاو، یان پیی قووڵ پێویستی بە سەردانی نەشتەرگەری هەمان رۆژە." },
        { q: "ئایا دەتوانم خۆم بۆشم لەگەڵ برینی نەشتەرگەری؟", a: "زۆرجار بەڵێ — پۆشە مۆدێرنەکان شۆردنی نەرم دەگونجێن؛ دواییدا وشکی بھێلە و بەپێی رێنمایی پۆشەکەی تایبەتت شوێن بکەوە." },
        { q: "چی یارمەتی جێگای برین دەدات باش چاک بێتەوە؟", a: "پاراستن لە تیشک، ماساژ دوای داخستن، سیلیکۆن کاتێک پێشنیار بکرێت، و کات — رێنمایی چاودێری برین بەشێکە لە شوێنکەوتن." },
        { q: "بۆچی برینەکانی پای شەکرە توندن؟", a: "کەمبوونی هەست و خوێنڕۆشتن برینی بچووک دەکەنە کێشەیەکی قووڵ؛ چاودێری بەرەوپێشی پسپۆر بافت دەپارێزێت — و هەندێک جار ئەندامەکە." },
        { q: "ئایا برینە درێژخایەن و نەچاکبوونەوەکان رێک دەخرێنەوە؟", a: "بەڵێ — هەڵسەنگاندنی هۆکار، خوێنڕۆشتن، کەمکردنەوەی فشار، پۆشەکان، و هەڵبژاردنەکانی نەشتەرگەری کاتێک پێویست بێت، لەگەڵ پزیشکەکانتدا." }
      ],
      ctaTitle: "برینێک بە ئارامی چاک نابێتەوە؟",
      ctaBody: `وێنەی ئێستا و وێنەی دوو رۆژ پێش — ئاراستەکەیە سەرنجەکە. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  },
  {
    slug: "skin",
    service: "skin",
    en: {
      metaTitle: "Skin Lumps & Soft-Tissue Questions | Dr. Harman Nanekeli, Erbil",
      metaDescription: "Lipomas, cysts, abscesses, moles, and soft-tissue lumps — the skin-surgery questions, answered plainly. Dr. Harman Nanekeli, Erbil.",
      title: "Skin & Soft-Tissue Lumps, Answered",
      dek: "Lumps under the skin, infected swellings, and scars — the questions, answered.",
      faqs: [
        { q: "I found a lump under the skin — should I worry?", a: "Most subcutaneous lumps are benign — lipomas and cysts lead the list. A lump that grows, hurts, or is fixed to deeper layers deserves examination and often a simple ultrasound." },
        { q: "What is a lipoma and does it need removal?", a: "A soft, mobile fat lump — removal is for symptoms, growth, or your peace of mind; the operation is short and the lump goes for reading." },
        { q: "My swelling is red and painful — is it infected?", a: "A hot, red, tender swelling may be an abscess: it needs assessment, and drainage plus antibiotics treats it — waiting risks spread." },
        { q: "Which moles should be checked?", a: "Changing color or size, irregular edges, itching or bleeding — any mole that changes deserves dermoscopic assessment; concerning ones are removed with a margin." },
        { q: "Will the scar be visible after removal?", a: "Fine excision lines in skin creases where possible; wound and scar care guidance is part of follow-up." },
        { q: "Do you treat pilonidal and perianal lumps too?", a: "Yes — pilonidal disease, perianal lumps, and nail problems are assessed and treated surgically, minimally invasive where it serves you." }
      ],
      ctaTitle: "A lump you want looked at?",
      ctaBody: `Examination and, when useful, ultrasound — in one visit. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة كتل الجلد والأنسجة الرخوة | د. هرمان نانەکەلی، أربيل",
      metaDescription: "الدهون والكيسات والخراجات والشامات وكتل الأنسجة الرخوة — أسئلة جراحة الجلد، بإجابات واضحة. د. هرمان نانەکەلی، أربيل.",
      title: "كتل الجلد والأنسجة الرخوة، مجابة",
      dek: "الكتل تحت الجلد والتورمات الملتهبة والندبات — الأسئلة، مجابة.",
      faqs: [
        { q: "وجدت كتلة تحت الجلد — هل أقلق؟", a: "أغلب الكتل تحت الجلد حميدة — الدهون والكيسات في المقدمة. كتلة تنمو أو تؤلم أو ملتصقة بطبقات أعمق تستحق فحصاً وغالباً موجات بسيطة." },
        { q: "ما هو الورم الدهوني وهل يحتاج إزالة؟", a: "كتلة دهينة ناعمة متحركة — الإزالة للأعراض أو النمو أو راحتك النفسية؛ العملية قصيرة والكتلة تُرسل للقراءة." },
        { q: "تورمي أحمر ومؤلم — هل هو ملتهب؟", a: "تورم ساخن أحمر مؤلم قد يكون خراجاً: يحتاج تقييماً، والصرف مع المضادات الحيوية يعالجه — الانتظار يعرّض للانتشار." },
        { q: "أي الشامات يجب فحصها؟", a: "تغير اللون أو الحجم، حواف غير منتظمة، حكة أو نزيف — أي شامة تتغير تستحق تقييماً بالجهاز الضوئي؛ والمشبوهة تُزال بهامش." },
        { q: "هل الندبة ستكون ظاهرة بعد الإزالة؟", a: "خطوط إزالة دقيقة في ثنيات الجلد حيث أمكن؛ وإرشادات عناية الجرح والندبة جزء من المتابعة." },
        { q: "هل تعالج كتل القصبة الذيلية وحول الشرج أيضاً؟", a: "نعم — مرض القصبة الذيلية والكتل حول الشرج ومشكلات الأظافر تُقيَّم وتُعالج جراحياً، بأقل تدخل حيث يخدمك ذلك." }
      ],
      ctaTitle: "كتلة تريد فحصها؟",
      ctaBody: `فحص وعند الحاجة موجات فوق الصوتية — في زيارة واحدة. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی گرێی پەست و بافتی نەرم | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "کلینۆما، کیسە، کۆکردنەوەی پی، ماسی پەست، و گرێکانی بافتی نەرم — پرسیارەکانی نەشتەرگەری پەست، بە روونی. د. هەرمان نانەکەلی، هەولێر.",
      title: "گرێی پەست و بافتی نەرم، بە وەڵام",
      dek: "گرێکانی ژێر پەست، قوڕبوونەوەی هەوکراو، و جێگای برین — پرسیارەکان، بە وەڵام.",
      faqs: [
        { q: "گرێیەکم دۆزییەوە ژێر پەست — ئایا بەدەم بکەم؟", a: "زۆربەی گرێکانی ژێر پەست کەلێنن — کلینۆما و کیسە سەرەکیترن. گرێیەک کە گەورە دەبێت، ژان دەدات، یان بە بافتی قووڵ گرێکراوە شایستەی پشکنین و زۆرجار سۆناری ئاسایییە." },
        { q: "کلینۆما چییە و ئایا پێویستی بە لابردنە؟", a: "گرێیەکی چەوری نەرمی جوڵاو — لابردن بۆ نیشانەکان، گەورەبوون، یان ئارامی دەروونیت؛ نەشتەرگەرییەکە کورتە و گرێکەکە بۆ خوێندنەوە دەنێردرێت." },
        { q: "قوڕبوونەوەکەم سوور و ژاندارە — ئایا هەوکراوە؟", a: "قوڕبوونەوەیەکی گەرم، سوور، ژاندار لەوانەیە کۆکردنەوەی پی بێت: پێویستی بە هەڵسەنگاندنە، و دەرهێنان لەگەڵ ئانتیبیۆتیک چارەسەری دەکات — چاوەڕێکردن مەترسی بەشکردنەوە هەیە." },
        { q: "کوو ماسی پەست دەبێت بپچرێتەوە؟", a: "گۆڕانی رەنگ یان قەبارە، لێواری ناڕاست، جڵەدان یان خوێنرۆشتن — هەر ماسیەکی گۆڕاو شایستەی هەڵسەنگاندنی تایبەتی پەستە؛ ئەو گومانلێکراوانە بە پاراستنێک لادەبرێن." },
        { q: "ئایا جێگاکە دیار دەمێنێتەوە دوای لابردن؟", a: "هێڵی وردی لابردن لە هێڵی سروشتی پێستدا کاتێک بکرێت؛ و رێنمایی چاودێری برین و جێگا بەشێکە لە شوێنکەوتن." },
        { q: "ئایا گرێکانی زائیدەی دووایی و دەوروبەری کۆمیش چارەسەر دەکەیت؟", a: "بەڵێ — نەخۆشی زائیدەی دووایی، گرێکانی دەوروبەری کۆم، و کێشەکانی نینۆک بە نەشتەرگەری هەڵدەسەنگرێن و چارەسەر دەکرێن، بە کەمترین چوونەژوورەوە کاتێک خزمەتی تۆ بکات." }
      ],
      ctaTitle: "گرێیەکت دەتەوێت بپچڕێتەوە؟",
      ctaBody: `پشکنین و، کاتێک سوودبەخش بوو، سۆنار — لە یەک سەرداندا. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  },
  {
    slug: "endoscopy",
    service: "endoscopy",
    en: {
      metaTitle: "Endoscopy Questions Answered | Dr. Harman Nanekeli, Erbil",
      metaDescription: "OGD and colonoscopy — preparation, sedation, results and safety. The endoscopy questions patients ask, answered plainly. Dr. Harman Nanekeli, Erbil.",
      title: "Endoscopy Questions, Answered",
      dek: "The questions patients bring to the clinic about OGD and colonoscopy — answered the same way we answer them in the room.",
      faqs: [
        { q: "What is the difference between OGD and colonoscopy?", a: "OGD (upper endoscopy) examines the oesophagus, stomach and duodenum through the mouth; colonoscopy examines the colon and rectum. Both use a thin, flexible camera." },
        { q: "Do I need sedation?", a: "Sedation is offered for both examinations and most patients choose it. You rest afterwards and go home the same day, with an escort — you should not drive." },
        { q: "How should I prepare?", a: "OGD: nothing to eat or drink for about six hours beforehand. Colonoscopy: a bowel-cleaning solution the day before, with clear liquids only — the clinic gives you the exact schedule with your booking." },
        { q: "When do I get the results?", a: "The main findings are explained right after the procedure. Biopsy or polyp results follow at the follow-up visit, usually within about a week." },
        { q: "Which symptoms should not wait?", a: "Black or bloody stools, vomiting blood, unexplained weight loss, anaemia, or a new change in bowel habit deserve prompt assessment. Severe pain or heavy bleeding means the emergency department." },
        { q: "Are there risks?", a: "Both examinations are very safe in trained hands. Rare risks include bleeding — especially after polyp removal — and perforation; these are explained at consent before the procedure." }
      ],
      ctaTitle: "Your question not on the list?",
      ctaBody: `Ask it in person — bring any previous reports. ${CTA_CLINIC_EN}`,
      disclaimer: DISCLOSURE_EN
    },
    ar: {
      metaTitle: "أسئلة التنظير مجابة | د. هرمان نانەکەلی، أربيل",
      metaDescription: "تنظير المعدة والقولون — الاستعداد، التهدئة، النتائج والسلامة. أسئلة التنظير التي يسألها المرضى، بإجابات واضحة. د. هرمان نانەکەلی، أربيل.",
      title: "أسئلة التنظير، مجابة",
      dek: "الأسئلة التي يحضرها المرضى إلى العيادة عن تنظير المعدة والقولون — بالإجابة نفسها التي نجيبها في الغرفة.",
      faqs: [
        { q: "ما الفرق بين تنظير المعدة وتنظير القولون؟", a: "تنظير المعدة (التنظير العلوي) يفحص المريء والمعدة والاثني عشر عبر الفم؛ وتنظير القولون يفحص القولون والمستقيم. كلاهما يستخدم كاميرا رقيقة ومرنة." },
        { q: "هل أحتاج تهدئة؟", a: "تُعطى التهدئة في الفحصين ومعظم المرضى يختارونها. ترتاح بعدها وتعود إلى بيتك في اليوم نفسه برفقة شخص — لا تقود السيارة." },
        { q: "كيف أستعد للفحص؟", a: "تنظير المعدة: لا طعام ولا شراب نحو ست ساعات قبله. تنظير القولون: محلول تنظيف الأمعاء في اليوم السابق مع سوائل صافية فقط — العيادة تعطيك الجدول الدقيق مع الحجز." },
        { q: "متى أحصل على النتائج؟", a: "تُشرح النتائج الأساسية مباشرة بعد الإجراء. نتائج العينة أو البوليب تأتي في زيارة المتابعة، عادة خلال أسبوع تقريباً." },
        { q: "أي الأعراض لا يجب أن تنتظر؟", a: "البراز الأسود أو الممزوج بالدم، تقيؤ دم، فقدان وزن بلا سبب، فقر دم، أو تغير جديد في عادة الإخراج تستحق تقييماً عاجلاً. الألم الشديد أو النزف الغزير يعني قسم الطوارئ." },
        { q: "هل هناك مخاطر؟", a: "الفحصان آمنان جداً بأيدي متمرسة. مخاطر نادرة تشمل النزف — خاصة بعد إزالة البوليب — والثقب؛ تُشرح عند التوقيع على الموافقة قبل الإجراء." }
      ],
      ctaTitle: "سؤالك ليس في القائمة؟",
      ctaBody: `اسأله حضورياً — أحضر أي تقارير سابقة. ${CTA_CLINIC_AR}`,
      disclaimer: DISCLOSURE_AR
    },
    ku: {
      metaTitle: "وەڵامی پرسیارەکانی پێبینی | د. هەرمان نانەکەلی، هەولێر",
      metaDescription: "پێبینی گەدە و قۆلۆن — ئامادەکاری، ئارامکەرەوە، ئەنجامەکان و سەلامەتی. پرسیارەکانی پێبینی بە روونی. د. هەرمان نانەکەلی، هەولێر.",
      title: "پرسیارەکانی پێبینی، بە وەڵام",
      dek: "ئەو پرسیارانەی نەخۆشان بۆ کلینیک دەهێنن دەربارەی پێبینی گەدە و قۆلۆن — بە هەمان وەڵامێکی چاوەڕوانی.",
      faqs: [
        { q: "جیاوازی نێوان پێبینی گەدە و پێبینی قۆلۆن چییە؟", a: "پێبینی گەدە (نازووری گەدە) سۆرە، گەدە و دوازدەی کوچک دەبینێت بە ڕێگای دەم؛ پێبینی قۆلۆن (نازووری قۆلۆن) قۆلۆن و رێکتەم دەبینێت. هەردووک بە کامێرایەکی باریک و نەرم ئەنجام دەدرێن." },
        { q: "ئایا ئارامکەرەوە پێویستە؟", a: "بۆ هەردوو تاقیکردنەوە ئارامکەرەوە پێشنیار دەکرێت و زۆربەی نەخۆشان هەی دەبژێرن. دوای ئەوە چەند کاتێک دەپژمێریت و هەمان رۆژ لەگەڵ هاوڕێیەکی خێزانی دەچیتەوە ماڵەوە — خۆت ئۆتۆمبێل مەکە." },
        { q: "چۆن ئامادە بکەمەوە؟", a: "پێبینی گەدە: نزیکەی شەش کاتژمێر پێش ئەوە هیچ شتێک مەخۆ و مەڵی. پێبینی قۆلۆن: شوێنی ڕێنمایی کلینیک بکە بۆ پاککردنەوەی قۆلۆن لە ڕۆژی پێش — کلینیک زمانبندیی وردەکەت لەگەڵ نۆرەکەت پێدەدات." },
        { q: "کاتی وەرگرتنی ئەنجامەکان کەییە؟", a: "ئەنجامە سەرەکییەکان ڕاستەوخۆ دوای تاقیکردنەوەکە دەخەندرێنەوە. ئەنجامی نموونە یان پۆلیپ لە سەردانی دووبارەدا دەگات، بەم تێکەڵەیەیەکی هەفتە." },
        { q: "کوو نیشانە نابێت چاوەڕێ بکەم؟", a: "دەرچوونی ڕەش یان تێگەڵ، دەفران، کەمبوونەوەی کێش بێ هۆکار، کەمێنی خوێن، یان گۆڕینی نوێی ڕەفتاری دەرچوون پێویستیان بە هەڵسەنگاندنی خێرا هەیە. ئازاری توند یان خوێنبەربوونی زۆر = بەشی فریاگوزاری." },
        { q: "ئایا مەترسی هەیە؟", a: "هەردوو تاقیکردنەوە لە دەستی پزیشکی ئەزموونداردا زۆر سەلامەتن. مەترسییەکانی کەم جاران تێدەپەڕن: خوێنبەربوون — بەتایبەتی دوای لابردنی پۆلیپ — و تێکچوون؛ پێش تاقیکردنەوەکە لە کاتی ڕەزامەندی ورد دەخەندرێنەوە." }
      ],
      ctaTitle: "پرسیارەکەت لە لیستەکەدا نییە؟",
      ctaBody: `لە رووبەڕوودا بیپرسە — هەر راپۆرتێکی پێشوو بهێنە. ${CTA_CLINIC_KU}`,
      disclaimer: DISCLOSURE_KU
    }
  }
];

export function findFaqPage(slug: string): FaqPage | undefined {
  return FAQ_PAGES.find((p) => p.slug === slug);
}

export const FAQ_SLUGS = FAQ_PAGES.map((p) => p.slug);

export function faqPageText(page: FaqPage, lang: Lang): FaqPageCopy {
  return page[lang];
}
