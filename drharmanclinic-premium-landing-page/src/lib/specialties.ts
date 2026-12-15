import type { ServiceKey } from "./clinic";
import type { ConditionSlug } from "./conditions";
import type { Lang } from "./i18n";

/**
 * Specialty pillar pages (DOMINATION ENGINE Phase 2).
 * Batch 1 (2026-12-15): general-surgery, bariatric-surgery, hernia-surgery,
 * laparoscopic-surgery, colorectal-surgery, thyroid-surgery.
 * Batch 2: upper-gi-surgery, hpb-surgery, oncosurgery, transplant-surgery
 * (Fellow framing only), breast-surgery.
 * AR/CKB copy = MT + human review pending (standing rule) — his verbatim terms
 * and corrections from TRANSLATION-GLOSSARY.md are preserved exactly.
 */

export type SpecialtyCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  credentialNote: string;
  overviewTitle: string;
  overview: string[];
  conditionsTitle: string;
  conditionsLead: string;
  conditions: { name: string; blurb: string; guide?: ConditionSlug }[];
  proceduresTitle: string;
  procedures: { name: string; blurb: string }[];
  whenTitle: string;
  when: string[];
  emergencyNote: string;
  journeyTitle: string;
  journey: string[];
  recoveryTitle: string;
  recovery: string[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  authorityTitle: string;
  authority: string;
  pubNote?: string;
  ctaTitle: string;
  ctaBody: string;
  whatsappPrefill: string;
  disclaimer: string;
};

export type SpecialtyEntry = {
  schemaName: string;
  guides: ConditionSlug[];
  bookService: ServiceKey | null;
  en: SpecialtyCopy;
  ar: SpecialtyCopy;
  ku: SpecialtyCopy;
};

export type SpecialtySlug =
  | "general-surgery"
  | "bariatric-surgery"
  | "hernia-surgery"
  | "laparoscopic-surgery"
  | "colorectal-surgery"
  | "thyroid-surgery";

export const SPEC_SLUGS = [
  "general-surgery",
  "bariatric-surgery",
  "hernia-surgery",
  "laparoscopic-surgery",
  "colorectal-surgery",
  "thyroid-surgery",
] as const satisfies readonly SpecialtySlug[];

export const SPECIALTY_UI: Record<
  Lang,
  {
    backServices: string;
    bookCta: string;
    whatsappCta: string;
    readGuide: string;
    publicationsLink: string;
    privacy: string;
  }
> = {
  en: {
    backServices: "All conditions & surgery",
    bookCta: "Request an appointment",
    whatsappCta: "WhatsApp the clinic",
    readGuide: "Read the patient guide",
    publicationsLink: "See all publications",
    privacy: "Privacy",
  },
  ar: {
    backServices: "كل الحالات والجراحة",
    bookCta: "طلب موعد",
    whatsappCta: "واتساب العيادة",
    readGuide: "اقرأ دليل المريض",
    publicationsLink: "شاهد كل الأبحاث",
    privacy: "الخصوصية",
  },
  ku: {
    backServices: "هەموو نەخۆشییەکان و نەشتەرگەری",
    bookCta: "داواکردنی چاوپێکەوتن",
    whatsappCta: "واتسەپی کلینیک",
    readGuide: "ڕێنمایی نەخۆش بخوێنەرەوە",
    publicationsLink: "هەموو بڵاوکردنەوەکان ببینە",
    privacy: "تایبەتمەندی",
  },
};

