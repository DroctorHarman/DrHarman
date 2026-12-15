import type { ServiceKey } from "./clinic";
import type { ConditionSlug } from "./conditions";
import type { Lang } from "./i18n";

/**
 * Blog (DOMINATION ENGINE Phase 2 — CONTENT-DOMINATOR).
 * Question-keyword long-form posts, ×3 locales. AR/CKB = MT + human review
 * pending (standing rule). Every post: compliance footer, guide cross-links,
 * booking CTA. Post 1–4 = T3 question-cluster batch (2026-12-15).
 */

export type BlogSection = { h2: string; paras: string[] };

export type BlogCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  dek: string;
  sections: BlogSection[];
  faqs: { q: string; a: string }[];
  guideLinks: ConditionSlug[];
  ctaTitle: string;
  ctaBody: string;
  disclaimer: string;
};

export type BlogPost = {
  slug: string;
  publishedOn: string; // ISO date
  service?: ServiceKey;
  en: BlogCopy;
  ar: BlogCopy;
  ku: BlogCopy;
};

export const BLOG_UI: Record<
  Lang,
  {
    blog: string;
    title: string;
    lead: string;
    readMore: string;
    publishedLabel: string;
    relatedGuides: string;
    bookCta: string;
    allGuides: string;
    faqTitle: string;
  }
> = {
  en: {
    blog: "Blog",
    title: "Surgical guides & answers",
    lead: "Clear, evidence-based answers to the questions patients actually ask — written by Dr. Harman's practice, reviewed for compliance, and always ending in a real consultation option.",
    readMore: "Read the answer",
    faqTitle: "Common questions",
    publishedLabel: "Published",
    relatedGuides: "Patient guides on this topic",
    bookCta: "Request an appointment",
    allGuides: "All patient guides",
  },
  ar: {
    blog: "المدونة",
    title: "أدلة جراحية وإجابات",
    lead: "إجابات واضحة قائمة على الأدلة للأسئلة التي يسألها المرضى فعلاً — من ممارسة الدكتور هرمان، مراجَعة للامتثال، وينتهي دائماً بخيار استشارة حقيقية.",
    readMore: "اقرأ الإجابة",
    faqTitle: "أسئلة شائعة",
    publishedLabel: "تاريخ النشر",
    relatedGuides: "أدلة المرضى حول هذا الموضوع",
    bookCta: "طلب موعد",
    allGuides: "كل أدلة المرضى",
  },
  ku: {
    blog: "بلۆگ",
    title: "ڕێنمایی و وەڵامەکانی نەشتەرگەری",
    lead: "وەڵامە ڕوون و بنەمای بەڵگە بۆ ئەو پرسیارانەی نەخۆشان بەڕاستی دەیکەن — لە ڕەفتاری دکتۆر هەرمان، پێداچوونەوەکراو بۆ پابەندی، و هەمیشە کۆتایی بە هەلبژاردنی چاوپێکەوتنی ڕاستەقینە دەهێنێت.",
    readMore: "وەڵامەکە بخوێنەرەوە",
    faqTitle: "پرسیارە باوەکان",
    publishedLabel: "بڵاوکراوەتەوە",
    relatedGuides: "ڕێنمایی نەخۆشان دەربارەی ئەم بابەتە",
    bookCta: "داواکردنی چاوپێکەوتن",
    allGuides: "هەموو ڕێنمایی نەخۆشان",
  },
};

