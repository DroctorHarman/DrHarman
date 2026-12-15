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
  | "thyroid-surgery"
  | "upper-gi-surgery"
  | "hpb-surgery"
  | "oncosurgery"
  | "transplant-surgery"
  | "breast-surgery";

export const SPEC_SLUGS = [
  "general-surgery",
  "bariatric-surgery",
  "hernia-surgery",
  "laparoscopic-surgery",
  "colorectal-surgery",
  "thyroid-surgery",
  "upper-gi-surgery",
  "hpb-surgery",
  "oncosurgery",
  "transplant-surgery",
  "breast-surgery",
] as const satisfies readonly SpecialtySlug[];

/** Guide → parent specialty pillar (silo "part of" link). */
export const GUIDE_PARENT: Record<ConditionSlug, SpecialtySlug> = {
  gallbladder: "general-surgery",
  bariatric: "bariatric-surgery",
  colorectal: "colorectal-surgery",
  hernia: "hernia-surgery",
  hpb: "hpb-surgery",
  "hiatal-hernia": "upper-gi-surgery",
  gi: "upper-gi-surgery",
  thyroid: "thyroid-surgery",
  breast: "breast-surgery",
  laparoscopy: "laparoscopic-surgery",
  wounds: "general-surgery",
  skin: "general-surgery",
};

export const SPECIALTY_UI: Record<
  Lang,
  {
    backServices: string;
    bookCta: string;
    whatsappCta: string;
    readGuide: string;
    publicationsLink: string;
    privacy: string;
    partOf: string;
  }
