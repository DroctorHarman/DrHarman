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
    quickAnswers: string;
  }
> = {
  en: {
    blog: "Blog",
    title: "Surgical guides & answers",
    lead: "Clear, evidence-based answers to the questions patients actually ask — written by Dr. Harman's practice, reviewed for compliance, and always ending in a real consultation option.",
    readMore: "Read the answer",
    faqTitle: "Common questions",
    quickAnswers: "Quick answers",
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
    quickAnswers: "إجابات سريعة",
    publishedLabel: "تاريخ النشر",
    relatedGuides: "أدلة المرضى حول هذا الموضوع",
    bookCta: "طلب موعد",
    allGuides: "كل أدلة المرضى",
  },
  ku: {
    blog: "بلۆگ",
    title: "رێنمایی و وەڵامەکانی نەشتەرگەری",
    lead: "وەڵامە روون و بنەمای بەڵگە بۆ ئەو پرسیارانەی نەخۆشان بەڕاستی دەیکەن — لە رەفتاری دکتۆر هەرمان، پێداچوونەوەکراو بۆ پابەندی، و هەمیشە کۆتایی بە هەلبژاردنی چاوپێکەوتنی راستەقینە دەهێنێت.",
    readMore: "وەڵامەکە بخوێنەرەوە",
    faqTitle: "پرسیارە باوەکان",
    quickAnswers: "وەڵامی خێرا",
    publishedLabel: "بڵاوکراوەتەوە",
    relatedGuides: "رێنمایی نەخۆشان دەربارەی ئەم بابەتە",
    bookCta: "داواکردنی چاوپێکەوتن",
    allGuides: "هەموو رێنمایی نەخۆشان",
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
            "بەردی زەرداو زۆر باوە، و زۆربەیان بە رەنگەوە دەدۆزرێنەوە — سۆنارێک بۆ هۆکارێکی تر بەرد نیشان دەدات کە هەرگیز رۆژێکیان نەشێوایەتی دروست نەکردووە. دۆزینەوەی بەرد ئەوەت پێ دەڵێت هەیە؛ ناڵێت پێویستی بە نەشتەرگەرییە. ئەم جیاکردنەوە گرنگترین بیرۆکەیە لەم بابەتە تەواودا.",
            "تورەگە زەرد پارێزێت. بەرد کاتێک دروست دەبێت کە پێکهاتەکانی زەرد لە هاوتەریب دەکەون، و دەکرێت بۆ دەیارەکان بێھاتە بژێن. کێشەکان دەست پێدەکەن کاتێک بەردێک رووچوونی تورەگە یان بۆری زەرداو دەگات — ئەوسا ئاگر یان هەوکردن یان هەوکردنی پانکریاس دەردەکەوێت.",
          ],
        },
        {
          h2: "کەی نەشتەرگەری بەڕاستی پێشنیار دەکرێت",
          paras: [
            "نەشتەرگەری لابردنی تورەگە (دەرخستنی زەرداو، بە زۆری کلیلچی) پێشنیار دەکرێت کاتێک بەردەکان تێکەڵی راستەقینە دروست بکەن: هەڕەشەکانی ژانی دووبارە، هەوکردنی تورەگە، هەوکردنی پانکریاس کە بەرد دەیسەرێت، یان بەردەکانی کە چوونە ناو بۆری زەرداو. هەروەها بۆ هەندێک دۆزینەوەی مەترسی بەرز پێشنیار دەکرێت تەنگە بێ نیشانە، دوای پێداچوونەوەی ورد.",
            "هۆکاری نەشتەرگەری لەم دۆخانەدا قەبارەی بەرد یان ژمارەی نییە — ریزی نیشانەکان و لووتکەکانە. دوو کەس لەگەڵ سۆناری یەکسان تەواو دەکرێت پێویستیان بە دوو پلانی بە تەواوی جیاواز بێت.",
          ],
        },
        {
          h2: "کەی چاودێری پلانی راستە",
          paras: [
            "بەردە بێھاتەکان — بێ ئاگر، بێ لووتکە، بێ تایبەتمەندی نیگەرانکەر — بە زۆری بە رێنمایییە روونەکانی پاراستن جێدەدرێنەوە. نەشتەرگەری بەردە بێھاتەکان تۆ دادەنێتە ژووری مەترسییەکانی نەشتەرگەری بەبێ کێشەیەک بۆ چاککردنەوە. دەبێت بزانیت کام نیشانەکان پلان دەگۆڕێت: ئاگری نوێی توندی سەرەوەی سک، تا، رشانەوە، یان زەردبوونی چاو یان پێست.",
            "بۆیە «چاوەڕێ و چاودێری» پلانێکی چالاکە نەکی گاڵتەجاوی: رێنماییی هۆکارەکان لە تێدایە (خواردنی چەور کلاسیکییە)، بەدواداچوون، و زانیاریی تەواو دەربارەی کەی چارەسەری خێرا داوا بکەیت.",
          ],
        },
        {
          h2: "هەڵسەنگاندن چی دەگرێتەوە",
          paras: [
            "هەڵسەنگاندنی نەشتەرگەریی راست بۆ بەردی زەرداو سادەیە: ریزی ئاگرەکەت، پشکنین، سۆناری سەرەوەی سکی راست، و تاقیکردنەوەی خوێن لە تێکەڵەی کارەبەری جگەر. وێنەی زیاتری بۆری زەرداو — یان ERCP — تەنها کاتێک داوا دەکرێت کە گومان بە بەردی بۆر یان گیرانی هەبێت.",
            "راپۆرتی سۆنار، ئەنجامی تاقیکردنەوەکان، و لیستی دەرمانەکانت بهێنە (خوێنڕەکەنکە بەتایبەت). چاوپێکەوتنەکە دەبێت کۆتایی بە یەکێک لە سێ گوتنکەی روون بێت: پێویستت بە نەشتەرگەرییە، پێویست نیت، یان تاقیکردنەوەیەکی دیاریکراو بڕیار دەدات.",
          ],
        },
        {
          h2: "ئاماژەکانی مەترسی کە واتای چارەسەری خێران",
          paras: [
            "هەندێک کێشەی زەرداو داروخانەن. ئاگری توندی سەرەوەی سک کە زیاتر لە چوار تا شەش کاتژمێر دەخایەنێت، ئاگر لەگەڵ تا و رشانەوە، زەردبوونی چاو یان پێست، پیسایی رەنگ تۆخ لەگەڵ میزی تاریک، یان لەخۆچوون و گێژبوون واتای بەشی داروخانەی ئێستایە — نەک کاتی کلینیکی ئاسایی. ئەمانە دەکرێت ئاماژە بکەن بۆ گیرانی بۆری زەرداو، تادانی بۆر، یان هەوکردنی پانکریاسی بەردی — هەموویان کاتیان تێدەچێت.",
          ],
        },
      ],
      faqs: [
        { q: "ئایا هەموو بەردی زەرداو پێویستی بە نەشتەرگەرییە؟", a: "نەخێر. بەردەکانی دۆزرایەتەوە بە رەنگەوە بێ نیشانە بە زۆری تەنها چاودێری و رێنماییی پاراستن پێویستیان هەیە. نەشتەرگەری پێشنیار دەکرێت کاتێک بەردەکان ئاگری دووبارە، هەوکردن، هەوکردنی پانکریاس یان بەردی بۆر دروست بکەن — نیشانەکان و لووتکەکانن کە بڕیار دەدەن، نەک ژمارەی بەرد." },
        { q: "چەند قەبارەی بەرد پێویستی بە نەشتەرگەرییە؟", a: "قەبارە بە تەنها هەرگیز بڕیار نادات. بەردێکی گەورەی بێھاتە و بەردێکی ورد کە هەڕەشەی دووبارە دروست دەکات پێویستیان بە دوو پلانی بە تەواوی جیاوازە. ریزی نیشانەکان و لووتکەکانە کە گرنگە." },
        { q: "ئایا دەکرێت بەردەکان بەبێ نەشتەرگەری تێبکەون؟", a: "تەپاڵەکانی تێکردن تەنها بۆ کۆمەڵەیەکی ورد و دیاریکراو گونجاون، بە هێواشی کاردەکەن، و بەردەکان زۆرجار دەگەڕێنەوە. ERCP بەردەکان لە بۆری زەرداوەوە دەباتە دەرەوە بەڵام نەک لە ناو تورەگە. بۆ بەردە نیشانەدارەکان، لابردنی کلیلچی هێشتا چارەسەریی کۆتاییی پێوەندارییە." },
        { q: "ئایا نەشتەرگەری زەرداوی کلیلچی پارێزراوە؟", a: "دەرخستنی زەرداوی لاپرۆسکۆپ یەکێکە لە باوەکترین نەشتەرگەرییەکانی جیهاندا، لەگەڵ مێژووی پاراستنی بەهێز لە دەستە پسپۆرەکاندا. هەموو نەشتەرگەرییەک هەندێک مەترسی لە خۆدەگرێت — مەترسییە تایبەتەکانت پێش رازیبوون روون دەکرێنەوە." },
        { q: "چاکبوونەوە دوای نەشتەرگەری زەرداو چەند دەخایەنێت؟", a: "زۆربەی نەخۆشانی نە ئاڵۆز هەمان رۆژ رادەکەن، هەمان رۆژ یان رۆژی داهاتوو دەبەنە دەرەوە، و لە چەند رۆژ تا دوو هەفتەیەوە بۆ چالاکیی سووک دەگەڕێنەوە. دۆخە هەوکراوە و ئاڵۆزەکان درێژتر دەخایەنن." },
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "هێشتا دودڵیت؟ لە نەشتەرگەر بپرسە، نەک لە گەڕانەوەی ئینتەرنێت.",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. سۆنار و تاقیکردنەوەکانت بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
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
      metaTitle: "ئایا نەشتەرگەری فتق ئاگردارە؟ چاکبوونەوە بە راستی چۆنە",
      metaDescription:
        "ئاگری نەشتەرگەری فتق، بە راستەقینەیی روونکراوەتەوە: نەشتەرگەرییەکە چۆنە، چاکبوونەوەی رۆژانە دوای چاککردنەوەی بە شێوازی کرانەوە و کلیلچی، و چۆن مێش (شەبەکە)ی پێوەنداری کوالیتی هەژمارەکە دەگۆڕێت. لە نەشتەرگەری فتقی هەولێر.",
      title: "ئایا نەشتەرگەری فتق ئاگردارە؟",
      dek: "وەڵامی راستەقینە: هەندێک نارەسانی هەیە — بەڵام زۆر کەمتر لەوەی زۆربەی خەڵک چاوەڕێن، و زۆر کەمتر لە خۆی فتق کاتێک ئاڵۆز دەبێت. ئەوەی چاکبوونەوە بە راستی چۆنە.",
      sections: [
        {
          h2: "ترس زۆرجار لە نەشتەرگەرییەکە خراپترە",
          paras: [
            "زۆربەی نەخۆشان دێن چاوەڕێی ئاگری سەختن و دەچنە دەرەوە دەڵێن چی نیگەران بوون. چاککردنەوەی فتق یەکێکە لە باوەکترین نەشتەرگەرییەکانی جیهاندا، و تەکنیکە نوێیەکان — تایبەت چاککردنەوەی لاپرۆسکۆپ و مێش (شەبەکە)ی پێوەنداری کوالیتی — وێنەی ئاگر بە شێوەیەکی سەرنجڕاکێشەوە گۆڕیوونە لە بەراورد بە نەشتەرگەری رابردوو.",
            "ئەوە واتای ئاگری صفر ناکات. واتای ئاگرێکی چاوەڕوانکراو، بەڕێوەبردنی ئاسان، و کورتمەوەیە — شتێکی بە تەواوی جیاواز لەو هەڕەشە توندانەی هەندێک فتق بە خۆی دروست دەکات.",
          ],
        },
        {
          h2: "رۆژی نەشتەرگەرییەکە چۆنە",
          paras: [
            "چاککردنەوەی بە شێوازی کرانەوە زۆرجار بە بێهوشیی ناوخۆیی، ئەستوونی یان گشتی ئەنجام دەدرێت — دەکرێت هەمان رۆژ بڕۆیتە ماڵەوە. چاککردنەوەی کلیلچی کۆنە ورد و کامێرا بەکاردێت و زۆربەی نەخۆشان هەمان رۆژ یان رۆژی داهاتوو دەبەنە دەرەوە. لە هەردوو دۆخدا 'لە ئاگری سەختدا ناناوە': کەمکردنەوەی ئاگر لە ناو هۆڵی نەشتەرگەرییەوە دەست پێدەکات و لە ماڵەدا بە رێنمایییەکی سادە بەردەوام دەبێت.",
            "چاوەڕوانی کێشان و ئاگری دەوروبەری شوێنی چاککردنەوە بکە نەکی ئاگری توند، و هەندێک نارەسانی لە کوێکی شانە دوای نەشتەرگەری کلیلچی (لە گازی بەکارهاتووی ناو سکەوە) کە لە ماوەی رۆژێک یان دوو رۆژدا دەکەوێت.",
          ],
        },
        {
          h2: "چاکبوونەوە رۆژ بە رۆژ",
          paras: [
            "رۆژ 1–3: رووکردن لە ماڵەوە، ئاگری سووک تا ناوەند، دەرمانی ئاگر بەپێی ئەوەی نووسراوە. رۆژ 4–7: زۆربەی خەڵک دەرمانی بەهێز جێدەهێڵن، گواستنەوەی ئۆتۆمبێل دەکرێت بەپێی رێنمایی نەشتەرگەرەکەت، و کاری دانیشتوو زۆرجار گونجاوە. هەفتە 2–4: چالاکیی سووک دەگەڕێتەوە؛ رێنماییی هێنانی قورس تایبەت بە چاککردنەوەکەتە و دەبێت پەیروەی بکرێت.",
            "چاککردنەوەی بە شێوازی کرانەوە هەندێک لە برینەکەدا ئاگری زیاتر دەبێت لە کلیلچی، بەڵام هەردووک خێرا دەکەون. فتقی دووبارەبوونەوە و چاککردنەوە گەورەکان هەندێک درێژتر دەخایەنن — نەشتەرگەرەکەت چاوەڕوانییەکانت بۆ دۆخی وردی تۆ پێش نەشتەرگەرییەکە دادەنێت.",
          ],
        },
        {
          h2: "چۆن مێش (شەبەکە) هەژمارەکە دەگۆڕێت",
          paras: [
            "مێش (شەبەکە) دیواری سک بەهێز دەکاتەوە و لە چاککردنەوەی بە شێوازی کرانەوە و کلیلچی لە کاتی پێویستدا بەکاردێت. بەشەبەندی سەرەکیی: شانسی گەڕانەوەی فتق دەکەمێت، یانی نارەسانیی چاکبوونەوە ئەنجامی بەردەوام کڕینە. مێشی پێوەنداری کوالیتی دەیارانی مێژووی پاراستنی نێودەوڵەتی لە پشتی خۆیدا هەیە.",
            "نیگەرانییەکانی مێش پرسیارە گونجاوەکانی چاوپێکەوتنن: لە کوێ دادەنرێت، کام جۆر بەکاردێت، و ئەو بەڵگە درێژخایەنە چی نیشان دەدەن. نەشتەرگەرێک کە مادەی پێوەنداری کوالیتی لە هەردوو تەکنیکەدا بەکاردێت دەبێت بە ئاسانی وەڵامی هەر سێ بدات.",
          ],
        },
        {
          h2: "کاتێک ئاگری دوای نەشتەرگەری ئاگادارییە",
          paras: [
            "هەندێک نیشانە چاکبوونەوەی ئاسایی نین: ئاگری توند کە لەناکاو زیاد دەبێت، گەشەیەکی سەخت و زۆر ئاگردار لە شوێنی چاککردنەوە، تا، رشانەوە، یان برینێک کە سوور یان گەرم دەبێت یان دەردەکات. ئەمانە پێویستیان بە پەیوەندیکردن بە کلینیک یان نزیکترین بەشی داروخانە لە هەمان رۆژدا — پێداچوونەوەی زوو دوای نەشتەرگەری فتق هەمیشە هەلبژاردنی پارێزراوە.",
          ],
        },
      ],
      faqs: [
        { q: "چەند ئاگر لە بەراورد بە خۆی فتق؟", a: "زۆربەی نەخۆشان ئاگری چاکبوونەوە سووکتر دەدۆزنەوە لە هەڕەشەکانی فتقیان — و بە پێچەوانەی فتق، هەموو رۆژ باشتر دەبێت. تەکنیکە نوێیەکانی بە شێوازی کرانەوە و کلیلچی لەگەڵ مێشی پێوەنداری کوالیتی چاکبوونەوە زۆر ئارامتریان کردووە." },
        { q: "ئاگر دوای چاککردنەوەی فتق چەند دەخایەنێت؟", a: "سەرەتای نارەسانی بە زۆری رۆژەکانی یەکەم تا سێن، و دوای ئەوە بە ئاستەنگی کەم دەبێت. زۆربەی خەڵک لە ماوەی هەفتەیەکدا دەرمانی بەهێز جێدەهێڵن؛ نیوکردنەوەی تەواو چەند هەفتە دەخایەنێت بەپێی قەبارە و تەکنیکی چاککردنەوەکە." },
        { q: "ئایا چاککردنەوەی کلیلچی کەمتر ئاگردارە لە شێوازی کرانەوە؟", a: "بە زۆری بەڵێ لە شوێنەکانی برین — برینی وردتر ئاگری برینی کەمتر و گەڕانەوەی خێراتر واتا دەکات. باشترین تەکنیک بۆ تۆ پشت بە جۆری فتق و مێژووتەوەیە؛ پێشنیارەکە تایبەتە." },
        { q: "کەی دەتوانم دووبارە قورس گەورە بکەمەوە؟", a: "پشت بە چاککردنەوەکەتەوەیە — رێنماییی نووسراوی نەشتەرگەرەکەت پەیروەی بکە کە تایبەت بە دۆخی تۆیە. خێراکردنی هێنانی قورس باوەکترین هۆکاری نارەسانی درێژ و مەترسیی گەڕانەوەیە." },
        { q: "چی دەرمانی ئاگر وەردەگرم؟", a: "رێنمایییەکی سادە و رێکخراوی دەرمانی ئاسایی ئاگر زۆربەی نەخۆشان دەپۆشێت؛ دەرمانی بەهێز بە نایابی دوای چەند رۆژێک پێویست دەبێت. هەرگیز دەرمانی خوێنڕەکەنکەی نووسراوت بە خۆت مەوەستێنە — لیستی دەرمانەکانت بهێنە بۆ سەردانی پێش نەشتەرگەری." },
      ],
      guideLinks: ["hernia"],
      ctaTitle: "دەتەوێت وەڵامێکی راستەوخۆ بۆ فتقی خۆت؟",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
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
      metaTitle: "کلیلچی بەرامبەر نەشتەرگەری بە شێوازی کرانەوە: چۆن هەلبژاردن دەکرێت",
      metaDescription:
        "کلیلچی یان نەشتەرگەری بە شێوازی کرانەوە؟ تێبگە چۆن نەشتەرگەران نێوان لاپرۆسکۆپ و بە شێوازی کرانەوە هەڵدەبژێن، بۆ چی گۆڕین بڕیاری پاراستنە، و جیاوازی چاکبوونەوە — لە نەشتەرگەری FMAS/DMAS لە هەولێر.",
      title: "کلیلچی بەرامبەر نەشتەرگەری بە شێوازی کرانەوە: چۆن هەلبژاردن دەکرێت",
      dek: "برینی وردتر نیشانە نییە — نەشتەرگەرییەکی پارێزراو لەگەڵ باشترین ئەنجام بۆ دۆخی تایبەتت نیشانەیە. ئەوەی بڕیاری نێوان کلیلچی و بە شێوازی کرانەوە بە راستی چۆن کاردەکات.",
      sections: [
        {
          h2: "هەردووک نەشتەرگەرییەکی باشن — بۆ نەخۆشی راست",
          paras: [
            "نەشتەرگەری لاپرۆسکۆپ بە کۆنە وردەکان لەگەڵ کامێرا کار دەکات؛ نەشتەرگەری بە شێوازی کرانەوە بە شەقێکی گەورەتر. هیچ کامیان بە بەردەوامی باشتر نییە. کلیلچی زۆرجار ئاگری برینی کەمتر، ماندنی کورتتر و گەڕانەوەی خێراتر واتا دەکات؛ نەشتەرگەری بە شێوازی کرانەوە دەستپێگەیشتنی راستەوخۆ دەدات کە باشترە — و هەندێک جار پارێزراوتر — بۆ داروخانە، کڵکی گەورە، ئەناتۆمیی ئاڵۆز یان نەشتەرگەرییەکانی پێشوو لە هەمان شوێن.",
            "نەشتەرگەرێکی ئامادەکراو لە هەردوو رێگادا (ئامادەکاریی کەمترین چوونەژوورەوە بە پلەی FMAS/DMAS لەگەڵ ئەزموونی بە شێوازی کرانەوە) ئەو رێگایە پێشنیار دەکات کە گونجای دۆخی تۆیە، نەک ئەوەی گونجای رەفتارەکانی.",
          ],
        },
        {
          h2: "چی بەڕاستی بڕیار دەدات",
          paras: [
            "چوار شت دەکەن بڕیار: کێشەکە و توندی (تورەگەیەکی هەوکراوی چەسپراو بە شێوەیەکی جیاواز رەفتار دەکات لە سادەی نیشانەدار)، نەشتەرگەرییەکانی پێشووت (چەسپاو دەکەن خەریطەکە)، تەندروستیی گشتی و گونجاوییت بۆ بێهوشی، و ئامراز و تیمی بەردەست. حەزی نەخۆشش گرنگە — بەڵام یەکە ناودەکەوێت نەکی بڕیار.",
            "بە راستەوخۆ لە نەشتەرگەرەکەت بپرسە: بۆچی ئەم رێگایە بۆ من، چی وادەکات هەڵبژاردنی تر هەڵبژێریت، و چی دەبێت ئەگەر پلانەکە لە کاتی نەشتەرگەرییەکەدا گۆڕا.",
          ],
        },
        {
          h2: "گۆڕین بڕیاری پاراستنە نەکی سەرکەوتن",
          paras: [
            "هەندێک جار نەشتەرگەرییەکی کلیلچی لە ناوەڕاستدا دەکرێتە بە شێوازی کرانەوە — چونکە خوێنھەنان، ئەناتۆمیی نە روون، یان لووتکەیەک رێگای بە شێوازی کرانەوە بۆ تۆ پارێزراوتر دەکات. ئەمە بۆی دەپلەندرێت و بۆی ئامادەبە شێوازی کرانەوە؛ تیمەکانی هۆڵ وەرزشی دەکەن. ئاستەکانی گۆڕین نیشانەی نەشتەرگەرییەکی راستەقینەی پاراستنی یەکەمن، و هەر نەشتەرگەرێک کە بڵێت 'بە شێوازی کرانەوە هەرگیز' فرۆشتن دەکات نەکی راوێژکردن.",
            "گفتوگۆی رازیبوونی ئاگادارانە ئەم ئەگەرە بە روونی تێدەخات. دەبێت پێش نەشتەرگەرییەکە بزانیت کە کۆتاییی بڕیار کاتێک دەکرێت کە بە پاراستن لە خەویت، و پاراستن تەنها پێوەندارییە.",
          ],
        },
        {
          h2: "چاکبوونەوە: چی جیاوازە",
          paras: [
            "کلیلچی: برینی وردتر، ئاگری کەمتر لە سەرەتا، گەڕانەوەی خێراتر بۆ کاری دانیشتوو و گواستنەوە؛ هەندێک نارەسانیی کوێکی شانە لە گازەوە. بە شێوازی کرانەوە: ئاگری درێژتر لە برینەکەدا، گەڕانەوەی هەندێک درێژتر بۆ کاری قورس، بەڵام چاکبوونەوە بە تەواوی سادەیە. هەردووک هەمان چاودێری برین، هەمان رێنماییی چالاکی و هەمان ئاماژەکانی ئاگاداری پێویستیان هەیە.",
            "ئەو ئاماژانەی ئاگاداری — زیادبوونی ئاگر، تا، رشانەوەی دووبارە، سووریی برین یان دەرچوونی — واتای پەیوەندیی هەمان رۆژ بە کلینیک یان نزیکترین بەشی داروخانەیە، چە رێگاکە بەکارهێنرابێت.",
          ],
        },
      ],
      faqs: [
        { q: "ئایا کلیلچی هەمیشە باشترە لە شێوازی کرانەوە؟", a: "نەخێر. باشترە بۆ زۆر لە دۆخە گونجاوەکان، بەڵام نەشتەرگەری بە شێوازی کرانەوە هەلبژاردنی راست دەمێنێتەوە و هەندێک جار پارێزراوتر — بۆ داروخانە و ئەناتۆمیی ئاڵۆز و کڵکی گەورە و چەسپاوی زۆر. رێگا تایبەت بە دۆخی تۆیە." },
        { q: "'گۆڕین بۆ شێوازی کرانەوە' چی واتا دەکات؟", a: "گۆڕان لە کلیلچی بۆ شەقێکی گەورەتر لە کاتی نەشتەرگەرییەکەدا چونکە لە ئەو ساتەدا پارێزراوترە بۆ تۆ. توانایەکی پلانکراوی هەر تیمێکی باشی لاپرۆسکۆپە، نەکی لووتکەیەکی بەخۆی." },
        { q: "ئایا برینەکانی کلیلچی بەڕاستی دەشێون؟", a: "برینەکانی کۆن بە زۆری ٥–١٢ ملن و لە ماوەی هەفتە تا مانگاندا دەکەون؛ زۆربەیان بە ئاستی نەدیار دەبن. بەڵام برین بەشێکی وردە — پاراستن و تەواوی نەشتەرگەرییەکە یەکەمن." },
        { q: "ئایا دەرمانی ئاگری زیاترم پێویستە دوای نەشتەرگەری بە شێوازی کرانەوە؟", a: "بە زۆری هەندێک زیاتر، بۆ کاتێکی درێژتر، لە بەراورد بە کلیلچی — بەڵام هەردووک بە رێنماییی سادە بەڕێوە دەبرێن. پلانە تایبەتەکەت پێش نەشتەرگەرییەکە دادەنرێت." },
        { q: "چۆن نێوان نەشتەرگەران هەڵبژێرم؟", a: "نەشتەرگەرێک هەڵبژێرە کە لە هەردوو رێگادا ئامادەکراو و نووە، لە نەخۆشخانەیەک کە هەردووک پشتگیری دەکات — و روون دەکاتەوە بۆچی هەر هەلبژاردنێک گونجای دۆخی تۆیە یان نییە، بە تایبەتی ئەگەری گۆڕین." },
      ],
      guideLinks: ["laparoscopy", "gallbladder"],
      ctaTitle: "کام رێگا گونجای دۆخی تۆیە؟ لە نەشتەرگەرەکە بپرسە کە هەردووک دەکات.",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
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
      metaTitle: "تۆپکی رژێنی دەرەقی: کەی نیگەران بکەم (و کەی مەکە)",
      metaDescription:
        "زۆربەی تۆپەکانی رژێنی دەرەقی چاکن. تێبگە تۆپکی رژێنی دەرەقی چی واتا دەکات، چۆن سۆنار و بایۆپسی FNA (بیثیسدا) رێگا دیاری دەکەن، و کام تایبەتمەندییەکان پێویستیان بە پێداچوونەوەی خێرا هەیە — لە نەشتەرگەری رژێنی دەرەقی لە هەولێر.",
      title: "تۆپکی رژێنی دەرەقی: کەی نیگەران بکەم (و کەی مەکە)",
      dek: "تۆپکێکی رژێنی دەرەقی کە لەسەر سۆنار دۆزرایەتەوە باوە، و زۆربەیان چاکن. نیگەرانی پلان نییە — پلان رێگایەکی رێکخراوە. ئەوەی داری بڕیار چۆن کاردەکات.",
      sections: [
        {
          h2: "زۆربەی تۆپەکان شێرپەنجە نین",
          paras: [
            "تۆپکی رژێنی دەرەقی لە بەشێکی گەورەی پێپەنەن دەدۆزرێتەوە کە بۆ هۆکاری بەتەنها سکان دراوە، و زۆربەی گەورە چاکن — کیسە، تۆپکێکی سووک، یان بەشێکی رژێن کە تەنها کاری خۆی دەکات. بەڵام کەمێک گرنگن، و هەموو خاڵی رێگاکە جیاکردنەوەیانە بە دڵنیایی و کەمترین زیان.",
            "بۆیە تۆپک هەرگیز لە ریزێکی راپۆرتەوە دیاری ناکرێت. رێگاکە سێ شت تێکەڵ دەکات: چۆنیەتی لەسەر سۆنار، چۆنیەتی لە تاقیکردنەوەی خوێندا، و لە کاتی پێویستدا — ئەو خۆشەڤێنانەی داری FNA نیشان دەدات.",
          ],
        },
        {
          h2: "تایبەتمەندییەکانی سۆنار هەنگاوی یەکەم دیاری دەکەن",
          paras: [
            "نەک هەموو تۆپکێک پێویستی بە بایۆپسییە. تایبەتمەندییەکانی سۆنار — قەبارە، شێوە، ئاستی دەنگ، کالسیۆمکردن، لێوارەکان، رەگای خوێن — تۆپەکان دەخەنە ناو پۆلەکانی مەترسی، و تەنها ئەوەی مەترسییان بەرزترە دەچنە بۆ بایۆپسی FNA. تۆپکێکی ورد کە تەواو چاک دیاری دەکات بە زۆری تەنها چاودێری لەگەڵ وێنەی بەدواداچوون پێویستی هەیە.",
            "ئەگەر راپۆرتێک وشە وەک 'گومانبار'، 'کەم دەنگ'، 'کالسیۆمکردنی ورد' یان 'لێواری ناڕێک' بەکاربهێنێت، ئەوە واتای شێرپەنجە ناکات — واتای ئەوەی تۆپەکە تایبەتمەندییەکانی هەیە کە هەنگاوی داهاتوو دادەنێت، کە بە زۆری FNA ـە.",
          ],
        },
        {
          h2: "بایۆپسی FNA و سیستەمی بیثیسدا",
          paras: [
            "FNA (وەرگرتنی نموونەی داری ورد) خۆشەڤێنان لە تۆپکەکەوە دەگرێت بە دارێکی باریک — خێرا، لە کلینیک، ژێر بێهوشیی ناوخۆیی. ئەنجامەکە بە بەندی بیثیسدا راپۆرت دەکرێت، زمانێکی هاوبەش کە دۆزینەوەکە دەگۆڕێت بۆ خەمڵاندنی مەترسی و هەنگاوی پێشنیارکراوی داهاتوو: چاودێری، دووبارەکردنەوە، تاقیکردنەوەی تر، یان نەشتەرگەری.",
            "بیثیسدا بۆیە 'ئەنجامی بایۆپسی' دەبێت هەمیشە لەگەڵ پۆل و پێشنیاری دێت — نەک تەنها وشەیەک. ئەگەر راپۆرتێکت لە دەستدایە، بە روونی پۆلی بیثیسدا داوا بکە.",
          ],
        },
        {
          h2: "تایبەتمەندییەکانی پێویستی بە پێداچوونەوەی خێرا",
          paras: [
            "هەندێک تایبەتمەندی ئاستمان دەخاتە سەرەوە: تۆپکێک کە لە وێنەکانی بەردووامدا گەورە دەبێت، دەنگی گومراو، سەختی دەرگەنان یان هەناسەدان، گەورەبوونی رژێنەکانی لیمفاوی، مێژووی شێرپەنجەی رژێنی دەرەقی لە خێزان یان تیشکی پێشوو بۆ رژێنی دەرەقی، یان تۆپکێکی زۆر گەورە کە ئامرازەکان داگرێت. هیچ کامیان بە خۆی واتای شێرپەنجە ناکەن — هەموویان واتای ئەوەی هەڵسەنگاندنەکە ئێستا حەب بکە نەکی دواتر.",
          ],
        },
      ],
      faqs: [
        { q: "ئایا تۆپکی رژێنی دەرەقی واتای شێرپەنجە دەکات؟", a: "نەخێر — زۆربەی تۆپەکان چاکن. تایبەتمەندییەکانی سۆنار و لە کاتی پێویستدا بایۆپسی (بە سیستەمی بیثیسدا) مەترسی دەخەنە روو و رێگا دیاری دەکەن. هیچ شتێک لە راپۆرتێکی بەتەنها دیاری ناکرێت." },
        { q: "ئایا هەموو تۆپکێک پێویستی بە بایۆپسییە؟", a: "نەخێر. تەنها ئەو تۆپانەی تایبەتمەندییەکانیانی مەترسی سووکترن دەچنە بۆ بایۆپسی FNA؛ زۆر تۆپکی وردی چاکدیار تەنها چاودێری دەکرێن." },
        { q: "بەندی بیثیسدا چییە؟", a: "سیستەمێکی شەش پۆلی بۆ ئەنجامی بایۆپسی کە خەمڵاندنی مەترسی لەگەڵ هەنگاوی پێشنیارکراوی داهاتوو تێکەڵ دەکات — لە 'چاکە، چاودێری بکە' تا 'خراپە، نەشتەرگەری بکە'. زمانی هاوبەشی نێوان پسپۆری نەشتەرگەری و پزیشک و نەشتەرگەرە." },
        { q: "راپۆرتەکەم دەڵێت 'گومانبار' — ئایا دەبێم بە ترس؟", a: "نەخێر. 'گومانبار' واتای ئەوەی تۆپەکە تایبەتمەندییەکانی هەیە کە هەنگاوی داهاتووی رێگا دادەنێت (بە زۆری بایۆپسی FNA) — واتای دیاریکردنی شێرپەنجە ناکات. پلانە نەکی بڕیار." },
        { q: "چی دەبێت ئەگەر تۆپکەکە پێویستی بە نەشتەرگەری بوو؟", a: "نەشتەرگەری رژێنی دەرەقی بۆ تۆپەکان دەپلەندرێت نەکی خێرا دەکرێت: قەبارە (نیو یان تەواو) لەگەڵت دەکرێت، و پاراستنی رگەی دەنگ و کالسیۆم پێش نەشتەرگەرییەکە دەپلەندرێت. لێکۆڵینەوەی بڵاوکراوەی د. هەرمان دەربارەی کالسیۆم دوای نەشتەرگەری رژێنی دەرەقی یەکسان ئەم رێگای وردەبینە پیشان دەدات." },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "راپۆرتی تۆپکێک کە ناتێگەیت هۆکاری چاوپێکەوتنە.",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. سۆنار و هەر راپۆرتی بایۆپسی بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── POST 5 ───────────────────────────
  {
    slug: "gastric-sleeve-vs-gastric-bypass",
    publishedOn: "2026-12-19",
    service: "bariatric",
    en: {
      metaTitle: "Gastric Sleeve vs Gastric Bypass: How the Choice Is Made",
      metaDescription:
        "Sleeve or bypass? Understand how a bariatric surgeon matches the operation to the patient — weight, reflux, diabetes, medication — and why the choice is tailored, from Dr. Harman's practice in Erbil.",
      title: "Gastric sleeve or gastric bypass — how is the choice actually made?",
      dek: "There is no single 'best' weight-loss operation. There is the best operation for a particular patient — and the reasons are more medical than you might think.",
      sections: [
        {
          h2: "Two operations, two different tools",
          paras: [
            "In sleeve gastrectomy, most of the stomach is removed along its curve, leaving a narrow tube. In gastric bypass, a small stomach pouch is created and joined directly to the small intestine, so food bypasses the first part of the gut. Both are established, evidence-based operations — they simply work in partly different ways.",
            "The sleeve mainly restricts how much you can eat and changes hunger hormones. The bypass restricts intake and also changes how food, bile and digestive juices mix, which has particular metabolic effects. Neither is 'stronger' in the abstract; they are different tools for different problems.",
          ],
        },
        {
          h2: "What actually decides the recommendation",
          paras: [
            "The choice is tailored to the patient: the amount of weight to lose, whether reflux or a hiatal problem is present, type 2 diabetes and other metabolic conditions, previous abdominal surgery, medication burden, and your own preferences after a fair explanation of the trade-offs.",
            "A responsible bariatric consultation should end with a clear recommendation and the reasoning behind it — not a menu. If a surgeon offers only one operation to every patient, that is worth questioning; if they cannot explain why it fits you, that is worth questioning too.",
          ],
        },
        {
          h2: "What both operations share",
          paras: [
            "Whichever operation is chosen, it is a tool, not a guarantee. Long-term results depend on follow-up, nutrition, activity and the habits that drove the weight in the first place. Lifelong vitamin and mineral supplementation and scheduled blood tests are part of the deal — not optional extras.",
            "Modern bariatric surgery is keyhole (laparoscopic) in most cases, with short hospital stays and rapid early recovery. Serious complications are uncommon but real, and they are exactly what the consent conversation is for.",
          ],
        },
        {
          h2: "Questions worth asking at your consultation",
          paras: [
            "Which operation do you recommend for me, and why? How many of each do you perform? What does follow-up look like — who checks my bloods, and how often? What are the specific risks in my case, and what happens if something goes wrong?",
            "Bring your medication list, any previous scans or blood tests, and a written list of questions. A good consultation answers all three.",
          ],
        },
        {
          h2: "Warning signs after bariatric surgery",
          paras: [
            "Severe abdominal pain that is increasing, repeated vomiting that will not settle, fever, a painful swollen leg, chest pain or breathlessness, or fainting mean emergency care now — not a phone call tomorrow.",
            "These are uncommon, but they are time-critical. Know the warning signs before surgery, not after.",
          ],
        },
      ],
      faqs: [
        {
          q: "Which is better — sleeve or bypass?",
          a: "Neither is universally better. The right operation depends on your weight, reflux, diabetes, medications and preferences. A proper consultation matches the tool to the patient and explains why.",
        },
        {
          q: "Is bariatric surgery keyhole surgery?",
          a: "In most cases, yes — laparoscopic (keyhole) techniques are standard, with small incisions and short hospital stays. Rarely, safety requires an open approach; your surgeon should tell you if your case carries that risk.",
        },
        {
          q: "Do I have to take vitamins forever?",
          a: "Yes. After any bariatric operation, lifelong supplementation and scheduled blood tests are essential to prevent deficiencies. This is part of the treatment, not an optional extra.",
        },
        {
          q: "What about a gastric band?",
          a: "Bands are no longer a primary weight-loss operation in modern practice; when problems occur, band removal is the standard care. Your surgeon will explain which modern options fit your case.",
        },
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "Want a recommendation tailored to you?",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any blood tests.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "تكميم المعدة أم تحويلة المعدة: كيف يتم الاختيار؟",
      metaDescription:
        "تكميم أم تحويلة؟ تعرّف على كيفية مطابقة الجراح السمنة العملية مع المريض — الوزن، الارتجاع، السكري، الأدوية — ولماذا يكون الاختيار مخصصاً، من ممارسة د. هرمان في أربيل.",
      title: "تكميم المعدة أم تحويلة المعدة — كيف يتم الاختيار فعلاً؟",
      dek: "لا توجد عملية «أفضل» واحدة لإنقاص الوزن. توجد العملية الأفضل لمريض بعينه — والأسباب طبية أكثر مما تظن.",
      sections: [
        {
          h2: "عمليتان، أداتان مختلفتان",
          paras: [
            "في تكميم المعدة يُزال معظم المعدة على طول منحناها لتبقى أنبوبة ضيقة. وفي تحويلة المعدة يُصنع جيب صغير من المعدة يُوصل مباشرة بالأمعاء الدقيقة، فيمر الطعام متجاوزاً الجزء الأول من الأمعاء. كلتاهما عمليتان راسختان قائمتان على الأدلة — لكنهما تعملان بطرق مختلفة جزئياً.",
            "التكميم يحدّ أساساً من كمية الطعام ويغيّر هرمونات الجوع. أما التويلة فتُحدّ منتناول الطعام وتغيّر أيضاً طريقة اختلاط الطعام والعصارة الصفراوية والهضمية، ولها آثار أيضية محددة. ليست إحداهما «أقوى» بالمطلق؛ إنهما أداتان مختلفتان لمشكلات مختلفة.",
          ],
        },
        {
          h2: "ما الذي يقرر التوصية فعلاً",
          paras: [
            "الاختيار يُخصص لكل مريض: مقدار الوزن المطلوب خفضه، وجود ارتجاع أو مشكلة في الحجاب الحاجز، السكري من النوع الثاني وغيرها من الحالات الأيضية، الجراحات السابقة في البطن، حمل الأدوية، وتفضيلاتك بعد شرح عادل للإيجابيات والسلبيات.",
            "يجب أن تنتهي الاستشارة الجراحية المسؤولة بتوصية واضحة والمنطق وراءها — لا قائمة خيارات. إذا كان الجراح يعرض عملية واحدة لكل مريض، فذلك يستحق السؤال؛ وإن لم يستطع شرح لماذا تناسبك، فذلك أيضاً يستحق السؤال.",
          ],
        },
        {
          h2: "ما تشترك فيه العمليتان",
          paras: [
            "أيّاً كانت العملية المختارة، فهي أداة وليست ضماناً. تعتمد النتائج طويلة المدى على المتابعة والتغذية والنشاط والعادات التي أدت إلى الوزن أصلاً. تناول الفيتامينات والمعادن مدى الحياة وتحاليل الدم الدورية جزء من العلاج — ليست إضافات اختيارية.",
            "جراحة السمنة الحديثة بالمنظار في معظم الحالات، مع إقامة قصيرة في المستشفى وتعافٍ مبكر سريع. المضاعفات الخطيرة غير شائعة لكنها حقيقية، وهي موضوع حوار الموافقة بالضبط.",
          ],
        },
        {
          h2: "أسئلة تستحق السؤال في الاستشارة",
          paras: [
            "أي عملية تنصحني بها، ولماذا؟ كم عملية من كل نوع تُجري؟ كيف تبدو المتابعة — من يفحص تحاليلي، وكلما؟ ما المخاطر المحددة في حالتي، وماذا يحدث إذا سار أمرٌ على غير ما يُخطَّط؟",
            "أحضر قائمة أدويتك وأي أشعة أو تحاليل سابقة، وقائمة أسئلة مكتوبة. الاستشارة الجيدة تجيب عن الثلاثة.",
          ],
        },
        {
          h2: "علامات إنذار بعد جراحة السمنة",
          paras: [
            "ألم شديد في البطن يزداد، قيء متكرر لا يهدأ، حمى، ساق مؤلمة منتفخة، ألم في الصدر أو ضيق تنفس، أو إغماء تعني الرعاية الطارئة الآن — لا اتصالاً غداً.",
            "هذه نادرة، لكنها حرجة زمنياً. اعرف علامات الإنذار قبل الجراحة لا بعدها.",
          ],
        },
      ],
      faqs: [
        {
          q: "أيهما أفضل — التكميم أم التويلة؟",
          a: "لا يوجد أفضل على الإطلاق. العملية المناسبة تعتمد على وزنك والارتجاع والسكري والأدوية وتفضيلاتك. الاستشارة الجيدة تطابق الأداة مع المريض وتشرح السبب.",
        },
        {
          q: "هل جراحة السمنة بالمنظار؟",
          a: "في معظم الحالات نعم — التقنيات التنظيرية هي المعيار، مع شقوق صغيرة وإقامة قصيرة. ونادراً ما تتطلب السلامة مفتوحاً؛ وسيُعلمك جراحك إذا كانت حالتك تحمل هذا الخطر.",
        },
        {
          q: "هل عليّ تناول الفيتامينات مدى الحياة؟",
          a: "نعم. بعد أي عملية سمنة، المكملات مدى الحياة والتحاليل الدورية ضرورية لمنع النقص. هذا جزء من العلاج.",
        },
        {
          q: "ماذا عن رباط المعدة؟",
          a: "الرباط لم يعد عملية إنقاص وزن أساسية في الممارسة الحديثة؛ وعند حدوث مشكلات يكون إزالته هو العلاج المعتاد. سيشرح لك جراحك الخيارات الحديثة المناسبة لحالتك.",
        },
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "تريد توصية مخصصة لك؟",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وتحاليلك.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "sleeve یان gastric bypass: چۆن هەڵبژێردرێت؟",
      metaDescription:
        "sleeve یان gastric bypass؟ تێبگە چۆن نەشتەرگەری کەمکردنەوەی قورسی لە زیادەوە نەشتەرگەرییەکە بە پێی نەخۆش دەگونجێنێت — قورسی، reflux، شەکر، دەرمان — و بۆ هەڵبژاردن تایبەتە، لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "sleeve یان gastric bypass — چۆن هەڵبژاردنەکە ئەنجام دەدرێت؟",
      dek: "نەشتەرگەرییەکی «باو»ی گشتی بۆ کەمکردنەوەی قورسی نییە. ئەوەی باوە نەشتەرگەرییەکی تایبەتە بۆ کەسێکی تایبەت — و هۆکارەکان زیاتر پزیشکین تەواوکەوتنی زانستن.",
      sections: [
        {
          h2: "دوو نەشتەرگەری، دوو ئامرازی جیاواز",
          paras: [
            "لە sleeve، زۆربەی مێدا لەگەڵ کێڵگەکەی لادەبرێت و تەنها لوولێکی باریک دەمێنێتەوە. لە gastric bypass، جیبێکی بچووک لە مێدا دروست دەکرێت و راستەوخۆ بە زەوی باریکەوە دەبەسترێت، بۆیە خواردن لە یەکەم بەشی رێگای هەڵمەسین بەسەر دەپەڕێت. هەردووک نەشتەرگەرییە دامەزراو و پشت بە بەڵگەوەن — بەڵام بە شێوازەکانی جیاواز کاردەکەن.",
            "sleeve زۆرجار چەندی خواردن دەکەمێت و هۆرمۆنی برسی بەدەست دەگۆڕێت. gastric bypass بەجیا بردنی خواردن دەکات و چۆنیەتی تێکەڵبوونی خواردن و زەردی و شیرەی هەڵمەسینش دەگۆڕێت، کە کاریگەری تایبەتی میتابۆلیکی هەیە. هیچیان لە گشتی «بەهێزتر» نین؛ دوو ئامرازن بۆ کێشە جیاوازەکان.",
          ],
        },
        {
          h2: "چی بەڕاستی پێشنیارەکە دیاری دەکات",
          paras: [
            "هەڵبژاردنەکە بەپێی نەخۆش دەکرێت: ئەو قورسییەی دەبێت کەم بکرێتەوە، ئایا reflux یان کێشەیەکی هێڵی دڵ هەیە، شەکری جۆری ٢ و دۆخەکانی تری میتابۆلیک، نەشتەرگەری پێشووی ناو سک، باری دەرمان، و هەڵبژاردنی خۆت دوای شرحێکی ئادڵانەی قورس و سوودەکان.",
            "پێداچوونەوەیەکی سەرپەرشتیاری نەشتەرگەری دەبێت بە پێشنیارێکی روون و بەهۆکارەکەی تەواو بکەوێتەوە — نە لیستێکی هەڵبژاردن. ئەگەر نەشتەرگەرێک تەنها نەشتەرگەرییەک بۆ هەموو نەخۆشێک پێشنیار دەدات، پرسیارکردنی لێ پێویستە؛ ئەگەر نەیتوانیت هەڵسەنگاندنی بکات بۆ چی گونجاویتە، ئەوەش پێویستی بە پرسیارە.",
          ],
        },
        {
          h2: "ئەوەی هەردوو نەشتەرگەرییە هاوبەشن",
          paras: [
            "هەر نەشتەرگەرییەک بە هەڵبژێنرێت، ئامرازە و دڵنیایی ناکات. ئەنجامە درێژخایەنەکان بە پەیوەندی و شوێنکەوتن، خواردن، چالاکی و ئەو ئادەتانە پشت بەبن، کە سەرەتا قورسییەکە دروستیان کردووە. خواردنی ویتامین و مینەراڵ بۆ هەمیشە و تاقیکردنەوەی خوێنی رێکخراو بەشێکن لە چارەسەرەکە — نە زیادکراوی هەڵبژێنراو.",
            "نەشتەرگەری کەمکردنەوەی قورسی لە زیادەوەی مۆدێرن زۆرجار بە کلیلچی (لاپرۆسکۆپ) ئەنجام دەدرێت، بە ماوەی نەخۆشخانەی کورت و چاکبوونەوەی خێرای سەرەتا. هەڕەشە گرنگەکان نایابن بەڵام راستن — و چاوپێکەوتنی رەزامەندی بۆیانە.",
          ],
        },
        {
          h2: "پرسیارە گونجاوەکان بۆ پێداچوونەوەکەت",
          paras: [
            "کام نەشتەرگەری بۆ من پێشنیار دەکەیت، و بۆ؟ چەند جار هەر نەشتەرگەرییەک ئەنجام دەدەیت؟ شوێنکەوتنەکە چۆنە — کەس تاقیکردنەوەکانم دەکاتەوە، و چەند جار؟ ئەو هەڕەشە تایبەتانەی لە دۆخی مندا چین، و چی دەبێتەوە ئەگەر شتێک بە پێی پلان نەچێت؟",
            "لیستی دەرمانەکانت و هەر وێنە یان تاقیکردنەوەیەکی پێشوو بهێنە، و لیستێکی نووسراوی پرسیارەکان. پێداچوونەوەیەکی باش بە هەر سێ وەڵام دەدات.",
          ],
        },
        {
          h2: "نیشانە ئاگادارییەکان دوای نەشتەرگەری کەمکردنەوەی قورسی",
          paras: [
            "ژانی توندی ناو سک کە زیاد دەبێت، رشانەوەی دووبارە کە ناچێتەوە، تا، پێیەکی ئاگردار و گۆشکراو، ژانی سنگ یان هەناسەبەستبوون، یان لەخۆچوون واتای پێداچوونەوەی داروخانەی ناکاوە — نە پەیوەندییەکی سەردانی سبەی.",
            "ئەمانە نایابن، بەڵام کات گرنگە. نیشانە ئاگادارییەکان پێش نەشتەرگەرییەکە بزانە، نە دوایی.",
          ],
        },
      ],
      faqs: [
        {
          q: "کام باوە — sleeve یان gastric bypass؟",
          a: "هیچیان لە گشتی باوتر نین. نەشتەرگەرییە گونجاوەکە بە پێی قورسی و reflux و شەکر و دەرمان و هەڵبژاردنەکانت دیاری دەکرێت. پێداچوونەوەیەکی باش ئامرازەکە بە نەخۆشەکە دەگونجێنێت و هۆکاری دەگێڕێتەوە.",
        },
        {
          q: "ئایا نەشتەرگەری کەمکردنەوەی قورسی لە زیادەوە بە کلیلچییە؟",
          a: "لە زۆربەی دۆخەکاندا بەڵێ — تەکنیکە لاپرۆسکۆپییەکان پێوەنددارن، بە برینی بچووک و ماوەی نەخۆشخانەی کورت. بە نایابی پاراستن پێویستی بە شێوازی کرانەوە هەیە؛ نەشتەرگەرەکەت ئاگادارت دەکات ئەگەر دۆخی تۆ ئەم هەڕەشەی هەبێت.",
        },
        {
          q: "ئایا دەبێت تا هەمیشە ویتامین بخۆم؟",
          a: "بەڵێ. دوای هەر نەشتەرگەرییەکی کەمکردنەوەی قورسی، تەواوکراوەکان بۆ هەمیشە و تاقیکردنەوە رێکخراوەکان پێویستن بۆ ئەوەی نەگونجێت. ئەمە بەشێکە لە چارەسەرەکە.",
        },
        {
          q: "چی دەبێتەوە سەبارەت بە gastric band؟",
          a: "بەندەکانی مێدا دی نەشتەرگەرییەکی سەرەکیی کەمکردنەوەی قورسی لە رەفتاری مۆدێرندایە؛ کاتێک کێشە روو دەدەن، لابردنی بەندەکە چارەسەری ئاسایییە. نەشتەرگەرەکەت ئەو هەڵبژاردنە مۆدێرنانەی گونجاو بۆ دۆخی تۆ پێشێردەکات.",
        },
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "دەتەوێت پێشنیارێکی تایبەت بۆ خۆت؟",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر تاقیکردنەوەی خوێن بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── POST 6 ───────────────────────────
  {
    slug: "what-is-ercp",
    publishedOn: "2026-12-20",
    service: "hpb",
    en: {
      metaTitle: "ERCP: What It Is and When You Need It",
      metaDescription:
        "ERCP is a keyhole-camera procedure that treats bile-duct stones and blockages without open surgery. Understand when it is needed, what happens during it, and the warning signs that make it urgent — from Dr. Harman's practice in Erbil.",
      title: "ERCP — what it is, and when it is genuinely needed",
      dek: "ERCP is not a scan and not an operation in the usual sense. It is an endoscopic procedure that treats problems inside the bile duct — and knowing when it is needed matters.",
      sections: [
        {
          h2: "What ERCP actually is",
          paras: [
            "ERCP (endoscopic retrograde cholangiopancreatography) uses a flexible camera passed through the mouth to reach the point where the bile duct opens into the intestine. Dye is injected to outline the duct on X-ray, and — crucially — treatment can be done through the same scope: stones can be removed and a narrowed or blocked duct can be opened or stented.",
            "That combination of diagnosis and treatment in one session is what makes ERCP special. It is how bile-duct stones, jaundice from blockage, and certain duct injuries are managed without open surgery.",
          ],
        },
        {
          h2: "When ERCP is genuinely needed",
          paras: [
            "The usual reasons: gallstones that have moved into the bile duct (often with jaundice, pale stools, dark urine or pain), inflammation of the bile duct (cholangitis — a medical emergency), pancreatitis caused by a duct stone, or a narrowing that needs a stent to restore bile flow.",
            "ERCP is not needed for ordinary gallbladder stones that have never moved — those are treated by removing the gallbladder. Your team decides based on ultrasound, blood tests including liver function, and sometimes an MRCP scan first.",
          ],
        },
        {
          h2: "What happens during and after",
          paras: [
            "ERCP is done under sedation, usually as a day case. A small cut is made in the muscle of the duct opening to extract stones; a temporary stent may be placed if there is swelling, infection or a stricture. You rest, are observed, and go home with clear instructions.",
            "A stent is a fine tube that keeps the duct open while the underlying problem settles. Some stents are temporary and are removed or exchanged later — your team will tell you which kind you have and when it needs attention.",
          ],
        },
        {
          h2: "Risks worth understanding",
          paras: [
            "ERCP is generally safe in experienced hands, but it is an invasive procedure: pancreatitis of the duct opening, bleeding after a cut, infection, or perforation are uncommon but recognised risks. These are exactly why ERCP is done for a clear reason — not 'just to look'.",
            "Ask how many ERCPs your centre performs and who does them. Volume and experience matter for this procedure.",
          ],
        },
        {
          h2: "Warning signs that mean urgent care",
          paras: [
            "Severe upper-abdominal pain with fever and vomiting, yellow eyes or skin, shaking chills with fever, fainting, or confusion mean emergency care now. These can signal an infected blocked duct — a time-critical emergency.",
            "After an ERCP, the same warning signs — plus severe pain that settles then suddenly worsens — need urgent review. Do not wait for a routine appointment.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is ERCP a surgery?",
          a: "It is an endoscopic procedure: no skin incision, done through the mouth under sedation. It treats problems inside the bile duct — removing stones or placing stents — without open surgery.",
        },
        {
          q: "Does having gallstones mean I need ERCP?",
          a: "No. Gallbladder stones alone are treated by removing the gallbladder. ERCP is for stones or blockages inside the bile duct, or for drainage when the duct is infected or obstructed.",
        },
        {
          q: "What is a stent?",
          a: "A fine tube placed inside the bile duct to keep it open while swelling, infection or narrowing settles. Some are temporary and need removal or exchange later — your team will tell you which you have.",
        },
        {
          q: "How long is recovery after ERCP?",
          a: "Most patients rest for the remainder of the day and resume normal activity within a day or two. Your team gives written instructions — including which symptoms mean urgent review.",
        },
      ],
      guideLinks: ["gallbladder", "gi"],
      ctaTitle: "Been told you may need an ERCP?",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your ultrasound and blood tests.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "تنظير القناة الصفراوية (ERCP): ما هو ومتى تحتاجه؟",
      metaDescription:
        "التنظير الكبدي البنكرياسي الصفراوي (ERCP) إجراء بالمنظار يعالج حصيات وانسدادات القناة الصفراوية دون جراحة مفتوحة. تعرّف على متى يلزم، وماذا يحدث أثناءه، وعلامات الإنذار التي تجعله عاجلاً — من ممارسة د. هرمان في أربيل.",
      title: "تنظير القناة الصفراوية (ERCP) — ما هو، ومتى يلزم فعلاً؟",
      dek: "الـ ERCP ليس أشعة وليس عملية بالمعنى المتعارف. إنه إجراء تنظيري يعالج مشكلات داخل القناة الصفراوية — ومعرفة متى يلزم مهمة.",
      sections: [
        {
          h2: "ما هو الـ ERCP فعلاً",
          paras: [
            "يستخدم الـ ERCP منظاراً مرناً يُمرَّر عبر الفم للوصول إلى موضع فتحة القناة الصفراوية في الأمعاء. يُحقن الصبغة لإبراز القناة على الأشعة، والأهم — يمكن العلاج عبر المنظار نفسه: إخراج الحصيات، وفتح القناة الضيقة أو المسدودة أو تركدعامة فيها.",
            "هذا المزيج من التشخيص والعلاج في جلسة واحدة هو ما يجعل الـ ERCP مميزاً. به تُدار حصيات القناة الصفراوية، واليرقان الناتج عن الانسداد، وإصابات القناة المحددة — دون جراحة مفتوحة.",
          ],
        },
        {
          h2: "متى يُلزم الـ ERCP فعلاً",
          paras: [
            "الأسباب المعتادة: حصيات صفراوية انتقلت إلى القناة الصفراوية (غالباً مع يرقان، براز فاتح، بول داكن أو ألم)، التهاب القناة الصفراوية (التهاب الأقنية الصفراوية — طوارئ طبية)، التهاب البنكرياس بسبب حصاة في القناة، أو تضيّق يحتاج دعامة لاستعادة مرور العصارة.",
            "لا يُلزم الـ ERCP لحصيات المرارة العادية التي لم تنتقل أبداً — تلك تُعالج بإزالة المرارة. يقرر فريقك بناءً على الموجات فوق الصوتية وتحاليل الدم بما فيها وظائف الكبد، وأحياناً أشعة MRCP أولاً.",
          ],
        },
        {
          h2: "ماذا يحدث أثناء الإجراء وبعده",
          paras: [
            "يُجرى الـ ERCP تحت التخدير، عادةً في اليوم ذاته. يُجرى قطع صغير في عضلة فتحة القناة لاستخراج الحصيات؛ وقد تُوضع دعامة مؤقتة إذا كان هناك تورم أو التهاب أو تضيّق. ترتاح وتُراقَب وتذهب إلى المنزل بتعليمات واضحة.",
            "الدعامة أنبوب دقيق يُبقي القناة مفتوحة بينما تهدأ المشكلة الأساسية. بعض الدعامات مؤقتة وتُزال أو تُستبدل لاحقاً — سيُعلمك فريقك أي نوع لديك ومتى تحتاج متابعة.",
          ],
        },
        {
          h2: "مخاطر تستحق الفهم",
          paras: [
            "الـ ERCP آمن عموماً بأيدٍ خبيرة، لكنه إجراء توغلي: التهاب البنكرياس، نزف بعد القطع، عدوى، أو انثقاب — مخاطر معروفة غير شائعة. لهذا بالضبط يُجرى الـ ERCP لسبب واضح — لا «للنظر فقط».",
            "اسأل كم عدد إجراءات الـ ERCP التي يجريها مركزك ومن يجريها. الخبرة والعدد مهمان في هذا الإجراء.",
          ],
        },
        {
          h2: "علامات إنذار تعني رعاية طارئة",
          paras: [
            "ألم شديد أعلى البطن مع حمى وقيء، عيون أو جلد أصفر، قشعريرة مع حمى، إغماء، أو تخليط ذهني تعني الرعاية الطارئة الآن. قد تشير إلى قناة مسدودة مصابة — طوارئ حرجة زمنياً.",
            "بعد الـ ERCP، العلامات نفسها — إضافة إلى ألم شديد يهدأ ثم يشتد فجأة — تحتاج تقييماً عاجلاً. لا تنتظر موعداً اعتيادياً.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل الـ ERCP جراحة؟",
          a: "إنه إجراء تنظيري: دون شق في الجلد، يُجرى عبر الفم تحت التخدير. يعالج مشكلات داخل القناة الصفراوية — إخراج حصيات أو وضع دعامات — دون جراحة مفتوحة.",
        },
        {
          q: "هل وجود حصيات يعني أنني أحتاج ERCP؟",
          a: "لا. حصيات المرارة وحدها تُعالج بإزالة المرارة. الـ ERCP للحصيات أو الانسدادات داخل القناة الصفراوية، أو للتصريف عندما تكون القناة مصابة أو مسدودة.",
        },
        {
          q: "ما هي الدعامة؟",
          a: "أنبوب دقيق يُوضع داخل القناة الصفراوية ليبقيها مفتوحة بينما يهدأ التورم أو التهاب أو التضيّق. بعضها مؤقت ويحتاج إزالة أو استبدالاً لاحقاً — سيُعلمك فريقك أيها لديك.",
        },
        {
          q: "كم يستغرق التعافي بعد الـ ERCP؟",
          a: "معظم المرضى يرتاحون لبقية اليوم ويعودون لنشاطهم الطبيعي خلال يوم أو يومين. يمنحك فريقك تعليمات مكتوبة — بما فيها العلامات التي تعني مراجعة عاجلة.",
        },
      ],
      guideLinks: ["gallbladder", "gi"],
      ctaTitle: "قيل لك إنك قد تحتاج ERCP؟",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر تقرير الموجات فوق الصوتية وتحاليل الدم.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "ERCP: چییە و کەی پێویستت پێیەتی؟",
      metaDescription:
        "ERCP رەفتاریەکی کامێرای کلیلچییە کە بەرد و ئاستنگیی بۆری زەرداو بێ نەشتەرگەری بە شێوازی کرانەوە چارەسەر دەکات. تێبگە کەی پێویستە، لە کاتی رەفتاردا چی روو دەدات، و ئەو نیشانە ئاگادارییانەی بی دەکەن بە پێویستی ناکاو — لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "ERCP — چییە، و کەی بەڕاستی پێویستە؟",
      dek: "ERCP سکان نییە و نەشتەرگەری بە ئاسایی واتای نییە. رەفتاریەکی تاقیکردنەوەی ناو رێگایییە کە کێشەکانی ناو بۆری زەرداو چارەسەر دەکات — و زانیاری کەی پێویستە گرنگە.",
      sections: [
        {
          h2: "ERCP بەڕاستی چییە",
          paras: [
            "ERCP (تاقیکردنەوەی ناو رێگاییی) کامێرایەکی نەرم بە دەمدا بەسەر دەپەڕێت بۆ گەیشتنە ئەو شوێنەی بۆری زەرداو لە زەوییەوە دەکرێتەوە. رەنگێک دەخەنە ناو بۆرەکەوە بۆ وێنەکردنەوەی لەسەر تەکنەرۆن، و — گرنگتر — چارەسەر لە هەمان کاتدا دەکرێت: بەردەکان دەخرێنە دەرەوە و بۆرێ ئاستنگیکراو دەکرێتەوە یان قاڵب (stent) تێدا دادەنرێت.",
            "ئەو تێکەڵەی دیاریکردن و چارەسەر لە یەک دانیشتندا ئەوەی ERCP تایبەتی دەکات. بەوە بەردی زەرداوی ناو بۆری، زەردبوونی چاو یان پێست بە هۆی ئاستنگی، و برینە تایبەتانەی بۆری بە نەشتەرگەری بە شێوازی کرانەوە رێبەری دەکرێن.",
          ],
        },
        {
          h2: "کەی ERCP بەڕاستی پێویستە",
          paras: [
            "هۆکارە ئاساییەکان: بەردی زەرداو کە گۆڕیووەتە ناو بۆری زەرداوەوە (زۆرجار لەگەڵ زەردبوونی چاو یان پێست، پیسایی رەنگ کال، میزی رەنگ تۆخ یان ژانی)، التهابی بۆری زەرداو (cholangitis — داروخانەی ناکاوە)، التهابی مێدەپێ (پانکریاتیت) بە هۆی بەردێک لە بۆرەکە، یان ئاستنگییەک کە پێویستی بە قاڵب (stent) هەیە بۆ رادەگەیاندنەوەی زەرد.",
            "ERCP بۆ بەردە ئاساییەکانی تورەگە کە هەرگیز نەگۆڕیوون — ناکرێت. ئەوەکان بە لابردنی تورەگە چارەسەر دەکرێن. تیمەکەت بەپێی سۆنار و تاقیکردنەوەی خوێن و بەپێی پزیشکی کلیڤ، و هەندێک جار MRCP پێشتر بڕیار دەدات.",
          ],
        },
        {
          h2: "لە کاتی رەفتار و دوایی چی روو دەدات",
          paras: [
            "ERCP لە ژێر ئارامکردنەوەدا ئەنجام دەدرێت، زۆرجار وەک رۆژێکی نەخۆشخانە. برینێکی بچووک لە عضلەی کردنەوەی بۆرەکە دەکرێت بۆ دەرهێنانی بەردەکان؛ قاڵبێکی (stent) کاتی دەکرێت لەوانەی گۆشکردنەوە، کوژانەوە یان ئاستنگی هەبێت. دەئارەیت، چاودێریت دەکەن، و بە رێنماییی روون دەچیتە ماڵەوە.",
            "قاڵب (stent) لوولێکی وردە کە بۆرەکە کراوە دەهێڵێتەوە تا کێشەی سەرەکییەکە ئارام ببێتەوە. هەندێک قاڵب کاتین و دوای کات دەخرێنە دەرەوە یان دەگۆڕدرێن — تیمەکەت پێت دەڵێت کام جۆر لەگەڵتە و کەی پێویستی بە چاودێری هەیە.",
          ],
        },
        {
          h2: "هەڕەشەکانی شایانی تێگەیشتن",
          paras: [
            "ERCP لە گشتی پاراستووە لە دەستی شارەزاکاندا، بەڵام رەفتاریەکی ناوخۆیییە: التهابی مێدەپێ، خوێنڕەکەن لە دوای برین، کوژانەوە، یان تێکەڵبوون — هەڕەشە نایابەکانی ناسراون. بۆیە تەنها بۆ هۆکارێکی روون ئەنجام دەدرێت — نە «تەنها بۆ بینین».",
            "بپرسە چەند ERCP ناوەندەکەتان ئەنجام دەدات و کە ئەنجامی دەدات. ئەزموون و ژمارە گرنگن بۆ ئەم رەفتارە.",
          ],
        },
        {
          h2: "نیشانە ئاگادارییەکانی پێداچوونەوەی ناکاو",
          paras: [
            "ژانی توندی سەرەوەی ناو سک لەگەڵ تا و رشانەوە، زەردبوونی چاو یان پێست، لەرزین لەگەڵ تا، لەخۆچوون، یان گێژبوون واتای پێداچوونەوەی ناکاوە. ئەمانە دەتوانن نیشانەی بۆری ئاستنگیکراوی کوژراو بن — داروخانەیەکی کات-گرنگ.",
            "دوای ERCP، هەمان نیشانەکان — لەگەڵ ژانی توندێک کە ئارام دەبێتەوە و لەناکاو گەرمتر دەبێت — پێوستیان بە هەڵسەنگاندنی خێرا هەیە. چاوەڕێی چاوپێکەوتنی ئاسایی مەکە.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا ERCP نەشتەرگەرییە؟",
          a: "رەفتاریەکی تاقیکردنەوەی ناو رێگایییە: بێ برینی پێست، لە دەمدا ئەنجام دەدرێت لە ژێر ئارامکردنەوەدا. کێشەکانی ناو بۆری زەرداو چارەسەر دەکات — دەرهێنانی بەرد یان دانینی قاڵب (stent) — بێ نەشتەرگەری بە شێوازی کرانەوە.",
        },
        {
          q: "ئایا هەبوونی بەردی زەرداو واتای ئەوەیە کە ERCP پێویستم پێیەتی؟",
          a: "نەخێر. بەردی تورەگەی تەنها بە لابردنی تورەگە چارەسەر دەکرێت. ERCP بۆ بەرد یان ئاستنگی لە ناو بۆری زەرداودایە، یان بۆ دەردەکردن کاتێک بۆرەکە کوژراوە یان ئاستنگیی هەیە.",
        },
        {
          q: "قاڵب (stent) چییە؟",
          a: "لوولێکی وردە کە لە ناو بۆری زەرداودا دادەنرێت بۆ ئەوەی کراوە بمێنێتەوە تا گۆشکردنەوە، کوژانەوە یان ئاستنگی ئارام ببێتەوە. هەندێک کاتین و دوای کات دەخرێنە دەرەوە یان دەگۆڕدرێن — تیمەکەت پێت دەڵێت کامی لەگەڵتە.",
        },
        {
          q: "چاکبوونەوە دوای ERCP چەند دەخایەنێت؟",
          a: "زۆربەی نەخۆشان بۆ ماوەی رۆژەکە دەئارەن و لە ماوەی رۆژێک یان دوو رۆژدا چالاکی ئاسایی دەگەڕێنەوە. تیمەکەت رێنماییی نووسراو پێت دەدات — لەوانەوە ئەو نیشانانەی پێداچوونەوەی خێرا دەوێن.",
        },
      ],
      guideLinks: ["gallbladder", "gi"],
      ctaTitle: "پێت گووترووە کە لەوانەیە ERCP پێویست بێت؟",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. راپۆرتی سۆنار و تاقیکردنەوەکانی خوێن بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── POST 7 ───────────────────────────
  {
    slug: "breast-lump-what-happens-next",
    publishedOn: "2026-12-21",
    service: "breast",
    en: {
      metaTitle: "Breast Lump: What Happens Next? The Assessment Path",
      metaDescription:
        "Found a breast lump or change? Understand the triple-assessment pathway — clinical exam, imaging, biopsy — why most lumps are not cancer, and why prompt review is still essential. From Dr. Harman's practice in Erbil.",
      title: "A breast lump or change — what actually happens next?",
      dek: "Finding a change in your breast is frightening. Knowing the assessment pathway — and that most lumps are not cancer — replaces fear with a plan.",
      sections: [
        {
          h2: "Most breast changes are not cancer",
          paras: [
            "The great majority of breast lumps and changes turn out to be benign — cysts, fibroadenomas, hormonal changes, or harmless thickening. But a minority are serious, and the only way to tell the difference is proper assessment. That is why the correct response to a new lump is not panic and not ignoring it — it is prompt, structured review.",
            "Warning signs that should be checked quickly: a new lump or thickening, nipple discharge (especially bloody), a skin dimple or retraction, an orange-peel texture, a nipple pulled inward, or a persistent red, hot area. Any of these deserves assessment — most turn out benign, and the ones that do not benefit most from early attention.",
          ],
        },
        {
          h2: "Triple assessment: three tools, one decision",
          paras: [
            "Breast assessment rests on three pillars: a clinical examination by a specialist, imaging (ultrasound and/or mammography depending on age), and a biopsy if anything needs sampling. The three are cross-checked — the decision follows the whole picture, not any single test.",
            "This structure is why breast clinics can be both careful and fast: most patients leave with a clear benign answer at the first visit, and anything uncertain moves quickly to the next step instead of 'watchful waiting'.",
          ],
        },
        {
          h2: "What a biopsy does and does not mean",
          paras: [
            "A biopsy takes a tiny tissue sample from the area of concern, under local anaesthetic, usually guided by ultrasound. It is a test — not a treatment, and not a verdict. Being sent for a biopsy means the team wants certainty; it does not mean cancer.",
            "Results are usually reported as clearly benign, clearly suspicious, or uncertain-but-likely-benign — and each has a defined next step. Ask for your result in plain language and for the plan that follows it.",
          ],
        },
        {
          h2: "Why speed matters without panic",
          paras: [
            "Breast cancer found early has excellent treatment prospects — which is exactly why the guidance everywhere is 'prompt assessment', not 'wait and see'. The assessment itself is usually completed within one or two visits.",
            "Meanwhile, do not press, squeeze or 'test' the lump repeatedly, and do not start unproven remedies. Write down when you noticed it, whether it changes with your cycle, and any family history of breast or ovarian cancer — that information genuinely helps the assessment.",
          ],
        },
        {
          h2: "What to bring to your appointment",
          paras: [
            "Any previous breast imaging or reports, your note of when the change appeared, medication list (including hormones), and your family history. If you have already had a biopsy elsewhere, bring the report — it changes what the team needs to do next.",
            "The consultation should end with one of three statements: benign and reassurance with safety-net advice, one specific test will decide, or a clear treatment pathway. Anything vague deserves a second question.",
          ],
        },
      ],
      faqs: [
        {
          q: "Does a breast lump mean cancer?",
          a: "No. Most breast lumps and changes are benign. But only proper assessment — exam, imaging and, when needed, biopsy — can tell which is which. Prompt review replaces worry with an answer.",
        },
        {
          q: "Do I need a biopsy for every lump?",
          a: "No. Many lumps are confidently diagnosed as benign on exam and imaging alone. A biopsy is taken when something is uncertain or suspicious — it is a test for clarity, not a cancer verdict.",
        },
        {
          q: "How quickly should a breast lump be checked?",
          a: "Promptly — weeks, not months. Early assessment is standard guidance everywhere, and most pathways are completed within one or two visits with a clear answer.",
        },
        {
          q: "What if there is no lump, just discharge or skin change?",
          a: "New nipple discharge (especially bloody), skin dimpling, or an orange-peel texture deserve the same prompt assessment as a lump. Most turn out benign — assessment is how you know.",
        },
      ],
      guideLinks: ["breast"],
      ctaTitle: "Found a change and want a clear answer?",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring any previous imaging or reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "كتلة في الثدي: ماذا يحدث بعد ذلك؟ مسار التقييم",
      metaDescription:
        "وجدت كتلة أو تغيّراً في الثدي؟ تعرّف على مسار التقييم المزدوج — الفحص السريري، التصوير، الخزعة — لماذا معظم الكتل ليست سرطاناً، ولماذا يبقى التقييم العاجل ضرورياً. من ممارسة د. هرمان في أربيل.",
      title: "كتلة أو تغيّر في الثدي — ماذا يحدث فعلاً بعد ذلك؟",
      dek: "اكتشاف تغيّر في الثدي مخيف. معرفة مسار التقييم — وأن معظم الكتل ليست سرطاناً — تُحلّ محل الخوف خطة.",
      sections: [
        {
          h2: "معظم تغيّرات الثدي ليست سرطاناً",
          paras: [
            "أغلبية كتل وتغيّرات الثدي تظهر حميدة — كيسات، أورام ليفية، تغيّرات هرمونية، أو سماكة غير ضارة. لكن أقلية خطيرة، والطريقة الوحيدة للتمييز هي التقييم الصحيح. لهذا فإن الرد الصحيح على كتلة جديدة ليس ذعراً ولا تجاهلاً — بل مراجعة سريعة منظمة.",
            "علامات تستحق الفحص السريعاً: كتلة أو سماكة جديدة، إفراز من الحلمة (خصوصاً دموي)، انكماش أو تجعد في الجلد، قشرة برتقالية، حلمة مسحوبة للداخل، أو منطقة حمراء ساخنة مستمرة. أيٌّ منها يستحق التقييم — معظمها يظهر حميداً، والجدي يستفيد أكثر من الاهتمام المبكر.",
          ],
        },
        {
          h2: "التقييم المزدوج: أدوات ثلاثة، قرار واحد",
          paras: [
            "يقوم تقييم الثدي على ثلاثة أعمدة: فحص سريري من أخصائي، تصوير (موجات فوق صوتية و/أو تصوير الثدي حسب العمر)، وخزعة إذا كان هناك ما يحتاج أخذ عينة. الثلاثة تُقارن ببعضها — القرار يتبع الصورة الكاملة، لا فحصاً واحداً.",
            "هذا البنية تجعل عيادات الثدي دقيقة وسريعة في آن: معظم المرضى يغادرون بإجابة حميدة واضحة في الزيارة الأولى، وأي شيء غير مؤكد ينتقل بسرعة إلى الخطوة التالية بدل «المراقبة».",
          ],
        },
        {
          h2: "ماذا تعني الخزعة وماذا لا تعني",
          paras: [
            "الخزعة تأخذ عينة أنسجة صغيرة من المنطقة الموضع القلق، تحت تخدير موضعي، عادةً بإرشاد الموجات فوق الصوتية. إنها فحص — لا علاج، ولا حكم. الإحالة للخزعة تعني أن الفريق يريد يقيناً؛ لا تعني سرطاناً.",
            "تُبلَّغ النتائج عادةً كحميدة بوضوح، أو مشبوهة بوضوح، أو غير مؤكدة لكنها غالباً حميدة — ولكل منها خطوة تالية محددة. اطلب نتيجتك بلغة بسيطة والخطة التي تليها.",
          ],
        },
        {
          h2: "لماذا السرعة مهمة دون ذعر",
          paras: [
            "سرطان الثدي المكتشف مبكراً له آفاق علاج ممتازة — وهذا بالضبط لماذا التوجيه في كل مكان «تقييم عاجل»، لا «الانتظار والمشاهدة». يكتمل التقييم نفسه عادةً في زيارة أو زياراتين.",
            "في الأثناء، لا تضغط أو تعصر الكتلة أو «تجربها» مراراً، ولا تبدأ علاجات غير مجرَّبة. دوّن متى لاحظتها، وهل تتغير مع الدورة، وأي تاريخ عائلي لسرطان الثدي أو المبيض — هذه المعلومات تساعد التقييم فعلاً.",
          ],
        },
        {
          h2: "ماذا تحضر إلى موعدك",
          paras: [
            "أي تصوير ثدي أو تقارير سابقة، ملاحظتك متى ظهر التغيير، قائمة الأدوية (بما فيها الهرمونات)، والتاريخ العائلي. إذا أُخذت خزعة في مكان آخر، أحضر التقرير — يغيّر ما يحتاج الفريق لفعله بعد ذلك.",
            "يجب أن تنتهي الاستشارة بإحدى ثلاث: حميد وطمأنة مع نصائح أمان، فحص واحد محدد يقرر، أو مسار علاج واضح. أي شيء غامض يستحق سؤالاً ثانياً.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل كتلة في الثدي تعني سرطاناً؟",
          a: "لا. معظم كتل وتغيّرات الثدي حميدة. لكن التقييم الصحيح وحده — الفحص والتصوير وعند الحاجة الخزعة — يميز بينهما. المراجعة العاجلة تُحل محل القلق إجابة.",
        },
        {
          q: "هل أحتاج خزعة لكل كتلة؟",
          a: "لا. كثير من الكتل تُشخَّص بثقة كحميدة بالفحص والتصوير وحدهما. تؤخذ الخزعة عندما يكون هناك شيء غير مؤكد أو مشبوه — إنها فحص للوضوح، لا حكماً بالسرطان.",
        },
        {
          q: "كم يجب أن يُفحص ثديي بسرعة؟",
          a: "بسرعة — أسابيع لا شهور. التقييم المبكر توجيه معياري في كل مكان، ومعظم المسارات تكتمل في زيارة أو زياراتين بإجابة واضحة.",
        },
        {
          q: "ماذا لو لم توجد كتلة، فقط إفراز أو تغيّر جلدي؟",
          a: "إفراز الحلمة الجديد (خصوصاً الدموي)، أو تجعد الجلد، أو قشرة برتقالية تستحق التقييم العاجل نفسه مثل الكتلة. معظمها يظهر حميداً — التقييم هو كيف تعرف.",
        },
      ],
      guideLinks: ["breast"],
      ctaTitle: "وجدت تغيّراً وتريد إجابة واضحة؟",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر أي تصوير أو تقارير سابقة.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "گرێی مەمک یان گۆڕانکاری: چی دەبێتەوە؟",
      metaDescription:
        "گرێی مەمک یان گۆڕانکارییەکت دۆزیوەتەوە؟ رێگای هەڵسەنگاندنی سێ لایەنە تێبگە — پشکنینی کلینیکی، وێنەبرداری، بایۆپسی — بۆ زۆربەی گرێەکانی مەمک شێرپەنجە نین، و پێداچوونەوەی خێرا بۆچی پێویستە. لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "گرێی مەمک یان گۆڕانکاری — بەڕاستی چی دەبێتەوە؟",
      dek: "دۆزینەوەی گرێیەک یان گۆڕانکارییەک لە مەمکدا ترسناکە. زانیاری رێگای هەڵسەنگاندنەکە — و ئەوەی زۆربەی گرێەکانی مەمک شێرپەنجە نین — ترس بە پلان دەگۆڕێت.",
      sections: [
        {
          h2: "زۆربەی گرێ و گۆڕانکارییەکانی مەمک شێرپەنجە نین",
          paras: [
            "زۆربەی گرێ و گۆڕانکارییەکانی مەمک بە حەز دەدەرێنەوە — کیسە، فایبرۆئادێنۆما، گۆڕانکاریی هۆرمۆنی، یان قورسبوونی بێ زیان. بەڵام کەمێک جدین، و تەنها رێگای جیاکردنەوە هەڵسەنگاندنی راستە. بۆیە وەڵامی راست بۆ گرێیەکی نوێ نە ترسە و نە لەبەرچوون — پێداچوونەوەی خێرا و رێکخراوە.",
            "نیشانە ئاگادارییەکانی شایانی پشکنینی خێرا: گرێ یان قورسبوونی نوێ، دەردانی سووکی مەمک (تایبەت بە میزی رەنگ تۆخ)، گاڵتەجیاری پێست، رەنگی پرتەقاڵی، سووکی چوونە ناو، یان ناوچەیەکی سوور و گەرمی بەردەوام. هەر یەکێکیان شایانی هەڵسەنگاندنە — زۆربەیان بە حەز دەدەرێنەوە، و ئەو جدییانە زیاتر سوود لە چاودێریی زوودەوە وەردەگرن.",
          ],
        },
        {
          h2: "هەڵسەنگاندنی سێ لایەن: سێ ئامراز، یەک بڕیار",
          paras: [
            "هەڵسەنگاندنی مەمک سەر سێ ستوون دادەنرێت: پشکنینی کلینیکی لە لایەن پسپۆرەوە، وێنەبرداری (سۆنار و/یان مامۆگرافی بەپێی تەمەن)، و بایۆپسی ئەگەر شتێک پێویستی بە نموونە هەبێت. سێیەکە بە یەکتر دەبژێندرێنەوە — بڕیارەکە شوێنی وێنەی تەواو دەکەوێت، نە تاقیکردنەوەیەکی تاکە.",
            "ئەم پێکهاتەیە هۆکاری ئەوەیە کە کلینیکەکانی مەمک هەم ورد و هەم خێران: زۆربەی نەخۆشان لە یەکەم سەرداندا بە وەڵامێکی روونی حەز دەچنە دەرەوە، و هەر شتێکی نادیار بە خێرایی دەچێتە هەنگاوی داهاتوو لە جیاتی «چاوەڕوانی».",
          ],
        },
        {
          h2: "بایۆپسی چی دەکات و چی ناکات",
          paras: [
            "بایۆپسی نموونەیەکی زۆر بچووکی بافت لەو ناوچەی نیگەرانییەوە وەردەگات، لە ژێر ئەنیستیزیای ناووخۆیدا، زۆرجار بە رێنمایی سۆنار. تاقیکردنەوەیەکە — نە چارەسەر، و نە بڕیاری کۆتایی. ناردن بۆ بایۆپسی واتای ئەوەیە کە تیمەکە دڵنیایی دەوێت؛ واتای شێرپەنجە ناکات.",
            "ئەنجامەکان زۆرجار وەک روون بە حەز، روون بە گومان، یان نادیار بەڵام بە زۆری حەز راپۆرت دەکرێن — و هەر یەکێک هەنگاوی داهاتووی دیاریکراوی هەیە. ئەنجامەکەت بە زمانی سادە و پلانی دوایی بخوازە.",
          ],
        },
        {
          h2: "بۆچی خێرایی گرنگە بەبێ ترس",
          paras: [
            "شێرپەنجەی مەمک کە زوو دەدۆزرێتەوە چاوەڕوانی چارەسەری زۆر باشی هەیە — بۆیە رێنمایی هەموو شوێنێک «هەڵسەنگاندنی خێرا»یە، نە «چاوەڕوانی و بینین». هەڵسەنگاندنەکەی خۆی زۆرجار لە یەک یان دوو سەرداندا تەواو دەبێت.",
            "لەم کاتەدا، گرێیەکە دووبارە دووبارە مەکەکە یان مەچکەیەوە، و چارەسەری سەرخودی سەلمەنراو مەدەستپێکە. لەبەرچوونی ئەوەی کەی تێیاریت، ئایا لەگەڵ سووکی مەمک دەگۆڕێت، و مێژووی خێزانی شێرپەنجەی مەمک یان مەکێ — ئەو زانیارییە بەڕاستی یارمەتی هەڵسەنگاندنەکە دەدات.",
          ],
        },
        {
          h2: "چی بهێنیت بۆ چاوپێکەوتنەکەت",
          paras: [
            "هەر وێنەبرداری مەمک یان راپۆرتی پێشوو، تۆماری ئەوەی کەی گۆڕانکارییەکە دەرکەوت، لیستی دەرمانەکان (بە تایبەتی هۆرمۆنەکان)، و مێژووی خێزانەکەت. ئەگەر بایۆپسی لە شوێنێکی تر لێت بە شێوازی کرانەوە، راپۆرتەکە بهێنە — ئەوە ئەوەی تیمەکە دەبێت لە داهاتوودا بکات دەگۆڕێت.",
            "پێداچوونەوەکە دەبێت بە یەکێک لە سێ کۆتایی بگات: حەز و ئارامکردنەوە لەگەڵ رێنمایی پاراستن، تاقیکردنەوەیەکی تاکە دیاریکراو بڕیار دەدات، یان رێگای چارەسەری روون. هەر شتێکی ناڕوون شایانی پرسیاری دووەمە.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا گرێی مەمک واتای شێرپەنجەیە؟",
          a: "نەخێر. زۆربەی گرێ و گۆڕانکارییەکانی مەمک بە حەزن. بەڵام تەنها هەڵسەنگاندنی راست — پشکنین و وێنەبرداری و لە پێویستدا بایۆپسی — جیایان دەکاتەوە. پێداچوونەوەی خێرا جێگای نیگەرانی بە وەڵام دەگۆڕێت.",
        },
        {
          q: "ئایا بۆ هەموو گرێیەک بایۆپسیم پێویستە؟",
          a: "نەخێر. زۆربەی گرێەکان بە دڵنیایی لە پشکنین و وێنەبرداریدا وەک حەز دیاری دەکرێن. بایۆپسی کاتێک دەخرێت کە شتێک نادیار یان گومانبار بێت — تاقیکردنەوەیەکی روونکردندایە، نە بڕیاری شێرپەنجە.",
        },
        {
          q: "گرێی مەمک چەند خێرا دەبێت پشکنین بکرێت؟",
          a: "بە خێرایی — هەفتە، نە مانگ. هەڵسەنگاندنی زوو رێنماییی پێوەنددارە لە هەموو شوێنێکدا، و زۆربەی رێگاکان لە یەک یان دوو سەرداندا بە وەڵامێکی روون تەواو دەبن.",
        },
        {
          q: "ئەگەر گرێ نەبوو، تەنها دەردان یان گۆڕانکاری پێست؟",
          a: "دەردانی نوێی سووکی مەمک (تایبەت بە میزی رەنگ تۆخ)، یان گاڵتەجیاری پێست، یان رەنگی پرتەقاڵی شایانی هەڵسەنگاندنی خێرای وەک گرێیەکەن. زۆربەیان بە حەز دەدەرێنەوە — هەڵسەنگاندنەکەی ئەوەیە کە چۆن دەیزانیت.",
        },
      ],
      guideLinks: ["breast"],
      ctaTitle: "گۆڕانکارییەکت دۆزیوەتەوە و دەتەوێت وەڵامێکی روون؟",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. هەر وێنەبرداری یان راپۆرتی پێشوو بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── POST 8 ───────────────────────────
  {
    slug: "infected-wound-warning-signs",
    publishedOn: "2026-12-22",
    service: "wounds",
    en: {
      metaTitle: "Infected Wound? Warning Signs and When to Seek Care",
      metaDescription:
        "Red, hot, draining or painful wounds — know the warning signs of wound infection, the diabetic-foot urgency, and when it is an emergency. Clear safety-net guidance from Dr. Harman's practice in Erbil.",
      title: "Is my wound infected? The warning signs that matter",
      dek: "Most wounds heal quietly. The skill is knowing the handful of signs that mean 'get assessed today' — especially if you have diabetes.",
      sections: [
        {
          h2: "What normal healing looks like",
          paras: [
            "A healing wound settles day by day: pain eases, redness shrinks rather than spreads, swelling reduces, and any discharge becomes less. Mild warmth and a thin pink scar line in the first days are normal. Knowing this baseline is what makes the warning signs recognisable.",
            "Wound care basics do most of the work: keep the dressing clean and dry as instructed, do not pick at scabs, and follow the specific instructions for your wound — different wounds need different dressings and timings.",
          ],
        },
        {
          h2: "Warning signs of wound infection",
          paras: [
            "Get the wound assessed the same day if: redness spreads beyond the wound edge, it becomes increasingly hot or painful, discharge turns thick, yellow-green or foul-smelling, the wound gapes open, or you develop fever or shivering.",
            "These signs mean the balance has tipped toward infection. Early assessment usually means simple treatment — cleaning, a change of dressing, and sometimes antibiotics. Waiting rarely helps and often costs more tissue.",
          ],
        },
        {
          h2: "Diabetic feet are a special case",
          paras: [
            "If you have diabetes, inspect your feet daily. Diabetes can blunt pain sensation, so a wound may be advanced before it hurts — and healing is slower, infection faster. Any diabetic foot wound — even a small blister or crack — deserves prompt surgical review, not watchful waiting.",
            "Never walk on an unassessed diabetic foot wound, and never use over-the-counter acids or blades on calluses at home. Bring your glucose records to the appointment — they genuinely change the plan.",
          ],
        },
        {
          h2: "When it is an emergency",
          paras: [
            "Go to the emergency department now if: red streaks run from the wound toward the body, the area turns black or dusky, you have fever with confusion or fainting, the wound is deep and gaping after an injury, or bleeding will not stop with firm pressure.",
            "These can signal spreading infection, dying tissue, or uncontrolled bleeding — all time-critical. Do not wait for a clinic slot.",
          ],
        },
        {
          h2: "What to bring to wound review",
          paras: [
            "The original injury story (when, how, what was done), your medication list — blood thinners especially — and your glucose records if you have diabetes. If dressings have been changed elsewhere, note what was used.",
            "The review should end with a clear plan: which dressing, how often to change it, what to watch for, and when to return. 'Keep it clean' alone is not a plan.",
          ],
        },
      ],
      faqs: [
        {
          q: "How do I know if a wound is infected?",
          a: "Spreading redness, increasing heat or pain, thick or foul-smelling discharge, gaping edges, fever or shivering. Any of these means same-day assessment — early treatment is simple; delay costs tissue.",
        },
        {
          q: "I have diabetes — when should a foot wound be seen?",
          a: "Immediately, even if it is small or painless. Diabetes blunts pain and slows healing, so any diabetic foot wound deserves prompt surgical review — that is the safe default, not an overreaction.",
        },
        {
          q: "Can I clean an infected wound at home and wait?",
          a: "Cleaning and covering are correct first aid, but the warning signs above mean the wound needs professional assessment the same day. Waiting rarely helps and often means a larger problem.",
        },
        {
          q: "When is a wound an emergency?",
          a: "Red streaks spreading toward the body, black or dusky skin, fever with confusion or fainting, deep gaping injury, or bleeding that will not stop with pressure — go to the emergency department now.",
        },
      ],
      guideLinks: ["wounds", "skin"],
      ctaTitle: "A wound that worries you deserves a same-day answer",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and glucose records if you have diabetes.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "جرح مصاب؟ علامات الإنذار ومتى تطلب الرعاية",
      metaDescription:
        "جروح حمراء ساخنة مفرزة أو مؤلمة — اعرف علامات إنذار إصابة الجرح بعدوى، وضرورة قدم السكري، ومتى تكون طوارئ. إرشادات أمان واضحة من ممارسة د. هرمان في أربيل.",
      title: "هل جرحي مصاب؟ علامات الإنذار المهمة",
      dek: "معظم الجروح تلتئم بهدوء. المهارة هي معرفة الحفنة من العلامات التي تعني «اطلب التقييم اليوم» — خصوصاً إذا كنت مصاباً بالسكري.",
      sections: [
        {
          h2: "كيف يبدو الالتئام الطبيعي",
          paras: [
            "الجرح الملتئم يهدأ يوماً بعد يوم: الألم يخف، الاحمرار ينكمش لا ينتشر، التورم يقل، وأي إفراز يقل أيضاً. دفء خفيف وخط ندبة وردية في الأيام الأولى طبيعي. معرفة هذا الأساس هو ما يجعل علامات الإنذار مميزة.",
            "أساسيات عناية بالجرح تُنجز معظم العمل: حافظ على الضمادة نظيفة وجافة كما أُرشدت، لا تنتزع القشور، واتبع التعليمات المحددة لجرحك — الجروح المختلفة تحتاج ضمادات ومواعيد مختلفة.",
          ],
        },
        {
          h2: "علامات إنذار إصابة الجرح بعدوى",
          paras: [
            "اطلب تقييم الجرح في اليوم نفسه إذا: انتشر الاحمرار بعد حافة الجرح، أصبح ساخناً أو مؤلماً بشكل متزايد، تغير الإفراز إلى كثيف أصفر مخضرر أو كريه الرائحة، انفرجت الجوانب، أو أصبت بحمى أو قشعريرة.",
            "هذه العلامات تعني أن الميلان انتقل نحو العدوى. التقييم المبكر يعني عادةً علاجاً بسيطاً — تنظيف، تغيير الضمادة، وأحياناً مضادات حيوية. الانتظار نادراً ما يفيد وغالباً يكلّف نسيجاً أكثر.",
          ],
        },
        {
          h2: "أقدام السكري حالة خاصة",
          paras: [
            "إذا كنت مصاباً بالسكري، افحص قدميك يومياً. السكري يُخدر الإحساس بالألم، لذا قد يكون الجرح متقدماً قبل أن يؤلم — والالتئام أبطأ، والعدوى أسرع. أي جرح في قدم السكري — حتى فقاع أو شق صغير — يستحق مراجعة جراحية عاجلة، لا مراقبة.",
            "لا تمشِ أبداً على جرح قدم سكري غير مقيَّم، ولا تستخدم أحماض أو شفرات من الصيدلية على الثآليل في المنزل. أحضر سجلات السكر إلى الموعد — تُغيّر الخطة فعلاً.",
          ],
        },
        {
          h2: "متى يكون طوارئ",
          paras: [
            "توجّه إلى قسم الطوارئ الآن إذا: امتدت خطوط حمراء من الجرح نحو الجسم، تحولت المنطقة إلى سوداء أو داكنة، أصبت بحمى مع تخليط أو إغماء، كان الجرح عميقاً مفتوحاً بعد إصابة، أو استمر النزف رغم الضغط القوي.",
            "قد تشير إلى عدوى منتشرة، نسيج ميت، أو نزف غير مسيطر عليه — جميعها حرجة زمنياً. لا تنتظر موعد عيادة.",
          ],
        },
        {
          h2: "ماذا تحضر لمراجعة الجرح",
          paras: [
            "قصة الإصابة الأصلية (متى، كيف، ماذا جرى)، قائمة أدويك — مميعات الدم خصوصاً — وسجلات السكر إذا كنت مصاباً بالسكري. إذا غُيّرت الضمادات في مكان آخر، دوّن ما استُخدم.",
            "يجب أن تنتهي المراجعة بخطة واضحة: أي ضمادة، كلما تُغيّر، ماذا تراقب، ومتى تعود. «حافظ على نظافته» وحدها ليست خطة.",
          ],
        },
      ],
      faqs: [
        {
          q: "كيف أعرف أن جرحي مصاب؟",
          a: "احمرار منتشر، سخونة أو ألم متزايد، إفراز كثيف أو كريه الرائحة، جوانب متباعدة، حمى أو قشعريرة. أي منها يعني تقييماً في اليوم نفسه — العلاج المبكر بسيط؛ التأخير يكلّف نسيجاً.",
        },
        {
          q: "أنا مصاب بالسكري — متى يُفحص جرح القدم؟",
          a: "فوراً، حتى لو كان صغيراً أو غير مؤلم. السكري يُخدر الألم ويبطئ الالتئام، لذا أي جرح في قدم السكري يستحق مراجعة جراحية عاجلة — هذا هو الوضع الآمن، لا مبالغة.",
        },
        {
          q: "هل يمكنني تنظيف جرح مصاب في المنزل والانتظار؟",
          a: "التنظيف والتغطية إسعافات أولية صحيحة، لكن العلامات أعلاه تعني أن الجرح يحتاج تقييماً مهنياً في اليوم نفسه. الانتظار نادراً ما يفيد وغالباً يعني مشكلة أكبر.",
        },
        {
          q: "متى يكون الجرح طوارئ؟",
          a: "خطوط حمراء منتشرة نحو الجسد، جلد أسود أو داكن، حمى مع تخليط أو إغماء، إصابة عميقة مفتوحة، أو نزف لا يتوقف مع الضغط — توجّه إلى الطوارئ الآن.",
        },
      ],
      guideLinks: ["wounds", "skin"],
      ctaTitle: "جرح يقلقك يستحق إجابة في اليوم نفسه",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وسجلات السكر إن كنت مصاباً بالسكري.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "برینی کوژراو؟ نیشانە ئاگادارییەکان و کەی یارمەتی بخوازیت",
      metaDescription:
        "برینی سوور، گەرم، دەردەکات یان ئاگردار — نیشانە ئاگادارییەکانی کوژانەوەی برین، تایبەتی پێی شەکر، و کەی داروخانەییە. رێنمایی روونی پاراستن لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "ئایا برینەکەم کوژراوە؟ نیشانە ئاگادارییە گرنگەکان",
      dek: "زۆربەی برینەکان بە ئارامی چاک دەبنەوە. توانا ئەوەیە کە ئەو نیشانە کەمیانە بزانیت کە واتای «ئەمڕۆ هەڵسەنگاندن بکە» دەدەن — تایبەت ئەگەر شەکرت هەیە.",
      sections: [
        {
          h2: "چاکبوونەوەی ئاسایی چۆنە",
          paras: [
            "برینێکی چاکبوو رۆژ بە رۆژ ئارام دەبێتەوە: ئاگر کەم دەبێت، سووری کەم دەبێتەوە لە جیاتی بڵاوبوونەوە، گۆشکردنەوە کەم دەبێت، و هەر دەردێک کەمتر دەبێت. گەرمی سووک و هێڵێکی رەنگ گوڵاوی لە رۆژە سەرەتاکاندا ئاسایین. زانیاری ئەم بنەمایە ئەوەیە کە نیشانە ئاگادارییەکان ناسراو دەکات.",
            "بنەمای پاراستنی برین زۆربەی کارەکە دەکات: پانییەکە پاک و وشک بپارێزە وەک ئەوەی رێنماییت کراوە، قوڕاغەکان مەکەنە، و شوێنی ئەو رێنمایی تایبەتانە بکەوە بۆ برینەکەت — برینە جیاوازەکان پانی و کاتی جیاواز دەوێن.",
          ],
        },
        {
          h2: "نیشانە ئاگادارییەکانی کوژانەوەی برین",
          paras: [
            "برینەکە بۆ هەمان رۆژ هەڵسەنگاندن بکە ئەگەر: سووری زیاتر لە لێواری برینەکەوە بڵا بووەتەوە، زیاتر گەرم یان ئاگردار بووە، دەردەکە رەنگێکی قووڵی زەرد-سەوز یان بۆنە خراپ بوو، لێواریەکان لادراون، یان تا یان لەرزینت دروست بووە.",
            "ئەم نیشانانە واتای ئەوەیە کە هاوسەنگییەکە رووی کوژانەوە کردووە. هەڵسەنگاندنی زوو زۆرجار واتای چارەسەری سادەیە — پاککردنەوە، گۆڕینی پانی، و هەندێک جار دەرمانی کوژانەوە. چاوەڕوانی کردن کەم سوود هەیە و زۆرجار بافتی زیاتر خۆش دەکات.",
          ],
        },
        {
          h2: "پێی شەکر دۆخی تایبەتە",
          paras: [
            "ئەگەر شەکرت هەیە، هەموو رۆژ پێکەت پشکنین بکە. شەکر هەستی ئاگر کەم دەکاتەوە، بۆیە لەوانەیە برینەکە پێش ئەوەی ئاگرت لێ بکات پەرە بگرێتەوە — و چاکبوونەوە هێواشترە، کوژانەوە خێراترە. هەر برینێکی پێی شەکر — تەنها پقڵەیەکی بچووک یان شکێنەکی ورد — شایانی پێداچوونەوەی خێرای نەشتەرگەرییە، نە چاوەڕوانی.",
            "هەرگیز لەسەر برینێکی پێی شەکری نەهەڵسەنگێنراو نەڕۆ، و هەرگیز ترشا یان تیشکی دەرمانی لە بازاڕ لەسەر برینەکانی پێ مەکە لە ماڵەوە. تۆماری شەکرەکانت بهێنە بۆ چاوپێکەوتنەکە — بەڕاستی پلانەکە دەگۆڕن.",
          ],
        },
        {
          h2: "کەی داروخانەییە",
          paras: [
            "ئێستا بڕۆ بۆ بەشی داروخانە ئەگەر: هێڵی سوور لە برینەکەوە بۆ لەشەوە رایکەوت، ناوچەکە رەش یان تاریک بووە، تا لەگەڵ گێژبوون یان لەخۆچوونت هەبوو، برینەکە قووڵ و کراوەیە دوای برینێک، یان خوێنڕەکەن لەگەڵ فشاری بەهێز وەستانی.",
            "ئەمانە دەتوانن نیشانەی کوژانەوەی بڵاوکراو، بافتی مردوو، یان خوێنڕەکەنی نەڕێکخراو بن — هەموویان کات-گرنگن. چاوەڕێی کاتی کلینیک مەکە.",
          ],
        },
        {
          h2: "چی بهێنیت بۆ پێداچوونەوەی برینەکە",
          paras: [
            "چیرۆکی سەرەتای برینەکە (کەی، چۆن، چی رووی دا)، لیستی دەرمانەکانت — تایبەت بە دەرمانی خوێنڕەکەن — و تۆماری شەکرەکانت ئەگەر شەکرت هەیە. ئەگەر پانییەکان لە شوێنێکی تر گۆڕاون، ئەوەی بەکارهاتووە تۆمار بکە.",
            "پێداچوونەوەکە دەبێت بە پلانێکی روون بکەوێتەوە: کام پانی، چەند جار بگۆڕدرێت، چی چاودێری بکەیت، و کەی بگەڕێیتەوە. «پاکی بپارێزە» تەنها پلان نییە.",
          ],
        },
      ],
      faqs: [
        {
          q: "چۆن دەزانم برینەکەم کوژراوە؟",
          a: "سووری بڵاوکراو، گەرمی یان ئاگری زیادەوە، دەردی قووڵ یان بۆنە خراپ، لێواری لادراو، تا یان لەرزین. هەر یەکێک واتای هەڵسەنگاندنی هەمان رۆژە — چارەسەری زوو سادەیە؛ درێژخایەنی بافت خۆش دەکات.",
        },
        {
          q: "شەکرم هەیە — کەی برینی پێ دەبێت پشکنین بکرێت؟",
          a: "بەناکاو، تەنها بچووک بێت یان ئاگری نەبێت. شەکر ئاگر کەم دەکاتەوە و چاکبوونەوە هێواش دەکات، بۆیە هەر برینێکی پێی شەکر شایانی پێداچوونەوەی خێرای نەشتەرگەرییە — ئەمە دۆخی پاراستووییە، نە زۆرکردن.",
        },
        {
          q: "ئایا دەتوانم برینێکی کوژراو لە ماڵەوە پاک بکەمەوە و چاوەڕوان بم؟",
          a: "پاککردنەوە و پۆشاندن یارمەتی یەکەمی راستن، بەڵام ئەو نیشانانەی سەرەوە واتای ئەوەیە کە برینەکە پێویستی بە هەڵسەنگاندنی پیشەیی لە هەمان رۆژدا هەیە. چاوەڕوانی کردن کەم سوود هەیە و زۆرجار واتای کێشەیەکی گەورەترە.",
        },
        {
          q: "کەی برینەکە داروخانەییە؟",
          a: "هێڵی سووری بڵاوکراو بۆ لەش، پێستی رەش یان تاریک، تا لەگەڵ گێژبوون یان لەخۆچوون، برینی قووڵی کراوی دوای ئاسیب، یان خوێنڕەکەنی وەستانەوە لەگەڵ فشار — ئێستا بڕۆ بۆ داروخانە.",
        },
      ],
      guideLinks: ["wounds", "skin"],
      ctaTitle: "برینێکی نیگەرانت هەیە شایانی وەڵامی هەمان رۆژە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و تۆماری شەکرەکانت بهێنە ئەگەر شەکرت هەیە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── POST 9 ───────────────────────────
  {
    slug: "piles-treatment-options",
    publishedOn: "2026-12-23",
    service: "colorectal",
    en: {
      metaTitle: "Piles (Haemorrhoids): Treatment Options, Step by Step",
      metaDescription:
        "Piles treatment runs from diet and simple clinic procedures to surgery — the right step depends on the grade and the symptoms. An honest, step-by-step guide from Dr. Harman's practice in Erbil.",
      title: "Piles (haemorrhoids) — the treatment ladder, step by step",
      dek: "Most piles never need surgery. But the ones that do are predictable — and the step-by-step path is worth understanding before you suffer in silence.",
      sections: [
        {
          h2: "What piles actually are",
          paras: [
            "Haemorrhoids are normal cushion-like blood vessels around the anal canal. When they swell, slide down or bleed, they become a problem: bright-red bleeding on the paper or in the bowl, mucus, itching, a lump at the anal opening, or discomfort after bowel movements.",
            "Internal piles sit inside and mainly bleed or slide down; external ones sit at the rim and can clot painfully. Grading (I–IV) — how far they slide down and whether they go back on their own — is what decides the treatment step.",
          ],
        },
        {
          h2: "Step one: habits and simple measures",
          paras: [
            "Grade I and many grade II piles settle with fibre, fluids, avoiding straining and long sitting on the toilet, warm sitz baths, and short courses of ointments or tablets that protect the vessels. This is real treatment, not giving up — many patients never need anything more.",
            "One rule is non-negotiable: rectal bleeding is assessed, not assumed to be piles. Blood can come from a fissure or from higher up — including cancers that are fully treatable when found early. A proper assessment usually includes an examination and often a look inside with a scope.",
          ],
        },
        {
          h2: "Step two: simple clinic procedures",
          paras: [
            "Piles that keep bleeding or sliding (grades II–III) are often fixed in a short clinic visit without anaesthesia: banding of the internal pile, or injection sclerotherapy. Recovery is quick — mild aching for a day or two — and success rates are high for the right grade.",
            "These procedures treat the internal component. External skin tags or clots need different, minor surgical care — another reason the assessment first matters.",
          ],
        },
        {
          h2: "Step three: surgery",
          paras: [
            "Surgery is reserved for large grade III–IV piles, mixed piles, thrombosed external piles, or cases where simpler steps failed. Options include stapled and conventional haemorrhoidectomy, and laser techniques — each fits different anatomy and symptoms, and the choice should be explained to you.",
            "Modern pile surgery is day-case in most hands, with pain that is real but manageable and planned for — good centres give you a written pain plan, not just reassurance.",
          ],
        },
        {
          h2: "Warning signs that need urgent care",
          paras: [
            "Heavy bleeding with dizziness, black tarry stools, fever with severe anal pain (possible abscess), or a hard painful lump that turns purple need urgent review — same day or emergency department.",
            "And bleeding that keeps coming back — whatever the presumed cause — deserves a complete assessment, not repeat tubes of ointment.",
          ],
        },
      ],
      faqs: [
        {
          q: "Can piles be treated without surgery?",
          a: "Yes — most are managed with fibre, habits and simple clinic procedures like banding. Surgery is for the larger, mixed or stubborn grades, and it is effective for those.",
        },
        {
          q: "Does rectal bleeding always mean piles?",
          a: "No. Bleeding is common from piles and fissures, but it can come from higher up too. Assessment — examination and often a quick look inside — is what tells the difference, and it is worth doing properly.",
        },
        {
          q: "How painful is pile surgery?",
          a: "There is real discomfort for several days after conventional surgery, and good centres plan it in advance: painkillers, laxatives, sitz baths and a written plan. Clinic procedures like banding are far milder.",
        },
        {
          q: "Will the piles come back?",
          a: "Recurrence depends on the grade and the procedure, and on habits — straining and constipation are the drivers. Treating the cause keeps results durable; your surgeon will tell you your own recurrence profile.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "Tired of managing it alone?",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring any previous reports and your medication list.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "البواسير: خيارات العلاج، خطوة بخطوة",
      metaDescription:
        "علاج البواسير يمتد من الأنظمة الغذائية والإجراءات البسيطة في العيادة إلى الجراحة — الخطوة المناسبة تعتمد على الدرجة والأعراض. دليل صريح خطوة بخطوة من ممارسة د. هرمان في أربيل.",
      title: "البواسير — سُلّم العلاج، خطوة بخطوة",
      dek: "معظم البواسير لا تحتاج جراحة أبداً. لكن التي تحتاجها يمكن توقعها — ومسار الخطوات يستحق الفهم قبل أن تعاني بصمت.",
      sections: [
        {
          h2: "ما هي البواسير فعلاً",
          paras: [
            "البواسير أوعية دموية طبيعية كالوسائد حول القناة الشرجية. عندما تنتفخ أو تنزلق أو تدمي تصبح مشكلة: نزف أحمر لامع على الورق أو في المرحاض، مخاط، حكة، كتلة عند فتحة الشرج، أو انزعاج بعد التبرز.",
            "البواسير الداخلية تقع داخل القناة وغالباً تدمي أو تنزلق؛ والخارجية على الحافة وقد تتجلط بألم شديد. الدرجات (الأول–الرابع) — مدى نزولها وهل تعود من تلقاء نفسها — هي ما يقرر خطوة العلاج.",
          ],
        },
        {
          h2: "الخطوة الأولى: العادات والإجراءات البسيطة",
          paras: [
            "البواسير من الدرجة الأولى وكثير من الثانية تهدأ بالألياف والسوائل، وتجنب التبرز القسري والجلوس الطويل على المرحاض، وحمامات الماء الدافئ، ودورات قصيرة من المرهم أو الأقراص التي تحمي الأوعية. هذا علاج حقيقي، ليس استسلاماً — كثير من المرضى لا يحتاجون أكثر من ذلك.",
            "قاعدة واحدة غير قابلة للتفاوض: النزف الشرجي يُقيَّم، لا يُفترض أنه بواسير. الدم قد يأتي من شق أو من أعلى — بما فيها أورام قابلة للعلاج بالكامل عند اكتشافها مبكراً. التقييم الصحيح يتضمن عادةً فحصاً وغالباً نظرة بالتنظير.",
          ],
        },
        {
          h2: "الخطوة الثانية: إجراءات العيادة البسيطة",
          paras: [
            "البواسير التي تستمر بالنزف أو النزول (الدرجتان الثانية–الثالثة) غالباً تُعالَج في زيارة قصيرة للعيادة دون تخدير: ربط العنقود الداخلي، أو حقن التصلب. التعافي سريع — ألم خفيف ليومين — ونسب النجاح عالية للدرجة المناسبة.",
            "هذه الإجراءات تعالج المكوّن الداخلي. الزوائد الجلدية أو الجلطات الخارجية تحتاج عناية جراحية بسيطة مختلفة — سبب آخر لماذا التقييم أولاً يهم.",
          ],
        },
        {
          h2: "الخطوة الثالثة: الجراحة",
          paras: [
            "الجراحة تُحجز للبواسير الكبيرة من الدرجة الثالثة–الرابعة، أو المختلطة، أو الجلطات الخارجية، أو الحالات التي فشلت فيها الخطوات الأبسط. الخيارات تشمل الجراحة بالدبّاسة والتقليدية، وتقنيات الليزر — لكل منها تشريح وأعراض تناسبه، وينبغي شرح الاختيار لك.",
            "جراحة البواسير الحديثة جراحة يوم واحد لدى معظم الأيدي المتمرسة، مع ألم حقيقي لكنه مُسيطَر عليه ومخطط له — المراكز الجيدة تعطيك خطة مكتوبة للألم، لا مجرد الطمأنة.",
          ],
        },
        {
          h2: "علامات إنذار تحتاج رعاية عاجلة",
          paras: [
            "نزف غزير مع دوخة، براز أسود قاريّ، حمى مع ألم شرجي شديد (خراج محتمل)، أو كتلة صلبة مؤلمة تتحول للبنفسجية تحتاج مراجعة عاجلة — اليوم نفسه أو قسم الطوارئ.",
            "ونزف يعود مراراً — مهما كان السبب المفترض — يستحق تقييماً كاملاً، لا أنابيب مرهم متكررة.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل يمكن علاج البواسير دون جراحة؟",
          a: "نعم — معظمها يُدار بالألياف والعادات وإجراءات العيادة البسيطة كالربط. الجراحة للدرجات الأكبر أو المختلطة أو العنيدة، وهي فعالة لتلك.",
        },
        {
          q: "هل النزف الشرجي يعني دائماً بواسير؟",
          a: "لا. النزف شائع من البواسير والشقوق، لكنه قد يأتي من أعلى أيضاً. التقييم — الفحص وغالباً نظرة سريعة بالتنظير — هو ما يفرّق، ويستحق أن يُجرى بشكل صحيح.",
        },
        {
          q: "كم مؤلمة جراحة البواسير؟",
          a: "انزعاج حقيقي لعدة أيام بعد الجراحة التقليدية، والمراكز الجيدة تخطط له مسبقاً: مسكنات، ملينات، حمامات دافئة وخطة مكتوبة. إجراءات العيادة كالربط أخف بكثير.",
        },
        {
          q: "هل تعود البواسير؟",
          a: "الانتكاسة تعتمد على الدرجة والإجراء، وعلى العادات — التبرز القسري والإمساك هما المحرّكان. علاج السبب يبقي النتائج دائمة؛ وسيخبرك جراحك بملفك الخاص.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "سئمت الإدارة بمفردك؟",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر أي تقارير سابقة وقائمة أدويك.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "مایەسیری: هەنگاوەکانی چارەسەر، هەنگاو بە هەنگاو",
      metaDescription:
        "چارەسەری مایەسیری لە رێژخواردن و رەفتارە سادەکانی کلینیکەوە تا نەشتەرگەری دەگاتەوە — هەنگاوی گونجاو بەپێی پلە و نیشانەکان دیاری دەکرێت. رێنماییی روون لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "مایەسیری — هەنگاوەکانی چارەسەر، هەنگاو بە هەنگاو",
      dek: "زۆربەی مایەسیری هەرگیز پێویستیان بە نەشتەرگەری نییە. بەڵام ئەوەی پێویستن بەی دیاریکراون — و پێش ئەوەی بە ناڕەزاییەوە ژیان بهێنیت، تێگەیشتنی رێگاکە گرنگە.",
      sections: [
        {
          h2: "مایەسیری بەڕاستی چییە",
          paras: [
            "مایەسیری خوێنڕەکانی ئاسایی وەک کلوو لە دەوری رێگای کۆمن. کاتێک گۆشک دەبنەوە، دادەکەنە خوارەوە یان خوێن دەدەن، کێشە دەبن: خوێنڕەکەنی سووری رەنگاوڕەنگ لەسەر کاغەز یان لە ناو رۆژوورەوە، میز، ئاوسووکی، گرێیەک لە کردنەوەی کۆم، یان ناڕەزایی لە دوای خواردنەوەی پێسایی.",
            "مایەسیری ناوەوخۆی لە ناوەوەیە و زۆرجار خوێن دەدات یان دادەکاتە خوارەوە؛ ئەو دەرەوەیانە لەسەر ئەندازەن و دەتوانن بە گرفتی بەئاگر بن. پلەبەندی (I–IV) — چەند دادەکەنە خوارەوە و ئایا بە خۆیان دەگەڕێنەوە — ئەوەیە کە هەنگاوی چارەسەر دیاری دەکات.",
          ],
        },
        {
          h2: "هەنگاوی یەکەم: ئادەتەکان و چارەسەرە سادەکان",
          paras: [
            "مایەسیری پلەی I و زۆربەی II بە ریشا، شتە خواردنەوەکان، دوورکەوتنەوە لە پێستاندن و نیشتنی درێژ لەسەر رۆژوور، گاوەنی گەرمی ئاو، و ماوەی کورتی کرێم یان تابلێتی پاراستنی خوێنڕەکان ئارام دەبنەوە. ئەمە چارەسەری راستە، نە دستکەشان — زۆربەی نەخۆشان هەرگیز زیاتریان پێویست نییە.",
            "یاسایەکی نەگونجراو: خوێنڕەکەنی کۆم دەبێت هەڵبژێندرێتەوە، نە ئەوەی بکرێتە مایەسیری. خوێن دەتوانێت لە شەقبووونی کۆم یان لە سەرەوەوە بێت — لەوانەوە شێرپەنجەکانی تەواو چارەسەر دەکرێن کاتێک زوو دەدۆزرێنەوە. هەڵسەنگاندنی راست زۆرجار پشکنین و زۆرجار سەیرکردنەوە بە ئەندۆسکۆپی لەخۆ دەگرێت.",
          ],
        },
        {
          h2: "هەنگاوی دووەم: رەفتارە سادەکانی کلینیک",
          paras: [
            "مایەسیرییەکانی بەردەوام لە خوێنڕەکەن یان دابەشتن (پلە II–III) زۆرجار لە سەردانێکی کورتی کلینیک بێ ئەنیستیزیا چارەسەر دەکرێن: بەستنی مایەسیری ناوەوخۆی، یان دەرمانخستنی sclerotherapy. چاکبوونەوە خێرا یە — ئاگری سووک بۆ رۆژێک یان دوو — و ئەنجامی سەرکەوتوو بۆ پلەی گونجاو بەرزە.",
            "ئەم رەفتارانە بەشی ناوەوخۆ چارەسەر دەکەن. پێستی زیادەوەی دەرەوە یان گرفتەکان پێویستیان بە چارەسەری نەشتەرگەری سووکی جیاوازە — هۆکارێکی تر بۆ ئەوەی هەڵسەنگاندنەکەی سەرەتا گرنگە.",
          ],
        },
        {
          h2: "هەنگاوی سێیەم: نەشتەرگەری",
          paras: [
            "نەشتەرگەری بۆ مایەسیری گەورەی پلەی III–IV دەپارێزرێت، یان تێکەڵەکان، یان گرفتی دەرەوەیی، یان ئەو دۆخانەی هەنگاوە سادەکان سەرکەوتوو نەبوون. هەڵبژاردنەکان: نەشتەرگەری بە دابوس (stapled) و ئاسایی، و تەکنیکەکانی لەیزەر — هەر یەکێک گونجایی تایبەتی هەیە بۆ نەخۆشی و نیشانەی تایبەت، و دەبێت هەڵبژاردنەکەت پێت بڵێدرێتەوە.",
            "نەشتەرگەری مایەسیری مۆدێرن لە زۆربەی دەستەکاندا رۆژانەیە، لەگەڵ ئاگرێکی راستەقینە بەڵام رێکخراو و بۆی پلان هەیە — ناوەندە باشەکان پلانی ئاگری نووسراو پێت دەدەن، نە تەنها ئارامکردنەوە.",
          ],
        },
        {
          h2: "نیشانە ئاگادارییەکانی پێداچوونەوەی خێرا",
          paras: [
            "خوێنڕەکەنی زۆر لەگەڵ سەرگیژان، پیسایی رەنگ کال، تا لەگەڵ ژانی توندی کۆم (لەوانەیە خۆڵەمێشی)، یان گرێیەکی سەخت و ئاگردار کە رەنگی مۆر دەبێت پێویستیان بە پێداچوونەوەی خێراە — هەمان رۆژ یان بەشی داروخانە.",
            "و خوێنڕەکەنی دووبارەبوونەوە — مەترسی هۆکار چی بێت — شایانی هەڵسەنگاندنی تەواویە، نە دووبارە کرێمی ناوخۆیی.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا مایەسیری بێ نەشتەرگەری چارەسەر دەکرێت؟",
          a: "بەڵێ — زۆربەی بە ریشا و ئادەتەکان و رەفتارە سادەکانی کلینیک وەک بەستن رێبەری دەکرێن. نەشتەرگەری بۆ پلە گەورەکان یان تێکەڵەکان یان ئەو سەرسەختانەیە، و بۆ ئەوان کاریگەرە.",
        },
        {
          q: "ئایا خوێنڕەکەنی کۆم هەمیشە واتای مایەسیرییە؟",
          a: "نەخێر. خوێنڕەکەن لە مایەسیری و شەقبووونی کۆمدا باوە، بەڵام دەتوانێت لە سەرەوەوە بێت. هەڵسەنگاندنەکە — پشکنین و زۆرجار سەیرکردنەوەی خێرا — ئەوەیە کە جیایان دەکاتەوە، و شایانی ئەوەیە کە بە دروستی ئەنجام بدرێت.",
        },
        {
          q: "نەشتەرگەری مایەسیری چەند ئاگردارە؟",
          a: "ناڕەزایییەکی راستەقینە چەند رۆژێکە دوای نەشتەرگەری ئاسایی، و ناوەندە باشەکان پێشتر پلانی دەدەن: دەرمانی ئاگر، میلی، گاوەنی گەرم و پلانێکی نووسراو. رەفتارەکانی کلینیک وەک بەستن زۆر نەرمترن.",
        },
        {
          q: "ئایا مایەسیری دووبارە دەبێتەوە؟",
          a: "دووبارەبوونەوە بەپێی پلە و رەفتار و ئادەتەکانە — پێستاندنی پێسایی و قورسبوونی ناو رێگا هۆکارەکانن. چارەسەری هۆکارەکە ئەنجامەکان بەردەوام دەهێڵێتەوە؛ نەشتەرگەرەکەت پروفایلی تایبەتی خۆت پێت دەڵێت.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "لە یەکخودا رێبەرکردنت بەسەرچووە؟",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. هەر راپۆرتی پێشوو و لیستی دەرمانەکانت بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── POST 10 ───────────────────────────
  {
    slug: "cancer-surgery-what-to-expect",
    publishedOn: "2026-12-24",
    en: {
      metaTitle: "Cancer Surgery: What to Expect, Step by Step",
      metaDescription:
        "Cancer surgery is one step in a structured path — diagnosis, staging, team review, then treatment. Understand what each step means and the questions worth asking. From Dr. Harman's practice in Erbil.",
      title: "Cancer surgery — what the path actually looks like",
      dek: "Nobody should face cancer surgery as a blur. The path is structured — diagnosis, staging, team review, treatment — and knowing the map reduces the fear of the journey.",
      sections: [
        {
          h2: "First: certainty, not guesswork",
          paras: [
            "Cancer treatment never starts on suspicion alone. It starts with a tissue diagnosis — a biopsy read by a pathologist — and with staging: imaging and tests that map how far the disease has gone. Skipping these steps is not speed; it is guessing with a scalpel.",
            "This is why 'let us operate first and see' is rarely the right answer in modern cancer care. The operation that fits stage II disease can be wrong for stage IV — the map comes before the journey.",
          ],
        },
        {
          h2: "Then: the team, not a single opinion",
          paras: [
            "Good cancer care is decided at a multidisciplinary team review — surgeons, oncologists, radiologists, pathologists and sometimes radiotherapists looking at the same case together. Surgery is one tool among several: chemotherapy, radiotherapy, targeted and immune therapies, and combinations of these.",
            "A surgical oncologist's job is to know precisely when surgery is the right tool — and when another treatment should come first, or instead. You are entitled to hear the reasoning, not just the verdict.",
          ],
        },
        {
          h2: "What the operation aims to do",
          paras: [
            "Cancer surgery aims to remove the tumour completely with a safe margin of healthy tissue, and to check the lymph nodes that matter for staging and control. In some cancers surgery comes first; in others, treatment shrinks the tumour before an operation — both are deliberate plans.",
            "Minimally invasive (keyhole) techniques are used for many cancers where evidence supports them; open surgery where it is safer or more complete. The approach follows the evidence and your anatomy — not habit.",
          ],
        },
        {
          h2: "Questions worth asking before surgery",
          paras: [
            "What is my exact diagnosis and stage? What is the goal of this operation — cure, control, or relief? What are the alternatives, and why surgery first? Will I need treatment after surgery? What are the specific risks in my case?",
            "Write the answers down. Bring someone with you. Second opinions in oncology are normal and respected — a good team welcomes them.",
          ],
        },
        {
          h2: "After surgery: the plan continues",
          paras: [
            "The pathology report of the removed tissue refines the stage and guides what comes next — sometimes nothing more, sometimes adjuvant treatment. Follow-up schedules exist to catch problems early; keeping them is part of the treatment.",
            "Recovery is individual: nutrition, activity, wound care and honest reporting of symptoms. Tell your team about new pain, weight loss, lumps or bleeding — early reporting is never overreacting.",
          ],
        },
      ],
      faqs: [
        {
          q: "Does a cancer diagnosis always mean surgery?",
          a: "No. Some cancers are treated first with chemotherapy, radiotherapy or other therapies, with surgery before or after. The sequence is decided by the diagnosis, the stage and the team review.",
        },
        {
          q: "What does staging actually change?",
          a: "Everything. The stage decides whether surgery is offered, how big it needs to be, and what other treatment is needed. It is why a biopsy and imaging come before any operation.",
        },
        {
          q: "Is keyhole cancer surgery as complete as open surgery?",
          a: "For many cancers where evidence supports it, yes — the same oncological principles are followed. Where open surgery is safer or more complete, your surgeon should say so and explain why.",
        },
        {
          q: "Is asking for a second opinion offensive to my surgeon?",
          a: "No — in oncology it is normal and respected. A good team welcomes the question and will share your reports so the opinion is meaningful.",
        },
      ],
      guideLinks: ["gi"],
      ctaTitle: "Facing a diagnosis and need a clear surgical opinion?",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your biopsy report and imaging — they are the first thing the review needs.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "جراحة الأورام: ماذا تتوقع، خطوة بخطوة",
      metaDescription:
        "جراحة السرطان خطوة في مسار منظم — التشخيص، تحديد المرحلة، مراجعة الفريق، ثم العلاج. افهم ما تعنيه كل خطوة والأسئلة التي تستحق السؤال. من ممارسة د. هرمان في أربيل.",
      title: "جراحة الأورام — كيف يبدو المسار فعلاً؟",
      dek: "لا ينبغي لأحد أن يواجه جراحة السرطان كضباب. المسار منظم — تشخيص، تحديد مرحلة، مراجعة فريق، علاج — ومعرفة الخريطة تقلل خوف الرحلة.",
      sections: [
        {
          h2: "أولاً: اليقين لا التخمين",
          paras: [
            "علاج السرطان لا يبدأ أبداً على الشك وحده. يبدأ بتشخيص نسيجي — خزعة يقرأها أخصائي أمراض — وتحديد مرحلة: تصوير وفحوصات ترسم مدى انتشار المرض. تخطي هذه الخطوات ليس سرعة؛ إنه تخمين بمنشار جراحي.",
            "لهذا فإن «لنعمل أولاً ونرى» نادراً ما يكون الجواب الصحيح في علاج السرطان الحديث. العملية المناسبة لمرحلة ثانية قد تكون خاطئة للمرحلة الرابعة — الخريطة قبل الرحلة.",
          ],
        },
        {
          h2: "ثم: الفريق لا رأي واحد",
          paras: [
            "الرعاية الجيدة للسرطان تُقرر في مراجعة فريق متعدد التخصصات — جراحون، أطباء أورام، أخصائيو أشعة، أخصائيو أمراض وأحياناً أطباء علاج طبيعي ينظرون إلى الحالة معاً. الجراحة أداة واحدة من عدة أدوات: كيماوي، علاج إشعاعي، علاجات موجهة ومناعية، وخلطات منها.",
            "عمل جراح الأورام أن يعرف بدقة متى تكون الجراحة الأداة المناسبة — ومتى يجب أن يأتي علاج آخر أولاً، أو بدلاً منها. من حقك أن تسمع المنطق، لا الحكم فقط.",
          ],
        },
        {
          h2: "ما تهدف إليه العملية",
          paras: [
            "جراحة الأورام تهدف إلى إزالة الورم بالكامل بهامش آمن من النسيج السليم، وفحص العقد الليمفاوية المهمة للمرحلة والمتابعة. في بعض الأورام تأتي الجراحة أولاً؛ وفي أخرى يُصغَّر الورم بالعلاج قبل العملية — كلاهما خطة مدروسة.",
            "تقنيات المنظار تُستخدم للعديد من الأورام حيث تدعمها الأدلة؛ والجراحة المفتوحة حيث تكون أتمّ أو أكمل. النهج يتبع الأدلة وتشريحك — لا العادة.",
          ],
        },
        {
          h2: "أسئلة تستحق السؤال قبل الجراحة",
          paras: [
            "ما تشخيصي ومرحلتي بالضبط؟ ما هدف هذه العملية — شفاء، إمداد، أو تخفيف؟ ما البدائل، ولماذا الجراحة أولاً؟ هل سأحتاج علاجاً بعد الجراحة؟ ما المخاطر المحددة في حالتي؟",
            "دوّن الإجابات. أحضر أحداً معك. الآراء الثانية في الأورام طبيعية ومحترمة — الفريق الجيد يرحّب بها.",
          ],
        },
        {
          h2: "بعد الجراحة: الخطة تستمر",
          paras: [
            "تقرير الأمراض للنسيج المزال يحدد المرحلة بدقة ويوجه القادم — أحياناً لا شيء أكثر، وأحياناً علاج مساند. مواعيد المتابعة موجودة لرصد المشكلات مبكراً؛ الالتزام بها جزء من العلاج.",
            "التعافي فردي: التغذية، النشاط، العناية بالجرح والإبلاغ الصريح عن الأعراض. أخبر فريقك عن ألم جديد، فقدان وزن، كتل أو نزف — الإبلاغ المبكر ليس مبالغة أبداً.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل تشخيص السرطان يعني دائماً جراحة؟",
          a: "لا. بعض الأورام تُعالج أولاً بالكيماوي أو الإشعاع أو علاجات أخرى، مع جراحة قبل أو بعد. التسلسل يقرره التشخيص والمرحلة ومراجعة الفريق.",
        },
        {
          q: "ما الذي يغيره تحديد المرحلة فعلاً؟",
          a: "كل شيء. المرحلة تقرر هل تُعرض الجراحة، وكم يجب أن تكون كبيرة، وما العلاج الإضافي المطلوب. لهذا يأتي الخزعة والتصوير قبل أي عملية.",
        },
        {
          q: "هل جراحة الأورام بالمنظار بنفس اكتمال المفتوحة؟",
          a: "للعديد من الأورام حيث تدعمها الأدلة، نعم — تُتبع المبادئ الأورام نفسها. وحيث تكون المفتوحة أتمّ أو أكمل، ينبغي لجراحك أن يقول ذلك ويشرح السبب.",
        },
        {
          q: "هل طلب رأي ثانٍ يسيء لجراحي؟",
          a: "لا — في الأورام إنه طبيعي ومحترم. الفريق الجيد يرحّب بالسؤال ويتشارك تقاريرك ليكون الرأي ذا معنى.",
        },
      ],
      guideLinks: ["gi"],
      ctaTitle: "أمام تشخيص وتحتاج رأياً جراحياً واضحاً؟",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر تقرير الخزعة والتصوير — أول ما تحتاجه المراجعة.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری بۆ لابردنی گرێ و شێرپەنجە: چی چاوەڕێ بکەیت، هەنگاو بە هەنگاو",
      metaDescription:
        "نەشتەرگەری ئۆنکۆلۆژی هەنگاوێکە لە رێگایەکی رێکخراودا — دیاریکردنەوە، هەڵسەنگاندنی قورسی، پێداچوونەوەی تیم، پاشان چارەسەر. تێگەیشتنی هەر هەنگاوێک و ئەو پرسیارانەی شایانی پرسیارن. لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "نەشتەرگەری بۆ لابردنی گرێ و شێرپەنجە — رێگاکە بەڕاستی چۆنە؟",
      dek: "هیچ کەس نابێت نەشتەرگەری بۆ لابردنی گرێ و شێرپەنجە وەک تەمەنێکی تاریک ببینێت. رێگاکە رێکخراوە — دیاریکردنەوە، هەڵسەنگاندنی قورسی، پێداچوونەوەی تیم، چارەسەر — و ناسینەوەی نەخشەکە ترسی گەشتەکە کەم دەکاتەوە.",
      sections: [
        {
          h2: "یەکەم: دڵنیایی، نە گومانکردن",
          paras: [
            "چارەسەری شێرپەنجە هەرگیز لەسەر گومانی تاکە دەست ناکات. بە دیاریکردنەوەی بافت — بایۆپسی کە لە لایەن پسپۆری نەخۆشییەوە دەخوێندرێتەوە — و بە هەڵسەنگاندنی قورسی (staging) دەست پێدەکات: وێنەبرداری و تاقیکردنەوەکانی نەخشی چەندی قورسی نەخۆشییەکە دەکەن. بازنەکردنەوەی ئەم هەنگاوانە خێرایی نییە؛ گومانکردنە بە تیشکی نەشتەرگەرییە.",
            "بۆیە «باشتر یەکەم نەشتەرگەری بکەین و بینین» بە نایابی وەڵامی راستە لە پاراستنی مۆدێرنی شێرپەنجەدا. ئەو نەشتەرگەرییەی بۆ پلەی دووەم گونجاوە بۆ پلەی چوارەم هەڵە دەبێت — نەخشەکە پێش گەشتەکە.",
          ],
        },
        {
          h2: "دووەم: تیمەکە، نە بۆچۆنێکی تاکە",
          paras: [
            "پاراستنی باشی شێرپەنجە لە پێداچوونەوەی تیمێکی فرە-پسپۆریدا دیاری دەکرێت — نەشتەرگەر، پسپۆری ئۆنکۆلۆژی، پسپۆری تەکنەرۆن، پسپۆری نەخۆشی و هەندێک جار پسپۆری رادیۆتێراپی هەموویان سەیری هەمان دۆخ دەکەن. نەشتەرگەری یەک ئامرازە لە چەند ئامرازێکدا: کێمیاتێراپی، رادیۆتێراپی، چارەسەری ئامرازی و پاراستنی بەرگری، و تێکەڵەکانی ئەمانە.",
            "کاری پسپۆری نەشتەرگەری ئۆنکۆلۆژی ئەوەیە کە بە وردی بزانێت کەی نەشتەرگەری ئامرازی گونجاوە — و کەی چارەسەرێکی تر دەبێت یەکەم بێت، یان لە جیاتی. شایانی ئەوەیت کە هۆکارەکە ببیستیت، نە تەنها بڕیارەکە.",
          ],
        },
        {
          h2: "ئەوەی نەشتەرگەرییەکە ئامانجی دەکات",
          paras: [
            "نەشتەرگەری ئۆنکۆلۆژی ئامانجی لەسەر لابردنی تەواوی شێرپەنجەکەیە لەگەڵ لێواری پاراستووی بافتی تەندروست، و پشکنینی ئەو رژێنەکانی لیمفاوی گرنگەکان بۆ پلەبەندی و رێکخستن. لە هەندێک شێرپەنجەدا نەشتەرگەری یەکەمە؛ لە تردا چارەسەر شێرپەنجەکە بچووک دەکاتەوە پێش نەشتەرگەری — هەردووک پلانی بیرکراون.",
            "تەکنیکەکانی لاپرۆسکۆپ (کلیلچی) بۆ زۆربەی شێرپەنجەکان بەکاردێن کە بەڵگە پشتگیریان دەکات؛ نەشتەرگەری بە شێوازی کرانەوە کاتێک پاراستنتر یان تەواترتر بێت. شێوازەکە شوێنی بەڵگە و نەخۆشی تۆ دەکەوێت — نە ئادەت.",
          ],
        },
        {
          h2: "پرسیارە شایانی پرسیار پێش نەشتەرگەری",
          paras: [
            "دیاریکردنەوە و پلەی راستەقینەی من چییە؟ ئامانجی ئەم نەشتەرگەرییە چییە — چاکبوونەوە، رێکخستن، یان سووککردنەوەی نیشانەکان؟ هەڵبژاردنە تر چین، و بۆ نەشتەرگەری یەکەم؟ ئایا دوای نەشتەرگەری چارەسەری تر پێویستم پێیەتی؟ ئەو هەڕەشە تایبەتانەی لە دۆخی مندا چین؟",
            "وەڵامەکان تۆمار بکە. کەسێک لەگەڵت ببهێنە. بۆچۆنی دووەم لە ئۆنکۆلۆژیدا ئاسایی و پێشغەمە — تیمێکی باش پێشوازی لێ دەکات.",
          ],
        },
        {
          h2: "دوای نەشتەرگەری: پلانەکە بەردەوامە",
          paras: [
            "راپۆرتی نەخۆشیی بافتی لابراو پلەکە روونتر دەکاتەوە و ئەوەی داهاتوو رێنمایی دەکات — هەندێک جار هیچ زیاتر، هەندێک جار چارەسەری یاریدەدەر. رێکخستنی شوێنکەوتن بۆ ئەوەیە کێشەکان زوو ببینرێنەوە؛ پابەندبوونیان بەشێکە لە چارەسەرەکە.",
            "چاکبوونەوە تایبەتییە: خواردن، چالاکی، پاراستنی برین و راپۆرتکردنی راستەقینەی نیشانەکان. تیمەکەت لە ئاگری نوێ، کەمبوونی وزن، گرێ یان خوێنڕەکەن ئاگادار بکە — راپۆرتی زوو هەرگیز زۆرکردن نییە.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا دیاریکردنەوەی شێرپەنجە هەمیشە واتای نەشتەرگەرییە؟",
          a: "نەخێر. هەندێک شێرپەنجە یەکەم بە کێمیاتێراپی یان رادیۆتێراپی یان چارەسەری تر چارەسەر دەکرێن، لەگەڵ نەشتەرگەری پێش یان دوای. زنجیرەکە دیاریکردنەوە و پلە و پێداچوونەوەی تیم دیاری دەکەن.",
        },
        {
          q: "هەڵسەنگاندنی قورسی (staging) بەڕاستی چی دەگۆڕێت؟",
          a: "هەموو شتێک. پلەکە دیاری دەکات ئایا نەشتەرگەری پێشکەش دەکرێت، چەند گەورە دەبێت، و چی چارەسەری زیاتر پێویستە. بۆیە بایۆپسی و وێنەبرداری پێش هەر نەشتەرگەرییەک دێن.",
        },
        {
          q: "ئایا نەشتەرگەری شێرپەنجەی کلیلچی هەمان تەواتری بە شێوازی کرانەوەی هەیە؟",
          a: "بۆ زۆربەی شێرپەنجەکانی بەڵگە پشتگیریان دەکات، بەڵێ — هەمان بنەمای ئۆنکۆلۆژی شوێن دەکرێن. لەوانەیە بە شێوازی کرانەوە پاراستنتر یان تەواترتر بێت، نەشتەرگەرەکەت دەبێت ئەوە بڵێت و هۆکار بگێڕێتەوە.",
        },
        {
          q: "ئایا داواکردنی بۆچۆنی دووەم ناڕەزایی نەشتەرگەرەکەم دروست دەکات؟",
          a: "نەخێر — لە ئۆنکۆلۆژیدا ئاسایی و پێشغەمە. تیمێکی باش پێشوازی لە پرسیارەکە دەکات و راپۆرتەکانت هاوبەش دەکات بۆ ئەوەی بۆچۆنەکە بەتەواوی بێت.",
        },
      ],
      guideLinks: ["gi"],
      ctaTitle: "لە بەرامبەری دیاریکردنەوەیەکیت و پێویستت بە بۆچۆنێکی روونی نەشتەرگەرییە؟",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. راپۆرتی بایۆپسی و وێنەبرداریت بهێنە — یەکەم شتێکی پێداچوونەوەکە پێویستی پێیەتی.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── POST 11 ───────────────────────────
  {
    slug: "acid-reflux-when-to-consider-surgery",
    publishedOn: "2026-12-25",
    service: "gi",
    en: {
      metaTitle: "Acid Reflux: When to Consider Surgery",
      metaDescription:
        "Reflux surgery is not for every heartburn — it is for a specific, well-assessed group. Understand who qualifies, what fundoplication does, and the warning signs that need a scope first. From Dr. Harman's practice in Erbil.",
      title: "Acid reflux — when is surgery actually on the table?",
      dek: "Most reflux is managed with habits and medication. Surgery solves a mechanical problem — and knowing who has one is the whole question.",
      sections: [
        {
          h2: "What reflux really is",
          paras: [
            "In reflux (GERD), stomach acid and contents flow back into the oesophagus because the barrier at the junction — the lower oesophageal sphincter, sometimes with a hiatal hernia — is not doing its job. The result is heartburn, regurgitation, cough, throat symptoms or disturbed sleep.",
            "A hiatal hernia — part of the stomach sliding upward through the diaphragm — is a common partner of reflux. It is anatomy, not a lifestyle failure, and it explains why some patients need more than tablets.",
          ],
        },
        {
          h2: "Chest pain first: the heart must be excluded",
          paras: [
            "Any new or changing chest pain is assessed for heart causes first — reflux is a diagnosis of exclusion for chest pain, not the default. Only when cardiac causes are reasonably excluded does reflux-focused assessment begin.",
            "This order is not cautious bureaucracy; heart attacks can mimic reflux perfectly. Get the dangerous diagnosis excluded before treating the annoying one.",
          ],
        },
        {
          h2: "The stepwise treatment path",
          paras: [
            "Step one: meal timing and size, weight, smoking, alcohol, late-night eating, raising the head of the bed, and trigger foods. Step two: medication — proton-pump inhibitors, often for a defined course with a planned review, not an open-ended subscription.",
            "A gastroscopy (endoscopy) is advised for warning signs, for long-standing symptoms, or before any surgical talk — it grades the damage and rules out other disease.",
          ],
        },
        {
          h2: "Who genuinely qualifies for surgery",
          paras: [
            "Surgery is considered when well-documented reflux needs long-term medication you would rather not take for life, when a large hiatal hernia drives the symptoms, when regurgitation dominates despite treatment, or when complications of reflux are present. It is a repair of the mechanical barrier — usually a fundoplication, increasingly done keyhole.",
            "It is not a cure-all for every sour stomach, and it is not cosmetic: the decision follows objective testing — endoscopy, pH monitoring or equivalent, and motility studies when needed.",
          ],
        },
        {
          h2: "Warning signs that need a scope first",
          paras: [
            "Difficulty or pain swallowing, unintentional weight loss, anaemia, vomiting blood, black stools, or new symptoms after the age of fifty with risk factors — any of these means endoscopy before any other plan.",
            "After anti-reflux surgery, persistent vomiting, severe pain, inability to swallow liquids, or fever need urgent review — rare, but time-critical.",
          ],
        },
      ],
      faqs: [
        {
          q: "Can reflux be cured without surgery?",
          a: "Many patients are fully controlled with habits and medication, and some can step down treatment under supervision. Surgery exists for the mechanical group — documented reflux with a reason the barrier needs repair.",
        },
        {
          q: "What is fundoplication?",
          a: "An operation that reinforces the anti-reflux barrier, usually using the upper stomach, often alongside hiatal hernia repair. It is commonly done keyhole, and it addresses anatomy rather than acid itself.",
        },
        {
          q: "Do I need an endoscopy before surgery?",
          a: "Yes — surgery is never planned before the oesophagus and stomach have been examined. Endoscopy grades the damage and excludes other disease; it is the map for the decision.",
        },
        {
          q: "Will I stop all medication after surgery?",
          a: "Most patients no longer need daily acid medication afterwards, but the goal is controlling reflux with the least treatment — your surgeon sets expectations honestly for your specific case.",
        },
      ],
      guideLinks: ["hiatal-hernia", "gi"],
      ctaTitle: "Reflux that rules your day deserves a real assessment",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring any previous endoscopy reports and your medication list.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "الارتجاع المعدي المريئي: متى تفكر في الجراحة؟",
      metaDescription:
        "جراحة الارتجاع ليست لكل حموضة — بل لمجموعة محددة جيداً التقييم. تعرّف على المؤهلين، وما تفعله عملية الفندوبيكشن، وعلامات الإنذار التي تحتاج تنظيراً أولاً. من ممارسة د. هرمان في أربيل.",
      title: "الارتجاع — متى تكون الجراحة على الطاولة فعلاً؟",
      dek: "معظم الارتجاع يُدار بالعادات والدواء. الجراحة تصلح مشكلة ميكانيكية — ومعرفة من لديه مشكلة كهذه هو السؤال كله.",
      sections: [
        {
          h2: "ما هو الارتجاع فعلاً",
          paras: [
            "في الارتجاع (GERD)، يرتد حمض المعدة ومحتوياتها إلى المريء لأن الحاجز عند الوصلة — العضلة العاصرة السفلية للمريء، وأحياناً مع فتق حجابي — يؤدي عمله. النتيجة حموضة، ارتجاع، سعال، أعراض حلقية أو نوم مضطرب.",
            "الفتق الحجابي — انزلاق جزء من المعدة لأعلى عبر الحجاب الحاجز — شريك شائع للارتجاع. إنه تشريح، لا فشل أسلوب حياة، ويشرح لماذا يحتاج بعض المرضى أكثر من أقراص.",
          ],
        },
        {
          h2: "ألم الصدر أولاً: يجب استبعاد القلب",
          paras: [
            "كل ألم صدر جديد أو متغير يُقيَّم لأسباب القلب أولاً — الارتجاع تشخيص استبعادي لألم الصدر، ليس الافتراضي. وفقط بعد استبعاد أسباب القلب بشكل معقول يبدأ التقييم الموجّه للارتجاع.",
            "هذا الترتيب ليس بيروقراطية حذرة؛ النوبات القلبية قد تحاكي الارتجاع تماماً. استبعد التشخيص الخطير قبل علاج المزعج.",
          ],
        },
        {
          h2: "مسار العلاج التدريجي",
          paras: [
            "الخطوة الأولى: توقيت وحجم الوجبات، الوزن، التدخين، الكحول، الأكل المتأخر، رفع رأس السرير، والأطعمة المحفزة. الخطوة الثانية: الدواء — مثبطات مضخة البروتون، غالباً لدورة محددة مع مراجعة مخططة، لا وصفة مفتوحة.",
            "يُنصح بالتنظير قبل أي حديث جراحي، للأعراض الإنذارية، أو للأعراض طويلة الأمد — يُقيّم الضرر ويستبعد أمراضاً أخرى.",
          ],
        },
        {
          h2: "من يتأهل فعلاً للجراحة",
          paras: [
            "تُفكَّر الجراحة عندما يحتاج ارتجاع موثّق جيداً دواءً طويلاً تفضل عدم تناوله مدى الحياة، أو عندما يحرك فتق حجابي كبير الأعراض، أو عندما يهيمن الارتجاع الظاهري رغم العلاج، أو عند وجود مضاعفات. إنها إصلاح الحاجز الميكانيكي — عادةً فندوبيكشن، وأكثر فأكثر بالمنظار.",
            "ليست علاجاً سحرياً لكل معدة حامضة، وليست تجميلية: القرار يتبع فحوصات موضوعية — تنظير، مراقبة الحموضة أو ما يعادلها، ودراسات الحركة عند الحاجة.",
          ],
        },
        {
          h2: "علامات إنذار تحتاج تنظيراً أولاً",
          paras: [
            "صعوبة أو ألم في البلع، فقدان وزن غير مقصود، فقر دم، قيء بدمي، براز أسود، أو أعراض جديدة بعد الخمسين مع عوامل خطر — أي منها يعني التنظير قبل أي خطة أخرى.",
            "بعد جراحة مضاد الارتجاع، القيء المستمر، ألم شديد، عدم القدرة على بلع السوائل، أو الحمى تحتاج مراجعة عاجلة — نادرة، لكنها حرجة زمنياً.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل يمكن شفاء الارتجاع دون جراحة؟",
          a: "كثير من المرضى يُسيطَر عليهم بالكامل بالعادات والدواء، وبعضهم يمكنه تقليل العلاج تحت الإشراف. الجراحة موجودة للمجموعة الميكانيكية — ارتجاع موثّق بسبب الحاجز يحتاج إصلاحاً.",
        },
        {
          q: "ما هي عملية الفندوبيكشن؟",
          a: "عملية تقوي الحاجز المضاد للارتجاع، عادةً باستخدام أعلى المعدة، غالباً مع إصلاح الفتق الحجابي. تُجرى عادةً بالمنظار، وتعالج التشريح وليس الحمض نفسه.",
        },
        {
          q: "هل أحتاج تنظيراً قبل الجراحة؟",
          a: "نعم — لا تُخطَّط جراحة أبداً قبل فحص المريء والمعدة. التنظير يُقيّم الضرر ويستبعد أمراضاً أخرى؛ إنه خريطة القرار.",
        },
        {
          q: "هل أتوقف عن كل الدواء بعد الجراحة؟",
          a: "معظم المرضى لم يعودوا يحتاجون دواء الحمض اليومي بعدها، لكن الهدف هو السيطرة على الارتجاع بأقل علاج — جراحك يضع التوقعات بصدق لحالتك.",
        },
      ],
      guideLinks: ["hiatal-hernia", "gi"],
      ctaTitle: "ارتجاع يحكم يومك يستحق تقييماً حقيقياً",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر أي تقارير تنظير سابقة وقائمة أدويك.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "گەڕانەوەی ترشەلۆکی گەدە: کەی نەشتەرگەری بیر بکەیتەوە",
      metaDescription:
        "نەشتەرگەری گەڕانەوەی ترشەلۆکی گەدە بۆ هەموو ترشێتی لە دەمدا نییە — بۆ کۆمەڵێکی دیاریکراوی چاک هەڵسەنێندراوە. تێبگە کە گونجاون، فندۆپلیکەیشن چی دەکات، و ئەو نیشانە ئاگادارییانەی یەکەم ئەندۆسکۆپی دەوێن. لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "گەڕانەوەی ترشەلۆکی گەدە — کەی نەشتەرگەری لەسەر مێزەیە؟",
      dek: "زۆربەی گەڕانەوەی ترشەلۆکی گەدە بە ئادەتەکان و دەرمان رێبەری دەکرێت. نەشتەرگەری کێشەیەکی مەکانیکی چارەسەر دەکات — و زانیاری کەسی کێشەیەکی وەک ئەوی هەیە هەمووی پرسیارەکەیە.",
      sections: [
        {
          h2: "گەڕانەوەی ترشەلۆکی گەدە بەڕاستی چییە",
          paras: [
            "لە گەڕانەوەی ترشەلۆکی گەدەدا (GERD)، ترشەی گەدە و ناوەڕۆکەکانی بۆ دەرگای خواردنەوە دەگەڕێنەوە چونکە ئەو پاراستنەی لە پەیواندیدایە — عضەلی داخکەرە خوارەوەی دەرگای خواردن، هەندێک جار لەگەڵ فتقی ناوپەنچک — کارەکەی ناکات. ئەنجامەکە ترشێتی لە دەمدا، گەڕانەوەی ترشەلۆکی گەدە، کۆکردنەوە، نیشانەکانی حەنجەرە یان خەوی پریشانە.",
            "فتقی ناوپەنچک — بەشێک لە گەدە کە بەهۆی ناوپەنچکەکەوە بەرز دەچێتە سەرەوە — هاوبەشی باوی گەڕانەوەی ترشەلۆکی گەدەە. نەخۆشییەکی نەخۆشی لای نییە، و واتای ئەوەیە بۆچی هەندێک نەخۆش زیاتر لە تابلێت دەوێن.",
          ],
        },
        {
          h2: "ژانی سنگ یەکەم: دڵ دەبێت لادەبرێت",
          paras: [
            "هەر ژانی سنگێکی نوێ یان بەدەستگۆڕ یەکەم بۆ هۆکاری دڵی هەڵسەنگاندن دەکرێت — گەڕانەوەی ترشەلۆکی گەدە دیاریکردنەوەی لادانە بۆ ژانی سنگە، نە ئەوی دیاریکراوە. تەنها دوای ئەوەی هۆکاری دڵ بە شێوەیەکی گونجاو لادەخرێت، هەڵسەنگاندنی تایبەت بە گەڕانەوەی ترشەلۆکی گەدە دەست پێدەکات.",
            "ئەم ریزە نە فۆرمالیستییەتی وردە؛ هەڕارەی دڵ دەتوانن بە تەواوی وەک گەڕانەوەی ترشەلۆکی گەدە دیاریکردنەوە بکەن. یەکەم دیاریکردنەوەی مەترسیدار لادەبە، پاشان ئەو بی ازارەکە.",
          ],
        },
        {
          h2: "رێگای چارەسەری هەنگاو-بە-هەنگاو",
          paras: [
            "هەنگاوی یەکەم: کات و قەبارەی خواردنەوە، وزن، چەکان، کحول، خواردنەوەی شەوانەی دوایە، بەرزکردنەوەی سەری جەخت، و خواردنە محرکەکان. هەنگاوی دووەم: دەرمان — دەرمانی پمپی ترشە (proton-pump inhibitors)، زۆرجار بۆ ماوەیەکی دیاریکراو لەگەڵ پێداچوونەوەیەکی پلانکراو، نە بەردەوامی بێ کۆتایی.",
            "ئەندۆسکۆپی بۆ نیشانە ئاگادارییەکان پێشنیار دەکرێت، بۆ نیشانەی ماوەی درێژ، یان پێش هەر قسەی نەشتەرگەرییەک — زیانەکە پلە دەکات و نەخۆشی تر لادەبات.",
          ],
        },
        {
          h2: "کە بەڕاستی گونجای نەشتەرگەرییە",
          paras: [
            "نەشتەرگەری کاتێک بیر دەکرێتەوە کە گەڕانەوەی ترشەلۆکی گەدەی چاک تۆمارکراو پێویستی بە دەرمانی درێژخایەن هەبێت کە ناتەوێت بۆ ژیان بخۆیت، یان کاتێک فتقی ناوپەنچکی گەورە نیشانەکان دەکات، یان کاتێک گەڕانەوەی ترشەلۆکی گەدە لە سەرەوەی ترشەکە دەدەمێنێت، یان کاتێک کێشەی لەناوچوونی گەڕانەوەی ترشەلۆکی گەدە هەبێت. چاککردنەوەی پاراستنی مەکانیکییە — زۆرجار فندۆپلیکەیشن، زیاتر بە کلیلچی ئەنجام دەدرێت.",
            "نە چارەسەری هەموو شتی بۆ هەموو گەدەی ترش نییە، و نە ئاسایییە: بڕیارەکە شوێنی تاقیکردنەوەی ئوبژێکتیڤ دەکەوێت — ئەندۆسکۆپی، چاودێری pH یان هاوتا، و لێکۆڵینەوەی جوڵانی گەدە کاتێک پێویست بێت.",
          ],
        },
        {
          h2: "نیشانە ئاگادارییەکانی یەکەم ئەندۆسکۆپی دەوێن",
          paras: [
            "ئاستنگی یان ژانی لە خواردنەوەدا، کەمبوونی وزنی بێ ویست، کەمی خوێن، رشانەوە لەگەڵ خوێن، پیسایی رەنگ کال، یان نیشانەی نوێ دوای تەمەنی پەنجاه ساڵ لەگەڵ ئامرازەکانی مەترسی — هەر یەکێکیان واتای ئەندۆسکۆپی پێش هەر پلانێکی ترە.",
            "دوای نەشتەرگەری دژی گەڕانەوەی ترشەلۆکی گەدە، رشانەوەی بەردەوام، ژانی توند، نەتوانین لە شتە خواردنەوە، یان تا پێویستیان بە پێداچوونەوەی خێرا هەیە — نایابن، بەڵام کات-گرنگن.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا گەڕانەوەی ترشەلۆکی گەدە بێ نەشتەرگەری چاک دەبێتەوە؟",
          a: "زۆربەی نەخۆشان بە تەواوی بە ئادەتەکان و دەرمان رێکخراون، و هەندێک دەتوانن لە ژێر چاودێریدا دەرمان کەم بکەنەوە. نەشتەرگەری هەیە بۆ کۆمەڵی مەکانیکی — گەڕانەوەی ترشەلۆکی گەدەی تۆمارکراو لەگەڵ هۆکارێکی بۆ ئەوەی پاراستنەکە پێویستی بە چاککردنەوە.",
        },
        {
          q: "فندۆپلیکەیشن چییە؟",
          a: "نەشتەرگەرییەکی بەهێزکردنەوەی پاراستنی دژی گەڕانەوەی ترشەلۆکی گەدەە، زۆرجار بە بەکارهێنانی سەرەوەی گەدە، زۆرجار لەگەڵ چاککردنەوەی فتقی ناوپەنچک. زۆرجار بە کلیلچی ئەنجام دەدرێت، و نەخۆشی لای نەک ترشەکە چارەسەر دەکات.",
        },
        {
          q: "ئایا پێش نەشتەرگەری ئەندۆسکۆپیم پێویستە؟",
          a: "بەڵێ — هەرگیز نەشتەرگەری پلان ناکرێت پێش ئەوەی دەرگای خواردن و گەدە پشکنین بکرێنەوە. ئەندۆسکۆپی زیانەکە هەڵسەنگاندن دەکات و نەخۆشی تر لادەبات — نەخشەی بڕیارەکەیە.",
        },
        {
          q: "ئایا دوای نەشتەرگەری هەموو دەرمانەکان دەوەستانم؟",
          a: "زۆربەی نەخۆشان دوای ئەوە دەرمانی ترشەی رۆژانەیان پێویست نییە، بەڵام ئامانج رێکخستنی گەڕانەوەی ترشەلۆکی گەدەە بە کەمترین چارەسەر — نەشتەرگەرەکەت چاوەڕوانییەکان بە راستی بۆ دۆخی تایبەتی تۆ دادەنێت.",
        },
      ],
      guideLinks: ["hiatal-hernia", "gi"],
      ctaTitle: "گەڕانەوەی ترشەلۆکی گەدەێکی فەرماندەی رۆژەکەت شایانی هەڵسەنگاندنی راستەقینەیە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. هەر راپۆرتی ئەندۆسکۆپی پێشوو و لیستی دەرمانەکانت بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── POST 12 ───────────────────────────
  {
    slug: "stomach-pain-when-to-worry",
    publishedOn: "2026-12-26",
    service: "gi",
    en: {
      metaTitle: "Stomach Pain: When to Worry (and When Not To)",
      metaDescription:
        "Most stomach pain is minor — but a specific list of signs points to ulcers, blockage or cancer and needs prompt assessment. Know the difference. Clear guidance from Dr. Harman's practice in Erbil.",
      title: "Stomach pain — when is it a warning sign?",
      dek: "Stomach pain is one of the most common complaints — and one of the most varied. The skill is knowing which pattern belongs to which plan.",
      sections: [
        {
          h2: "The common, self-settling kind",
          paras: [
            "Most episodes of upper abdominal pain are functional or dietary: overeating, late meals, gas, spicy or fatty food, stress, or the irritation of painkillers like ibuprofen and aspirin. These settle within days with simple measures and do not need a workup every time.",
            "But 'common' is a statistical statement, not a personal guarantee. The pattern, duration and the warning signs below are what tell your case apart from the average one.",
          ],
        },
        {
          h2: "The warning pattern: assessment, not waiting",
          paras: [
            "Prompt assessment is warranted when pain keeps returning for more than a few weeks, wakes you at night, is steadily worsening, or is joined by any of: unintentional weight loss, loss of appetite that persists, vomiting that will not settle, difficulty swallowing, a palpable lump, or anaemia on blood tests.",
            "These do not mean cancer — most turn out to be ulcers, inflammation or other treatable conditions — but they do mean the answer should come from an assessment, usually including a gastroscopy, not from another bottle of antacids.",
          ],
        },
        {
          h2: "Ulcers and the role of endoscopy",
          paras: [
            "Peptic ulcers — breaks in the stomach or duodenal lining — are the most common serious cause of recurring pain, driven mostly by H. pylori infection and painkiller use. They are diagnosed by endoscopy and treated by medication plus eradicating the infection; surgery is reserved for complications.",
            "A gastroscopy is a short day-case test under sedation that looks directly at the lining, takes small samples, and gives a definitive answer — it is the single most useful step when the pattern is worrying.",
          ],
        },
        {
          h2: "When it is an emergency",
          paras: [
            "Go to the emergency department now for: severe pain with a rigid, board-like abdomen; vomiting blood; black tarry stools; pain with fainting or confusion; a sudden tearing pain through to the back; or pain with fever and jaundice.",
            "These can signal perforation, bleeding ulcer, pancreatitis or blocked bile duct — all time-critical. Do not wait for a clinic appointment.",
          ],
        },
        {
          h2: "What to bring to the assessment",
          paras: [
            "A two-week pain diary (when it comes, relation to meals and night), your medication list — painkillers and blood thinners especially — previous endoscopy or ultrasound reports, and family history of ulcers or stomach cancer.",
            "The assessment should end with a clear statement: a likely cause with a treatment plan, one specific test that will decide, or an emergency referral. Anything vague deserves a second question.",
          ],
        },
      ],
      faqs: [
        {
          q: "How do I know my stomach pain is not serious?",
          a: "Pain that settles with simple measures, comes with meals or hunger, and carries no warning signs is usually minor. Returning pain over weeks, night pain, weight loss, swallowing difficulty or vomiting blood need assessment.",
        },
        {
          q: "Do I need a gastroscopy for stomach pain?",
          a: "Not for every episode — but for pain that keeps returning, carries warning signs, or persists after proper treatment, a gastroscopy is the test that gives the definitive answer.",
        },
        {
          q: "Are stomach ulcers dangerous?",
          a: "They are treatable and usually curable — but untreated they can bleed, perforate or block. That is why recurring pain gets assessed instead of repeatedly self-treated.",
        },
        {
          q: "Can stress alone cause this much pain?",
          a: "Stress genuinely worsens gut sensitivity and acid, but it is a diagnosis of exclusion — physical causes, including ulcers, should be assessed before everything is attributed to stress.",
        },
      ],
      guideLinks: ["gi", "hiatal-hernia"],
      ctaTitle: "Pain that keeps coming back deserves an answer",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any previous reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "ألم المعدة: متى تقلق (ومتى لا)",
      metaDescription:
        "معظم ألم المعدة بسيط — لكن قائمة محددة من العلامات تشير إلى تقرحات أو انسداد أو سرطان وتحتاج تقييماً عاجلاً. اعرف الفرق. إرشادات واضحة من ممارسة د. هرمان في أربيل.",
      title: "ألم المعدة — متى يكون علامة إنذار؟",
      dek: "ألم المعدة من أكثر الشكاوى شيوعاً — وأكثرها تنوعاً. المهارة هي معرفة أي نمط ينتمي لأي خطة.",
      sections: [
        {
          h2: "النوع الشائع الذي يهدأ من تلقاء نفسه",
          paras: [
            "معظم نوبات الألم أعلى البطن وظيفية أو غذائية: الإفراط في الأكل، وجبات متأخرة، غازات، طعام حار أو دهني، إجهاد، أو تهيج من مسكنات مثل الإيبوبروفين والأسبرين. تهدأ خلال أيام بتدابير بسيطة ولا تحتاج فحوصات في كل مرة.",
            "لكن «الشائع» بيان إحصائي، لا ضمان شخصي. النمط والمدة وعلامات الإنذار أدناه هي ما يميّز حالتك عن المتوسطة.",
          ],
        },
        {
          h2: "نمط الإنذار: تقييم لا انتظار",
          paras: [
            "التقييم العاجل مستحق عندما يستمر الألم بالعودة أكثر من بضعة أسابيع، أو يوقظك ليلاً، أو يزداد ثباتاً، أو يرافقه أي من: فقدان وزن غير مقصود، فقدان شهية مستمر، قيء لا يهدأ، صعوبة بلع، كتلة ملموسة، أو فقر دم في التحاليل.",
            "هذه لا تعني سرطاناً — معظمها يظهر تقرحات أو التهابات أو حالات قابلة للعلاج الأخرى — لكنها تعني أن الإجابة يجب أن تأتي من تقييم، عادةً يتضمن تنظيراً، لا من زجاجة أخرى من مضادات الحموضة.",
          ],
        },
        {
          h2: "التقرحات ودور التنظير",
          paras: [
            "قرحة المعدة والاثني عشر — انكسارات في بطانة المعدة أو الاثني عشر — هي السبب الجدي الأكثر شيوعاً للألم المتكرر، مدفوعة غالباً بعدوى جرثومة المعدة واستخدام المسكنات. تُشخَّص بالتنظير وتُعالج بالدواء مع القضاء على العدوى؛ والجراحة محجوزة للمضاعفات.",
            "تنظير المعدة فحص قصير في اليوم ذاته تحت التخدير ينظر مباشرة إلى البطانة، ويأخذ عينات صغيرة، ويعطي إجابة حاسمة — إنه الخطوة الأكثر فائدة عندما يكون النمط مقلقاً.",
          ],
        },
        {
          h2: "متى يكون طوارئ",
          paras: [
            "توجّه إلى قسم الطوارئ الآن عند: ألم شديد مع بطن مشدود صلب كاللوح؛ قيء بدمي؛ براز أسود قاريّ؛ ألم مع إغماء أو تخليط؛ ألم مفاجئ تمدّد للخلف؛ أو ألم مع حمى ويرقان.",
            "قد تشير إلى انثقاب، نزف تقرح، التهاب بنكرياس أو قناة صفراوية مسدودة — جميعها حرجة زمنياً. لا تنتظر موعد العيادة.",
          ],
        },
        {
          h2: "ماذا تحضر إلى التقييم",
          paras: [
            "يوميات ألم لأسبوعين (متى يأتي، صلته بالوجبات والليل)، قائمة أدويك — المسكنات ومميعات الدم خصوصاً — تقارير تنظير أو موجات فوق صوتية سابقة، وتاريخ عائلي للتقرحات أو سرطان المعدة.",
            "ينبغي أن ينتهي التقييم ببيان واضح: سبب محتمل مع خطة علاج، فحص محدد واحد يقرر، أو إحالة طوارئ. أي شيء غامض يستحق سؤالاً ثانياً.",
          ],
        },
      ],
      faqs: [
        {
          q: "كيف أعرف أن ألم معدتي ليس جدياً؟",
          a: "الألم الذي يهدأ بتدابير بسيطة، يأتي مع الوجبات أو الجوع، ولا يحمل علامات إنذار عادةً بسيط. الألم العائد لأسابيع، ألم الليل، فقدان الوزن، صعوبة البلع أو القيء الدموي تحتاج تقييماً.",
        },
        {
          q: "هل أحتاج تنظير معدة لألم المعدة؟",
          a: "ليس لكل نوبة — لكن للألم الذي يستمر بالعودة، أو يحمل علامات إنذار، أو يستمر بعد علاج صحيح، التنظير هو الفحص الذي يعطي الإجابة الحاسمة.",
        },
        {
          q: "هل قرحة المعدة خطيرة؟",
          a: "قابلة للعلاج وعادةً قابلة للشفاء — لكنها دون علاج قد تدمي أو تنثقب أو تسد. لهذا الألم المتكرر يُقيَّم بدلاً من معالجة الذات المتكررة.",
        },
        {
          q: "هل التوتر وحده يمكن أن يسبب كل هذا الألم؟",
          a: "التوتر فعلاً يزيد حساسية الأمعاء والحموضة، لكنه تشخيص استبعادي — ينبغي تقييم الأسباب الجسدية، بما فيها التقرحات، قبل إسناد كل شيء للتوتر.",
        },
      ],
      guideLinks: ["gi", "hiatal-hernia"],
      ctaTitle: "ألم يعود مراراً يستحق إجابة",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وأي تقارير سابقة.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "ژانی گەدە: کەی نیگەرانبێت (و کەی نە)",
      metaDescription:
        "زۆربەی ژانی گەدە سووکە — بەڵام لیستیەکی دیاریکراوی نیشانەکان خولکەی گەدە، ئاستنگی یان شێرپەنجە نیشان دەدەن و پێویستیان بە هەڵسەنگاندنی خێرا هەیە. جیاوازییەکە تێبگە. رێنماییی روون لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "ژانی گەدە — کەی نیشانەی ئاگادارییە؟",
      dek: "ژانی گەدە یەکێکە لە باوەکان شکایتەکانە — و یەکێک لە جۆراوژماترینەکان. توانا ئەوەیە کە کام شێواز هاوتای کام پلانە.",
      sections: [
        {
          h2: "ئەو جۆرە باوە خۆی ئارام دەبێتەوە",
          paras: [
            "زۆربەی هەنگاوەکانی ژانی سەرەوەی ناو سک فەنکشنال یان خواردنەوەین: زۆرخواردن، خواردنەوەی دوایە، گاز، خواردنی تیژ یان چەور، تێکەڵبوون، یان ئازاری لە دەرمانە ئاگر داواکانی وەک ibuprofen و aspirin. ئەمانە لە ماوەی چەند رۆژێکدا بە چارەسەرە سادەکان ئارام دەبنەوە و پێویستیان بە تاقیکردنەوەی هەر جارێک نییە.",
            "بەڵام «بەربوون» هەڵسەنگاندنی ئامارییە، نە دڵنیایی کەسی. شێواز، ماوە و ئەو نیشانە ئاگادارییانەی خوارەوە ئەوەیە کە دۆخی تۆ لە ناوەند جیا دەکەنەوە.",
          ],
        },
        {
          h2: "شێوازی ئاگاداری: هەڵسەنگاندن، نە چاوەڕوانی",
          paras: [
            "هەڵسەنگاندنی خێرا گونجاوە کاتێک ژانەکە زیاتر لە چەند هەفتەیەک دووبارە دەبێتەوە، لە شەوانەت لە خەو دەهێنێت، بەردەوام گەرمتر دەبێت، یان لەگەڵ هەر یەکێک لەمانە بێت: کەمبوونی وزنی بێ ویست، بێبرسیی بەردەوام، رشانەوەی نەچێتەوە، ئاستنگی لە خواردنەوەدا، گرێیەکی دەستکرد، یان کەمی خوێن لە تاقیکردنەوەکاندا.",
            "ئەمانە واتای شێرپەنجە ناکەن — زۆربەیان خولکەی گەدە، التهاب یان دۆخە چارەسەرکراوەکانی ترن — بەڵام واتای ئەوەیە کە وەڵامەکە دەبێت لە هەڵسەنگاندنەکەوە بێت، زۆرجار لەخۆگرتنی ئەندۆسکۆپی، نە لە شوشەیەکی تری دەرمانی ترشە.",
          ],
        },
        {
          h2: "خولکەی گەدە و ئەرکی ئەندۆسکۆپی",
          paras: [
            "خولکەی گەدە (peptic ulcer) — شکانی لە پەردەی گەدە یان دواڕێک — باوترین هۆکاری گرنگی ژانی دووبارەبوونەوەیە، زۆربە بە کوژانەوەی H. pylori و بەکارهێنانی دەرمانی ئاگر. بە ئەندۆسکۆپی دیاری دەکرێن و بە دەرمان و سڕینەوەی کوژانەوەکە چارەسەر دەکرێن؛ نەشتەرگەری بۆ کێشەکانی لەناوچوون پارێزراوە.",
            "ئەندۆسکۆپی گەدە تاقیکردنەوەیەکی کورتی هەمان رۆژ لە ژێر ئارامکردنەوەدا کە راستەوخۆ سەیری پەردەکە دەکات، نموونەی بچووک دەگرێت، و وەڵامێکی روون دەدات — تاکە هەنگاوی زۆرترین سوودە کاتێک شێوازەکە نیگەرکەرە.",
          ],
        },
        {
          h2: "کەی داروخانەییە",
          paras: [
            "ئێستا بڕۆ بۆ بەشی داروخانە بۆ: ژانی توند لەگەڵ ناو سکی سەخت و وەک تەخت؛ رشانەوە لەگەڵ خوێن؛ پیسایی رەنگ کال؛ ژانی لەگەڵ لەخۆچوون یان گێژبوون؛ ژانی کەتایی لێدراوی ناکاو تا پشتەوە؛ یان ژانی لەگەڵ تا و زەردبوونی چاو یان پێست.",
            "ئەمانە دەتوانن نیشانەی تێکەڵبوون، خوێنڕەکەنی خولکە، التهابی مێدەپێ یان بۆری زەرداوی ئاستنگیکراو بن — هەموویان کات-گرنگن. چاوەڕێی چاوپێکەوتنی کلینیک مەکە.",
          ],
        },
        {
          h2: "چی بهێنیت بۆ هەڵسەنگاندنەکە",
          paras: [
            "تۆماری ژانی دوو هەفتە (کەی دێت، پەیوەندی لەگەڵ خواردنەوە و شەو)، لیستی دەرمانەکانت — تایبەت بە دەرمانی ئاگر و خوێنڕەکەنکەن — راپۆرتی ئەندۆسکۆپی یان سۆناری پێشوو، و مێژووی خێزانی خولکەی گەدە یان شێرپەنجەی گەدە.",
            "هەڵسەنگاندنەکە دەبێت بە راپۆرتێکی روون بکەوێتەوە: هۆکارێکی گونجاو لەگەڵ پلانی چارەسەر، تاقیکردنەوەیەکی تاکەی دیاریکراو کە بڕیار دەدات، یان ناردنی داروخانەیی. هەر شتێکی ناڕوون شایانی پرسیاری دووەمە.",
          ],
        },
      ],
      faqs: [
        {
          q: "چۆن دەزانم ژانی گەدەم گرنگ نییە؟",
          a: "ژانییەک کە بە چارەسەری سادە ئارام دەبێتەوە، لەگەڵ خواردنەوە یان برسی دێت، و هیچ نیشانە ئاگادارییەکی ناگرێت زۆرجار سووکە. ژانی دووبارەبوونەوەی هەفتەکان، ژانی شەو، کەمبوونی وزن، ئاستنگی لە خواردنەوە یان رشانەوەی خوێن پێویستیان بە هەڵسەنگاندنە.",
        },
        {
          q: "ئایا بۆ ژانی گەدە ئەندۆسکۆپی گەدەم پێویستە؟",
          a: "نە بۆ هەر هەنگاوێک — بەڵام بۆ ژانییەکی دووبارەبوونەوە، یان نیشانە ئاگاداری هەبێت، یان دوای چارەسەری راست وەربنێت، ئەندۆسکۆپی ئەو تاقیکردنەوەیەی وەڵامی روون دەدات.",
        },
        {
          q: "ئایا خولکەی گەدە مەترسیدارە؟",
          a: "چارەسەر دەکرێت و زۆرجار چاک دەبێتەوە — بەڵام بێ چارەسەر دەتوانێت خوێن بڕێت، تێکەڵ بێت یان ئاستنگی بکات. بۆیە ژانی دووبارەبوونەوە هەڵسەنگاندن دەکرێت لە جیاتی چارەسەری خۆ-دووبارە.",
        },
        {
          q: "ئایا تەنها تێکەڵبوون دەتوانێت ئەندازە ژانی دروست بکات؟",
          a: "تێکەڵبوون بەڕاستی هەستی رێگای هەڵمەسین و ترشە زیاد دەکات، بەڵام دیاریکردنەوەی لادانە — هۆکارە لەشییەکان، لەوانەوە خولکەی گەدە، دەبێت پێش ئەوەی هەموو شت بکرێتە تێکەڵبوون هەڵسەنگاندن بکرێن.",
        },
      ],
      guideLinks: ["gi", "hiatal-hernia"],
      ctaTitle: "ژانییەکی دووبارەبوونەوە شایانی وەڵامە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر راپۆرتی پێشوو بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
];