export const SPECIALTIES: Record<SpecialtySlug, SpecialtyEntry> = {
  // ─────────────────────────── GENERAL SURGERY ───────────────────────────
  "general-surgery": {
    schemaName: "General Surgery",
    guides: ["gallbladder", "hernia", "wounds", "skin"],
    bookService: null,
    en: {
      metaTitle: "General Surgery in Erbil — Dr. Harman Saber Nanekeli | CMC Hospital",
      metaDescription:
        "General & laparoscopic surgery in Erbil: gallbladder, hernia, appendix, thyroid, breast, wounds and soft-tissue care at CMC Private Hospital. FICMS-GS, FICS. Book a consultation.",
      eyebrow: "Specialty",
      h1: "General Surgery in Erbil",
      lead: "Comprehensive surgical assessment and care — open and keyhole — for the conditions most often treated by a general surgeon, at CMC Private Hospital on Koya Street.",
      credentialNote: "FICMS-GS (Iraqi Board, 2016) · FICS · FMAS · DMAS · 15+ years · former Head of Surgical Departments, CMC",
      overviewTitle: "What a general surgeon does",
      overview: [
        "General surgery covers a wide range of conditions of the abdomen, skin and soft tissues: gallbladder disease, hernias, appendicitis, thyroid and breast problems, anal conditions, wounds and lumps. The first step is always assessment — understanding your symptoms, examining you, and arranging the tests that actually answer the question.",
        "Dr. Harman Saber Nanekeli is an Iraqi Board-certified general and laparoscopic surgeon (FICMS-GS, 2016) and a Fellow of the International College of Surgeons (FICS), with more than 15 years of experience and a term as Head of Surgical Departments at CMC Private Hospital. Many operations are offered both open and keyhole, and the choice is tailored to your case — not the other way round.",
      ],
      conditionsTitle: "Conditions we assess and treat",
      conditionsLead:
        "Each condition has a patient guide with symptoms, red flags, treatment options and how to prepare. Nothing here is a diagnosis — the clinic assessment decides.",
      conditions: [
        { name: "Gallstones & gallbladder disease", blurb: "Pain after meals, nausea, or complications such as inflammation or a blocked duct.", guide: "gallbladder" },
        { name: "Hernias (groin, navel, abdominal wall)", blurb: "Inguinal, umbilical and incisional hernias — open and laparoscopic repair, with mesh where needed.", guide: "hernia" },
        { name: "Appendicitis", blurb: "Sudden, migrating right-sided abdominal pain with nausea or fever needs urgent assessment.", guide: "gallbladder" },
        { name: "Thyroid & neck lumps", blurb: "Assessment-first: ultrasound and, when indicated, FNA biopsy before any decision.", guide: "thyroid" },
        { name: "Breast lumps & breast conditions", blurb: "Triple assessment — clinical exam, imaging, and biopsy when indicated.", guide: "breast" },
        { name: "Anal conditions", blurb: "Haemorrhoids, fissure, fistula and pilonidal disease — open and laser options.", guide: "colorectal" },
        { name: "Wounds & diabetic foot", blurb: "Cause-first wound care; diabetic foot problems are time-sensitive and reviewed urgently.", guide: "wounds" },
        { name: "Skin & soft-tissue lumps", blurb: "Cysts, lipomas and other lumps — assessment before any removal, with clear histology plans.", guide: "skin" },
      ],
      proceduresTitle: "Procedures performed",
      procedures: [
        { name: "Laparoscopic (keyhole) surgery", blurb: "Smaller scars, less pain and faster return to activity for suitable cases — including cholecystectomy and hernia repair." },
        { name: "Open surgery", blurb: "The right approach for many emergencies and complex cases; sometimes combined with keyhole stages." },
        { name: "Gallbladder removal (cholecystectomy)", blurb: "Elective and emergency, open or laparoscopic, after full assessment." },
        { name: "Hernia repair", blurb: "Open and laparoscopic, using quality-standard mesh (mēsh / shebēkē) where indicated." },
        { name: "Appendicectomy", blurb: "Emergency and interval, open or keyhole." },
        { name: "Minor & soft-tissue procedures", blurb: "Lump and cyst removal, wound procedures and biopsies under local or general anaesthetic as appropriate." },
        { name: "Emergency surgical assessment", blurb: "Acute abdominal pain, infections and red-flag symptoms assessed the same day where possible." },
      ],
      whenTitle: "When to see a surgeon",
      when: [
        "Severe or continuous abdominal pain (especially right upper or right lower abdomen).",
        "A lump in the groin, navel or abdominal wall — or any lump that is growing.",
        "Fever with abdominal pain, vomiting, or shivering.",
        "A wound that is not healing, redness spreading around it, or discharge.",
      ],
      emergencyNote:
        "If you have severe pain, vomiting that will not stop, fainting, confusion, or yellow eyes — go to the nearest emergency department now. Do not wait for a clinic slot.",
      journeyTitle: "Your care journey",
      journey: [
        "Consultation: your symptoms, history and goals — with time to ask questions.",
        "Examination and tests: ultrasound (sonar), blood tests, or further imaging only when they change the decision.",
        "A tailored plan: observation, medical treatment, or surgery — open or keyhole — explained in plain language, with second opinions welcomed.",
      ],
      recoveryTitle: "Recovery & follow-up",
      recovery: [
        "Recovery depends on the procedure and your general health. Most keyhole procedures allow a quicker return to daily activity than open surgery; your surgeon will explain what to expect for your specific case.",
        "You receive clear wound-care instructions and a follow-up appointment. New severe pain, fever, repeated vomiting or wound redness after surgery means contact the clinic or go to the nearest emergency department.",
      ],
      faqTitle: "General surgery — common questions",
      faqs: [
        { q: "What does a general surgeon treat?", a: "Conditions of the abdomen and its organs (gallbladder, appendix, bowel, stomach), hernias, thyroid and breast problems, anal conditions, wounds and soft-tissue lumps — with both open and keyhole techniques." },
        { q: "How do I know if I need surgery?", a: "Surgery is one option, not the default. The decision is based on your symptoms, examination and tests. Many conditions are managed without an operation; when surgery helps, the reasons and alternatives are explained first." },
        { q: "Is keyhole surgery always better?", a: "No — it is better for many suitable cases, but open surgery remains the right choice for others, including some emergencies. Conversion from keyhole to open during an operation is a safety decision, not a failure." },
        { q: "How should I prepare for my appointment?", a: "Bring previous reports, scans and a list of your medications. Note when your symptoms started and what makes them better or worse." },
        { q: "Can I get a second opinion?", a: "Yes. Bring your documents and imaging — an independent assessment is a normal, encouraged part of surgical care." },
      ],
      authorityTitle: "Your surgeon",
      authority:
        "Dr. Harman Saber Nanekeli — MBChB (Hawler Medical University, 2007), FICMS-GS (Iraqi Board in General Surgery, 2016), FICS (International College of Surgeons, 2021), FMAS & DMAS (Minimal Access Surgery, 2023), FGIE (GI Endoscopy, 2023), FLBS (Laparoscopic Bariatric Surgery, 2023). Senior Specialist at CMC Private Hospital, Erbil, and former Head of its Surgical Departments (2017–2018).",
      pubNote:
        "Two peer-reviewed publications — post-thyroidectomy hypocalcemia (DOI 10.67440/ahj.vi.3786) and living-donor renal transplant anatomy (DOI 10.67440/ahj.vi.2664) — with more in progress.",
      ctaTitle: "Book a surgical consultation",
      ctaBody:
        "The clinic receives patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Appointments by the booking form, WhatsApp, or phone.",
      whatsappPrefill: "Hello Dr. Harman, I would like to request a general surgery consultation.",
      disclaimer:
        "This page is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "الجراحة العامة في أربيل — د. هرمان صابر نانكيلي | مستشفى CMC",
      metaDescription:
        "جراحة عامة ومنظار في أربيل: المرارة، الفتق، الزائدة، الغدة الدرقية، الثدي، الجروح وأنسجة الجسم في مستشفى CMC الخاص. البورد العراقي، زمالة الكلية الدولية للجراحين. احجز استشارة.",
      eyebrow: "التخصص",
      h1: "الجراحة العامة في أربيل",
      lead: "تقييم جراحي شامل ورعاية — بالجراحة المفتوحة وبالتنظيرية — لأكثر الحالات التي يعالجها الجراح العام، في مستشفى CMC الخاص بشارع كويه.",
      credentialNote: "البورد العراقي في الجراحة العامة (2016) · زمالة الكلية الدولية للجراحين · FMAS · DMAS · أكثر من 15 عاماً · رئيس سابق لأقسام الجراحة في CMC",
      overviewTitle: "ماذا يعالج الجراح العام؟",
      overview: [
        "تشمل الجراحة العامة حالات البطن والجلد والأنسجة الرخوة: مرارة، فتق، التهاب زائدة، مشاكل الغدة الدرقية والثدي، أمراض الشرج، الجروح والكتل. الخطوة الأولى دائماً هي التقييم — فهم أعراضك وفحصك وطلب الفحوصات التي تجيب على السؤال فعلاً.",
        "الدكتور هرمان صابر نانكيلي جراح عام وجراح منظار معتمد بالبورد العراقي (2016) وزميل الكلية الدولية للجراحين، بأكثر من 15 عاماً من الخبرة، وترأس أقسام الجراحة في مستشفى CMC. تُجرى كثير من العمليات بالتنظيرية أو بالمفتوحة، والاختيار يُصاغ حسب حالتك.",
      ],
      conditionsTitle: "الحالات التي نقيمها ونعالجها",
      conditionsLead:
        "لكل حالة دليل مريض يشرح الأعراض وعلامات الخطر وخيارات العلاج والتحضير. لا شيء هنا تشخيص — التقييم في العيادة هو ما يقرر.",
      conditions: [
        { name: "حصوات المرارة وأمراضها", blurb: "ألم بعد الأكل، أو غثيان، أو مضاعفات كالالتهاب أو انسداد القناة الصفراوية.", guide: "gallbladder" },
        { name: "الفتق (الإربي، السري، جدار البطن)", blurb: "إصلاح مفتوح وبالمنظار، مع شبكة (ميش) عند الحاجة وبمعايير جودة.", guide: "hernia" },
        { name: "التهاب الزائدة الدودية", blurb: "ألم مفاجئ في أسفل البطن يميناً مع غثيان أو حمى يستدعي تقييماً عاجلاً.", guide: "gallbladder" },
        { name: "الغدة الدرقية وكتل الرقبة", blurb: "التقييم أولاً: سونار وخزعة بالإبرة الدقيقة عند الحاجة قبل أي قرار.", guide: "thyroid" },
        { name: "كتل الثدي", blurb: "التقييم الثلاثي — فحص سريري وتصوير وخزعة عند الاستطاعة.", guide: "breast" },
        { name: "أمراض الشرج", blurb: "البواسير، الشق، الناسور، الكيسة الشعرية — خيارات تقليدية وبالليزر.", guide: "colorectal" },
        { name: "الجروح وقدم السكري", blurb: "علاج يعالج السبب أولاً؛ مشاكل قدم السكري زمنية وتُراجع عاجلاً.", guide: "wounds" },
        { name: "كتل الجلد والأنسجة الرخوة", blurb: "الكيسات والورم الدهني وغيرها — تقييم قبل الإزالة مع خطة واضحة للتحليل النسيجي.", guide: "skin" },
      ],
      proceduresTitle: "الإجراءات الجراحية",
      procedures: [
        { name: "جراحة المنظار (المفتاحية)", blurb: "ندوب أصغر وألم أقل وعودة أسرع للنشاط للحالات المناسبة." },
        { name: "الجراحة المفتوحة", blurb: "الخيار الصحيح لكثير من الطوارئ والحالات المركبة." },
        { name: "استئصال المرارة", blurb: "اختياري وطوارئ، مفتوح أو بالتنظيرية، بعد تقييم كامل." },
        { name: "إصلاح الفتق", blurb: "مفتوح وبالتنظيرية، باستخدام شبكة (ميش) بمعايير جودة عند الاستطاعة." },
        { name: "استئصال الزائدة", blurb: "طوارئ أو مؤجل، مفتوح أو بالتنظيرية." },
        { name: "إجراءات الأنسجة الرخوة والصغرى", blurb: "إزالة الكتل والكيسات والخزعات بتخدير موضعي أو عام حسب الحالة." },
        { name: "تقييم الطوارئ الجراحية", blurb: "ألم البطن الحاد والالتهابات وأعراض الخطر تُقيَّم في نفس اليوم كلما أمكن." },
      ],
      whenTitle: "متى تراجع الجراح؟",
      when: [
        "ألم شديد أو مستمر في البطن (خصوصاً أعلى اليمين أو أسفل اليمين).",
        "كتلة في أصل الفخذ أو السرة أو جدار البطن — أو أي كتلة تكبر.",
        "حمى مع ألم في البطن أو رشانەوە (تقيؤ) أو لەرزین (رعشة).",
        "جرح لا يلتئم، أو احمرار ينتشر حوله، أو إفرازات.",
      ],
      emergencyNote:
        "إذا كان لديك ألم شديد، أو تقيؤ لا يتوقف، أو إغماء (بێهۆشبوون)، أو ارتباك (گێژبوون)، أو يرقان (اليرقان) — توجه إلى أقرب قسم طوارئ الآن ولا تنتظر موعد العيادة.",
      journeyTitle: "رحلة العلاج",
      journey: [
        "الاستشارة: أعراضك وتاريخك وأهدافك — مع وقت كافٍ للأسئلة.",
        "الفحص والتحاليل: سونار وتحاليل دم أو تصوير إضافي فقط عندما يغير القرار.",
        "خطة مصممة لك: مراقبة أو علاج دوائي أو جراحة — مفتوحة أو بالتنظيرية — مشروحة بلغة بسيطة، والرأي الثاني مرحّب به.",
      ],
      recoveryTitle: "التعافي والمتابعة",
      recovery: [
        "يختلف التعافي حسب الإجراء وصحتك العامة. معظم عمليات المنظار تسمح بعودة أسرع للنشاط من الجراحة المفتوحة، وسيشرح لك جراحك ما تتوقعه لحالتك.",
        "ستحصل على تعليمات واضحة لعناية الجرح وموعد متابعة. ألم شديد جديد أو حمى أو تقيؤ متكرر أو احمرار الجرح بعد العملية يعني الاتصال بالعيادة أو التوجه لأقرب طوارئ.",
      ],
      faqTitle: "أسئلة شائعة — الجراحة العامة",
      faqs: [
        { q: "ماذا يعالج الجراح العام؟", a: "حالات البطن وأعضائه (المرارة، الزائدة، الأمعاء، المعدة)، الفتق، مشاكل الغدة الدرقية والثدي، أمراض الشرج، الجروح وكتل الأنسجة الرخوة — بالتقنيات المفتوحة والتنظيرية." },
        { q: "كيف أعرف أنني أحتاج جراحة؟", a: "الجراحة خيار وليس الافتراض. القرار يعتمد على أعراضك وفحصك وتحاليلك. كثير من الحالات تُعالج بدون عملية؛ وعندما تفيد الجراحة تُشرح الأسباب والبدائل أولاً." },
        { q: "هل المنظار دائماً أفضل؟", a: "لا — هو أفضل لكثير من الحالات المناسبة، لكن الجراحة المفتوحة تبقى الخيار الصحيح لحالات أخرى. التحويل من المنظار إلى المفتوح أثناء العملية قرار سلامة وليس فشلاً." },
        { q: "كيف أستعد للموعد؟", a: "أحضر التقارير السابقة والأشعة وقائمة أدويتك. دوّن متى بدأت الأعراض وما الذي يحسّنها أو يزيد عليها." },
        { q: "هل يمكنني الحصول على رأي ثانٍ؟", a: "نعم. أحضر مستنداتك وأشعتك — التقييم المستقل جزء طبيعي ومشجَع من الرعاية الجراحية." },
      ],
      authorityTitle: "الجراح الخاص بك",
      authority:
        "الدكتور هرمان صابر نانكيلي — بكالوريوس طب وجراحة (جامعة هولير، 2007)، البورد العراقي في الجراحة العامة (2016)، زمالة الكلية الدولية للجراحين (2021)، FMAS و DMAS (الجراحة بالحد الأدنى للدخول، 2023)، FGIE (تنظير الجهاز الهضمي، 2023)، FLBS (جراحة السمنة بالمنظار، 2023). أخصائي أول في مستشفى CMC الخاص، أربيل، ورئيس سابق لأقسام الجراحة (2017–2018).",
      pubNote:
        "بحثان محكّمان — نقص الكالسيوم بعد استئصال الغدة الدرقية (DOI 10.67440/ahj.vi.3786) وتشريح زراعة الكلى من متبرع حي (DOI 10.67440/ahj.vi.2664) — وأبحاث أخرى قيد الإعداد.",
      ctaTitle: "احجز استشارة جراحية",
      ctaBody:
        "تستقبل العيادة المرضى من السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. المواعيد عبر نموذج الحجز أو واتساب أو الهاتف.",
      whatsappPrefill: "مرحباً دكتور هرمان، أود طلب استشارة في الجراحة العامة.",
      disclaimer:
        "هذه الصفحة للتثقيف ولا تغني عن الاستشارة الشخصية ولا تُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الحالات الطارئة توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری گشتی لە هەولێر — د. هەرمان صابر نانەکەلی | نەخۆشخانەی CMC",
      metaDescription:
        "نەشتەرگەری گشتی و لاپرۆسکۆپ لە هەولێر: زەرداو، فتق، زائیدە، قاپی زەوی، مەمک، برین و بافتی نەرم لە نەخۆشخانەی تایبەتی CMC. پسپۆری تەواو (FICMS-GS)، FICS. چاوپێکەوتن حەب بکە.",
      eyebrow: "پسپۆڕی",
      h1: "نەشتەرگەری گشتی لە هەولێر",
      lead: "هەڵسەنگاندن و چارەسەری تەواوی نەشتەرگەری — بە نەشتەرگەری کراوە و بە لاپرۆسکۆپ — بۆ ئەو کێشانەی زۆرجار پێویستیان بە نەشتەرگەری گشتییە، لە نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە.",
      credentialNote: "FICMS-GS (تەواوی نەشتەرگەری گشتی، 2016) · FICS · FMAS · DMAS · زیاتر لە 15 ساڵ · سەرپەرشتیاری پێشووی بەشەکانی نەشتەرگەری CMC",
      overviewTitle: "نەشتەرگەری گشتی چی دەچارەسەرێت؟",
      overview: [
        "نەشتەرگەری گشتی کێشەکانی سک یان زگ، پێست و بافتی نەرم دەگرێتەوە: زەرداو، فتق، لووتکەی زائیدە، کێشەکانی قاپی زەوی و مەمک، کێشەکانی کۆم، برین و کڵک. یەکەم هەنگاو هەمیشە هەڵسەنگاندنە — تێگەیشتن لە نیشانەکانت، پشکنینت، و داواکردنی ئەو تاقیکردنەوانەی بەڕاستی وەڵامی پرسیارەکە دەدەن.",
        "د. هەرمان صابر نانەکەلی نەشتەرگەری گشتی و لاپرۆسکۆپی پسپۆری تەواوە (FICMS-GS، 2016) و هاوەری کۆلێجی نێودەوڵەتی نەشتەرگەرانە (FICS)، لەگەل زیاتر لە 15 ساڵ ئەزموون و سەرپەرشتیاری پێشووی بەشەکانی نەشتەرگەری لە نەخۆشخانەی CMC. زۆر نەشتەرگەرییەکان هەردووک بە کراوە و بە لاپرۆسکۆپ ئەنجام دروست دەکرێن و هەلبژاردن بەپێی دۆخی تۆ دەکرێت.",
      ],
      conditionsTitle: "کێشەکانی پشکنین و چارەسەری",
      conditionsLead:
        "بۆ هەر کێشەیەک ڕێنمایی نەخۆش هەیە کە نیشانەکان، ئاماژەکانی مەترسی، هەلبژاردنەکانی چارەسەری و ئامادەکاری دەڵێت. هیچ لێرەدا دیاریکەر نییە — هەڵسەنگاندنی کلینیک دەبێت دیاریکەرەوە.",
      conditions: [
        { name: "بەردی زەرداو و کێشەکانی زەرداو", blurb: "ئاگری دوای خواردن، دڵتێکچوون، یان لووتکە وەک هەوکردن یان گیرانی شێرپەنجە.", guide: "gallbladder" },
        { name: "فتق (سەرمیزەلان، ناوک، دیواری سک)", blurb: "چاککردنەوەی کراوە و لاپرۆسکۆپ، لەگەل مێش (شەبەکە) لە کاتی پێویستدا و بە پێوەنداری کوالیتی.", guide: "hernia" },
        { name: "لووتکەی زائیدەی دووایی", blurb: "ئاگری لەناکاو لە خوارەوەی سک یان زگی ڕاست لەگەل دڵتێکچوون یان تا پێویستی بە هەڵسەنگاندنی خێرا هەیە.", guide: "gallbladder" },
        { name: "قاپی زەوی و کڵکی مروارید", blurb: "هەڵسەنگاندنی یەکەم: سۆنار و بایۆپسی بە داری ورد لە کاتی پێویستدا پێش هەر بڕیارێک.", guide: "thyroid" },
        { name: "کڵکی مەمک", blurb: "هەڵسەنگاندنی سێیەم — پشکنینی کلینیکی، وێنە، و بایۆپسی لە کاتی پێویستدا.", guide: "breast" },
        { name: "کێشەکانی کۆم", blurb: "مایەسیری، درزی کۆم، ناسور، کیسەی مووینە (ناسور) — هەلبژاردنی ئاسایی و بە لەیزەر.", guide: "colorectal" },
        { name: "برین و پێی شەکرە", blurb: "چارەسەری برین بە هۆکاری یەکەم؛ کێشەکانی پێی شەکرە کاتیان تێدەچێت و بە خێرایی پێداچوونەوە دەکرێن.", guide: "wounds" },
        { name: "کڵکی پێست و بافتی نەرم", blurb: "کیسە، لیپۆما و کڵکەکانی تر — هەڵسەنگاندن پێش هەر لابردنێک، لەگەل پلانی ڕوون بۆ تاقیکردنەوەی نەشتەرگەری.", guide: "skin" },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "نەشتەرگەری لاپرۆسکۆپ (کلیلچی)", blurb: "برینی وردتر، ئاگری کەمتر و گەڕانەوەی خێراتر بۆ ئەو دۆخانەی گونجاون." },
        { name: "نەشتەرگەری کراوە", blurb: "هەلبژاردنی ڕاست بۆ زۆر لە دۆخەکانی داروخانە و ئەنجامە ئاڵۆزەکان." },
        { name: "دەرخستنی زەرداو", blurb: "هەڵبژێردراو و داروخانەیی، کراوە یان لاپرۆسکۆپ، دوای هەڵسەنگاندنی تەواو." },
        { name: "چاککردنەوەی فتق", blurb: "کراوە و لاپرۆسکۆپ، بە مێش (شەبەکە)ی پێوەنداری کوالیتی لە کاتی پێویستدا." },
        { name: "دەرخستنی زائیدەی دووایی", blurb: "داروخانەیی یان کاتی نزیک، کراوە یان کلیلچی." },
        { name: "نەشتەرگەرییە وردەکان", blurb: "لابردنی کڵک و کیسە و بایۆپسی بە بێهوشیی ناوخۆیی یان گشتی بەپێی دۆخ." },
        { name: "هەڵسەنگاندنی داروخانەی نەشتەرگەری", blurb: "ئاگری توندی سک، تاکەوتن و ئاماژەکانی مەترسی هەندێک جار هەمان ڕۆژ هەڵسەنگاندن دەکرێن." },
      ],
      whenTitle: "کەی بچیتە لای نەشتەرگەر؟",
      when: [
        "ژانی توند یان ژانی بەردەوام لە سک یان زگ (تایبەت بە سەرەوەی ڕاست یان خوارەوەی ڕاست).",
        "کڵک لە سەرمیزەلان یان ناوک یان دیواری سک — یان هەر کڵکێک کە گەورە دەبێت.",
        "تا لەگەل ئاگری سک، رشانەوە، یان لەرزین.",
        "برینێک کە ناچاک دەبێت، سوورییەکی دەوروبەری بڵاودەبێتەوە، یان دەرچوون.",
      ],
      emergencyNote:
        "ئەگەر ژانی توندت هەیە، رشانەوەی ناوازەت هەیە، لەخۆچوونت هەیە، گێژبوونت هەیە، یان زەردی لە چاوت — ئێستا بڕۆ بۆ نزیکترین بەشی داروخانەی نەخۆش. چاوەڕێی کاتی کلینیک مەکە.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "چاوپێکەوتن: نیشانەکانت، مێژووت و ئامانجەکانت — لەگەل کاتی بۆ پرسیار.",
        "پشکنین و تاقیکردنەوە: سۆنار و تاقیکردنەوەی خوێن، یان وێنەی زیاتر تەنها کە بڕیار بگۆڕێت.",
        "پلانی تایبەت بە تۆ: چاودێری، چارەسەری دەرمانی، یان نەشتەرگەری — کراوە یان کلیلچی — بە زمانی سادە ڕوونکراوەتەوە، و لێکۆڵینەوەی دووەم پێشوازی لێ دەکرێت.",
      ],
      recoveryTitle: "چاکبوونەوە و بەدواداچوون",
      recovery: [
        "چاکبوونەوە جیاوازە بەپێی نەشتەرگەرییەکە و تەندروستیی گشتیت. زۆربەی نەشتەرگەرییەکانی کلیلچی گەڕانەوەی خێراتر بۆ چالاکیی ڕۆژانە ڕێگە پێدەدەن؛ نەشتەرگەرەکەت ئەوەی چاوەڕێت بۆ دۆخی تایبەتت دەڵێت.",
        "ڕێنمایییە ڕوونەکانی چاودێری برین و کاتی بەدواداچوونت بەدەست دەگات. ژانی توندی نوێ، تا، رشانەوەی دووبارە، یان سووریی برین دوای نەشتەرگەری واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری گشتی",
      faqs: [
        { q: "نەشتەرگەری گشتی چی دەچارەسەرێت؟", a: "کێشەکانی سک یان زگ و ئەندامەکانی (زەرداو، زائیدەی دووایی، ئەستەر، زەردو)، فتق، کێشەکانی قاپی زەوی و مەمک، کێشەکانی کۆم، برین و کڵکی بافتی نەرم — بە تەکنیکی کراوە و لاپرۆسکۆپ." },
        { q: "چۆن بزانم پێویستم بە نەشتەرگەرییە؟", a: "نەشتەرگەری هەلبژاردنێکە نەکی بنەڕەت. بڕیار لەسەر بنەمای نیشانەکانت، پشکنینت و تاقیکردنەوەکانت دەکرێت. زۆر کێشە بەبێ نەشتەرگەری چارەسەری دەکرێن؛ کاتێک نەشتەرگەری سوودمەندە، هۆکارەکان و هەلبژاردنەکان یەکەم جار ڕوون دەکرێنەوە." },
        { q: "ئایا لاپرۆسکۆپ هەمیشە باشترە؟", a: "نەخێر — بۆ زۆر لە دۆخە گونجاوەکان باشترە، بەڵام نەشتەرگەری کراوە هەلبژاردنی ڕاست دەمێنێتەوە بۆ دۆخەکانی تر. گۆڕین لە کلیلچی بۆ کراوە لە کاتی نەشتەرگەرییەکەدا بڕیاری پاراستنە نەکی سەرکەوتن." },
        { q: "چۆن ئامادە بکەوم بۆ چاوپێکەوتن؟", a: "ڕاپۆرتە پێشووەکان، وێنەکان و لیستی دەرمانەکانت بهێنە. تۆمارکە کەی نیشانەکان دەستیان پێکرد و چی باشتریان دەکات یان زیادیان دەکات." },
        { q: "ئایا دەتوانم لێکۆڵینەوەی دووەم وەربگرم؟", a: "بەڵێ. بەههەڵنانی بەڵگەنامەکانت و وێنەکانت — هەڵسەنگاندنی سەربەخۆ بەشێکی ئاسایی و دڵنۆکراوی چارەسەری نەشتەرگەرییە." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی (زانکۆی هەولێر، 2007)، FICMS-GS (تەواوی نەشتەرگەری گشتی، 2016)، FICS (کۆلێجی نێودەوڵەتی نەشتەرگەران، 2021)، FMAS و DMAS (نەشتەرگەری کەمترین چوونەژوورەوە، 2023)، FGIE (ئیندۆسکۆپی گەشەپێدەر، 2023)، FLBS (نەشتەرگەری گاژەی لاپرۆسکۆپ، 2023). پسپۆڕی سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر، و سەرپەرشتیاری پێشووی بەشەکانی نەشتەرگەری (2017–2018).",
      pubNote:
        "دوو بڵاوکردنەوەی پێداچوونەوەکراو — کەمبوونی کالسیۆم دوای دەرخستنی قاپی زەوی (DOI 10.67440/ahj.vi.3786) و تەشتی پیوندی گورچیکەی زیندوو (DOI 10.67440/ahj.vi.2664) — و لێکۆڵینەوەی تر لە ئامادەکاریدا.",
      ctaTitle: "چاوپێکەوتنی نەشتەرگەری حەب بکە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر نەخۆش وەردەگرێت. چاوپێکەوتن بە فۆرمی حەبکردن، واتسەپ، یان تەلەفۆن.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی نەشتەرگەری گشتی داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە ڕێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── BARIATRIC SURGERY ───────────────────────────
  "bariatric-surgery": {
    schemaName: "Bariatric Surgery",
    guides: ["bariatric"],
    bookService: "bariatric",
    en: {
      metaTitle: "Bariatric (Weight-Loss) Surgery in Erbil — Dr. Harman Saber Nanekeli",
      metaDescription:
        "Laparoscopic bariatric surgery in Erbil: sleeve gastrectomy, gastric bypass and tailored metabolic surgery at CMC Hospital. FLBS fellowship. Assessment-first — book a consultation.",
      eyebrow: "Specialty",
      h1: "Bariatric (Weight-Loss) Surgery in Erbil",
      lead: "Laparoscopic weight-loss and metabolic surgery — sleeve, bypass and tailored approaches — planned around your health, not a single standard operation.",
      credentialNote: "FLBS — Fellowship in Laparoscopic Bariatric Surgery (World Laparoscopy Hospital, 2023) · FMAS · DMAS · FICMS-GS",
      overviewTitle: "What bariatric surgery involves",
      overview: [
        "Bariatric surgery treats obesity and its related conditions (type 2 diabetes, high blood pressure, sleep apnoea, joint disease) when structured non-surgical programmes have not produced lasting results. The decision is never just about weight — it is about health risk, your history, and what you can sustain after surgery.",
        "Dr. Harman holds a Fellowship in Laparoscopic Bariatric Surgery (FLBS, 2023) and performs the full spectrum of laparoscopic bariatric procedures — sleeve gastrectomy, gastric bypass (including mini/one-anastomosis), BPD/DS and SASI — tailored to each patient after multidisciplinary assessment. Gastric banding: removal-only is offered where a band causes problems; bands are not placed.",
      ],
      conditionsTitle: "Who the specialty helps",
      conditionsLead:
        "Eligibility is decided at consultation against recognised criteria (BMI and obesity-related conditions) and your personal context. This page is information, not an eligibility verdict.",
      conditions: [
        { name: "Obesity with related conditions", blurb: "High BMI together with type 2 diabetes, hypertension, sleep apnoea or joint disease." },
        { name: "Type 2 diabetes & metabolic disease", blurb: "Metabolic surgery can improve glycaemic control as part of a complete treatment plan." },
        { name: "Weight regain after previous surgery", blurb: "Assessment of the previous operation, with revision options discussed honestly including their risks." },
        { name: "Gastric band complications", blurb: "Band removal-only where a band causes symptoms or complications." },
        { name: "Weight-related joint & mobility limits", blurb: "When excess weight limits movement, surgery can be one step of a wider plan." },
        { name: "Pre-surgical weight programmes", blurb: "Structured preparation improves outcomes — the clinic guides the pre-op phase." },
      ],
      proceduresTitle: "Procedures performed",
      procedures: [
        { name: "Sleeve gastrectomy", blurb: "The most common laparoscopic procedure worldwide; the stomach is shaped into a narrow sleeve." },
        { name: "Gastric bypass (RYGB)", blurb: "A powerful option for significant reflux or metabolic disease." },
        { name: "Mini / one-anastomosis gastric bypass (OAGB)", blurb: "A shorter bypass variant with a single connection, suited to selected patients." },
        { name: "BPD/DS & SASI", blurb: "Combined/malabsorptive procedures for selected higher-BMI cases and revisional situations." },
        { name: "Tailored approach", blurb: "The procedure is chosen with you after assessment — anatomy, conditions, goals and follow-up capacity all matter." },
        { name: "Gastric band removal", blurb: "Removal-only for problematic bands — no new bands are placed." },
      ],
      whenTitle: "When to consider a surgical assessment",
      when: [
        "Weight that stays high despite structured diet and activity programmes.",
        "Type 2 diabetes, hypertension or sleep apnoea linked to weight.",
        "Weight regain after previous bariatric or banding surgery.",
        "Mobility, joint or quality-of-life limits that weight is driving.",
      ],
      emergencyNote:
        "This is planned care, not emergency care. New severe abdominal pain, repeated vomiting, or inability to drink fluids after previous bariatric surgery needs urgent assessment — contact the clinic or go to the nearest emergency department.",
      journeyTitle: "Your care journey",
      journey: [
        "Consultation: history, goals, previous attempts and expectations — with honest discussion of what surgery can and cannot do.",
        "Assessment: BMI, blood tests, and further evaluation as needed; nutrition and lifestyle preparation begins here.",
        "Surgery and follow-up: laparoscopic procedure, structured post-op diet stages, and long-term follow-up with vitamin monitoring.",
      ],
      recoveryTitle: "Recovery & life after surgery",
      recovery: [
        "Most patients stay a short time in hospital and return to light activity within days to weeks, guided by your team. Diet advances in stages — from liquids to regular meals over several weeks.",
        "Long-term success depends on follow-up: vitamin and mineral supplements, protein intake, and regular review. New severe pain, persistent vomiting or inability to drink fluids after surgery means contact the clinic or go to the nearest emergency department.",
      ],
      faqTitle: "Bariatric surgery — common questions",
      faqs: [
        { q: "Do I qualify for bariatric surgery?", a: "Eligibility is based on recognised criteria (BMI and obesity-related conditions) plus your overall health and readiness. Only a consultation can decide — this page cannot." },
        { q: "Sleeve or bypass — which is better?", a: "Neither is universally better. Sleeve suits many patients; bypass can be stronger for reflux or significant diabetes. The choice is tailored after assessment." },
        { q: "How much weight will I lose?", a: "Results vary by procedure and by your follow-up and habits. A responsible clinic gives ranges and expectations at consultation — never a guaranteed number." },
        { q: "What does it cost?", a: "Costs depend on the procedure and your plan and are discussed at consultation — the clinic quotes clearly, with no surprises." },
        { q: "Is the surgery safe?", a: "Modern laparoscopic bariatric surgery has a well-established safety record in experienced hands, and every operation carries some risk. Risks and benefits are explained for your specific case before you decide." },
      ],
      authorityTitle: "Your surgeon",
      authority:
        "Dr. Harman Saber Nanekeli — MBChB, FICMS-GS (Iraqi Board, 2016), FICS, FMAS & DMAS (Minimal Access Surgery, 2023), FGIE (GI Endoscopy, 2023), FLBS (Laparoscopic Bariatric Surgery, World Laparoscopy Hospital, 2023). Senior Specialist at CMC Private Hospital, Erbil.",
      ctaTitle: "Book a bariatric consultation",
      ctaBody:
        "Saturday to Wednesday, 16:00–19:30 (Iraq time), CMC Private Hospital, Koya Street, Erbil. Bring previous weight-programme records if you have them.",
      whatsappPrefill: "Hello Dr. Harman, I would like to request a bariatric surgery consultation.",
      disclaimer:
        "This page is educational and does not replace a personal consultation or establish eligibility. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "جراحة السمنة (إنقاص الوزن) في أربيل — د. هرمان صابر نانكيلي",
      metaDescription:
        "جراحة السمنة بالمنظار في أربيل: تكميم المعدة، تحويل المعدة وجراحة مصممة في مستشفى CMC. زمالة FLBS. التقييم أولاً — احجز استشارة.",
      eyebrow: "التخصص",
      h1: "جراحة السمنة (إنقاص الوزن) في أربيل",
      lead: "جراحة إنقاص الوزن والاستقلاب بالتنظيرية — تكميم، تحويل المعدة وخيارات مصممة — تُخطط حول صحتك لا وفق عملية موحدة.",
      credentialNote: "FLBS — زمالة جراحة السمنة بالمنظار (World Laparoscopy Hospital، 2023) · FMAS · DMAS · البورد العراقي",
      overviewTitle: "ما تشمله جراحة السمنة",
      overview: [
        "تعالج جراحة السمنة السمنة وأمراضها المرتبطة (السكري من النوع الثاني، ارتفاع الضغط، انقطاع النفس النومي، أمراض المفاصل) عندما لا تنجح البرامج غير الجراحية الممنهجة في نتائج دائمة. القرار ليس مجرد وزن — بل مخاطر صحية وتاريخك وما يمكنك الاستمرار عليه بعد العملية.",
        "الدكتور هرمان حاصل على زمالة جراحة السمنة بالمنظار (2023) ويجرى الطيف الكامل للإجراءات — تكميم المعدة، تحويل المعدة (بما فيه المصغر)، BPD/DS و SASI — مصممة لكل مريض بعد تقييم متعدد التخصصات. فيما يخص الحزام المعدي: يُجرى الإزالة فقط عند وجود مشاكل، ولا تُركّب حزامات جديدة.",
      ],
      conditionsTitle: "من تفيده هذه الجراحة؟",
      conditionsLead:
        "الأهلية تُقرر في الاستشارة وفق معايير معتمدة (مؤشر كتلة الجسم والأمراض المرتبطة بالسمنة) وسياقك الشخصي. هذه الصفحة معلومات لا حكم أهلية.",
      conditions: [
        { name: "السمنة مع أمراض مرتبطة", blurb: "مؤشر كتلة مرتفع مع السكري أو الضغط أو انقطاع النفس النومي أو أمراض المفاصل." },
        { name: "السكري من النوع الثاني والاستقلاب", blurb: "الجراحة الاستقلابية قد تحسّن ضبط السكر ضمن خطة علاج كاملة." },
        { name: "استرجاع الوزن بعد جراحة سابقة", blurb: "تقييم العملية السابقة ومناقشة خيارات المراجعة بصدق مع مخاطرها." },
        { name: "مضاعفات الحزام المعدي", blurb: "إزالة الحزام فقط عند وجود أعراض أو مضاعفات." },
        { name: "قيود الحركة والمفاصل", blurb: "عندما يحد الوزن الزائد من الحركة، قد تكون الجراحة خطوة ضمن خطة أوسع." },
        { name: "برامج التحضير قبل الجراحة", blurb: "التحضير المنظم يحسّن النتائج — العيادة ترشد مرحلة ما قبل العملية." },
      ],
      proceduresTitle: "الإجراءات",
      procedures: [
        { name: "تكميم المعدة", blurb: "الإجراء الأكثر شيوعاً عالمياً بالتنظيرية؛ تُشكّل المعدة إلى أنبوب ضيق." },
        { name: "تحويل المعدة (RYGB)", blurb: "خيار قوي عند الارتجاع المهم أو المرض الاستقلابي." },
        { name: "تحويل المعدة المصغر (OAGB)", blurb: "نسخة أقصر باتصال واحد، مناسبة لمرضى مختارين." },
        { name: "BPD/DS و SASI", blurb: "إجراءات مركبة للحالات الأعلى وزناً والمراجعة الجراحية." },
        { name: "الاختيار المصمم", blurb: "تُختار العملية معك بعد التقييم — التشريح والأمراض والأهداف والمتابعة كلها مهمة." },
        { name: "إزالة الحزام المعدي", blurb: "إزالة فقط للحزامات المسببة للمشاكل — لا حزامات جديدة." },
      ],
      whenTitle: "متى تفكر بتقييم جراحي؟",
      when: [
        "وزن يبقى مرتفعاً رغم برامج غذائية وحركية منظمة.",
        "سكري من النوع الثاني أو ضغط أو انقطاع نفس نومي مرتبط بالوزن.",
        "استرجاع الوزن بعد جراحة سمنة أو حزام سابقة.",
        "قيود في الحركة أو المفاصل أو جودة الحياة يدفعها الوزن.",
      ],
      emergencyNote:
        "هذه رعاية مخططة لا طوارئ. ألم بطن شديد جديد، أو تقيؤ متكرر، أو عدم القدرة على شرب السوائل بعد جراحة سمنة سابقة يحتاج تقييماً عاجلاً — اتصل بالعيادة أو توجه لأقرب طوارئ.",
      journeyTitle: "رحلة العلاج",
      journey: [
        "الاستشارة: التاريخ والأهداف والمحاولات السابقة والتوقعات — بمناقشة صادقة لما تفعله الجراحة وما لا تفعله.",
        "التقييم: مؤشر كتلة الجسم، تحاليل الدم، وتقييم إضافي عند الحاجة؛ ويبدأ التحضير الغذائي ونمط الحياة هنا.",
        "الجراحة والمتابعة: إجراء بالتنظيرية، مراحل غذائية منظمة بعد العملية، ومتابعة طويلة مع مراقبة الفيتامينات.",
      ],
      recoveryTitle: "التعافي والحياة بعد العملية",
      recovery: [
        "يقيم معظم المرضى وقتاً قصيراً في المستشفى ويعودون لنشاط خفيف خلال أيام إلى أسابيع بفريق متابعة. يتقدم النظام الغذائي على مراحل خلال أسابيع.",
        "النجاح طويل الأمد يعتمد على المتابعة: مكملات الفيتامينات والمعادن، البروتين، والمراجعة الدورية. ألم شديد جديد أو تقيؤ مستمر أو عدم القدرة على الشرب بعد العملية تعني الاتصال بالعيادة أو الذهاب لأقرب طوارئ.",
      ],
      faqTitle: "أسئلة شائعة — جراحة السمنة",
      faqs: [
        { q: "هل أأهل لجراحة السمنة؟", a: "الأهلية تُبنى على معايير معتمدة (مؤشر كتلة الجسم والأمراض المرتبطة) مع صحتك العامة واستعدادك. الاستشارة وحدها تقرر — هذه الصفحة لا تستطيع." },
        { q: "التكميم أم التحويل — أيهما أفضل؟", a: "لا يوجد أفضل مطلقاً. التكمين يناسب كثيرين؛ التحويل أقوى عند الارتجاع أو السكري المهم. الاختيار يُصمم بعد التقييم." },
        { q: "كم سأنقص من الوزن؟", a: "النتائج تختلف حسب الإجراء ومتابعتك وعاداتك. العيادة المسؤولة تعطي نطاقات وتوقعات في الاستشارة — لا رقماً مضموناً." },
        { q: "كم التكلفة؟", a: "تعتمد على الإجراء والخطة وتُناقش في الاستشارة — العيادة تسعّر بوضوح وبدون مفاجآت." },
        { q: "هل العملية آمنة؟", a: "لجراحة السمنة بالتنظيرية سجل سلامة راسخ لدى الأيدي المتمرسة، وكل عملية تشمل بعض المخاطر. تُشرح المخاطر والفوائد لحالتك قبل أن تقرر." },
      ],
      authorityTitle: "الجراح الخاص بك",
      authority:
        "الدكتور هرمان صابر نانكيلي — بكالوريوس طب وجراحة، البورد العراقي في الجراحة العامة (2016)، زمالة الكلية الدولية للجراحين، FMAS و DMAS (2023)، FGIE (تنظير الجهاز الهضمي، 2023)، FLBS (جراحة السمنة بالمنظار، World Laparoscopy Hospital، 2023). أخصائي أول في مستشفى CMC الخاص، أربيل.",
      ctaTitle: "احجز استشارة جراحة السمنة",
      ctaBody:
        "السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، مستشفى CMC الخاص، شارع كويه، أربيل. أحضر سجلات برامج الوزن السابقة إن وُجدت.",
      whatsappPrefill: "مرحباً دكتور هرمان، أود طلب استشارة في جراحة السمنة.",
      disclaimer:
        "هذه الصفحة للتثقيف ولا تغني عن الاستشارة ولا تُنشئ أهلية. القرار الفردي يُتخذ عند التقييم. في الطوارئ توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری گاژە (کەمکردنەوەی کێش) لە هەولێر — د. هەرمان صابر نانەکەلی",
      metaDescription:
        "نەشتەرگەری گاژەی لاپرۆسکۆپ لە هەولێر: سلیڤی زەردو، گاستریک باپاس و نەشتەرگەری تایبەت لە نەخۆشخانەی CMC. هاوەری FLBS. هەڵسەنگاندنی یەکەم — چاوپێکەوتن حەب بکە.",
      eyebrow: "پسپۆڕی",
      h1: "نەشتەرگەری گاژە (کەمکردنەوەی کێش) لە هەولێر",
      lead: "نەشتەرگەری کەمکردنەوەی کێش و میتابۆلیزم بە لاپرۆسکۆپ — سلیڤی، باپاس و ڕێگا تایبەتەکان — دەپلەندرێت بەدەوری تەندروستیی تۆ، نەک نەشتەرگەرییەکی سەرەکی.",
      credentialNote: "FLBS — هاوەری نەشتەرگەری گاژەی لاپرۆسکۆپ (World Laparoscopy Hospital، 2023) · FMAS · DMAS · تەواوی نەشتەرگەری گشتی",
      overviewTitle: "نەشتەرگەری گاژە چی دەگرێتەوە",
      overview: [
        "نەشتەرگەری گاژە گاژە و ئەو کێشانەی پەیوەندیان پێوەیەتی (شەکرەی جۆری دووەم، پەستانی خوێنی بەرز، وەستانی هەناسە لە خەو، کێشەکانی ئەستوون) دەچارەسەرێت کاتێک پرۆگرامە نەشتەرگەرییەکانی دیاریکراو ئەنجامی بەردەوام نەدرووست کردوون. بڕیار تەنها کێش نییە — مەترسیی تەندروستی، مێژووت و ئەوەی دەتوانیت دوای نەشتەرگەرییەکە بەردەوام بیت گرنگە.",
        "د. هەرمان هاوەری نەشتەرگەری گاژەی لاپرۆسکۆپە (FLBS، 2023) و تەواوی زنجیرەی نەشتەرگەرییەکانی گاژە دەکات — سلیڤی زەردو، گاستریک باپاس (بەتایبەتی مینی)، BPD/DS و SASI — تایبەت بە هەر نەخۆشێک دوای هەڵسەنگاندنی فرە پسپۆڕی. هەر ئەو کەسانەی کەرباڵێکی زەردویان ئاستەنگی دروست کردووە: تەنها لابردن ئەنجام دەدرێت؛ کەرباڵی نوێ داناوناو نەدرێت.",
      ],
      conditionsTitle: "کەی سوودی لەم پسپۆڕییە وەردەگرێت؟",
      conditionsLead:
        "شایستەیی لە چاوپێکەوتندا دیاری دەکرێت بەپێی پێوەنداری ناسراو (BMI و ئەو کێشانەی پەیوەندیان بە گاژەوەیەتی) و دۆخی کەسیی تۆ. ئەم پەڕەیە زانیارییە نەک بڕیاری شایستەیی.",
      conditions: [
        { name: "گاژە لەگەل کێشە پەیوەندیدارەکان", blurb: "BMI ی بەرز لەگەل شەکرە، پەستان، وەستانی هەناسە لە خەو، یان کێشەکانی ئەستوون." },
        { name: "شەکرەی جۆری دووەم و میتابۆلیزم", blurb: "نەشتەرگەری میتابۆلیزم دەکرێت کۆنترۆڵی شەکرە باشتر بکات لە ناو پلانێکی تەواودا." },
        { name: "گەڕانەوەی کێش دوای نەشتەرگەری پێشوو", blurb: "هەڵسەنگاندنی نەشتەرگەرییە پێشووەکە و گفتوگۆی ڕاستەقینە دەربارەی هەلبژاردنەکانی ڕەوشکردنەوە لەگەل مەترسییەکانیان." },
        { name: "لووتکەکانی کەرباڵی زەردو", blurb: "لابردنی کەرباڵ تەنها کاتێک لووتکە هەبە." },
        { name: "سنورداریی جووڵە و ئەستوون", blurb: "کاتێک کێشی زیاد لە جووڵە سنور دەکات، نەشتەرگەری دەکرێت بەشێکی پلانێکی بەرتر." },
        { name: "پرۆگرامەکانی ئامادەکاری پێش نەشتەرگەری", blurb: "ئامادەکاریی ڕێکخراو ئەنجام باشتر دەکات — کلینیک ڕێنمایی پێش نەشتەرگەری دەکات." },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "سلیڤی زەردو", blurb: "باوەکترین نەشتەرگەریی لاپرۆسکۆپی لە سەرانسەری جیهاندا؛ زەردو شێوەی تیوبی باریک دەکرێت." },
        { name: "گاستریک باپاس (RYGB)", blurb: "هەلبژاردنێکی بەهێز بۆ گەڕانەوەی تێژی گرنگ یان نەخۆشیی میتابۆلیزم." },
        { name: "مینی باپاس (OAGB)", blurb: "جۆرێکی کورتتری باپاس بە یەک پەیوەندی، گونجاو بۆ نەخۆشانی دیاریکراو." },
        { name: "BPD/DS و SASI", blurb: "نەشتەرگەریی تێکەڵەکان بۆ دۆخە بەرز BMI ـەکان و ڕەوشکردنەوەی نەشتەرگەری." },
        { name: "ڕێگای تایبەت", blurb: "نەشتەرگەرییەکە لەگەڵت دەهەڵبژێرێت دوای هەڵسەنگاندن — ئەناتۆمی، کێشەکان، ئامانجەکان و توانای بەدواداچوون گرنگن." },
        { name: "لابردنی کەرباڵی زەردو", blurb: "لابردن تەنها بۆ کەرباڵە لووتکەکان — کەرباڵی نوێ داناوناو نەدرێت." },
      ],
      whenTitle: "کەی بیر لە هەڵسەنگاندنی نەشتەرگەری بکەیت؟",
      when: [
        "کێشێک کە بەرز دەمێنێتەوە سەرەڕای پرۆگرامە ڕێکخراوەکانی خواردن و چالاکی.",
        "شەکرەی جۆری دووەم، پەستان، یان وەستانی هەناسە لە خەو کە پەیوەندی بە کێشەوە هەیە.",
        "گەڕانەوەی کێش دوای نەشتەرگەری گاژە یان کەرباڵ.",
        "سنورداریی لە جووڵە، ئەستوون، یان کوالیتی ژیان کە کێشی زیاد دەیکات.",
      ],
      emergencyNote:
        "ئەمە چارەسەریی پلانکراوە نەکی داروخانەیی. ئاگری توندی نوێ، رشانەوەی بەردەوام، یان نەبوونی توانای خواردن لەسەر دوای نەشتەرگەری گاژەی پێشوو پێویستی بە هەڵسەنگاندنی خێرا هەیە — پەیوەندی بە کلینیک بکە یان بڕۆ بۆ نزیکترین داروخانە.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "چاوپێکەوتن: مێژوو، ئامانجەکان، هەوڵە پێشووەکان و چاوەڕوانییەکان — لەگەل گفتوگۆیەکی ڕاستەقینە دەربارەی ئەوەی نەشتەرگەرییەکە دەکات و ناکات.",
        "هەڵسەنگاندن: BMI، تاقیکردنەوەی خوێن، و هەڵسەنگاندنی زیاتر لە کاتی پێویستدا؛ ئامادەکاری خواردن و ژیان لێرەوە دەست پێدەکات.",
        "نەشتەرگەری و بەدواداچوون: نەشتەرگەریی لاپرۆسکۆپ، پۆلەکانی خواردنی دوای نەشتەرگەری، و بەدواداچوونی درێژخایەن لەگەل چاودێریی ڤیتامینەکان.",
      ],
      recoveryTitle: "چاکبوونەوە و ژیانی دوای نەشتەرگەری",
      recovery: [
        "زۆربەی نەخۆشان کاتێکی کورت لە نەخۆشخانە دەمێننەوە و لە چەند ڕۆژ تا چەند هەفتەییەوە گەڕانەوەیان بۆ چالاکیی سووک هەیە. خواردن بە پۆل هەنگاو دەبەردەوێت.",
        "سەرکەوتنی درێژخایەن پشت بە بەدواداچوونە: زیادکراوەکانی ڤیتامین و مینەرال، پرۆتین، و پێداچوونەوەی بەردەوام. ئاگری توندی نوێ، رشانەوەی بەردەوام، یان نەبوونی توانای خواردن لەسەر واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری گاژە",
      faqs: [
        { q: "ئایا شایستەی نەشتەرگەری گاژەم؟", a: "شایستەیی لەسەر بنەمای پێوەنداری ناسراو (BMI و کێشە پەیوەندیدارەکان) لەگەڵ تەندروستیی گشتی و ئامادەییت دادەنرێت. تەنها چاوپێکەوتن دەتوانێت بڕیار بدات — ئەم پەڕەیە ناتوانێت." },
        { q: "سلیڤ یان باپاس — کامیان باشترە؟", a: "هیچ کامیان بە بەردەوامی باشتر نییە. سلیڤ گونجاوی زۆربەی نەخۆشانە؛ باپاس هێزترە بۆ گەڕانەوەی تێژ یان شەکرەی گرنگ. هەلبژاردن دوای هەڵسەنگاندن دەکرێت." },
        { q: "چەند کێشم دەکەمەوە؟", a: "ئەنجامەکان جیاوازن بەپێی نەشتەرگەرییەکە و بەدواداچوون و ڕەفتارەکانت. کلینیکی بەرپەرسیار لە چاوپێکەوتندا مەودا و چاوەڕوانی دەدات — هەرگیز ژمارەیەکی دڵنیاکراو." },
        { q: "تێچوونی چەندە؟", a: "تێچوون پشت بە نەشتەرگەرییەکە و پلانەکەتەوە و لە چاوپێکەوتندا دەکرێتە گفتوگۆ — کلینیک بە ڕوونی نرخ دەدات، بەبێ سەرسوڕمان." },
        { q: "ئایا نەشتەرگەرییەکە پارێزراوە؟", a: "نەشتەرگەری گاژەی نوێی لاپرۆسکۆپ مێژووی پاراستنی دامەزراوی لە دەستە پسپۆڕەکاندا هەیە، و هەموو نەشتەرگەرییەک هەندێک مەترسیی تێدەبێت. مەترسی و سوودەکان بۆ دۆخی تایبەتت پێش بڕیار ڕوون دەکرێنەوە." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS، FMAS و DMAS (2023)، FGIE (ئیندۆسکۆپی گەشەپێدەر، 2023)، FLBS (نەشتەرگەری گاژەی لاپرۆسکۆپ، World Laparoscopy Hospital، 2023). پسپۆڕی سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
      ctaTitle: "چاوپێکەوتنی نەشتەرگەری گاژە حەب بکە",
      ctaBody:
        "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر. تۆمارەکانی پرۆگرامی کێشی پێشوو بهێنە ئەگەر هەبن.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی نەشتەرگەری گاژە داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە ڕێنمایییە و جێگای چاوپێکەوتن ناکات و شایستەیی ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── HERNIA SURGERY ───────────────────────────
  "hernia-surgery": {
    schemaName: "Hernia Surgery",
    guides: ["hernia"],
    bookService: "hernia",
    en: {
      metaTitle: "Hernia Surgery in Erbil — Open & Laparoscopic Repair | Dr. Harman Nanekeli",
      metaDescription:
        "Hernia repair in Erbil: inguinal, umbilical and incisional hernias — open and laparoscopic, with quality-standard mesh. FICS, FMAS, DMAS at CMC Hospital. Book a consultation.",
      eyebrow: "Specialty",
      h1: "Hernia Surgery in Erbil",
      lead: "Open and laparoscopic hernia repair — groin (inguinal), navel (umbilical) and abdominal-wall hernias — planned around your anatomy and your life.",
      credentialNote: "FICS · FMAS · DMAS — laparoscopic hernia repair · 15+ years · CMC Private Hospital, Erbil",
      overviewTitle: "Understanding hernias",
      overview: [
        "A hernia is a weakness or gap in the abdominal wall through which tissue bulges — often a lump that appears when you stand, cough or strain and reduces when you lie down. Hernias do not heal on their own; the question is not if but when and how to repair them, based on symptoms, size and risk.",
        "Repairs are performed both open and laparoscopically. In both techniques, a quality-standard mesh (mēsh / shebēkē) is used where indicated to reinforce the wall and reduce recurrence — the material and technique follow recognised standards, and the choice between open and keyhole is explained for your case.",
      ],
      conditionsTitle: "Types of hernia treated",
      conditionsLead:
        "Each type has its own patient guide with symptoms, red flags and repair options. A lump always deserves assessment — self-diagnosis is not enough.",
      conditions: [
        { name: "Inguinal hernia (groin)", blurb: "The most common type — a bulge in the groin, more common in men, often aching on standing or straining.", guide: "hernia" },
        { name: "Umbilical hernia (navel)", blurb: "A bulge at or around the navel — common after pregnancy or weight change.", guide: "hernia" },
        { name: "Ventral & incisional hernia", blurb: "Through a previous surgical scar or the midline — sometimes laparoscopic, sometimes open." },
        { name: "Recurrent hernia", blurb: "A hernia that returned after previous repair — assessed carefully, with technique chosen accordingly." },
        { name: "Hiatal hernia & reflux", blurb: "A different type — the stomach bulges through the diaphragm; often treated with acid control, sometimes surgery.", guide: "hiatal-hernia" },
        { name: "Painful or complicated hernia", blurb: "Severe pain, a hard non-reducing lump, vomiting or abdominal distension needs urgent assessment." },
      ],
      proceduresTitle: "Repair techniques",
      procedures: [
        { name: "Open hernia repair", blurb: "A time-tested approach under local, spinal or general anaesthetic — often day-case." },
        { name: "Laparoscopic hernia repair", blurb: "Keyhole reinforcement from inside — smaller scars, less wound pain, quick return for suitable cases." },
        { name: "Mesh repair (mēsh / shebēkē)", blurb: "Quality-standard mesh reinforces the wall in both open and laparoscopic repairs where indicated, lowering recurrence." },
        { name: "Suture-only repair", blurb: "In selected small hernias or specific situations, repair without mesh may be appropriate." },
        { name: "Emergency hernia surgery", blurb: "Strangulated or obstructed hernias are surgical emergencies — same-day hospital assessment." },
      ],
      whenTitle: "When to book an assessment",
      when: [
        "A groin, navel or abdominal lump that appears with standing or straining.",
        "Pain or a dragging sensation at the lump, limiting work or activity.",
        "A lump that becomes hard, painful and does not go back in.",
        "Severe pain at the lump with vomiting or abdominal swelling — emergency care now.",
      ],
      emergencyNote:
        "A hernia lump that becomes suddenly hard and painful with vomiting, constipation or abdominal swelling can be strangulated — go to the nearest emergency department immediately.",
      journeyTitle: "Your care journey",
      journey: [
        "Consultation and examination: most hernias are diagnosed clinically; ultrasound (sonar) is used when the picture is unclear.",
        "Technique planning: open or laparoscopic, anaesthetic type, mesh or not — explained in plain language with expected recovery.",
        "Repair and follow-up: usually day-case, with wound checks, activity guidance and a follow-up visit.",
      ],
      recoveryTitle: "Recovery & follow-up",
      recovery: [
        "Most patients walk the same day and return to light work within days to a couple of weeks, depending on the repair and your job. Heavy lifting guidance is given specifically for your case.",
        "Recurrence risk is lowest with quality-standard mesh and experienced technique. New severe pain, a hard lump, fever or wound redness after repair means contact the clinic or go to the nearest emergency department.",
      ],
      faqTitle: "Hernia surgery — common questions",
      faqs: [
        { q: "Do all hernias need surgery?", a: "Not immediately — small painless hernias can sometimes be monitored. Hernias do not heal themselves, and repair is recommended when symptoms, size or risk justify it. The assessment decides." },
        { q: "Open or keyhole — which is better?", a: "Both are established, excellent repairs. Keyhole often means less wound pain and quicker return; open is better for some hernias and some patients. The recommendation is tailored." },
        { q: "What is the mesh, and is it safe?", a: "Mesh (mēsh / shebēkē) is a reinforcing material that lowers recurrence. Quality-standard meshes are used in both open and laparoscopic repairs, with a long international safety record; specific concerns are discussed at consultation." },
        { q: "How long before I can lift or exercise?", a: "Light activity resumes quickly; heavy lifting and intense exercise are guided per your repair — typically a few weeks. You receive written guidance." },
        { q: "Can a hernia come back after repair?", a: "Recurrence risk is reduced by quality-standard materials and experienced technique — but no repair is risk-free. Your specific risk is discussed honestly at consultation." },
      ],
      authorityTitle: "Your surgeon",
      authority:
        "Dr. Harman Saber Nanekeli — MBChB, FICMS-GS (Iraqi Board in General Surgery, 2016), FICS (International College of Surgeons, 2021), FMAS & DMAS (Minimal Access Surgery, 2023). Senior Specialist at CMC Private Hospital, Erbil, with 15+ years of surgical experience.",
      ctaTitle: "Book a hernia assessment",
      ctaBody:
        "Saturday to Wednesday, 16:00–19:30 (Iraq time), CMC Private Hospital, Koya Street, Erbil. Bring any previous scans or operation notes.",
      whatsappPrefill: "Hello Dr. Harman, I would like to request a hernia assessment.",
      disclaimer:
        "This page is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "جراحة الفتق في أربيل — إصلاح مفتوح وبالمنظار | د. هرمان نانكيلي",
      metaDescription:
        "إصلاح الفتق في أربيل: الفتق الإربي والسفري والتجغيبي — مفتوح وبالمنظار، بشبكة (ميش) بمعايير جودة. FICS، FMAS، DMAS في مستشفى CMC. احجز استشارة.",
      eyebrow: "التخصص",
      h1: "جراحة الفتق في أربيل",
      lead: "إصلاح الفتق بالجراحة المفتوحة وبالتنظيرية — الفتق الإربي (أصل الفخذ)، السري (السرة)، وفتق جدار البطن — يُخطط حول تشريحك وحياتك.",
      credentialNote: "FICS · FMAS · DMAS — إصلاح الفتق بالمنظار · أكثر من 15 عاماً · مستشفى CMC الخاص، أربيل",
      overviewTitle: "فهم الفتق",
      overview: [
        "الفتق ضعف أو فتحة في جدار البطن ينتفخ منها نسيج — غالباً كتلة تظهر عند الوقوف أو السعال أو التحمّل وتقل عند الاستلقاء. الفتق لا يلتئم من تلقاء نفسه؛ السؤال ليس إن بل متى وكيف يُصلَّح، بناءً على الأعراض والحجم والخطر.",
        "يُجرى الإصلاح مفتوحاً أو بالتنظيرية. في التقنيتين تُستخدم شبكة (ميش) بمعايير جودة عند الاستطاعة لتقوية الجدار وتقليل العودة — والمادة والتقنية تتبعان معايير معتمدة، والاختيار بين المفتوح والمنظار يُشرح لحالتك.",
      ],
      conditionsTitle: "أنواع الفتق التي نعالجها",
      conditionsLead:
        "لكل نوع دليل مريض خاص بالأعراض وعلامات الخطر وخيارات الإصلاح. الكتلة تستحق تقييماً دائماً — التشخيص الذاتي لا يكفي.",
      conditions: [
        { name: "الفتق الإربي (أصل الفخذ)", blurb: "النوع الأشيع — انتفاخ في أصل الفخذ، أكثر عند الرجال، غالباً بألم عند الوقوف أو التحمّل.", guide: "hernia" },
        { name: "الفتق السري (السرة)", blurb: "انتفاخ عند السرة أو حولها — شائع بعد الحمل أو تغير الوزن.", guide: "hernia" },
        { name: "الفتق البطني والتجغيبي", blurb: "عبر ندبة عملية سابقة أو منتصف البطن — أحياناً بالتنظيرية وأحياناً مفتوحاً." },
        { name: "الفتق المتكرر", blurb: "فتق عاد بعد إصلاح سابق — يُقيَّم بعناية مع اختيار التقنية المناسبة." },
        { name: "الحجاب الحاجز والارتجاع", blurb: "نوع مختلف — ينتفخ المعدة عبر الحجاب الحاجز؛ غالباً يُعالج بضبط الحموضة وأحياناً بالجراحة.", guide: "hiatal-hernia" },
        { name: "الفتق المؤلم أو المعقّد", blurb: "ألم شديد أو كتلة صلبة لا تعود أو تقيؤ أو انتفاخ بطن يحتاج تقييماً عاجلاً." },
      ],
      proceduresTitle: "تقنيات الإصلاح",
      procedures: [
        { name: "الإصلاح المفتوح", blurb: "طريقة مثبتة بتخدير موضعي أو نخاعي أو عام — غالباً في اليوم نفسه." },
        { name: "الإصلاح بالتنظيرية", blurb: "تقوية بالتنظيرية من الداخل — ندوب أصغر وألم جرح أقل وعودة سريعة للحالات المناسبة." },
        { name: "الإصلاح بشبكة (ميش)", blurb: "شبكة بمعايير جودة تقوي الجدار في الإصلاح المفتوح والتنظيري عند الاستطاعة وتخفض العودة." },
        { name: "الإصلاح بالغرز فقط", blurb: "في فتق صغيرة مختارة أو حالات خاصة قد يكون الإصلاح بدون شبكة مناسباً." },
        { name: "جراحة الفتق الطارئة", blurb: "الفتق المختنق أو المسدود طوارئ جراحية — تقييم مستشفي في نفس اليوم." },
      ],
      whenTitle: "متى تحجز تقييماً؟",
      when: [
        "كتلة في أصل الفخذ أو السرة أو البطن تظهر عند الوقوف أو التحمّل.",
        "ألم أو إحساس بثقل عند الكتلة يحد من العمل أو النشاط.",
        "كتلة تصبح صلبة ومؤلمة ولا تعود إلى مكانها.",
        "ألم شديد عند الكتلة مع تقيؤ أو انتفاخ بطن — طوارئ الآن.",
      ],
      emergencyNote:
        "كتلة الفتق التي تصبح فجأة صلبة ومؤلمة مع تقيؤ أو إمساك أو انتفاخ بطن قد تكون مختنقة — توجه إلى أقرب قسم طوارئ فوراً.",
      journeyTitle: "رحلة العلاج",
      journey: [
        "الاستشارة والفحص: معظم الفتق يُشخَّص سريرياً؛ ويُستخدم السونار عندما تكون الصورة غير واضحة.",
        "تخطيط التقنية: مفتوح أو بالتنظيرية، نوع التخدير، شبكة أم لا — مشروح بلغة بسيطة مع التعافي المتوقع.",
        "الإصلاح والمتابعة: غالباً في اليوم نفسه، مع فحوصات الجرح وإرشادات النشاط وزيارة متابعة.",
      ],
      recoveryTitle: "التعافي والمتابعة",
      recovery: [
        "يمشي معظم المرضى في نفس اليوم ويعودون للعمل الخفيف خلال أيام إلى أسبوعين حسب الإصلاح وعملك. إرشادات الرفع الثقيل مصممة لحالتك.",
        "خطر العودة أقل مع شبكة بمعايير جودة وتقنية متمرسة. ألم شديد جديد أو كتلة صلبة أو حمى أو احمرار الجرح بعد الإصلاح تعني الاتصال بالعيادة أو الذهاب لأقرب طوارئ.",
      ],
      faqTitle: "أسئلة شائعة — جراحة الفتق",
      faqs: [
        { q: "هل كل فتق يحتاج جراحة؟", a: "ليس فوراً — الفتق الصغير غير المؤلم أحياناً يُراقَب. الفتق لا يلتئم من نفسه، والإصلاح يُنصح به عندما تبرره الأعراض أو الحجم أو الخطر. التقييم هو ما يقرر." },
        { q: "المفتوح أم المنظار — أيهما أفضل؟", a: "كلاهما إصلاح مثبت وممتاز. المنظار غالباً يعني ألم جرح أقل وعودة أسرع؛ المفتوح أفضل لبعض الفتق وبعض المرضى. التوصية تُصمَّم حسب الحالة." },
        { q: "ما الشبكة وهل هي آمنة؟", a: "الشبكة (ميش) مادة تقوية تخفض العودة. تُستخدم شبكات بمعايير جودة في الإصلاح المفتوح والتنظيري، بسجل سلامة دولي طويل؛ وتناقش الاهتمامات المحددة في الاستشارة." },
        { q: "متى أستطيع الرفع أو الرياضة؟", a: "النشاط الخفيف يستأنف سريعاً؛ والرفع الثقيل والرياضة الشديدة تُوجَّه حسب إصلاحك — عادة بضعة أسابيع. تحصل على إرشادات مكتوبة." },
        { q: "هل يمكن عودة الفتق بعد الإصلاح؟", a: "خطر العودة ينخفض بمواد بمعايير جودة وتقنية متمرسة — لكن لا إصلاح بلا خطر. يُناقش خصوص خطرك بصدق في الاستشارة." },
      ],
      authorityTitle: "الجراح الخاص بك",
      authority:
        "الدكتور هرمان صابر نانكيلي — بكالوريوس طب وجراحة، البورد العراقي في الجراحة العامة (2016)، زمالة الكلية الدولية للجراحين (2021)، FMAS و DMAS (الجراحة بالحد الأدنى للدخول، 2023). أخصائي أول في مستشفى CMC الخاص، أربيل، بأكثر من 15 عاماً خبرة جراحية.",
      ctaTitle: "احجز تقييم فتق",
      ctaBody:
        "السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، مستشفى CMC الخاص، شارع كويه، أربيل. أحضر أي أشعة أو تقارير عمليات سابقة.",
      whatsappPrefill: "مرحباً دكتور هرمان، أود طلب تقييم فتق.",
      disclaimer:
        "هذه الصفحة للتثقيف ولا تغني عن الاستشارة ولا تُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الطوارئ توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری فتق لە هەولێر — چاککردنەوەی کراوە و لاپرۆسکۆپ | د. هەرمان نانەکەلی",
      metaDescription:
        "چاککردنەوەی فتق لە هەولێر: فتقی سەرمیزەلان، فتقی ناوک و فتقی دیواری سک — کراوە و لاپرۆسکۆپ، بە مێش (شەبەکە)ی پێوەنداری کوالیتی. FICS، FMAS، DMAS لە نەخۆشخانەی CMC. چاوپێکەوتن حەب بکە.",
      eyebrow: "پسپۆڕی",
      h1: "نەشتەرگەری فتق لە هەولێر",
      lead: "چاککردنەوەی فتق بە نەشتەرگەری کراوە و لاپرۆسکۆپ — فتقی سەرمیزەلان، فتقی ناوک و فتقی دیواری سک — دەپلەندرێت بەدەوری ئەناتۆمی و ژیانت.",
      credentialNote: "FICS · FMAS · DMAS — چاککردنەوەی فتق بە لاپرۆسکۆپ · زیاتر لە 15 ساڵ · نەخۆشخانەی تایبەتی CMC، هەولێر",
      overviewTitle: "تێگەیشتن لە فتق",
      overview: [
        "فتق لاوازییەک یان کۆنییەک لە دیواری سکە کە بافت لە ڕێیدا دەردەکەوێت — بە زۆری کڵکێکە کە لەکاتی وەستان، تەفگ یان زەحمەتکردندا دەردەکەوێت و کاتێک دادەنیشێت کەم دەبێتەوە. فتق بە خۆی ناچاک نابێت؛ پرسیار ئەوە نییە ئایا بەڵکو کەی و چۆن چاک بکرێتەوە، بەپێی نیشانەکان، قەبارە و مەترسی.",
        "چاککردنەوە هەردووک کراوە و لاپرۆسکۆپ ئەنجام دەدرێت. لە هەردوو تەکنیکەدا مێش (شەبەکە)ی پێوەنداری کوالیتی لە کاتی پێویستدا بەکاردێت بۆ بەهێزکردنی دیوار و کەمکردنەوەی گەڕانەوە — مادە و تەکنیک شوێنی پێوەنداری ناسراو دەکەون و هەلبژاردنی نێوان کراوە و کلیلچی بۆ دۆخی تۆ ڕوون دەکرێتەوە.",
      ],
      conditionsTitle: "جۆرەکانی فتقی چارەسەری",
      conditionsLead:
        "بۆ هەر جۆرێک ڕێنمایی نەخۆشی تایبەت هەیە بە نیشانەکان و ئاماژەکانی مەترسی و هەلبژاردنەکانی چاککردنەوە. کڵک هەمیشە شایستەی هەڵسەنگاندنە — دیاریکردنی خۆییەوە پێشوازی ناکرێت.",
      conditions: [
        { name: "فتقی سەرمیزەلان", blurb: "باوەکترین جۆر — کڵکێک لە سەرمیزەلان، زیاتر لە پیاودا، زۆرجار ئاگردار لەکاتی وەستان یان زەحمەتکردن.", guide: "hernia" },
        { name: "فتقی ناوک", blurb: "کڵکێک لە ناوک یان دەوروبەری ناوک — باوە دوای دەگمەنی یان گۆڕینی کێش.", guide: "hernia" },
        { name: "فتقی زگیلە و برینی", blurb: "لە ڕێگەی برینی نەشتەرگەرییەکی پێشوو یان ناوەندی سک — هەندێک جار لاپرۆسکۆپ و هەندێک جار کراوە." },
        { name: "فتقی دووبارەبوونەوە", blurb: "فتقێک کە دوای چاککردنەوەی پێشوو گەڕایەوە — بە وردی هەڵسەنگاندن دەکرێت و تەکنیک بەپێی ئەوە دەهەڵبژێرێت." },
        { name: "فتقی پەردەی دیافراگم و گەڕانەوەی تێژ", blurb: "جۆرێکی جیاوازە — زەردو لە ڕێگەی پەردەوە دەردەکەوێت؛ زۆرجار بە کۆنترۆڵی تێژ دەچارەسەرێت و هەندێک جار نەشتەرگەری.", guide: "hiatal-hernia" },
        { name: "فتقی ئاگردار یان ئاڵۆز", blurb: "ژانی توند، کڵکی سەخت کە ناگەڕێتەوە، رشانەوە یان گەشەی سک پێویستی بە هەڵسەنگاندنی خێرا هەیە." },
      ],
      proceduresTitle: "تەکنیکەکانی چاککردنەوە",
      procedures: [
        { name: "چاککردنەوەی کراوە", blurb: "ڕێگایەکی سەلمراوە بە بێهوشیی ناوخۆیی، ئەستوونی یان گشتی — زۆرجار هەمان ڕۆژ." },
        { name: "چاککردنەوەی لاپرۆسکۆپ", blurb: "بەهێزکردن لە ژوورەوە بە کلیلچی — برینی وردتر و ئاگری کەمتر و گەڕانەوەی خێرا بۆ دۆخە گونجاوەکان." },
        { name: "چاککردنەوە بە مێش (شەبەکە)", blurb: "مێشی پێوەنداری کوالیتی دیوار بەهێز دەکاتەوە لە چاککردنەوەی کراوە و کلیلچی و گەڕانەوە دەکەمێت." },
        { name: "چاککردنەوە بە تەنها دوور", blurb: "لە فتقی وردە دیاریکراوەکاندا یان دۆخە تایبەتەکاندا چاککردنەوە بەبێ مێش دەکرێت گونجاو بێت." },
        { name: "نەشتەرگەری فتقی داروخانەیی", blurb: "فتقی گیراو یان گیرکراو داروخانەی نەشتەرگەرییە — هەڵسەنگاندنی نەخۆشخانەیی هەمان ڕۆژ." },
      ],
      whenTitle: "کەی هەڵسەنگاندن حەب بکەیت؟",
      when: [
        "کڵکێک لە سەرمیزەلان یان ناوک یان سک کە لەکاتی وەستان یان زەحمەتکردندا دەردەکەوێت.",
        "ئاگر یان هەستی کێشان لە کڵکەکەدا کە کار یان چالاکی سنور دەکات.",
        "کڵکێک کە سەخت و ئاگردار دەبێت و ناگەڕێتەوە.",
        "ژانی توند لە کڵکەکەدا لەگەڵ رشانەوە یان گەشەی سک — داروخانە ئێستا.",
      ],
      emergencyNote:
        "کڵکی فتق کە لەناکاو سەخت و ئاگردار دەبێت لەگەڵ رشانەوە، ڕاگرتن، یان گەشەی سک دەکرێت گیراو بێت — ڕاستەوخۆ بڕۆ بۆ نزیکترین بەشی داروخانە.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "چاوپێکەوتن و پشکنین: زۆربەی فتق بە کلینیکی دیاری دەکرێت؛ سۆنار کاتێک بەکاردێت کە وێنەکە ڕوون نییە.",
        "پلانی تەکنیک: کراوە یان لاپرۆسکۆپ، جۆری بێهوشی، مێش یان نەک — بە زمانی سادە ڕوونکراوەتەوە لەگەڵ چاکبوونەوەی چاوەڕوانکراو.",
        "چاککردنەوە و بەدواداچوون: بە زۆری هەمان ڕۆژ، لەگەڵ پشکنینی برین و ڕێنماییی چالاکی و سەردانی بەدواداچوون.",
      ],
      recoveryTitle: "چاکبوونەوە و بەدواداچوون",
      recovery: [
        "زۆربەی نەخۆشان هەمان ڕۆژ ڕایدەکەن و لە چەند ڕۆژ تا دوو هەفتەیەوە بۆ کاری سووک دەگەڕێنەوە، بەپێی چاککردنەوەکە و کارەکەت. ڕێنماییی هێنانی قورس تایبەت بە دۆخی تۆیە.",
        "مەترسیی گەڕانەوە بە مێشی پێوەنداری کوالیتی و تەکنیکی پسپۆڕ کەمتر دەبێت. ئاگری توندی نوێ، کڵکی سەخت، تا یان سووریی برین دوای چاککردنەوە واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری فتق",
      faqs: [
        { q: "ئایا هەموو فتقێک پێویستی بە نەشتەرگەرییە؟", a: "نەک لەناکاو — فتقی وردی بێ ئاگر هەندێک جار چاودێری دەکرێت. فتق بە خۆی ناچاک نابێت و چاککردنەوە پێشنیار دەکرێت کاتێک نیشانەکان یان قەبارە یان مەترسییەکە دادەنێت. هەڵسەنگاندن دەکات بڕیار." },
        { q: "کراوە یان کلیلچی — کامیان باشترە؟", a: "هەردووک چاککردنەوەیەکی سەلمراوە و نایابن. کلیلچی زۆرجار ئاگری برینی کەمتر و گەڕانەوەی خێراتر؛ کراوە باشترە بۆ هەندێک فتق و هەندێک نەخۆش. پێشنیارەکە تایبەت بە دۆخەکەتە." },
        { q: "مێش (شەبەکە) چییە و ئایا پارێزراوە؟", a: "مێش مادەیەکی بەهێزکەرەوەیە کە گەڕانەوە دەکەمێت. مێشی پێوەنداری کوالیتی لە چاککردنەوەی کراوە و کلیلچی بەکاردێت، لەگەڵ مێژووی درێژخایەنی پاراستنی نێودەوڵەتی؛ نیگەرانییە تایبەتەکان لە چاوپێکەوتندا دەکرێنە گفتوگۆ." },
        { q: "چەند دوای ئەوەی دەتوانم هێنان یان وەرزش بکەم؟", a: "چالاکیی سووک خێرا دەست پێدەکات؛ هێنانی قورس و وەرزشی توند بەپێی چاککردنەوەکەت ڕێنمایی دەکرێن — بە زۆری چەند هەفتەیەک. ڕێنماییی نووسراو وەردەگریت." },
        { q: "ئایا فتق دەگەڕێتەوە دوای چاککردنەوە؟", a: "مەترسیی گەڕانەوە بە مادەی پێوەنداری کوالیتی و تەکنیکی پسپۆڕ دەکەمێت — بەڵام هیچ چاککردنەوەیەک بێ مەترسی نییە. مەترسیی تایبەتت بە ڕاستەقینەیی لە چاوپێکەوتندا دەکرێتە گفتوگۆ." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS (کۆلێجی نێودەوڵەتی نەشتەرگەران، 2021)، FMAS و DMAS (نەشتەرگەری کەمترین چوونەژوورەوە، 2023). پسپۆڕی سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر، لەگەل زیاتر لە 15 ساڵ ئەزموونی نەشتەرگەری.",
      ctaTitle: "هەڵسەنگاندنی فتق حەب بکە",
      ctaBody:
        "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر. هەر وێنە یان تۆماری نەشتەرگەرییەکی پێشووت بهێنە.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت هەڵسەنگاندنی فتق داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە ڕێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────── LAPAROSCOPIC SURGERY ───────────────────────
  "laparoscopic-surgery": {
    schemaName: "Laparoscopic Surgery",
    guides: ["laparoscopy", "gallbladder", "hernia"],
    bookService: "laparoscopy",
    en: {
      metaTitle: "Laparoscopic (Keyhole) Surgery in Erbil — Dr. Harman Saber Nanekeli",
      metaDescription:
        "Keyhole surgery in Erbil: laparoscopic gallbladder, hernia and appendix surgery with smaller scars and faster recovery. FMAS, DMAS at CMC Hospital. Book a consultation.",
      eyebrow: "Specialty",
      h1: "Laparoscopic (Keyhole) Surgery in Erbil",
      lead: "Minimal-access surgery through small ports — less wound pain, shorter recovery and tiny scars for suitable cases across the abdomen.",
      credentialNote: "FMAS & DMAS — Fellowship & Diploma in Minimal Access Surgery (2023) · FICMS-GS · FICS · 15+ years",
      overviewTitle: "What keyhole surgery means",
      overview: [
        "Laparoscopic surgery is performed through small ports (typically 5–12 mm) using a camera and long instruments, with the abdomen gently inflated. Patients often walk the same day, have less wound pain, and return to activity sooner than after open surgery.",
        "Dr. Harman holds both the Fellowship and Diploma in Minimal Access Surgery (FMAS & DMAS, 2023) and performs a wide range of laparoscopic procedures. A core safety principle: converting to open during an operation is a safety decision for the patient — never a failure — and the team is trained for both routes.",
      ],
      conditionsTitle: "Conditions treated keyhole",
      conditionsLead:
        "Suitability depends on your anatomy, history and the condition — the assessment decides which approach fits you. Each linked guide has full detail.",
      conditions: [
        { name: "Gallstones & gallbladder disease", blurb: "Laparoscopic cholecystectomy — the standard of care for most symptomatic gallbladders.", guide: "gallbladder" },
        { name: "Inguinal & umbilical hernias", blurb: "Laparoscopic reinforcement from inside — less wound pain, quick return.", guide: "hernia" },
        { name: "Appendicitis", blurb: "Keyhole appendicectomy where appropriate, open when safer." },
        { name: "Diagnostic laparoscopy", blurb: "When scans and tests do not answer the question, a look inside can." },
        { name: "Abdominal pain of uncertain cause", blurb: "Assessment first — keyhole exploration only when it changes management." },
        { name: "Soft-tissue & minor laparoscopic procedures", blurb: "Selected procedures combine minimal access with day-case care." },
      ],
      proceduresTitle: "Procedures & technique",
      procedures: [
        { name: "Laparoscopic cholecystectomy", blurb: "Gallbladder removal through small ports — often day-case or one overnight stay." },
        { name: "Laparoscopic hernia repair", blurb: "Intraperitoneal reinforcement with quality-standard mesh (mēsh / shebēkē) where indicated." },
        { name: "Laparoscopic appendicectomy", blurb: "For appendicitis when the situation permits." },
        { name: "Diagnostic laparoscopy", blurb: "Camera assessment of the abdomen with same-session treatment when appropriate." },
        { name: "Open conversion when safer", blurb: "If safety demands it, the operation continues open — planned for, and explained afterwards." },
      ],
      whenTitle: "When to ask about keyhole options",
      when: [
        "A condition commonly treated keyhole (gallbladder, hernia, appendix) with recurring symptoms.",
        "A previous open operation in the same area — approach is chosen carefully.",
        "You were told you need open surgery — a second opinion on approach is reasonable.",
        "Severe pain, fever or vomiting with an abdominal condition — urgent assessment now.",
      ],
      emergencyNote:
        "Keyhole surgery is planned care. Acute severe abdominal pain, vomiting that will not stop, or fainting means the nearest emergency department — not a clinic booking.",
      journeyTitle: "Your care journey",
      journey: [
        "Assessment: history, examination and the tests that decide the approach — open vs keyhole is a shared decision.",
        "Preparation: simple pre-op steps, anaesthetic review, and clear answers about scars, ports and recovery.",
        "Surgery & recovery: small-port surgery, same-day mobilisation for most, and follow-up with specific activity guidance.",
      ],
      recoveryTitle: "Recovery & what to expect",
      recovery: [
        "Most keyhole patients walk the same day and return to desk work within days; heavier work depends on the procedure. Port sites heal to small scars over weeks.",
        "Shoulder-tip pain for a day or two after keyhole surgery is common (gas-related) and settles. New severe abdominal pain, fever, repeated vomiting or wound redness means contact the clinic or go to the nearest emergency department.",
      ],
      faqTitle: "Keyhole surgery — common questions",
      faqs: [
        { q: "Is keyhole surgery better than open?", a: "For many suitable cases it means less pain, shorter recovery and smaller scars. Open surgery remains the right and sometimes safer choice — the approach is tailored to your case." },
        { q: "What if the operation has to be converted to open?", a: "Conversion is a safety decision made in your interest during surgery. The team is prepared for both routes, and the reasons are explained to you afterwards." },
        { q: "Will I have big scars?", a: "Port scars are typically 5–12 mm and fade over weeks to months. Photographs of typical healing are shown at consultation." },
        { q: "How long is the hospital stay?", a: "Many keyhole procedures are day-case or one overnight stay; complex cases may need longer. Your plan is discussed before surgery." },
        { q: "Who should do my keyhole surgery?", a: "A surgeon trained and current in minimal access techniques — FMAS/DMAS-level training plus years of operating — with a hospital setup that supports both keyhole and open surgery." },
      ],
      authorityTitle: "Your surgeon",
      authority:
        "Dr. Harman Saber Nanekeli — MBChB, FICMS-GS (Iraqi Board, 2016), FICS (2021), FMAS & DMAS (Fellowship & Diploma in Minimal Access Surgery, 2023), FGIE (2023), FLBS (2023). Senior Specialist at CMC Private Hospital, Erbil.",
      ctaTitle: "Book a keyhole surgery consultation",
      ctaBody:
        "Saturday to Wednesday, 16:00–19:30 (Iraq time), CMC Private Hospital, Koya Street, Erbil.",
      whatsappPrefill: "Hello Dr. Harman, I would like to ask about keyhole surgery options.",
      disclaimer:
        "This page is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "جراحة المنظار (المفتاحية) في أربيل — د. هرمان صابر نانكيلي",
      metaDescription:
        "جراحة المفتاح في أربيل: منظار المرارة والفتحة والزائدة بندوب أصغر وتعافٍ أسرع. FMAS، DMAS في مستشفى CMC. احجز استشارة.",
      eyebrow: "التخصص",
      h1: "جراحة المنظار (المفتاحية) في أربيل",
      lead: "جراحة الحد الأدنى للدخول عبر منافذ صغيرة — ألم جرح أقل وتعافٍ أقصر وندوب دقيقة للحالات المناسبة في البطن.",
      credentialNote: "FMAS و DMAS — زمالة ودبلوم الجراحة بالحد الأدنى للدخول (2023) · البورد العراقي · FICS · أكثر من 15 عاماً",
      overviewTitle: "ماذا تعني جراحة المفتاح؟",
      overview: [
        "تُجرى جراحة المنظار عبر منافذ صغيرة (عادة 5–12 ملم) بكاميرا وأدوات طويلة مع نفخ البطن بلطف. يمشي المرضى غالباً في نفس اليوم، مع ألم جرح أقل وعودة أسرع للنشاط مقارنة بالجراحة المفتوحة.",
        "الدكتور هرمان حاصل على الزمالة والدبلوم في الجراحة بالحد الأدنى للدخول (2023) ويجرى طيفاً واسعاً من الإجراءات. مبدأ السلامة الأساسي: التحويل إلى المفتوح أثناء العملية قرار سلامة للمريض — وليس أبداً فشلاً — والفريق مدرّب للمسارين.",
      ],
      conditionsTitle: "الحالات التي تُعالج بالمنظار",
      conditionsLead:
        "الملاءمة تعتمد على تشريحك وتاريخك والحالة — التقييم هو ما يقرر أي أسلوب يناسبك. كل دليل مرتبط يحوي التفاصيل كاملة.",
      conditions: [
        { name: "حصوات المرارة وأمراضها", blurb: "استئصال المرارة بالتنظيرية — المعيار الذهبي لمعظم المرارة المسببة للأعراض.", guide: "gallbladder" },
        { name: "الفتق الإربي والسفري", blurb: "تقوية بالتنظيرية من الداخل — ألم جرح أقل وعودة سريعة.", guide: "hernia" },
        { name: "التهاب الزائدة", blurb: "استئصال الزائدة بالمنظار عند الملاءمة، ومفتوح عندما يكون أأمن." },
        { name: "منظار تشخيصي", blurb: "عندما لا تجيب الفحوصات على السؤال، قد يجيب النظر إلى الداخل." },
        { name: "ألم بطن غير محدد السبب", blurb: "التقييم أولاً — الاستكشاف بالمنظار فقط عندما يغيّر الخطة." },
        { name: "إجراءات منظارية أخرى", blurb: "إجراءات مختارة تجمع الحد الأدنى للدخول برعاية في اليوم نفسه." },
      ],
      proceduresTitle: "الإجراءات والتقنية",
      procedures: [
        { name: "استئصال المرارة بالتنظيرية", blurb: "إزالة المرارة عبر منافذ صغيرة — غالباً في اليوم نفسه أو ليلة واحدة." },
        { name: "إصلاح الفتق بالتنظيرية", blurb: "تقوية داخلية بشبكة (ميش) بمعايير جودة عند الاستطاعة." },
        { name: "استئصال الزائدة بالتنظيرية", blurb: "لالتهاب الزائدة عندما تسمح الحالة." },
        { name: "منظار تشخيصي", blurb: "تقييم بالكاميرا مع علاج في الجلسة نفسها عند الملاءمة." },
        { name: "التحويل للمفتوح عندما يكون أأمن", blurb: "إذا اقتضت السلامة، تستمر العملية مفتوحة — مخطط لها وتُشرح لاحقاً." },
      ],
      whenTitle: "متى تسأل عن خيارات المنظار؟",
      when: [
        "حالة تُعالج عادة بالتنظيرية (مرارة، فتق، زائدة) بأعراض متكررة.",
        "عملية مفتوحة سابقة في المنطقة نفسها — يُختار الأسلوب بعناية.",
        "قيل لك أنك تحتاج جراحة مفتوحة — رأي ثانٍ حول الأسلوب معقول.",
        "ألم شديد أو حمى أو تقيؤ مع حالة بطنية — تقييم عاجل الآن.",
      ],
      emergencyNote:
        "جراحة المنظار رعاية مخططة. ألم بطن حاد شديد، أو تقيؤ لا يتوقف، أو إغماء يعني أقرب قسم طوارئ — لا حجز عيادة.",
      journeyTitle: "رحلة العلاج",
      journey: [
        "التقييم: التاريخ والفحص والفحوصات التي تقرر الأسلوب — المفتوح مقابل المنظار قرار مشترك.",
        "التحضير: خطوات بسيطة قبل العملية، مراجعة التخدير، وإجابات واضحة عن الندوب والمنافذ والتعافي.",
        "الجراحة والتعافي: جراحة منافذ صغيرة، حركة في نفس اليوم لمعظم المرضى، ومتابعة بإرشادات نشاط محددة.",
      ],
      recoveryTitle: "التعافي وما تتوقعه",
      recovery: [
        "معظم مرضى المنظار يمشون في نفس اليوم ويعودون للعمل المكتبي خلال أيام؛ والعمل الأثقل يعتمد على الإجراء. تلتئم مواقع المنافذ إلى ندوب صغيرة خلال أسابيع.",
        "ألم الكتف لليوم أو يومين بعد المنظار شائع (مرتبط بالغاز) ويزول. ألم بطن شديد جديد أو حمى أو تقيؤ متكرر أو احمرار الجرح تعني الاتصال بالعيادة أو الذهاب لأقرب طوارئ.",
      ],
      faqTitle: "أسئلة شائعة — جراحة المنظار",
      faqs: [
        { q: "هل المنظار أفضل من المفتوح؟", a: "للكثير من الحالات المناسبة يعني ألماً أقل وتعافياً أقصر وندوباً أصغر. الجراحة المفتوحة تبقى الخيار الصحيح وأحياناً الأأمن — الأسلوب يُصمم لحالتك." },
        { q: "ماذا لو اضطررت العملية للتحويل إلى المفتوح؟", a: "التحويل قرار سلامة يُتخذ لمصلحتك أثناء الجراحة. الفريق مستعد للمسارين، وتُشرح الأسباب لك لاحقاً." },
        { q: "هل سأبقى بندوب كبيرة؟", a: "ندوب المنافذ عادة 5–12 ملم وتخفت خلال أسابيع إلى أشهر. تُعرض صور لالتئام نموذجي في الاستشارة." },
        { q: "كم مدة البقاء في المستشفى؟", a: "كثير من إجراءات المنظار في اليوم نفسه أو ليلة واحدة؛ والحالات المركبة قد تحتاج أطول. تُناقش خطتك قبل الجراحة." },
        { q: "من ينبغي أن يجرى جراحي بالمنظار؟", a: "جراح مدرّب وحالي في تقنيات الحد الأدنى للدخول — تدريب بمستوى FMAS/DMAS مع سنوات من العمليات — وبمستشفى تدعم المنظار والمفتوح معاً." },
      ],
      authorityTitle: "الجراح الخاص بك",
      authority:
        "الدكتور هرمان صابر نانكيلي — بكالوريوس طب وجراحة، البورد العراقي (2016)، FICS (2021)، FMAS و DMAS (الجراحة بالحد الأدنى للدخول، 2023)، FGIE (2023)، FLBS (2023). أخصائي أول في مستشفى CMC الخاص، أربيل.",
      ctaTitle: "احجز استشارة جراحة المنظار",
      ctaBody: "السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، مستشفى CMC الخاص، شارع كويه، أربيل.",
      whatsappPrefill: "مرحباً دكتور هرمان، أود السؤال عن خيارات جراحة المنظار.",
      disclaimer:
        "هذه الصفحة للتثقيف ولا تغني عن الاستشارة ولا تُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الطوارئ توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری لاپرۆسکۆپ (کلیلچی) لە هەولێر — د. هەرمان صابر نانەکەلی",
      metaDescription:
        "نەشتەرگەری کلیلچی لە هەولێر: لاپرۆسکۆپی زەرداو، فتق و زائیدە بە برینی وردتر و چاکبوونەوەی خێراتر. FMAS، DMAS لە نەخۆشخانەی CMC. چاوپێکەوتن حەب بکە.",
      eyebrow: "پسپۆڕی",
      h1: "نەشتەرگەری لاپرۆسکۆپ (کلیلچی) لە هەولێر",
      lead: "نەشتەرگەری کەمترین چوونەژوورەوە بە کۆنە وردەکان — ئاگری برینی کەمتر، چاکبوونەوەی کورتتر و برینی زۆرد بۆ دۆخە گونجاوەکانی سک.",
      credentialNote: "FMAS و DMAS — هاوەری و دیپلۆمی نەشتەرگەری کەمترین چوونەژوورەوە (2023) · تەواوی نەشتەرگەری گشتی · FICS · زیاتر لە 15 ساڵ",
      overviewTitle: "نەشتەرگەری کلیلچی چی واتا دەکات؟",
      overview: [
        "نەشتەرگەری لاپرۆسکۆپ بە کۆنە وردەکان (بە زۆری ٥–١٢ ملم) بە کامێرا و ئامرازی درێژ ئەنجام دەدرێت و سک بە ئاوازی نەرم دادەکرێتەوە. نەخۆشان زۆرجار هەمان ڕۆژ ڕادەکەن، ئاگری برینیان کەمترە و گەڕانەوەیان خێراترە لە بەراورد بە نەشتەرگەری کراوە.",
        "د. هەرمان هەردووک هاوەری و دیپلۆمی نەشتەرگەری کەمترین چوونەژوورەوەی هەیە (2023) و زنجیرەی بەرگانی نەشتەرگەری لاپرۆسکۆپ دەکات. بنەمای پاراستنی سەرەکی: گۆڕین بۆ کراوە لە کاتی نەشتەرگەرییەکەدا بڕیاری پاراستنی نەخۆشە — هەرگیز سەرکەوتن نییە — و تیم بۆ هەردوو ڕێگا ئامادەیە.",
      ],
      conditionsTitle: "کێشەکانی کلیلچی",
      conditionsLead:
        "گونجاویی پشت بە ئەناتۆمی، مێژوو و کێشەکەتەوە — هەڵسەنگاندن دەکات کام ڕێگا گونجایت. هەر ڕێنمایییەکی بەستراو وردەکاری تەواوی هەیە.",
      conditions: [
        { name: "بەردی زەرداو و کێشەکانی زەرداو", blurb: "دەرخستنی زەرداو بە لاپرۆسکۆپ — پێوەنداری ئاسایی بۆ زۆربەی زەرداوی نیشانەدار.", guide: "gallbladder" },
        { name: "فتقی سەرمیزەلان و ناوک", blurb: "بەهێزکردن لە ژوورەوە بە کلیلچی — ئاگری برینی کەمتر و گەڕانەوەی خێرا.", guide: "hernia" },
        { name: "لووتکەی زائیدەی دووایی", blurb: "دەرخستنی زائیدە بە کلیلچی کاتێک دۆخ ڕێگە پێدەدات، و کراوە کاتێک پارێزراوتر بێت." },
        { name: "لاپرۆسکۆپی دیاریکەر", blurb: "کاتێک تاقیکردنەوەکان وەڵامی پرسیار نادەن، سەیرکردنی ناوەڕاست دەتوانێت." },
        { name: "ئاگری سکی بێ هۆکاری دیاریکراو", blurb: "هەڵسەنگاندنی یەکەم — گەڕانەوەی کلیلچی تەنها کاتێک پلان بگۆڕێت." },
        { name: "نەشتەرگەرییەکانی تر", blurb: "نەشتەرگەرییە دیاریکراوەکان کەمترین چوونەژوورەوە لەگەڵ چارەسەری هەمان ڕۆژ تێکەڵ دەکەن." },
      ],
      proceduresTitle: "نەشتەرگەرییەکان و تەکنیک",
      procedures: [
        { name: "دەرخستنی زەرداو بە لاپرۆسکۆپ", blurb: "لابردنی زەرداو بە کۆنە وردەکان — زۆرجار هەمان ڕۆژ یان شەویەک." },
        { name: "چاککردنەوەی فتق بە لاپرۆسکۆپ", blurb: "بەهێزکردنی ناوەڕاست بە مێش (شەبەکە)ی پێوەنداری کوالیتی لە کاتی پێویستدا." },
        { name: "دەرخستنی زائیدە بە لاپرۆسکۆپ", blurb: "بۆ لووتکەی زائیدەی دووایی کاتێک دۆخ ڕێگە پێدەدات." },
        { name: "لاپرۆسکۆپی دیاریکەر", blurb: "هەڵسەنگاندن بە کامێرا لەگەڵ چارەسەری لە هەمان دانیشتندا کاتێک گونجاو بێت." },
        { name: "گۆڕین بۆ کراوە کاتێک پارێزراوترە", blurb: "ئەگەر پاراستن داوا بکات، نەشتەرگەرییەکە بەردەوام دەبێت بە کراوە — بۆی دەپلەندرێت و دوایەوە ڕوون دەکرێتەوە." },
      ],
      whenTitle: "کەی دەربارەی کلیلچی بپرسیت؟",
      when: [
        "کێشەیەک کە زۆرجار بە کلیلچی دەچارەسەرێت (زەرداو، فتق، زائیدە) لەگەڵ نیشانەی دووبارەبوونەوە.",
        "نەشتەرگەریی کراوەی پێشوو لە هەمان شوێن — ڕێگا بە وردی دەهەڵبژێرێت.",
        "تۆڵانت پێت ڵابوو کە پێویستت بە نەشتەرگەریی کراوەیە — لێکۆڵینەوەی دووەم دەربارەی ڕێگا سەردانییە.",
        "ژانی توند یان تا یان رشانەوە لەگەڵ کێشەیەکی سک — هەڵسەنگاندنی خێرا ئێستا.",
      ],
      emergencyNote:
        "نەشتەرگەری لاپرۆسکۆپ چارەسەریی پلانکراوە. ئاگری توندی سک، رشانەوەی ناوازە، یان لەخۆچوون واتای نزیکترین بەشی داروخانەیە — نەک حەبکردنی کلینیک.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "هەڵسەنگاندن: مێژوو، پشکنین و ئەو تاقیکردنەوانەی بڕیار دەدەن — کراوە بەرامبەر کلیلچی بڕیارێکی هاوبەشە.",
        "ئامادەکاری: هەنگاوە سووکەکانی پێش نەشتەرگەری، پێداچوونەوەی بێهوشی، و وەڵامە ڕوونەکان دەربارەی برین، کۆن و چاکبوونەوە.",
        "نەشتەرگەری و چاکبوونەوە: نەشتەرگەریی کۆنە ورد، جووڵەی هەمان ڕۆژ بۆ زۆربەی نەخۆشان، و بەدواداچوون لەگەڵ ڕێنماییی چالاکیی تایبەت.",
      ],
      recoveryTitle: "چاکبوونەوە و ئەوەی چاوەڕێتیت",
      recovery: [
        "زۆربەی نەخۆشانی کلیلچی هەمان ڕۆژ ڕادەکەن و لە چەند ڕۆژدا بۆ کاری دانیشتوو دەگەڕێنەوە؛ کاری قورستر پشت بە نەشتەرگەرییەکەتەوە. شوێنەکانی کۆن لە ماوەی هەفتەکاندا برینی زۆرد دەبن.",
        "ئاگری شانە بۆ ڕۆژێک یان دوو ڕۆژ دوای کلیلچی باوە (پەیوەندی بە گازەوە) و دەکەوێت. ئاگری توندی نوێ، تا، رشانەوەی دووبارە یان سووریی برین واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری کلیلچی",
      faqs: [
        { q: "ئایا کلیلچی باشترە لە کراوە؟", a: "بۆ زۆر لە دۆخە گونجاوەکان ئاگری کەمتر و چاکبوونەوەی کورتتر و برینی وردتر. نەشتەرگەری کراوە هەلبژاردنی ڕاست دەمێنێتەوە و هەندێک جار پارێزراوتر — ڕێگا تایبەت بە دۆخی تۆیە." },
        { q: "چی دەبێت ئەگەر نەشتەرگەرییەکە بگۆڕدرێت بۆ کراوە؟", a: "گۆڕین بڕیاری پاراستنە کە بۆ سوودی تۆ لە کاتی نەشتەرگەرییەکەدا دەکرێت. تیمەکە بۆ هەردوو ڕێگا ئامادەیە و هۆکارەکان دوایەوە ڕوون دەکرێنەوە." },
        { q: "ئایا برینی گەورەم دەمێنێتەوە؟", a: "برینەکانی کۆن بە زۆری ٥–١٢ ملن و لە ماوەی هەفتە تا مانگاندا دەکەون. وێنەکانی چاکبوونەوەی ئاسایی لە چاوپێکەوتندا پیشان دەدرێن." },
        { q: "ماوەی ماندن لە نەخۆشخانە چەندە؟", a: "زۆر لە نەشتەرگەرییەکانی کلیلچی هەمان ڕۆژ یان شەویەکن؛ دۆخە ئاڵۆزەکان دەکرێت درێژتر پێویستیان بێت. پلانەکەت پێش نەشتەرگەری دەکرێتە گفتوگۆ." },
        { q: "کە دەبێت نەشتەرگەری کلیلچیم بکات؟", a: "نەشتەرگەرێکی ئامادەکراو و نوێ لە تەکنیکەکانی کەمترین چوونەژوورەوەدا — ئامادەکاریی FMAS/DMAS لەگەڵ ساڵانی نەشتەرگەری — لەگەڵ نەخۆشخانەیەک کە کلیلچی و کراوە پشتگیری دەکات." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS (2021)، FMAS و DMAS (نەشتەرگەری کەمترین چوونەژوورەوە، 2023)، FGIE (2023)، FLBS (2023). پسپۆڕی سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
      ctaTitle: "چاوپێکەوتنی نەشتەرگەری کلیلچی حەب بکە",
      ctaBody: "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت لە هەلبژاردنەکانی نەشتەرگەری کلیلچی بپرسم.",
      disclaimer:
        "ئەم پەڕەیە ڕێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────── COLORECTAL SURGERY ───────────────────────
  "colorectal-surgery": {
    schemaName: "Colorectal Surgery",
    guides: ["colorectal"],
    bookService: "colorectal",
    en: {
      metaTitle: "Colorectal & Proctology Surgery in Erbil — Laser & Open | Dr. Harman Nanekeli",
      metaDescription:
        "Colorectal surgery in Erbil: haemorrhoids (laser & surgical), fissure, fistula, pilonidal cyst and colonoscopy at CMC Hospital. FGIE, FMAS. Book a consultation.",
      eyebrow: "Specialty",
      h1: "Colorectal & Proctology Surgery in Erbil",
      lead: "Assessment and treatment of conditions of the colon, rectum and anal region — with both conventional surgery and laser techniques.",
      credentialNote: "Advanced laser proctology training · FGIE (GI Endoscopy, 2023) · FMAS · DMAS · FICMS-GS",
      overviewTitle: "Colorectal & anal conditions",
      overview: [
        "Colorectal and anal problems — haemorrhoids, fissure, fistula, pilonidal disease, rectal bleeding and bowel complaints — are common, treatable, and often delayed out of embarrassment. Assessment is straightforward and dignified; bleeding always deserves review to exclude serious causes.",
        "Dr. Harman treats these conditions with both conventional surgery and laser techniques, and performs colonoscopy and lower endoscopy (FGIE, 2023). Every plan starts with correct diagnosis — fissure and stenosis are different conditions, and treatment follows the diagnosis, not the guess.",
      ],
      conditionsTitle: "Conditions treated",
      conditionsLead:
        "Full detail lives in the colorectal patient guide. Red-flag symptoms (heavy bleeding, black stools, weight loss) need prompt assessment.",
      conditions: [
        { name: "Haemorrhoids (piles)", blurb: "Pain, bleeding and prolapse — treated by banding, laser or surgery depending on grade.", guide: "colorectal" },
        { name: "Anal fissure", blurb: "A painful tear at the anal margin — medical first, surgery for stubborn cases.", guide: "colorectal" },
        { name: "Anal fistula", blurb: "An abnormal track near the anus — assessed with careful examination and imaging.", guide: "colorectal" },
        { name: "Anal stenosis", blurb: "Narrowing of the anal canal — a specific condition needing specific treatment.", guide: "colorectal" },
        { name: "Pilonidal cyst (hair cyst)", blurb: "Recurrent infection in the natal cleft — surgical options for recurring disease.", guide: "colorectal" },
        { name: "Rectal bleeding", blurb: "Always assessed seriously — from benign causes to conditions that must be excluded.", guide: "colorectal" },
        { name: "Colon & rectal cancer", blurb: "Assessment, staging support and surgery within a multidisciplinary plan.", guide: "colorectal" },
        { name: "Constipation & bowel complaints", blurb: "Structured evaluation before any intervention." },
      ],
      proceduresTitle: "Procedures performed",
      procedures: [
        { name: "Laser haemorrhoidoplasty", blurb: "A modern, sphincter-friendly option for suitable grades of haemorrhoids." },
        { name: "Conventional haemorrhoid surgery", blurb: "Open techniques for advanced or complicated disease." },
        { name: "Fissure surgery (sphincterotomy)", blurb: "For chronic fissures that do not respond to medical treatment." },
        { name: "Fistula surgery", blurb: "Track-specific techniques chosen to protect continence." },
        { name: "Pilonidal cyst surgery", blurb: "Excision and repair techniques selected to reduce recurrence." },
        { name: "Colonoscopy & lower endoscopy", blurb: "Diagnostic and therapeutic endoscopy (FGIE-trained)." },
        { name: "Colorectal cancer surgery", blurb: "Resection within multidisciplinary care, coordinated with oncology." },
      ],
      whenTitle: "When to book an assessment",
      when: [
        "Rectal bleeding — even a single episode deserves review.",
        "Pain, itching or a lump at the anus that keeps returning.",
        "Black or very dark stools, or bleeding with weight loss.",
        "Severe anal pain with fever or inability to sit — urgent assessment now.",
      ],
      emergencyNote:
        "Heavy rectal bleeding, black stools with dizziness, or severe anal pain with fever and swelling means urgent care — contact the clinic or go to the nearest emergency department now.",
      journeyTitle: "Your care journey",
      journey: [
        "Consultation: respectful, straightforward discussion of symptoms — embarrassment is common and unnecessary here.",
        "Examination & diagnosis: gentle examination, and endoscopy or imaging when indicated — the diagnosis decides the treatment.",
        "Treatment & follow-up: medical, laser or surgical options with clear aftercare instructions and follow-up.",
      ],
      recoveryTitle: "Recovery & aftercare",
      recovery: [
        "Most proctology procedures allow same-day discharge with simple aftercare: hygiene guidance, stool softeners if needed, and pain control. Laser options often mean less post-op pain.",
        "Bleeding that persists or increases, fever, or urinary difficulty after an anal procedure means contact the clinic or go to the nearest emergency department.",
      ],
      faqTitle: "Colorectal & proctology — common questions",
      faqs: [
        { q: "Is rectal bleeding always haemorrhoids?", a: "No. Haemorrhoids are common, but bleeding can have other causes that must be excluded by assessment — sometimes including endoscopy. Never assume." },
        { q: "Is laser better than surgery for piles?", a: "Laser is an excellent option for suitable grades, with less pain and quick recovery; advanced disease may need conventional surgery. The grade decides." },
        { q: "Will surgery affect continence?", a: "Techniques are chosen to protect the sphincter, and continence risk is discussed openly for your specific procedure before consent." },
        { q: "How private is the examination?", a: "Completely professional and discreet — a chaperone arrangement is respected, and only clinically necessary staff attend." },
        { q: "Do I need a colonoscopy?", a: "Not everyone does. Endoscopy is recommended when symptoms, age or examination findings justify it — the reasons are always explained first." },
      ],
      authorityTitle: "Your surgeon",
      authority:
        "Dr. Harman Saber Nanekeli — MBChB, FICMS-GS (Iraqi Board, 2016), FICS, FMAS & DMAS (2023), FGIE (Fellowship in Upper & Lower GI Endoscopy, 2023), FLBS (2023), with advanced laser proctology training. Senior Specialist at CMC Private Hospital, Erbil.",
      ctaTitle: "Book a colorectal consultation",
      ctaBody:
        "Saturday to Wednesday, 16:00–19:30 (Iraq time), CMC Private Hospital, Koya Street, Erbil.",
      whatsappPrefill: "Hello Dr. Harman, I would like to request a colorectal consultation.",
      disclaimer:
        "This page is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "جراحة القولون والمستقيم والبروكتولوجيا في أربيل — ليزر وتقليدي | د. هرمان نانكيلي",
      metaDescription:
        "جراحة القولون والمستقيم في أربيل: البواسير (ليزر وجراحة)، الشق، الناسور، الكيسة الشعرية وتنظير القولون في مستشفى CMC. FGIE، FMAS. احجز استشارة.",
      eyebrow: "التخصص",
      h1: "جراحة القولون والمستقيم والبروكتولوجيا في أربيل",
      lead: "تقييم وعلاج أمراض القولون والمستقيم والمنطقة الشرجية — بالجراحة التقليدية وبتقنيات الليزر.",
      credentialNote: "تدريب متقدم في الليزر البروكتولوجي · FGIE (تنظير الجهاز الهضمي، 2023) · FMAS · DMAS · البورد العراقي",
      overviewTitle: "أمراض القولون والمستقيم والشرج",
      overview: [
        "مشاكل القولون والمستقيم والشرج — البواسير، الشق، الناسور، الكيسة الشعرية، نزيف المستقيم وشكاوى الأمعاء — شائعة وقابلة للعلاج وغالباً يتأخر الحديث عنها خجلاً. التقييم بسيط ومحترم؛ والنزيف يستحق مراجعة دائماً لاستبعاد الأسباب الخطيرة.",
        "يعالج الدكتور هرمان هذه الحالات بالجراحة التقليدية وبتقنيات الليزر، ويجرى تنظير القولون والجهاز الهضمي السفلي (FGIE، 2023). كل خطة تبدأ بتشخيص صحيح — الشق والتضييق حالة مختلفان، والعلاج يتبع التشخيص لا التخمين.",
      ],
      conditionsTitle: "الحالات المُعالجة",
      conditionsLead:
        "التفاصيل كاملة في دليل القولون والمستقيم. الأعراض الخطرة (نزيف غزير، براز أسود، فقدان وزن) تحتاج تقييماً عاجلاً.",
      conditions: [
        { name: "البواسير", blurb: "ألم ونزيف وتدلي — تُعالج بالربط أو الليزر أو الجراحة حسب الدرجة.", guide: "colorectal" },
        { name: "شق الشرج", blurb: "تمزق مؤلم عند حافة الشرج — طبي أولاً، وجراحة للحالات العنيدة.", guide: "colorectal" },
        { name: "الناسور الشرجي", blurb: "مجرى غير طبيعي قرب الشرج — يُقيَّم بفحص دقيق وتصوير.", guide: "colorectal" },
        { name: "تضييق الشرج", blurb: "تضييق القناة الشرجية — حالة خاصة تحتاج علاجاً خاصاً.", guide: "colorectal" },
        { name: "الكيسة الشعرية", blurb: "التهاب متكرر بين المؤخرة — خيارات جراحية للمرض المتكرر.", guide: "colorectal" },
        { name: "نزيف المستقيم", blurb: "يُقيَّم بجدية دائماً — من أسباب حميدة إلى حالات يجب استبعادها.", guide: "colorectal" },
        { name: "سرطان القولون والمستقيم", blurb: "تقييم ودعم تدرج وضعي وجراحة ضمن خطة متعددة التخصصات.", guide: "colorectal" },
        { name: "الإمساك وشكاوى الأمعاء", blurb: "تقييم منظم قبل أي تدخل." },
      ],
      proceduresTitle: "الإجراءات",
      procedures: [
        { name: "ليزر البواسير", blurb: "خيار حديث محفوظ للعضلة لدرجات البواسير المناسبة." },
        { name: "جراحة البواسير التقليدية", blurb: "تقنيات مفتوحة للمرض المتقدم أو المعقّد." },
        { name: "جراحة الشق", blurb: "للحالات المزمنة التي لا تستجيب للعلاج الطبي." },
        { name: "جراحة الناسور", blurb: "تقنيات خاصة بالمجرى تُختار لحماية الإمساك (التحكم بالبراز)." },
        { name: "جراحة الكيسة الشعرية", blurb: "استئصال وترميم بتقنيات تقلل العودة." },
        { name: "تنظير القولون", blurb: "تنظير تشخيصي وعلاجي (تدريب FGIE)." },
        { name: "جراحة سرطان القولون", blurb: "استئصال ضمن رعاية متعددة التخصصات منسقة مع الأورام." },
      ],
      whenTitle: "متى تحجز تقييماً؟",
      when: [
        "نزيف المستقيم — حتى حلقة واحدة تستحق مراجعة.",
        "ألم أو حكة أو كتلة عند الشرج تتكرر.",
        "براز أسود أو داكن جداً، أو نزيف مع فقدان وزن.",
        "ألم شرجي شديد مع حمى أو عدم القدرة على الجلوس — تقييم عاجل الآن.",
      ],
      emergencyNote:
        "نزيف مستقيم غزير، أو براز أسود مع دوخة، أو ألم شرجي شديد مع حمى وتورم يعني رعاية عاجلة — اتصل بالعيادة أو توجه لأقرب طوارئ الآن.",
      journeyTitle: "رحلة العلاج",
      journey: [
        "الاستشارة: نقاش محترم وبسيط للأعراض — الخجل شائع وغير ضروري هنا.",
        "الفحص والتشخيص: فحص لطيف، وتنظير أو تصوير عند الاستطاعة — التشخيص هو ما يقرر العلاج.",
        "العلاج والمتابعة: خيارات طبية أو ليزر أو جراحية مع تعليمات واضحة للمتابعة.",
      ],
      recoveryTitle: "التعافي والعناية اللاحقة",
      recovery: [
        "معظم إجراءات البروكتولوجيا تسمح بالخروج في نفس اليوم مع عناية بسيطة: إرشادات النظافة، ملينات عند الحاجة، وضبط الألم. الليزر غالباً يعني ألم أقل بعد العملية.",
        "نزيف مستمر أو متزايد، أو حمى، أو صعوبة بولية بعد إجراء شرجي تعني الاتصال بالعيادة أو الذهاب لأقرب طوارئ.",
      ],
      faqTitle: "أسئلة شائعة — القولون والمستقيم",
      faqs: [
        { q: "هل نزيف المستقيم دائماً بواسير؟", a: "لا. البواسير شائعة، لكن النزيف قد يكون لأسباب أخرى يجب استبعادها بالتقييم — وأحياناً بالتنظير. لا تفترق أبداً." },
        { q: "هل الليزر أفضل من الجراحة للبواسير؟", a: "الليزر خيار ممتاز للدرجات المناسبة، بألم أقل وتعافٍ سريع؛ والمرض المتقدم قد يحتاج جراحة تقليدية. الدرجة هي ما تقرر." },
        { q: "هل تؤثر الجراحة على التحكم بالبراز؟", a: "تُختار التقنيات لحماية العضلة، ويُناقش خطر التحكم بوضوح لإجراءك المحدد قبل الموافقة." },
        { q: "ما مدى خصوصية الفحص؟", a: "مهني ومحرَّم تماماً — تُحترم ترتيبات المرافق، ولا يحضر إلا الطاقم الضروري سريرياً." },
        { q: "هل أحتاج تنظير القولون؟", a: "ليس الجميع. يُنصح بالتنظير عندما تبرره الأعراض أو السن أو نتائج الفحص — وتُشرح الأسباب دائماً أولاً." },
      ],
      authorityTitle: "الجراح الخاص بك",
      authority:
        "الدكتور هرمان صابر نانكيلي — بكالوريوس طب وجراحة، البورد العراقي (2016)، FICS، FMAS و DMAS (2023)، FGIE (زمالة تنظير الجهاز الهضمي العلوي والسفلي، 2023)، FLBS (2023)، مع تدريب متقدم في الليزر البروكتولوجي. أخصائي أول في مستشفى CMC الخاص، أربيل.",
      ctaTitle: "احجز استشارة القولون والمستقيم",
      ctaBody: "السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، مستشفى CMC الخاص، شارع كويه، أربيل.",
      whatsappPrefill: "مرحباً دكتور هرمان، أود طلب استشارة في القولون والمستقيم.",
      disclaimer:
        "هذه الصفحة للتثقيف ولا تغني عن الاستشارة ولا تُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الطوارئ توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری کۆم و رێکە و پرۆکتۆلۆژی لە هەولێر — لەیزەر و ئاسایی | د. هەرمان نانەکەلی",
      metaDescription:
        "نەشتەرگەری کۆم و رێکە لە هەولێر: مایەسیری (لەیزەر و نەشتەرگەری)، درزی کۆم، ناسور، کیسەی مووینە (ناسور) و کۆلۆنۆسکۆپ لە نەخۆشخانەی CMC. FGIE، FMAS. چاوپێکەوتن حەب بکە.",
      eyebrow: "پسپۆڕی",
      h1: "نەشتەرگەری کۆم و رێکە و پرۆکتۆلۆژی لە هەولێر",
      lead: "هەڵسەنگاندن و چارەسەری کێشەکانی کۆم، رێکە و ناوچەی کۆم — بە نەشتەرگەری ئاسایی و بە تەکنیکی لەیزەر.",
      credentialNote: "ئامادەکاریی پێشکەوتووی لەیزەری پرۆکتۆلۆژی · FGIE (ئیندۆسکۆپی گەشەپێدەر، 2023) · FMAS · DMAS · تەواوی نەشتەرگەری گشتی",
      overviewTitle: "کێشەکانی کۆم و رێکە و کۆم",
      overview: [
        "کێشەکانی کۆم و رێکە و کۆم — مایەسیری، درزی کۆم، ناسور، کیسەی مووینە (ناسور)، خوێنھەنانی رێکە و تووشکاریی ئەستەر — باوە، چارەسەریان هەیە و زۆرجار لە شەرمداشتن دوا دەکەون. هەڵسەنگاندن سادە و شەرەمەندانەیە؛ و خوێنھەنان هەمیشە شایستەی پێداچوونەوەیە بۆ لابردنی هۆکارە سەختەکان.",
        "د. هەرمان ئەم کێشانەیە بە نەشتەرگەری ئاسایی و بە تەکنیکی لەیزەر دەچارەسەرێت و کۆلۆنۆسکۆپ و ئیندۆسکۆپی خوارەوە دەکات (FGIE، 2023). هەر پلانێک بە دیاریکردنی ڕاست دەست پێدەکات — درزی کۆم و تەسکبوونی کۆم دۆخە جیاوازەکانن و چارەسەری شوێنی دیاریکردن دەکات.",
      ],
      conditionsTitle: "کێشەکانی چارەسەری",
      conditionsLead:
        "وردەکاریی تەواو لە ڕێنمایی کۆم و رێکەدا هەیە. نیشانەکانی مەترسی (خوێنھەنانی زۆر، پیسایی ڕەنگ کال، لەدەستدانی کێش) پێویستیان بە هەڵسەنگاندنی خێرا هەیە.",
      conditions: [
        { name: "مایەسیری", blurb: "ئاگر، خوێنھەنان و دەرکەوتن — بە بەستن، لەیزەر یان نەشتەرگەری بەپێی پلە.", guide: "colorectal" },
        { name: "درزی کۆم", blurb: "شەقبوونێکی ئاگردار لە لێواری کۆم — یەکەم دەرمان، نەشتەرگەری بۆ دۆخە ڕەشەکان.", guide: "colorectal" },
        { name: "ناسور", blurb: "ڕێگایەکی نە ئاسایی لە دەوروبەری کۆم — بە پشکنینی ورد و وێنە هەڵسەنگاندن دەکرێت.", guide: "colorectal" },
        { name: "تەسکبوونی کۆم", blurb: "تەسکبوونی ڕێگای کۆم — دۆخێکی تایبەتە کە چارەسەریی تایبەتی پێویستە.", guide: "colorectal" },
        { name: "کیسەی مووینە (ناسور)", blurb: "تاکەوتنی دووبارە لە ناوەڕاستی دوو پشت — هەلبژاردنی نەشتەرگەری بۆ نەخۆشیی دووبارەبوونەوە.", guide: "colorectal" },
        { name: "خوێنھەنانی رێکە", blurb: "هەمیشە بە جدییەتی هەڵسەنگاندن دەکرێت — لە هۆکاری سووکەوە تا ئەو دۆخانەی دەبێت بەسەر ببرێت.", guide: "colorectal" },
        { name: "شێرپەنجەی کۆم و رێکە", blurb: "هەڵسەنگاندن، پشتگیری پۆلەبندی و نەشتەرگەری لە ناو پلانێکی فرە پسپۆڕیدا.", guide: "colorectal" },
        { name: "ڕاگرتن و تووشکاریی ئەستەر", blurb: "هەڵسەنگاندنی ڕێکخراو پێش هەر تێکارێک." },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "لەیزەری مایەسیری", blurb: "هەلبژاردنێکی نوێ و پاراستنی عەضلە بۆ پلە گونجاوەکانی مایەسیری." },
        { name: "نەشتەرگەری ئاسایی مایەسیری", blurb: "تەکنیکی کراوە بۆ نەخۆشیی پێشکەوتوو یان ئاڵۆز." },
        { name: "نەشتەرگەری درزی کۆم", blurb: "بۆ درزی مەزناو کە وەڵامی چارەسەری دەرمانی نادات." },
        { name: "نەشتەرگەری ناسور", blurb: "تەکنیکی تایبەت بە ڕێگا کە بۆ پاراستنی ڕێکخراوی پیسایی هەڵدەبژێردرێت." },
        { name: "نەشتەرگەری کیسەی مووینە (ناسور)", blurb: "لابردن و چاککردنەوە بە تەکنیکێک کە گەڕانەوە دەکەمێت." },
        { name: "کۆلۆنۆسکۆپ و ئیندۆسکۆپی خوارەوە", blurb: "ئیندۆسکۆپی دیاریکەر و چارەسەر (ئامادەکاری FGIE)." },
        { name: "نەشتەرگەری شێرپەنجەی کۆم", blurb: "لەشبردن لە ناو چارەسەریی فرە پسپۆڕیدا، هاوتەریب لەگەڵ پسپۆڕی شێرپەنجە." },
      ],
      whenTitle: "کەی هەڵسەنگاندن حەب بکەیت؟",
      when: [
        "خوێنھەنانی رێکە — تەنها جارێکی بەتەنها شایستەی پێداچوونەوەیە.",
        "ئاگر، کەڵەش یان کڵکێک لە کۆم کە دووبارە دەبێتەوە.",
        "پیسایی ڕەنگ کال یان زۆر تاریک، یان خوێنھەنان لەگەڵ لەدەستدانی کێش.",
        "ئاگری توندی کۆم لەگەڵ تا یان نەبوونی دانیشتن — هەڵسەنگاندنی خێرا ئێستا.",
      ],
      emergencyNote:
        "خوێنھەنانی زۆری رێکە، پیسایی ڕەنگ کال لەگەڵ سەرئەشکی، یان ئاگری توندی کۆم لەگەڵ تا و گەشە واتای چارەسەری خێرا — پەیوەندی بە کلینیک بکە یان بڕۆ بۆ نزیکترین بەشی داروخانە.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "چاوپێکەوتن: گفتوگۆیەکی شەرەمەندانە و سادە دەربارەی نیشانەکان — شەرمداشتن باوە و لێرە پێویست نییە.",
        "پشکنین و دیاریکردن: پشکنینی نەرم، و ئیندۆسکۆپ یان وێنە لە کاتی پێویستدا — دیاریکردنەکە چارەسەرییەکە دیاری دەکات.",
        "چارەسەری و بەدواداچوون: هەلبژاردنی دەرمانی، لەیزەر یان نەشتەرگەری لەگەڵ ڕێنمایییە ڕوونەکانی دوای چارەسەری.",
      ],
      recoveryTitle: "چاکبوونەوە و چاودێری",
      recovery: [
        "زۆربەی نەشتەرگەرییەکانی پرۆکتۆلۆژی دەرچونی هەمان ڕۆژ ڕێگە پێدەدەن لەگەڵ چاودێریی سادە: ڕێنماییی پاکی، دەرمانی نەرمکەری ئەستەر لە کاتی پێویستدا، و کۆنترۆڵی ئاگر. لەیزەر زۆرجار ئاگری کەمتری دوای نەشتەرگەری واتا دەکات.",
        "خوێنھەنانی بەردەوام یان زیادبوو، تا، یان ئاستەنگی جووڵەی میزی دوای نەشتەرگەریی کۆم واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — کۆم و رێکە",
      faqs: [
        { q: "ئایا خوێنھەنانی رێکە هەمیشە مایەسیرییە؟", a: "نەخێر. مایەسیری باوە، بەڵام خوێنھەنان دەکرێت هۆکاری تری هەبێت کە دەبێت بە هەڵسەنگاندن بەسەر ببرێت — هەندێک جار لە ڕێگەی ئیندۆسکۆپەوە. هەرگیز مەگومە." },
        { q: "ئایا لەیزەر باشترە لە نەشتەرگەری بۆ مایەسیری؟", a: "لەیزەر هەلبژاردنێکی نایابە بۆ پلە گونجاوەکان، بە ئاگری کەمتر و چاکبوونەوەی خێرا؛ نەخۆشیی پێشکەوتوو دەکرێت پێویستی بە نەشتەرگەری ئاسایی بێت. پلەیەکە دەکات بڕیار." },
        { q: "ئایا نەشتەرگەرییەکە کاریگەری لەسەر ڕێکخراوی پیسایی دەکات؟", a: "تەکنیکەکان بۆ پاراستنی عەضلە هەڵدەبژێردرێن و مەترسیی ڕێکخراو بە ڕوونی بۆ نەشتەرگەرییە تایبەتەکەت پێش ڕازیبوون دەکرێتە گفتوگۆ." },
        { q: "پشکنینەکە چەند تایبەتییە؟", a: "بە تەواوی پیشەیی و نهێنییە — داواکردنی هاوبەشی ڕێز دەکرێت و تەنها ئەو ستافە پیشەییانە کە لە ڕووی کلینیکییەوە پێویستن ئامادە دەبن." },
        { q: "ئایا پێویستم بە کۆلۆنۆسکۆپە؟", a: "نەک هەمووان. ئیندۆسکۆپ پێشنیار دەکرێت کاتێک نیشانەکان یان تەمەن یان ئەنجامی پشکنین دادەنێت — هۆکارەکان هەمیشە یەکەم جار ڕوون دەکرێنەوە." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS، FMAS و DMAS (2023)، FGIE (هاوەری ئیندۆسکۆپی سەرەوە و خوارەوەی گەشەپێدەر، 2023)، FLBS (2023)، لەگەڵ ئامادەکاریی پێشکەوتووی لەیزەری پرۆکتۆلۆژی. پسپۆڕی سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
      ctaTitle: "چاوپێکەوتنی کۆم و رێکە حەب بکە",
      ctaBody: "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی کۆم و رێکە داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە ڕێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────── THYROID & PARATHYROID ───────────────────────
  "thyroid-surgery": {
    schemaName: "Thyroid Surgery",
    guides: ["thyroid"],
    bookService: "thyroid",
    en: {
      metaTitle: "Thyroid & Parathyroid Surgery in Erbil — Dr. Harman Saber Nanekeli",
      metaDescription:
        "Thyroid surgery in Erbil: thyroid nodules, goitre and thyroid cancer — assessment-first with FNA biopsy and thyroidectomy at CMC Hospital. Published thyroid research. Book.",
      eyebrow: "Specialty",
      h1: "Thyroid & Parathyroid Surgery in Erbil",
      lead: "Assessment-first neck and endocrine surgery — nodules, goitre, thyroid cancer and parathyroid disease — with decisions made on evidence, never on a report alone.",
      credentialNote: "Published research on post-thyroidectomy hypocalcemia (DOI 10.67440/ahj.vi.3786) · Asia Pacific Society of Thyroid Surgery member · FICMS-GS · FICS",
      overviewTitle: "Throid care, done carefully",
      overview: [
        "Most thyroid nodules are benign — but distinguishing the ones that matter needs a structured pathway: clinical examination, ultrasound (sonar), and FNA biopsy when indicated. Deciding to operate — and how much thyroid to remove — is a careful, individualised conversation.",
        "Dr. Harman's peer-reviewed research on hypocalcemia after total thyroidectomy (DOI 10.67440/ahj.vi.3786) reflects a practice built around the details that matter: nerve protection, calcium management, and honest informed consent. He is a member of the Asia Pacific Society of Thyroid Surgery.",
      ],
      conditionsTitle: "Conditions assessed & treated",
      conditionsLead:
        "The thyroid patient guide covers the full pathway in detail. A diagnosis is never made from a report — assessment integrates exam, imaging and biopsy.",
      conditions: [
        { name: "Thyroid nodules", blurb: "Most are benign; ultrasound features and FNA (Bethesda classification) decide the pathway.", guide: "thyroid" },
        { name: "Goitre (enlarged thyroid)", blurb: "Diffuse or nodular enlargement — assessed for function, compression and malignancy risk.", guide: "thyroid" },
        { name: "Thyroid cancer", blurb: "Surgery is central to treatment — planned within a multidisciplinary team.", guide: "thyroid" },
        { name: "Hyperthyroidism", blurb: "Medical and surgical options compared honestly for your situation.", guide: "thyroid" },
        { name: "Parathyroid disease", blurb: "Hyperparathyroidism assessment and focused surgery when indicated.", guide: "thyroid" },
        { name: "Low calcium after thyroid surgery", blurb: "A known risk — anticipated, monitored and managed with a clear plan.", guide: "thyroid" },
      ],
      proceduresTitle: "Procedures performed",
      procedures: [
        { name: "FNA biopsy (Bethesda pathway)", blurb: "Needle sampling guided by assessment — the step that turns uncertainty into a plan." },
        { name: "Total & near-total thyroidectomy", blurb: "Complete removal when indicated, with nerve monitoring principles and calcium protection." },
        { name: "Hemithyroidectomy (lobectomy)", blurb: "Half-thyroid removal — often sufficient for benign or low-risk disease." },
        { name: "Goitre & compressive surgery", blurb: "Removal of enlarged glands pressing on the windpipe or gullet." },
        { name: "Parathyroid surgery", blurb: "Focused exploration for confirmed hyperparathyroidism." },
        { name: "Lymph-node neck surgery", blurb: "When thyroid cancer involves nodes — compartment-directed clearance." },
      ],
      whenTitle: "When to book a thyroid assessment",
      when: [
        "A neck lump you can see or feel, especially one that is growing.",
        "An ultrasound showing a nodule with features that need review.",
        "Difficulty swallowing or breathing related to thyroid enlargement.",
        "Blood tests suggesting over- or under-active thyroid with a palpable gland.",
      ],
      emergencyNote:
        "Sudden severe neck swelling with breathing difficulty is an emergency — go to the nearest emergency department immediately. Clinic booking is for planned assessment, not emergencies.",
      journeyTitle: "Your care journey",
      journey: [
        "Consultation & examination: neck exam with your history — the lump, the tests so far, and your concerns.",
        "Ultrasound & FNA if needed: the Bethesda classification of biopsy results gives a clear risk language — and a clear next step.",
        "Surgery when indicated: the extent of surgery is decided with you — and calcium and nerve protection are planned before the operation, not after.",
      ],
      recoveryTitle: "Recovery & follow-up",
      recovery: [
        "Most thyroid operations involve one or two nights in hospital. Voice changes and tingling around the mouth or fingertips are monitored closely — calcium supplements are common for a short period.",
        "Follow-up includes voice and calcium checks and long-term thyroid hormone monitoring where relevant. Severe breathlessness, a swelling neck, or tetany-like spasms after surgery mean emergency care now.",
      ],
      faqTitle: "Thyroid surgery — common questions",
      faqs: [
        { q: "Does a thyroid nodule mean cancer?", a: "No — most nodules are benign. Ultrasound features and, when needed, FNA biopsy (reported with the Bethesda system) estimate risk and decide the pathway. Nothing is decided from a report alone." },
        { q: "What is FNA biopsy, and does it hurt?", a: "Fine-needle aspiration samples cells from the nodule with a thin needle — quick, clinic-based, with local anaesthetic. It is the step that turns uncertainty into a plan." },
        { q: "Will I need lifelong hormone tablets?", a: "After total thyroidectomy, yes — thyroid hormone replacement is simple and effective. After half-thyroid removal, many patients do not need them. Your plan is explained before surgery." },
        { q: "What about my voice and calcium?", a: "The nerve to the voice box and the calcium-regulating glands are protected by specific techniques and monitoring — and low calcium is anticipated and managed. Risks for your specific operation are discussed before consent." },
        { q: "Is there research behind this clinic's approach?", a: "Yes — Dr. Harman's peer-reviewed study of hypocalcemia after total thyroidectomy (DOI 10.67440/ahj.vi.3786) is one of his two published papers, reflecting a detail-focused, evidence-based practice." },
      ],
      authorityTitle: "Your surgeon",
      authority:
        "Dr. Harman Saber Nanekeli — MBChB, FICMS-GS (Iraqi Board, 2016), FICS, FMAS, DMAS, FGIE, FLBS. Senior Specialist at CMC Private Hospital, Erbil; member of the Asia Pacific Society of Thyroid Surgery.",
      pubNote:
        "Peer-reviewed publication: post-operative hypocalcemia after total thyroidectomy — Adolescência e Saúde 21(12s), 2026 (DOI 10.67440/ahj.vi.3786), with a second paper on living-donor renal transplant anatomy (DOI 10.67440/ahj.vi.2664).",
      ctaTitle: "Book a thyroid consultation",
      ctaBody:
        "Saturday to Wednesday, 16:00–19:30 (Iraq time), CMC Private Hospital, Koya Street, Erbil. Bring previous ultrasounds and blood tests.",
      whatsappPrefill: "Hello Dr. Harman, I would like to request a thyroid consultation.",
      disclaimer:
        "This page is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "جراحة الغدة الدرقية والجارات الدرقية في أربيل — د. هرمان صابر نانكيلي",
      metaDescription:
        "جراحة الدرقية في أربيل: عقد درقية، تضخم الغدة وسرطان الدرقية — التقييم أولاً بخزعة دقيقة و استئصال الغدة في مستشفى CMC. أبحاث منشورة. احجز.",
      eyebrow: "التخصص",
     h1: "جراحة الغدة الدرقية والجارات الدرقية في أربيل",
      lead: "جراحة الرقبة والغدد الصماء بالتقييم أولاً — العقد، التضخم، سرطان الدرقية وأمراض الجارات — والقرارات تُتخذ على الأدلة لا على تقرير وحده.",
      credentialNote: "بحث محكّم عن نقص الكالسيوم بعد استئصال الغدة الدرقية (DOI 10.67440/ahj.vi.3786) · عضو جمعية آسيا والمحيط الهادئ لجراحة الدرقية · البورد العراقي · FICS",
      overviewTitle: "رعاية الدرقية، بعناية",
      overview: [
        "معظم العقد الدرقية حميدة — لكن التمييز بين ما يهم يحتاج مساراً منظماً: فحص سريري، سونار، وخزعة بالإبرة الدقيقة (خزعة) عند الاستطاعة. قرار العملية — ومقدار الغدة المُزالة — حوار دقيق وفردي.",
        "يعكس بحث الدكتور هرمان المحكّم عن نقص الكالسيوم بعد استئصال الغدة الكامل (DOI 10.67440/ahj.vi.3786) ممارسة مبنية على التفاصيل المهمة: حماية العصب، إدارة الكالسيوم، والموافقة المستنيرة الصادقة. وهو عضو في جمعية آسيا والمحيط الهادئ لجراحة الدرقية.",
      ],
      conditionsTitle: "الحالات المقيَّمة والمعالجة",
      conditionsLead:
        "دليل مريض الدرقية يغطي المسار كاملاً. لا يُنشأ تشخيص من تقرير — التقييم يجمع الفحص والتصوير والخزعة.",
      conditions: [
        { name: "العقد الدرقية", blurb: "معظمها حميدة؛ ملامح السونار والخزعة (تصنيف بيثيسدا) تقرر المسار.", guide: "thyroid" },
        { name: "تضخم الغدة الدرقية", blurb: "تضخم منتشر أو عقدي — يُقيَّم للوظيفة والضغط وخطر الورم.", guide: "thyroid" },
        { name: "سرطان الغدة الدرقية", blurb: "الجراحة محور العلاج — تُخطط ضمن فريق متعدد التخصصات.", guide: "thyroid" },
        { name: "فرط نشاط الدرقية", blurb: "خيارات طبية وجراحية تُقارن بصدق لحالتك.", guide: "thyroid" },
        { name: "أمراض الجارات الدرقية", blurb: "تقييم فرط جارات الدرقية وجراحة مركزة عند الاستطاعة.", guide: "thyroid" },
        { name: "نقص الكالسيوم بعد جراحة الدرقية", blurb: "خطر معروف — يُتوقع ويُراقب ويُدار بخطة واضحة.", guide: "thyroid" },
      ],
      proceduresTitle: "الإجراءات",
      procedures: [
        { name: "خزعة بالإبرة الدقيقة (بيثيسدا)", blurb: "أخذ عينات بالإبرة بحسب التقييم — الخطوة التي تحوّل الحيرة إلى خطة." },
        { name: "استئصال الغدة الكامل", blurb: "إزالة كاملة عند الاستطاعة، بمبادئ حماية العصب وحماية الكالسيوم." },
        { name: "استئصال نصف الغدة", blurb: "إزالة نصف الغدة — غالباً تكفي للمرض الحميلي أو منخفض الخطورة." },
        { name: "جراحة التضخم والضغط", blurb: "إزالة غدد مكبّرة تضغط على القصبة أو المريء." },
        { name: "جراحة الجارات الدرقية", blurb: "استكشاف مركّز لفرط جارات الدرقية المؤكد." },
        { name: "جراحة العقد الليمفاوية بالرقبة", blurb: "عندما يشمل سرطان الدرقية العقد — إزالة موجهة بالحجرات." },
      ],
      whenTitle: "متى تحجز تقييم درقية؟",
      when: [
        "كتلة رقبة تراها أو تلمسها، خاصة إذا كانت تكبر.",
        "سونار يظهر عقدة بملامح تحتاج مراجعة.",
        "صعوبة بلع أو تنفس مرتبط بتضخم الدرقية.",
        "تحاليل دم توحي بنشاط زائد أو ناقص مع غدة ملموسة.",
      ],
      emergencyNote:
        "تورم رقبة مفاجئ وشديد مع صعوبة تنفس طوارئ — توجه إلى أقرب قسم طوارئ فوراً. حجز العيادة للتقييم المخطط لا للطوارئ.",
      journeyTitle: "رحلة العلاج",
      journey: [
        "الاستشارة والفحص: فحص الرقبة مع تاريخك — الكتلة، الفحوصات حتى الآن، ومخاوفك.",
        "السونار والخزعة عند الحاجة: تصنيف بيثيسدا لنتائج الخزعة يعطي لغة خطر واضحة — وخطوة تالية واضحة.",
        "الجراحة عند الاستطاعة: يُقرر حجم الجراحة معك — وتُخطط حماية الكالسيوم والعصب قبل العملية لا بعدها.",
      ],
      recoveryTitle: "التعافي والمتابعة",
      recovery: [
        "معظم عمليات الدرقية تشمل ليلة أو ليلتين في المستشفى. تغيرات الصوت والخدر حول الفم أو الأصابع تُراقب بدقة — مكملات الكالسيوم شائعة لفترة قصيرة.",
        "المتابعة تشمل فحوصات الصوت والكالسيوم ومراقبة هرمون الدرقية على المدى الطويل عند الحاجة. ضيق نفس شديد أو تورم رقبة أو تشنجات بعد الجراحة تعني طوارئ الآن.",
      ],
      faqTitle: "أسئلة شائعة — جراحة الدرقية",
      faqs: [
        { q: "هل العقدة الدرقية تعني سرطاناً؟", a: "لا — معظم العقد حميدة. ملامح السونار والخزعة عند الحاجة (بنظام بيثيسدا) تقدّر الخطر وتقرر المسار. لا يُتخذ قرار من تقرير وحده." },
        { q: "ما الخزعة بالإبرة الدقيقة وهل تؤلم؟", a: "الخزعة تأخذ خلايا من العقدة بإبرة رفيعة — سريعة، في العيادة، بتخدير موضعي. إنها الخطوة التي تحوّل الحيرة إلى خطة." },
        { q: "هل سأحتاج أقراص هرمون مدى الحياة؟", a: "بعد الاستئصال الكامل، نعم — بديل الهرمون بسيط وفعال. وبعد إزالة النصف، كثير من المرضى لا يحتاجونها. تُشرح خطتك قبل الجراحة." },
        { q: "ماذا عن صوتي والكالسيوم؟", a: "العصب الحنجرية والغدد المنظمة للكالسيوم تُحمى بتقنيات ومراقبة محددة — ونقص الكالسيوم يُتوقع ويُدار. مخاطر عمليتك تُناقش قبل الموافقة." },
        { q: "هل هناك أبحاث وراء أسلوب العيادة؟", a: "نعم — دراسة الدكتور هرمان المحكّمة عن نقص الكالسيوم بعد الاستئصال الكامل (DOI 10.67440/ahj.vi.3786) أحد بحثيه المنشورين، وتعكس ممارسة دقيقة قائمة على الأدلة." },
      ],
      authorityTitle: "الجراح الخاص بك",
      authority:
        "الدكتور هرمان صابر نانكيلي — بكالوريوس طب وجراحة، البورد العراقي (2016)، FICS، FMAS، DMAS، FGIE، FLBS. أخصائي أول في مستشفى CMC الخاص، أربيل؛ عضو جمعية آسيا والمحيط الهادئ لجراحة الدرقية.",
      pubNote:
        "بحث محكّم: نقص الكالسيوم بعد استئصال الغدة الدرقية الكامل — Adolescência e Saúde 21(12s)، 2026 (DOI 10.67440/ahj.vi.3786)، وبحث ثانٍ عن تشريح زراعة الكلى من متبرع حي (DOI 10.67440/ahj.vi.2664).",
      ctaTitle: "احجز استشارة درقية",
      ctaBody:
        "السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، مستشفى CMC الخاص، شارع كويه، أربيل. أحضر أشعة السونار والتحاليل السابقة.",
      whatsappPrefill: "مرحباً دكتور هرمان، أود طلب استشارة درقية.",
      disclaimer:
        "هذه الصفحة للتثقيف ولا تغني عن الاستشارة ولا تُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الطوارئ توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری قاپی زەوی و قاپە ڕەشەکان لە هەولێر — د. هەرمان صابر نانەکەلی",
      metaDescription:
        "نەشتەرگەری قاپی زەوی لە هەولێر: تۆپکی قاپی زەوی، گەورەبوون و شێرپەنجەی قاپی زەوی — هەڵسەنگاندنی یەکەم بە بایۆپسی FNA و دەرخستنی قاپی زەوی لە نەخۆشخانەی CMC. لێکۆڵینەوەی بڵاوکراوە. حەب بکە.",
      eyebrow: "پسپۆڕی",
      h1: "نەشتەرگەری قاپی زەوی و قاپە ڕەشەکان لە هەولێر",
      lead: "نەشتەرگەری مروارید و غدەکانی ئاسایی بە هەڵسەنگاندنی یەکەم — تۆپک، گەورەبوون، شێرپەنجەی قاپی زەوی و نەخۆشیی قاپە ڕەشەکان — بڕیار لەسەر بنەمای بەڵگە نەکی ڕاپۆرتیەکی بەتەنها.",
      credentialNote: "لێکۆڵینەوەی پێداچوونەوەکراو دەربارەی کەمبوونی کالسیۆم دوای دەرخستنی قاپی زەوی (DOI 10.67440/ahj.vi.3786) · ئەندامی کۆمەڵەی ئاسیا و زەڤاڕەی ئاسمانی بۆ نەشتەرگەری قاپی زەوی · تەواوی نەشتەرگەری گشتی · FICS",
      overviewTitle: "چاودێری قاپی زەوی، بە وردی",
      overview: [
        "زۆربەی تۆپەکانی قاپی زەوی چاکن — بەڵام دیاریکردنی ئەوانەی گرنگن پێویستی بە ڕێگایەکی ڕێکخراوە: پشکنینی کلینیکی، سۆنار، و بایۆپسی FNA لە کاتی پێویستدا. بڕیاری نەشتەرگەری — و چەندی قاپی زەوی دەکرێت — گفتوگۆیەکی ورد و کەسییە.",
        "لێکۆڵینەوەی پێداچوونەوەکراوی د. هەرمان دەربارەی کەمبوونی کالسیۆم دوای دەرخستنی تەواوی قاپی زەوی (DOI 10.67440/ahj.vi.3786) ڕەفتارێکی بنەمای وردەکاریی گرنگەکانە: پاراستنی ڕگە، بەڕێوەبردنی کالسیۆم، و ڕازیبوونی ڕاستەقینە. ئەندامی کۆمەڵەی ئاسیا و زەڤاڕەی ئاسمانی بۆ نەشتەرگەری قاپی زەوییە.",
      ],
      conditionsTitle: "کێشەکانی هەڵسەنگاندن و چارەسەری",
      conditionsLead:
        "ڕێنمایی نەخۆشی قاپی زەوی ڕێگای تەواو دەپۆشێت. هەرگیز دیاریکەر لە ڕاپۆرتێکەوە نابێت — هەڵسەنگاندن پشکنین، وێنە و بایۆپسی تێکەڵ دەکات.",
      conditions: [
        { name: "تۆپکی قاپی زەوی", blurb: "زۆربەیان چاکن؛ تایبەتمەندییەکانی سۆنار و بایۆپسی (بەپێی بەندی بیثیسدا) ڕێگا دیاری دەکەن.", guide: "thyroid" },
        { name: "گەورەبوونی قاپی زەوی", blurb: "گەورەبوونی بڵاودوو یان تۆپکی — بۆ کارەبەری، داگرتن و مەترسی ورم هەڵسەنگاندن دەکرێت.", guide: "thyroid" },
        { name: "شێرپەنجەی قاپی زەوی", blurb: "نەشتەرگەری ناوەندی چارەسەرییە — لە ناو تیمێکی فرە پسپۆڕیدا دەپلەندرێت.", guide: "thyroid" },
        { name: "زیادکاری قاپی زەوی", blurb: "هەلبژاردنی دەرمانی و نەشتەرگەری بە ڕاستەقینەیی بۆ دۆخی تۆ بەراورد دەکرێن.", guide: "thyroid" },
        { name: "نەخۆشیی قاپە ڕەشەکان", blurb: "هەڵسەنگاندنی زیادکاری قاپە ڕەشەکان و نەشتەرگەریی کەندراو لە کاتی پێویستدا.", guide: "thyroid" },
        { name: "کەمبوونی کالسیۆم دوای نەشتەرگەری قاپی زەوی", blurb: "مەترسییەکی ناسراو — چاوەڕوانی دەکرێت و چاودێری و بەڕێوەبردنی بە پلانێکی ڕوون.", guide: "thyroid" },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "بایۆپسی FNA (ڕێگای بیثیسدا)", blurb: "وەرگرتنی نموونە بە دار لەپێی هەڵسەنگاندن — ئەو هەنگاوەی سەرگەردانی دەگۆڕێت بۆ پلان." },
        { name: "دەرخستنی تەواوی قاپی زەوی", blurb: "لابردنی تەواو لە کاتی پێویستدا، لەگەڵ بنەمای پاراستنی ڕگە و پاراستنی کالسیۆم." },
        { name: "دەرخستنی نیوی قاپی زەوی", blurb: "لابردنی نیوی قاپی — زۆرجار پێشوازی بۆ نەخۆشیی سووک یان کەم مەترسی پێشوازی دەکات." },
        { name: "نەشتەرگەری گەورەبوون و داگرتن", blurb: "لابردنی غدە گەورەبووەکان کە لەسەر ڕێگای هەناسە یان خواردن داگرن." },
        { name: "نەشتەرگەری قاپە ڕەشەکان", blurb: "گەڕانەوەی کەندراو بۆ زیادکاری دڵنیاکراو." },
        { name: "نەشتەرگەری گەڵاهای مروارید", blurb: "کاتێک شێرپەنجەی قاپی زەوی گەڵا دەگرێت — لابردنی ڕێکخراو بەپێی بەشەکان." },
      ],
      whenTitle: "کەی هەڵسەنگاندنی قاپی زەوی حەب بکەیت؟",
      when: [
        "کڵکێکی مروارید کە دەیبینیت یان دەیکەڵێنیت، تایبەت ئەوەی گەورە دەبێت.",
        "سۆنارەکە تۆپکێک نیشان دەدات بە تایبەتمەندییەکان کە پێداچوونەوەیان پێویستە.",
        "سەختی دەرگەنان یان هەناسەدان پەیوەندی بە گەورەبوونی قاپی زەوی هەیە.",
        "تاقیکردنەوەی خوێن ئاماژە بۆ زیادکاری یان کەمکاری دەکات لەگەڵ غدەیەکی کەڵێنراو.",
      ],
      emergencyNote:
        "گەشەی لەناکاو و توندی مروارید لەگەڵ ئاستەنگی هەناسەدان داروخانەیە — ڕاستەوخۆ بڕۆ بۆ نزیکترین بەشی داروخانە. حەبکردنی کلینیک بۆ هەڵسەنگاندنی پلانکراوە نەکی داروخانەیی.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "چاوپێکەوتن و پشکنین: پشکنینی مروارید لەگەڵ مێژووت — کڵکەکە، تاقیکردنەوەکان تا ئێستا، و نیگەرانییەکانت.",
        "سۆنار و بایۆپسی FNA لە کاتی پێویستدا: بەندی بیثیسدا بۆ ئەنجامی بایۆپسی زمانێکی ڕوونی مەترسی دەدات — و هەنگاوی داهاتووی ڕوون.",
        "نەشتەرگەری لە کاتی پێویستدا: قەبارەی نەشتەرگەری لەگەڵت دەکرێت — و پاراستنی کالسیۆم و ڕگە پێش نەشتەرگەرییەکە دەپلەندرێت نەکی دوای.",
      ],
      recoveryTitle: "چاکبوونەوە و بەدواداچوون",
      recovery: [
        "زۆربەی نەشتەرگەرییەکانی قاپی زەوی شەوێک یان دوو شەو لە نەخۆشخانە. گۆڕینی دەنگ و سووسکی دەوروبەری دەم یان پەنجەکان بە نزیکی چاودێری دەکرێت — زیادکراوەکانی کالسیۆم بۆ کاتێکی کورت باون.",
        "بەدواداچوون پشکنینی دەنگ و کالسیۆم و چاودێریی هۆرمۆنی قاپی زەوی بۆ درێژخایەن لە کاتی پێویستدا دەگرێتەوە. هەناسەدانی توند، گەشەی مروارید، یان هیچەکانی دوای نەشتەرگەری واتای داروخانەی ئێستایە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری قاپی زەوی",
      faqs: [
        { q: "ئایا تۆپکی قاپی زەوی واتای شێرپەنجە دەکات؟", a: "نەخێر — زۆربەی تۆپەکان چاکن. تایبەتمەندییەکانی سۆنار و بایۆپسی لە کاتی پێویستدا (سیستەمی بیثیسدا) مەترسی دەخەنە ڕوو و ڕێگا دیاری دەکەن. هیچ بڕیارێک لە ڕاپۆرتێکی بەتەنها نادەنرێت." },
        { q: "بایۆپسی FNA چییە و ئایا ئاگردارە؟", a: "بایۆپسی داری ورد خۆشەڤێنەکان لە تۆپکەکەوە دەگرێت — خێرا، لە کلینیک، بە بێهوشیی ناوخۆیی. ئەو هەنگاوەی سەرگەردانی دەگۆڕێت بۆ پلان." },
        { q: "ئایا تا ژیان دەرمانی هۆرمۆن پێویستم دەبێت؟", a: "دوای دەرخستنی تەواو، بەڵێ — جێگرەوەی هۆرمۆن سادە و کاریگەرە. دوای لابردنی نیوی، زۆر نەخۆش پێویستیان پێ نییە. پلانەکەت پێش نەشتەرگەری ڕوون دەکرێتەوە." },
        { q: "دەنگم چی دەبێت و کالسیۆم؟", a: "ڕگەکانی دەنگ و غدەکانی ڕێکخەری کالسیۆم بە تەکنیک و چاودێریی دیاریکراو دەپارێزرێن — و کەمبوونی کالسیۆم چاوەڕوانی دەکرێت و بەڕێوە دەبرێت. مەترسیی نەشتەرگەرییە تایبەتەکەت پێش ڕازیبوون دەکرێتە گفتوگۆ." },
        { q: "ئایا لێکۆڵینەوەیەک لە پشتی ڕێگای کلینیکەوە هەیە؟", a: "بەڵێ — لێکۆڵینەوەی پێداچوونەوەکراوی د. هەرمان دەربارەی کەمبوونی کالسیۆم دوای دەرخستنی تەواو (DOI 10.67440/ahj.vi.3786) یەکێکە لە دوو بڵاوکردنەوەکانی، و ڕەفتارێکی ورد و بنەمای بەڵگە پیشان دەدات." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS، FMAS، DMAS، FGIE، FLBS. پسپۆڕی سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر؛ ئەندامی کۆمەڵەی ئاسیا و زەڤاڕەی ئاسمانی بۆ نەشتەرگەری قاپی زەوی.",
      pubNote:
        "لێکۆڵینەوەی پێداچوونەوەکراو: کەمبوونی کالسیۆمی دوای نەشتەرگەری — Adolescência e Saúde 21(12s)، 2026 (DOI 10.67440/ahj.vi.3786)، و لێکۆڵینەوەیەکی دووەم دەربارەی تەشتی پیوندی گورچیکەی زیندوو (DOI 10.67440/ahj.vi.2664).",
      ctaTitle: "چاوپێکەوتنی قاپی زەوی حەب بکە",
      ctaBody:
        "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر. وێنەکانی سۆنار و تاقیکردنەوەکانی پێشوو بهێنە.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی قاپی زەوی داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە ڕێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
};