> = {
  en: {
    backServices: "All conditions & surgery",
    bookCta: "Request an appointment",
    whatsappCta: "WhatsApp the clinic",
    readGuide: "Read the patient guide",
    publicationsLink: "See all publications",
    privacy: "Privacy",
    partOf: "Part of",
  },
  ar: {
    backServices: "كل الحالات والجراحة",
    bookCta: "طلب موعد",
    whatsappCta: "واتساب العيادة",
    readGuide: "اقرأ دليل المريض",
    publicationsLink: "شاهد كل الأبحاث",
    privacy: "الخصوصية",
    partOf: "ضمن",
  },
  ku: {
    backServices: "هەموو نەخۆشییەکان و نەشتەرگەری",
    bookCta: "داواکردنی چاوپێکەوتن",
    whatsappCta: "واتسەپی کلینیک",
    readGuide: "رێنمایی نەخۆش بخوێنەرەوە",
    publicationsLink: "هەموو بڵاوکردنەوەکان ببینە",
    privacy: "تایبەتمەندی",
    partOf: "بەشێک لە",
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
        "نەشتەرگەری گشتی و لاپرۆسکۆپ لە هەولێر: زەرداو، فتق، زائیدە، رژێنی دەرەقی، مەمک، برین و بافتی نەرم لە نەخۆشخانەی تایبەتی CMC. پسپۆری تەواو (FICMS-GS)، FICS. چاوپێکەوتن حەب بکە.",
      eyebrow: "پسپۆری",
      h1: "نەشتەرگەری گشتی لە هەولێر",
      lead: "هەڵسەنگاندن و چارەسەری تەواوی نەشتەرگەری — بە نەشتەرگەری بە شێوازی کرانەوە و بە لاپرۆسکۆپ — بۆ ئەو کێشانەی زۆرجار پێویستیان بە نەشتەرگەری گشتییە، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە.",
      credentialNote: "FICMS-GS (تەواوی نەشتەرگەری گشتی، 2016) · FICS · FMAS · DMAS · زیاتر لە 15 ساڵ · سەرپەرشتیاری پێشووی بەشەکانی نەشتەرگەری CMC",
      overviewTitle: "نەشتەرگەری گشتی چی دەچارەسەرێت؟",
      overview: [
        "نەشتەرگەری گشتی کێشەکانی سک یان زگ، پێست و بافتی نەرم دەگرێتەوە: زەرداو، فتق، لووتکەی زائیدە، کێشەکانی رژێنی دەرەقی و مەمک، کێشەکانی کۆم، برین و کڵک. یەکەم هەنگاو هەمیشە هەڵسەنگاندنە — تێگەیشتن لە نیشانەکانت، پشکنینت، و داواکردنی ئەو تاقیکردنەوانەی بەڕاستی وەڵامی پرسیارەکە دەدەن.",
        "د. هەرمان صابر نانەکەلی نەشتەرگەری گشتی و لاپرۆسکۆپی پسپۆری تەواوە (FICMS-GS، 2016) و هاوەری کۆلێجی نێودەوڵەتی نەشتەرگەرانە (FICS)، لەگەل زیاتر لە 15 ساڵ ئەزموون و سەرپەرشتیاری پێشووی بەشەکانی نەشتەرگەری لە نەخۆشخانەی CMC. زۆر نەشتەرگەرییەکان هەردووک بە شێوازی کرانەوە و بە لاپرۆسکۆپ ئەنجام دروست دەکرێن و هەلبژاردن بەپێی دۆخی تۆ دەکرێت.",
      ],
      conditionsTitle: "کێشەکانی پشکنین و چارەسەری",
      conditionsLead:
        "بۆ هەر کێشەیەک رێنمایی نەخۆش هەیە کە نیشانەکان، ئاماژەکانی مەترسی، هەلبژاردنەکانی چارەسەری و ئامادەکاری دەڵێت. هیچ لێرەدا دیاریکەر نییە — هەڵسەنگاندنی کلینیک دەبێت دیاریکەرەوە.",
      conditions: [
        { name: "بەردی زەرداو و کێشەکانی زەرداو", blurb: "ئاگری دوای خواردن، دڵتێکچوون، یان لووتکە وەک هەوکردن یان گیرانی شێرپەنجە.", guide: "gallbladder" },
        { name: "فتق (سەرمیزەلان، ناوک، دیواری سک)", blurb: "چاککردنەوەی بە شێوازی کرانەوە و لاپرۆسکۆپ، لەگەل مێش (شەبەکە) لە کاتی پێویستدا و بە پێوەنداری کوالیتی.", guide: "hernia" },
        { name: "لووتکەی زائیدەی دووایی", blurb: "ئاگری لەناکاو لە خوارەوەی سک یان زگی راست لەگەل دڵتێکچوون یان تا پێویستی بە هەڵسەنگاندنی خێرا هەیە.", guide: "gallbladder" },
        { name: "رژێنی دەرەقی و گرێی رژێنی دەرەقی", blurb: "هەڵسەنگاندنی یەکەم: سۆنار و بایۆپسی بە داری ورد لە کاتی پێویستدا پێش هەر بڕیارێک.", guide: "thyroid" },
        { name: "گرێی مەمک", blurb: "هەڵسەنگاندنی سێیەم — پشکنینی کلینیکی، وێنە، و بایۆپسی لە کاتی پێویستدا.", guide: "breast" },
        { name: "کێشەکانی کۆم", blurb: "مایەسیری، درزی کۆم، ناسور، کیسەی مووینە (ناسور) — هەلبژاردنی ئاسایی و بە لەیزەر.", guide: "colorectal" },
        { name: "برین و پێی شەکرە", blurb: "چارەسەری برین بە هۆکاری یەکەم؛ کێشەکانی پێی شەکرە کاتیان تێدەچێت و بە خێرایی پێداچوونەوە دەکرێن.", guide: "wounds" },
        { name: "کڵکی پێست و بافتی نەرم", blurb: "کیسە، لیپۆما و کڵکەکانی تر — هەڵسەنگاندن پێش هەر لابردنێک، لەگەل پلانی روون بۆ تاقیکردنەوەی نەشتەرگەری.", guide: "skin" },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "نەشتەرگەری لاپرۆسکۆپ (کلیلچی)", blurb: "برینی وردتر، ئاگری کەمتر و گەڕانەوەی خێراتر بۆ ئەو دۆخانەی گونجاون." },
        { name: "نەشتەرگەری بە شێوازی کرانەوە", blurb: "هەلبژاردنی راست بۆ زۆر لە دۆخەکانی داروخانە و ئەنجامە ئاڵۆزەکان." },
        { name: "دەرخستنی زەرداو", blurb: "هەڵبژێردراو و داروخانەیی، بە شێوازی کرانەوە یان لاپرۆسکۆپ، دوای هەڵسەنگاندنی تەواو." },
        { name: "چاککردنەوەی فتق", blurb: "بە شێوازی کرانەوە و لاپرۆسکۆپ، بە مێش (شەبەکە)ی پێوەنداری کوالیتی لە کاتی پێویستدا." },
        { name: "دەرخستنی زائیدەی دووایی", blurb: "داروخانەیی یان کاتی نزیک، بە شێوازی کرانەوە یان کلیلچی." },
        { name: "نەشتەرگەرییە وردەکان", blurb: "لابردنی کڵک و کیسە و بایۆپسی بە بێهوشیی ناوخۆیی یان گشتی بەپێی دۆخ." },
        { name: "هەڵسەنگاندنی داروخانەی نەشتەرگەری", blurb: "ئاگری توندی سک، هەوکردن و ئاماژەکانی مەترسی هەندێک جار هەمان رۆژ هەڵسەنگاندن دەکرێن." },
      ],
      whenTitle: "کەی بچیتە لای نەشتەرگەر؟",
      when: [
        "ژانی توند یان ژانی بەردەوام لە سک یان زگ (تایبەت بە سەرەوەی راست یان خوارەوەی راست).",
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
        "پلانی تایبەت بە تۆ: چاودێری، چارەسەری دەرمانی، یان نەشتەرگەری — بە شێوازی کرانەوە یان کلیلچی — بە زمانی سادە روونکراوەتەوە، و لێکۆڵینەوەی دووەم پێشوازی لێ دەکرێت.",
      ],
      recoveryTitle: "چاکبوونەوە و بەدواداچوون",
      recovery: [
        "چاکبوونەوە جیاوازە بەپێی نەشتەرگەرییەکە و تەندروستیی گشتیت. زۆربەی نەشتەرگەرییەکانی کلیلچی گەڕانەوەی خێراتر بۆ چالاکیی رۆژانە رێگە پێدەدەن؛ نەشتەرگەرەکەت ئەوەی چاوەڕێت بۆ دۆخی تایبەتت دەڵێت.",
        "رێنمایییە روونەکانی چاودێری برین و کاتی بەدواداچوونت بەدەست دەگات. ژانی توندی نوێ، تا، رشانەوەی دووبارە، یان سووریی برین دوای نەشتەرگەری واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری گشتی",
      faqs: [
        { q: "نەشتەرگەری گشتی چی دەچارەسەرێت؟", a: "کێشەکانی سک یان زگ و ئەندامەکانی (زەرداو، زائیدەی دووایی، ئەستەر، زەردو)، فتق، کێشەکانی رژێنی دەرەقی و مەمک، کێشەکانی کۆم، برین و کڵکی بافتی نەرم — بە تەکنیکی بە شێوازی کرانەوە و لاپرۆسکۆپ." },
        { q: "چۆن بزانم پێویستم بە نەشتەرگەرییە؟", a: "نەشتەرگەری هەلبژاردنێکە نەکی بنەڕەت. بڕیار لەسەر بنەمای نیشانەکانت، پشکنینت و تاقیکردنەوەکانت دەکرێت. زۆر کێشە بەبێ نەشتەرگەری چارەسەری دەکرێن؛ کاتێک نەشتەرگەری سوودمەندە، هۆکارەکان و هەلبژاردنەکان یەکەم جار روون دەکرێنەوە." },
        { q: "ئایا لاپرۆسکۆپ هەمیشە باشترە؟", a: "نەخێر — بۆ زۆر لە دۆخە گونجاوەکان باشترە، بەڵام نەشتەرگەری بە شێوازی کرانەوە هەلبژاردنی راست دەمێنێتەوە بۆ دۆخەکانی تر. گۆڕین لە کلیلچی بۆ شێوازی کرانەوە لە کاتی نەشتەرگەرییەکەدا بڕیاری پاراستنە نەکی سەرکەوتن." },
        { q: "چۆن ئامادە بکەوم بۆ چاوپێکەوتن؟", a: "راپۆرتە پێشووەکان، وێنەکان و لیستی دەرمانەکانت بهێنە. تۆمارکە کەی نیشانەکان دەستیان پێکرد و چی باشتریان دەکات یان زیادیان دەکات." },
        { q: "ئایا دەتوانم لێکۆڵینەوەی دووەم وەربگرم؟", a: "بەڵێ. بەههەڵنانی بەڵگەنامەکانت و وێنەکانت — هەڵسەنگاندنی سەربەخۆ بەشێکی ئاسایی و دڵنۆکراوی چارەسەری نەشتەرگەرییە." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی (زانکۆی هەولێر، 2007)، FICMS-GS (تەواوی نەشتەرگەری گشتی، 2016)، FICS (کۆلێجی نێودەوڵەتی نەشتەرگەران، 2021)، FMAS و DMAS (نەشتەرگەری کەمترین چوونەژوورەوە، 2023)، FGIE (ئیندۆسکۆپی گەشەپێدەر، 2023)، FLBS (نەشتەرگەری گاژەی لاپرۆسکۆپ، 2023). پسپۆری سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر، و سەرپەرشتیاری پێشووی بەشەکانی نەشتەرگەری (2017–2018).",
      pubNote:
        "دوو بڵاوکردنەوەی پێداچوونەوەکراو — کەمبوونی کالسیۆم دوای دەرخستنی رژێنی دەرەقی (DOI 10.67440/ahj.vi.3786) و تەشتی پیوندی گورچیکەی زیندوو (DOI 10.67440/ahj.vi.2664) — و لێکۆڵینەوەی تر لە ئامادەکاریدا.",
      ctaTitle: "چاوپێکەوتنی نەشتەرگەری حەب بکە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. چاوپێکەوتن بە فۆرمی حەبکردن، واتسەپ، یان تەلەفۆن.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی نەشتەرگەری گشتی داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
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
      eyebrow: "پسپۆری",
      h1: "نەشتەرگەری گاژە (کەمکردنەوەی کێش) لە هەولێر",
      lead: "نەشتەرگەری کەمکردنەوەی کێش و میتابۆلیزم بە لاپرۆسکۆپ — سلیڤی، باپاس و رێگا تایبەتەکان — دەپلەندرێت بەدەوری تەندروستیی تۆ، نەک نەشتەرگەرییەکی سەرەکی.",
      credentialNote: "FLBS — هاوەری نەشتەرگەری گاژەی لاپرۆسکۆپ (World Laparoscopy Hospital، 2023) · FMAS · DMAS · تەواوی نەشتەرگەری گشتی",
      overviewTitle: "نەشتەرگەری گاژە چی دەگرێتەوە",
      overview: [
        "نەشتەرگەری گاژە گاژە و ئەو کێشانەی پەیوەندیان پێوەیەتی (شەکرەی جۆری دووەم، پەستانی خوێنی بەرز، وەستانی هەناسە لە خەو، کێشەکانی ئەستوون) دەچارەسەرێت کاتێک پرۆگرامە نەشتەرگەرییەکانی دیاریکراو ئەنجامی بەردەوام نەدرووست کردوون. بڕیار تەنها کێش نییە — مەترسیی تەندروستی، مێژووت و ئەوەی دەتوانیت دوای نەشتەرگەرییەکە بەردەوام بیت گرنگە.",
        "د. هەرمان هاوەری نەشتەرگەری گاژەی لاپرۆسکۆپە (FLBS، 2023) و تەواوی زنجیرەی نەشتەرگەرییەکانی گاژە دەکات — سلیڤی زەردو، گاستریک باپاس (بەتایبەتی مینی)، BPD/DS و SASI — تایبەت بە هەر نەخۆشێک دوای هەڵسەنگاندنی فرە پسپۆری. هەر ئەو کەسانەی کەرباڵێکی زەردویان ئاستەنگی دروست کردووە: تەنها لابردن ئەنجام دەدرێت؛ کەرباڵی نوێ داناوناو نەدرێت.",
      ],
      conditionsTitle: "کەی سوودی لەم پسپۆرییە وەردەگرێت؟",
      conditionsLead:
        "شایستەیی لە چاوپێکەوتندا دیاری دەکرێت بەپێی پێوەنداری ناسراو (BMI و ئەو کێشانەی پەیوەندیان بە گاژەوەیەتی) و دۆخی کەسیی تۆ. ئەم پەڕەیە زانیارییە نەک بڕیاری شایستەیی.",
      conditions: [
        { name: "گاژە لەگەل کێشە پەیوەندیدارەکان", blurb: "BMI ی بەرز لەگەل شەکرە، پەستان، وەستانی هەناسە لە خەو، یان کێشەکانی ئەستوون." },
        { name: "شەکرەی جۆری دووەم و میتابۆلیزم", blurb: "نەشتەرگەری میتابۆلیزم دەکرێت کۆنترۆڵی شەکرە باشتر بکات لە ناو پلانێکی تەواودا." },
        { name: "گەڕانەوەی کێش دوای نەشتەرگەری پێشوو", blurb: "هەڵسەنگاندنی نەشتەرگەرییە پێشووەکە و گفتوگۆی راستەقینە دەربارەی هەلبژاردنەکانی رەوشکردنەوە لەگەل مەترسییەکانیان." },
        { name: "لووتکەکانی کەرباڵی زەردو", blurb: "لابردنی کەرباڵ تەنها کاتێک لووتکە هەبە." },
        { name: "سنورداریی جووڵە و ئەستوون", blurb: "کاتێک کێشی زیاد لە جووڵە سنور دەکات، نەشتەرگەری دەکرێت بەشێکی پلانێکی بەرتر." },
        { name: "پرۆگرامەکانی ئامادەکاری پێش نەشتەرگەری", blurb: "ئامادەکاریی رێکخراو ئەنجام باشتر دەکات — کلینیک رێنمایی پێش نەشتەرگەری دەکات." },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "سلیڤی زەردو", blurb: "باوەکترین نەشتەرگەریی لاپرۆسکۆپی لە سەرانسەری جیهاندا؛ زەردو شێوەی تیوبی باریک دەکرێت." },
        { name: "گاستریک باپاس (RYGB)", blurb: "هەلبژاردنێکی بەهێز بۆ گەڕانەوەی تێژی گرنگ یان نەخۆشیی میتابۆلیزم." },
        { name: "مینی باپاس (OAGB)", blurb: "جۆرێکی کورتتری باپاس بە یەک پەیوەندی، گونجاو بۆ نەخۆشانی دیاریکراو." },
        { name: "BPD/DS و SASI", blurb: "نەشتەرگەریی تێکەڵەکان بۆ دۆخە بەرز BMI ـەکان و رەوشکردنەوەی نەشتەرگەری." },
        { name: "رێگای تایبەت", blurb: "نەشتەرگەرییەکە لەگەڵت دەهەڵبژێرێت دوای هەڵسەنگاندن — ئەناتۆمی، کێشەکان، ئامانجەکان و توانای بەدواداچوون گرنگن." },
        { name: "لابردنی کەرباڵی زەردو", blurb: "لابردن تەنها بۆ کەرباڵە لووتکەکان — کەرباڵی نوێ داناوناو نەدرێت." },
      ],
      whenTitle: "کەی بیر لە هەڵسەنگاندنی نەشتەرگەری بکەیت؟",
      when: [
        "کێشێک کە بەرز دەمێنێتەوە سەرەڕای پرۆگرامە رێکخراوەکانی خواردن و چالاکی.",
        "شەکرەی جۆری دووەم، پەستان، یان وەستانی هەناسە لە خەو کە پەیوەندی بە کێشەوە هەیە.",
        "گەڕانەوەی کێش دوای نەشتەرگەری گاژە یان کەرباڵ.",
        "سنورداریی لە جووڵە، ئەستوون، یان کوالیتی ژیان کە کێشی زیاد دەیکات.",
      ],
      emergencyNote:
        "ئەمە چارەسەریی پلانکراوە نەکی داروخانەیی. ئاگری توندی نوێ، رشانەوەی بەردەوام، یان نەبوونی توانای خواردن لەسەر دوای نەشتەرگەری گاژەی پێشوو پێویستی بە هەڵسەنگاندنی خێرا هەیە — پەیوەندی بە کلینیک بکە یان بڕۆ بۆ نزیکترین داروخانە.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "چاوپێکەوتن: مێژوو، ئامانجەکان، هەوڵە پێشووەکان و چاوەڕوانییەکان — لەگەل گفتوگۆیەکی راستەقینە دەربارەی ئەوەی نەشتەرگەرییەکە دەکات و ناکات.",
        "هەڵسەنگاندن: BMI، تاقیکردنەوەی خوێن، و هەڵسەنگاندنی زیاتر لە کاتی پێویستدا؛ ئامادەکاری خواردن و ژیان لێرەوە دەست پێدەکات.",
        "نەشتەرگەری و بەدواداچوون: نەشتەرگەریی لاپرۆسکۆپ، پۆلەکانی خواردنی دوای نەشتەرگەری، و بەدواداچوونی درێژخایەن لەگەل چاودێریی ڤیتامینەکان.",
      ],
      recoveryTitle: "چاکبوونەوە و ژیانی دوای نەشتەرگەری",
      recovery: [
        "زۆربەی نەخۆشان کاتێکی کورت لە نەخۆشخانە دەمێننەوە و لە چەند رۆژ تا چەند هەفتەییەوە گەڕانەوەیان بۆ چالاکیی سووک هەیە. خواردن بە پۆل هەنگاو دەبەردەوێت.",
        "سەرکەوتنی درێژخایەن پشت بە بەدواداچوونە: زیادبە شێوازی کرانەوەکانی ڤیتامین و مینەرال، پرۆتین، و پێداچوونەوەی بەردەوام. ئاگری توندی نوێ، رشانەوەی بەردەوام، یان نەبوونی توانای خواردن لەسەر واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری گاژە",
      faqs: [
        { q: "ئایا شایستەی نەشتەرگەری گاژەم؟", a: "شایستەیی لەسەر بنەمای پێوەنداری ناسراو (BMI و کێشە پەیوەندیدارەکان) لەگەڵ تەندروستیی گشتی و ئامادەییت دادەنرێت. تەنها چاوپێکەوتن دەتوانێت بڕیار بدات — ئەم پەڕەیە ناتوانێت." },
        { q: "سلیڤ یان باپاس — کامیان باشترە؟", a: "هیچ کامیان بە بەردەوامی باشتر نییە. سلیڤ گونجاوی زۆربەی نەخۆشانە؛ باپاس هێزترە بۆ گەڕانەوەی تێژ یان شەکرەی گرنگ. هەلبژاردن دوای هەڵسەنگاندن دەکرێت." },
        { q: "چەند کێشم دەکەمەوە؟", a: "ئەنجامەکان جیاوازن بەپێی نەشتەرگەرییەکە و بەدواداچوون و رەفتارەکانت. کلینیکی بەرپەرسیار لە چاوپێکەوتندا مەودا و چاوەڕوانی دەدات — هەرگیز ژمارەیەکی دڵنیاکراو." },
        { q: "تێچوونی چەندە؟", a: "تێچوون پشت بە نەشتەرگەرییەکە و پلانەکەتەوە و لە چاوپێکەوتندا دەکرێتە گفتوگۆ — کلینیک بە روونی نرخ دەدات، بەبێ سەرسوڕمان." },
        { q: "ئایا نەشتەرگەرییەکە پارێزراوە؟", a: "نەشتەرگەری گاژەی نوێی لاپرۆسکۆپ مێژووی پاراستنی دامەزراوی لە دەستە پسپۆرەکاندا هەیە، و هەموو نەشتەرگەرییەک هەندێک مەترسیی تێدەبێت. مەترسی و سوودەکان بۆ دۆخی تایبەتت پێش بڕیار روون دەکرێنەوە." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS، FMAS و DMAS (2023)، FGIE (ئیندۆسکۆپی گەشەپێدەر، 2023)، FLBS (نەشتەرگەری گاژەی لاپرۆسکۆپ، World Laparoscopy Hospital، 2023). پسپۆری سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
      ctaTitle: "چاوپێکەوتنی نەشتەرگەری گاژە حەب بکە",
      ctaBody:
        "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر. تۆمارەکانی پرۆگرامی کێشی پێشوو بهێنە ئەگەر هەبن.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی نەشتەرگەری گاژە داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە رێنمایییە و جێگای چاوپێکەوتن ناکات و شایستەیی ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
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
      metaTitle: "نەشتەرگەری فتق لە هەولێر — چاککردنەوەی بە شێوازی کرانەوە و لاپرۆسکۆپ | د. هەرمان نانەکەلی",
      metaDescription:
        "چاککردنەوەی فتق لە هەولێر: فتقی سەرمیزەلان، فتقی ناوک و فتقی دیواری سک — بە شێوازی کرانەوە و لاپرۆسکۆپ، بە مێش (شەبەکە)ی پێوەنداری کوالیتی. FICS، FMAS، DMAS لە نەخۆشخانەی CMC. چاوپێکەوتن حەب بکە.",
      eyebrow: "پسپۆری",
      h1: "نەشتەرگەری فتق لە هەولێر",
      lead: "چاککردنەوەی فتق بە نەشتەرگەری بە شێوازی کرانەوە و لاپرۆسکۆپ — فتقی سەرمیزەلان، فتقی ناوک و فتقی دیواری سک — دەپلەندرێت بەدەوری ئەناتۆمی و ژیانت.",
      credentialNote: "FICS · FMAS · DMAS — چاککردنەوەی فتق بە لاپرۆسکۆپ · زیاتر لە 15 ساڵ · نەخۆشخانەی تایبەتی CMC، هەولێر",
      overviewTitle: "تێگەیشتن لە فتق",
      overview: [
        "فتق لاوازییەک یان کۆنییەک لە دیواری سکە کە بافت لە رێیدا دەردەکەوێت — بە زۆری کڵکێکە کە لەکاتی وەستان، تەفگ یان زەحمەتکردندا دەردەکەوێت و کاتێک دادەنیشێت کەم دەبێتەوە. فتق بە خۆی ناچاک نابێت؛ پرسیار ئەوە نییە ئایا بەڵکو کەی و چۆن چاک بکرێتەوە، بەپێی نیشانەکان، قەبارە و مەترسی.",
        "چاککردنەوە هەردووک بە شێوازی کرانەوە و لاپرۆسکۆپ ئەنجام دەدرێت. لە هەردوو تەکنیکەدا مێش (شەبەکە)ی پێوەنداری کوالیتی لە کاتی پێویستدا بەکاردێت بۆ بەهێزکردنی دیوار و کەمکردنەوەی گەڕانەوە — مادە و تەکنیک شوێنی پێوەنداری ناسراو دەکەون و هەلبژاردنی نێوان بە شێوازی کرانەوە و کلیلچی بۆ دۆخی تۆ روون دەکرێتەوە.",
      ],
      conditionsTitle: "جۆرەکانی فتقی چارەسەری",
      conditionsLead:
        "بۆ هەر جۆرێک رێنمایی نەخۆشی تایبەت هەیە بە نیشانەکان و ئاماژەکانی مەترسی و هەلبژاردنەکانی چاککردنەوە. کڵک هەمیشە شایستەی هەڵسەنگاندنە — دیاریکردنی خۆییەوە پێشوازی ناکرێت.",
      conditions: [
        { name: "فتقی سەرمیزەلان", blurb: "باوەکترین جۆر — کڵکێک لە سەرمیزەلان، زیاتر لە پیاودا، زۆرجار ئاگردار لەکاتی وەستان یان زەحمەتکردن.", guide: "hernia" },
        { name: "فتقی ناوک", blurb: "کڵکێک لە ناوک یان دەوروبەری ناوک — باوە دوای دەگمەنی یان گۆڕینی کێش.", guide: "hernia" },
        { name: "فتقی زگیلە و برینی", blurb: "لە رێگەی برینی نەشتەرگەرییەکی پێشوو یان ناوەندی سک — هەندێک جار لاپرۆسکۆپ و هەندێک جار بە شێوازی کرانەوە." },
        { name: "فتقی دووبارەبوونەوە", blurb: "فتقێک کە دوای چاککردنەوەی پێشوو گەڕایەوە — بە وردی هەڵسەنگاندن دەکرێت و تەکنیک بەپێی ئەوە دەهەڵبژێرێت." },
        { name: "فتقی پەردەی دیافراگم و گەڕانەوەی تێژ", blurb: "جۆرێکی جیاوازە — زەردو لە رێگەی پەردەوە دەردەکەوێت؛ زۆرجار بە کۆنترۆڵی تێژ دەچارەسەرێت و هەندێک جار نەشتەرگەری.", guide: "hiatal-hernia" },
        { name: "فتقی ئاگردار یان ئاڵۆز", blurb: "ژانی توند، کڵکی سەخت کە ناگەڕێتەوە، رشانەوە یان گەشەی سک پێویستی بە هەڵسەنگاندنی خێرا هەیە." },
      ],
      proceduresTitle: "تەکنیکەکانی چاککردنەوە",
      procedures: [
        { name: "چاککردنەوەی بە شێوازی کرانەوە", blurb: "رێگایەکی سەلمراوە بە بێهوشیی ناوخۆیی، ئەستوونی یان گشتی — زۆرجار هەمان رۆژ." },
        { name: "چاککردنەوەی لاپرۆسکۆپ", blurb: "بەهێزکردن لە ژوورەوە بە کلیلچی — برینی وردتر و ئاگری کەمتر و گەڕانەوەی خێرا بۆ دۆخە گونجاوەکان." },
        { name: "چاککردنەوە بە مێش (شەبەکە)", blurb: "مێشی پێوەنداری کوالیتی دیوار بەهێز دەکاتەوە لە چاککردنەوەی بە شێوازی کرانەوە و کلیلچی و گەڕانەوە دەکەمێت." },
        { name: "چاککردنەوە بە تەنها دوور", blurb: "لە فتقی وردە دیاریکراوەکاندا یان دۆخە تایبەتەکاندا چاککردنەوە بەبێ مێش دەکرێت گونجاو بێت." },
        { name: "نەشتەرگەری فتقی داروخانەیی", blurb: "فتقی گیراو یان گیرکراو داروخانەی نەشتەرگەرییە — هەڵسەنگاندنی نەخۆشخانەیی هەمان رۆژ." },
      ],
      whenTitle: "کەی هەڵسەنگاندن حەب بکەیت؟",
      when: [
        "کڵکێک لە سەرمیزەلان یان ناوک یان سک کە لەکاتی وەستان یان زەحمەتکردندا دەردەکەوێت.",
        "ئاگر یان هەستی کێشان لە کڵکەکەدا کە کار یان چالاکی سنور دەکات.",
        "کڵکێک کە سەخت و ئاگردار دەبێت و ناگەڕێتەوە.",
        "ژانی توند لە کڵکەکەدا لەگەڵ رشانەوە یان گەشەی سک — داروخانە ئێستا.",
      ],
      emergencyNote:
        "کڵکی فتق کە لەناکاو سەخت و ئاگردار دەبێت لەگەڵ رشانەوە، راگرتن، یان گەشەی سک دەکرێت گیراو بێت — راستەوخۆ بڕۆ بۆ نزیکترین بەشی داروخانە.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "چاوپێکەوتن و پشکنین: زۆربەی فتق بە کلینیکی دیاری دەکرێت؛ سۆنار کاتێک بەکاردێت کە وێنەکە روون نییە.",
        "پلانی تەکنیک: بە شێوازی کرانەوە یان لاپرۆسکۆپ، جۆری بێهوشی، مێش یان نەک — بە زمانی سادە روونکراوەتەوە لەگەڵ چاکبوونەوەی چاوەڕوانکراو.",
        "چاککردنەوە و بەدواداچوون: بە زۆری هەمان رۆژ، لەگەڵ پشکنینی برین و رێنماییی چالاکی و سەردانی بەدواداچوون.",
      ],
      recoveryTitle: "چاکبوونەوە و بەدواداچوون",
      recovery: [
        "زۆربەی نەخۆشان هەمان رۆژ رایدەکەن و لە چەند رۆژ تا دوو هەفتەیەوە بۆ کاری سووک دەگەڕێنەوە، بەپێی چاککردنەوەکە و کارەکەت. رێنماییی هێنانی قورس تایبەت بە دۆخی تۆیە.",
        "مەترسیی گەڕانەوە بە مێشی پێوەنداری کوالیتی و تەکنیکی پسپۆر کەمتر دەبێت. ئاگری توندی نوێ، کڵکی سەخت، تا یان سووریی برین دوای چاککردنەوە واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری فتق",
      faqs: [
        { q: "ئایا هەموو فتقێک پێویستی بە نەشتەرگەرییە؟", a: "نەک لەناکاو — فتقی وردی بێ ئاگر هەندێک جار چاودێری دەکرێت. فتق بە خۆی ناچاک نابێت و چاککردنەوە پێشنیار دەکرێت کاتێک نیشانەکان یان قەبارە یان مەترسییەکە دادەنێت. هەڵسەنگاندن دەکات بڕیار." },
        { q: "بە شێوازی کرانەوە یان کلیلچی — کامیان باشترە؟", a: "هەردووک چاککردنەوەیەکی سەلمراوە و نایابن. کلیلچی زۆرجار ئاگری برینی کەمتر و گەڕانەوەی خێراتر؛ بە شێوازی کرانەوە باشترە بۆ هەندێک فتق و هەندێک نەخۆش. پێشنیارەکە تایبەت بە دۆخەکەتە." },
        { q: "مێش (شەبەکە) چییە و ئایا پارێزراوە؟", a: "مێش مادەیەکی بەهێزکەرەوەیە کە گەڕانەوە دەکەمێت. مێشی پێوەنداری کوالیتی لە چاککردنەوەی بە شێوازی کرانەوە و کلیلچی بەکاردێت، لەگەڵ مێژووی درێژخایەنی پاراستنی نێودەوڵەتی؛ نیگەرانییە تایبەتەکان لە چاوپێکەوتندا دەکرێنە گفتوگۆ." },
        { q: "چەند دوای ئەوەی دەتوانم هێنان یان وەرزش بکەم؟", a: "چالاکیی سووک خێرا دەست پێدەکات؛ هێنانی قورس و وەرزشی توند بەپێی چاککردنەوەکەت رێنمایی دەکرێن — بە زۆری چەند هەفتەیەک. رێنماییی نووسراو وەردەگریت." },
        { q: "ئایا فتق دەگەڕێتەوە دوای چاککردنەوە؟", a: "مەترسیی گەڕانەوە بە مادەی پێوەنداری کوالیتی و تەکنیکی پسپۆر دەکەمێت — بەڵام هیچ چاککردنەوەیەک بێ مەترسی نییە. مەترسیی تایبەتت بە راستەقینەیی لە چاوپێکەوتندا دەکرێتە گفتوگۆ." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS (کۆلێجی نێودەوڵەتی نەشتەرگەران، 2021)، FMAS و DMAS (نەشتەرگەری کەمترین چوونەژوورەوە، 2023). پسپۆری سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر، لەگەل زیاتر لە 15 ساڵ ئەزموونی نەشتەرگەری.",
      ctaTitle: "هەڵسەنگاندنی فتق حەب بکە",
      ctaBody:
        "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر. هەر وێنە یان تۆماری نەشتەرگەرییەکی پێشووت بهێنە.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت هەڵسەنگاندنی فتق داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە رێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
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
      eyebrow: "پسپۆری",
      h1: "نەشتەرگەری لاپرۆسکۆپ (کلیلچی) لە هەولێر",
      lead: "نەشتەرگەری کەمترین چوونەژوورەوە بە کۆنە وردەکان — ئاگری برینی کەمتر، چاکبوونەوەی کورتتر و برینی زۆرد بۆ دۆخە گونجاوەکانی سک.",
      credentialNote: "FMAS و DMAS — هاوەری و دیپلۆمی نەشتەرگەری کەمترین چوونەژوورەوە (2023) · تەواوی نەشتەرگەری گشتی · FICS · زیاتر لە 15 ساڵ",
      overviewTitle: "نەشتەرگەری کلیلچی چی واتا دەکات؟",
      overview: [
        "نەشتەرگەری لاپرۆسکۆپ بە کۆنە وردەکان (بە زۆری ٥–١٢ ملم) بە کامێرا و ئامرازی درێژ ئەنجام دەدرێت و سک بە ئاوازی نەرم دادەکرێتەوە. نەخۆشان زۆرجار هەمان رۆژ رادەکەن، ئاگری برینیان کەمترە و گەڕانەوەیان خێراترە لە بەراورد بە نەشتەرگەری بە شێوازی کرانەوە.",
        "د. هەرمان هەردووک هاوەری و دیپلۆمی نەشتەرگەری کەمترین چوونەژوورەوەی هەیە (2023) و زنجیرەی بەرگانی نەشتەرگەری لاپرۆسکۆپ دەکات. بنەمای پاراستنی سەرەکی: گۆڕین بۆ شێوازی کرانەوە لە کاتی نەشتەرگەرییەکەدا بڕیاری پاراستنی نەخۆشە — هەرگیز سەرکەوتن نییە — و تیم بۆ هەردوو رێگا ئامادەیە.",
      ],
      conditionsTitle: "کێشەکانی کلیلچی",
      conditionsLead:
        "گونجاویی پشت بە ئەناتۆمی، مێژوو و کێشەکەتەوە — هەڵسەنگاندن دەکات کام رێگا گونجایت. هەر رێنمایییەکی بەستراو وردەکاری تەواوی هەیە.",
      conditions: [
        { name: "بەردی زەرداو و کێشەکانی زەرداو", blurb: "دەرخستنی زەرداو بە لاپرۆسکۆپ — پێوەنداری ئاسایی بۆ زۆربەی زەرداوی نیشانەدار.", guide: "gallbladder" },
        { name: "فتقی سەرمیزەلان و ناوک", blurb: "بەهێزکردن لە ژوورەوە بە کلیلچی — ئاگری برینی کەمتر و گەڕانەوەی خێرا.", guide: "hernia" },
        { name: "لووتکەی زائیدەی دووایی", blurb: "دەرخستنی زائیدە بە کلیلچی کاتێک دۆخ رێگە پێدەدات، و بە شێوازی کرانەوە کاتێک پارێزراوتر بێت." },
        { name: "لاپرۆسکۆپی دیاریکەر", blurb: "کاتێک تاقیکردنەوەکان وەڵامی پرسیار نادەن، سەیرکردنی ناوەڕاست دەتوانێت." },
        { name: "ئاگری سکی بێ هۆکاری دیاریکراو", blurb: "هەڵسەنگاندنی یەکەم — گەڕانەوەی کلیلچی تەنها کاتێک پلان بگۆڕێت." },
        { name: "نەشتەرگەرییەکانی تر", blurb: "نەشتەرگەرییە دیاریکراوەکان کەمترین چوونەژوورەوە لەگەڵ چارەسەری هەمان رۆژ تێکەڵ دەکەن." },
      ],
      proceduresTitle: "نەشتەرگەرییەکان و تەکنیک",
      procedures: [
        { name: "دەرخستنی زەرداو بە لاپرۆسکۆپ", blurb: "لابردنی زەرداو بە کۆنە وردەکان — زۆرجار هەمان رۆژ یان شەویەک." },
        { name: "چاککردنەوەی فتق بە لاپرۆسکۆپ", blurb: "بەهێزکردنی ناوەڕاست بە مێش (شەبەکە)ی پێوەنداری کوالیتی لە کاتی پێویستدا." },
        { name: "دەرخستنی زائیدە بە لاپرۆسکۆپ", blurb: "بۆ لووتکەی زائیدەی دووایی کاتێک دۆخ رێگە پێدەدات." },
        { name: "لاپرۆسکۆپی دیاریکەر", blurb: "هەڵسەنگاندن بە کامێرا لەگەڵ چارەسەری لە هەمان دانیشتندا کاتێک گونجاو بێت." },
        { name: "گۆڕین بۆ شێوازی کرانەوە کاتێک پارێزراوترە", blurb: "ئەگەر پاراستن داوا بکات، نەشتەرگەرییەکە بەردەوام دەبێت بە شێوازی کرانەوە — بۆی دەپلەندرێت و دوایەوە روون دەکرێتەوە." },
      ],
      whenTitle: "کەی دەربارەی کلیلچی بپرسیت؟",
      when: [
        "کێشەیەک کە زۆرجار بە کلیلچی دەچارەسەرێت (زەرداو، فتق، زائیدە) لەگەڵ نیشانەی دووبارەبوونەوە.",
        "نەشتەرگەریی بە شێوازی کرانەوەی پێشوو لە هەمان شوێن — رێگا بە وردی دەهەڵبژێرێت.",
        "تۆڵانت پێت ڵابوو کە پێویستت بە نەشتەرگەریی بە شێوازی کرانەوەیە — لێکۆڵینەوەی دووەم دەربارەی رێگا سەردانییە.",
        "ژانی توند یان تا یان رشانەوە لەگەڵ کێشەیەکی سک — هەڵسەنگاندنی خێرا ئێستا.",
      ],
      emergencyNote:
        "نەشتەرگەری لاپرۆسکۆپ چارەسەریی پلانکراوە. ئاگری توندی سک، رشانەوەی ناوازە، یان لەخۆچوون واتای نزیکترین بەشی داروخانەیە — نەک حەبکردنی کلینیک.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "هەڵسەنگاندن: مێژوو، پشکنین و ئەو تاقیکردنەوانەی بڕیار دەدەن — بە شێوازی کرانەوە بەرامبەر کلیلچی بڕیارێکی هاوبەشە.",
        "ئامادەکاری: هەنگاوە سووکەکانی پێش نەشتەرگەری، پێداچوونەوەی بێهوشی، و وەڵامە روونەکان دەربارەی برین، کۆن و چاکبوونەوە.",
        "نەشتەرگەری و چاکبوونەوە: نەشتەرگەریی کۆنە ورد، جووڵەی هەمان رۆژ بۆ زۆربەی نەخۆشان، و بەدواداچوون لەگەڵ رێنماییی چالاکیی تایبەت.",
      ],
      recoveryTitle: "چاکبوونەوە و ئەوەی چاوەڕێتیت",
      recovery: [
        "زۆربەی نەخۆشانی کلیلچی هەمان رۆژ رادەکەن و لە چەند رۆژدا بۆ کاری دانیشتوو دەگەڕێنەوە؛ کاری قورستر پشت بە نەشتەرگەرییەکەتەوە. شوێنەکانی کۆن لە ماوەی هەفتەکاندا برینی زۆرد دەبن.",
        "ئاگری شانە بۆ رۆژێک یان دوو رۆژ دوای کلیلچی باوە (پەیوەندی بە گازەوە) و دەکەوێت. ئاگری توندی نوێ، تا، رشانەوەی دووبارە یان سووریی برین واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری کلیلچی",
      faqs: [
        { q: "ئایا کلیلچی باشترە لە شێوازی کرانەوە؟", a: "بۆ زۆر لە دۆخە گونجاوەکان ئاگری کەمتر و چاکبوونەوەی کورتتر و برینی وردتر. نەشتەرگەری بە شێوازی کرانەوە هەلبژاردنی راست دەمێنێتەوە و هەندێک جار پارێزراوتر — رێگا تایبەت بە دۆخی تۆیە." },
        { q: "چی دەبێت ئەگەر نەشتەرگەرییەکە بگۆڕدرێت بۆ شێوازی کرانەوە؟", a: "گۆڕین بڕیاری پاراستنە کە بۆ سوودی تۆ لە کاتی نەشتەرگەرییەکەدا دەکرێت. تیمەکە بۆ هەردوو رێگا ئامادەیە و هۆکارەکان دوایەوە روون دەکرێنەوە." },
        { q: "ئایا برینی گەورەم دەمێنێتەوە؟", a: "برینەکانی کۆن بە زۆری ٥–١٢ ملن و لە ماوەی هەفتە تا مانگاندا دەکەون. وێنەکانی چاکبوونەوەی ئاسایی لە چاوپێکەوتندا پیشان دەدرێن." },
        { q: "ماوەی ماندن لە نەخۆشخانە چەندە؟", a: "زۆر لە نەشتەرگەرییەکانی کلیلچی هەمان رۆژ یان شەویەکن؛ دۆخە ئاڵۆزەکان دەکرێت درێژتر پێویستیان بێت. پلانەکەت پێش نەشتەرگەری دەکرێتە گفتوگۆ." },
        { q: "کە دەبێت نەشتەرگەری کلیلچیم بکات؟", a: "نەشتەرگەرێکی ئامادەکراو و نوێ لە تەکنیکەکانی کەمترین چوونەژوورەوەدا — ئامادەکاریی FMAS/DMAS لەگەڵ ساڵانی نەشتەرگەری — لەگەڵ نەخۆشخانەیەک کە کلیلچی و بە شێوازی کرانەوە پشتگیری دەکات." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS (2021)، FMAS و DMAS (نەشتەرگەری کەمترین چوونەژوورەوە، 2023)، FGIE (2023)، FLBS (2023). پسپۆری سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
      ctaTitle: "چاوپێکەوتنی نەشتەرگەری کلیلچی حەب بکە",
      ctaBody: "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت لە هەلبژاردنەکانی نەشتەرگەری کلیلچی بپرسم.",
      disclaimer:
        "ئەم پەڕەیە رێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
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
      eyebrow: "پسپۆری",
      h1: "نەشتەرگەری کۆم و رێکە و پرۆکتۆلۆژی لە هەولێر",
      lead: "هەڵسەنگاندن و چارەسەری کێشەکانی کۆم، رێکە و ناوچەی کۆم — بە نەشتەرگەری ئاسایی و بە تەکنیکی لەیزەر.",
      credentialNote: "ئامادەکاریی پێشکەوتووی لەیزەری پرۆکتۆلۆژی · FGIE (ئیندۆسکۆپی گەشەپێدەر، 2023) · FMAS · DMAS · تەواوی نەشتەرگەری گشتی",
      overviewTitle: "کێشەکانی کۆم و رێکە و کۆم",
      overview: [
        "کێشەکانی کۆم و رێکە و کۆم — مایەسیری، درزی کۆم، ناسور، کیسەی مووینە (ناسور)، خوێنھەنانی رێکە و تووشکاریی ئەستەر — باوە، چارەسەریان هەیە و زۆرجار لە شەرمداشتن دوا دەکەون. هەڵسەنگاندن سادە و شەرەمەندانەیە؛ و خوێنھەنان هەمیشە شایستەی پێداچوونەوەیە بۆ لابردنی هۆکارە سەختەکان.",
        "د. هەرمان ئەم کێشانەیە بە نەشتەرگەری ئاسایی و بە تەکنیکی لەیزەر دەچارەسەرێت و کۆلۆنۆسکۆپ و ئیندۆسکۆپی خوارەوە دەکات (FGIE، 2023). هەر پلانێک بە دیاریکردنی راست دەست پێدەکات — درزی کۆم و تەسکبوونی کۆم دۆخە جیاوازەکانن و چارەسەری شوێنی دیاریکردن دەکات.",
      ],
      conditionsTitle: "کێشەکانی چارەسەری",
      conditionsLead:
        "وردەکاریی تەواو لە رێنمایی کۆم و رێکەدا هەیە. نیشانەکانی مەترسی (خوێنھەنانی زۆر، پیسایی رەنگ کال، لەدەستدانی کێش) پێویستیان بە هەڵسەنگاندنی خێرا هەیە.",
      conditions: [
        { name: "مایەسیری", blurb: "ئاگر، خوێنھەنان و دەرکەوتن — بە بەستن، لەیزەر یان نەشتەرگەری بەپێی پلە.", guide: "colorectal" },
        { name: "درزی کۆم", blurb: "شەقبوونێکی ئاگردار لە لێواری کۆم — یەکەم دەرمان، نەشتەرگەری بۆ دۆخە رەشەکان.", guide: "colorectal" },
        { name: "ناسور", blurb: "رێگایەکی نە ئاسایی لە دەوروبەری کۆم — بە پشکنینی ورد و وێنە هەڵسەنگاندن دەکرێت.", guide: "colorectal" },
        { name: "تەسکبوونی کۆم", blurb: "تەسکبوونی رێگای کۆم — دۆخێکی تایبەتە کە چارەسەریی تایبەتی پێویستە.", guide: "colorectal" },
        { name: "کیسەی مووینە (ناسور)", blurb: "هەوکردنی دووبارە لە ناوەڕاستی دوو پشت — هەلبژاردنی نەشتەرگەری بۆ نەخۆشیی دووبارەبوونەوە.", guide: "colorectal" },
        { name: "خوێنھەنانی رێکە", blurb: "هەمیشە بە جدییەتی هەڵسەنگاندن دەکرێت — لە هۆکاری سووکەوە تا ئەو دۆخانەی دەبێت بەسەر ببرێت.", guide: "colorectal" },
        { name: "شێرپەنجەی کۆم و رێکە", blurb: "هەڵسەنگاندن، پشتگیری پۆلەبندی و نەشتەرگەری لە ناو پلانێکی فرە پسپۆریدا.", guide: "colorectal" },
        { name: "راگرتن و تووشکاریی ئەستەر", blurb: "هەڵسەنگاندنی رێکخراو پێش هەر تێکارێک." },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "لەیزەری مایەسیری", blurb: "هەلبژاردنێکی نوێ و پاراستنی عەضلە بۆ پلە گونجاوەکانی مایەسیری." },
        { name: "نەشتەرگەری ئاسایی مایەسیری", blurb: "تەکنیکی بە شێوازی کرانەوە بۆ نەخۆشیی پێشکەوتوو یان ئاڵۆز." },
        { name: "نەشتەرگەری درزی کۆم", blurb: "بۆ درزی مەزناو کە وەڵامی چارەسەری دەرمانی نادات." },
        { name: "نەشتەرگەری ناسور", blurb: "تەکنیکی تایبەت بە رێگا کە بۆ پاراستنی رێکخراوی پیسایی هەڵدەبژێردرێت." },
        { name: "نەشتەرگەری کیسەی مووینە (ناسور)", blurb: "لابردن و چاککردنەوە بە تەکنیکێک کە گەڕانەوە دەکەمێت." },
        { name: "کۆلۆنۆسکۆپ و ئیندۆسکۆپی خوارەوە", blurb: "ئیندۆسکۆپی دیاریکەر و چارەسەر (ئامادەکاری FGIE)." },
        { name: "نەشتەرگەری شێرپەنجەی کۆم", blurb: "لەشبردن لە ناو چارەسەریی فرە پسپۆریدا، هاوتەریب لەگەڵ پسپۆری شێرپەنجە." },
      ],
      whenTitle: "کەی هەڵسەنگاندن حەب بکەیت؟",
      when: [
        "خوێنھەنانی رێکە — تەنها جارێکی بەتەنها شایستەی پێداچوونەوەیە.",
        "ئاگر، کەڵەش یان کڵکێک لە کۆم کە دووبارە دەبێتەوە.",
        "پیسایی رەنگ کال یان زۆر تاریک، یان خوێنھەنان لەگەڵ لەدەستدانی کێش.",
        "ئاگری توندی کۆم لەگەڵ تا یان نەبوونی دانیشتن — هەڵسەنگاندنی خێرا ئێستا.",
      ],
      emergencyNote:
        "خوێنھەنانی زۆری رێکە، پیسایی رەنگ کال لەگەڵ سەرئەشکی، یان ئاگری توندی کۆم لەگەڵ تا و گەشە واتای چارەسەری خێرا — پەیوەندی بە کلینیک بکە یان بڕۆ بۆ نزیکترین بەشی داروخانە.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "چاوپێکەوتن: گفتوگۆیەکی شەرەمەندانە و سادە دەربارەی نیشانەکان — شەرمداشتن باوە و لێرە پێویست نییە.",
        "پشکنین و دیاریکردن: پشکنینی نەرم، و ئیندۆسکۆپ یان وێنە لە کاتی پێویستدا — دیاریکردنەکە چارەسەرییەکە دیاری دەکات.",
        "چارەسەری و بەدواداچوون: هەلبژاردنی دەرمانی، لەیزەر یان نەشتەرگەری لەگەڵ رێنمایییە روونەکانی دوای چارەسەری.",
      ],
      recoveryTitle: "چاکبوونەوە و چاودێری",
      recovery: [
        "زۆربەی نەشتەرگەرییەکانی پرۆکتۆلۆژی دەرچونی هەمان رۆژ رێگە پێدەدەن لەگەڵ چاودێریی سادە: رێنماییی پاکی، دەرمانی نەرمکەری ئەستەر لە کاتی پێویستدا، و کۆنترۆڵی ئاگر. لەیزەر زۆرجار ئاگری کەمتری دوای نەشتەرگەری واتا دەکات.",
        "خوێنھەنانی بەردەوام یان زیادبوو، تا، یان ئاستەنگی جووڵەی میزی دوای نەشتەرگەریی کۆم واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — کۆم و رێکە",
      faqs: [
        { q: "ئایا خوێنھەنانی رێکە هەمیشە مایەسیرییە؟", a: "نەخێر. مایەسیری باوە، بەڵام خوێنھەنان دەکرێت هۆکاری تری هەبێت کە دەبێت بە هەڵسەنگاندن بەسەر ببرێت — هەندێک جار لە رێگەی ئیندۆسکۆپەوە. هەرگیز مەگومە." },
        { q: "ئایا لەیزەر باشترە لە نەشتەرگەری بۆ مایەسیری؟", a: "لەیزەر هەلبژاردنێکی نایابە بۆ پلە گونجاوەکان، بە ئاگری کەمتر و چاکبوونەوەی خێرا؛ نەخۆشیی پێشکەوتوو دەکرێت پێویستی بە نەشتەرگەری ئاسایی بێت. پلەیەکە دەکات بڕیار." },
        { q: "ئایا نەشتەرگەرییەکە کاریگەری لەسەر رێکخراوی پیسایی دەکات؟", a: "تەکنیکەکان بۆ پاراستنی عەضلە هەڵدەبژێردرێن و مەترسیی رێکخراو بە روونی بۆ نەشتەرگەرییە تایبەتەکەت پێش رازیبوون دەکرێتە گفتوگۆ." },
        { q: "پشکنینەکە چەند تایبەتییە؟", a: "بە تەواوی پیشەیی و نهێنییە — داواکردنی هاوبەشی رێز دەکرێت و تەنها ئەو ستافە پیشەییانە کە لە رووی کلینیکییەوە پێویستن ئامادە دەبن." },
        { q: "ئایا پێویستم بە کۆلۆنۆسکۆپە؟", a: "نەک هەمووان. ئیندۆسکۆپ پێشنیار دەکرێت کاتێک نیشانەکان یان تەمەن یان ئەنجامی پشکنین دادەنێت — هۆکارەکان هەمیشە یەکەم جار روون دەکرێنەوە." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS، FMAS و DMAS (2023)، FGIE (هاوەری ئیندۆسکۆپی سەرەوە و خوارەوەی گەشەپێدەر، 2023)، FLBS (2023)، لەگەڵ ئامادەکاریی پێشکەوتووی لەیزەری پرۆکتۆلۆژی. پسپۆری سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
      ctaTitle: "چاوپێکەوتنی کۆم و رێکە حەب بکە",
      ctaBody: "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی کۆم و رێکە داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە رێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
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
      metaTitle: "نەشتەرگەری رژێنی دەرەقی و رژێنەکانی تەنیشت رژێنی دەرەقی لە هەولێر — د. هەرمان صابر نانەکەلی",
      metaDescription:
        "نەشتەرگەری رژێنی دەرەقی لە هەولێر: تۆپکی رژێنی دەرەقی، گەورەبوون و شێرپەنجەی رژێنی دەرەقی — هەڵسەنگاندنی یەکەم بە بایۆپسی FNA و دەرخستنی رژێنی دەرەقی لە نەخۆشخانەی CMC. لێکۆڵینەوەی بڵاوکراوە. حەب بکە.",
      eyebrow: "پسپۆری",
      h1: "نەشتەرگەری رژێنی دەرەقی و رژێنەکانی تەنیشت رژێنی دەرەقی لە هەولێر",
      lead: "نەشتەرگەری رژێنی دەرەقی و رژێنەکانی رێکخەری کالسیۆم بە هەڵسەنگاندنی یەکەم — تۆپک، گەورەبوون، شێرپەنجەی رژێنی دەرەقی و نەخۆشیی رژێنەکانی تەنیشت رژێنی دەرەقی — بڕیار لەسەر بنەمای بەڵگە نەکی راپۆرتیەکی بەتەنها.",
      credentialNote: "لێکۆڵینەوەی پێداچوونەوەکراو دەربارەی کەمبوونی کالسیۆم دوای دەرخستنی رژێنی دەرەقی (DOI 10.67440/ahj.vi.3786) · ئەندامی کۆمەڵەی ئاسیا و زەڤاڕەی ئاسمانی بۆ نەشتەرگەری رژێنی دەرەقی · تەواوی نەشتەرگەری گشتی · FICS",
      overviewTitle: "چاودێری رژێنی دەرەقی، بە وردی",
      overview: [
        "زۆربەی تۆپەکانی رژێنی دەرەقی چاکن — بەڵام دیاریکردنی ئەوانەی گرنگن پێویستی بە رێگایەکی رێکخراوە: پشکنینی کلینیکی، سۆنار، و بایۆپسی FNA لە کاتی پێویستدا. بڕیاری نەشتەرگەری — و چەندی رژێنی دەرەقی دەکرێت — گفتوگۆیەکی ورد و کەسییە.",
        "لێکۆڵینەوەی پێداچوونەوەکراوی د. هەرمان دەربارەی کەمبوونی کالسیۆم دوای دەرخستنی تەواوی رژێنی دەرەقی (DOI 10.67440/ahj.vi.3786) رەفتارێکی بنەمای وردەکاریی گرنگەکانە: پاراستنی رگە، بەڕێوەبردنی کالسیۆم، و رازیبوونی راستەقینە. ئەندامی کۆمەڵەی ئاسیا و زەڤاڕەی ئاسمانی بۆ نەشتەرگەری رژێنی دەرەقییە.",
      ],
      conditionsTitle: "کێشەکانی هەڵسەنگاندن و چارەسەری",
      conditionsLead:
        "رێنمایی نەخۆشی رژێنی دەرەقی رێگای تەواو دەپۆشێت. هەرگیز دیاریکەر لە راپۆرتێکەوە نابێت — هەڵسەنگاندن پشکنین، وێنە و بایۆپسی تێکەڵ دەکات.",
      conditions: [
        { name: "تۆپکی رژێنی دەرەقی", blurb: "زۆربەیان چاکن؛ تایبەتمەندییەکانی سۆنار و بایۆپسی (بەپێی بەندی بیثیسدا) رێگا دیاری دەکەن.", guide: "thyroid" },
        { name: "گەورەبوونی رژێنی دەرەقی", blurb: "گەورەبوونی بڵاودوو یان تۆپکی — بۆ کارەبەری، داگرتن و مەترسی ورم هەڵسەنگاندن دەکرێت.", guide: "thyroid" },
        { name: "شێرپەنجەی رژێنی دەرەقی", blurb: "نەشتەرگەری ناوەندی چارەسەرییە — لە ناو تیمێکی فرە پسپۆریدا دەپلەندرێت.", guide: "thyroid" },
        { name: "زیادکاری رژێنی دەرەقی", blurb: "هەلبژاردنی دەرمانی و نەشتەرگەری بە راستەقینەیی بۆ دۆخی تۆ بەراورد دەکرێن.", guide: "thyroid" },
        { name: "نەخۆشیی رژێنەکانی تەنیشت رژێنی دەرەقی", blurb: "هەڵسەنگاندنی زیادکاری رژێنەکانی تەنیشت رژێنی دەرەقی و نەشتەرگەریی کەندراو لە کاتی پێویستدا.", guide: "thyroid" },
        { name: "کەمبوونی کالسیۆم دوای نەشتەرگەری رژێنی دەرەقی", blurb: "مەترسییەکی ناسراو — چاوەڕوانی دەکرێت و چاودێری و بەڕێوەبردنی بە پلانێکی روون.", guide: "thyroid" },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "بایۆپسی FNA (رێگای بیثیسدا)", blurb: "وەرگرتنی نموونە بە دار لەپێی هەڵسەنگاندن — ئەو هەنگاوەی سەرگەردانی دەگۆڕێت بۆ پلان." },
        { name: "دەرخستنی تەواوی رژێنی دەرەقی", blurb: "لابردنی تەواو لە کاتی پێویستدا، لەگەڵ بنەمای پاراستنی رگە و پاراستنی کالسیۆم." },
        { name: "دەرخستنی نیوی رژێنی دەرەقی", blurb: "لابردنی نیوی قاپی — زۆرجار پێشوازی بۆ نەخۆشیی سووک یان کەم مەترسی پێشوازی دەکات." },
        { name: "نەشتەرگەری گەورەبوون و داگرتن", blurb: "لابردنی رژێنەکانی گەورەبوو کە لەسەر رێگای هەناسە یان خواردن داگرن." },
        { name: "نەشتەرگەری رژێنەکانی تەنیشت رژێنی دەرەقی", blurb: "گەڕانەوەی کەندراو بۆ زیادکاری دڵنیاکراو." },
        { name: "نەشتەرگەری رژێنەکانی لیمفاوی", blurb: "کاتێک شێرپەنجەی رژێنی دەرەقی بەسەر رژێنەکانی لیمفاوی دەگەڕێت — لابردنی رێکخراو بەپێی بەشەکان." },
      ],
      whenTitle: "کەی هەڵسەنگاندنی رژێنی دەرەقی حەب بکەیت؟",
      when: [
        "گرێیەکی رژێنی دەرەقی کە دەیبینیت یان دەیکەڵێنیت، تایبەت ئەوەی گەورە دەبێت.",
        "سۆنارەکە تۆپکێک نیشان دەدات بە تایبەتمەندییەکان کە پێداچوونەوەیان پێویستە.",
        "سەختی دەرگەنان یان هەناسەدان پەیوەندی بە گەورەبوونی رژێنی دەرەقی هەیە.",
        "تاقیکردنەوەی خوێن ئاماژە بۆ زیادکاری یان کەمکاری دەکات لەگەڵ رژێنیەکی کەڵێنراو.",
      ],
      emergencyNote:
        "گەشەی لەناکاو و توندی رژێنی دەرەقی لەگەڵ ئاستەنگی هەناسەدان داروخانەیە — راستەوخۆ بڕۆ بۆ نزیکترین بەشی داروخانە. حەبکردنی کلینیک بۆ هەڵسەنگاندنی پلانکراوە نەکی داروخانەیی.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "چاوپێکەوتن و پشکنین: پشکنینی رژێنی دەرەقی لەگەڵ مێژووت — گرێیەکە، تاقیکردنەوەکان تا ئێستا، و نیگەرانییەکانت.",
        "سۆنار و بایۆپسی FNA لە کاتی پێویستدا: بەندی بیثیسدا بۆ ئەنجامی بایۆپسی زمانێکی روونی مەترسی دەدات — و هەنگاوی داهاتووی روون.",
        "نەشتەرگەری لە کاتی پێویستدا: قەبارەی نەشتەرگەری لەگەڵت دەکرێت — و پاراستنی کالسیۆم و رگە پێش نەشتەرگەرییەکە دەپلەندرێت نەکی دوای.",
      ],
      recoveryTitle: "چاکبوونەوە و بەدواداچوون",
      recovery: [
        "زۆربەی نەشتەرگەرییەکانی رژێنی دەرەقی شەوێک یان دوو شەو لە نەخۆشخانە. گۆڕینی دەنگ و سووسکی دەوروبەری دەم یان پەنجەکان بە نزیکی چاودێری دەکرێت — زیادبە شێوازی کرانەوەکانی کالسیۆم بۆ کاتێکی کورت باون.",
        "بەدواداچوون پشکنینی دەنگ و کالسیۆم و چاودێریی هۆرمۆنی رژێنی دەرەقی بۆ درێژخایەن لە کاتی پێویستدا دەگرێتەوە. هەناسەدانی توند، گەشەی رژێنی دەرەقی، یان هیچەکانی دوای نەشتەرگەری واتای داروخانەی ئێستایە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری رژێنی دەرەقی",
      faqs: [
        { q: "ئایا تۆپکی رژێنی دەرەقی واتای شێرپەنجە دەکات؟", a: "نەخێر — زۆربەی تۆپەکان چاکن. تایبەتمەندییەکانی سۆنار و بایۆپسی لە کاتی پێویستدا (سیستەمی بیثیسدا) مەترسی دەخەنە روو و رێگا دیاری دەکەن. هیچ بڕیارێک لە راپۆرتێکی بەتەنها نادەنرێت." },
        { q: "بایۆپسی FNA چییە و ئایا ئاگردارە؟", a: "بایۆپسی داری ورد خۆشەڤێنەکان لە تۆپکەکەوە دەگرێت — خێرا، لە کلینیک، بە بێهوشیی ناوخۆیی. ئەو هەنگاوەی سەرگەردانی دەگۆڕێت بۆ پلان." },
        { q: "ئایا تا ژیان دەرمانی هۆرمۆن پێویستم دەبێت؟", a: "دوای دەرخستنی تەواو، بەڵێ — جێگرەوەی هۆرمۆن سادە و کاریگەرە. دوای لابردنی نیوی، زۆر نەخۆش پێویستیان پێ نییە. پلانەکەت پێش نەشتەرگەری روون دەکرێتەوە." },
        { q: "دەنگم چی دەبێت و کالسیۆم؟", a: "رگەکانی دەنگ و رژێنەکانی رێکخەری کالسیۆم بە تەکنیک و چاودێریی دیاریکراو دەپارێزرێن — و کەمبوونی کالسیۆم چاوەڕوانی دەکرێت و بەڕێوە دەبرێت. مەترسیی نەشتەرگەرییە تایبەتەکەت پێش رازیبوون دەکرێتە گفتوگۆ." },
        { q: "ئایا لێکۆڵینەوەیەک لە پشتی رێگای کلینیکەوە هەیە؟", a: "بەڵێ — لێکۆڵینەوەی پێداچوونەوەکراوی د. هەرمان دەربارەی کەمبوونی کالسیۆم دوای دەرخستنی تەواو (DOI 10.67440/ahj.vi.3786) یەکێکە لە دوو بڵاوکردنەوەکانی، و رەفتارێکی ورد و بنەمای بەڵگە پیشان دەدات." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS، FMAS، DMAS، FGIE، FLBS. پسپۆری سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر؛ ئەندامی کۆمەڵەی ئاسیا و زەڤاڕەی ئاسمانی بۆ نەشتەرگەری رژێنی دەرەقی.",
      pubNote:
        "لێکۆڵینەوەی پێداچوونەوەکراو: کەمبوونی کالسیۆمی دوای نەشتەرگەری — Adolescência e Saúde 21(12s)، 2026 (DOI 10.67440/ahj.vi.3786)، و لێکۆڵینەوەیەکی دووەم دەربارەی تەشتی پیوندی گورچیکەی زیندوو (DOI 10.67440/ahj.vi.2664).",
      ctaTitle: "چاوپێکەوتنی رژێنی دەرەقی حەب بکە",
      ctaBody:
        "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر. وێنەکانی سۆنار و تاقیکردنەوەکانی پێشوو بهێنە.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی رژێنی دەرەقی داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە رێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── UPPER GI SURGERY ───────────────────────────
  "upper-gi-surgery": {
    schemaName: "Upper Gastrointestinal Surgery",
    guides: ["hiatal-hernia", "gi"],
    bookService: "gi",
    en: {
      metaTitle: "Upper GI Surgery in Erbil — Reflux & Hiatal Hernia | Dr. Harman Nanekeli",
      metaDescription:
        "Upper GI surgery in Erbil: acid reflux, hiatal hernia and stomach surgery — assessment-first with endoscopy (FGIE) at CMC Hospital. Chest pain is always heart-first. Book a consultation.",
      eyebrow: "Specialty",
      h1: "Upper GI Surgery in Erbil",
      lead: "Surgery of the oesophagus and stomach — reflux, hiatal hernia and gastrectomy — after a heart-first, evidence-first assessment.",
      credentialNote: "FGIE — Fellowship in Upper & Lower GI Endoscopy (2023) · FICMS-GS · FICS · FMAS · DMAS",
      overviewTitle: "Upper GI problems, assessed in order",
      overview: [
        "Upper GI symptoms — heartburn, regurgitation, difficulty swallowing, upper abdominal pain — are common and treatable. One rule comes first: chest pain is a heart problem until proven otherwise. Only when the heart is excluded does the oesophagus become the focus.",
        "Dr. Harman holds a Fellowship in Upper & Lower GI Endoscopy (FGIE, 2023) and assesses these conditions with endoscopy ( التنظيرية ) and imaging before any surgical decision. Hiatal hernia and reflux are treated on a ladder — lifestyle and medication first, surgery (fundoplication or hernia repair) when the ladder fails or complications appear.",
      ],
      conditionsTitle: "Conditions assessed & treated",
      conditionsLead:
        "The reflux & hiatal hernia guide has the full patient pathway. Chest pain, breathlessness or sweating with pain = emergency, not a clinic visit.",
      conditions: [
        { name: "Acid reflux (GERD)", blurb: "Burning behind the sternum, regurgitation and night cough — assessed with endoscopy when persistent.", guide: "hiatal-hernia" },
        { name: "Hiatal hernia", blurb: "The stomach bulges through the diaphragm — a mechanical problem that may need mechanical repair.", guide: "hiatal-hernia" },
        { name: "Difficulty swallowing", blurb: "Needs structured review — from benign narrowing to conditions that must be excluded.", guide: "gi" },
        { name: "Stomach & duodenal conditions", blurb: "Ulcers, polyps and gastric symptoms — diagnosis before treatment.", guide: "gi" },
        { name: "Gallstones mimicking reflux", blurb: "Upper pain after meals may be the gallbladder, not the stomach.", guide: "gallbladder" },
        { name: "Post-surgical upper GI symptoms", blurb: "Assessment of symptoms after previous abdominal surgery." },
      ],
      proceduresTitle: "Procedures performed",
      procedures: [
        { name: "Diagnostic & therapeutic endoscopy", blurb: "FGIE-trained upper endoscopy ( التنظيرية ) — the test that answers the question." },
        { name: "Fundoplication / hiatal hernia repair", blurb: "Laparoscopic repair of the diaphragm opening with anti-reflux reconstruction when indicated." },
        { name: "Gastrectomy", blurb: "Partial or total stomach removal for cancer or selected benign disease, within multidisciplinary care." },
        { name: "Anti-reflux surgery assessment", blurb: "Only for patients who fail medical therapy or cannot tolerate it — testing confirms the mechanism first." },
        { name: "Stent & dilation procedures", blurb: "For narrowing of the gullet — coordinated with endoscopy (stent: qalb / دعامة)." },
      ],
      whenTitle: "When to book — and when to go to ER",
      when: [
        "Heartburn or regurgitation most days despite treatment.",
        "Difficulty or pain when swallowing, or food sticking.",
        "A hiatal hernia known from imaging with ongoing symptoms.",
        "Weight loss, anaemia or black stools with upper symptoms — prompt assessment.",
      ],
      emergencyNote:
        "Chest pain with breathlessness, sweating or radiation to the arm or jaw is a heart emergency until proven otherwise — go to the nearest emergency department now. Do not attribute chest pain to reflux before the heart is checked.",
      journeyTitle: "Your care journey",
      journey: [
        "Heart-first assessment: chest pain is routed correctly before any reflux discussion.",
        "Endoscopy & testing: endoscopy ( التنظيرية ), imaging and function tests only where they change the plan.",
        "A stepped plan: lifestyle and medication first; surgery tailored when the ladder fails — explained honestly at each step.",
      ],
      recoveryTitle: "Recovery & follow-up",
      recovery: [
        "Laparoscopic anti-reflux surgery usually means two to three days in hospital with a staged diet; most patients return to desk work within one to two weeks.",
        "New severe pain, repeated vomiting, fever or inability to swallow after upper GI surgery means contact the clinic or go to the nearest emergency department.",
      ],
      faqTitle: "Upper GI — common questions",
      faqs: [
        { q: "How do I know my chest pain is not my heart?", a: "You do not — and neither does a page like this. Chest pain is assessed as a heart problem first, with an ECG and evaluation. Only after the heart is excluded does reflux become the working diagnosis." },
        { q: "Do I need surgery for reflux?", a: "Most reflux is controlled with lifestyle and medication. Surgery is for patients who fail medical therapy, cannot tolerate it, or have a mechanical problem such as a significant hiatal hernia." },
        { q: "Is endoscopy necessary?", a: "When symptoms persist, recur, or include warning features (weight loss, anaemia, swallowing difficulty), endoscopy ( التنظيرية ) is the test that answers the question. The reasons are explained first." },
        { q: "What is a hiatal hernia?", a: "A widening of the diaphragm opening through which part of the stomach moves into the chest — it can cause reflux, pain or swallowing symptoms. Small ones are watched; significant ones may be repaired." },
        { q: "Can gallstones feel like reflux?", a: "Yes — upper pain after meals, especially fatty meals, may come from the gallbladder. Assessment separates the two before treatment starts." },
      ],
      authorityTitle: "Your surgeon",
      authority:
        "Dr. Harman Saber Nanekeli — MBChB, FICMS-GS (Iraqi Board, 2016), FICS (2021), FMAS & DMAS (2023), FGIE (Fellowship in Upper & Lower GI Endoscopy, 2023), FLBS (2023). Senior Specialist at CMC Private Hospital, Erbil.",
      ctaTitle: "Book an upper GI consultation",
      ctaBody:
        "Saturday to Wednesday, 16:00–19:30 (Iraq time), CMC Private Hospital, Koya Street, Erbil. Bring previous endoscopy or imaging reports.",
      whatsappPrefill: "Hello Dr. Harman, I would like to request an upper GI consultation.",
      disclaimer:
        "This page is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "جراحة الجهاز الهضمي العلوي في أربيل — الارتجاع والحجاب الحاجز | د. هرمان",
      metaDescription:
        "جراحة الجهاز الهضمي العلوي في أربيل: ارتجاع المعدة، الحجاب الحاجز وجراحة المعدة — التقييم أولاً بالتنظيرية (FGIE) في مستشفى CMC. ألم الصدر يبدأ بالقلب أولاً. احجز.",
      eyebrow: "التخصص",
      h1: "جراحة الجهاز الهضمي العلوي في أربيل",
      lead: "جراحة المريء والمعدة — الارتجاع، الحجاب الحاجز واستئصال المعدة — بعد تقييم يبدأ بالقلب وبالأدلة.",
      credentialNote: "FGIE — زمالة تنظير الجهاز الهضمي العلوي والسفلي (2023) · البورد العراقي · FICS · FMAS · DMAS",
      overviewTitle: "مشاكل الجهاز الهضمي العلوي، تُقيَّم بالترتيب",
      overview: [
        "أعراض الجهاز الهضمي العلوي — حرقة، ارتجاع، صعوبة بلع، ألم أعلى البطن — شائعة وقابلة للعلاج. قاعدة واحدة أولاً: ألم الصدر مشكلة قلب حتى يثبت العكس. وفقط بعد استبعاد القلب يصبح المريء محور الاهتمام.",
        "الدكتور هرمان حاصل على زمالة تنظير الجهاز الهضمي العلوي والسفلي (FGIE، 2023) ويقيم هذه الحالات بالتنظيرية والتصوير قبل أي قرار جراحي. الحجاب الحاجز والارتجاع يُعالجَان على سلم — نمط الحياة والدواء أولاً، والجراحة (لف المعده أو إصلاح الفتق) عندما يفشل السلم أو تظهر مضاعفات.",
      ],
      conditionsTitle: "الحالات المقيَّمة والمعالجة",
      conditionsLead:
        "دليل الارتجاع والحجاب الحاجز يحوي المسار كاملاً. ألم الصدر مع ضيق النفس أو التعرق = طوارئ، لا زيارة عيادة.",
      conditions: [
        { name: "الارتجاع (GERD)", blurb: "حرقة خلف عظمة الصدر، ارتجاع وسعال ليلي — يُقيَّم بالتنظيرية عند الاستمرار.", guide: "hiatal-hernia" },
        { name: "الحجاب الحاجز", blurb: "ينتفخ المعدة عبر الحجاب الحاجز — مشكلة آلية قد تحتاج إصلاحاً آلياً.", guide: "hiatal-hernia" },
        { name: "صعوبة البلع", blurb: "تحتاج مراجعة منظمة — من التضييق الحميد إلى حالات يجب استبعادها.", guide: "gi" },
        { name: "أمراض المعدة والاثني عشر", blurb: "القرحة والحميات وأعراض المعدة — التشخيص قبل العلاج.", guide: "gi" },
        { name: "حصوات المرارة تشبه الارتجاع", blurb: "ألم أعلى البطن بعد الأكل قد يكون المرارة لا المعدة.", guide: "gallbladder" },
        { name: "أعراض بعد جراحات سابقة", blurb: "تقييم الأعراض بعد جراحات بطنية سابقة." },
      ],
      proceduresTitle: "الإجراءات",
      procedures: [
        { name: "تنظير تشخيصي وعلاجي", blurb: "تنظير علوي بتدريب FGIE — الفحص الذي يجيب على السؤال." },
        { name: "لف المعده وإصلاح الحجاب الحاجز", blurb: "إصلاح بالتنظيرية لفتحة الحجاب الحاجز مع إعادة بناء مضادة للارتجاع عند الاستطاعة." },
        { name: "استئصال المعدة", blurb: "إزالة جزئية أو كاملة للسرطان أو أمراض حميدة مختارة، ضمن رعاية متعددة التخصصات." },
        { name: "تقييم الجراحة المضادة للارتجاع", blurb: "للمرضى الذين يفشلون في العلاج الدوائي فقط — الفحوصات تؤكد الآلية أولاً." },
        { name: "الدعامة والتوسيع", blurb: "لتضييق المريء — منسقة مع التنظيرية (الدعامة)." },
      ],
      whenTitle: "متى تحجز — ومتى تذهب للطوارئ",
      when: [
        "حرقة أو ارتجاع في معظم الأيام رغم العلاج.",
        "صعوبة أو ألم عند البلع، أو توقف الطعام.",
        "الحجاب الحاجز المعروف من التصوير مع أعراض مستمرة.",
        "فقدان وزن أو فقر دم أو براز أسود مع أعراض علوية — تقييم عاجل.",
      ],
      emergencyNote:
        "ألم الصدر مع ضيق النفس أو التعرق أو الانتشار إلى الذراع أو الفك طوارئ قلب حتى يثبت العكس — توجه إلى أقرب قسم طوارئ الآن. لا تنسب ألم الصدر للارتجاع قبل فحص القلب.",
      journeyTitle: "رحلة العلاج",
      journey: [
        "تقييم يبدأ بالقلب: ألم الصدر يوجَّه بشكل صحيح قبل أي حديث عن الارتجاع.",
        "التنظير والفحص: التنظيرية والتصوير والاختبارات الوظيفية فقط حيث تغيّر الخطة.",
        "خطة متدرجة: نمط الحياة والدواء أولاً؛ والجراحة تصمم عندما يفشل السلم — تُشرح بصدق في كل خطوة.",
      ],
      recoveryTitle: "التعافي والمتابعة",
      recovery: [
        "جراحة الارتجاع بالتنظيرية تعني عادة يومين إلى ثلاثة في المستشفى بنظام غذائي متدرج؛ ويعود معظم المرضى للعمل المكتبي خلال أسبوع إلى أسبوعين.",
        "ألم شديد جديد أو تقيؤ متكرر أو حمى أو عدم القدرة على البلع بعد جراحة الجهاز الهضمي العلوي تعني الاتصال بالعيادة أو الذهاب لأقرب طوارئ.",
      ],
      faqTitle: "أسئلة شائعة — الجهاز الهضمي العلوي",
      faqs: [
        { q: "كيف أعرف أن ألم صدري ليس قلبياً؟", a: "لا تعرف — ولا صفحة كهذه تعرف. ألم الصدر يُقيَّم كمشكلة قلب أولاً بتخطيط القلب والتقييم. وبعد استبعاد القلب فقط يصبح الارتجاع التشخيص العملي." },
        { q: "هل أحتاج جراحة للارتجاع؟", a: "معظم الارتجاع يُضبط بنمط الحياة والدواء. الجراحة لمن يفشل في العلاج الدوائي أو لا يتحمله أو لديه مشكلة آلية كالحجاب الحاجز المهم." },
        { q: "هل التنظيرية ضرورية؟", a: "عندما تستمر الأعراض أو تتكرر أو تحمل علامات تحذير (فقدان وزن، فقر دم، صعوبة بلع)، التنظيرية هي الفحص الذي يجيب. وتُشرح الأسباب أولاً." },
        { q: "ما الحجاب الحاجز؟", a: "اتساع فتحة الحجاب الحاجز ينتقل عبرها جزء من المعدة إلى الصدر — قد يسبب ارتجاعاً أو ألماً أو أعراض بلع. الصغير يُراقَب؛ والكبير قد يُصلَّح." },
        { q: "هل حصوات المرارة قد تشبه الارتجاع؟", a: "نعم — الألم العلوي بعد الأكل خاصة الدهني قد يأتي من المرارة. التقييم يفصل بينهما قبل بدء العلاج." },
      ],
      authorityTitle: "الجراح الخاص بك",
      authority:
        "الدكتور هرمان صابر نانكيلي — بكالوريوس طب وجراحة، البورد العراقي (2016)، FICS (2021)، FMAS و DMAS (2023)، FGIE (زمالة تنظير الجهاز الهضمي العلوي والسفلي، 2023)، FLBS (2023). أخصائي أول في مستشفى CMC الخاص، أربيل.",
      ctaTitle: "احجز استشارة الجهاز الهضمي العلوي",
      ctaBody:
        "السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، مستشفى CMC الخاص، شارع كويه، أربيل. أحضر تقارير التنظير أو التصوير السابقة.",
      whatsappPrefill: "مرحباً دكتور هرمان، أود طلب استشارة في الجهاز الهضمي العلوي.",
      disclaimer:
        "هذه الصفحة للتثقيف ولا تغني عن الاستشارة ولا تُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الطوارئ توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری گەشەپێدەری سەرەوە لە هەولێر — گەڕانەوەی تێژ و فتقی پەردەی دیافراگم | د. هەرمان",
      metaDescription:
        "نەشتەرگەری گەشەپێدەری سەرەوە لە هەولێر: گەڕانەوەی تێژ، فتقی پەردەی دیافراگم و نەشتەرگەری زەردو — هەڵسەنگاندنی یەکەم بە ئیندۆسکۆپ (FGIE) لە نەخۆشخانەی CMC. ئاگری دڵ یەکەم بە دڵ. چاوپێکەوتن حەب بکە.",
      eyebrow: "پسپۆری",
      h1: "نەشتەرگەری گەشەپێدەری سەرەوە لە هەولێر",
      lead: "نەشتەرگەری خواردن رۆژ و زەردو — گەڕانەوەی تێژ، فتقی پەردەی دیافراگم و دەرخستنی زەردو — دوای هەڵسەنگاندنێک کە یەکەم بە دڵ و بەڵگەیە.",
      credentialNote: "FGIE — هاوەری ئیندۆسکۆپی سەرەوە و خوارەوەی گەشەپێدەر (2023) · تەواوی نەشتەرگەری گشتی · FICS · FMAS · DMAS",
      overviewTitle: "کێشەکانی سەرەوەی گەشەپێدەر، بە ریز هەڵسەنگاندن",
      overview: [
        "نیشانەکانی سەرەوەی گەشەپێدەر — سووتانی تێژ، گەڕانەوە، سەختی دەرگەنان، ئاگری سەرەوەی سک — باوە و چارەسەریان هەیە. یەکەم یاسا: ئاگری دڵ کێشەیەکی دڵە تا ئەوەی پێسەند نەکرێت. تەنها دوای لابردنی دڵە کە خواردن رۆژ کەندای دەبێت.",
        "د. هەرمان هاوەری ئیندۆسکۆپی سەرەوە و خوارەوەی گەشەپێدەرە (FGIE، 2023) و ئەم کێشانەیە بە ئیندۆسکۆپ (التنظيرية) و وێنە هەڵسەنگاندن دەکات پێش هەر بڕیاری نەشتەرگەرییەک. فتقی پەردەی دیافراگم و گەڕانەوەی تێژ لەسەر هەنگاو دەچارەسەرێن — ژیان و دەرمان یەکەم، نەشتەرگەری کاتێک هەنگاوەکە سەرکەچوو نییە.",
      ],
      conditionsTitle: "کێشەکانی هەڵسەنگاندن و چارەسەری",
      conditionsLead:
        "رێنمایی گەڕانەوەی تێژ و فتقی پەردەی دیافراگم رێگای تەواوی هەیە. ئاگری دڵ لەگەڵ کەمی هەناسەدان یان خەریک = داروخانەیی، نەک سەردانی کلینیک.",
      conditions: [
        { name: "گەڕانەوەی تێژ (GERD)", blurb: "سووتانی پشتی دڵ، گەڕانەوە و کۆکەڵی شەو — لەکاتی بەردەوامی بە ئیندۆسکۆپ هەڵسەنگاندن دەکرێت.", guide: "hiatal-hernia" },
        { name: "فتقی پەردەی دیافراگم", blurb: "زەردو لە رێگەی پەردەوە سەرەوە دەچێت — کێشەیەکی ئامرازییە کە دەکرێت پێویستی بە چاککردنەوەی ئامرازی بێت.", guide: "hiatal-hernia" },
        { name: "سەختی دەرگەنان", blurb: "پێویستی بە پێداچوونەوەی رێکخراوە — لە تەسکبوونی سووکەوە تا ئەو دۆخانەی دەبێت بەسەر ببرێت.", guide: "gi" },
        { name: "کێشەکانی زەردو و دوو ئەستەر", blurb: "برین، پۆلیپ و نیشانەکانی زەردو — دیاریکردن پێش چارەسەری.", guide: "gi" },
        { name: "بەردی زەرداو کە وەک گەڕانەوە دیاری دەکات", blurb: "ئاگری سەرەوەی سک دوای خواردن دەکرێت لە تورەگەوە بێت نەک لە زەردوەوە.", guide: "gallbladder" },
        { name: "نیشانەکانی دوای نەشتەرگەری پێشوو", blurb: "هەڵسەنگاندنی نیشانەکان دوای نەشتەرگەری سکی پێشوو." },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "ئیندۆسکۆپی دیاریکەر و چارەسەر", blurb: "ئیندۆسکۆپی سەرەوەی ئامادەکراوی FGIE — ئەو تاقیکردنەوەیەی وەڵامی پرسیار دەدات." },
        { name: "فندۆپلیکەیشن / چاککردنەوەی فتقی پەردەی دیافراگم", blurb: "چاککردنەوەی لاپرۆسکۆپی کۆنەکە لەگەڵ دروستکردنەوەی دژی گەڕانەوە لە کاتی پێویستدا." },
        { name: "دەرخستنی زەردو", blurb: "لابردنی بەشێک یان تەواوی زەردو بۆ شێرپەنجە یان نەخۆشیی سووکی دیاریکراو، لە ناو چارەسەریی فرە پسپۆریدا." },
        { name: "هەڵسەنگاندنی نەشتەرگەری دژی گەڕانەوە", blurb: "تەنها بۆ ئەو نەخۆشانەی چارەسەری دەرمانیان سەرکەچوو نییە — تاقیکردنەوە یەکەم ئامرازی دڵنیا دەکاتەوە." },
        { name: "قاڵب (stent) و فراوانکردن", blurb: "بۆ تەسکبوونی خواردن رۆژ — لەگەڵ ئیندۆسکۆپ هاووتەریب دەکرێت." },
      ],
      whenTitle: "کەی حەب بکەیت — و کەی بڕۆیت بۆ داروخانە",
      when: [
        "سووتانی تێژ یان گەڕانەوە لە زۆربەی رۆژەکاندا سەرەڕای چارەسەری.",
        "سەختی یان ئاگر لەکاتی دەرگەناندا، یان وەستانی خواردن.",
        "فتقی پەردەی دیافراگمی ناسراو لە وێنەوە لەگەڵ نیشانەی بەردەوام.",
        "لەدەستدانی کێش یان کەمی خوێن یان پیسایی رەنگ کال لەگەڵ نیشانە سەرەوەکان — هەڵسەنگاندنی خێرا.",
      ],
      emergencyNote:
        "ئاگری دڵ لەگەڵ کەمی هەناسەدان یان خەریک یان بڵاوبوونەوە بۆ باڵ یان ئاژنڵ داروخانەی دڵە تا ئەوەی پێسەند نەکرێت — ئێستا بڕۆ بۆ نزیکترین بەشی داروخانە. ئاگری دڵ مەگۆرە بۆ گەڕانەوەی تێژ پێش پشکنینی دڵ.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "هەڵسەنگاندنی دڵی یەکەم: ئاگری دڵ بە دروستی رێگا دەکرێت پێش هەر قسەیەک دەربارەی گەڕانەوە.",
        "ئیندۆسکۆپ و تاقیکردنەوە: التنظيرية، وێنە و تاقیکردنەوەی ئەندامی تەنها کە پلان بگۆڕێت.",
        "پلانی هەنگاوی: ژیان و دەرمان یەکەم؛ نەشتەرگەری کاتێک هەنگاوەکە سەرکەچوو نییە — بە راستەقینەیی لە هەر هەنگاوێکدا روون دەکرێتەوە.",
      ],
      recoveryTitle: "چاکبوونەوە و بەدواداچوون",
      recovery: [
        "نەشتەرگەری گەڕانەوەی تێژی لاپرۆسکۆپ بە زۆری دوو تا سێ رۆژ لە نەخۆشخانە واتا لەگەڵ خواردنی پۆلی؛ و زۆربەی نەخۆشان لە یەک تا دوو هەفتەیەوە بۆ کاری دانیشتوو دەگەڕێنەوە.",
        "ئاگری توندی نوێ، رشانەوەی دووبارە، تا یان نەبوونی توانای دەرگەنان دوای نەشتەرگەری سەرەوە واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — سەرەوەی گەشەپێدەر",
      faqs: [
        { q: "چۆن بزانم ئاگری دڵم نییە؟", a: "نازانیت — و پەڕەیەکی وەک ئەمەش نازانێت. ئاگری دڵ یەکەم وەک کێشەیەکی دڵ هەڵسەنگاندن دەکرێت، بە تاقیکردنەوەی دڵ. تەنها دوای لابردنی دڵە کە گەڕانەوەی تێژ دیاریکەری کرداری دەبێت." },
        { q: "ئایا پێویستم بە نەشتەرگەری بۆ گەڕانەوەی تێژە؟", a: "زۆربەی گەڕانەوەی تێژ بە ژیان و دەرمان دەکرێت. نەشتەرگەری بۆ ئەو نەخۆشانەی لە چارەسەری دەرمانی سەرکەچوو نییە یان پێویستیان بە کێشەیەکی ئامرازییە." },
        { q: "ئایا ئیندۆسکۆپ پێویستە؟", a: "کاتێک نیشانەکان بەردەوامن یان دووبارە دەبن یان ئاماژەکانی ئاگداری گرتن (لەدەستدانی کێش، کەمی خوێن، سەختی دەرگەنان)، التنظيرية ئەو تاقیکردنەوەیەی وەڵام دەدات. هۆکارەکان یەکەم جار روون دەکرێنەوە." },
        { q: "فتقی پەردەی دیافراگم چییە؟", a: "فراوانبوونی کۆنەی پەردەی دیافراگم کە بەشێکی زەردو بەرز دەچێتە سەرەوە — دەکرێت گەڕانەوەی تێژ یان ئاگر یان نیشانەی دەرگەنان دروست بکات. وردەکان چاودێری دەکرێن؛ گرنگەکان دەکرێت چاک بکرێنەوە." },
        { q: "ئایا بەردی زەرداو دەکرێت وەک گەڕانەوە حس بکات؟", a: "بەڵێ — ئاگری سەرەوەی سک دوای خواردن، تایبەت خواردنی چەور، دەکرێت لە تورەگەوە بێت. هەڵسەنگاندن دوایان جیا دەکاتەوە پێش دەستپێکردنی چارەسەری." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS (2021)، FMAS و DMAS (2023)، FGIE (هاوەری ئیندۆسکۆپی سەرەوە و خوارەوەی گەشەپێدەر، 2023)، FLBS (2023). پسپۆری سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
      ctaTitle: "چاوپێکەوتنی سەرەوەی گەشەپێدەر حەب بکە",
      ctaBody:
        "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر. راپۆرتەکانی ئیندۆسکۆپ یان وێنەی پێشوو بهێنە.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی سەرەوەی گەشەپێدەر داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە رێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── HPB SURGERY ───────────────────────────
  "hpb-surgery": {
    schemaName: "Hepatobiliary and Pancreatic Surgery",
    guides: ["gallbladder", "hpb"],
    bookService: "hpb",
    en: {
      metaTitle: "HPB Surgery in Erbil — Liver, Bile Duct & Pancreas | Dr. Harman Nanekeli",
      metaDescription:
        "Liver, bile duct and pancreas surgery in Erbil: gallstones, bile duct obstruction, jaundice, liver cysts and pancreatic disease at CMC Hospital. Multidisciplinary care. Book.",
      eyebrow: "Specialty",
      h1: "Liver, Bile Duct & Pancreas (HPB) Surgery in Erbil",
      lead: "Surgery of the liver, gallbladder, bile ducts and pancreas — gallstones, jaundice, cysts and tumours — assessed and treated within a multidisciplinary plan.",
      credentialNote: "FICMS-GS · FICS · FMAS · DMAS · FGIE (endoscopy & ERCP pathway) · CMC Private Hospital, Erbil",
      overviewTitle: "HPB conditions, explained clearly",
      overview: [
        "HPB surgery covers the liver (hepatic), bile ducts (biliary) and pancreas. The commonest problems by far are gallstones and their complications — inflammation of the gallbladder, a blocked bile duct, or pancreatitis. Jaundice (yellow eyes or skin) is a sign that always needs prompt, structured assessment.",
        "Care is organised multidisciplinarily: surgery, endoscopy and imaging plan together. Dr. Harman performs gallbladder and bile-duct surgery open and laparoscopically, and coordinates endoscopic assessment (FGIE) for duct problems — including ERCP-stent pathways where indicated.",
      ],
      conditionsTitle: "Conditions assessed & treated",
      conditionsLead:
        "The gallbladder and HPB guides carry the full patient detail. Yellow eyes, severe pain with fever, or pale stools = urgent assessment now.",
      conditions: [
        { name: "Gallstones & cholecystitis", blurb: "Pain after meals, inflammation, or complications — the classic HPB problem.", guide: "gallbladder" },
        { name: "Bile duct stones & obstruction", blurb: "A blocked bile duct causes jaundice and infection — it needs urgent decompression.", guide: "hpb" },
        { name: "Jaundice (yellow eyes/skin)", blurb: "A sign, not a disease — the cause is found step by step, from stones to tumours.", guide: "hpb" },
        { name: "Liver cysts & benign tumours", blurb: "Many are watched; some need surgery — imaging decides.", guide: "hpb" },
        { name: "Pancreatitis & pancreatic cysts", blurb: "Acute attacks are emergencies; cysts are assessed with a structured protocol.", guide: "hpb" },
        { name: "Bile duct injury & strictures", blurb: "Careful assessment and repair planning, often with endoscopic stenting (qalb / دعامة)." },
      ],
      proceduresTitle: "Procedures performed",
      procedures: [
        { name: "Laparoscopic & open cholecystectomy", blurb: "Gallbladder removal with bile-duct safety as the first principle." },
        { name: "Bile duct exploration", blurb: "Clearing stones from the bile duct — open or with endoscopic support." },
        { name: "ERCP & stent (qalb / دعامة)", blurb: "Endoscopic decompression of blocked ducts — coordinated in the same care plan." },
        { name: "Liver resection (selected)", blurb: "Removal of liver segments for tumours or cysts in multidisciplinary settings." },
        { name: "Pancreatic surgery (selected)", blurb: "For pancreatic tumours or chronic disease — planned with the whole team." },
        { name: "Drainage & emergency HPB care", blurb: "Gallbladder infection, duct infection and pancreatitis attacks treated as the emergencies they are." },
      ],
      whenTitle: "When to book — and when to go to ER",
      when: [
        "Repeated pain after meals in the right upper abdomen.",
        "Yellow eyes or skin, pale stools, or dark urine.",
        "Known gallstones with fever, vomiting or continuous pain.",
        "A liver or pancreatic cyst or mass found on imaging.",
      ],
      emergencyNote:
        "Jaundice with fever and shivering (cholangitis), severe continuous upper abdominal pain, or vomiting that will not stop means the nearest emergency department now — these are time-critical HPB emergencies.",
      journeyTitle: "Your care journey",
      journey: [
        "Assessment & imaging: ultrasound (sonar) first, then CT/MRI and blood tests that map the anatomy and the cause.",
        "Multidisciplinary planning: surgery, endoscopy and medicine plan the sequence — decompression first when infection is present.",
        "Treatment & follow-up: keyhole or open surgery, endoscopic steps when needed, and structured follow-up including liver and pancreas checks.",
      ],
      recoveryTitle: "Recovery & follow-up",
      recovery: [
        "Keyhole gallbladder surgery usually means one night in hospital and a quick return to daily life; bile-duct and liver surgery recoveries vary with the procedure and are planned with you.",
        "New severe pain, jaundice that deepens, fever, or repeated vomiting after HPB surgery means contact the clinic or go to the nearest emergency department.",
      ],
      faqTitle: "HPB — common questions",
      faqs: [
        { q: "What does HPB mean?", a: "Hepato-Pancreato-Biliary — surgery of the liver, pancreas and bile ducts. The gallbladder and its ducts are the most common part of this specialty." },
        { q: "Why do my eyes turn yellow?", a: "Yellowing (jaundice) means bile is not draining normally — from a stone, stricture or mass. It needs prompt tests to find the level and the cause; it is never 'just a stone' without proof." },
        { q: "What is ERCP?", a: "An endoscopic procedure that opens or drains blocked bile ducts — often with a temporary stent (qalb). It is coordinated with the surgical plan so the sequence is right." },
        { q: "Can gallstones cause pancreatitis?", a: "Yes — a stone passing down the bile duct can trigger pancreatitis, which is why gallstone pancreatitis is assessed and treated promptly, often with the gallbladder removed in the same admission or soon after." },
        { q: "Will I need a big operation?", a: "Most HPB patients need only gallbladder surgery. Larger liver or pancreatic operations are reserved for specific conditions — and the plan, size and recovery are explained before consent." },
      ],
      authorityTitle: "Your surgeon",
      authority:
        "Dr. Harman Saber Nanekeli — MBChB, FICMS-GS (Iraqi Board, 2016), FICS (2021), FMAS & DMAS (2023), FGIE (GI Endoscopy, 2023). Senior Specialist at CMC Private Hospital, Erbil, with hepatobiliary surgical experience and published research.",
      ctaTitle: "Book an HPB consultation",
      ctaBody:
        "Saturday to Wednesday, 16:00–19:30 (Iraq time), CMC Private Hospital, Koya Street, Erbil. Bring previous ultrasound, CT or blood-test results.",
      whatsappPrefill: "Hello Dr. Harman, I would like to request an HPB (liver/gallbladder) consultation.",
      disclaimer:
        "This page is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "جراحة الكبد والقنوات الصفراوية والبنكرياس في أربيل — د. هرمان نانكيلي",
      metaDescription:
        "جراحة الكبد والقنوات الصفراوية والبنكرياس في أربيل: حصوات المرارة، انسداد القناة الصفراوية، اليرقان، كيسات الكبد وأمراض البنكرياس في مستشفى CMC. رعاية متعددة التخصصات. احجز.",
      eyebrow: "التخصص",
      h1: "جراحة الكبد والقنوات الصفراوية والبنكرياس في أربيل",
      lead: "جراحة الكبد والمرارة والقنوات الصفراوية والبنكرياس — حصوات، يرقان، كيسات وأورام — تُقيَّم وتُعالج ضمن خطة متعددة التخصصات.",
      credentialNote: "البورد العراقي · FICS · FMAS · DMAS · FGIE (مسار التنظير وERCP) · مستشفى CMC الخاص، أربيل",
      overviewTitle: "أمراض الكبد والقنوات، مشروحة بوضوح",
      overview: [
        "تشمل جراحة الكبد والقنوات الصفراوية والبنكرياس (HPB) الكبد والقنوات والبنكرياس. أكثر المشاكل شيوعاً بوضوح هي حصوات المرارة ومضاعفاتها — التهاب المرارة، انسداد القناة الصفراوية، أو التهاب البنكرياس. اليرقان (اصفرار العينين أو الجلد) علامة تستدعي دائماً تقييماً سريعاً ومنظماً.",
        "الرعاية تُنظَّم بتعدد التخصصات: الجراحة والتنظير والتصوير يخططون معاً. يجرى الدكتور هرمان جراحة المرارة والقنوات مفتوحة وبالتنظيرية، وينسق التقييم التنظيري (FGIE) لمشاكل القنوات — بما فيها مسار ERCP والدعامة عند الاستطاعة.",
      ],
      conditionsTitle: "الحالات المقيَّمة والمعالجة",
      conditionsLead:
        "دليل المرارة وأمراض HPB يحمل تفاصيل المريض كاملة. اصفرار العينين، ألم شديد مع حمى، أو براز فاتح = تقييم عاجل الآن.",
      conditions: [
        { name: "حصوات المرارة والتهابها", blurb: "ألم بعد الأكل، التهاب، أو مضاعفات — مشكلة HPB الكلاسيكية.", guide: "gallbladder" },
        { name: "حصوات القناة الصفراوية والانسداد", blurb: "انسداد القناة الصفراوية يسبب اليرقان والعدوى — يحتاج تخفيفاً عاجلاً.", guide: "hpb" },
        { name: "اليرقان", blurb: "علامة لا مرض — السبب يُكتشف خطوة بخطوة، من الحصوات إلى الأورام.", guide: "hpb" },
        { name: "كيسات الكبد والأورام الحميدة", blurb: "كثير منها يُراقَب؛ وبعضها يحتاج جراحة — التصوير يقرر.", guide: "hpb" },
        { name: "التهاب البنكرياس والكيسات", blurb: "النوبات الحادة طوارئ؛ والكيسات تُقيَّم ببروتوكول منظم.", guide: "hpb" },
        { name: "إصابات وتضييق القنوات الصفراوية", blurb: "تقييم دقيق وتخطيط إصلاح، غالباً مع دعامة تنظيرية." },
      ],
      proceduresTitle: "الإجراءات",
      procedures: [
        { name: "استئصال المرارة بالتنظيرية والمفتوح", blurb: "إزالة المرارة مع سلامة القناة الصفراوية كمبدأ أول." },
        { name: "استكشاف القناة الصفراوية", blurb: "إخراج الحصوات من القناة — مفتوح أو بدعم تنظيري." },
        { name: "ERCP والدعامة", blurb: "تخفيف تنظيري للقنوات المسدودة — منسق ضمن خطة الرعاية نفسها." },
        { name: "استئصال الكبد (حالات مختارة)", blurb: "إزالة مقاطع كبدية للأورام أو الكيسات ضمن فرق متعددة التخصصات." },
        { name: "جراحة البنكرياس (مختارة)", blurb: "لأورام البنكرياس أو المرض المزمن — تُخطط مع الفريق كله." },
        { name: "التصريف ورعاية الطوارئ", blurb: "عدوى المرارة وقناة المرارة ونوبات التهاب البنكرياس تُعالج كالطوارئ التي هي عليها." },
      ],
      whenTitle: "متى تحجز — ومتى تذهب للطوارئ",
      when: [
        "ألم متكرر بعد الأكل في أعلى البطن يميناً.",
        "اصفرار العينين أو الجلد، براز فاتح، أو بول داكن.",
        "حصوات مرارة معروفة مع حمى أو تقيؤ أو ألم مستمر.",
        "كيسة أو كتلة كبد أو بنكرياس مكتشفة بالتصوير.",
      ],
      emergencyNote:
        "اليرقان مع حمى ورعشة (التهاب القنوات)، أو ألم علوي شديد مستمر، أو تقيؤ لا يتوقف يعني أقرب قسم طوارئ الآن — هذه طوارئ HPB حرجة زمنياً.",
      journeyTitle: "رحلة العلاج",
      journey: [
        "التقييم والتصوير: السونار أولاً، ثم الأشعة والتحاليل التي ترسم التشريح والسبب.",
        "التخطيط متعدد التخصصات: الجراحة والتنظير والطب يخططون التسلسل — التخفيف أولاً عند وجود العدوى.",
        "العلاج والمتابعة: جراحة بالتنظيرية أو المفتوحة، خطوات تنظيرية عند الحاجة، ومتابعة منظمة تشمل فحوصات الكبد والبنكرياس.",
      ],
      recoveryTitle: "التعافي والمتابعة",
      recovery: [
        "جراحة المرارة بالتنظيرية تعني عادة ليلة واحدة في المستشفى وعودة سريعة للحياة اليومية؛ وتعافي جراحة القنوات والكبد يختلف حسب الإجراء ويُخطط معك.",
        "ألم شديد جديد، يرقان يشتد، حمى، أو تقيؤ متكرر بعد جراحة HPB تعني الاتصال بالعيادة أو الذهاب لأقرب طوارئ.",
      ],
      faqTitle: "أسئلة شائعة — HPB",
      faqs: [
        { q: "ماذا يعني HPB؟", a: "جراحة الكبد والبنكرياس والقنوات الصفراوية. المرارة وقنواتها هي الجزء الأكثر شيوعاً من هذا التخصص." },
        { q: "لماذا تصفر عيناي؟", a: "الاصفرار (اليرقان) يعني أن العصارة الصفراوية لا تصرّف بشكل طبيعي — بسبب حصوة أو تضييق أو كتلة. يحتاج فحوصات سريعة لإيجاد المستوى والسبب؛ وليس 'حصوة فقط' أبداً دون دليل." },
        { q: "ما ERCP؟", a: "إجراء تنظيري يفتح أو يصرّف القنوات الصفراوية المسدودة — غالباً مع دعامة مؤقتة. يُنسق مع الخطة الجراحية ليكون التسلسل صحيحاً." },
        { q: "هل حصوات المرارة تسبب التهاب البنكرياس؟", a: "نعم — حصوة تنزل عبر القناة الصفراوية قد تطلق التهاب البنكرياس، ولذلك يُقيَّم ويعالج حصوى البنكرياس سريعاً، غالباً مع إزالة المرارة في الدخول نفسه أو بعده قليلاً." },
        { q: "هل سأحتاج عملية كبيرة؟", a: "معظم مرضى HPB يحتاجون فقط جراحة المرارة. عمليات الكبد والبنكرياس الأكبر محجوزة لحالات محددة — والخطة والحجم والتعافي تُشرح قبل الموافقة." },
      ],
      authorityTitle: "الجراح الخاص بك",
      authority:
        "الدكتور هرمان صابر نانكيلي — بكالوريوس طب وجراحة، البورد العراقي (2016)، FICS (2021)، FMAS و DMAS (2023)، FGIE (تنظير الجهاز الهضمي، 2023). أخصائي أول في مستشفى CMC الخاص، أربيل، بخبرة جراحية كبدية صفراوية وأبحاث منشورة.",
      ctaTitle: "احجز استشارة HPB",
      ctaBody:
        "السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، مستشفى CMC الخاص، شارع كويه، أربيل. أحضر نتائج السونار أو الأشعة أو التحاليل السابقة.",
      whatsappPrefill: "مرحباً دكتور هرمان، أود طلب استشارة في كبد/مرارة (HPB).",
      disclaimer:
        "هذه الصفحة للتثقيف ولا تغني عن الاستشارة ولا تُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الطوارئ توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری جگەر، بۆری زەرداو و پانکریاس لە هەولێر — د. هەرمان نانەکەلی",
      metaDescription:
        "نەشتەرگەری جگەر، بۆری زەرداو و پانکریاس لە هەولێر: بەردی زەرداو، گیرانی بۆری زەرداو، زەردبوونی چاو یان پێست، کیسەی جگەر و کێشەکانی پانکریاس لە نەخۆشخانەی CMC. چارەسەری فرە پسپۆری. حەب بکە.",
      eyebrow: "پسپۆری",
      h1: "نەشتەرگەری جگەر، بۆری زەرداو و پانکریاس لە هەولێر",
      lead: "نەشتەرگەری جگەر، تورەگە، بۆری زەرداو و پانکریاس — بەرد، زەردبوونی چاو یان پێست، کیسە و ورم — لە ناو پلانێکی فرە پسپۆریدا هەڵسەنگاندن و چارەسەری دەکرێن.",
      credentialNote: "تەواوی نەشتەرگەری گشتی · FICS · FMAS · DMAS · FGIE (رێگای ئیندۆسکۆپ و ERCP) · نەخۆشخانەی تایبەتی CMC، هەولێر",
      overviewTitle: "کێشەکانی جگەر و بۆرەکان، بە روونی",
      overview: [
        "نەشتەرگەری جگەر، بۆری زەرداو و پانکریاس (HPB) جگەر و بۆرەکان و پانکریاس دەگرێتەوە. باوەکترین کێشەکان بە روونی بەردی زەرداو و لووتکەکانیەتی — هەوکردنی تورەگە، گیرانی بۆری زەرداو، یان هەوکردنی پانکریاس. زەردبوونی چاو یان پێست ئاماژەیەکە کە هەمیشە پێویستی بە هەڵسەنگاندنی خێرا و رێکخراوە.",
        "چارەسەری بە فرە پسپۆری رێک دەخرێت: نەشتەرگەری، ئیندۆسکۆپ و وێنە پلان دەکەن. د. هەرمان نەشتەرگەری تورەگە و بۆرەکان بە شێوازی کرانەوە و لاپرۆسکۆپ دەکات، و هەڵسەنگاندنی ئیندۆسکۆپی (FGIE) بۆ کێشەکانی بۆر هاووتەریب دەکات — بەتایبەتی رێگای ERCP و قاڵب (stent) لە کاتی پێویستدا.",
      ],
      conditionsTitle: "کێشەکانی هەڵسەنگاندن و چارەسەری",
      conditionsLead:
        "رێنمایی تورەگە و HPB وردەکاریی تەواوی نەخۆشی هەیە. زەردبوونی چاو یان پێست، ژانی توند لەگەڵ تا، یان پیسایی رەنگ تۆخ = هەڵسەنگاندنی خێرا ئێستا.",
      conditions: [
        { name: "بەردی زەرداو و هەوکردنی تورەگە", blurb: "ئاگری دوای خواردن، هەوکردن، یان لووتکەکان — کێشەی کلاسیکی HPB.", guide: "gallbladder" },
        { name: "بەرد و گیرانی بۆری زەرداو", blurb: "گیرانی بۆری زەرداو زەردبوونی چاو یان پێست و هەوکردن دروست دەکات — پێویستی بە کارەبەری خێرا هەیە.", guide: "hpb" },
        { name: "زەردبوونی چاو یان پێست", blurb: "ئاماژەیەکە نەک نەخۆشی — هۆکارەکە هەنگاو بە هەنگاو دەدۆزرێتەوە، لە بەردەوە تا ورم.", guide: "hpb" },
        { name: "کیسەی جگەر و ورمی سووک", blurb: "زۆربەیان چاودێری دەکرێن؛ هەندێک پێویستیان بە نەشتەرگەرییە — وێنە دەکات بڕیار.", guide: "hpb" },
        { name: "هەوکردنی پانکریاس و کیسەکان", blurb: "هەڕەشەکانی توند داروخانەن؛ کیسەکان بە پرۆتۆکۆلێکی رێکخراو هەڵسەنگاندن دەکرێن.", guide: "hpb" },
        { name: "زیان و تەسکبوونی بۆری زەرداو", blurb: "هەڵسەنگاندنی ورد و پلانی چاککردنەوە، زۆرجار لەگەڵ قاڵب (stent)ی ئیندۆسکۆپی." },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "دەرخستنی تورەگە لاپرۆسکۆپ و بە شێوازی کرانەوە", blurb: "لابردنی تورەگە لەگەڵ پاراستنی بۆری زەرداو وەک بنەمای یەکەم." },
        { name: "گەڕانەوەی بۆری زەرداو", blurb: "بەرکردنەوەی بەرد لە بۆری زەرداوەوە — بە شێوازی کرانەوە یان بە پشتگیری ئیندۆسکۆپ." },
        { name: "ERCP و قاڵب (stent)", blurb: "کارەبەری ئیندۆسکۆپی بۆ بۆرە گیراوەکان — لە ناو هەمان پلانی چارەسەریدا هاووتەریب دەکرێت." },
        { name: "لەشبردنی جگەر (دیاریکراو)", blurb: "لابردنی بەشەکانی جگەر بۆ ورم یان کیسە لە ناو تیمی فرە پسپۆریدا." },
        { name: "نەشتەرگەری پانکریاس (دیاریکراو)", blurb: "بۆ ورمی پانکریاس یان نەخۆشیی مەزناو — لەگەڵ تیمەکەی تەواو دەپلەندرێت." },
        { name: "دەرچوونی شلە و چارەسەری داروخانەیی", blurb: "تادانی تورەگە و بۆر و هەڕەشەکانی هەوکردنی پانکریاس وەک ئەو داروخانەیانە دەچارەسەرێت." },
      ],
      whenTitle: "کەی حەب بکەیت — و کەی بڕۆیت بۆ داروخانە",
      when: [
        "ئاگری دووبارە دوای خواردن لە سەرەوەی سکی راست.",
        "زەردبوونی چاو یان پێست، پیسایی رەنگ تۆخ، یان میزی تاریک.",
        "بەردی زەرداوی ناسراو لەگەڵ تا یان رشانەوە یان ژانی بەردەوام.",
        "کیسە یان کڵکی جگەر یان پانکریاس کە لە وێنەوە دۆزرایەتەوە.",
      ],
      emergencyNote:
        "زەردبوونی چاو یان پێست لەگەڵ تا و لەرزین (تادانی بۆرەکان)، یان ئاگری توندی سەرەوەی بەردەوام، یان رشانەوەی ناوازە واتای نزیکترین بەشی داروخانە ئێستایە — ئەمانە داروخانەی HPB ـن کە کاتیان تێدەچێت.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "هەڵسەنگاندن و وێنە: سۆنار یەکەم، پاشان CT/MRI و تاقیکردنەوەکانی خوێن کە ئەناتۆمی و هۆکار دەپێشکەش دەکەن.",
        "پلانی فرە پسپۆری: نەشتەرگەری، ئیندۆسکۆپ و پزیشکی ریز دەکەن — کارەبەری یەکەم کاتێک تادان هەبێت.",
        "چارەسەری و بەدواداچوون: نەشتەرگەری کلیلچی یان بە شێوازی کرانەوە، هەنگاوەکانی ئیندۆسکۆپ لە کاتی پێویستدا، و بەدواداچوونی رێکخراو لەگەڵ پشکنینی جگەر و پانکریاس.",
      ],
      recoveryTitle: "چاکبوونەوە و بەدواداچوون",
      recovery: [
        "نەشتەرگەری تورەگەی کلیلچی بە زۆری شەویەک لە نەخۆشخانە و گەڕانەوەی خێرا بۆ ژیانی رۆژانە واتا؛ چاکبوونەوەی نەشتەرگەری بۆر و جگەر بەپێی نەشتەرگەرییەکە جیاوازە و لەگەڵت دەپلەندرێت.",
        "ئاگری توندی نوێ، زەردبوونی چاو یان پێستی زیاتر، تا، یان رشانەوەی دووبارە دوای نەشتەرگەری HPB واتای پەیوەندیکردن بە کلینیکە یان چوون بۆ نزیکترین داروخانە.",
      ],
      faqTitle: "پرسیارە باوەکان — HPB",
      faqs: [
        { q: "HPB چی واتا دەکات؟", a: "نەشتەرگەری جگەر، پانکریاس و بۆری زەرداو. تورەگە و بۆرەکانی باوەکترین بەشی ئەم پسپۆرییەن." },
        { q: "بۆ چی چاکەکانم دەبنە زەرد؟", a: "زەردبوون (زەردبوونی چاو یان پێست) واتای ئەوەی زەرد بە ئاسایی نادەچێت — لە بەرد، تەسکبوون یان کڵکەوە. پێویستی بە تاقیکردنەوەی خێرا هەیە بۆ دۆزینەوەی ئاست و هۆکار؛ هەرگیز 'تەنها بەرد' نییە بەبێ بەڵگە." },
        { q: "ERCP چییە؟", a: "نەشتەرگەرییەکی ئیندۆسکۆپی کە بۆری زەرداوی گیراو دەکاتەوە یان دەیکاتە خوارەوە — زۆرجار لەگەڵ قاڵب (stent)ی کاتی. لەگەڵ پلانی نەشتەرگەری هاووتەریب دەکرێت." },
        { q: "ئایا بەردی زەرداو دەکرێت هەوکردنی پانکریاس دروست بکات؟", a: "بەڵێ — بەردێک کە لە بۆری زەرداوەوە دادەنیشێت دەکرێت هەوکردنی پانکریاس دەستپێکات، بۆیە بەردی پانکریاس بە خێرایی هەڵسەنگاندن و چارەسەری دەکرێت، زۆرجار لەگەڵ لابردنی تورەگە لە هەمان چوونەژوورەوەدا." },
        { q: "ئایا پێویستم بە نەشتەرگەرییەکی گەورەیە؟", a: "زۆربەی نەخۆشانی HPB تەنها پێویستیان بە نەشتەرگەری تورەگەیە. نەشتەرگەریی گەورەی جگەر و پانکریاس تەنها بۆ دۆخە دیاریکراوەکان — و پلان، قەبارە و چاکبوونەوە پێش رازیبوون روون دەکرێنەوە." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS (2021)، FMAS و DMAS (2023)، FGIE (ئیندۆسکۆپی گەشەپێدەر، 2023). پسپۆری سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر، لەگەڵ ئەزموونی نەشتەرگەری جگەر و بۆر و لێکۆڵینەوەی بڵاوکراوە.",
      ctaTitle: "چاوپێکەوتنی HPB حەب بکە",
      ctaBody:
        "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر. ئەنجامەکانی سۆنار، CT یان تاقیکردنەوەی خوێنی پێشوو بهێنە.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی جگەر/تورەگە (HPB) داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە رێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── ONCOSURGERY ───────────────────────────
  oncosurgery: {
    schemaName: "Surgical Oncology",
    guides: ["breast", "thyroid", "colorectal"],
    bookService: null,
    en: {
      metaTitle: "Surgical Oncology in Erbil — Cancer Surgery & Second Opinion | Dr. Harman",
      metaDescription:
        "Cancer surgery in Erbil: breast, colorectal, thyroid and soft-tissue cancers — multidisciplinary, evidence-based, with second-opinion consultations at CMC Hospital. FICMS-GS, FICS. Book.",
      eyebrow: "Specialty",
      h1: "Surgical Oncology (Cancer Surgery) in Erbil",
      lead: "Cancer surgery planned inside multidisciplinary care — clear diagnosis, honest staging, and an operation only where it changes the outcome.",
      credentialNote: "FICMS-GS · FICS · published research · multidisciplinary approach · CMC Private Hospital, Erbil",
      overviewTitle: "Cancer surgery, done in order",
      overview: [
        "Surgical oncology is the part of cancer treatment that operates — removing tumours, taking biopsies, and restoring function. But surgery never comes first in the conversation: diagnosis first (usually biopsy — خزعة / بایۆپسی), then staging, then a multidisciplinary plan where surgery is one of several tools alongside oncology and other specialties.",
        "Dr. Harman operates on breast, colorectal, thyroid, skin and soft-tissue cancers with an evidence-based, detail-focused practice and published research behind it. If you have received a cancer diagnosis or a suspicious report elsewhere, a second-opinion consultation brings clarity — bring every document and image you have.",
      ],
      conditionsTitle: "Cancers assessed & treated surgically",
      conditionsLead:
        "A diagnosis is never made from a report page — each condition's guide has the assessment pathway. Biopsy-proven diagnosis precedes every operation.",
      conditions: [
        { name: "Breast cancer", blurb: "Triple assessment, breast-conserving surgery, mastectomy and axillary procedures.", guide: "breast" },
        { name: "Colorectal cancer", blurb: "Bowel cancer surgery with staging support and stoma (چەندە) planning when needed.", guide: "colorectal" },
        { name: "Thyroid cancer", blurb: "Thyroidectomy with nerve and calcium protection — planned on FNA/Bethesda evidence.", guide: "thyroid" },
        { name: "Skin & soft-tissue cancers", blurb: "Excision with clear margins and histology, for melanoma and other skin tumours.", guide: "skin" },
        { name: "Gallbladder & bile duct tumours", blurb: "HPB cancers assessed with imaging and multidisciplinary planning.", guide: "hpb" },
        { name: "Lymph-node disease", blurb: "Biopsy and directed clearance within the cancer plan." },
      ],
      proceduresTitle: "Surgical procedures",
      procedures: [
        { name: "Diagnostic biopsy", blurb: "FNA, core or excisional biopsy (خزعة / بایۆپسی) — the step that turns worry into a plan." },
        { name: "Curative cancer resection", blurb: "Removing the tumour with appropriate margins and lymph-node assessment." },
        { name: "Breast-conserving surgery & mastectomy", blurb: "The full spectrum, with reconstruction options discussed honestly." },
        { name: "Bowel resection & stoma planning", blurb: "Cancer removal with temporary or permanent stoma (چەندە) prepared for in advance." },
        { name: "Second-opinion surgical review", blurb: "Independent review of your diagnosis, staging and proposed plan — before you commit." },
        { name: "Palliative & supportive procedures", blurb: "Where cure is not the goal, surgery can still relieve symptoms meaningfully." },
      ],
      whenTitle: "When to book a surgical oncology consultation",
      when: [
        "A biopsy or report showing cancer or pre-cancer.",
        "A suspicious lump, mole or imaging finding awaiting review.",
        "A proposed cancer operation you want explained independently.",
        "Post-cancer follow-up with a new or changing finding.",
      ],
      emergencyNote:
        "This is planned care. Acute emergencies — severe bleeding, bowel obstruction, breathing difficulty — mean the nearest emergency department now.",
      journeyTitle: "Your care journey",
      journey: [
        "Diagnosis & staging: pathology reviewed, imaging completed, the exact disease defined — no operation before this.",
        "Multidisciplinary planning: surgery, oncology and the relevant specialties agree the sequence — surgery first, or after treatment, or not at all.",
        "Surgery & recovery: the operation agreed with you, with clear expectations, and follow-up mapped from day one.",
      ],
      recoveryTitle: "Recovery & follow-up",
      recovery: [
        "Recovery varies with the operation — from day-case lumpectomy to major resections. What your specific recovery looks like is discussed before consent, in plain language.",
        "Cancer follow-up is structured: wound checks, pathology results explained, and a surveillance plan. New lumps, weight loss or persistent symptoms between visits mean contact the clinic promptly.",
      ],
      faqTitle: "Surgical oncology — common questions",
      faqs: [
        { q: "Does a cancer diagnosis mean immediate surgery?", a: "Not always. The sequence depends on the cancer type and stage — some operations come first, some after medical treatment, and some cancers are not operated at all. The multidisciplinary plan decides." },
        { q: "Can you tell me what my report means?", a: "Yes — interpreting pathology and imaging reports in plain language is a core part of a second-opinion consultation. Bring the originals; the diagnosis itself is re-verified, never assumed from a line in a report." },
        { q: "What should I ask before cancer surgery?", a: "What is the goal of this operation (cure vs relief)? What are the alternatives? What will the recovery and follow-up involve? What happens if I wait? A good team answers all of these before consent." },
        { q: "Will I need chemotherapy too?", a: "Many cancers need combined treatment. Whether chemotherapy, radiotherapy or targeted treatment joins your plan is decided by the multidisciplinary team — surgery is one part of the whole." },
        { q: "Is a second opinion worth it?", a: "For cancer decisions, an independent review is normal, encouraged, and often reassuring — whether it confirms the plan or changes it. Bring all documents and images." },
      ],
      authorityTitle: "Your surgeon",
      authority:
        "Dr. Harman Saber Nanekeli — MBChB, FICMS-GS (Iraqi Board in General Surgery, 2016), FICS (2021), FMAS, DMAS, FGIE, FLBS. Senior Specialist at CMC Private Hospital, Erbil, with oncosurgical experience and peer-reviewed published research (DOI 10.67440/ahj.vi.3786 · 10.67440/ahj.vi.2664).",
      ctaTitle: "Book a surgical oncology consultation",
      ctaBody:
        "Saturday to Wednesday, 16:00–19:30 (Iraq time), CMC Private Hospital, Koya Street, Erbil. Bring every report, biopsy result and scan you have.",
      whatsappPrefill: "Hello Dr. Harman, I would like to request a surgical oncology / second-opinion consultation.",
      disclaimer:
        "This page is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "الجراحة الأورامية في أربيل — جراحة السرطان والرأي الثاني | د. هرمان",
      metaDescription:
        "جراحة السرطان في أربيل: سرطان الثدي والقولون والدرقية والجلد — متعددة التخصصات قائمة على الأدلة، مع استشارات الرأي الثاني في مستشفى CMC. البورد العراقي، FICS. احجز.",
      eyebrow: "التخصص",
      h1: "الجراحة الأورامية (جراحة السرطان) في أربيل",
      lead: "جراحة السرطان تُخطط داخل رعاية متعددة التخصصات — تشخيص واضح، وتدرج صادق، وعملية فقط حيث تغيّر النتيجة.",
      credentialNote: "البورد العراقي · FICS · أبحاث منشورة · نهج متعدد التخصصات · مستشفى CMC الخاص، أربيل",
      overviewTitle: "جراحة السرطان، بالترتيب",
      overview: [
        "الجراحة الأورامية هي الجزء العامل من علاج السرطان — إزالة الأورام، أخذ الخزعات (خزعة)، واستعادة الوظيفة. لكن الجراحة لا تأتي أولاً في الحديث: التشخيص أولاً (عادة خزعة)، ثم التدرج، ثم خطة متعددة التخصصات حيث الجراحة أحد عدة أدوات إلى جانب الأورام والتخصصات الأخرى.",
        "يجري الدكتور هرمان عمليات سرطان الثدي والقولون والدرقية والجلد والأنسجة الرخوة بممارسة قائمة على الأدلة ومركزة على التفاصيل مع أبحاث منشورة خلفها. إذا كنت قد تلقيت تشخيص سرطان أو تقريراً مشبوهاً في مكان آخر، فاستشارة الرأي الثاني تجلّي الصورة — أحضر كل مستند وصورة لديك.",
      ],
      conditionsTitle: "السرطانات المقيَّمة والمعالجة جراحياً",
      conditionsLead:
        "لا يُنشأ تشخيص من صفحة تقرير — دليل كل حالة يحوي مسار التقييم. التشخيص المثبت بالخزعة يسبق كل عملية.",
      conditions: [
        { name: "سرطان الثدي", blurb: "تقييم ثلاثي، جراحة حفظ الثدي، الاستئصال والإجراءات الإبطية.", guide: "breast" },
        { name: "سرطان القولون والمستقيم", blurb: "جراحة سرطان الأمعاء مع دعم التدرج وتخطيط القولون (الچەندە) عند الحاجة.", guide: "colorectal" },
        { name: "سرطان الغدة الدرقية", blurb: "استئصال الغدة مع حماية العصب والكالسيوم — يُخطط على أدلة الخزعة/بيثيسدا.", guide: "thyroid" },
        { name: "سرطانات الجلد والأنسجة الرخوة", blurb: "استئصال بهوامش واضحة وتحليل نسيجي، للميلانوما وأورام الجلد الأخرى.", guide: "skin" },
        { name: "أورام المرارة والقنوات الصفراوية", blurb: "سرطانات HPB تُقيَّم بالتصوير والتخطيط متعدد التخصصات.", guide: "hpb" },
        { name: "أمراض العقد الليمفاوية", blurb: "خزعة وإزالة موجهة ضمن خطة السرطان." },
      ],
      proceduresTitle: "الإجراءات الجراحية",
      procedures: [
        { name: "خزعة تشخيصية", blurb: "خزعة دقيقة أو نسيجية أو استئصالية — الخطوة التي تحوّل القلق إلى خطة." },
        { name: "استئصال السرطان الشافي", blurb: "إزالة الورم بهوامش مناسبة وتقييم العقد الليمفاوية." },
        { name: "جراحة حفظ الثدي والاستئصال", blurb: "الطيف الكامل، مع مناقشة خيارات إعادة البناء بصدق." },
        { name: "استئصال الأمعاء وتخطيط القولون", blurb: "إزالة السرطان مع الاستعداد المسبق للقولون المؤقت أو الدائم." },
        { name: "مراجعة الرأي الثاني", blurb: "مراجعة مستقلة لتشخيصك وتدرجك والخطة المقترحة — قبل أن تلتزم." },
        { name: "الإجراءات المسكّنة والداعمة", blurb: "عندما لا يكون الشفاء الهدف، يمكن للجراحة أن تخفف الأعراض بشكل مفيد." },
      ],
      whenTitle: "متى تحجز استشارة جراحة أورام",
      when: [
        "خزعة أو تقرير يظهر سرطاناً أو ما قبل السرطان.",
        "كتلة أو شامة أو نتيجة تصوير مشبوهة بانتظار المراجعة.",
        "عملية سرطان مقترحة تريد شرحها بشكل مستقل.",
        "متابعة ما بعد السرطان مع نتيجة جديدة أو متغيرة.",
      ],
      emergencyNote:
        "هذه رعاية مخططة. الطوارئ الحادة — نزيف شديد، انسداد أمعاء، ضيق تنفس — تعني أقرب قسم طوارئ الآن.",
      journeyTitle: "رحلة العلاج",
      journey: [
        "التشخيص والتدرج: مراجعة النسيج، استكمال التصوير، تعريف المرض بدقة — لا عملية قبل هذا.",
        "التخطيط متعدد التخصصات: الجراحة والأورام والتخصصات ذات الصلة تتفق على التسلسل — الجراحة أولاً، أو بعد العلاج، أو أبداً.",
        "الجراحة والتعافي: العملية المتفق عليها معك، بتوقعات واضحة، وخطة متابعة من اليوم الأول.",
      ],
      recoveryTitle: "التعافي والمتابعة",
      recovery: [
        "يختلف التعافي حسب العملية — من استئصال صغير في اليوم نفسه إلى الاستئصالات الكبرى. يُناقش شكل تعافيك المحدد قبل الموافقة، بلغة بسيطة.",
        "متابعة السرطان منظمة: فحوصات الجرح، شرح نتائج النسيج، وخطة مراقبة. كتل جديدة أو فقدان وزن أو أعراض مستمرة بين الزيارات تعني الاتصال بالعيادة عاجلاً.",
      ],
      faqTitle: "أسئلة شائعة — الجراحة الأورامية",
      faqs: [
        { q: "هل تشخيص السرطان يعني جراحة فورية؟", a: "ليس دائماً. التسلسل يعتمد على نوع السرطان ومرحلته — بعض العمليات أولاً، وبعضها بعد العلاج الدوائي، وبعض السرطانات لا تُجرى لها عملية أبداً. الخطة متعددة التخصصات هي ما تقرر." },
        { q: "هل يمكنك شرح تقريري؟", a: "نعم — تفسير تقارير النسيج والتصوير بلغة بسيطة جزء أساسي من استشارة الرأي الثاني. أحضر الأصول؛ التشخيص نفسه يُعاد التحقق منه ولا يُفترق أبداً من سطر في تقرير." },
        { q: "ماذا أسأل قبل جراحة السرطان؟", a: "ما هدف هذه العملية (الشفاء أم التسكين)؟ ما البدائل؟ ماذا يشمل التعافي والمتابعة؟ ماذا يحدث إذا انتظرت؟ فريق جيد يجيب عن كل هذه قبل الموافقة." },
        { q: "هل سأحتاج كيماوي أيضاً؟", a: "كثير من السرطانات تحتاج علاجاً مركباً. ما إذا كان الكيماوي أو الإشعاعي أو العلاج الموجه ينضم لخطتك يقرره الفريق متعدد التخصصات — الجراحة جزء من الكل." },
        { q: "هل الرأي الثاني يستحق؟", a: "لقرارات السرطان، المراجعة المستقلة طبيعية ومشجَعة وغالباً مطمئنة — سواء أكدت الخطة أو غيّرتها. أحضر كل المستندات والصور." },
      ],
      authorityTitle: "الجراح الخاص بك",
      authority:
        "الدكتور هرمان صابر نانكيلي — بكالوريوس طب وجراحة، البورد العراقي في الجراحة العامة (2016)، FICS (2021)، FMAS، DMAS، FGIE، FLBS. أخصائي أول في مستشفى CMC الخاص، أربيل، بخبرة جراحية أورامية وأبحاث محكّمة منشورة (DOI 10.67440/ahj.vi.3786 · 10.67440/ahj.vi.2664).",
      ctaTitle: "احجز استشارة جراحة أورام",
      ctaBody:
        "السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، مستشفى CMC الخاص، شارع كويه، أربيل. أحضر كل تقرير ونتيجة خزعة وصورة لديك.",
      whatsappPrefill: "مرحباً دكتور هرمان، أود طلب استشارة جراحة أورام / رأي ثانٍ.",
      disclaimer:
        "هذه الصفحة للتثقيف ولا تغني عن الاستشارة ولا تُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الطوارئ توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری بۆ لابردنی گرێ و شێرپەنجە لە هەولێر — نەشتەرگەری ئۆنکۆلۆژی و لێکۆڵینەوەی دووەم | د. هەرمان",
      metaDescription:
        "نەشتەرگەری ئۆنکۆلۆژی لە هەولێر: شێرپەنجەی مەمک، کۆم، رژێنی دەرەقی و پێست — فرە پسپۆری و بنەمای بەڵگە، لەگەڵ چاوپێکەوتنی لێکۆڵینەوەی دووەم لە نەخۆشخانەی CMC. تەواوی نەشتەرگەری گشتی، FICS. حەب بکە.",
      eyebrow: "پسپۆری",
      h1: "نەشتەرگەری بۆ لابردنی گرێ و شێرپەنجە لە هەولێر",
      lead: "نەشتەرگەری ئۆنکۆلۆژی لە ناو چارەسەریی فرە پسپۆریدا دەپلەندرێت — دیاریکردنی روون، پۆلەبندیی راستەقینە، و نەشتەرگەری تەنها کە ئەنجام بگۆڕێت.",
      credentialNote: "تەواوی نەشتەرگەری گشتی · FICS · لێکۆڵینەوەی بڵاوکراوە · رێگای فرە پسپۆری · نەخۆشخانەی تایبەتی CMC، هەولێر",
      overviewTitle: "نەشتەرگەری ئۆنکۆلۆژی، بە ریز",
      overview: [
        "نەشتەرگەری ئۆنکۆلۆژی ئەو بەشەی چارەسەری شێرپەنجەیە کە نەشتەرگەری دەکات — لابردنی ورم، وەرگرتنی بایۆپسی، و گەڕاندنەوەی ئەندامی. بەڵام نەشتەرگەری یەکەم نییە لە قسەکەدا: یەکەم دیاریکردن (بە زۆری بایۆپسی)، پاشان پۆلەبندی، پاشان پلانێکی فرە پسپۆری کە نەشتەرگەری یەکێکە لە چەند ئامرازێکی تر لە تێکەڵەی پسپۆری شێرپەنجە.",
        "د. هەرمان نەشتەرگەری شێرپەنجەی مەمک، کۆم، رژێنی دەرەقی، پێست و بافتی نەرم دەکات بە رەفتارێکی بنەمای بەڵگە و وردەکاری لەگەڵ لێکۆڵینەوەی پێداچوونەوەکراوی بڵاوکراوە. ئەگەر دیاریکردنی شێرپەنجەت وەرگرتووە یان راپۆرتێکی گومان لای تر، چاوپێکەوتنی لێکۆڵینەوەی دووەم روونی دەکاتەوە — هەموو بەڵگەنامە و وێنەت بهێنە.",
      ],
      conditionsTitle: "شێرپەنجەکانی هەڵسەنگاندن و نەشتەرگەری",
      conditionsLead:
        "هەرگیز دیاریکەر لە پەڕەیەکی راپۆرت نابێت — رێنمایی هەر کێشەیەک رێگای هەڵسەنگاندنی هەیە. دیاریکردنی سەلمراوە بە بایۆپسی پێش هەر نەشتەرگەرییەک.",
      conditions: [
        { name: "شێرپەنجەی مەمک", blurb: "هەڵسەنگاندنی سێیەم، نەشتەرگەری پاراستنی مەمک، دەرخستن و نەشتەرگەرییەکانی بەرەکەچک.", guide: "breast" },
        { name: "شێرپەنجەی کۆم و رێکە", blurb: "نەشتەرگەری شێرپەنجەی ئەستەر لەگەڵ پشتگیری پۆلەبندی و پلانی چەندە لە کاتی پێویستدا.", guide: "colorectal" },
        { name: "شێرپەنجەی رژێنی دەرەقی", blurb: "دەرخستنی رژێنی دەرەقی لەگەڵ پاراستنی رگە و کالسیۆم — لەسەر بنەمای بەڵگەی FNA/بیثیسدا دەپلەندرێت.", guide: "thyroid" },
        { name: "شێرپەنجەی پێست و بافتی نەرم", blurb: "لابردن بە لێواری روون و تاقیکردنەوەی نەشتەرگەری، بۆ مێلانۆما و ورمەکانی تری پێست.", guide: "skin" },
        { name: "ورمی تورەگە و بۆری زەرداو", blurb: "شێرپەنجەی HPB بە وێنە و پلانی فرە پسپۆری هەڵسەنگاندن دەکرێت.", guide: "hpb" },
        { name: "نەخۆشیی گەڵاهای خوێن", blurb: "بایۆپسی و لابردنی رێکخراو لە ناو پلانی شێرپەنجەدا." },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "بایۆپسی دیاریکەر", blurb: "بایۆپسی ورد یان نەشتەرگەری یان لابردنی — ئەو هەنگاوەی نیگەرانی دەگۆڕێت بۆ پلان." },
        { name: "لابردنی شێرپەنجەی شیفابەخش", blurb: "لابردنی ورمەکە لەگەڵ لێواری گونجاو و هەڵسەنگاندنی گەڵاهای خوێن." },
        { name: "نەشتەرگەری پاراستنی مەمک و دەرخستن", blurb: "تەواوی زنجیرە، لەگەڵ گفتوگۆی راستەقینە دەربارەی هەلبژاردنی ریشکردنەوە." },
        { name: "لابردنی ئەستەر و پلانی چەندە", blurb: "لابردنی شێرپەنجە لەگەڵ ئامادەکاری پێشووی چەندەی کاتی یان بەردەوام." },
        { name: "پێداچوونەوەی لێکۆڵینەوەی دووەم", blurb: "پێداچوونەوەی سەربەخۆی دیاریکردن، پۆلەبندی و پلانی پێشنیارکراو — پێش ئەوەی بڵێت بەڵێ." },
        { name: "نەشتەرگەرییەکانی ئارامکەر و پشتگیر", blurb: "کاتێک شیفابەخش نیشانە نییە، نەشتەرگەری هێشتا دەتوانێت نیشانەکان بە شێوەیەکی سوودمەند کەم بکاتەوە." },
      ],
      whenTitle: "کەی چاوپێکەوتنی نەشتەرگەری ئۆنکۆلۆژی حەب بکەیت",
      when: [
        "بایۆپسی یان راپۆرتێک کە شێرپەنجە یان پێش-شێرپەنجە نیشان دەدات.",
        "کڵک یان خاڵێکی گومان یان ئەنجامی وێنە چاوەڕێی پێداچوونەوەیە.",
        "نەشتەرگەرییەکی شێرپەنجە پێشنیارکراو کە دەتەوێت بە سەربەخۆیی روون بکرێتەوە.",
        "بەدواداچوونی دوای شێرپەنجە لەگەڵ دۆزینەوەیەکی نوێ یان گۆڕاو.",
      ],
      emergencyNote:
        "ئەمە چارەسەریی پلانکراوە. داروخانەیەکانی توند — خوێنھەنانی زۆر، گیرانی ئەستەر، ئاستەنگی هەناسەدان — واتای نزیکترین بەشی داروخانە ئێستایە.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "دیاریکردن و پۆلەبندی: پێداچوونەوەی نەشتەرگەری، تەواوکردنی وێنە، دیاریکردنی نەخۆشییەکە بە وردی — هیچ نەشتەرگەرییەک پێش ئەمە نییە.",
        "پلانی فرە پسپۆری: نەشتەرگەری، پسپۆری شێرپەنجە و پسپۆرییە پەیوەندیدارەکان ریز هەڵدەبژێن — نەشتەرگەری یەکەم، یان دوای چارەسەری، یان هەرگیز.",
        "نەشتەرگەری و چاکبوونەوە: نەشتەرگەرییەکە لەگەڵت رازی دەکرێت، لەگەڵ چاوەڕوانیی روون، و پلانی بەدواداچوون لە رۆژی یەکەمەوە.",
      ],
      recoveryTitle: "چاکبوونەوە و بەدواداچوون",
      recovery: [
        "چاکبوونەوە جیاوازە بەپێی نەشتەرگەرییەکە — لە لابردنی وردی هەمان رۆژ تا نەشتەرگەرییە گەورەکان. چاکبوونەوەی تایبەتت پێش رازیبوون روون دەکرێتەوە.",
        "بەدواداچوونی شێرپەنجە رێکخراوە: پشکنینی برین، روونکردنەوەی ئەنجامی نەشتەرگەری، و پلانی چاودێری. کڵکی نوێ، لەدەستدانی کێش یان نیشانەی بەردەوام لە نێوان سەردانەکاندا واتای پەیوەندیکردنی خێرا بە کلینیکە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری ئۆنکۆلۆژی",
      faqs: [
        { q: "ئایا دیاریکردنی شێرپەنجە واتای نەشتەرگەریی خێرا دەکات؟", a: "نەک هەمیشە. ریز پشت بە جۆر و پلەی شێرپەنجەکەوەیە — هەندێک نەشتەرگەری یەکەم، هەندێک دوای چارەسەری دەرمانی، و هەندێک شێرپەنجە هەرگیز نەشتەرگەری ناکرێت. پلانی فرە پسپۆری دەکات بڕیار." },
        { q: "ئایا دەتوانیت راپۆرتەکەم روون بکەیتەوە؟", a: "بەڵێ — وەرگێڕانی راپۆرتی نەشتەرگەری و وێنە بە زمانی سادە بەشێکی سەرەکیی چاوپێکەوتنی لێکۆڵینەوەی دووەمە. رەسەنەکان بهێنە؛ دیاریکردنەکە خۆی دووبارە دەپێداچوونەوە دەکرێت." },
        { q: "چی بپرسم پێش نەشتەرگەری ئۆنکۆلۆژی؟", a: "ئامانجی ئەم نەشتەرگەرییە چییە (شیفابەخش یان ئارامکەر)؟ هەلبژاردنەکان چین؟ چاکبوونەوە و بەدواداچوون چی دەگرێنەوە؟ چی دەبێت ئەگەر چاوەڕێ بکەم؟ تیمێکی باش پێش رازیبوون وەڵامی هەمووی دەدات." },
        { q: "ئایا کیمۆش لێم دەکرێت؟", a: "زۆر شێرپەنجە چارەسەریی تێکەڵ دەوێت. ئایا کیمۆ یان تیشک یان چارەسەری ئامانجکراو لە پلانەکەت دەکەوێتە ژوورەوە تیمی فرە پسپۆری دەیکات بڕیار — نەشتەرگەری بەشێکە لە تەواو." },
        { q: "ئایا لێکۆڵینەوەی دووەم دەکاتە سەر؟", a: "بۆ بڕیارەکانی شێرپەنجە، پێداچوونەوەی سەربەخۆ ئاسایی و دڵنۆکراو و زۆرجار ئارامکەرە — چە پلانەکە پشتگیری بکات یان بیگۆڕێت. هەموو بەڵگەنامە و وێنەکان بهێنە." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS (2021)، FMAS، DMAS، FGIE، FLBS. پسپۆری سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر، لەگەڵ ئەزموونی نەشتەرگەری ئۆنکۆلۆژی و لێکۆڵینەوەی پێداچوونەوەکراوی بڵاوکراوە (DOI 10.67440/ahj.vi.3786 · 10.67440/ahj.vi.2664).",
      ctaTitle: "چاوپێکەوتنی نەشتەرگەری ئۆنکۆلۆژی حەب بکە",
      ctaBody:
        "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر. هەموو راپۆرت، ئەنجامی بایۆپسی و وێنەی هەموو بهێنە.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی نەشتەرگەری ئۆنکۆلۆژی / لێکۆڵینەوەی دووەم داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە رێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────── TRANSPLANT SURGERY (FELLOW FRAMING) ───────────────────────
  "transplant-surgery": {
    schemaName: "Transplant Surgery",
    guides: [],
    bookService: null,
    en: {
      metaTitle: "Kidney Transplant & Living Donation — Fellowship-Trained Care | Dr. Harman Nanekeli",
      metaDescription:
        "Living-donor kidney transplant information in Erbil: donor safety, workup and recovery — education and consultation with Dr. Harman, Fellow in Intra-Abdominal Solid Organ Transplant. Published research.",
      eyebrow: "Specialty",
      h1: "Kidney Transplant & Living Donation",
      lead: "Information and consultation on living-donor kidney transplantation — within a supervised fellowship programme and its multidisciplinary transplant team.",
      credentialNote: "Fellow in Intra-Abdominal Solid Organ Transplant (Kurdistan Higher Council of Medical Specialties, 2025–present) · published donor-anatomy research (DOI 10.67440/ahj.vi.2664)",
      overviewTitle: "About this specialty page",
      overview: [
        "Dr. Harman is completing a Fellowship in Intra-Abdominal Solid Organ Transplant (Kurdistan Higher Council of Medical Specialties, 2025–present). Transplant operations are performed within the fellowship programme and its transplant team under supervision — this page is educational and supports consultation and referral, not independent surgical booking.",
        "His peer-reviewed research on the anatomical variations of living-donor renal transplant (DOI 10.67440/ahj.vi.2664) reflects a practice grounded in donor safety first. Living donation is one of the great decisions in medicine — it deserves complete information, zero pressure, and a team that protects the donor above all.",
      ],
      conditionsTitle: "Topics covered in consultation",
      conditionsLead:
        "These are discussion and education topics. Any transplant decision belongs to the transplant team's full evaluation — never to a web page.",
      conditions: [
        { name: "Living kidney donation", blurb: "Who can donate, how donor safety is protected, and what the evaluation involves.", },
        { name: "Kidney transplant workup", blurb: "The tests and steps a recipient goes through before being listed.", },
        { name: "Donor nephrectomy", blurb: "How the donor operation is performed (usually keyhole) and what recovery looks like.", },
        { name: "Transplant complications & follow-up", blurb: "Immunosuppression, rejection awareness and lifelong follow-up explained.", },
        { name: "Post-transplant life", blurb: "Infection prevention, medication adherence and returning to work and family life.", },
      ],
      proceduresTitle: "What the team does",
      procedures: [
        { name: "Donor evaluation (safety-first)", blurb: "A complete, independent assessment that can — and must — say no to protect the donor." },
        { name: "Living-donor nephrectomy", blurb: "Donor operation, most often laparoscopic, performed within the fellowship team." },
        { name: "Kidney transplantation", blurb: "Recipient operation within the supervised transplant programme." },
        { name: "Post-transplant surgical follow-up", blurb: "Wound, vascular and urological follow-up alongside the nephrology team." },
      ],
      whenTitle: "When to request a consultation",
      when: [
        "You are considering donating a kidney to a family member.",
        "You have kidney failure and want to understand transplant vs dialysis.",
        "You have questions about a living-donor workup already started.",
        "You want the published donor-anatomy research explained in plain language.",
      ],
      emergencyNote:
        "Transplant patients with fever, reduced urine output, severe pain at the graft site or rapid weight change need urgent transplant-team review — contact the transplant unit or the nearest emergency department now.",
      journeyTitle: "How consultation works",
      journey: [
        "Educational consultation: your questions answered honestly — including what this clinic does and does not do.",
        "Referral & coordination: evaluation is arranged within the supervised fellowship programme and its team.",
        "Follow-up support: pre- and post-transplant surgical follow-up coordinated with nephrology and the wider team.",
      ],
      recoveryTitle: "Donor & recipient recovery",
      recovery: [
        "Most living-donor operations are laparoscopic, with a short hospital stay and return to normal activity within a few weeks — donor long-term health is monitored for life.",
        "Recipients need lifelong immunosuppression and follow-up. Any fever, graft pain or sudden weight change means urgent review by the transplant team.",
      ],
      faqTitle: "Transplant & living donation — common questions",
      faqs: [
        { q: "Is living kidney donation safe?", a: "For healthy, thoroughly evaluated donors, living donation has a strong international safety record — and the evaluation exists to protect the donor first. Donating is always voluntary, and the team can decline any donor to protect them." },
        { q: "Does Dr. Harman perform transplants independently?", a: "No — Dr. Harman is a Fellow (2025–present) in Intra-Abdominal Solid Organ Transplant. Transplant operations are performed within the fellowship programme and its transplant team under supervision. This page is educational." },
        { q: "What is the workup for a recipient?", a: "Blood and tissue matching, heart and vessel assessment, infection screening and psychosocial evaluation — the transplant team runs the full protocol before listing." },
        { q: "How long does donor recovery take?", a: "Most donors walk within a day, leave hospital within a few days, and return to normal activity in two to four weeks after keyhole surgery." },
        { q: "What does the published research cover?", a: "Dr. Harman's paper (DOI 10.67440/ahj.vi.2664) studies anatomical variations in living-donor renal transplant — the kind of detail that keeps donor operations safe." },
      ],
      authorityTitle: "About Dr. Harman",
      authority:
        "Dr. Harman Saber Nanekeli — MBChB, FICMS-GS (Iraqi Board, 2016), FICS (2021), FMAS, DMAS, FGIE, FLBS. Senior Specialist at CMC Private Hospital, Erbil, and Fellow in Intra-Abdominal Solid Organ Transplant (Kurdistan Higher Council of Medical Specialties, 2025–present).",
      pubNote:
        "Peer-reviewed publication: anatomical variations of living-donor renal transplant (DOI 10.67440/ahj.vi.2664), alongside research on post-thyroidectomy hypocalcemia (DOI 10.67440/ahj.vi.3786).",
      ctaTitle: "Request a transplant information consultation",
      ctaBody:
        "Saturday to Wednesday, 16:00–19:30 (Iraq time), CMC Private Hospital, Koya Street, Erbil. Bring all prior kidney-function tests and imaging.",
      whatsappPrefill: "Hello Dr. Harman, I would like to request an information consultation about living kidney donation.",
      disclaimer:
        "This page is educational and does not replace the transplant team's evaluation or establish eligibility. Transplant decisions are made only by the supervised transplant programme. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "زراعة الكلى والتبرع الحي — رعاية زمالة مشرفة | د. هرمان نانكيلي",
      metaDescription:
        "معلومات زراعة الكلى من متبرع حي في أربيل: سلامة المتبرع، الفحوصات والتعافي — تثقيف واستشارة مع د. هرمان، زميل زراعة الأعضاء الصلبة داخل البطن. أبحاث منشورة.",
      eyebrow: "التخصص",
      h1: "زراعة الكلى والتبرع الحي",
      lead: "معلومات واستشارة عن زراعة الكلى من متبرع حي — ضمن برنامج زمالة مشرف وفريق زراعته متعدد التخصصات.",
      credentialNote: "زميل زراعة الأعضاء الصلبة داخل البطن (الמועצה الأعلى للتخصصات الطبية في كردستان، 2025–الآن) · بحث منشور عن تشريح المتبرع (DOI 10.67440/ahj.vi.2664)",
      overviewTitle: "عن هذه الصفحة",
      overview: [
        "الدكتور هرمان يكمل زمالة في زراعة الأعضاء الصلبة داخل البطن (الמועצה الأعلى للتخصصات الطبية في كردستان، 2025–الآن). عمليات الزراعة تُجرى ضمن برنامج الزمالة وفريق الزراعة تحت الإشراف — هذه الصفحة تثقيفية وتدعم الاستشارة والإحالة، لا الحجز الجراحي المستقل.",
        "يعكس بحثه المحكّم عن التغيرات التشريحية لزراعة الكلى من متبرع حي (DOI 10.67440/ahj.vi.2664) ممارسة تضع سلامة المتبرع أولاً. التبرع الحي أحد عظيمات الطب — يستحق معلومات كاملة، بدون ضغط، وفريقاً يحمي المتبرع فوق كل شيء.",
      ],
      conditionsTitle: "موضوعات الاستشارة",
      conditionsLead:
        "هذه موضوعات نقاش وتثقيف. أي قرار زراعة يخص تقييم فريق الزراعة الكامل — ولا يخص صفحة أبداً.",
      conditions: [
        { name: "التبرع الحي بالكلية", blurb: "من يمكنه التبرع، كيف تُحمى سلامة المتبرع، وماذا يشمل التقييم." },
        { name: "فحصات زراعة الكلى", blurb: "الفحوصات والخطوات التي يمر بها المستقبل قبل إدراجه." },
        { name: "استئصال كلية المتبرع", blurb: "كيف تُجرى عملية المتبرع (عادة بالتنظيرية) وشكل التعافي." },
        { name: "مضاعفات الزراعة والمتابعة", blurb: "كبت المناعة، الوعي برفض الطعم والمتابعة مدى الحياة مشروحة." },
        { name: "الحياة بعد الزراعة", blurb: "الوقاية من العدوى، الالتزام الدوائي والعودة للعمل والحياة العائلية." },
      ],
      proceduresTitle: "ما يفعله الفريق",
      procedures: [
        { name: "تقييم المتبرع (السلامة أولاً)", blurb: "تقييم كامل ومستقل يمكنه — ويجب أن — أن يرفض لحماية المتبرع." },
        { name: "استئصال كلية المتبرع الحي", blurb: "عملية المتبرع، غالباً بالتنظيرية، ضمن فريق الزمالة." },
        { name: "زراعة الكلى", blurb: "عملية المستقبل ضمن برنامج الزراعة المشرف." },
        { name: "متابعة جراحية بعد الزراعة", blurb: "متابعة الجرح والأوعية والمسالك البولية إلى جانب فريق الكلى." },
      ],
      whenTitle: "متى تطلب استشارة",
      when: [
        "تفكر بالتبرع بكلية لأحد أفراد العائلة.",
        "لديك فشل كلوي وتفهم الزراعة مقابل الغسيل.",
        "لديك أسئلة عن فحوصات متبرع حي بدأت أصلاً.",
        "تريد شرح البحث المنشور عن تشريح المتبرع بلغة بسيطة.",
      ],
      emergencyNote:
        "مرضى الزراعة مع حمى، قلة بول، ألم شديد مكان الطعم أو تغير سريع في الوزن يحتاجون مراجعة عاجلة لفريق الزراعة — اتصلوا بوحدة الزراعة أو أقرب قسم طوارئ الآن.",
      journeyTitle: "كيف تعمل الاستشارة",
      journey: [
        "استشارة تثقيفية: أسئلتك تُجاب بصدق — بما في ذلك ما تفعله هذه العيادة وما لا تفعله.",
        "الإحالة والتنسيق: يُرتّب التقييم ضمن برنامج الزمالة المشرف وفريقه.",
        "دعم المتابعة: متابعة جراحية قبل وبعد الزراعة منسقة مع فريق الكلى والفريق الأوسع.",
      ],
      recoveryTitle: "تعافي المتبرع والمستقبل",
      recovery: [
        "معظم عمليات المتبرع الحي بالتنظيرية، ببقاء قصير في المستشفى وعودة للنشاط الطبيعي خلال أسابيع — صحة المتبرع طويلة الأمد تُراقب مدى الحياة.",
        "المستقبلون يحتاجون كبت مناعة ومتابعة مدى الحياة. أي حمى أو ألم الطعم أو تغير مفاجئ في الوزن يعني مراجعة عاجلة لفريق الزراعة.",
      ],
      faqTitle: "أسئلة شائعة — الزراعة والتبرع الحي",
      faqs: [
        { q: "هل التبرع الحي بالكلية آمن؟", a: "للمتبرعين الأصحاء المقيَّمين بدقة، للتبرع الحي سجل سلامة دولي قوي — والتقييم موجود لحماية المتبرع أولاً. التبرع دائماً طوعي، ويمكن للفريق رفض أي متبرع لحمايته." },
        { q: "هل يجري د. هرمان الزراعة بشكل مستقل؟", a: "لا — د. هرمان زميل (2025–الآن) في زراعة الأعضاء الصلبة داخل البطن. عمليات الزراعة تُجرى ضمن برنامج الزمالة وفريق الزراعة تحت الإشراف. هذه الصفحة تثقيفية." },
        { q: "ما فحوصات المستقبل؟", a: "مطابقة الدم والأنسجة، تقييم القلب والأوعية، فحص العدوى والتقييم النفسي الاجتماعي — فريق الزراعة يدير البروتوكول الكامل قبل الإدراج." },
        { q: "كم يستغرق تعافي المتبرع؟", a: "معظم المتبرعين يمشون خلال يوم، ويغادرون المستشفى خلال أيام، ويعودون للنشاط الطبيعي في أسبوعين إلى أربعة بعد الجراحة بالتنظيرية." },
        { q: "ماذا يغطي البحث المنشور؟", a: "ورقة الدكتور هرمان (DOI 10.67440/ahj.vi.2664) تدرس التغيرات التشريحية في زراعة الكلى من متبرع حي — ذلك النوع من التفاصيل الذي يبقي عمليات المتبرع آمنة." },
      ],
      authorityTitle: "عن الدكتور هرمان",
      authority:
        "الدكتور هرمان صابر نانكيلي — بكالوريوس طب وجراحة، البورد العراقي (2016)، FICS (2021)، FMAS، DMAS، FGIE، FLBS. أخصائي أول في مستشفى CMC الخاص، أربيل، وزميل زراعة الأعضاء الصلبة داخل البطن (الמועצה الأعلى للتخصصات الطبية في كردستان، 2025–الآن).",
      pubNote:
        "بحث محكّم: التغيرات التشريحية لزراعة الكلى من متبرع حي (DOI 10.67440/ahj.vi.2664)، إلى جانب بحث عن نقص الكالسيوم بعد جراحة الدرقية (DOI 10.67440/ahj.vi.3786).",
      ctaTitle: "اطلب استشارة معلوماتية عن الزراعة",
      ctaBody:
        "السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، مستشفى CMC الخاص، شارع كويه، أربيل. أحضر كل تحاليل وظائف الكلى والتصوير السابق.",
      whatsappPrefill: "مرحباً دكتور هرمان، أود طلب استشارة معلوماتية عن التبرع الحي بالكلية.",
      disclaimer:
        "هذه الصفحة للتثقيف ولا تغني عن تقييم فريق الزراعة ولا تُنشئ أهلية. قرارات الزراعة تتخذها فقط برامج الزراعة المشرفة. في الطوارئ توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "پیوندی گورچیکە و بەخشینی زیندوو — چارەسەری هاوەری چاودێر | د. هەرمان نانەکەلی",
      metaDescription:
        "زانیاری پیوندی گورچیکەی زیندوو لە هەولێر: پاراستنی بەخشنده، تاقیکردنەوە و چاکبوونەوە — رێنمایی و چاوپێکەوتن لەگەڵ د. هەرمان، هاوەری پیوندی ئەندامی رەق لە ناو سک. لێکۆڵینەوەی بڵاوکراوە.",
      eyebrow: "پسپۆری",
      h1: "پیوندی گورچیکە و بەخشینی زیندوو",
      lead: "زانیاری و چاوپێکەوتن دەربارەی پیوندی گورچیکەی زیندوو — لە ناو پرۆگرامی هاوەری چاودێر و تیمی پیوندی فرە پسپۆری.",
      credentialNote: "هاوەری پیوندی ئەندامی رەق لە ناو سک (ئاڵای بەرزی پسپۆری پزیشکی کوردستان، 2025–ئێستا) · لێکۆڵینەوەی بڵاوکراوەی تەشتی بەخشنده (DOI 10.67440/ahj.vi.2664)",
      overviewTitle: "دەربارەی ئەم پەڕەیە",
      overview: [
        "د. هەرمان هاوەری پیوندی ئەندامی رەق لە ناو سک تەواو دەکات (ئاڵای بەرزی پسپۆری پزیشکی کوردستان، 2025–ئێستا). نەشتەرگەرییەکانی پیوند لە ناو پرۆگرامی هاوەری و تیمی پیوندی لە ژێر چاودێریدا ئەنجام دروست دەکرێن — ئەم پەڕەیە رێنمایییە و چاوپێکەوتن و رێبەرکردن پشتگیری دەکات، نەک حەبکردنی نەشتەرگەریی سەربەخۆ.",
        "لێکۆڵینەوەی پێداچوونەوەکراوی دەربارەی جیاوازییەکانی تەشتی پیوندی گورچیکەی زیندوو (DOI 10.67440/ahj.vi.2664) رەفتارێکی بنەمای پاراستنی بەخشنده یەکەمە. بەخشینی زیندوو یەکێکە لە بڕیارە گەورەکانی پزیشکی — شایستەی زانیاریی تەواوە، بەبێ فشار، و تیمێک کە بەخشنده پارە دەکات.",
      ],
      conditionsTitle: "بابەتەکانی چاوپێکەوتن",
      conditionsLead:
        "ئەمانە بابەتی گفتوگۆ و رێنمایین. هەر بڕیارێکی پیوند هاڵی هەڵسەنگاندنی تەواوی تیمی پیوندە — هەرگیز هاڵی پەڕەیەک نییە.",
      conditions: [
        { name: "بەخشینی زیندووی گورچیکە", blurb: "کە دەتوانێت ببەخشێت، چۆن پاراستنی بەخشنده دەپارێزرێت، و هەڵسەنگاندن چی دەگرێتەوە." },
        { name: "تاقیکردنەوەکانی پیوندی گورچیکە", blurb: "تاقیکردنەوە و هەنگاوەکانی وەرگر پێش لیستکردن." },
        { name: "دەرخستنی گورچیکەی بەخشنده", blurb: "چۆن نەشتەرگەرییەکەی بەخشنده ئەنجام دەکرێت (بە زۆری کلیلچی) و چاکبوونەوە چۆنە." },
        { name: "لووتکە و بەدواداچوونی پیوند", blurb: "کەمکردنەوەی پاراستن، تێگەیشتن لە رەتکردنەوە و بەدواداچوونی ژیان درێژ روونکراونەتەوە." },
        { name: "ژیانی دوای پیوند", blurb: "پاراستن لە تادان، پابەندبوون بە دەرمان و گەڕانەوە بۆ کار و ژیانی خێزان." },
      ],
      proceduresTitle: "ئەوەی تیمەکە دەیکات",
      procedures: [
        { name: "هەڵسەنگاندنی بەخشنده (پاراستن یەکەم)", blurb: "هەڵسەنگاندنێکی تەواو و سەربەخۆ کە دەتوانێت — و دەبێت — بڵێت نەخێر بۆ پاراستنی بەخشنده." },
        { name: "دەرخستنی گورچیکەی بەخشندهی زیندوو", blurb: "نەشتەرگەرییەکەی بەخشنده، زۆرجار لاپرۆسکۆپ، لە ناو تیمی هاوەرییەکەدا." },
        { name: "پیوندی گورچیکە", blurb: "نەشتەرگەرییەکەی وەرگر لە ناو پرۆگرامی پیوندی چاودێریدا." },
        { name: "بەدواداچوونی نەشتەرگەری دوای پیوند", blurb: "بەدواداچوونی برین و خوێنڕەگ و میزی لە تێکەڵەی تیمی گورچیکەدا." },
      ],
      whenTitle: "کەی چاوپێکەوتن داوا بکەیت",
      when: [
        "بیر دەکەیت لە بەخشینی گورچیکە بۆ ئەندامێکی خێزان.",
        "سەرکەوتنی گورچیکەت هەیە و دەتەوێت پیوند بەرامبەر شوێنکەوتن تێبگەیت.",
        "پرسیارت دەربارەی تاقیکردنەوەی بەخشندهی زیندوو هەیە کە دەستی پێکردووە.",
        "دەتەوێت لێکۆڵینەوەی بڵاوکراوەی تەشتی بەخشنده بە زمانی سادە روون بکرێتەوە.",
      ],
      emergencyNote:
        "نەخۆشانی پیوند لەگەڵ تا، کەمبوونی میزی، ئاگری توندی شوێنی پیوند یان گۆڕینی خێرای کێش پێویستیان بە پێداچوونەوەی خێرای تیمی پیوندە — پەیوەندی بە یەکەی پیوند بکە یان بڕۆ بۆ نزیکترین بەشی داروخانە.",
      journeyTitle: "چاوپێکەوتن چۆن کار دەکات",
      journey: [
        "چاوپێکەوتنی رێنمایی: پرسیارەکانت بە راستەقینەیی وەڵام دەدرێن — بە تایبەتی ئەوەی ئەم کلینیکە دەیکات و ناکات.",
        "رێبەرکردن و هاووتەریبی: هەڵسەنگاندن لە ناو پرۆگرامی هاوەری چاودێر و تیمەکەی رێک دەخرێت.",
        "پشتگیری بەدواداچوون: بەدواداچوونی نەشتەرگەری پێش و دوای پیوند لەگەڵ تیمی گورچیکە و تیمە گەورەکە هاووتەریب دەکرێت.",
      ],
      recoveryTitle: "چاکبوونەوەی بەخشنده و وەرگر",
      recovery: [
        "زۆربەی نەشتەرگەرییەکانی بەخشندهی زیندوو لاپرۆسکۆپن، لەگەڵ ماندنی کورت لە نەخۆشخانە و گەڕانەوە بۆ چالاکیی ئاسایی لە ماوەی چەند هەفتەیەوە — تەندروستی درێژخایەنی بەخشنده بۆ ژیان چاودێری دەکرێت.",
        "وەرگران پێویستیان بە کەمکردنەوەی پاراستن و بەدواداچوونی ژیان درێژە. هەر تا، ئاگری پیوند یان گۆڕینی لەناکاوی کێش واتای پێداچوونەوەی خێرای تیمی پیوندە.",
      ],
      faqTitle: "پرسیارە باوەکان — پیوند و بەخشینی زیندوو",
      faqs: [
        { q: "ئایا بەخشینی زیندووی گورچیکە پارێزراوە؟", a: "بۆ بەخشندهی تەندروست و بە وردی هەڵسەنگاندراو، بەخشینی زیندوو مێژووی پاراستنی نێودەوڵەتی بەهێزی هەیە — و هەڵسەنگاندن بۆ پاراستنی بەخشنده یەکەم هەیە. بەخشین هەمیشە خۆبەخشە، و تیمەکە دەتوانێت هەر بەخشندهیەک رەت بکاتەوە." },
        { q: "ئایا د. هەرمان پیوند بە سەربەخۆیی ئەنجام دەدات؟", a: "نەخێر — د. هەرمان هاوەرە (2025–ئێستا) لە پیوندی ئەندامی رەق لە ناو سک. نەشتەرگەرییەکانی پیوند لە ناو پرۆگرامی هاوەری و تیمی پیوندی لە ژێر چاودێریدا ئەنجام دروست دەکرێن. ئەم پەڕەیە رێنمایییە." },
        { q: "تاقیکردنەوەکانی وەرگر چین؟", a: "هاوتەریبی خوێن و نەشتەر، هەڵسەنگاندنی دڵ و خوێنڕەگ، پشکنینی تادان و هەڵسەنگاندنی دەروونی-کۆمەڵایەتی — تیمی پیوند پرۆتۆکۆلی تەواو دەباتە روو پێش لیستکردن." },
        { q: "چاکبوونەوەی بەخشنده چەند دەخایەنێت؟", a: "زۆربەی بەخشندهکان لە رۆژێکدا رادەکەن، لە چەند رۆژدا نەخۆشخانە دەبەنە دەرەوە، و لە دوو تا چوار هەفتەیەوە بۆ چالاکیی ئاسایی دەگەڕێنەوە." },
        { q: "لێکۆڵینەوەی بڵاوکراوە چی دەپۆشێت؟", a: "پەڕگەی د. هەرمان (DOI 10.67440/ahj.vi.2664) جیاوازییەکانی تەشتی پیوندی گورچیکەی زیندوو دەخاتە روو — ئەو جۆرە وردەکاریانەی نەشتەرگەرییەکانی بەخشنده پارێزراو دەهێڵێتەوە." },
      ],
      authorityTitle: "دەربارەی د. هەرمان",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS (2021)، FMAS، DMAS، FGIE، FLBS. پسپۆری سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر، و هاوەری پیوندی ئەندامی رەق لە ناو سک (ئاڵای بەرزی پسپۆری پزیشکی کوردستان، 2025–ئێستا).",
      pubNote:
        "لێکۆڵینەوەی پێداچوونەوەکراو: جیاوازییەکانی تەشتی پیوندی گورچیکەی زیندوو (DOI 10.67440/ahj.vi.2664)، لە تێکەڵەی لێکۆڵینەوەی کەمبوونی کالسیۆمی دوای نەشتەرگەری رژێنی دەرەقی (DOI 10.67440/ahj.vi.3786).",
      ctaTitle: "چاوپێکەوتنی زانیاری پیوند داوا بکە",
      ctaBody:
        "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر. هەموو تاقیکردنەوەکانی کارەبەری گورچیکە و وێنەکانی پێشوو بهێنە.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی زانیاری دەربارەی بەخشینی زیندووی گورچیکە داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە رێنمایییە و جێگای هەڵسەنگاندنی تیمی پیوند ناکات و شایستەیی ناساز ناکات. بڕیاری پیوند تەنها لەلایەن پرۆگرامی پیوندی چاودێرەوە دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ─────────────────────────── BREAST SURGERY ───────────────────────────
  "breast-surgery": {
    schemaName: "Breast Surgery",
    guides: ["breast"],
    bookService: "breast",
    en: {
      metaTitle: "Breast Surgery in Erbil — Breast Lump & Cancer Care | Dr. Harman Nanekeli",
      metaDescription:
        "Breast surgery in Erbil: breast lumps, breast cancer, triple assessment, breast-conserving surgery and mastectomy at CMC Hospital. Assessment-first, dignity-first. Book a consultation.",
      eyebrow: "Specialty",
      h1: "Breast Surgery in Erbil",
      lead: "Assessment-first breast care — lumps, pain, nipple changes and cancer surgery — with dignity, clear answers, and no diagnosis from a distance.",
      credentialNote: "FICMS-GS · FICS · triple-assessment pathway · early detection focus · CMC Private Hospital, Erbil",
      overviewTitle: "Breast care, without delay or drama",
      overview: [
        "Most breast lumps are not cancer — but every lump deserves assessment. The pathway is called triple assessment: clinical examination, imaging (ultrasound and/or mammography), and biopsy when indicated. Three elements agreeing gives certainty; any disagreement gets resolved before treatment.",
        "Dr. Harman treats breast conditions surgically — from benign lumps and cysts to breast-conserving surgery, mastectomy and axillary procedures for cancer — with early detection as the core value. Bring your questions; the consultation is unhurried and discreet.",
      ],
      conditionsTitle: "Conditions assessed & treated",
      conditionsLead:
        "The breast patient guide has the full detail. A new lump, skin dimpling, nipple discharge or bloody nipple fluid needs assessment — not reassurance from the internet.",
      conditions: [
        { name: "Breast lump", blurb: "Cyst, fibroadenoma or other benign lump — assessed before any decision, removed when indicated.", guide: "breast" },
        { name: "Breast cancer", blurb: "Triple-assessment diagnosis, then surgery within a multidisciplinary plan.", guide: "breast" },
        { name: "Nipple discharge", blurb: "Especially bloody or one-sided discharge — reviewed with imaging and, when needed, duct assessment." },
        { name: "Breast pain (mastalgia)", blurb: "Usually hormonal and benign — assessed when persistent or focal." },
        { name: "Gynecomastia (male breast enlargement)", blurb: "Operation and treatment tailored to the cause — assessment first, then a plan discussed honestly." },
        { name: "Skin or nipple changes", blurb: "Dimpling, retraction, eczema-like nipple change — each needs proper review." },
        { name: "Axillary (armpit) lumps", blurb: "Assessed as part of the breast examination pathway." },
      ],
      proceduresTitle: "Procedures performed",
      procedures: [
        { name: "Triple assessment clinic pathway", blurb: "Examination + imaging + biopsy in one coordinated sequence — the diagnosis before the treatment." },
        { name: "FNA & core biopsy", blurb: "Needle sampling (خزعة / بایۆپسی) with image guidance when indicated." },
        { name: "Benign lump excision", blurb: "Removal of symptomatic or worrying benign lumps with histology." },
        { name: "Breast-conserving surgery", blurb: "Removing the cancer with the breast preserved — for suitable cancers." },
        { name: "Mastectomy", blurb: "Full breast removal when oncologically indicated, with reconstruction options discussed." },
        { name: "Axillary node procedures", blurb: "Sentinel node and clearance procedures within the cancer plan." },
      ],
      whenTitle: "When to book a breast assessment",
      when: [
        "A new lump you can feel — regardless of your age.",
        "Skin dimpling, retraction or an orange-peel texture change.",
        "Nipple discharge, especially bloody, or a new nipple inversion.",
        "A breast concern in a family history of breast or ovarian cancer.",
      ],
      emergencyNote:
        "Breast care is planned care. A rapidly inflamed, red, hot breast (which can be an infection) needs urgent assessment — contact the clinic today or go to the nearest emergency department.",
      journeyTitle: "Your care journey",
      journey: [
        "Consultation & examination: your concern heard first, then a careful, chaperoned clinical examination.",
        "Imaging & biopsy if needed: ultrasound and/or mammography, and biopsy (خزعة / بایۆپسی) when the imaging says so — results explained in person.",
        "Treatment & support: surgery when indicated, with oncology coordination and honest discussion of every option including reconstruction.",
      ],
      recoveryTitle: "Recovery & follow-up",
      recovery: [
        "Benign lump surgery is usually day-case with quick recovery. Cancer surgery recovery depends on the procedure — drain care, arm physiotherapy and wound follow-up are organised for you.",
        "Follow-up includes scar checks, pathology results explained clearly, and long-term surveillance. Any new lump or change between visits means contact the clinic promptly.",
      ],
      faqTitle: "Breast surgery — common questions",
      faqs: [
        { q: "I found a lump — does it mean cancer?", a: "Most breast lumps are benign. The only way to know is assessment — examination, imaging and, if indicated, biopsy. Do not wait and do not panic; book the assessment." },
        { q: "What is triple assessment?", a: "Three parts: clinical examination, imaging, and biopsy when indicated. When all three agree, the diagnosis is certain — when they disagree, the pathway resolves it before any treatment." },
        { q: "Will I lose my breast?", a: "Most early breast cancers are treated with breast-conserving surgery. Mastectomy is recommended only when oncologically necessary — and reconstruction options are discussed before any decision." },
        { q: "How private is the examination?", a: "Completely professional and discreet, with a respected chaperone arrangement and only clinically necessary staff present." },
        { q: "When should I start breast checks?", a: "Know your normal — monthly self-awareness from your twenties, and discuss clinical examination and imaging schedules with your doctor based on age and family history." },
      ],
      authorityTitle: "Your surgeon",
      authority:
        "Dr. Harman Saber Nanekeli — MBChB, FICMS-GS (Iraqi Board, 2016), FICS (2021), FMAS, DMAS, FGIE, FLBS. Senior Specialist at CMC Private Hospital, Erbil, with published peer-reviewed research and an early-detection focused breast practice.",
      ctaTitle: "Book a breast consultation",
      ctaBody:
        "Saturday to Wednesday, 16:00–19:30 (Iraq time), CMC Private Hospital, Koya Street, Erbil. Bring previous breast imaging and reports if you have them.",
      whatsappPrefill: "Hello Dr. Harman, I would like to request a breast consultation.",
      disclaimer:
        "This page is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "جراحة الثدي في أربيل — كتل الثدي ورعاية السرطان | د. هرمان نانكيلي",
      metaDescription:
        "جراحة الثدي في أربيل: كتل الثدي، سرطان الثدي، التقييم الثلاثي، جراحة حفظ الثدي والاستئصال في مستشفى CMC. التقييم أولاً والكرامة أولاً. احجز استشارة.",
      eyebrow: "التخصص",
      h1: "جراحة الثدي في أربيل",
      lead: "رعاية الثدي بالتقييم أولاً — الكتل، الألم، تغيرات الحلمة وجراحة السرطان — بالكرامة وإجابات واضحة وبدون تشخيص عن بُعد.",
      credentialNote: "البورد العراقي · FICS · مسار التقييم الثلاثي · تركيز على الكشف المبكر · مستشفى CMC الخاص، أربيل",
      overviewTitle: "رعاية الثدي، بلا تأخير ولا ضجة",
      overview: [
        "معظم كتل الثدي ليست سرطاناً — لكن كل كتلة تستحق تقييماً. المسار يسمى التقييم الثلاثي: فحص سريري، تصوير (سونار و/أو تصوير الثدي)، وخزعة عند الاستطاعة. اتفاق العناصر الثلاثة يعطي يقيناً؛ وأي خلاف يُحل قبل العلاج.",
        "يعالج الدكتور هرمان أمراض الثدي جراحياً — من الكتل الحميدة والكيسات إلى جراحة حفظ الثدي والاستئصال والإجراءات الإبطية للسرطان — مع الكشف المبكر كقيمة أساسية. أحضر أسئلتك؛ الاستشارة غير متعجلة ومحرَّمة.",
      ],
      conditionsTitle: "الحالات المقيَّمة والمعالجة",
      conditionsLead:
        "دليل مريض الثدي يحوي التفاصيل كاملة. كتلة جديدة، انغلاف الجلد، إفرازات الحلمة أو سائل دموي يحتاج تقييماً — لا طمأنة من الإنترنت.",
      conditions: [
        { name: "كتلة الثدي", blurb: "كيسة ورم ليفي أو كتلة حميدة أخرى — تُقيَّم قبل أي قرار وتُزال عند الاستطاعة.", guide: "breast" },
        { name: "سرطان الثدي", blurb: "تشخيص بالتقييم الثلاثي، ثم الجراحة ضمن خطة متعددة التخصصات.", guide: "breast" },
        { name: "إفرازات الحلمة", blurb: "خاصة الدموي أو من جهة واحدة — تُراجع بالتصوير وعند الحاجة تقييم القنوات." },
        { name: "ألم الثدي", blurb: "عادة هرموني وحميد — يُقيَّم عند الاستمرار أو التمركز." },
        { name: "الجنجوماستيا (تكبير الثدي عند الرجال)", blurb: "عملية وعلاج مخصصان حسب السبب — التقييم أولاً، ثم خطة تُناقش بصدق." },
        { name: "تغيرات الجلد أو الحلمة", blurb: "انغلاف، ارتداد، تغير شبيه بالإكزيما في الحلمة — كل منها يحتاج مراجعة سليمة." },
        { name: "كتل الإبط", blurb: "تُقيَّم ضمن مسار فحص الثدي." },
      ],
      proceduresTitle: "الإجراءات",
      procedures: [
        { name: "مسار التقييم الثلاثي", blurb: "فحص + تصوير + خزعة في تسلسل منسق — التشخيص قبل العلاج." },
        { name: "خزعة دقيقة ونسيجية", blurb: "أخذ عينات بالإبرة (خزعة) مع إرشاد بالصور عند الاستطاعة." },
        { name: "استئصال الكتل الحميدة", blurb: "إزالة الكتل المسببة للأعراض أو المقلقة مع التحليل النسيجي." },
        { name: "جراحة حفظ الثدي", blurb: "إزالة السرطان مع الحفاظ على الثدي — للسرطانات المناسبة." },
        { name: "الاستئصال", blurb: "إزالة كاملة للثدي عند الاستطاعة الورمية، مع مناقشة خيارات إعادة البناء." },
        { name: "إجراءات العقد الإبطية", blurb: "العقدة الحارسة والتنظيف ضمن خطة السرطان." },
      ],
      whenTitle: "متى تحجز تقييم ثدي",
      when: [
        "كتلة جديدة تلمسها — بغض النظر عن عمرك.",
        "انغلاف الجلد، ارتداد أو تغير قشرة البرتقال.",
        "إفرازات الحلمة خاصة الدموي، أو انعكاس جديد للحلمة.",
        "قلق ثدي مع تاريخ عائلي لسرطان الثدي أو المبيض.",
      ],
      emergencyNote:
        "رعاية الثدي رعاية مخططة. ثدي ملتهب سريعاً وأحمر وساخن (قد يكون عدوى) يحتاج تقييماً عاجلاً — اتصل بالعيادة اليوم أو توجه لأقرب طوارئ.",
      journeyTitle: "رحلة العلاج",
      journey: [
        "الاستشارة والفحص: قلقك يُسمع أولاً، ثم فحص سريري دقيق مع مراعاة الخصوصية.",
        "التصوير والخزعة عند الحاجة: سونار و/أو تصوير الثدي، وخزعة عندما يقول التصوير ذلك — والنتائج تُشرح حضورياً.",
        "العلاج والدعم: الجراحة عند الاستطاعة، مع تنسيق الأورام ونقاش صادق لكل خيار بما فيه إعادة البناء.",
      ],
      recoveryTitle: "التعافي والمتابعة",
      recovery: [
        "جراحة الكتل الحميدة عادة في اليوم نفسه بتعافٍ سريع. تعافي جراحة السرطان يعتمد على الإجراء — عناية بالتصريف، علاج طبيعي للذراع ومتابعة الجرح تُنظم لك.",
        "المتابعة تشمل فحوصات الندوب، شرح النتائج بوضوح، ومراقبة طويلة الأمد. أي كتلة جديدة أو تغير بين الزيارات تعني الاتصال بالعيادة عاجلاً.",
      ],
      faqTitle: "أسئلة شائعة — جراحة الثدي",
      faqs: [
        { q: "وجدت كتلة — هل يعني سرطاناً؟", a: "معظم كتل الثدي حميدة. الطريقة الوحيدة للمعرفة هي التقييم — الفحص والتصوير والخزعة عند الاستطاعة. لا تنتظر ولا تفزع؛ احجز التقييم." },
        { q: "ما التقييم الثلاثي؟", a: "ثلاثة أجزاء: فحص سريري، تصوير، وخزعة عند الاستطاعة. عندما تتفق الثلاثة التشخيص مؤكد — وعندما يختلفون يحل المسار ذلك قبل أي علاج." },
        { q: "هل سأفقد ثديي؟", a: "معظم سرطانات الثدي المبكرة تُعالج بجراحة حفظ الثدي. الاستئصال يُنصح به فقط عند الضرورة الورمية — وخيارات إعادة البناء تُناقش قبل أي قرار." },
        { q: "ما مدى خصوصية الفحص؟", a: "مهني ومحرَّم تماماً، مع ترتيبات مرافق محترمة وحضور الطاقم الضروري سريرياً فقط." },
        { q: "متى أبدأ فحوصات الثدي؟", a: "اعرف الطبيعي — وعي ذاتي شهري من العشرينات، وناقش جداول الفحص والتصوير مع طبيبك حسب العمر والتاريخ العائلي." },
      ],
      authorityTitle: "الجراح الخاص بك",
      authority:
        "الدكتور هرمان صابر نانكيلي — بكالوريوس طب وجراحة، البورد العراقي (2016)، FICS (2021)، FMAS، DMAS، FGIE، FLBS. أخصائي أول في مستشفى CMC الخاص، أربيل، مع أبحاث محكّمة منشورة وممارسة ثدي تركّز على الكشف المبكر.",
      ctaTitle: "احجز استشارة ثدي",
      ctaBody:
        "السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، مستشفى CMC الخاص، شارع كويه، أربيل. أحضر تصوير الثدي السابق والتقارير إن وُجدت.",
      whatsappPrefill: "مرحباً دكتور هرمان، أود طلب استشارة ثدي.",
      disclaimer:
        "هذه الصفحة للتثقيف ولا تغني عن الاستشارة ولا تُنشئ تشخيصاً. القرار الفردي يُتخذ عند التقييم. في الطوارئ توجه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری مەمک لە هەولێر — گرێی مەمک و چارەسەری شێرپەنجە | د. هەرمان نانەکەلی",
      metaDescription:
        "نەشتەرگەری مەمک لە هەولێر: گرێی مەمک، شێرپەنجەی مەمک، هەڵسەنگاندنی سێیەم، نەشتەرگەری پاراستنی مەمک و دەرخستن لە نەخۆشخانەی CMC. هەڵسەنگاندنی یەکەم و شەرەمەندیی یەکەم. چاوپێکەوتن حەب بکە.",
      eyebrow: "پسپۆری",
      h1: "نەشتەرگەری مەمک لە هەولێر",
      lead: "چاودێری مەمک بە هەڵسەنگاندنی یەکەم — کڵک، ئاگر، گۆڕینی پێکەنک و نەشتەرگەری ئۆنکۆلۆژی — بە شەرەمەندیی و وەڵامە روونەکان و بەبێ دیاریکردنی لە دوورەوە.",
      credentialNote: "تەواوی نەشتەرگەری گشتی · FICS · رێگای هەڵسەنگاندنی سێیەم · پێشکەشکردنی دۆزینەوەی زوو · نەخۆشخانەی تایبەتی CMC، هەولێر",
      overviewTitle: "چاودێری مەمک، بەبێ دواکەوتن یان هاڕە",
      overview: [
        "زۆربەی کڵکەکانی مەمک شێرپەنجە نین — بەڵام هەر کڵکێک شایستەی هەڵسەنگاندنە. رێگاکە ناوی هەڵسەنگاندنی سێیەمە: پشکنینی کلینیکی، وێنە (سۆنار و/یان مامۆگرافی)، و بایۆپسی لە کاتی پێویستدا. هاوتەریبی سێ بەش دڵنیایی دەدات؛ هەر ناهاوتەریبێک پێش چارەسەری چارەسەری دەکرێت.",
        "د. هەرمان کێشەکانی مەمک بە نەشتەرگەری دەچارەسەرێت — لە کڵک و کیسەی سووکەوە تا نەشتەرگەری پاراستنی مەمک، دەرخستن و نەشتەرگەرییەکانی بەرەکەچک بۆ شێرپەنجە — لەگەڵ دۆزینەوەی زوو وەک بەهای سەرەکی. پرسیارەکانت بهێنە؛ چاوپێکەوتنەکە بە ئارامی و نهێنییە.",
      ],
      conditionsTitle: "کێشەکانی هەڵسەنگاندن و چارەسەری",
      conditionsLead:
        "رێنمایی نەخۆشی مەمک وردەکاریی تەواوی هەیە. کڵکێکی نوێ، خلیسکی پێست، دەرچوونی پێکەنک یان شلەی خوێنین لە پێکەنک پێویستی بە هەڵسەنگاندنە — نەک ئارامکردنەوە لە ئینتەرنێت.",
      conditions: [
        { name: "گرێی مەمک", blurb: "کیسە، فایبرۆادینۆما یان کڵکی سووکی تر — پێش هەر بڕیارێک هەڵسەنگاندن دەکرێت و لە کاتی پێویستدا دەکرێتە لابردن.", guide: "breast" },
        { name: "شێرپەنجەی مەمک", blurb: "دیاریکردنی هەڵسەنگاندنی سێیەم، پاشان نەشتەرگەری لە ناو پلانێکی فرە پسپۆریدا.", guide: "breast" },
        { name: "دەرچوونی پێکەنک", blurb: "تایبەت بە خوێنین یان لە لایەکەوە — بە وێنە و لە کاتی پێویستدا هەڵسەنگاندنی بۆرەکان پێداچوونەوە دەکرێت." },
        { name: "ئاگری مەمک", blurb: "بە زۆری هۆرمۆنی و سووکە — لەکاتی بەردەوامی یان کەندراو هەڵسەنگاندن دەکرێت." },
        { name: "بە مەمکبوونی پیاوان (نێرە مەمک)", blurb: "نەشتەرگەری و چارەسەری تایبەت بە هۆکارەکە — یەکەم هەڵسەنگاندن، پاشان پلانێکی بە راستی گفتوگۆکراو." },
        { name: "گۆڕینی پێست یان پێکەنک", blurb: "خلیسک، راکردنەوە، گۆڕینی وەک ئێکزیمای پێکەنک — هەریەک پێویستی بە پێداچوونەوەی دروستە." },
        { name: "گرێی بەرەکەچک", blurb: "وەک بەشێکی رێگای پشکنینی مەمک هەڵسەنگاندن دەکرێت." },
      ],
      proceduresTitle: "نەشتەرگەرییەکان",
      procedures: [
        { name: "رێگای هەڵسەنگاندنی سێیەم", blurb: "پشکنین + وێنە + بایۆپسی لە ریزێکی هاووتەریبدا — دیاریکردن پێش چارەسەری." },
        { name: "بایۆپسی FNA و کۆر", blurb: "وەرگرتنی نموونە بە دار (بایۆپسی) لەگەڵ رێنمایی وێنە لە کاتی پێویستدا." },
        { name: "لابردنی کڵکی سووک", blurb: "لابردنی کڵکی نیشانەدار یان نیگەرانکەر لەگەڵ تاقیکردنەوەی نەشتەرگەری." },
        { name: "نەشتەرگەری پاراستنی مەمک", blurb: "لابردنی شێرپەنجە لەگەڵ پاراستنی مەمک — بۆ شێرپەنجەی گونجاو." },
        { name: "دەرخستنی مەمک", blurb: "لابردنی تەواوی مەمک کاتێک پێویستی ورمی هەبێت، لەگەڵ گفتوگۆی هەلبژاردنی ریشکردنەوە." },
        { name: "نەشتەرگەرییەکانی گەڵاهای بەرەکەچک", blurb: "گەڵای سەرەچاو و پاککردنەوە لە ناو پلانی شێرپەنجەدا." },
      ],
      whenTitle: "کەی هەڵسەنگاندنی مەمک حەب بکەیت",
      when: [
        "کڵکێکی نوێ کە دەیکەڵێنیت — بێجیا لە تەمەنت.",
        "خلیسکی پێست، راکردنەوە یان گۆڕینی پوستی پرتەقاڵ.",
        "دەرچوونی پێکەنک، تایبەت خوێنین، یان راکردنەوەی نوێی پێکەنک.",
        "نیگەرانیی مەمک لەگەڵ مێژووی خێزانی شێرپەنجەی مەمک یان مەمکەکان.",
      ],
      emergencyNote:
        "چاودێری مەمک چارەسەریی پلانکراوە. مەمکێکی خێرا هەوکراو، سوور و گەرم (دەکرێت تادان بێت) پێویستی بە هەڵسەنگاندنی خێرا هەیە — ئەمڕۆ پەیوەندی بە کلینیک بکە یان بڕۆ بۆ نزیکترین بەشی داروخانە.",
      journeyTitle: "گەشەی چارەسەریت",
      journey: [
        "چاوپێکەوتن و پشکنین: نیگەرانییەکەت یەکەم دەبیسترێتەوە، پاشان پشکنینی کلینیکی ورد لەگەڵ شەرەمەندیی.",
        "وێنە و بایۆپسی لە کاتی پێویستدا: سۆنار و/یان مامۆگرافی، و بایۆپسی کاتێک وێنەکە دەیڵێت — ئەنجامەکان بە روونی روون دەکرێنەوە.",
        "چارەسەری و پشتگیری: نەشتەرگەری لە کاتی پێویستدا، لەگەڵ هاووتەریبی پسپۆری شێرپەنجە و گفتوگۆی راستەقینەی هەموو هەلبژاردنێک لە تێکەڵەی ریشکردنەوە.",
      ],
      recoveryTitle: "چاکبوونەوە و بەدواداچوون",
      recovery: [
        "نەشتەرگەری کڵکی سووک بە زۆری هەمان رۆژە و چاکبوونەوەی خێرای هەیە. چاکبوونەوەی نەشتەرگەری ئۆنکۆلۆژی پشت بە نەشتەرگەرییەکەوەیە — چاودێری زەبەر، تەندروستیی باڵ و بەدواداچوونی برین بۆت رێک دەخرێت.",
        "بەدواداچوون پشکنینی برین، روونکردنەوەی ئەنجامەکان، و چاودێریی درێژخایەن دەگرێتەوە. هەر کڵکێکی نوێ یان گۆڕین لە نێوان سەردانەکاندا واتای پەیوەندیکردنی خێرا بە کلینیکە.",
      ],
      faqTitle: "پرسیارە باوەکان — نەشتەرگەری مەمک",
      faqs: [
        { q: "کڵکێکم دۆزییەوە — ئایا واتای شێرپەنجە دەکات؟", a: "زۆربەی کڵکەکانی مەمک سووکن. تەنها رێگای زانیاری هەڵسەنگاندنە — پشکنین، وێنە و بایۆپسی لە کاتی پێویستدا. چاوەڕێ مەکە و مەترسە؛ هەڵسەنگاندن حەب بکە." },
        { q: "هەڵسەنگاندنی سێیەم چییە؟", a: "سێ بەش: پشکنینی کلینیکی، وێنە، و بایۆپسی لە کاتی پێویستدا. کاتێک هەر سێ هاوتەریبن دیاریکردن دڵنیایە — و کاتێک ناهاوتەریبن رێگاکە پێش هەر چارەسەرییەک چارەسەری دەکات." },
        { q: "ئایا مەمکەکەم دەکەمەوە؟", a: "زۆربەی شێرپەنجەی مەمکی زوو بە نەشتەرگەری پاراستنی مەمک دەچارەسەرێت. دەرخستن تەنها کاتێک پێشنیار دەکرێت کە پێویستی ورمی هەبێت — و هەلبژاردنی ریشکردنەوە پێش هەر بڕیارێک دەکرێتە گفتوگۆ." },
        { q: "پشکنینەکە چەند تایبەتییە؟", a: "بە تەواوی پیشەیی و نهێنی، لەگەڵ رێزگرتنی هاوبەشی و بەتەنها ئەو ستافە پیشەییانەی پێویستن." },
        { q: "کەی دەستپێکەم پشکنینی مەمک؟", a: "ناسنای خۆت — ئاگاداریی خۆماهانە لە بیست ساڵییەکانەوە، و پۆلی پشکنین و وێنە لەگەڵ دکتۆرەکەت بەپێی تەمەن و مێژووی خێزان گفتوگۆ بکە." },
      ],
      authorityTitle: "نەشتەرگەرەکەت",
      authority:
        "د. هەرمان صابر نانەکەلی — پزیشکی گشتی، تەواوی نەشتەرگەری گشتی (2016)، FICS (2021)، FMAS، DMAS، FGIE، FLBS. پسپۆری سەرەکی لە نەخۆشخانەی تایبەتی CMC، هەولێر، لەگەڵ لێکۆڵینەوەی پێداچوونەوەکراوی بڵاوکراوە و رەفتاری مەمکی پێشکەشکراو بۆ دۆزینەوەی زوو.",
      ctaTitle: "چاوپێکەوتنی مەمک حەب بکە",
      ctaBody:
        "شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر. وێنە و راپۆرتەکانی مەمکی پێشوو بهێنە ئەگەر هەبن.",
      whatsappPrefill: "سڵاو دکتۆر هەرمان، دەمەوێت چاوپێکەوتنی مەمک داوا بکەم.",
      disclaimer:
        "ئەم پەڕەیە رێنمایییە و جێگای چاوپێکەوتن ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
};