export const BLOG_POSTS: BlogPost[] = [
  // ─────────────────────────── POST 1 ───────────────────────────
  {
    slug: "do-i-need-gallbladder-surgery",
    publishedOn: "2026-12-15",
    service: "gallbladder",
    en: {
      metaTitle: "Do I Need Gallbladder Surgery? How the Decision Is Made",
      metaDescription:
        "Not every gallstone needs an operation. Learn when gallbladder surgery is recommended, when observation is safe, and what warning signs mean urgent care — from an Iraqi Board surgeon in Erbil.",
      title: "Do I need gallbladder surgery?",
      dek: "A gallstone on an ultrasound is not, by itself, a reason to operate. The decision rests on symptoms, complications and your overall picture — here is exactly how surgeons make it.",
      sections: [
        {
          h2: "A gallstone is a finding, not a diagnosis",
          paras: [
            "Gallstones are extremely common, and many are found by accident — an ultrasound done for another reason shows stones that have never caused a day of trouble. Finding a stone tells you it exists; it does not tell you it needs surgery. That distinction is the single most important idea in this whole topic.",
            "The gallbladder stores bile. Stones form when the bile's components fall out of balance, and they can sit quietly for decades. Problems begin when a stone blocks the gallbladder's outlet or the bile duct — that is when pain, inflammation or pancreatitis appear.",
          ],
        },
        {
          h2: "When surgery is genuinely recommended",
          paras: [
            "Surgery to remove the gallbladder (cholecystectomy, usually keyhole) is recommended when stones cause real trouble: repeated pain attacks, gallbladder inflammation (cholecystitis), pancreatitis triggered by a stone, or stones that have moved into the bile duct. It is also considered for certain high-risk findings even without symptoms, after careful review.",
            "The reason to operate in these situations is not the stone's size or number — it is the pattern of symptoms and complications. Two people with identical ultrasounds can need completely different plans.",
          ],
        },
        {
          h2: "When observation is the right plan",
          paras: [
            "Silent stones — no pain, no complications, no suspicious features — are usually best left alone with clear safety-net advice. Operating on silent stones exposes you to the risks of surgery without a problem to fix. You should know which symptoms change the plan: new severe upper-abdominal pain, fever, vomiting, or yellowing of the eyes or skin.",
            "This is why 'wait and watch' is an active plan, not neglect: it includes trigger advice (fatty meals are classic), follow-up, and knowing exactly when to seek urgent care.",
          ],
        },
        {
          h2: "What the assessment involves",
          paras: [
            "A proper surgical assessment for gallstones is straightforward: the pattern of your pain, an examination, a right-upper-abdomen ultrasound, and blood tests including liver function. Extra imaging of the bile duct — or an ERCP — is requested only when there is suspicion of a duct stone or blockage.",
            "Bring your ultrasound report, your blood-test results, and a list of your medications (blood thinners especially). The consultation should end with one of three clear statements: you need surgery, you do not, or one specific test will decide.",
          ],
        },
        {
          h2: "Warning signs that mean urgent care",
          paras: [
            "Some gallbladder problems are emergencies. Severe upper-abdominal pain lasting more than four to six hours, pain with fever and vomiting, yellow eyes or skin (jaundice), pale stools with dark urine, or fainting and confusion mean the emergency department now — not a routine clinic slot. These can signal a blocked bile duct, infection of the bile duct, or gallstone pancreatitis, all of which are time-critical.",
          ],
        },
      ],
      faqs: [
        { q: "Do all gallstones need surgery?", a: "No. Stones found by chance without symptoms usually need only observation and safety-net advice. Surgery is recommended when stones cause repeated pain, inflammation, pancreatitis or duct stones — the symptoms and complications decide, not the stone count." },
        { q: "What size of gallstone needs surgery?", a: "Size alone never decides. A large silent stone and a small stone causing repeated attacks need completely different plans. The pattern of symptoms and complications is what matters." },
        { q: "Can gallstones be dissolved without surgery?", a: "Stone-dissolving tablets suit only a small, selected group, work slowly, and stones often return. ERCP removes stones from the bile duct but not from inside the gallbladder. For symptomatic gallbladder stones, keyhole removal remains the standard definitive treatment." },
        { q: "Is keyhole gallbladder surgery safe?", a: "Laparoscopic cholecystectomy is one of the most common operations worldwide, with a strong safety record in experienced hands. All surgery carries some risk — your specific risks are explained before consent." },
        { q: "How long is recovery after gallbladder surgery?", a: "Many uncomplicated patients walk the same day, go home the same or next day, and return to light activity within days to two weeks. Inflamed or complicated cases take longer." },
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "Still unsure? Ask a surgeon, not a search engine.",
      ctaBody:
        "The clinic receives patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your ultrasound and blood tests.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "هل أحتاج جراحة المرارة؟ كيف يُتخذ القرار",
      metaDescription:
        "ليست كل حصوات المرارة تحتاج عملية. تعرّف متى تُنصح جراحة المرارة، ومتى يكون المراقبة آمنة، وعلامات الخطر التي تعني رعاية عاجلة — من جراح البورد العراقي في أربيل.",
      title: "هل أحتاج جراحة المرارة؟",
      dek: "حصوة في السونار ليست وحدها سبباً للعملية. القرار يعتمد على الأعراض والمضاعفات والصورة الكاملة — إليك كيف يقرر الجراحون ذلك بدقة.",
      sections: [
        {
          h2: "الحصوة نتيجة، لا تشخيص",
          paras: [
            "حصوات المرارة شائعة جداً، وكثير منها يُكتشف بالصدفة — سونار لسبب آخر يظهر حصوات لم تسبب يوماً واحداً من المتاعب. اكتشاف الحصوة يخبرك بوجودها؛ ولا يخبرك أنها تحتاج جراحة. هذا التمييز هو أهم فكرة في الموضوع كله.",
            "المرارة تخزن العصارة الصفراوية. تتكوّن الحصوات عند اختلال توازن مكوناتها، ويمكن أن تبقى ساكنة لعقود. تبدأ المشاكل عندما تحجز حصوة مخرج المرارة أو القناة الصفراوية — عندها يظهر الألم أو الالتهاب أو التهاب البنكرياس.",
          ],
        },
        {
          h2: "متى تُنصح الجراحة فعلاً",
          paras: [
            "جراحة إزالة المرارة (استئصال المرارة، عادة بالتنظيرية) تُنصح بها عندما تسبب الحصوات متاعب حقيقية: نوبات ألم متكررة، التهاب المرارة، التهاب بنكرياس تطلقه حصوة، أو حصوات انتقلت إلى القناة الصفراوية. وتُنصح أيضاً ببعض النتائج عالية الخطورة حتى بدون أعراض، بعد مراجعة دقيقة.",
            "سبب العملية في هذه المواقف ليس حجم الحصوة أو عددها — بل نمط الأعراض والمضاعفات. شخصان بتصوير مطابق تماماً قد يحتاجان خطتين مختلفتين كلياً.",
          ],
        },
        {
          h2: "متى تكون المراقبة الخطة الصحيحة",
          paras: [
            "الحصوات الصامتة — بلا ألم، بلا مضاعفات، بلا ملامح مقلقة — عادة يُترك لها مع نصائح أمان واضحة. تشغيل الحصوات الصامتة يعرّضك لمخاطر الجراحة بدون مشكلة لتصلحها. يجب أن تعرف أي الأعراض تغيّر الخطة: ألم علوي جديد شديد، حمى، تقيؤ، أو اصفرار العينين أو الجلد.",
            "ولهذا فإن 'الانتظار والمراقبة' خطة فعلية لا إهمال: تشمل نصائح المحفزات (الوجبات الدهنية الكلاسيكية)، والمتابعة، ومعرفة متى تطلب رعاية عاجلة بالضبط.",
          ],
        },
        {
          h2: "ماذا يشمل التقييم",
          paras: [
            "التقييم الجراحي الصحيح لحصوات المرارة بسيط: نمط الألم، فحص، سونار أعلى البطن يميناً، وتحاليل دم تشمل وظائف الكبد. تصوير القناة الصفراوية الإضافي — أو ERCP — يُطلب فقط عند شكوك بحصوة القناة أو انسداد.",
            "أحضر تقرير السونار، ونتائج التحاليل، وقائمة أدويتك (مميعات الدم خاصة). يجب أن تنتهي الاستشارة بواحدة من ثلاث عبارات واضحة: تحتاج جراحة، لا تحتاج، أو فحص واحد محدد سيقرر.",
          ],
        },
        {
          h2: "علامات الخطر التي تعني رعاية عاجلة",
          paras: [
            "بعض مشاكل المرارة طوارئ. ألم علوي شديد يدوم أكثر من أربع إلى ست ساعات، ألم مع حمى وتقيؤ، اصفرار العينين أو الجلد، براز فاتح مع بول داكن، أو إغماء وارتباك تعني قسم الطوارئ الآن — لا موعد عيادة روتيني. هذه قد تشير إلى انسداد القناة الصفراوية، أو عدوى القناة، أو التهاب بنكرياس حصوي — كلها حرجة زمنياً.",
          ],
        },
      ],
      faqs: [
        { q: "هل كل حصوات المرارة تحتاج جراحة؟", a: "لا. الحصوات المكتشفة بالصدفة بدون أعراض تحتاج عادة مراقبة ونصائح أمان فقط. الجراحة تُنصح بها عندما تسبب الحصوات ألماً متكرراً أو التهاباً أو التهاب بنكرياس أو حصوات قنوات — الأعراض والمضاعفات هي ما تقرر، لا عدد الحصوات." },
        { q: "ما حجم الحصوة الذي يحتاج جراحة؟", a: "الحجم وحده لا يقرر أبداً. حصوة كبيرة صامتة وحصوة صغيرة تسبب نوبات متكررة تحتاج خطتين مختلفتين كلياً. نمط الأعراض والمضاعفات هو ما يهم." },
        { q: "هل يمكن إذابة الحصوات بدون جراحة؟", a: "أقراص الإذابة تناسب مجموعة صغيرة مختارة فقط، وتعمل ببطء، والحصوات غالباً تعود. ERCP يزيل الحصوات من القناة الصفراوية لكن ليس من داخل المرارة. للحصوات المسببة للأعراض، الإزالة بالتنظيرية تبقى العلاج النهائي المعياري." },
        { q: "هل جراحة المرارة بالتنظيرية آمنة؟", a: "استئصال المرارة بالتنظيرية من أكثر العمليات شيوعاً في العالم، بسجل سلامة قوي لدى الأيدي المتمرسة. كل جراحة تحمل بعض المخاطر — مخاطرك المحددة تُشرح قبل الموافقة." },
        { q: "كم يستغرق التعافي بعد جراحة المرارة؟", a: "كثير من المرضى غير المعقدين يمشون في نفس اليوم، ويغادرون في نفس اليوم أو اليوم التالي، ويعودون للنشاط الخفيف خلال أيام إلى أسبوعين. الحالات الملتهبة أو المعقّدة تستغرق أطول." },
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "لا تزال متأكداً؟ اسأل جراحاً، لا محرك بحث.",
      ctaBody:
        "تستقبل العيادة المرضى من السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر سونارك وتحاليلك.",
      disclaimer:
        "هذا المقال للتثقيف ولا يغني عن الاستشارة الشخصية ولا يُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الحالات الطارئة توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "ئایا پێویستم بە نەشتەرگەری زەرداوە؟ چۆن بڕیار دەکرێت",
      metaDescription:
        "هەموو بەردی زەرداو پێویستی بە نەشتەرگەری نییە. فێربە کەی پێشنیاری نەشتەرگەری زەرداو دەکرێت، کەی چاودێری پارێزراوە، و ئاماژەکانی مەترسی کە واتای چارەسەری خێران — لەلایەن نەشتەرگەری تەواوی عێراقی لە هەولێرەوە.",
      title: "ئایا پێویستم بە نەشتەرگەری زەرداوە؟",
      dek: "بەردێک لەسەر سۆنار بە خۆی هۆکاری نەشتەرگەری نییە. بڕیار لەسەر بنەمای نیشانەکان، لووتکەکان و وێنەی تەواوت دەکرێت — ئەوەی نەشتەرگەران بە تەواوی چۆن دەیکەن.",
      sections: [
        {
          h2: "بەردی زەرداو دۆزینەوەیەکە نەکی دیاریکردن",
          paras: [
            "بەردی زەرداو زۆر باوە، و زۆربەیان بە ڕەنگەوە دەدۆزرێنەوە — سۆنارێک بۆ هۆکارێکی تر بەرد نیشان دەدات کە هەرگیز ڕۆژێکیان نەشێوایەتی دروست نەکردووە. دۆزینەوەی بەرد ئەوەت پێ دەڵێت هەیە؛ ناڵێت پێویستی بە نەشتەرگەرییە. ئەم جیاکردنەوە گرنگترین بیرۆکەیە لەم بابەتە تەواودا.",
            "تورەگە زەرد پارێزێت. بەرد کاتێک دروست دەبێت کە پێکهاتەکانی زەرد لە هاوتەریب دەکەون، و دەکرێت بۆ دەیارەکان بێھاتە بژێن. کێشەکان دەست پێدەکەن کاتێک بەردێک ڕووچوونی تورەگە یان بۆری زەرداو دەگات — ئەوسا ئاگر یان هەوکردن یان هەوکردنی پانکریاس دەردەکەوێت.",
          ],
        },
        {
          h2: "کەی نەشتەرگەری بەڕاستی پێشنیار دەکرێت",
          paras: [
            "نەشتەرگەری لابردنی تورەگە (دەرخستنی زەرداو، بە زۆری کلیلچی) پێشنیار دەکرێت کاتێک بەردەکان تێکەڵی ڕاستەقینە دروست بکەن: هەڕەشەکانی ژانی دووبارە، هەوکردنی تورەگە، هەوکردنی پانکریاس کە بەرد دەیسەرێت، یان بەردەکانی کە چوونە ناو بۆری زەرداو. هەروەها بۆ هەندێک دۆزینەوەی مەترسی بەرز پێشنیار دەکرێت تەنگە بێ نیشانە، دوای پێداچوونەوەی ورد.",
            "هۆکاری نەشتەرگەری لەم دۆخانەدا قەبارەی بەرد یان ژمارەی نییە — ڕیزی نیشانەکان و لووتکەکانە. دوو کەس لەگەڵ سۆناری یەکسان تەواو دەکرێت پێویستیان بە دوو پلانی بە تەواوی جیاواز بێت.",
          ],
        },
        {
          h2: "کەی چاودێری پلانی ڕاستە",
          paras: [
            "بەردە بێھاتەکان — بێ ئاگر، بێ لووتکە، بێ تایبەتمەندی نیگەرانکەر — بە زۆری بە ڕێنمایییە ڕوونەکانی پاراستن جێدەدرێنەوە. نەشتەرگەری بەردە بێھاتەکان تۆ دادەنێتە ژووری مەترسییەکانی نەشتەرگەری بەبێ کێشەیەک بۆ چاککردنەوە. دەبێت بزانیت کام نیشانەکان پلان دەگۆڕێت: ئاگری نوێی توندی سەرەوەی سک، تا، رشانەوە، یان زەردبوونی چاو یان پێست.",
            "بۆیە «چاوەڕێ و چاودێری» پلانێکی چالاکە نەکی گاڵتەجاوی: ڕێنماییی هۆکارەکان لە تێدایە (خواردنی چەور کلاسیکییە)، بەدواداچوون، و زانیاریی تەواو دەربارەی کەی چارەسەری خێرا داوا بکەیت.",
          ],
        },
        {
          h2: "هەڵسەنگاندن چی دەگرێتەوە",
          paras: [
            "هەڵسەنگاندنی نەشتەرگەریی ڕاست بۆ بەردی زەرداو سادەیە: ڕیزی ئاگرەکەت، پشکنین، سۆناری سەرەوەی سکی ڕاست، و تاقیکردنەوەی خوێن لە تێکەڵەی کارەبەری جگەر. وێنەی زیاتری بۆری زەرداو — یان ERCP — تەنها کاتێک داوا دەکرێت کە گومان بە بەردی بۆر یان گیرانی هەبێت.",
            "ڕاپۆرتی سۆنار، ئەنجامی تاقیکردنەوەکان، و لیستی دەرمانەکانت بهێنە (خوێنڕەکەنکە بەتایبەت). چاوپێکەوتنەکە دەبێت کۆتایی بە یەکێک لە سێ گوتنکەی ڕوون بێت: پێویستت بە نەشتەرگەرییە، پێویست نیت، یان تاقیکردنەوەیەکی دیاریکراو بڕیار دەدات.",
          ],
        },
        {
          h2: "ئاماژەکانی مەترسی کە واتای چارەسەری خێران",
          paras: [
            "هەندێک کێشەی زەرداو داروخانەن. ئاگری توندی سەرەوەی سک کە زیاتر لە چوار تا شەش کاتژمێر دەخایەنێت، ئاگر لەگەڵ تا و رشانەوە، زەردبوونی چاو یان پێست، پیسایی ڕەنگ تۆخ لەگەڵ میزی تاریک، یان لەخۆچوون و گێژبوون واتای بەشی داروخانەی ئێستایە — نەک کاتی کلینیکی ئاسایی. ئەمانە دەکرێت ئاماژە بکەن بۆ گیرانی بۆری زەرداو، تادانی بۆر، یان هەوکردنی پانکریاسی بەردی — هەموویان کاتیان تێدەچێت.",
          ],
        },
      ],
      faqs: [
        { q: "ئایا هەموو بەردی زەرداو پێویستی بە نەشتەرگەرییە؟", a: "نەخێر. بەردەکانی دۆزرایەتەوە بە ڕەنگەوە بێ نیشانە بە زۆری تەنها چاودێری و ڕێنماییی پاراستن پێویستیان هەیە. نەشتەرگەری پێشنیار دەکرێت کاتێک بەردەکان ئاگری دووبارە، هەوکردن، هەوکردنی پانکریاس یان بەردی بۆر دروست بکەن — نیشانەکان و لووتکەکانن کە بڕیار دەدەن، نەک ژمارەی بەرد." },
        { q: "چەند قەبارەی بەرد پێویستی بە نەشتەرگەرییە؟", a: "قەبارە بە تەنها هەرگیز بڕیار نادات. بەردێکی گەورەی بێھاتە و بەردێکی ورد کە هەڕەشەی دووبارە دروست دەکات پێویستیان بە دوو پلانی بە تەواوی جیاوازە. ڕیزی نیشانەکان و لووتکەکانە کە گرنگە." },
        { q: "ئایا دەکرێت بەردەکان بەبێ نەشتەرگەری تێبکەون؟", a: "تەپاڵەکانی تێکردن تەنها بۆ کۆمەڵەیەکی ورد و دیاریکراو گونجاون، بە هێواشی کاردەکەن، و بەردەکان زۆرجار دەگەڕێنەوە. ERCP بەردەکان لە بۆری زەرداوەوە دەباتە دەرەوە بەڵام نەک لە ناو تورەگە. بۆ بەردە نیشانەدارەکان، لابردنی کلیلچی هێشتا چارەسەریی کۆتاییی پێوەندارییە." },
        { q: "ئایا نەشتەرگەری زەرداوی کلیلچی پارێزراوە؟", a: "دەرخستنی زەرداوی لاپرۆسکۆپ یەکێکە لە باوەکترین نەشتەرگەرییەکانی جیهاندا، لەگەڵ مێژووی پاراستنی بەهێز لە دەستە پسپۆڕەکاندا. هەموو نەشتەرگەرییەک هەندێک مەترسی لە خۆدەگرێت — مەترسییە تایبەتەکانت پێش ڕازیبوون ڕوون دەکرێنەوە." },
        { q: "چاکبوونەوە دوای نەشتەرگەری زەرداو چەند دەخایەنێت؟", a: "زۆربەی نەخۆشانی نە ئاڵۆز هەمان ڕۆژ ڕادەکەن، هەمان ڕۆژ یان ڕۆژی داهاتوو دەبەنە دەرەوە، و لە چەند ڕۆژ تا دوو هەفتەیەوە بۆ چالاکیی سووک دەگەڕێنەوە. دۆخە هەوکراوە و ئاڵۆزەکان درێژتر دەخایەنن." },
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "هێشتا دودڵیت؟ لە نەشتەرگەر بپرسە، نەک لە گەڕانەوەی ئینتەرنێت.",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر نەخۆش وەردەگرێت. سۆنار و تاقیکردنەوەکانت بهێنە.",
      disclaimer:
        "ئەم وتارە ڕێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── POST 2 ───────────────────────────
  {
    slug: "is-hernia-surgery-painful",
    publishedOn: "2026-12-16",
    service: "hernia",
    en: {
      metaTitle: "Is Hernia Surgery Painful? What Recovery Really Feels Like",
      metaDescription:
        "Hernia surgery pain, honestly explained: what the operation feels like, day-by-day recovery after open and keyhole repair, and how quality-standard mesh changes the equation. From an Erbil hernia surgeon.",
      title: "Is hernia surgery painful?",
      dek: "The honest answer: there is some discomfort — but far less than most people expect, and far less than the hernia itself once it complicates. Here is what recovery actually feels like.",
      sections: [
        {
          h2: "The fear is usually worse than the operation",
          paras: [
            "Most patients arrive expecting agony and leave wondering what they were worried about. Hernia repair is one of the most common operations in the world, and modern techniques — especially laparoscopic repair and quality-standard mesh (mēsh / shebēkē) — have changed the pain picture dramatically compared with a generation ago.",
            "That does not mean zero pain. It means pain that is predictable, manageable, and short-lived — a very different thing from the sharp attacks some hernias cause on their own.",
          ],
        },
        {
          h2: "What the day of surgery is like",
          paras: [
            "Open repairs are often done under local, spinal or general anaesthetic — you may go home the same day. Laparoscopic repairs use small ports and a camera, and most patients also go home the same or next day. Either way you will not 'wake up in agony': pain relief starts in the operating theatre and continues with a simple regimen at home.",
            "Expect tightness and soreness around the repair site rather than sharp pain, and some shoulder-tip discomfort after keyhole surgery (from the gas used inside the abdomen) that settles within a day or two.",
          ],
        },
        {
          h2: "Day-by-day recovery",
          paras: [
            "Day 1–3: walking around the house, mild to moderate soreness, painkillers as prescribed. Day 4–7: most people are off strong painkillers, driving may resume per your surgeon's advice, and desk work is usually fine. Weeks 2–4: light exercise returns; heavy lifting guidance is specific to your repair and must be followed.",
            "Open repairs tend to hurt a little longer at the wound than keyhole repairs, but both settle quickly. Recurrent hernias and large repairs take a bit longer — your surgeon will set expectations for your exact case before the operation.",
          ],
        },
        {
          h2: "How mesh changes the equation",
          paras: [
            "Mesh (mēsh / shebēkē) reinforces the abdominal wall and is used in both open and laparoscopic repairs where indicated. Its key contribution: it lowers the chance of the hernia coming back, which means the discomfort of recovery buys lasting results. Quality-standard meshes have decades of international safety data behind them.",
            "Mesh concerns are fair questions for consultation — where it sits, which type is used, and what the long-term evidence shows. A surgeon using quality-standard material in both techniques should answer all three easily.",
          ],
        },
        {
          h2: "When pain after hernia surgery is a warning",
          paras: [
            "Some symptoms are not routine recovery: severe pain that suddenly worsens, a hard and very tender swelling at the repair site, fever, vomiting, or a wound that becomes red, hot or discharges. These need contact with the clinic or the nearest emergency department the same day — early review after hernia surgery is always the safe choice.",
          ],
        },
      ],
      faqs: [
        { q: "How painful is hernia surgery compared to the hernia itself?", a: "Most patients find the recovery soreness milder than their hernia attacks were — and unlike the hernia, it gets better every day. Modern open and keyhole techniques with quality-standard mesh have made recovery much more comfortable than it used to be." },
        { q: "How long does the pain last after hernia repair?", a: "Peak discomfort is usually the first two to three days, easing steadily after. Most people are off strong painkillers within a week; full settling takes a few weeks depending on the repair size and technique." },
        { q: "Is keyhole repair less painful than open?", a: "Often yes at the wound sites — smaller incisions mean less wound pain and quicker return to activity. The best technique for you still depends on your hernia type and history; the recommendation is tailored." },
        { q: "When can I lift heavy weights again?", a: "It depends on your repair — follow your surgeon's written guidance, which is specific to your case. Rushing heavy lifting is the most common cause of prolonged discomfort and recurrence risk." },
        { q: "What pain relief will I be given?", a: "A simple, scheduled regimen of ordinary painkillers covers most patients; strong medication is rarely needed beyond a few days. Never stop prescribed blood thinners on your own — bring your medication list to the pre-op visit." },
      ],
      guideLinks: ["hernia"],
      ctaTitle: "Want a straight answer about your own hernia?",
      ctaBody:
        "The clinic receives patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "هل جراحة الفتق مؤلمة؟ كيف يبدو التعافي فعلاً",
      metaDescription:
        "ألم جراحة الفتق، مشروح بصدق: كيف تبدو العملية، والتعافي اليومي بعد الإصلاح المفتوح والتنظيري، وكيف تغيّر شبكة (ميش) بمعايير الجودة المعادلة. من جراح فتق في أربيل.",
      title: "هل جراحة الفتق مؤلمة؟",
      dek: "الإجابة الصادقة: هناك انزعاج ما — لكن أقل بكثير مما يتوقع معظم الناس، وأقل بكثير من الفتق نفسه حين يتعقّد. إليك كيف يبدو التعافي فعلاً.",
      sections: [
        {
          h2: "الخوف عادة أسوأ من العملية",
          paras: [
            "معظم المرضى يصلون متوقعين ألماً فظيعاً ويخرجون يتساءلون بماذا قلقوا. إصلاح الفتق من أكثر العمليات شيوعاً في العالم، والتقنيات الحديثة — خاصة الإصلاح بالتنظيرية والشبكة (ميش) بمعايير جودة — غيّرت صورة الألم بشكل جذري مقارنة بجيل مضى.",
            "هذا لا يعني ألماً صفرياً. يعني ألماً متوقعاً وقابلاً للتحكم وقصير الأمد — شيء مختلف جداً عن النوبات الحادة التي تسببها بعض الفتق بنفسها.",
          ],
        },
        {
          h2: "كيف يبدو يوم الجراحة",
          paras: [
            "الإصلاحات المفتوحة غالباً بتخدير موضعي أو نخاعي أو عام — قد تذهب للمنزل في نفس اليوم. الإصلاحات بالتنظيرية تستخدم منافذ صغيرة وكاميرا، ومعظم المرضى أيضاً يذهبون للمنزل في نفس اليوم أو اليوم التالي. في الحالتين لن تستيقظ 'في ألماً فظيعاً': تسكين الألم يبدأ في غرفة العمليات وينتظام بسيطاً في المنزل.",
            "توقع شدّاً وألماً حول مكان الإصلاح أكثر من ألم حاد، وبعض الانزعاج في طرف الكتف بعد الجراحة بالتنظيرية (من الغاز المستخدم داخل البطن) الذي يزول خلال يوم أو يومين.",
          ],
        },
        {
          h2: "التعافي يوماً بيوم",
          paras: [
            "اليوم 1–3: تجوّل حول المنزل، ألم خفيف إلى متوسط، مسكنات حسب الوصفة. اليوم 4–7: معظم الناس يتركون المسكنات القوية، وقد يعود القيادة حسب نصيحة جراحك، والعمل المكتبي عادة ممكن. الأسبوعان 2–4: يعود النشاط الخفيف؛ إرشادات الرفع الثقيل خاصة بإصلاحك ويجب اتباعها.",
            "الإصلاحات المفتوحة تؤلم في الجرح قليلاً أطول من التنظيرية، لكن كلاهما يهدأ سريعاً. الفتق المتكرر والإصلاحات الكبيرة تستغرق أطول قليلاً — جراحك يضع توقعاتك لحالتك الدقيقة قبل العملية.",
          ],
        },
        {
          h2: "كيف تغيّر الشبكة المعادلة",
          paras: [
            "الشبكة (ميش) تقوي جدار البطن وتُستخدم في الإصلاح المفتوح والتنظيري عند الاستطاعة. مساهمتها الأساسية: تخفض فرصة عودة الفتق، أي أن انزعاج التعافي يشتري نتائج دائمة. شبكات بمعايير جودة خلفها عقود من بيانات السلامة الدولية.",
            "مخاوف الشبكة أسئلة عادلة للاستشارة: أين توضع، أي نوع يُستخدم، وماذا يظهر الدليل طويل الأمد. جراح يستخدم مادة بمعايير جودة في التقنيتين يجب أن يجيب عن الثلاثة بسهولة.",
          ],
        },
        {
          h2: "متى يكون الألم بعد الجراحة تحذيراً",
          paras: [
            "بعض الأعراض ليست تعافياً روتينياً: ألم شديد يشتد فجأة، تورم صلب ومؤلم جداً مكان الإصلاح، حمى، تقيؤ، أو جرح يصبح أحمر أو ساخناً أو يفرز. هذه تحتاج اتصالاً بالعيادة أو أقرب قسم طوارئ في نفس اليوم — المراجعة المبكرة بعد جراحة الفتق دائماً الخيار الآمن.",
          ],
        },
      ],
      faqs: [
        { q: "كم الألم مقارنة بالفتق نفسه؟", a: "معظم المرضى يجدون ألم التعافي أخف من نوبات فتقهم — وعلى عكس الفتق، يتحسن كل يوم. التقنيات الحديثة المفتوحة والتنظيرية مع شبكة بمعايير جودة جعلت التعافي أكثر راحة بكثير مما كان." },
        { q: "كم يدوم الألم بعد إصلاح الفتق؟", a: "ذروة الانزعاج عادة أول يومين إلى ثلاثة، ويخفّ بعد ذلك بثبات. معظم الناس يتركون المسكنات القوية خلال أسبوع؛ والاستقرار الكامل يستغرق بضعة أسابيع حسب حجم الإصلاح والتقنية." },
        { q: "هل الإصلاح بالتنظيري أقل ألماً من المفتوح؟", a: "غالباً نعم في مواقع الجروح — الشقوق الأصغر تعني ألم جرح أقل وعودة أسرع للنشاط. أفضل تقنية لك تعتمد على نوع فقتك وتاريخك؛ التوصية مصمّمة." },
        { q: "متى أستطيع رفع الأوزان الثقيلة مجدداً؟", a: "تعتمد على إصلاحك — اتبع إرشادات جراحك المكتوبة الخاصة بحالتك. الاستعجال في الرفع الثقيل أكثر سبب شائع لانزعاج مطوّل وخطر عودة." },
        { q: "ما مسكنات الألم التي سأحصل عليها؟", a: "نظام بسيط ومنظّم من مسكنات عادية يغطي معظم المرضى؛ الدواء القوي نادراً ما يحتاج بعد بضعة أيام. لا توقف مميعات الدم الموصوفة بنفسك أبداً — أحضر قائمة أدويتك في الزيارة قبل العملية." },
      ],
      guideLinks: ["hernia"],
      ctaTitle: "تريد إجابة مباشرة عن فقتك أنت؟",
      ctaBody:
        "تستقبل العيادة المرضى من السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer:
        "هذا المقال للتثقيف ولا يغني عن الاستشارة الشخصية ولا يُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الحالات الطارئة توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "ئایا نەشتەرگەری فتق ئاگردارە؟ چاکبوونەوە بە ڕاستی چۆنە",
      metaDescription:
        "ئاگری نەشتەرگەری فتق، بە ڕاستەقینەیی ڕوونکراوەتەوە: نەشتەرگەرییەکە چۆنە، چاکبوونەوەی ڕۆژانە دوای چاککردنەوەی کراوە و کلیلچی، و چۆن مێش (شەبەکە)ی پێوەنداری کوالیتی هەژمارەکە دەگۆڕێت. لە نەشتەرگەری فتقی هەولێر.",
      title: "ئایا نەشتەرگەری فتق ئاگردارە؟",
      dek: "وەڵامی ڕاستەقینە: هەندێک نارەسانی هەیە — بەڵام زۆر کەمتر لەوەی زۆربەی خەڵک چاوەڕێن، و زۆر کەمتر لە خۆی فتق کاتێک ئاڵۆز دەبێت. ئەوەی چاکبوونەوە بە ڕاستی چۆنە.",
      sections: [
        {
          h2: "ترس زۆرجار لە نەشتەرگەرییەکە خراپترە",
          paras: [
            "زۆربەی نەخۆشان دێن چاوەڕێی ئاگری سەختن و دەچنە دەرەوە دەڵێن چی نیگەران بوون. چاککردنەوەی فتق یەکێکە لە باوەکترین نەشتەرگەرییەکانی جیهاندا، و تەکنیکە نوێیەکان — تایبەت چاککردنەوەی لاپرۆسکۆپ و مێش (شەبەکە)ی پێوەنداری کوالیتی — وێنەی ئاگر بە شێوەیەکی سەرنجڕاکێشەوە گۆڕیوونە لە بەراورد بە نەشتەرگەری ڕابردوو.",
            "ئەوە واتای ئاگری صفر ناکات. واتای ئاگرێکی چاوەڕوانکراو، بەڕێوەبردنی ئاسان، و کورتمەوەیە — شتێکی بە تەواوی جیاواز لەو هەڕەشە توندانەی هەندێک فتق بە خۆی دروست دەکات.",
          ],
        },
        {
          h2: "ڕۆژی نەشتەرگەرییەکە چۆنە",
          paras: [
            "چاککردنەوەی کراوە زۆرجار بە بێهوشیی ناوخۆیی، ئەستوونی یان گشتی ئەنجام دەدرێت — دەکرێت هەمان ڕۆژ بڕۆیتە ماڵەوە. چاککردنەوەی کلیلچی کۆنە ورد و کامێرا بەکاردێت و زۆربەی نەخۆشان هەمان ڕۆژ یان ڕۆژی داهاتوو دەبەنە دەرەوە. لە هەردوو دۆخدا 'لە ئاگری سەختدا ناناوە': کەمکردنەوەی ئاگر لە ناو هۆڵی نەشتەرگەرییەوە دەست پێدەکات و لە ماڵەدا بە ڕێنمایییەکی سادە بەردەوام دەبێت.",
            "چاوەڕوانی کێشان و ئاگری دەوروبەری شوێنی چاککردنەوە بکە نەکی ئاگری توند، و هەندێک نارەسانی لە کوێکی شانە دوای نەشتەرگەری کلیلچی (لە گازی بەکارهاتووی ناو سکەوە) کە لە ماوەی ڕۆژێک یان دوو ڕۆژدا دەکەوێت.",
          ],
        },
        {
          h2: "چاکبوونەوە ڕۆژ بە ڕۆژ",
          paras: [
            "ڕۆژ 1–3: ڕووکردن لە ماڵەوە، ئاگری سووک تا ناوەند، دەرمانی ئاگر بەپێی ئەوەی نووسراوە. ڕۆژ 4–7: زۆربەی خەڵک دەرمانی بەهێز جێدەهێڵن، گواستنەوەی ئۆتۆمبێل دەکرێت بەپێی ڕێنمایی نەشتەرگەرەکەت، و کاری دانیشتوو زۆرجار گونجاوە. هەفتە 2–4: چالاکیی سووک دەگەڕێتەوە؛ ڕێنماییی هێنانی قورس تایبەت بە چاککردنەوەکەتە و دەبێت پەیروەی بکرێت.",
            "چاککردنەوەی کراوە هەندێک لە برینەکەدا ئاگری زیاتر دەبێت لە کلیلچی، بەڵام هەردووک خێرا دەکەون. فتقی دووبارەبوونەوە و چاککردنەوە گەورەکان هەندێک درێژتر دەخایەنن — نەشتەرگەرەکەت چاوەڕوانییەکانت بۆ دۆخی وردی تۆ پێش نەشتەرگەرییەکە دادەنێت.",
          ],
        },
        {
          h2: "چۆن مێش (شەبەکە) هەژمارەکە دەگۆڕێت",
          paras: [
            "مێش (شەبەکە) دیواری سک بەهێز دەکاتەوە و لە چاککردنەوەی کراوە و کلیلچی لە کاتی پێویستدا بەکاردێت. بەشەبەندی سەرەکیی: شانسی گەڕانەوەی فتق دەکەمێت، یانی نارەسانیی چاکبوونەوە ئەنجامی بەردەوام کڕینە. مێشی پێوەنداری کوالیتی دەیارانی مێژووی پاراستنی نێودەوڵەتی لە پشتی خۆیدا هەیە.",
            "نیگەرانییەکانی مێش پرسیارە گونجاوەکانی چاوپێکەوتنن: لە کوێ دادەنرێت، کام جۆر بەکاردێت، و ئەو بەڵگە درێژخایەنە چی نیشان دەدەن. نەشتەرگەرێک کە مادەی پێوەنداری کوالیتی لە هەردوو تەکنیکەدا بەکاردێت دەبێت بە ئاسانی وەڵامی هەر سێ بدات.",
          ],
        },
        {
          h2: "کاتێک ئاگری دوای نەشتەرگەری ئاگادارییە",
          paras: [
            "هەندێک نیشانە چاکبوونەوەی ئاسایی نین: ئاگری توند کە لەناکاو زیاد دەبێت، گەشەیەکی سەخت و زۆر ئاگردار لە شوێنی چاککردنەوە، تا، رشانەوە، یان برینێک کە سوور یان گەرم دەبێت یان دەردەکات. ئەمانە پێویستیان بە پەیوەندیکردن بە کلینیک یان نزیکترین بەشی داروخانە لە هەمان ڕۆژدا — پێداچوونەوەی زوو دوای نەشتەرگەری فتق هەمیشە هەلبژاردنی پارێزراوە.",
          ],
        },
      ],
      faqs: [
        { q: "چەند ئاگر لە بەراورد بە خۆی فتق؟", a: "زۆربەی نەخۆشان ئاگری چاکبوونەوە سووکتر دەدۆزنەوە لە هەڕەشەکانی فتقیان — و بە پێچەوانەی فتق، هەموو ڕۆژ باشتر دەبێت. تەکنیکە نوێیەکانی کراوە و کلیلچی لەگەڵ مێشی پێوەنداری کوالیتی چاکبوونەوە زۆر ئارامتریان کردووە." },
        { q: "ئاگر دوای چاککردنەوەی فتق چەند دەخایەنێت؟", a: "سەرەتای نارەسانی بە زۆری ڕۆژەکانی یەکەم تا سێن، و دوای ئەوە بە ئاستەنگی کەم دەبێت. زۆربەی خەڵک لە ماوەی هەفتەیەکدا دەرمانی بەهێز جێدەهێڵن؛ نیوکردنەوەی تەواو چەند هەفتە دەخایەنێت بەپێی قەبارە و تەکنیکی چاککردنەوەکە." },
        { q: "ئایا چاککردنەوەی کلیلچی کەمتر ئاگردارە لە کراوە؟", a: "بە زۆری بەڵێ لە شوێنەکانی برین — برینی وردتر ئاگری برینی کەمتر و گەڕانەوەی خێراتر واتا دەکات. باشترین تەکنیک بۆ تۆ پشت بە جۆری فتق و مێژووتەوەیە؛ پێشنیارەکە تایبەتە." },
        { q: "کەی دەتوانم دووبارە قورس گەورە بکەمەوە؟", a: "پشت بە چاککردنەوەکەتەوەیە — ڕێنماییی نووسراوی نەشتەرگەرەکەت پەیروەی بکە کە تایبەت بە دۆخی تۆیە. خێراکردنی هێنانی قورس باوەکترین هۆکاری نارەسانی درێژ و مەترسیی گەڕانەوەیە." },
        { q: "چی دەرمانی ئاگر وەردەگرم؟", a: "ڕێنمایییەکی سادە و ڕێکخراوی دەرمانی ئاسایی ئاگر زۆربەی نەخۆشان دەپۆشێت؛ دەرمانی بەهێز بە نایابی دوای چەند ڕۆژێک پێویست دەبێت. هەرگیز دەرمانی خوێنڕەکەنکەی نووسراوت بە خۆت مەوەستێنە — لیستی دەرمانەکانت بهێنە بۆ سەردانی پێش نەشتەرگەری." },
      ],
      guideLinks: ["hernia"],
      ctaTitle: "دەتەوێت وەڵامێکی ڕاستەوخۆ بۆ فتقی خۆت؟",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە ڕێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── POST 3 ───────────────────────────
  {
    slug: "keyhole-vs-open-surgery",
    publishedOn: "2026-12-17",
    service: "laparoscopy",
    en: {
      metaTitle: "Keyhole vs Open Surgery: How the Choice Is Made",
      metaDescription:
        "Keyhole or open surgery? Understand how surgeons choose between laparoscopic and open approaches, why conversion is a safety decision, and what recovery differs — from an FMAS/DMAS surgeon in Erbil.",
      title: "Keyhole vs open surgery: how the choice is made",
      dek: "Smaller scars are not the goal — a safe operation with the best result for your specific case is. Here is how the decision between keyhole and open surgery actually works.",
      sections: [
        {
          h2: "Both are good operations — for the right patient",
          paras: [
            "Laparoscopic (keyhole) surgery works through small ports with a camera; open surgery works through a larger incision. Neither is universally better. Keyhole often means less wound pain, shorter hospital stays and quicker return to activity; open surgery gives direct access that is better — and sometimes safer — for emergencies, large masses, complex anatomy or previous operations in the same area.",
            "A surgeon trained in both (FMAS/DMAS-level minimal access training plus open experience) recommends the approach that fits your case, not the one that fits their habits.",
          ],
        },
        {
          h2: "What actually drives the decision",
          paras: [
            "Four things decide: the condition and its severity (an inflamed, stuck gallbladder behaves differently from a simple symptomatic one), your previous abdominal surgeries (adhesions change the map), your overall health and anaesthetic fitness, and the equipment and team available. Patient preference matters too — but it is one input, not the verdict.",
            "Ask your surgeon directly: why this approach for me, what would make you choose the other, and what happens if the plan changes during the operation.",
          ],
        },
        {
          h2: "Conversion is a safety decision, not a failure",
          paras: [
            "Sometimes a keyhole operation is converted to open mid-procedure — because bleeding, unclear anatomy, or a complication makes the open route safer for you. This is planned-for and trained-for; theatre teams rehearse it. Conversion rates are a mark of honest, safety-first surgery, and any surgeon who promises 'never open' is selling, not advising.",
            "The informed-consent conversation includes this possibility explicitly. You should know before the operation that the final decision is made while you are safely asleep, with your safety as the only criterion.",
          ],
        },
        {
          h2: "Recovery: what differs",
          paras: [
            "Keyhole: smaller wounds, less early pain, faster return to desk work and driving; some shoulder-tip discomfort from the gas. Open: longer soreness at the wound, slightly longer return to heavy work, but a straightforward recovery overall. Both need the same wound care, the same activity guidance, and the same warning signs.",
            "Those warning signs — worsening pain, fever, repeated vomiting, wound redness or discharge — mean same-day contact with the clinic or the nearest emergency department, whatever the approach used.",
          ],
        },
      ],
      faqs: [
        { q: "Is keyhole surgery always better than open?", a: "No. It is better for many suitable cases, but open surgery remains the right and sometimes safer choice — for emergencies, complex anatomy, large masses or dense adhesions. The approach is tailored to your case." },
        { q: "What does 'conversion to open' mean?", a: "Switching from keyhole to a larger incision during the operation because it is safer for you at that moment. It is a planned capability of any good laparoscopic team, not a complication by itself." },
        { q: "Do keyhole scars really disappear?", a: "Port scars are typically 5–12 mm and fade over weeks to months; most become barely noticeable. But the scar is the small part — the safety and completeness of the operation come first." },
        { q: "Will I need more painkillers after open surgery?", a: "Usually a little more, for a little longer, than after keyhole surgery — but both are well controlled with simple regimens. Your specific plan is set before the operation." },
        { q: "How do I choose between surgeons?", a: "Choose a surgeon trained and current in both approaches, working in a hospital that supports both — and who explains why each option fits or does not fit your case, including the possibility of conversion." },
      ],
      guideLinks: ["laparoscopy", "gallbladder"],
      ctaTitle: "Which approach fits your case? Ask the surgeon who does both.",
      ctaBody:
        "The clinic receives patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "المنظار مقابل الجراحة المفتوحة: كيف يُختار الأسلوب",
      metaDescription:
        "منظار أم جراحة مفتوحة؟ افهم كيف يختار الجراحون بين المنظار والمفتوح، ولماذا التحويل قرار سلامة، والفرق في التعافي — من جراح FMAS/DMAS في أربيل.",
      title: "المنظار مقابل الجراحة المفتوحة: كيف يُختار",
      dek: "الندوب الأصغر ليست الهدف — عملية آمنة بأفضل نتيجة لحالتك المحددة هي الهدف. إليك كيف يعمل القرار بين المنظار والمفتوح فعلاً.",
      sections: [
        {
          h2: "كلاهما عملية جيدة — للمريض الصحيح",
          paras: [
            "الجراحة بالتنظيرية تعمل عبر منافذ صغيرة بكاميرا؛ والجراحة المفتوحة عبر شق أكبر. لا أحد أفضل على الإطلاق. المنظار غالباً يعني ألم جرح أقل وبقاء أقصر وعودة أسرع؛ والجراحة المفتوحة تعطي وصولاً مباشراً أفضل — وأحياناً أأمن — للطوارئ والكتل الكبيرة والتشريح المركب أو العمليات السابقة في المنطقة نفسها.",
            "جراح مدرّب في المسارين (تدريب الحد الأدنى للدخول بمستوى FMAS/DMAS مع خبرة مفتوحة) يوصي بالأسلوب الذي يناسب حالتك، لا الذي يناسب عاداته.",
          ],
        },
        {
          h2: "ما الذي يحرك القرار فعلاً",
          paras: [
            "أربعة أشياء تقرر: الحالة وشدتها (مرارة ملتهبة ملتصقة تتصرف بشكل مختلف عن مرارة بسيطة مسببة للأعراض)، جراحاتك السابقة (الالتصاقات تغيّر الخريطة)، صحتك العامة ولياقتك للتخدير، والتجهيزات والفريق المتاح. تفضيل المريض يهم أيضاً — لكنه مدخل واحد لا الحكم.",
            "اسأل جراحك مباشرة: لماذا هذا الأسلوب لي، وما الذي يجعلك تختار الآخر، وماذا يحدث إذا تغيرت الخطة أثناء العملية.",
          ],
        },
        {
          h2: "التحويل قرار سلامة لا فشل",
          paras: [
            "أحياناً تُحوَّل عملية المنظار إلى مفتوح أثناء الإجراء — لأن النزيف أو تشريح غير واضح أو مضاعفة يجعل المسار المفتوح أأمن لك. هذا مخطط ومدرَّب عليه؛ فرق غرف العمليات يتدرب عليه. معدلات التحويل علامة جراحة صادقة تضع السلامة أولاً، وأي جراح يعد بـ'المفتوح أبداً' يبيع لا ينصح.",
            "حديث الموافقة المستنيرة يشمل هذه الاحتمال صراحة. يجب أن تعرف قبل العملية أن القرار النهائي يتخذ وأنت نائم بأمان، والسلامة هي المعيار الوحيد.",
          ],
        },
        {
          h2: "التعافي: ما الذي يختلف",
          paras: [
            "المنظار: جروح أصغر، ألم أقل مبكراً، عودة أسرع للعمل المكتبي والقيادة؛ وبعض انزعاج الكتف من الغاز. المفتوح: استمرار الألم في الجرح أطول قليلاً، وعودة للعمل الثقيل أطول قليلاً، لكن التعافي بسيط إجمالاً. كلاهما يحتاج عناية الجرح نفسها وإرشادات النشاط نفسها وعلامات التحذير نفسها.",
            "علامات التحذير — تفاقم الألم، الحمى، التقيؤ المتكرر، احمرار الجرح أو إفرازه — تعني اتصالاً في نفس اليوم بالعيادة أو أقرب قسم طوارئ، مهما كان الأسلوب المستخدم.",
          ],
        },
      ],
      faqs: [
        { q: "هل المنظار دائماً أفضل من المفتوح؟", a: "لا. أفضل لكثير من الحالات المناسبة، لكن الجراحة المفتوحة تبقى الخيار الصحيح وأحياناً الأأمن — للطوارئ والتشريح المركب والكتل الكبيرة والالتصاقات الكثيفة. الأسلوب يُصمم لحالتك." },
        { q: "ماذا يعني 'التحويل إلى المفتوح'؟", a: "التبديل من المنظار إلى شق أكبر أثناء العملية لأنه أأمن لك في تلك اللحظة. إنها قدرة مخطط لأي فريق تنظيري جيد، وليست مضاعفة بحد ذاتها." },
        { q: "هل ندوب المنظار تختفي فعلاً؟", a: "ندوب المنافذ عادة 5–12 ملم وتحت خلال أسابيع إلى أشهر؛ معظمها يصبح بالكاد ملحوظاً. لكن الندوب جزء صغير — سلامة واكتمال العملية أولاً." },
        { q: "هل سأحتاج مسكنات أكثر بعد الجراحة المفتوحة؟", a: "عادة قليلاً أكثر، لفترة أطول قليلاً، مقارنة بالمنظار — لكن كلاهما يُتحكم به ببرامج بسيطة. خطتك المحددة تُحدد قبل العملية." },
        { q: "كيف أختار بين الجراحين؟", a: "اختر جارحاً مدرّباً وحاليًا في المسارين، يعمل في مستشفى تدعم كليهما — ومشروحاً لماذا كل خيار يناسب حالتك أو لا يناسبها، بما فيها احتمال التحويل." },
      ],
      guideLinks: ["laparoscopy", "gallbladder"],
      ctaTitle: "أي أسلوب يناسب حالتك؟ اسأل الجراح الذي يفعل كليهما.",
      ctaBody:
        "تستقبل العيادة المرضى من السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer:
        "هذا المقال للتثقيف ولا يغني عن الاستشارة الشخصية ولا يُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الحالات الطارئة توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "کلیلچی بەرامبەر نەشتەرگەری کراوە: چۆن هەلبژاردن دەکرێت",
      metaDescription:
        "کلیلچی یان نەشتەرگەری کراوە؟ تێبگە چۆن نەشتەرگەران نێوان لاپرۆسکۆپ و کراوە هەڵدەبژێن، بۆ چی گۆڕین بڕیاری پاراستنە، و جیاوازی چاکبوونەوە — لە نەشتەرگەری FMAS/DMAS لە هەولێر.",
      title: "کلیلچی بەرامبەر نەشتەرگەری کراوە: چۆن هەلبژاردن دەکرێت",
      dek: "برینی وردتر نیشانە نییە — نەشتەرگەرییەکی پارێزراو لەگەڵ باشترین ئەنجام بۆ دۆخی تایبەتت نیشانەیە. ئەوەی بڕیاری نێوان کلیلچی و کراوە بە ڕاستی چۆن کاردەکات.",
      sections: [
        {
          h2: "هەردووک نەشتەرگەرییەکی باشن — بۆ نەخۆشی ڕاست",
          paras: [
            "نەشتەرگەری لاپرۆسکۆپ بە کۆنە وردەکان لەگەڵ کامێرا کار دەکات؛ نەشتەرگەری کراوە بە شەقێکی گەورەتر. هیچ کامیان بە بەردەوامی باشتر نییە. کلیلچی زۆرجار ئاگری برینی کەمتر، ماندنی کورتتر و گەڕانەوەی خێراتر واتا دەکات؛ نەشتەرگەری کراوە دەستپێگەیشتنی ڕاستەوخۆ دەدات کە باشترە — و هەندێک جار پارێزراوتر — بۆ داروخانە، کڵکی گەورە، ئەناتۆمیی ئاڵۆز یان نەشتەرگەرییەکانی پێشوو لە هەمان شوێن.",
            "نەشتەرگەرێکی ئامادەکراو لە هەردوو ڕێگادا (ئامادەکاریی کەمترین چوونەژوورەوە بە پلەی FMAS/DMAS لەگەڵ ئەزموونی کراوە) ئەو ڕێگایە پێشنیار دەکات کە گونجای دۆخی تۆیە، نەک ئەوەی گونجای ڕەفتارەکانی.",
          ],
        },
        {
          h2: "چی بەڕاستی بڕیار دەدات",
          paras: [
            "چوار شت دەکەن بڕیار: کێشەکە و توندی (تورەگەیەکی هەوکراوی چەسپراو بە شێوەیەکی جیاواز ڕەفتار دەکات لە سادەی نیشانەدار)، نەشتەرگەرییەکانی پێشووت (چەسپاو دەکەن خەریطەکە)، تەندروستیی گشتی و گونجاوییت بۆ بێهوشی، و ئامراز و تیمی بەردەست. حەزی نەخۆشش گرنگە — بەڵام یەکە ناودەکەوێت نەکی بڕیار.",
            "بە ڕاستەوخۆ لە نەشتەرگەرەکەت بپرسە: بۆچی ئەم ڕێگایە بۆ من، چی وادەکات هەڵبژاردنی تر هەڵبژێریت، و چی دەبێت ئەگەر پلانەکە لە کاتی نەشتەرگەرییەکەدا گۆڕا.",
          ],
        },
        {
          h2: "گۆڕین بڕیاری پاراستنە نەکی سەرکەوتن",
          paras: [
            "هەندێک جار نەشتەرگەرییەکی کلیلچی لە ناوەڕاستدا دەکرێتە کراوە — چونکە خوێنھەنان، ئەناتۆمیی نە ڕوون، یان لووتکەیەک ڕێگای کراوە بۆ تۆ پارێزراوتر دەکات. ئەمە بۆی دەپلەندرێت و بۆی ئامادەکراوە؛ تیمەکانی هۆڵ وەرزشی دەکەن. ئاستەکانی گۆڕین نیشانەی نەشتەرگەرییەکی ڕاستەقینەی پاراستنی یەکەمن، و هەر نەشتەرگەرێک کە بڵێت 'کراوە هەرگیز' فرۆشتن دەکات نەکی ڕاوێژکردن.",
            "گفتوگۆی ڕازیبوونی ئاگادارانە ئەم ئەگەرە بە ڕوونی تێدەخات. دەبێت پێش نەشتەرگەرییەکە بزانیت کە کۆتاییی بڕیار کاتێک دەکرێت کە بە پاراستن لە خەویت، و پاراستن تەنها پێوەندارییە.",
          ],
        },
        {
          h2: "چاکبوونەوە: چی جیاوازە",
          paras: [
            "کلیلچی: برینی وردتر، ئاگری کەمتر لە سەرەتا، گەڕانەوەی خێراتر بۆ کاری دانیشتوو و گواستنەوە؛ هەندێک نارەسانیی کوێکی شانە لە گازەوە. کراوە: ئاگری درێژتر لە برینەکەدا، گەڕانەوەی هەندێک درێژتر بۆ کاری قورس، بەڵام چاکبوونەوە بە تەواوی سادەیە. هەردووک هەمان چاودێری برین، هەمان ڕێنماییی چالاکی و هەمان ئاماژەکانی ئاگاداری پێویستیان هەیە.",
            "ئەو ئاماژانەی ئاگاداری — زیادبوونی ئاگر، تا، رشانەوەی دووبارە، سووریی برین یان دەرچوونی — واتای پەیوەندیی هەمان ڕۆژ بە کلینیک یان نزیکترین بەشی داروخانەیە، چە ڕێگاکە بەکارهێنرابێت.",
          ],
        },
      ],
      faqs: [
        { q: "ئایا کلیلچی هەمیشە باشترە لە کراوە؟", a: "نەخێر. باشترە بۆ زۆر لە دۆخە گونجاوەکان، بەڵام نەشتەرگەری کراوە هەلبژاردنی ڕاست دەمێنێتەوە و هەندێک جار پارێزراوتر — بۆ داروخانە و ئەناتۆمیی ئاڵۆز و کڵکی گەورە و چەسپاوی زۆر. ڕێگا تایبەت بە دۆخی تۆیە." },
        { q: "'گۆڕین بۆ کراوە' چی واتا دەکات؟", a: "گۆڕان لە کلیلچی بۆ شەقێکی گەورەتر لە کاتی نەشتەرگەرییەکەدا چونکە لە ئەو ساتەدا پارێزراوترە بۆ تۆ. توانایەکی پلانکراوی هەر تیمێکی باشی لاپرۆسکۆپە، نەکی لووتکەیەکی بەخۆی." },
        { q: "ئایا برینەکانی کلیلچی بەڕاستی دەشێون؟", a: "برینەکانی کۆن بە زۆری ٥–١٢ ملن و لە ماوەی هەفتە تا مانگاندا دەکەون؛ زۆربەیان بە ئاستی نەدیار دەبن. بەڵام برین بەشێکی وردە — پاراستن و تەواوی نەشتەرگەرییەکە یەکەمن." },
        { q: "ئایا دەرمانی ئاگری زیاترم پێویستە دوای نەشتەرگەری کراوە؟", a: "بە زۆری هەندێک زیاتر، بۆ کاتێکی درێژتر، لە بەراورد بە کلیلچی — بەڵام هەردووک بە ڕێنماییی سادە بەڕێوە دەبرێن. پلانە تایبەتەکەت پێش نەشتەرگەرییەکە دادەنرێت." },
        { q: "چۆن نێوان نەشتەرگەران هەڵبژێرم؟", a: "نەشتەرگەرێک هەڵبژێرە کە لە هەردوو ڕێگادا ئامادەکراو و نووە، لە نەخۆشخانەیەک کە هەردووک پشتگیری دەکات — و ڕوون دەکاتەوە بۆچی هەر هەلبژاردنێک گونجای دۆخی تۆیە یان نییە، بە تایبەتی ئەگەری گۆڕین." },
      ],
      guideLinks: ["laparoscopy", "gallbladder"],
      ctaTitle: "کام ڕێگا گونجای دۆخی تۆیە؟ لە نەشتەرگەرەکە بپرسە کە هەردووک دەکات.",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە ڕێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── POST 4 ───────────────────────────
  {
    slug: "thyroid-nodule-when-to-worry",
    publishedOn: "2026-12-18",
    service: "thyroid",
    en: {
      metaTitle: "Thyroid Nodule: When to Worry (and When Not To)",
      metaDescription:
        "Most thyroid nodules are benign. Learn what a thyroid nodule means, how ultrasound and FNA biopsy (Bethesda) decide the path, and which features need prompt review — from a thyroid surgeon in Erbil.",
      title: "Thyroid nodule: when to worry (and when not to)",
      dek: "A thyroid nodule found on an ultrasound is common, and most are benign. Worry is not the plan — a structured pathway is. Here is how the decision tree works.",
      sections: [
        {
          h2: "Most nodules are not cancer",
          paras: [
            "Thyroid nodules are found in a large share of adults scanned for unrelated reasons, and the great majority are benign — a cyst, a benign nodule, or part of a gland that is simply doing its own thing. But a minority matter, and the whole point of the pathway is to separate the two with certainty and minimal harm.",
            "This is why a nodule is never diagnosed from a report line. The pathway integrates three things: how it looks on ultrasound, how it behaves on blood tests, and — when indicated — what cells the needle (FNA biopsy) shows.",
          ],
        },
        {
          h2: "Ultrasound features decide the first step",
          paras: [
            "Not every nodule needs a biopsy. Ultrasound features — size, shape, echogenicity, calcifications, margins, blood flow — sort nodules into risk categories, and only the higher-risk ones go to FNA biopsy. A small, entirely benign-looking nodule usually needs only observation with a follow-up scan.",
            "If a report uses words like 'suspicious', 'hypoechoic', 'microcalcifications' or 'irregular margins', that does not mean cancer — it means the nodule has features that justify the next step, which is usually FNA.",
          ],
        },
        {
          h2: "FNA biopsy and the Bethesda system",
          paras: [
            "FNA (fine-needle aspiration) samples cells from the nodule with a thin needle — quick, clinic-based, under local anaesthetic. The result is reported using the Bethesda classification, a shared language that turns the finding into a risk estimate and a recommended next step: observe, repeat, test again, or operate.",
            "Bethesda is why 'the biopsy result' should always come with its category and recommendation — not a single word. If you hold a report, ask for the Bethesda category explicitly.",
          ],
        },
        {
          h2: "Features that need prompt review",
          paras: [
            "Some features raise urgency: a nodule that is growing on serial scans, hoarseness of the voice, difficulty swallowing or breathing, enlarged lymph nodes in the neck, a history of thyroid cancer in the family or prior radiation to the neck, or a very large nodule compressing structures. None of these mean cancer by themselves — all of them mean book the assessment now rather than later.",
          ],
        },
      ],
      faqs: [
        { q: "Does a thyroid nodule mean cancer?", a: "No — most nodules are benign. Ultrasound features and, when needed, FNA biopsy (reported with the Bethesda system) estimate risk and decide the pathway. Nothing is decided from a report alone." },
        { q: "Does every nodule need a biopsy?", a: "No. Only nodules with higher-risk ultrasound features go to FNA biopsy; many small benign-appearing nodules are simply observed with follow-up scans." },
        { q: "What is the Bethesda classification?", a: "A six-category system for FNA results that pairs a risk estimate with a recommended next step — from 'benign, observe' to 'malignant, operate'. It is the shared language between pathologist, physician and surgeon." },
        { q: "My report says 'suspicious' — should I panic?", a: "No. 'Suspicious' means the nodule has features that justify the next step in the pathway (usually FNA biopsy) — it is not a cancer diagnosis. It is a plan, not a verdict." },
        { q: "What if the nodule turns out to need surgery?", a: "Thyroid surgery for nodules is planned, not rushed: the extent (half or total thyroidectomy) is decided with you, and voice-nerve and calcium protection are planned before the operation. Dr. Harman's published research on calcium after thyroidectomy reflects exactly this detail-focused approach." },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "A nodule report you do not understand is a reason to consult.",
      ctaBody:
        "The clinic receives patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your ultrasound and any biopsy reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "العقدة الدرقية: متى أقلق (ومتى لا)",
      metaDescription:
        "معظم العقد الدرقية حميدة. تعرف ماذا تعني عقدة الدرقية، وكيف يقرر السونار وخزعة الدقيقة (بيثيسدا) المسار، وأي الملامح تحتاج مراجعة عاجلة — من جراح درقية في أربيل.",
      title: "العقدة الدرقية: متى أقلق (ومتى لا)",
      dek: "عقدة درقية مكتشفة بالسونار شائعة، ومعظمها حميدة. القلق ليس الخطة — مسار منظم هو الخطة. إليك كيف يعمل شجرة القرار.",
      sections: [
        {
          h2: "معظم العقد ليست سرطاناً",
          paras: [
            "تُكتشف العقد الدرقية لدى نسبة كبيرة من البالغين الذين يُصوَّرون لأسباب غير ذات صلة، والأغلبية الساحقة حميدة — كيسة، عقدة حميدة، أو جزء من غدة تفعل ما تفعله. لكن أقلية تهم، ونقطة المسار كلها هي فصل الاثنين بيقين وأدنى ضرر.",
            "ولهذا لا تُشخَّص العقدة أبداً من سطر تقرير. المسار يجمع ثلاثة أشياء: شكلها على السونار، وسلوكها في تحاليل الدم، وعند الاستطاعة — الخلايا التي يظهرها الإبرة (خزعة الدقيقة).",
          ],
        },
        {
          h2: "ملامح السونار تقرر الخطوة الأولى",
          paras: [
            "ليست كل عقدة تحتاج خزعة. ملامح السونار — الحجم والشكل والصدى والتكلسات والحواف وتدفق الدم — تصنّف العقد في فئات خطورة، ורק الأعلى خطورة تذهب للخزعة. عقدة صغيرة بمظهر حميد تماماً عادة تحتاج فقط مراقبة بتصوير متابعة.",
            "إذا استخدم التقرير كلمات كـ'مشبوهة' أو'منخفضة الصدى' أو'تكلسات دقيقة' أو'حواف غير منتظمة'، هذا لا يعني سرطاناً — يعني أن العقدة فيها ملامح تبرر الخطوة التالية، وهي عادة الخزعة.",
          ],
        },
        {
          h2: "الخزعة الدقيقة ونظام بيثيسدا",
          paras: [
            "الخزعة الدقيقة (FNA) تأخذ خلايا من العقدة بإبرة رفيعة — سريعة، في العيادة، بتخدير موضعي. النتيجة تُبلَّغ بتصنيف بيثيسدا، لغة مشتركة تحوّل النتيجة إلى تقدير خطر وخطوة تالية موصى بها: مراقبة، تكرار، فحص آخر، أو عملية.",
            "لهذا يجب أن يأتي 'نتيجة الخزعة' دائماً مع فئتها وتوصيتها — لا كلمة واحدة. إذا كنت تحمل تقريراً، اسأل عن فئة بيثيسدا صراحة.",
          ],
        },
        {
          h2: "ملامح تحتاج مراجعة عاجلة",
          paras: [
            "بعض الملامح ترفع الإلحاح: عقدة تكبر على صور متتابعة، بحة الصوت، صعوبة بلع أو تنفس، تضخم عقد الرقبة، تاريخ سرطان الدرقية في العائلة أو إشعاع سابق للرقبة، أو عقدة كبيرة جداً تضغط على التراكيب. لا شيء من هذا يعني سرطاناً بحد ذاته — كلها تعني احجز التقييم الآن لا لاحقاً.",
          ],
        },
      ],
      faqs: [
        { q: "هل العقدة الدرقية تعني سرطاناً؟", a: "لا — معظم العقد حميدة. ملامح السونار وعند الحاجة الخزعة (بنظام بيثيسدا) تقدّر الخطر وتقرر المسار. لا شيء يُقرر من تقرير وحده." },
        { q: "هل كل عقدة تحتاج خزعة؟", a: "لا. فقط العقد ذات الملامح الأعلى خطورة تذهب للخزعة؛ عقود حميدة المظهر الصغيرة كثير منها تُراقب فقط بتصوير متابعة." },
        { q: "ما تصنيف بيثيسدا؟", a: "نظام من ست فئات لنتائج الخزعة يجمع تقدير خطر بخطوة تالية موصى بها — من 'حميدة، راقب' إلى 'خبيثة، اعمل'. إنها اللغة المشتركة بين مختبر الأمراض والطبيب والجراح." },
        { q: "تقريري يقول 'مشبوهة' — هل أهلع؟", a: "لا. 'مشبوهة' تعني أن العقدة فيها ملامح تبرر الخطوة التالية في المسار (عادة الخزعة) — وليست تشخيص سرطان. إنها خطة لا حكم." },
        { q: "ماذا لو اتضح أن العقدة تحتاج جراحة؟", a: "جراحة الدرقية للعقد تُخطط لا تُستعجل: يُقرر الحجم (نصف أو كامل) معك، وتُخطط حماية عصب الصوت والكالسيوم قبل العملية. بحث الدكتور هرمان المنشور عن الكالسيوم بعد جراحة الدرقية يعكس بالضبط هذا النهج المركّز على التفاصيل." },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "تقرير عقدة لا تفهمه سبب للاستشارة.",
      ctaBody:
        "تستقبل العيادة المرضى من السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر سونارك وأي تقارير خزعة.",
      disclaimer:
        "هذا المقال للتثقيف ولا يغني عن الاستشارة الشخصية ولا يُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الحالات الطارئة توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "تۆپکی قاپی زەوی: کەی نیگەران بکەم (و کەی مەکە)",
      metaDescription:
        "زۆربەی تۆپەکانی قاپی زەوی چاکن. تێبگە تۆپکی قاپی زەوی چی واتا دەکات، چۆن سۆنار و بایۆپسی FNA (بیثیسدا) ڕێگا دیاری دەکەن، و کام تایبەتمەندییەکان پێویستیان بە پێداچوونەوەی خێرا هەیە — لە نەشتەرگەری قاپی زەوی لە هەولێر.",
      title: "تۆپکی قاپی زەوی: کەی نیگەران بکەم (و کەی مەکە)",
      dek: "تۆپکێکی قاپی زەوی کە لەسەر سۆنار دۆزرایەتەوە باوە، و زۆربەیان چاکن. نیگەرانی پلان نییە — پلان ڕێگایەکی ڕێکخراوە. ئەوەی داری بڕیار چۆن کاردەکات.",
      sections: [
        {
          h2: "زۆربەی تۆپەکان شێرپەنجە نین",
          paras: [
            "تۆپکی قاپی زەوی لە بەشێکی گەورەی پێپەنەن دەدۆزرێتەوە کە بۆ هۆکاری بەتەنها سکان دراوە، و زۆربەی گەورە چاکن — کیسە، تۆپکێکی سووک، یان بەشێکی غدە کە تەنها کاری خۆی دەکات. بەڵام کەمێک گرنگن، و هەموو خاڵی ڕێگاکە جیاکردنەوەیانە بە دڵنیایی و کەمترین زیان.",
            "بۆیە تۆپک هەرگیز لە ڕیزێکی ڕاپۆرتەوە دیاری ناکرێت. ڕێگاکە سێ شت تێکەڵ دەکات: چۆنیەتی لەسەر سۆنار، چۆنیەتی لە تاقیکردنەوەی خوێندا، و لە کاتی پێویستدا — ئەو خۆشەڤێنانەی داری FNA نیشان دەدات.",
          ],
        },
        {
          h2: "تایبەتمەندییەکانی سۆنار هەنگاوی یەکەم دیاری دەکەن",
          paras: [
            "نەک هەموو تۆپکێک پێویستی بە بایۆپسییە. تایبەتمەندییەکانی سۆنار — قەبارە، شێوە، ئاستی دەنگ، کالسیۆمکردن، لێوارەکان، ڕەگای خوێن — تۆپەکان دەخەنە ناو پۆلەکانی مەترسی، و تەنها ئەوەی مەترسییان بەرزترە دەچنە بۆ بایۆپسی FNA. تۆپکێکی ورد کە تەواو چاک دیاری دەکات بە زۆری تەنها چاودێری لەگەڵ وێنەی بەدواداچوون پێویستی هەیە.",
            "ئەگەر ڕاپۆرتێک وشە وەک 'گومانبار'، 'کەم دەنگ'، 'کالسیۆمکردنی ورد' یان 'لێواری ناڕێک' بەکاربهێنێت، ئەوە واتای شێرپەنجە ناکات — واتای ئەوەی تۆپەکە تایبەتمەندییەکانی هەیە کە هەنگاوی داهاتوو دادەنێت، کە بە زۆری FNA ـە.",
          ],
        },
        {
          h2: "بایۆپسی FNA و سیستەمی بیثیسدا",
          paras: [
            "FNA (وەرگرتنی نموونەی داری ورد) خۆشەڤێنان لە تۆپکەکەوە دەگرێت بە دارێکی باریک — خێرا، لە کلینیک، ژێر بێهوشیی ناوخۆیی. ئەنجامەکە بە بەندی بیثیسدا ڕاپۆرت دەکرێت، زمانێکی هاوبەش کە دۆزینەوەکە دەگۆڕێت بۆ خەمڵاندنی مەترسی و هەنگاوی پێشنیارکراوی داهاتوو: چاودێری، دووبارەکردنەوە، تاقیکردنەوەی تر، یان نەشتەرگەری.",
            "بیثیسدا بۆیە 'ئەنجامی بایۆپسی' دەبێت هەمیشە لەگەڵ پۆل و پێشنیاری دێت — نەک تەنها وشەیەک. ئەگەر ڕاپۆرتێکت لە دەستدایە، بە ڕوونی پۆلی بیثیسدا داوا بکە.",
          ],
        },
        {
          h2: "تایبەتمەندییەکانی پێویستی بە پێداچوونەوەی خێرا",
          paras: [
            "هەندێک تایبەتمەندی ئاستمان دەخاتە سەرەوە: تۆپکێک کە لە وێنەکانی بەردووامدا گەورە دەبێت، دەنگی گومراو، سەختی دەرگەنان یان هەناسەدان، گەورەبوونی گەڵاهای مروارید، مێژووی شێرپەنجەی قاپی زەوی لە خێزان یان تیشکی پێشوو بۆ مروارید، یان تۆپکێکی زۆر گەورە کە ئامرازەکان داگرێت. هیچ کامیان بە خۆی واتای شێرپەنجە ناکەن — هەموویان واتای ئەوەی هەڵسەنگاندنەکە ئێستا حەب بکە نەکی دواتر.",
          ],
        },
      ],
      faqs: [
        { q: "ئایا تۆپکی قاپی زەوی واتای شێرپەنجە دەکات؟", a: "نەخێر — زۆربەی تۆپەکان چاکن. تایبەتمەندییەکانی سۆنار و لە کاتی پێویستدا بایۆپسی (بە سیستەمی بیثیسدا) مەترسی دەخەنە ڕوو و ڕێگا دیاری دەکەن. هیچ شتێک لە ڕاپۆرتێکی بەتەنها دیاری ناکرێت." },
        { q: "ئایا هەموو تۆپکێک پێویستی بە بایۆپسییە؟", a: "نەخێر. تەنها ئەو تۆپانەی تایبەتمەندییەکانیانی مەترسی سووکترن دەچنە بۆ بایۆپسی FNA؛ زۆر تۆپکی وردی چاکدیار تەنها چاودێری دەکرێن." },
        { q: "بەندی بیثیسدا چییە؟", a: "سیستەمێکی شەش پۆلی بۆ ئەنجامی بایۆپسی کە خەمڵاندنی مەترسی لەگەڵ هەنگاوی پێشنیارکراوی داهاتوو تێکەڵ دەکات — لە 'چاکە، چاودێری بکە' تا 'خراپە، نەشتەرگەری بکە'. زمانی هاوبەشی نێوان پسپۆڕی نەشتەرگەری و پزیشک و نەشتەرگەرە." },
        { q: "ڕاپۆرتەکەم دەڵێت 'گومانبار' — ئایا دەبێم بە ترس؟", a: "نەخێر. 'گومانبار' واتای ئەوەی تۆپەکە تایبەتمەندییەکانی هەیە کە هەنگاوی داهاتووی ڕێگا دادەنێت (بە زۆری بایۆپسی FNA) — واتای دیاریکردنی شێرپەنجە ناکات. پلانە نەکی بڕیار." },
        { q: "چی دەبێت ئەگەر تۆپکەکە پێویستی بە نەشتەرگەری بوو؟", a: "نەشتەرگەری قاپی زەوی بۆ تۆپەکان دەپلەندرێت نەکی خێرا دەکرێت: قەبارە (نیو یان تەواو) لەگەڵت دەکرێت، و پاراستنی ڕگەی دەنگ و کالسیۆم پێش نەشتەرگەرییەکە دەپلەندرێت. لێکۆڵینەوەی بڵاوکراوەی د. هەرمان دەربارەی کالسیۆم دوای نەشتەرگەری قاپی زەوی یەکسان ئەم ڕێگای وردەبینە پیشان دەدات." },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "ڕاپۆرتی تۆپکێک کە ناتێگەیت هۆکاری چاوپێکەوتنە.",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر نەخۆش وەردەگرێت. سۆنار و هەر ڕاپۆرتی بایۆپسی بهێنە.",
      disclaimer:
        "ئەم وتارە ڕێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
];
