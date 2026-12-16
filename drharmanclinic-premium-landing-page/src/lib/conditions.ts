import type { Lang } from "./i18n";

/**
 * Phase-2 condition guides (/gallbladder and /bariatric).
 *
 * MEDICAL REVIEW STATUS: Drafted for Dr. Harman Saber Nanekeli's clinical sign-off
 * (see docs/brand-qa/README.md). Copy follows standard surgical guidance:
 * - No guaranteed outcomes, weight-loss figures, or "cure" claims.
 * - Asymptomatic gallstones are not presented as an automatic indication for surgery.
 * - Bariatric eligibility is individualized after medical/nutritional/anaesthesia review.
 * - Emergency red flags direct patients to urgent in-person care rather than waiting
 *   for Sat–Wed 16:00–19:30 clinic hours.
 * Titles and credentials use only ORCID-verified entries in lib/qualifications.ts.
 */

export const CONDITION_SLUGS = ["gallbladder", "bariatric", "colorectal", "hernia", "hpb", "hiatal-hernia", "gi", "thyroid", "breast", "laparoscopy", "wounds", "skin"] as const;
export type ConditionSlug = (typeof CONDITION_SLUGS)[number];

export function isConditionSlug(value: string | undefined | null): value is ConditionSlug {
  return (
    value === "gallbladder" ||
    value === "bariatric" ||
    value === "colorectal" ||
    value === "hernia" ||
    value === "hpb" ||
    value === "hiatal-hernia" ||
    value === "gi" ||
    value === "thyroid" ||
    value === "breast" ||
    value === "laparoscopy" ||
    value === "wounds" ||
    value === "skin"
  );
}

export type CareOption = { title: string; body: string };
export type FaqItem = { q: string; a: string };

export type ConditionCopy = {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  lead: string;
  credentialNote: string;
  overviewTitle: string;
  overview: string[];
  symptomsTitle: string;
  symptomsLead: string;
  symptoms: string[];
  redFlagsTitle: string;
  redFlagsLead: string;
  redFlags: string[];
  redFlagsAction: string;
  optionsTitle: string;
  optionsLead: string;
  options: CareOption[];
  prepareTitle: string;
  prepareLead: string;
  prepare: string[];
  faqTitle: string;
  faqs: FaqItem[];
  ctaTitle: string;
  ctaBody: string;
  whatsappPrefill: string;
  /** Canonical English names for Schema.org MedicalCondition / MedicalProcedure. */
  schemaConditionName: string;
  schemaConditionAlt: string[];
  schemaProcedureName: string;
  schemaProcedureDescription: string;
  schemaBodyLocation: string;
};

export type ConditionUi = {
  hiatalGuideLabel: string;
  backHome: string;
  backServices: string;
  guides: string;
  readGuide: string;
  bookCta: string;
  bookPreselected: string;
  callCta: string;
  whatsappCta: string;
  emergencyLabel: string;
  otherGuideTitle: string;
  otherGuideCta: string;
  disclaimerExtra: string;
  bmiNote?: string;
};

export const CONDITION_UI: Record<Lang, ConditionUi> = {
  en: {
    hiatalGuideLabel: "Hiatal Hernia & Reflux",
    backHome: "Clinic home",
    backServices: "All conditions & surgery",
    guides: "Patient guides",
    readGuide: "Read patient guide",
    bookCta: "Request an appointment",
    bookPreselected: "Booking form opens with this service preselected",
    callCta: "Call clinic",
    whatsappCta: "WhatsApp",
    emergencyLabel: "Urgent warning signs",
    otherGuideTitle: "Also read",
    otherGuideCta: "Open guide",
    disclaimerExtra:
      "Educational information only — not a diagnosis or a personal treatment plan. Whether observation, medication, endoscopy or surgery is right for you is decided after examination and test review.",
  },
  ku: {
    hiatalGuideLabel: "فتقی ناوپەنچک و گەڕانەوەی ترشەلۆکی گەدە",
    backHome: "سەرەکیی نۆرینگە",
    backServices: "هەموو نەخۆشی و نەشتەرگەرییەکان",
    guides: "رێنمایی نەخۆش",
    readGuide: "رێنمایی نەخۆش بخوێنەرەوە",
    bookCta: "داواکردنی نۆرە",
    bookPreselected: "فۆڕمی نۆرە بە هەڵبژاردنی ئەم خزمەتگوزارییە دەکرێتەوە",
    callCta: "تەلەفۆن بۆ نۆرینگە",
    whatsappCta: "واتساپ",
    emergencyLabel: "نیشانە فریاکەوتنییەکان",
    otherGuideTitle: "هەروەها بخوێنەرەوە",
    otherGuideCta: "کردنەوەی رێنماییش",
    disclaimerExtra:
      "ئەم ناودێرە تەنها بۆ زانیاری گشتییە، نە دیاریکردنی نەخۆشییە و نە پلانی چارەسەری تایبەت بە تۆ. بڕیاری چاودێری، دەرمان، ئەندۆسکۆپی یان نەشتەرگەری دوای پشکنین و بینینی پشکنینەکان دادەنرێت.",
  },
  ar: {
    hiatalGuideLabel: "الفتق الحجابي والارتجاع",
    backHome: "الرئيسية",
    backServices: "جميع الحالات والعمليات",
    guides: "أدلة المرضى",
    readGuide: "اقرأ دليل المريض",
    bookCta: "اطلب موعداً",
    bookPreselected: "يفتح نموذج الحجز مع تحديد هذه الخدمة مسبقاً",
    callCta: "اتصال بالعيادة",
    whatsappCta: "واتساب",
    emergencyLabel: "علامات تستدعي الطوارئ",
    otherGuideTitle: "اقرأ أيضاً",
    otherGuideCta: "فتح الدليل",
    disclaimerExtra:
      "هذا المحتوى للتوعية العامة فقط وليس تشخيصاً أو خطة علاج شخصية. يُتخذ قرار المراقبة أو الدواء أو التنظير أو الجراحة بعد الفحص ومراجعة التحاليل والصور.",
  },
};

const GALLBLADDER: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "Gallstones & Laparoscopic Gallbladder Surgery in Erbil | Dr. Harman",
    metaDescription:
      "Gallstone pain & keyhole gallbladder removal at CMC Hospital, Koya St, Erbil — Dr. Harman Saber Nanekeli (FICMS-GS, FICS). Red flags, checklist & Sat–Wed visits.",
    keywords: [
      "gallbladder surgery Erbil",
      "gallstones Erbil",
      "laparoscopic cholecystectomy Erbil",
      "بەردی زەرداو هەولێر",
      "حصوات المرارة أربيل",
      "CMC gallbladder surgeon",
    ],
    eyebrow: "Gallbladder & Bile Duct · Patient Guide",
    h1: "Gallstones & Gallbladder Surgery in Erbil",
    lead:
      "Not every gallstone needs an operation. The right plan depends on your symptoms, ultrasound and blood tests — reviewed in person with an Iraqi Board–certified general & laparoscopic surgeon at CMC Private Hospital.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · FMAS & DMAS in Minimal Access Surgery",
    overviewTitle: "When does a gallstone need a surgeon's opinion?",
    overview: [
      "Gallstones are often found incidentally on an ultrasound done for another reason. If they cause no symptoms and have no specific risk features, careful observation is often appropriate.",
      "Repeated pain attacks, gallbladder inflammation (cholecystitis), gallstone pancreatitis, or stones moving into the bile duct are different: they usually need timely surgical assessment to reduce the risk of another attack or complication.",
      "Your visit typically covers the pattern of pain, examination, a right-upper-abdomen ultrasound and blood tests (such as liver tests and blood count). Extra duct imaging or ERCP is requested only when a bile-duct stone or blockage is suspected.",
    ],
    symptomsTitle: "Common symptoms to discuss",
    symptomsLead: "Book a non-urgent consultation if you recognise a recurring pattern such as:",
    symptoms: [
      "Pain in the right upper or upper-middle abdomen, often after rich or fatty meals.",
      "Pain spreading to the right shoulder blade or back, usually lasting from 30 minutes to several hours.",
      "Nausea, queasiness or bloating that comes with the pain episodes.",
      "An ultrasound report mentioning gallstones, sludge, polyps or gallbladder-wall thickening and you are unsure what it means.",
    ],
    redFlagsTitle: "Do not wait for a routine clinic slot if you have:",
    redFlagsLead: "These can suggest acute cholecystitis, a blocked bile duct, cholangitis or pancreatitis:",
    redFlags: [
      "Severe and persistent pain in the upper abdomen, lasting more than 4-6 hours, or pain as if pressing on your upper abdomen.",
      "The pain becomes very severe and you feel unwell.",
      "Fever and vomiting, with abdominal pain.",
      "Yellowing of the eyes or skin, dark-coloured urine, or clay-coloured pale stools.",
      "Persistent vomiting and dehydration.",
      "Fainting, confusion, disorientation, or severe pain going through to the back.",
    ],
    redFlagsAction:
      "Seek urgent in-person emergency care (hospital emergency department) immediately rather than waiting for Sat–Wed clinic hours.",
    optionsTitle: "How gallstone problems are managed",
    optionsLead: "Treatment is matched to symptoms, test results and anaesthetic fitness:",
    options: [
      {
        title: "1. Confirm the cause of pain",
        body: "Ultrasound and targeted blood tests help distinguish uncomplicated gallstones from inflammation, bile-duct blockage, or non-gallbladder causes of indigestion.",
      },
      {
        title: "2. Observation when appropriate",
        body: "Stones found by chance without symptoms often do not need immediate surgery. You receive clear advice on triggers, follow-up and which warning signs should change the plan.",
      },
      {
        title: "3. Laparoscopic cholecystectomy (keyhole removal)",
        body: "For symptomatic gallstones or complications, keyhole gallbladder removal through small incisions is the standard definitive treatment. Many uncomplicated patients go home the same or next day; hospital stay and recovery depend on inflammation and general health.",
      },
      {
        title: "4. Bile-duct clearance or open surgery when needed",
        body: "If tests suggest a stone in the bile duct, duct clearance (for example ERCP) may be planned around surgery. Conversion to an open approach is done only when it is safer for you.",
      },
    ],
    prepareTitle: "What to bring to your CMC appointment",
    prepareLead: "Bringing these four items makes the first visit faster and more useful:",
    prepare: [
      "Your latest ultrasound report (and CT/MRCP images or reports if done elsewhere).",
      "Recent blood tests, especially liver function tests, bilirubin and complete blood count.",
      "A written list of all medicines and supplements — especially blood thinners and diabetes medicines.",
      "Previous discharge or operation reports, allergies, and your top 2–3 questions.",
    ],
    faqTitle: "Gallbladder questions patients ask",
    faqs: [
      {
        q: "Do all gallstones require surgery?",
        a: "No. Gallstones found incidentally without symptoms often only need observation and safety-net advice. Surgery is mainly recommended when stones cause repeated pain attacks or complications, or in selected higher-risk findings after review.",
      },
      {
        q: "Can gallbladder stones be cleared without removing the gallbladder?",
        a: "Pain relief and avoiding heavy fatty meals may reduce attacks temporarily, but the stones remain and attacks commonly recur. Stone-dissolving tablets suit only a small selected group and work slowly. ERCP can remove stones from the bile duct, not from inside the gallbladder.",
      },
      {
        q: "Can I eat normally without a gallbladder?",
        a: "Most people return to a normal diet. The liver still makes bile, which flows directly into the intestine. Early after surgery, smaller lower-fat meals are usually more comfortable, and temporary loose stools after rich meals can occur.",
      },
      {
        q: "How long is recovery after keyhole gallbladder surgery?",
        a: "Many patients with uncomplicated keyhole surgery walk the same day, go home the same or next day, and return to light daily activity within several days to 1–2 weeks. Heavy lifting, return to work and driving depend on your recovery and the surgeon's instructions; inflamed or complicated cases take longer.",
      },
      {
        q: "Should I stop blood thinners before my visit or surgery?",
        a: "Do not stop prescribed blood thinners, aspirin or diabetes medicines on your own. Bring the exact names and doses so the surgical and anaesthesia teams can give a safe, coordinated plan.",
      },
    ],
    ctaTitle: "Bring your ultrasound — leave with a clear next step",
    ctaBody:
      "Request a consultation at CMC Private Hospital, Koya Street, Erbil. The booking form opens with Gallbladder & Bile Duct preselected.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request a surgical consultation appointment (via the gallbladder guide).",
    schemaConditionName: "Cholelithiasis (Gallstones)",
    schemaConditionAlt: ["Gallbladder stones", "Cholecystitis", "بەردی زەرداو", "حصوات المرارة"],
    schemaProcedureName: "Laparoscopic cholecystectomy",
    schemaProcedureDescription:
      "Minimally invasive (keyhole) surgical removal of the gallbladder after clinical, ultrasound and laboratory assessment.",
    schemaBodyLocation: "Gallbladder and biliary tract",
  },
  ku: {
    metaTitle: "بەردی زەرداو و نەشتەرگەری بە نازوور لە هەولێر | د. هەرمان صابر",
    metaDescription:
      "بەردی زەرداو و هەڵگرتنی تورەگە بە نازوور لە CMC شەقامی کۆیە، هەولێر لای د. هەرمان صابر نانەکەلی (FICMS-GS، FICS). نیشانە فریاکەوتنییەکان و نۆرەی شەممە–چوارشەممە.",
    keywords: [
      "بەردی زەرداو لە هەولێر",
      "هەڵگرتنی تورەگەی زەرداو بە نازوور",
      "نەشتەرگەری زەرداو CMC",
      "ژانی لای راستی سک",
      "دکتۆر هەرمان صابر زەرداو",
    ],
    eyebrow: "تورەگە و بۆری زەرداو · رێنمایی نەخۆش",
    h1: "بەردی زەرداو و نەشتەرگەری بە نازوور لە هەولێر",
    lead:
      "هەموو بەردێکی زەرداو پێویستی بە نەشتەرگەری نییە. بڕیاری راست لەسەر نیشانەکانت، سۆنار و پشکنینی خوێن وەستاوە — لە نەخۆشخانەی تایبەتی CMC لەگەڵ پسپۆری باڵای بۆردی عێراقی.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · FMAS و DMAS لە نەشتەرگەری کەم ئازار",
    overviewTitle: "کەی بەردی زەرداو پێویستی بە هەڵسەنگاندنی نەشتەرگەر هەیە؟",
    overview: [
      "هەندێک جار بەرد بە هەڕەمەکی لە سۆنارێکدا دەدۆزرێتەوە. ئەگەر هیچ نیشانەیەکت نەبوو و مەترسی تایبەت نەبوو، زۆرجار چاودێری و ئاگادارکردنەوە بەس دەبێت.",
      "بەڵام دووبارەبوونەوەی هێرشی ژان، هەوکردنی تورەگە، هەوکردنی پانکریاس بەهۆی بەرد، یان چوونی بەردە بۆ ناو بۆری زەرداو پێویستیان بە پشکنینی نەشتەرگەری لە کاتی خۆیدا هەیە.",
      "لە سەرداندا شێوازی ژان، پشکنینی لەش، سۆناری سەرەوەی سک و پشکنینی خوێن (وەک ئەنزایمەکانی جگەر و ژمارەی خوێن) دەبینرێن. وێنەی بۆری زەرداو یان ERCP تەنها کاتێک داوا دەکرێت گومانی بەرد یان گیرانی بۆری زەرداو هەبێت.",
    ],
    symptomsTitle: "نیشانە باوەکان بۆ گفتوگۆکردن",
    symptomsLead: "ئەگەر ئەم شێوازە دووبارەبووانەت هەیە، نۆرەی نائارگژاو وەربگرە:",
    symptoms: [
      "ژان لە لای راست یان ناوەڕاستی سەرەوەی سک، زۆرجار دوای خواردنی چەور.",
      "ژان بچێتە تایەنی راست یان پشت و لە ٣٠ خولەک تا چەند کاتژمێرێک بهێنێت.",
      "بەزەیان یان پەریزاوی لەگەڵ هێرشەکانی ژان.",
      "لە سۆناردا بەرد، لێژە بەرد، پۆلیپ یان ئەستووربوونی دیواری تورەگە نووسرابێت و نەزانیت واتای چییە.",
    ],
    redFlagsTitle: "لەم دۆخانەدا چاوەڕێی نۆرەی ئاسایی مەکە:",
    redFlagsLead: "لەوانەیە نیشانەی هەوکردنی توند، گیرانی بۆری زەرداو یان هەوکردنی پانکریاس بن:",
    redFlags: [
      "ژانی توند یان ژانی بەردەوام لە بەشی سەرەوەی سگ، زیاتر لە ٤-٦ کاتژمێر بخایەنیت، یان وەکی دەست دەخەیتە سەر بەشی سەرەوەی سکت،",
      "ژانەکی زۆر دەبێت و نارەحەت ببی",
      "تا یان رشانەوە، لەگەل ژانی سک",
      "زەردبوونی چاو یان پێست، میزی رەنگ تۆخ یان پیسایی رەنگ کال",
      "رشانەوەی بەردەوام یان ووشکبونەوە",
      "بێهۆشبوون، لەخۆچوون، گێژبوون، یان ژانێکی توند کە بۆ پشت بچی.",
    ],
    redFlagsAction:
      "یەکسەر سەردانی فریاکەوتنی نەخۆشخانە بکە؛ چاوەڕێی کاتەکانی نۆرینگەی شەممە–چوارشەممە مەکە.",
    optionsTitle: "چۆن بەردی زەرداو چارەسەر دەکرێت",
    optionsLead: "پلانەکە بەپێی نیشانەکان، ئەنجامی پشکنین و ئامادەیی تەندروستیت دیاری دەکرێت:",
    options: [
      {
        title: "١. دڵنیابوونەوە لە هۆکاری ژان",
        body: "سۆنار و پشکنینی خوێنی ئاراستەکراو جیا دەکاتەوە ئایا بەردی سادەیە، هەوکردن هەیە، بۆری زەرداو گیراوە یان هۆکارێکی تری گەدە و ریخۆڵەیە.",
      },
      {
        title: "٢. چاودێری کاتێک گونجاو بێت",
        body: "بەردی بێ نیشانە زۆرجار پێویستی بە نەشتەرگەری خێرا نابێت؛ رێنمایی دەربارەی خواردن، چاودێری و ئەو نیشانانە دەدەیت کە پلانەکە دەگۆڕن.",
      },
      {
        title: "٣. هەڵگرتنی تورەگە بە نازوور",
        body: "بۆ بەردی نیشانەدار یان ئاڵۆزبوو، هەڵگرتن بە کونی بچووک چارەسەری سەرەکییە. زۆر نەخۆش لە دۆخی سادەدا هەمان رۆژ یان رۆژی دواتر دەچێتەوە ماڵەوە؛ ماوەی مانەوە و چاکبوونەوە بەپێی هەوکردن و تەندروستیت دەگۆڕێت.",
      },
      {
        title: "٤. پاککردنەوەی بۆری زەرداو یان نەشتەرگەری بە شێوازی کرانەوە پێویست بوو",
        body: "ئەگەر گومانی بەرد لە بۆری زەرداو هەبوو، رەنگە پاککردنەوە بە ERCP پێش یان دوای نەشتەرگەری پلان بۆ دابڕژێت. گۆڕین بۆ نەشتەرگەری بە شێوازی کرانەوە تەنها ئەنجام دەدەیت ئەگەر بۆ سەلامەتیت پێویست بێت.",
      },
    ],
    prepareTitle: "پێش سەردانی CMC ئەم ٤ شتە بهێنە",
    prepareLead: "هێنانی ئەمانە سەردانی یەکەم خێراتر و بەسوودتر دەکات:",
    prepare: [
      "نوێترین راپۆرتی سۆنار (و سیتي سکان یان MRCP ئەگەر لە شوێنێکی تر کردووبێت).",
      "پشکنینی خوێنی نوێ، بەتایبەت ئەنزایمەکانی جگەر، بیلیروبین و ژمارەی خوێن.",
      "لیستی هەموو دەرمان و ڤیتامینەکان — بەتایبەت تەنککەرەوەی خوێن و دەرمانی شەکرە.",
      "راپۆرتی نەشتەرگەری یان مانی پێشوو، هەستیاری بە دەرمان و ٢–٣ پرسیاری سەرەکیت.",
    ],
    faqTitle: "پرسیارە باوەکان دەربارەی زەرداو",
    faqs: [
      {
        q: "ئایا هەموو بەردێکی زەرداو نەشتەرگەری دەەوێت؟",
        a: "نەخێر. بەردێک بە هەڕەمەکی دۆزرابێتەوە و نیشانەی نەدابێت، زۆرجار چاودێری و رێنمایی بەس دەبێت. نەشتەرگەری بەتایبەت کاتێک دەخرێتە بەرچاو ژان دووبارە ببێتەوە، ئاڵۆزی روو بدات یان لە پشکنیندا مەترسی تایبەت دیار بکرێت.",
      },
      {
        q: "دەتوانرێت بەبێ هەڵگرتنی تورەگە بەردەکان چارەسەر بکرێن؟",
        a: "ژانشێن و کەمکردنەوەی خواردنی چەور لەوانەیە هێرشەکان کەم بکاتەوە، بەڵام بەردەکان دەمێننەوە و زۆرجار ژان دەگەڕێتەوە. حەبی تووندکردنەوەی بەرد تەنها بۆ هەڵبژاردەیەکی کەم و هێواش کاردەکات. ERCP بەردی ناو بۆری زەرداو دەرهێنێت، نەک ناو تورەگە.",
      },
      {
        q: "دوای هەڵگرتنی تورەگە خواردنم ئاسایی دەهەرس دەبێت؟",
        a: "زۆربەی خەڵک دەگەڕێنەوە سەر خواردنی ئاسایی، چونکە جگەر هەر زەرداوی دەردەکات و راستەوخۆ دەڕواتە ریخۆڵە. لە سەرەتادا ژەمی بچووک و کەم چەور ئارامترە و هەندێک کەس کاتی رشانەوە دوای چەورنییان هەدەبێت.",
      },
      {
        q: "چاکبوونەوە دوای نەشتەرگەری بە نازوور چەند دەخایەنێت؟",
        a: "لە دۆخی سادەدا زۆر نەخۆش هەمان رۆژ هەدەستێت، هەمان رۆژ یان رۆژی دواتر دەڕواتەوە ماڵەوە و لە ماوەی چەند رۆژ تا ١–٢ هەفتەدا دەگەڕێتەوە چالاکی سووک. هەڵگرتنی کێش، گەڕانەوە بۆ کار و لێخوڕین بەپێی چاکبوونەوەت و رێنمایی نەشتەرگەرە؛ دۆخی هەوکراو زیاتر کات دەخایەنێت.",
      },
      {
        q: "پێش سەردان یان نەشتەرگەری تەنککەرەوەی خوێن راگرم؟",
        a: "بە خۆت تەنککەرەوەی خوێن، ئاسپرین یان دەرمانی شەکرە رامەگرە. ناو و بڕی وردیان بهێنە بۆ ئەوەی تیمی نەشتەرگەری و بێهۆشکەر پلانی سەلامەتت بۆ دابنێن.",
      },
    ],
    ctaTitle: "سۆنارەکەت بهێنە — بە هەنگاوێکی روون بڕۆرەوە",
    ctaBody:
      "داوای سەردان بکە لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر. فۆڕمی نۆرە بە هەڵبژاردنی تورەگە و بۆری زەرداو دەکرێتەوە.",
    whatsappPrefill:
      "سڵاو نۆرینگەی د. هەرمان، دەمەوێت نۆرەی راوێژی نەشتەرگەری وەربگرەم (لە رێنمایی زەرداوەوە).",
    schemaConditionName: "Cholelithiasis (Gallstones)",
    schemaConditionAlt: ["Gallbladder stones", "Cholecystitis", "بەردی زەرداو", "حصوات المرارة"],
    schemaProcedureName: "Laparoscopic cholecystectomy",
    schemaProcedureDescription:
      "Minimally invasive (keyhole) surgical removal of the gallbladder after clinical, ultrasound and laboratory assessment.",
    schemaBodyLocation: "Gallbladder and biliary tract",
  },
  ar: {
    metaTitle: "حصوات المرارة واستئصالها بالمنظار في أربيل | د. هەرمان صابر",
    metaDescription:
      "حصوات المرارة واستئصالها بالمنظار في مستشفى CMC شارع كويه، أربيل مع د. هەرمان صابر نانەکەلی (FICMS-GS، FICS). علامات الطوارئ والحجز السبت–الأربعاء 16:00–19:30.",
    keywords: [
      "حصوات المرارة أربيل",
      "استئصال المرارة بالمنظار أربيل",
      "التهاب المرارة أربيل",
      "ألم أعلى البطن يمين",
      "دكتور هەرمان صابر المرارة",
    ],
    eyebrow: "المرارة والقناة الصفراوية · دليل المريض",
    h1: "حصوات المرارة وجراحتها بالمنظار في أربيل",
    lead:
      "ليست كل حصوة مرارية بحاجة إلى عملية. القرار الصحيح يعتمد على أعراضك والسونار والتحاليل — ويُراجع شخصياً مع أخصائي أقدم حائز على البورد العراقي في مستشفى CMC الأهلي.",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · زمالة ودبلوم الجراحة قليلة التدخل (FMAS، DMAS)",
    overviewTitle: "متى تحتاج حصوات المرارة إلى رأي الجرّاح؟",
    overview: [
      "كثيراً ما تُكتشف الحصوات صدفة أثناء تصوير بالسونار لسبب آخر. إذا لم تسبب أعراضاً ولا توجد عوامل خطورة محددة، فالمراقبة مع إرشادات واضحة تكون مناسبة غالباً.",
      "أما تكرار نوبات الألم، أو التهاب المرارة، أو التهاب البنكرياس بسبب الحصوات، أو انتقال الحصوة إلى القناة الصفراوية فيحتاج عادةً إلى تقييم جراحي في الوقت المناسب لتقليل خطر تكرار النوبة أو المضاعفات.",
      "تشمل الزيارة معرفة نمط الألم والفحص السريري وسونار أعلى البطن الأيمن وتحاليل الدم (مثل وظائف الكبد وعدّ الدم). لا تُطلب صور إضافية للقناة أو التنظير ERCP إلا عند الاشتباه بحصوة أو انسداد في القناة.",
    ],
    symptomsTitle: "أعراض شائعة تستحق المناقشة",
    symptomsLead: "احجز موعداً غير طارئ إذا تكرر لديك نمط مثل:",
    symptoms: [
      "ألم في أعلى البطن جهة اليمين أو في منتصف أعلى البطن، غالباً بعد وجبة دسمة.",
      "امتداد الألم إلى لوح الكتف الأيمن أو الظهر لمدة تتراوح من 30 دقيقة إلى عدة ساعات.",
      "غثيان أو امتلاء يترافق مع نوبات الألم.",
      "تقرير سونار يذكر حصوات أو وحل مراري أو سلائل أو سماكة جدار المرارة ولا تعرف معناه.",
    ],
    redFlagsTitle: "لا تنتظر موعد العيادة الاعتيادي إذا ظهر لديك:",
    redFlagsLead: "قد تشير هذه العلامات إلى التهاب حاد أو انسداد القناة الصفراوية أو التهاب الأقنية أو البنكرياس:",
    redFlags: [
      "ألم شديد ومستمر في أعلى البطن، يدوم أكثر من 4-6 ساعات، أو ألم كأنك تضغط على أعلى بطنك.",
      "يصبح الألم شديداً جداً وتكون في حالة إزعاج شديد.",
      "حمى وقيء مع ألم البطن.",
      "اصفرار العينين أو الجلد، بول داكن اللون، أو براز شاحب بلون الطين.",
      "قيء مستمر وجفاف.",
      "إغماء، لخبطة، تشتت، أو ألم شديد ينفذ إلى الظهر.",
    ],
    redFlagsAction:
      "راجع قسم الطوارئ في المستشفى فوراً ولا تنتظر ساعات عيادة السبت–الأربعاء.",
    optionsTitle: "كيف تُعالج مشاكل حصوات المرارة",
    optionsLead: "يُختار العلاج بحسب الأعراض ونتائج الفحوصات واللياقة للتخدير:",
    options: [
      {
        title: "1. تأكيد سبب الألم",
        body: "يساعد السونار والتحاليل الموجهة على التمييز بين الحصوات غير المعقدة والالتهاب أو انسداد القناة أو أسباب هضمية أخرى غير مرارية.",
      },
      {
        title: "2. المراقبة عندما تكون مناسبة",
        body: "الحصوات المكتشفة صدفة دون أعراض لا تحتاج غالباً إلى جراحة فورية؛ وتحصل على إرشادات حول المهيجات والمتابعة والعلامات التي تغيّر الخطة.",
      },
      {
        title: "3. استئصال المرارة بالمنظار",
        body: "للحصوات العَرَضية أو المسببة للمضاعفات، يُعد الاستئصال عبر جروح صغيرة العلاج الجراحي الأساسي. يخرج كثير من المرضى في الحالات غير المعقدة في اليوم نفسه أو التالي؛ وتختلف مدة البقاء والتعافي بحسب الالتهاب والصحة العامة.",
      },
      {
        title: "4. تنظيف القناة الصفراوية أو الجراحة المفتوحة عند الحاجة",
        body: "إذا أشارت الفحوصات إلى حصوة في القناة الصفراوية فقد يُخطط لسحبها بالتنظير ERCP قبل الجراحة أو بعدها. ويُلجأ إلى التحويل للجراحة المفتوحة فقط عندما يكون أكثر أماناً لك.",
      },
    ],
    prepareTitle: "ما الذي تحضره معك إلى موعد CMC؟",
    prepareLead: "إحضار هذه العناصر الأربعة يجعل الزيارة الأولى أسرع وأكثر فائدة:",
    prepare: [
      "أحدث تقرير سونار (وصور أو تقارير CT أو MRCP إن أُجريت في مركز آخر).",
      "تحاليل دم حديثة، خصوصاً وظائف الكبد والبيليروبين وصورة الدم الكاملة.",
      "قائمة مكتوبة بجميع الأدوية والمكملات — خاصة مسيّلات الدم وأدوية السكري.",
      "تقارير العمليات أو الدخول السابق للمستشفى، وأي حساسية دوائية، وأهم 2–3 أسئلة لديك.",
    ],
    faqTitle: "أسئلة شائعة عن المرارة",
    faqs: [
      {
        q: "هل كل حصوات المرارة تحتاج إلى عملية؟",
        a: "لا. الحصوات المكتشفة صدفة من دون أعراض تحتاج غالباً إلى المراقبة ومعرفة علامات الخطر فقط. تُنصح الجراحة أساساً عند تكرار نوبات الألم أو حدوث مضاعفات أو وجود نتائج محددة أعلى خطورة بعد التقييم.",
      },
      {
        q: "هل يمكن إزالة الحصوات دون استئصال المرارة؟",
        a: "قد تخفف المسكنات وتقليل الدهون النوبات مؤقتاً، لكن الحصوات تبقى وغالباً يعود الألم. حبوب إذابة الحصوات تناسب فئة مختارة قليلة وبطيئة المفعول. أما ERCP فيزيل حصوات القناة الصفراوية وليس حصوات داخل المرارة.",
      },
      {
        q: "هل سأهضم الطعام طبيعياً بدون مرارة؟",
        a: "يعود معظم الناس إلى نظام غذائي طبيعي؛ فالكبد يستمر بإنتاج الصفراء التي تسري مباشرة إلى الأمعاء. في الأسابيع الأولى تكون الوجبات الصغيرة الأقل دهناً أكثر راحة، وقد يحدث لين براز مؤقت بعد الوجبات الدسمة.",
      },
      {
        q: "كم يستغرق التعافي بعد استئصال المرارة بالمنظار؟",
        a: "في الحالات غير المعقدة يمشي كثير من المرضى في اليوم نفسه، ويخرجون في اليوم نفسه أو التالي، ويعودون للأنشطة اليومية الخفيفة خلال عدة أيام إلى أسبوع أو أسبوعين. حمل الأوزان والعودة للعمل والقيادة يتبع تعافيك وتعليمات الجرّاح؛ والحالات الملتهبة أو المعقدة تحتاج وقتاً أطول.",
      },
      {
        q: "هل أوقف مسيّلات الدم قبل الزيارة أو العملية؟",
        a: "لا توقف مسيّلات الدم أو الأسبرين أو أدوية السكري الموصوفة من تلقاء نفسك. أحضر الأسماء والجرعات الدقيقة ليضع الفريق الجراحي والتخدير خطة آمنة ومنسقة.",
      },
    ],
    ctaTitle: "أحضر السونار — واخرج بخطوة تالية واضحة",
    ctaBody:
      "اطلب موعداً في مستشفى CMC الأهلي، شارع كويه، أربيل. يفتح نموذج الحجز مع تحديد المرارة والقناة الصفراوية مسبقاً.",
    whatsappPrefill:
      "مرحباً عيادة د. هەرمان، أود طلب موعد استشارة جراحية (عبر دليل المرارة).",
    schemaConditionName: "Cholelithiasis (Gallstones)",
    schemaConditionAlt: ["Gallbladder stones", "Cholecystitis", "بەردی زەرداو", "حصوات المرارة"],
    schemaProcedureName: "Laparoscopic cholecystectomy",
    schemaProcedureDescription:
      "Minimally invasive (keyhole) surgical removal of the gallbladder after clinical, ultrasound and laboratory assessment.",
    schemaBodyLocation: "Gallbladder and biliary tract",
  },
};

const BARIATRIC: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "Metabolic & Weight-Loss Surgery in Erbil | Dr. Harman",
    metaDescription:
      "Metabolic & bariatric surgery at CMC Hospital, Koya St, Erbil — Dr. Harman Saber Nanekeli (FICMS-GS, FICS, FLBS). Sleeve, Roux-en-Y & mini gastric bypass, BPD/DS, SASI — tailored to you.",
    keywords: [
      "weight loss surgery Erbil",
      "sleeve gastrectomy Erbil",
      "gastric bypass Erbil",
      "gastric band removal Erbil",
      "mini gastric bypass Iraq",
      "bariatric surgeon Erbil",
      "بڕینی گەدە (سلیڤ) هەولێر",
      "تكميم المعدة أربيل",
      "تحويل مسار المعدة أربيل",
      "FLBS bariatric fellowship",
    ],
    eyebrow: "Bariatric & Metabolic Surgery · Patient Guide",
    h1: "Metabolic & Weight-Loss Surgery in Erbil",
    lead:
      "Our bariatric program offers the full spectrum of metabolic and bariatric procedures — sleeve gastrectomy, Roux-en-Y gastric bypass, mini (one-anastomosis) gastric bypass, and biliopancreatic diversion with duodenal switch, including combined/variant approaches, plus less common procedures such as SASI (single-anastomosis sleeve ileal) bypass. Procedure selection is tailored to each patient's anatomy, comorbidities and goals. Bariatric surgery is a medical treatment combined with nutrition, movement and long-term follow-up — not a quick cosmetic fix.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · FLBS Fellowship in Laparoscopic Bariatric Surgery",
    overviewTitle: "Who may be considered for bariatric or metabolic surgery?",
    overview: [
      "International guidance commonly considers surgery for adults with BMI ≥ 40 kg/m², or BMI ≥ 35 kg/m² with an obesity-related condition such as type 2 diabetes, high blood pressure or obstructive sleep apnoea.",
      "Updated metabolic-surgery guidance also supports evaluating selected patients at BMI 30–34.9 kg/m² when metabolic disease (such as type 2 diabetes) is not adequately controlled despite optimal non-surgical treatment.",
      "BMI alone never decides an operation. Age, previous attempts, eating pattern, medicines, anaesthetic risk, nutritional readiness and commitment to follow-up are all reviewed before recommending surgery.",
    ],
    symptomsTitle: "When a bariatric consultation is worth booking",
    symptomsLead: "Consider an assessment if one or more of these apply:",
    symptoms: [
      "Repeated structured diet and activity programmes have not produced durable weight loss or weight has returned.",
      "Weight-related conditions: type 2 diabetes or prediabetes, hypertension, fatty liver, high cholesterol or PCOS.",
      "Loud snoring, witnessed pauses in breathing or marked daytime sleepiness suggesting sleep apnoea.",
      "Knee, hip or back pain and breathlessness that limit walking and daily activity.",
      "Uncertainty about BMI (weight in kg ÷ height in metres squared) or whether medicines, endoscopy or surgery fit your situation.",
    ],
    redFlagsTitle: "Urgent symptoms — before or after bariatric surgery",
    redFlagsLead:
      "If you have had bariatric surgery (here or elsewhere), treat these as potential emergencies such as leak, bleeding, dehydration or blood clots:",
    redFlags: [
      "Severe, worsening or persistent abdominal pain, especially with a racing heartbeat or shoulder-tip pain.",
      "Fever (38°C or above), chills, dizziness or fainting.",
      "Persistent vomiting or inability to keep sips of water down.",
      "Chest pain, sudden shortness of breath, coughing blood, or one-sided calf pain/swelling.",
      "Black tarry stools, vomiting blood, or heavy bleeding.",
    ],
    redFlagsAction:
      "Go to the hospital emergency department immediately and inform your bariatric surgeon / surgical team; do not wait for clinic hours or WhatsApp replies.",
    optionsTitle: "Care pathway: assessment first, procedure second",
    optionsLead: "The safest plan may be non-surgical, surgical, or staged:",
    options: [
      {
        title: "1. Medical, nutritional & anaesthesia assessment",
        body: "Review of weight history, comorbidities, medicines, blood tests, nutritional habits and readiness. Upper-GI endoscopy, sleep or cardiac assessment, and gallbladder ultrasound are arranged when indicated.",
      },
      {
        title: "2. Structured non-surgical & medical weight care",
        body: "Dietetic guidance, physical activity adapted to joint or heart limits, treatment of sleep apnoea/diabetes and doctor-supervised weight-management medication when appropriate — either as primary care or around surgery.",
      },
      {
        title: "3. Laparoscopic sleeve gastrectomy",
        body: "Keyhole surgery that reduces stomach volume into a narrow tube and alters gut-hormone signals involved in hunger. It is not reversible and requires staged post-op textures, adequate protein and long-term vitamin/mineral supplementation and blood monitoring.",
      },
      {
        title: "4. Gastric bypass & metabolic procedures",
        body: "The program covers the full metabolic and bariatric spectrum: Roux-en-Y gastric bypass, mini (one-anastomosis) gastric bypass, biliopancreatic diversion with duodenal switch including combined/variant approaches, and less common procedures such as SASI (single-anastomosis sleeve ileal) bypass. Procedure selection is tailored to your anatomy, comorbidities and goals; benefits, alternatives and complications are compared openly during consent. Also offered: removal of gastric bands placed elsewhere when they cause complications or fail to work.",
      },
    ],
    prepareTitle: "What to bring & how to prepare",
    prepareLead: "For your first CMC bariatric visit:",
    prepare: [
      "Recent blood tests (CBC, liver/kidney function, HbA1c/glucose, lipids, thyroid and vitamin levels if available).",
      "Previous endoscopy, sleep-study, ultrasound or operation reports.",
      "Full medicine and supplement list — including diabetes, blood-pressure and blood-thinning medicines.",
      "A brief weight history: previous programmes tried, current height/weight, and your top questions about recovery and follow-up.",
    ],
    faqTitle: "Weight-loss surgery questions patients ask",
    faqs: [
      {
        q: "What BMI qualifies for weight-loss surgery?",
        a: "Common thresholds are BMI ≥ 40 kg/m², or ≥ 35 kg/m² with an obesity-related condition such as type 2 diabetes, hypertension or sleep apnoea. Selected patients with BMI 30–34.9 kg/m² and inadequately controlled metabolic disease may also be evaluated. Final eligibility depends on full medical, nutritional and anaesthesia assessment.",
      },
      {
        q: "How much weight will I lose after a sleeve?",
        a: "No responsible surgeon can promise a fixed number before assessment. Results vary with starting weight, procedure type, biology, protein and diet adherence, activity and follow-up. During consultation you discuss an expected range, possible weight regain and how progress is measured beyond the scale.",
      },
      {
        q: "Does bariatric surgery cure type 2 diabetes or sleep apnoea?",
        a: "Many patients see major improvement and some achieve remission, but neither is guaranteed. Diabetes and blood-pressure medicines often need adjustment under medical supervision, and CPAP should not be stopped until your sleep team reassesses you.",
      },
      {
        q: "What are the main risks of sleeve gastrectomy?",
        a: "Important risks discussed in consent include staple-line leak, bleeding, infection, venous blood clots, dehydration, reflux, stricture and vitamin/mineral or protein deficiency, as well as anaesthetic risks. Careful preparation, early mobilisation, hydration and scheduled follow-up help reduce and detect problems early.",
      },
      {
        q: "Which weight-loss procedure is right for me?",
        a: "There is no single best operation for everyone. Sleeve gastrectomy, Roux-en-Y or mini (one-anastomosis) gastric bypass, biliopancreatic diversion with duodenal switch (including combined/variant approaches) and less common procedures such as SASI differ in how they affect weight, diabetes, reflux, nutrition and follow-up needs. Selection is tailored to your anatomy, comorbidities and goals after full assessment — you compare the options with the surgeon before deciding.",
      },
      {
        q: "I had a gastric band placed elsewhere — can it be removed?",
        a: "Yes. When a band causes complications or fails to work, removal is offered after assessment. Band removal is a real operation with its own preparation and follow-up — timing and details are discussed openly in clinic.",
      },
      {
        q: "Will I need vitamins and follow-up long term?",
        a: "Yes. Bariatric surgery is the start of long-term care: staged diet progression, daily protein targets, prescribed multivitamin/mineral supplements and periodic blood tests to check iron, B12, folate, vitamin D and other nutrients.",
      },
    ],
    ctaTitle: "Start with an honest eligibility & risk review",
    ctaBody:
      "Request a bariatric consultation at CMC Private Hospital, Koya Street, Erbil. The booking form opens with Weight-Loss Surgery preselected.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request a bariatric consultation appointment (via the weight-loss guide).",
    schemaConditionName: "Obesity",
    schemaConditionAlt: ["Severe obesity", "Metabolic syndrome", "قەڵەوی", "السمنة"],
    schemaProcedureName: "Metabolic and bariatric surgery",
    schemaProcedureDescription:
      "Full spectrum of minimally invasive metabolic and bariatric procedures — sleeve gastrectomy, Roux-en-Y and mini (one-anastomosis) gastric bypass, biliopancreatic diversion with duodenal switch (including combined/variant approaches), and SASI bypass — selected individually after medical, nutritional and anaesthesia evaluation, with long-term follow-up.",
    schemaBodyLocation: "Stomach",
  },
  ku: {
    metaTitle: "نەشتەرگەری میتابۆلیزم و قەڵەوی لە هەولێر | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "نەشتەرگەری میتابۆلیزم و قەڵەوی لە CMC کۆیە، هەولێر لای د. هەرمان صابر نانەکەلی (FICMS-GS، FICS، FLBS). بڕینی گەدە (سلیڤ)، گۆڕینی رێڕەوی گەدە (بایپاس) و BPD/DS — بەپێی دۆخی تۆ.",
    keywords: [
      "بڕینی گەدە (سلیڤ) هەولێر",
      "نەشتەرگەری قەڵەوی هەولێر",
      "بای پاسی گەدە هەولێر",
      "گۆڕینی رێڕەوی گەدە هەولێر",
      "نەشتەرگەری قەڵەوی CMC",
      "هاوبەشی نەشتەرگەری قەڵەوی FLBS",
      "دکتۆر هەرمان صابر قەڵەوی",
    ],
    eyebrow: "نەشتەرگەری قەڵەوی و میتابۆلیزم · رێنمایی نەخۆش",
    h1: "نەشتەرگەری میتابۆلیزم و قەڵەوی لە هەولێر",
    lead:
      "پرۆگرامی نەشتەرگەری قەڵەویمان تەواوی جۆرە نەشتەرگەرییەکانی میتابۆلیزم و قەڵەوی دەگرێتەوە — بڕینی گەدە (سلیڤ)، گۆڕینی رێڕەوی گەدەی Roux-en-Y، بچووککردنەوەی گەدەی بچووک (one-anastomosis)، و biliopancreatic diversion لەگەڵ duodenal switch، لەوانەش شێوازە تێکەڵە/جۆراوەرەکان. نەشتەرگەرییەکی کەمتر باوەش وەک SASI (single-anastomosis sleeve ileal) زیادە کردین. هەڵبژاردنی نەشتەرگەری بەپێی کەلیپی لەش، نەخۆشییەکانی هاوشێوە و ئامانجەکانی هەر نەخۆشێک دیار دەکرێت. نەشتەرگەری قەڵەوی چارەسەرێکی پزیشکییە لەگەڵ رێژیمی خۆراک، جوڵە و چاودێری درێژخایەن — نەک رێگەیەکی خێرای جوانکاری.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · FLBS هاوبەشی نەشتەرگەری قەڵەوی بە نازوور",
    overviewTitle: "کێ دەتوانێت بۆ نەشتەرگەری قەڵەوی یان میتابۆلیزم هەڵبژێردرێت؟",
    overview: [
      "بەپێی رێنماییە نێودەوڵەتییەکان، بەزۆری بۆ ئەو بەسالاوانە دێتە بەرچاو کە BMI ≥ 40 kg/m² بێت، یان BMI ≥ 35 kg/m² لەگەڵ نەخۆشی پەیوەست بە قەڵەوی وەک شەکرەی جۆری دووەم، فشاری خوێن یان پچڕانی هەناسە لە خەودا.",
      "رێنماییە نوێکانی نەشتەرگەری میتابۆلیزم هەروەها هەڵسەنگاندن پێشنیار دەکەن بۆ هەڵبژاردەیەک کە BMI 30–34.9 kg/m² بێت و نەخۆشی میتابۆلیکییان (وەک شەکرەی جۆری دووەم) بە چارەسەری نانەشتەرگەری کۆنترۆڵ نەبێت.",
      "تەنها ژمارەی BMI بڕیاری نەشتەرگەری نادات. تەمەن، هەوڵە پێشووکان، شێوازی خواردن، دەرمانەکان، مەترسی بێهۆشکەر، ئامادەیی خۆراکی و بەردەوامبوون لە چاودێری هەموو دەبینرێن پێش پێشنیاری نەشتەرگەری.",
    ],
    symptomsTitle: "کەی سەردانی نۆرینگەی قەڵەوی بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "چەند بەرنامەیەکی رێکخراوی خۆراک و وەرزشت تاقی کردۆتەوە بەڵام کەمبوونەوەی کێش بەردەوام نەبووە یان کێشەکەت گەڕاوەتەوە.",
      "نەخۆشی پەیوەست بە کێش: شەکرە یان پێش شەکرە، فشاری خوێن، چەوری جگەر، چەوری خوێن یان کیسانی هێلکەدان (PCOS).",
      "خۆڕەخۆڕێکی توند، وەستانی هەناسە لە خەو یان خەواڵووبوونی بەرچاو لە رۆژدا کە گومانی پچڕانی هەناسەی خەو لێ بکرێت.",
      "ژانی جومگە و پشت و پەتی و تەنگەنەفەسی کە رۆیشتن و کارە رۆژانەکانت سنووردار بکات.",
      "دڵنیانەبوون لە BMI (کێش بە کیلۆگرام ÷ دووجای باڵا بە مەتر) یان ئەوەی دەرمان، ئەندۆسکۆپی یان نەشتەرگەری بۆ دۆخی تۆ گونجاوە.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — پێش یان دوای نەشتەرگەری قەڵەوی",
    redFlagsLead:
      "ئەگەر پێشتر نەشتەرگەری قەڵەویت کردووە (لێرە یان شوێنێکی تر)، ئەمانە وەک مەترسی لێکەوتنەوە، خوێنبەربوون، ووشکبوونەوە یان پشتەوەی خوێن با جدی وەربگریت:",
    redFlags: [
      "ژانی توند، زیادبوو یان بەردەوامی سک، بەتایبەت لەگەڵ خێرایی لێدانی دڵ یان ژانی لووتکەی شان.",
      "تا (٣٨°C یان زیاتر)، رشانەوە، سەرگێژی یان بێهۆشبوون.",
      "رشانەوەی بەردەوام یان نەتوانین تەنانەت چەمکی ئاویش هەڵبگریت.",
      "ژانی سنگ، هەناسە تەنگی لەناکاو، رشانەوەی خوێن یان ژان و ئاوسانی یەک لای قوتە بەر.",
      "پیسایی رەشی زەیتوونی، رشانەوەی خوێن یان خوێنبەربوونی زۆر.",
    ],
    redFlagsAction:
      "یەکسەر بڕۆ فریاکەوتنی نەخۆشخانە و تیمی نەشتەرگەری قەڵەوی ئاگادار بکەرەوە؛ چاوەڕێی کاتی نۆرینگە یان وەڵامی واتساپ مەکە.",
    optionsTitle: "رێڕەوی چارەسەر: سەرەتا هەڵسەنگاندن، پاشان نەشتەرگەری",
    optionsLead: "سەلامەتترین پلان لەوانەیە نانەشتەرگەری بێت، نەشتەرگەری بێت یان قۆناغ بە قۆناغ:",
    options: [
      {
        title: "١. هەڵسەنگاندنی پزیشکی، خۆراکی و بێهۆشکەر",
        body: "پێداچوونەوە بە مێژووی کێش، نەخۆشی هاوشێوە، دەرمان، پشکنینی خوێن و خووەکانی خواردن و ئامادەییت. ئەندۆسکۆپی گەدە، هەڵسەنگاندنی خەو یان دڵ و سۆناری زەرداو تەنها بەپێی پێویستی داوا دەکرێن.",
      },
      {
        title: "٢. چارەسەری رێکخراوی نانەشتەرگەری و دەرمانی",
        body: "رێنمایی پسپۆری خۆراک، جوڵەی گونجاو لەگەڵ جومگە و دڵ، چارەسەری شەکرە و پچڕانی هەناسەی خەو و دەرمانی کێش بە سەرپەرشتی پزیشک کاتێک گونجاو بێت — وەک چارەسەری سەرەکی یان پاڵپشتی پێش و دوای نەشتەرگەری.",
      },
      {
        title: "٣. بڕینی گەدە بە نازوور (سلیڤ)",
        body: "بە کونی بچووک قەبارەی گەدە دەبێتە بۆرییەکی تەسک و هۆرمۆنەکانی برسێتی دەگۆڕێت. ناگەڕێتەوە سەر خۆی و پێویستی بە قۆناغی جۆری خواردن، پڕۆتینی بەس و ڤیتامین و کانزای رۆژانە و پشکنینی خوێنی درێژخایەن هەیە.",
      },
      {
        title: "٤. گۆڕینی رێڕەوی گەدە (بایپاس) و نەشتەرگەری میتابۆلیکی",
        body: "پرۆگرامەکە تەواوی مەیدانی میتابۆلیزم و قەڵەوی دەگرێتەوە: گۆڕینی رێڕەوی گەدەی Roux-en-Y، بچووککردنەوەی گەدەی بچووک (one-anastomosis)، biliopancreatic diversion لەگەڵ duodenal switch لەوانەش شێوازە تێکەڵە/جۆراوەرەکان، و نەشتەرگەرییەکی کەمتر باوەش وەک SASI (single-anastomosis sleeve ileal). هەڵبژاردنی نەشتەرگەری بەپێی کەلیپی لەشت، نەخۆشییەکانی هاوشێوە و ئامانجەکانت دیار دەکرێت؛ سوود، هەڵبژاردەکان و ئاڵۆزییەکان بە روونی لە کاتی رازیمەندیدا گفتوگۆیان دەکرێت. هەروەها لابردنی بەستنی گەدە دەکرێت کاتێک بەستنیەکی لە شوێنێکی تر داناوە کێشە دروست بکات یان کاری نەکردووە.",
      },
    ],
    prepareTitle: "چی بهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ سەردانی یەکەمی قەڵەوی لە CMC:",
    prepare: [
      "پشکنینی خوێنی نوێ (ژمارەی خوێن، کارکردنی جگەر و گورچیلە، HbA1c/شەکر، چەوری خوێن، دەرەقی و ڤیتامین ئەگەر بەردەست بن).",
      "راپۆرتی ئەندۆسکۆپی، پشکنینی خەو، سۆنار یان نەشتەرگەری پێشوو.",
      "لیستی تەواوی دەرمان و ڤیتامینەکان — لەوانە دەرمانی شەکرە، فشاری خوێن و تەنککەرەوەی خوێن.",
      "کورتەی مێژووی کێش: بەرنامەی تاقیکراوەکان، باڵا و کێشی ئێستا و گرنگترین پرسیارەکانت دەربارەی چاکبوونەوە و چاودێری.",
    ],
    faqTitle: "پرسیارە باوەکان دەربارەی نەشتەرگەری قەڵەوی",
    faqs: [
      {
        q: "چەند BMI بۆ نەشتەرگەری قەڵەوی گونجاوە؟",
        a: "بەزۆری BMI ≥ 40 kg/m² یان ≥ 35 kg/m² لەگەڵ نەخۆشی پەیوەست بە قەڵەوی وەک شەکرە، فشاری خوێن یان پچڕانی هەناسەی خەو دێتە بەرچاو. هەندێک نەخۆش بە BMI 30–34.9 kg/m² و نەخۆشی میتابۆلیکی کۆنترۆڵنەکراویش دەتوانرێت هەڵسەنگێندرێت. گونجاوی کۆتایی دوای هەڵسەنگاندنی پزیشکی، خۆراکی و بێهۆشکەر دیار دەبێت.",
      },
      {
        q: "دوای بڕینی گەدە (سلیڤ) چەند کەم دەکەمەوە؟",
        a: "هیچ نەشتەرگەرێکی بەرپرس پێش هەڵسەنگاندن ژمارەیەکی دیاریکراو بەڵێن نادات. ئەنجام بەپێی کێشی سەرەتا، جۆری نەشتەرگەری، لەش، پابەندبوون بە پڕۆتین و خواردن، جوڵە و چاودێری دەگۆڕێت. لە سەرداندا مەودای چاوەڕوانکراو، ئەگەری گەڕانەوەی کێش و شێوازی پێوانەکردنی پێشکەوتن دەخرێتە روو.",
      },
      {
        q: "ئایا نەشتەرگەری قەڵەوی شەکرە یان پچڕانی هەناسەی خەو چارەسەر دەکات؟",
        a: "لای زۆر نەخۆش زۆر باشتر دەبێت و هەندێک جار چاکبوونەوەی تەواو (ریمیشەن) روو دەدات، بەڵام بەڵێن نییە. دەرمانی شەکرە و فشار زۆرجار بە سەرپەرشتی پزیشک پێویستیان بە دەستکاریکردن هەیە، و ئامێری CPAP نابێت رابگریت تا تیمی خەو دووبارە هەڵتسەنگێنێت.",
      },
      {
        q: "سەرەکیترین مەترسییەکانی بڕینی گەدە (سلیڤ) چین؟",
        a: "لە کاتی رازیمەندیدا مەترسی لێکەوتنەوەی هێڵی تەلبەند، خوێنبەربوون، هەوکردن، پشتەوەی خوێن لە بۆنەڕەت، ووشکبوونەوە، گەڕانەوەی ترشە، تەسکبوونەوە و کەمی ڤیتامین و کانزا و پڕۆتین و مەترسی بێهۆشکەر دەخرێنە روو. ئامادەکاری باش، زوو جوڵان، شلەخواردنەوە و چاودێری خێرا بۆ کەمکردنەوە و زوو دۆزینەوەی کێشە یارمەتی دەدەن.",
      },
      {
        q: "کام نەشتەرگەری کێش بۆ من گونجاوە؟",
        a: "هیچ نەشتەرگەرییەکی باشترین نییە بۆ هەموو کەس. بڕینی گەدە (سلیڤ)، گۆڕینی رێڕەوی گەدەی Roux-en-Y یان بچووک (one-anastomosis)، biliopancreatic diversion لەگەڵ duodenal switch (لەوانەش شێوازە تێکەڵە/جۆراوەر) و نەشتەرگەرییەکی کەمتر باوەش وەک SASI لە کاریگەریان سەر کێش، شەکرە، ترشە، خۆراک و پێویستی چاودێریدا جیاوازن. هەڵبژاردن بەپێی کەلیپی لەشت، نەخۆشییەکانت و ئامانجەکانت دوای هەڵسەنگاندنی تەواو دیار دەکرێت — هەڵبژاردەکانت لەگەڵ نەشتەرگەر گفتوگۆ دەکەیت پێش بڕیار.",
      },
      {
        q: "بەستنی گەدەم لە شوێنێکی تر داناوە — دەتوانرێت لابدرێت؟",
        a: "بەڵێ. کاتێک بەستنی گەدە کێشە دروست دەکات یان کاری نەکردووە، لابردنی دوای هەڵسەنگاندن پێشنیار دەکرێت. لابردنی بەستنی گەدە نەشتەرگەرییەکی راستەقینەیە بە ئامادەکاری و چاودێری خۆی — کات و وردەکارییەکان لە نۆرینگەدا بە روونی دەخرێنە روو.",
      },
      {
        q: "بۆ درێژخایەن پێویستم بە ڤیتامین و چاودێری دەبێت؟",
        a: "بەڵێ. نەشتەرگەری سەرەتای چاودێری درێژخایەنە: قۆناغ بە قۆناغ گۆڕینی خواردن، بڕی پڕۆتینی رۆژانە، ڤیتامین و کانزای نووسراو و پشکنینی خوێنی خولی بۆ ئاسن، B12، فۆلەی کەسید، ڤیتامینی D و ماددە خۆراکییەکانی تر.",
      },
    ],
    ctaTitle: "بە هەڵسەنگاندنێکی رۆشن و راستگۆیانەی گونجاوی و مەترسی دەست پێ بکە",
    ctaBody:
      "داوای سەردانی قەڵەوی بکە لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر. فۆڕمی نۆرە بە هەڵبژاردنی نەشتەرگەری قەڵەوی دەکرێتەوە.",
    whatsappPrefill:
      "سڵاو نۆرینگەی د. هەرمان، دەمەوێت نۆرەی راوێژی قەڵەوی وەربگرەم (لە رێنمایی قەڵەوییەوە).",
    schemaConditionName: "Obesity",
    schemaConditionAlt: ["Severe obesity", "Metabolic syndrome", "قەڵەوی", "السمنة"],
    schemaProcedureName: "Metabolic and bariatric surgery",
    schemaProcedureDescription:
      "Full spectrum of minimally invasive metabolic and bariatric procedures — sleeve gastrectomy, Roux-en-Y and mini (one-anastomosis) gastric bypass, biliopancreatic diversion with duodenal switch (including combined/variant approaches), and SASI bypass — selected individually after medical, nutritional and anaesthesia evaluation, with long-term follow-up.",
    schemaBodyLocation: "Stomach",
  },
  ar: {
    metaTitle: "جراحة الاستقلاب والسمنة في أربيل | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "جراحة الاستقلاب والسمنة في مستشفى CMC شارع كويه، أربيل مع د. هەرمان صابر نانەکەلی (FICMS-GS، FICS، FLBS). تكميم المعدة، تحويل مسار Roux-en-Y والمصغر، BPD/DS وSASI — مختارة لحالتك.",
    keywords: [
      "تكميم المعدة أربيل",
      "تحويل مسار المعدة أربيل",
      "جراحة السمنة أربيل",
      "علاج السمنة CMC",
      "زمالة جراحة السمنة بالمنظار FLBS",
      "دكتور هەرمان صابر السمنة",
    ],
    eyebrow: "جراحة السمنة والاستقلاب · دليل المريض",
    h1: "جراحة الاستقلاب والسمنة في أربيل",
    lead:
      "برنامج جراحات السمنة والتمثيل الغذائي لدينا يقدم الطيف الكامل من العمليات — تكميم المعدة، تحويل مسار المعدة Roux-en-Y، التحويل المصغر (one-anastomosis)، وتحويل البنكرياس والصفراء مع التحويل الثنائي للعفج (duodenal switch) بما في ذلك الأساليب المدمجة/المتعددة، إضافة إلى عمليات أقل شيوعًا مثل تحويل SASI (single-anastomosis sleeve ileal). يتم اختيار العملية بعناية وفق تشريح المريض وأمراضه المصاحبة وأهدافه. جراحة السمنة علاج طبي يترافق مع التغذية والحركة والمتابعة طويلة الأمد — وليست حلاً تجميلياً سريعاً.",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · FLBS زمالة جراحة السمنة بالمنظار",
    overviewTitle: "من قد يُرشَّح لجراحة السمنة أو الاستقلاب؟",
    overview: [
      "تشير الإرشادات الدولية عادةً إلى النظر في الجراحة للبالغين عندما يكون مؤشر كتلة الجسم BMI ≥ 40 كغ/م²، أو BMI ≥ 35 كغ/م² مع مرض مرتبط بالسمنة مثل السكري من النوع الثاني أو ارتفاع ضغط الدم أو انقطاع النفس الانسدادي أثناء النوم.",
      "كما تدعم الإرشادات المحدثة لجراحة الاستقلاب تقييم فئات مختارة عند BMI بين 30 و34.9 كغ/م² إذا لم يُضبط المرض الاستقلابي (مثل السكري من النوع الثاني) رغم العلاج غير الجراحي الأمثل.",
      "رقم BMI وحده لا يقرر العملية؛ فالعمر والمحاولات السابقة ونمط الأكل والأدوية وخطر التخدير والاستعداد الغذائي والالتزام بالمتابعة كلها تُراجع قبل التوصية بالجراحة.",
    ],
    symptomsTitle: "متى تستحق استشارة السمنة الحجز؟",
    symptomsLead: "فكّر في التقييم إذا انطبق عليك واحد أو أكثر مما يلي:",
    symptoms: [
      "تكرار برامج منظمة للحمية والنشاط دون نزول وزن مستدام أو مع عودة الوزن مجدداً.",
      "حالات مرتبطة بالوزن: سكري من النوع الثاني أو مقدمات السكري، ضغط الدم، تشحم الكبد، ارتفاع الدهون أو تكيس المبايض.",
      "شخير عالٍ أو توقف تنفس ملحوظ أثناء النوم أو نعاس نهاري واضح يوحي بانقطاع النفس النومي.",
      "ألم الركبتين أو الوركين أو الظهر وضيق النفس مما يحد من المشي والأنشطة اليومية.",
      "عدم اليقين حول حساب BMI (الوزن بالكغ ÷ مربع الطول بالمتر) أو أيّ العلاج الدوائي أو التنظيري أو الجراحي يناسب حالتك.",
    ],
    redFlagsTitle: "أعراض طارئة — قبل أو بعد جراحة السمنة",
    redFlagsLead:
      "إذا أجريت جراحة سمنة سابقاً (هنا أو في مكان آخر)، تعامل مع هذه العلامات كطوارئ محتملة مثل التسريب أو النزف أو الجفاف أو الجلطات:",
    redFlags: [
      "ألم بطن شديد أو متفاقم أو مستمر، خاصة مع تسارع النبض أو ألم طرف الكتف.",
      "حمى (38°م أو أعلى) أو قشعريرة أو دوخة أو إغماء.",
      "قيء مستمر أو عدم القدرة على الاحتفاظ حتى برشفات الماء.",
      "ألم صدري، ضيق نفس مفاجئ، سعال دموي، أو ألم وتورم في ربلة ساق واحدة.",
      "براز أسود قطراني أو قيء دموي أو نزف غزير.",
    ],
    redFlagsAction:
      "توجّه فوراً إلى طوارئ المستشفى وأبلغ فريق جراحة السمنة؛ لا تنتظر ساعات العيادة أو ردّ واتساب.",
    optionsTitle: "مسار الرعاية: التقييم أولاً ثم الإجراء",
    optionsLead: "قد تكون الخطة الأسلم غير جراحية أو جراحية أو على مراحل:",
    options: [
      {
        title: "1. تقييم طبي وتغذوي وتخديري",
        body: "مراجعة تاريخ الوزن والأمراض المصاحبة والأدوية والتحاليل وعادات الأكل والاستعداد. يُطلب تنظير المعدة العلوي أو تقييم النوم أو القلب أو سونار المرارة عند وجود استطباب.",
      },
      {
        title: "2. علاج منظم غير جراحي ودوائي",
        body: "إرشاد تغذوي ونشاط بدني ملائم للمفاصل والقلب وعلاج السكري وانقطاع النفس النومي وأدوية إنقاص الوزن بإشراف طبي عند الملاءمة — كعلاج أساسي أو داعم قبل الجراحة وبعدها.",
      },
      {
        title: "3. تكميم المعدة بالمنظار",
        body: "جراحة بجروح صغيرة تحوّل المعدة إلى أنبوب ضيق وتؤثر في إشارات هرمونات الجوع. لا يمكن عكسها، وتتطلب مراحل غذائية متدرجة وبروتيناً كافياً ومكملات فيتامينات ومعادن وتحاليل دورية طويلة الأمد.",
      },
      {
        title: "4. تحويل مسار المعدة والعمليات الاستقلابية",
        body: "يغطي البرنامج الطيف الكامل لجراحات الاستقلاب والسمنة: تحويل مسار المعدة Roux-en-Y، التحويل المصغر (one-anastomosis)، تحويل البنكرياس والصفراء مع التحويل الثنائي للعفج بما في ذلك الأساليب المدمجة/المتعددة، وعمليات أقل شيوعًا مثل تحويل SASI (single-anastomosis sleeve ileal). يتم اختيار العملية وفق تشريحك وأمراضك المصاحبة وأهدافك؛ وتُناقش الفوائد والبدائل والمضاعفات بصراحة أثناء الموافقة المستنيرة. كما تُزال حلقات المعدة المُركَّبة في مكان آخر عند حدوث مضاعفات أو فشلها في العمل.",
      },
    ],
    prepareTitle: "ماذا تحضر وكيف تستعد؟",
    prepareLead: "لزيارتك الأولى لعيادة السمنة في CMC:",
    prepare: [
      "تحاليل دم حديثة (صورة الدم، وظائف الكبد والكلى، HbA1c/السكر، الدهون، الدرقية والفيتامينات إن توفرت).",
      "تقارير التنظير أو دراسة النوم أو السونار أو العمليات السابقة.",
      "قائمة كاملة بالأدوية والمكملات — بما فيها أدوية السكري والضغط ومسيّلات الدم.",
      "ملخص تاريخ الوزن: البرامج التي جرّبتها، طولك ووزنك الحاليان، وأهم أسئلتك عن التعافي والمتابعة.",
    ],
    faqTitle: "أسئلة شائعة عن جراحة السمنة",
    faqs: [
      {
        q: "ما مؤشر كتلة الجسم BMI المؤهل لجراحة السمنة؟",
        a: "العتبات الشائعة هي BMI ≥ 40 كغ/م²، أو ≥ 35 كغ/م² مع مرض مرتبط بالسمنة مثل السكري أو الضغط أو انقطاع النفس النومي. وقد تُقيَّم فئات مختارة عند BMI 30–34.9 كغ/م² مع مرض استقلابي غير مضبوط جيداً. الأهلية النهائية تتحدد بعد التقييم الطبي والتغذوي والتخديري الكامل.",
      },
      {
        q: "كم كيلوغراماً سأخسر بعد التكميم؟",
        a: "لا يمكن لجرّاح مسؤول أن يَعِد برقم ثابت قبل التقييم. تختلف النتائج بحسب الوزن الابتدائي ونوع العملية والاستجابة الحيوية والالتزام بالبروتين والغذاء والنشاط والمتابعة. تُناقش في الاستشارة نطاقاً متوقعاً واحتمال استرجاع جزء من الوزن وكيفية قياس التحسن الصحي لا الميزان فقط.",
      },
      {
        q: "هل تشفي جراحة السمنة السكري من النوع الثاني أو انقطاع النفس النومي؟",
        a: "يتحسن كثير من المرضى بدرجة كبيرة ويصل بعضهم إلى الهدوء (Remission)، لكن الشفاء غير مضمون. غالباً تحتاج أدوية السكري والضغط إلى تعديل بإشراف طبي، ولا يُوقف جهاز CPAP قبل إعادة تقييمك من فريق النوم.",
      },
      {
        q: "ما أهم مخاطر تكميم المعدة؟",
        a: "تشمل المخاطر المهمة التي تُناقش في الموافقة: تسريب خط التدبيس، النزف، الالتهاب، الجلطات الوريدية، الجفاف، الارتجاع، التضيق ونقص الفيتامينات والمعادن أو البروتين إضافة إلى مخاطر التخدير. يساعد التحضير الجيد والحركة المبكرة وشرب السوائل والمتابعة المنتظمة على تقليل المشاكل وكشفها مبكراً.",
      },
      {
        q: "ما العملية المناسبة لإنقاص الوزن بالنسبة لي؟",
        a: "لا توجد عملية واحدة مثالية للجميع. تكميم المعدة، تحويل مسار المعدة Roux-en-Y أو المصغر (one-anastomosis)، تحويل البنكرياس والصفراء مع التحويل الثنائي للعفج (بما في ذلك الأساليب المدمجة/المتعددة) وعمليات أقل شيوعًا مثل تحويل SASI تختلف في تأثيرها على الوزن والسكري والارتجاع والتغذية واحتياجات المتابعة. يُختار ما يناسبك وفق تشريحك وأمراضك المصاحبة وأهدافك بعد تقييم كامل — وتقارن الخيارات مع الجراح قبل اتخاذ القرار.",
      },
      {
        q: "أُركِّبت لي حلقة معدة في مكان آخر — هل يمكن إزالتها؟",
        a: "نعم. عندما تسبب الحلقة مضاعفات أو تفشل في العمل، يُقترح إزالتها بعد التقييم. إزالة الحلقة عملية حقيقية لها استعدادها ومتابعتها — يُناقش التوقيت والتفاصيل بوضوح في العيادة.",
      },
      {
        q: "هل سأحتاج إلى فيتامينات ومتابعة مدى الحياة؟",
        a: "نعم. الجراحة بداية رعاية طويلة الأمد تشمل تدرج القوام الغذائي، هدف البروتين اليومي، مكملات الفيتامينات والمعادن الموصوفة، وتحاليل دورية للحديد وB12 والفولات وفيتامين D وغيرها.",
      },
    ],
    ctaTitle: "ابدأ بتقييم صريح للأهلية والمخاطر",
    ctaBody:
      "اطلب موعد استشارة سمنة في مستشفى CMC الأهلي، شارع كويه، أربيل. يفتح نموذج الحجز مع تحديد علاج السمنة مسبقاً.",
    whatsappPrefill:
      "مرحباً عيادة د. هەرمان، أود طلب موعد استشارة لجراحة السمنة (عبر دليل السمنة).",
    schemaConditionName: "Obesity",
    schemaConditionAlt: ["Severe obesity", "Metabolic syndrome", "قەڵەوی", "السمنة"],
    schemaProcedureName: "Metabolic and bariatric surgery",
    schemaProcedureDescription:
      "Full spectrum of minimally invasive metabolic and bariatric procedures — sleeve gastrectomy, Roux-en-Y and mini (one-anastomosis) gastric bypass, biliopancreatic diversion with duodenal switch (including combined/variant approaches), and SASI bypass — selected individually after medical, nutritional and anaesthesia evaluation, with long-term follow-up.",
    schemaBodyLocation: "Stomach",
  },
};

const COLORECTAL: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "Rectum & Anal Problems: Laser & Standard Surgery in Erbil | Dr. Harman",
    metaDescription:
      "Piles, fissure, fistula & pilonidal disease — conventional surgery and laser at CMC Hospital, Koya St, Erbil with Dr. Harman Saber Nanekeli (FICMS-GS, FICS). Assessment first; treatment tailored to your condition.",
    keywords: [
      "piles laser Erbil",
      "hemorrhoids surgery Erbil",
      "anal fissure Erbil",
      "anal fistula Erbil",
      "pilonidal cyst Erbil",
    ],
    eyebrow: "Colorectal & Anal Surgery · Patient Guide",
    h1: "Rectum & Anal Problems — Standard Surgery & Laser in Erbil",
    lead:
      "Piles (haemorrhoids), anal fissure, fistula and pilonidal disease (sinus) are treated with conventional surgery or laser — the right choice depends on the exact condition, examination findings and how long the symptoms have been present. Many problems settle without an operation; assessment comes first.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · Senior Specialist in General & Laparoscopic Surgery",
    overviewTitle: "What are rectum & anal problems?",
    overview: [
      "Rectum and anal problems are common and treatable: bleeding with stool, pain during or after opening the bowel, a lump, discharge or persistent wetness, or a painful swelling above the cleft are everyday reasons patients finally book a visit.",
      "The same symptom can come from different conditions — bleeding is not automatically 'piles', and a small lump is not automatically harmless. An in-person examination (± proctoscopy) is what tells them apart; online chat cannot.",
      "When bleeding persists or returns, or your bowel habit has changed, further tests such as colonoscopy may be recommended to check the rest of the bowel — this is decided in clinic, based on your age, history and findings.",
    ],
    symptomsTitle: "When a consultation is worth booking",
    symptomsLead: "Consider an assessment if one or more of these apply:",
    symptoms: [
      "Bleeding with or after passing stool — on the paper, in the bowl or mixed with the stool.",
      "Sharp pain during or after opening the bowel, or pain that lingers for hours afterwards.",
      "A lump at the anus, discharge, persistent wetness or itching that keeps returning.",
      "Repeated painful swelling near the anus (it may settle and flare again) or a dimple/swelling above the cleft with discharge.",
      "Narrowing or difficulty passing stool, or uncertainty about any of the above.",
    ],
    redFlagsTitle: "Urgent symptoms — seek emergency care",
    redFlagsLead:
      "Rectum and anal problems are usually not emergencies — but treat these as potential emergencies such as severe bleeding or an abscess:",
    redFlags: [
      "Heavy or continuous rectal bleeding, or passing black tarry stools.",
      "Dizziness, fainting, racing heartbeat or marked paleness alongside bleeding.",
      "Severe anal or pelvic pain, especially with fever (38°C or above) or a tense, tender swelling.",
      "Unable to pass urine, or spreading redness, swelling and pain around the anus with fever.",
      "Vomiting with abdominal swelling and inability to pass stool or wind.",
    ],
    redFlagsAction:
      "Go to the hospital emergency department immediately; do not wait for clinic hours or WhatsApp replies. Severe bleeding or an abscess needs same-day hospital care.",
    optionsTitle: "Care pathway: assessment first, treatment second",
    optionsLead: "Treatment is matched to the condition — laser is one tool, not the answer to everything:",
    options: [
      {
        title: "1. History, examination & tests when needed",
        body: "A careful history and gentle examination (± proctoscopy) identify the condition. Colonoscopy or other tests are arranged when indicated — for example persistent bleeding, a change in bowel habit, or age and family-history factors.",
      },
      {
        title: "2. Conservative & medical care",
        body: "Fibre, fluids, stool softeners, ointments, sitz baths and treating constipation settle many piles and fissures without surgery. This is often the first step — and sometimes the only step needed.",
      },
      {
        title: "3. Laser & minimally invasive treatment",
        body: "Laser treatment can suit selected piles, fistula and pilonidal cases when the anatomy allows: smaller wounds and less post-procedure pain for the right candidates. Selection happens after examination — laser is not automatically the better option.",
      },
      {
        title: "4. Standard (open) surgery when needed",
        body: "Haemorrhoidectomy, fissure surgery, fistula surgery or pilonidal excision remain the right choice for many patients. Benefits, wound care, recovery and recurrence risks are compared openly during consent.",
      },
    ],
    prepareTitle: "What to bring & how to prepare",
    prepareLead: "For your first CMC colorectal & anal visit:",
    prepare: [
      "A clear history of the symptom: when it started, how often, and what makes it better or worse.",
      "Your medicines — especially blood-thinning medicines and iron — and anything you have already tried.",
      "Previous colonoscopy/proctoscopy or anal surgery reports, if any.",
      "Your top questions about pain, recovery time, recurrence and follow-up.",
    ],
    faqTitle: "Rectum & anal questions patients ask",
    faqs: [
      {
        q: "Is every bleeding from the anus piles?",
        a: "No. Bleeding commonly comes from piles or a fissure, but it can have other causes. It is only 'piles' once an examination says so — and if bleeding persists or returns, or your bowel habit has changed, further tests may be needed to check the rest of the bowel.",
      },
      {
        q: "Is laser better than standard surgery?",
        a: "Neither is better for everyone. Laser can mean smaller wounds and less pain for selected piles, fistula and pilonidal cases; standard surgery is more appropriate for others. The honest choice depends on examination findings — the right procedure for your condition beats the newest one.",
      },
      {
        q: "Will the problem come back after treatment?",
        a: "Recurrence is possible with any of these conditions. The risk depends on the condition, the technique, and on keeping the stool soft and the area clean afterwards. Expected recurrence and how to reduce it are discussed openly before any procedure.",
      },
      {
        q: "How is recovery after these procedures?",
        a: "Most patients go home the same day. Discomfort, sitz baths and stool softeners are part of the first days; healing takes weeks, and anal or pilonidal wounds can take longer than patients expect. Exact expectations depend on the procedure and are explained during consent.",
      },
      {
        q: "Do I need a colonoscopy?",
        a: "Not always. It is considered when bleeding persists or returns, with a change in bowel habit, or with age and family-history factors. The decision is made in clinic after examination — not automatically for every symptom.",
      },
      {
        q: "What if it is an abscess?",
        a: "A tense, tender swelling with fever needs same-day hospital assessment — abscesses are drained in hospital, not treated with ointments. Do not wait for clinic hours if this is happening now.",
      },
    ],
    ctaTitle: "Book an honest assessment",
    ctaBody:
      "Request a colorectal & anal consultation at CMC Private Hospital, Koya Street, Erbil. The booking form opens with this service preselected.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request a colorectal & anal consultation appointment (via the rectum/anal guide).",
    schemaConditionName: "Hemorrhoids",
    schemaConditionAlt: ["Anal fissure", "Anal fistula", "Pilonidal disease", "مایەسیری", "ناسور"],
    schemaProcedureName: "Hemorrhoid and anal surgery",
    schemaProcedureDescription:
      "Conventional and laser treatment of hemorrhoids, anal fissure, anal fistula and pilonidal disease, selected individually after clinical examination, with wound-care and follow-up instructions.",
    schemaBodyLocation: "Rectum and anus",
  },
  ku: {
    metaTitle: "چارەسەری کێشەکانی کۆم و رێکە، بە شێوازی ئاسایی و بە لەیزەر | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "مایەسیری، ناسور، درزی کۆم، شەقبووونی کۆم، کیسەی مووینە (ناسور) — بە شێوازی نەشتەرگەری ئاسایه و بە لەیزەر لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر لەگەڵ د. هەرمان صابر نانەکەلی (FICMS-GS، FICS). سەرەتا هەڵسەنگاندن.",
    keywords: [
      "مایەسیری هەولێر",
      "ناسور رێکە هەولێر",
      "درزی کۆم هەولێر",
      "کیسەی مووینە هەولێر",
      "چارەسەری کۆم و رێکە هەولێر",
    ],
    eyebrow: "نەشتەرگەری کۆم و رێکە · رێنمایی نەخۆش",
    h1: "چارەسەری کێشەکانی کۆم و رێکە، بە شێوازی ئاسایی و بە لەیزەر",
    lead:
      "مایەسیری، ناسور، درزی کۆم، شەقبووونی کۆم، کیسەی مووینە (ناسور) — بە شێوازی نەشتەرگەری ئاسایه و بە لەیزەر دەچارەسەردرێن؛ هەڵبژاردنی چارەسەری گونجاو بەپێی جۆری کێشەکە، ئەنجامی پیشانەکە و ماوەی نیشانەکان دیار دەکرێت. زۆر کێشە بەبێ نەشتەرگەری چاک دەبن — سەرەتا هەڵسەنگاندن.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
    overviewTitle: "کێشەکانی کۆم و رێکە چین؟",
    overview: [
      "کێشەکانی کۆم و رێکە زۆر باوە و چارەسەریان هەیە: خوێن لەگەڵ جوڵە، ئازار لە کاتی جوڵەکردن یان دوای ئەوە، گرێ، خەڵە یان تەریی بەردەوام، یان وشکبوونەیەکی ئازاردار لە سەرووی شەقام — هەموویان هۆکاری سەردانی نۆرینگەن.",
      "هەمان نیشانە دەتوانێت هۆکارەکانی جیاواز هەبێت — خوێنەکە بە خۆی «مایەسیری» نییە، و گرێیەکی بچووکیش بە خۆی زیانلێک نییە. تەنها پیشانەی راستەوخۆ (± ئەندۆسکۆپی رێکە) جیاکردنەوە دەکات؛ لە چاتدا ناتوانرێت.",
      "کاتێک خوێنەکە بەردەوام بێت یان بگەڕێتەوە، یان رێژەی جوڵەکردن گۆڕبێت، لەوانەیە پشکنینی زیاتر وەک کۆڵۆنۆسکۆپی پێشنیار بکرێت بۆ پشکنینی ریخۆڵەیەکە — ئەمە لە نۆرینگەدا بەپێی تەمەن و مێژووت بڕیار دەکرێت.",
    ],
    symptomsTitle: "کەی سەردانی نۆرینگە بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "خوێن لەگەڵ جوڵە یان دوای ئەوە — لەسەر کاغەز، لەناو قاپەکەدا یان تێکەڵی جوڵەکە.",
      "ئازاری توند لە کاتی جوڵەکردن یان دوای ئەوە، یان ئازارێک کە چەند کاتژمێرێک دەمێنێتەوە.",
      "گرێ لە رێکە، خەڵە، تەریی بەردەوام یان مژوژ کە بەردەوام دەگەڕێتەوە.",
      "وشکبوونی ئازارداری دووبارە نزیک رێکە (لەوانەیە ئارام بێت و دووبارە بگیرێتەوە) یان کون/وشکبوونێک لە سەرووی شەقام لەگەڵ خەڵە.",
      "تەسکبوون یان ئاستەنگی لە جوڵەکردن، یان دڵنیانەبوون لە هەر یەکێک لەوانە.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — یەکسەر بڕۆ بۆ فریاکەوتنی",
    redFlagsLead:
      "کێشەکانی کۆم و رێکە بەزۆری فریاکەوتنی نین — بەڵام ئەمانە وەک مەترسی جدی وەربگریت (وەک خوێنبەربوونی توند یان وشکبوونی خوێنلێکراو):",
    redFlags: [
      "خوێنبەربوونی توند یان بەردەوامی رێکە، یان پیسایی رەشی زەیتوونی.",
      "سەرگێژی، بێهۆشبوون، خێرایی لێدانی دڵ یان سپیبوونی بەرچاو لەگەڵ خوێنبەربوون.",
      "ئازاری توندی رێکە یان ناو داروو، بەتایبەت لەگەڵ تا (٣٨°C یان زیاتر) یان وشکبوونیەکی توند و ئازاردار.",
      "نەتوانینی جوڵەکردن، یان بڵاوبوونەوەی سووری، وشکبوون و ئازاری دەوروبەری رێکە لەگەڵ تا.",
      "رشانەوە لەگەڵ وشکبوونی شیکم و نەتوانینی جوڵە یان باد.",
    ],
    redFlagsAction:
      "یەکسەر بڕۆ بۆ بەشی فریاکەوتنی نەخۆشخانە؛ چاوەڕێی کاتی نۆرینگە یان وەڵامی واتساپ مەکە. خوێنبەربوونی توند یان وشکبوونی خوێنلێکراو پێویستی بە چارەسەری هەمان رۆژ هەیە.",
    optionsTitle: "رێڕەوی چارەسەر: سەرەتا هەڵسەنگاندن، پاشان چارەسەر",
    optionsLead: "چارەسەر بەپێی کێشەکە هەڵدەبژێردرێت — لەیزەر ئامێرێکیە، نەک وەڵامی هەموو شتێک:",
    options: [
      {
        title: "١. مێژوو، پیشانە و پشکنین کاتێک پێویست بوو",
        body: "مێژووی ورد و پیشانەی مەسکینانه (± ئەندۆسکۆپی رێکە) جۆری کێشەکە دیار دەکات. کۆڵۆنۆسکۆپی یان پشکنینی تر کاتێک پێویست بوو رێک دەکرێن — وەک خوێنبەربوونی بەردەوام، گۆڕینی رێژەی جوڵەکردن، یان پێوەستی تەمەن و مێژووی خێزانەکەت.",
      },
      {
        title: "٢. چارەسەری رێکخراوی نانەشتەرگەری و دەرمانی",
        body: "خۆراکی ریشاوی، ئاو، نەرمکەرەوەی جوڵە، مەرھەم، دارۆکەی گەرم و چارەسەری قەبووکردن زۆر مایەسیری و درزی بەبێ نەشتەرگەری چاک دەکات. ئەمە زۆرجار یەکەم هەنگاوە — و هەندێک جار تەنها هەنگاو.",
      },
      {
        title: "٣. چارەسەری لەیزەر و کەم ئازار",
        body: "چارەسەری لەیزەر دەتوانێت بۆ هەندێک مایەسیری، ناسور و کیسەی مووینەی گونجاو بێت کاتێک کەلیپی لەش رێگە بدات: برینی بچووکتر و ئازاری کەمتر دوای چارەسەر بۆ ئەو کەسانەی گونجاون. هەڵبژاردن دوای پیشانە دەکرێت — لەیزەر بە خۆی هەڵبژاردەی باشتر نییە.",
      },
      {
        title: "٤. نەشتەرگەری ئاسایی (بە شێوازی کرانەوە) کاتێک پێویست بوو",
        body: "لابردنی مایەسیری، نەشتەرگەری درزی، نەشتەرگەری ناسور یان لابردنی کیسەی مووینە هێشتا هەڵبژاردەی راستن بۆ زۆر نەخۆش. سوود، چاودێری برین، چاکبوونەوە و مەترسی گەڕانەوە بە روونی لە کاتی رازیمەندیدا دەخرێنە روو.",
      },
    ],
    prepareTitle: "چی بهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ سەردانی یەکەمی کۆم و رێکە لە CMC:",
    prepare: [
      "مێژووی روونی نیشانەکە: کەی دەستی پێکرد، چەند جار، چی باشی دەکات یان خراپتری دەکات.",
      "لیستی دەرمانەکانت — بەتایبەت تەنککەرەوەی خوێن و ئاسن — و هەر شتێکی تاقیت کردووەتەوە.",
      "راپۆرتی کۆڵۆنۆسکۆپی/ئەندۆسکۆپی پێشوو یان نەشتەرگەری رێکە، ئەگەر هەبووە.",
      "گرنگترین پرسیارەکانت دەربارەی ئازار، کاتی چاکبوونەوە، گەڕانەوە و چاودێری.",
    ],
    faqTitle: "پرسیارە باوەکان دەربارەی کۆم و رێکە",
    faqs: [
      {
        q: "ئایا هەموو خوێنێکی رێکە مایەسیرییە؟",
        a: "نەخێر. خوێن زۆرجار لە مایەسیری یان درزی دێت، بەڵام هۆکاری تری دەبێت. تەنها دوای ئەوەی پیشانە بڵێت «مایەسیرییە» — و ئەگەر خوێنەکە بەردەوام بوو یان گەڕایەوە، یان رێژەی جوڵەکردن گۆڕا، لەوانەیە پشکنینی زیاتر پێویست بێت.",
      },
      {
        q: "ئایا لەیزەر باشترە یان نەشتەرگەری ئاسایی؟",
        a: "هیچیان بۆ هەموو کەس باشتر نییە. لەیزەر دەتوانێت برینی بچووکتر و ئازاری کەمتر بێت بۆ هەندێک مایەسیری، ناسور و کیسەی مووینەی گونجاو؛ نەشتەرگەری ئاسایی بۆ ئەوانی تر گونجاوترە. هەڵبژاردنی راست لەسەر ئەنجامی پیشانەکە دانراوە — نەشتەرگەرییەکی گونجاوی کێشەکەت باشترە لە نوێترینە.",
      },
      {
        q: "ئایا کێشەکە دووبارە دەگەڕێتەوە دوای چارەسەر؟",
        a: "گەڕانەوە لەسەر هەموو ئەم کێشانەیە گونجاوە. مەترسی بەپێی جۆری کێشە، شێوازی چارەسەر، و نەرم نگەداشتنی جوڵە و پاکیی شوێنەکە دەگۆڕێت. رێژەی چاوەڕوانکراوی گەڕانەوە و چۆنیەتی کەمکردنەوەی پێش هەر چارەسەرێک بە روونی دەخرێتە روو.",
      },
      {
        q: "چاکبوونەوە دوای ئەم چارەسەرانە چۆنە؟",
        a: "زۆربەی نەخۆشان هەمان رۆژ دەچنە ماڵەوە. ئازاری کەم، دارۆکەی گەرم و نەرمکەرەوەی جوڵە بەشێکی رۆژەکانی یەکەمن؛ شیاکردنەوە هەفتەکان دەخایەنێت، و برینی رێکە یان کیسەی مووینە لەوانەیە درێژتر خایەنێت لەوەی نەخۆش چاوەڕوانی دەکات.",
      },
      {
        q: "ئایا پێویستم بە کۆڵۆنۆسکۆپییە؟",
        a: "هەمیشە نا. کاتێک خوێنەکە بەردەوام بێت یان بگەڕێتەوە، گۆڕینی رێژەی جوڵەکردن هەبێت، یان پێوەستی تەمەن و مێژووی خێزانەکەت هەبێت بیر دەکرێتەوە. بڕیار لە نۆرینگەدا دوای پیشانە دەکرێت — نەک بۆ هەموو نیشانەیەک.",
      },
      {
        q: "ئەگەر خوێنلێکراو بوو چی؟",
        a: "وشکبوونیەکی توند و ئازاردار لەگەڵ تا پێویستی بە هەڵسەنگاندنی هەمان رۆژ هەیە — خوێنلێکراو لە نەخۆشخانەدا دەکرێتەوە، نەک بە مەرھەم. ئەگەر ئێستا روودەدات چاوەڕێی کاتی نۆرینگە مەکە.",
      },
    ],
    ctaTitle: "هەڵسەنگاندنێکی راستگۆ داوا بکە",
    ctaBody:
      "داواکاری نۆرەی کۆم و رێکە لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر بکە. فۆڕمی نۆرە بە هەڵبژاردنی ئەم خزمەتگوزارییە دەکرێتەوە.",
    whatsappPrefill:
      "سڵاو نۆرینگەی د. هەرمان، دەمەوێت نۆرەی چارەسەری کۆم و رێکە بکەم (لە رێنمایی کۆم و رێکەوە).",
    schemaConditionName: "Hemorrhoids",
    schemaConditionAlt: ["Anal fissure", "Anal fistula", "Pilonidal disease", "مایەسیری", "ناسور"],
    schemaProcedureName: "Hemorrhoid and anal surgery",
    schemaProcedureDescription:
      "Conventional and laser treatment of hemorrhoids, anal fissure, anal fistula and pilonidal disease, selected individually after clinical examination, with wound-care and follow-up instructions.",
    schemaBodyLocation: "Rectum and anus",
  },
  ar: {
    metaTitle: "علاج مشاكل المستقيم والشرج — بالجراحة التقليدية وبالليزر | د. هەرمان صابر",
    metaDescription:
      "البواسير، الشرخ، الناسور والكيس الشعراني (الناسور) — بالجراحة التقليدية وبالليزر في مستشفى CMC شارع كويه، أربيل مع د. هەرمان صابر نانەکەلی (FICMS-GS، FICS). التقييم أولاً.",
    keywords: [
      "علاج البواسير بالليزر أربيل",
      "جراحة البواسير أربيل",
      "الشرخ الشرجي أربيل",
      "الناسور الشرجي أربيل",
      "الكيس الشعراني أربيل",
    ],
    eyebrow: "جراحة المستقيم والشرج · دليل المريض",
    h1: "علاج مشاكل المستقيم والشرج — بالجراحة التقليدية وبالليزر في أربيل",
    lead:
      "البواسير، الشرخ، الناسور والكيس الشعراني (الناسور) تُعالج بالجراحة التقليدية أو بالليزر — والخيار الصحيح يعتمد على الحالة الدقيقة ونتائج الفحص ومدة الأعراض. كثير من المشاكل تُحل بدون جراحة؛ التقييم أولاً.",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · أخصائي الجراحة العامة والتنظيرية",
    overviewTitle: "ما هي مشاكل المستقيم والشرج؟",
    overview: [
      "مشاكل المستقيم والشرج شائعة وقابلة للعلاج: نزيف مع البراز، ألم أثناء أو بعد التبرز، كتلة أو إفرازات أو رطوبة مستمرة، أو تورم مؤلم فوق الأخدود — كلها أسباب يومية يحجز المرضى بسببها موعداً.",
      "نفس العرض قد ينتج عن حالات مختلفة — النزيف ليس «بواسير» تلقائياً، والكتلة الصغيرة ليست ضرورةً آمنة تلقائياً. الفحص المباشر (± تنظير الشرج) هو ما يميّز بينها؛ لا يمكن في المحادثة.",
      "عند استمرار النزيف أو عودته، أو تغير طبيعة الإخراج، قد تُنصح بفحوصات إضافية كالتنظير القولوني لفحص بقية الأمعاء — يُقرر ذلك في العيادة حسب عمرك وتاريخك والنتائج.",
    ],
    symptomsTitle: "متى تستحق استشارة؟",
    symptomsLead: "فكّر في التقييم إذا انطبق عليك واحد أو أكثر مما يلي:",
    symptoms: [
      "نزيف مع التبرز أو بعده — على الورق، في المرحاض أو مختلطاً بالبراز.",
      "ألم حاد أثناء التبرز أو بعده، أو ألم يستمر ساعات بعده.",
      "كتلة عند الشرج، إفرازات، رطوبة مستمرة أو حكة متكررة.",
      "تورم مؤلم متكرر قرب الشرج (قد يهدأ ثم يعود) أو نقرة/تورم فوق الأخدود مع إفرازات.",
      "تضيق أو صعوبة في التبرز، أو عدم يقين حول أي مما سبق.",
    ],
    redFlagsTitle: "أعراض طارئة — اطلب الرعاية الطارئة",
    redFlagsLead:
      "مشاكل المستقيم والشرج ليست طوارئ عادةً — لكن تعامل هذه على أنها طوارئ محتملة مثل النزيف الشديد أو الخراج:",
    redFlags: [
      "نزيف مستقيمي شديد أو مستمر، أو براز أسود قاريّي.",
      "دوخة، إغماء، خفقان شديد أو شحوب واضح مع النزيف.",
      "ألم شديد في الشرج أو الحوض، خاصة مع حمى (٣٨°م أو أكثر) أو تورم مشدود مؤلم.",
      "عدم القدرة على التبول، أو احمرار وتورم وألم ممتد حول الشرج مع حمى.",
      "قيء مع انتفاخ البعد وعدم القدرة على إخراج براز أو غازات.",
    ],
    redFlagsAction:
      "اذهب إلى قسم الطوارئ في المستشفى فوراً؛ لا تنتظر ساعات العيادة أو ردود واتساب. النزيف الشديد أو الخراج يحتاج رعاية مستشفوية في اليوم نفسه.",
    optionsTitle: "مسار الرعاية: التقييم أولاً، العلاج ثانياً",
    optionsLead: "العلاج يُختار حسب الحالة — الليزر أداة واحدة، وليس الجواب على كل شيء:",
    options: [
      {
        title: "1. التاريخ المرضي والفحوصات عند الحاجة",
        body: "تاريخ دقيق وفحص لطيف (± تنظير الشرج) يحدد الحالة. يُرتّب التنظير القولوني أو فحوصات أخرى عند الحاجة — مثل نزيف مستمر، تغير في طبيعة الإخراج، أو عوامل العمر والتاريخ العائلي.",
      },
      {
        title: "2. الرعاية المحافظة والدوائية",
        body: "الألياف، السوائل، ملينات البراز، المرهمات، حمامات المقعد وعلاج الإمساك تحل كثيراً من البواسير والشقوق بدون جراحة. غالباً هذه هي الخطوة الأولى — وأحياناً الخطوة الوحيدة.",
      },
      {
        title: "3. العلاج بالليزر والتدخلات القليلة التوغل",
        body: "قد يناسب الليزر حالات مختارة من البواسير والناسور والكيس الشعراني عندما تسمح البنية التشريحية: جروح أصغر وألم أقل بعد الإجراء للمرشحين المناسبين. الاختيار يتم بعد الفحص — وليس الليزر خياراً أفضل تلقائياً.",
      },
      {
        title: "4. الجراحة التقليدية (المفتوحة) عند الحاجة",
        body: "استئصال البواسير، جراحة الشرخ، جراحة الناسور أو استئصال الكيس الشعراني تبقى الخيار الصحيح لكثير من المرضى. تُقارن الفوائد والعناية بالجروح والتعافي ومخاطر العودة بوضوح أثناء الموافقة.",
      },
    ],
    prepareTitle: "ماذا تحضر وكيف تستعد؟",
    prepareLead: "لزيارتك الأولى لعيادة المستقيم والشرج في CMC:",
    prepare: [
      "تاريخ واضح للعرض: متى بدأ، كم مرة، وما الذي يحسّنه أو يزيده.",
      "أدويةك — خاصة مسيّلات الدم والحديد — وكل ما جربته سابقاً.",
      "تقارير تنظير القولون/الشرج أو جراحة الشرج السابقة، إن وُجدت.",
      "أهم أسئلتك عن الألم، وقت التعافي، احتمال العودة والمتابعة.",
    ],
    faqTitle: "أسئلة شائعة عن المستقيم والشرج",
    faqs: [
      {
        q: "هل كل نزيف من الشرج بواسير؟",
        a: "لا. النزيف غالباً من البواسير أو الشرخ، لكن قد يكون له أسباب أخرى. لا يصبح «بواسير» إلا بعد أن يقول الفحص ذلك — وإذا استمر النزيف أو عاد، أو تغيرت طبيعة الإخراج، قد تحتاج فحوصات إضافية لفحص بقية الأمعاء.",
      },
      {
        q: "هل الليزر أفضل من الجراحة التقليدية؟",
        a: "لا أحدهما أفضل للجميع. قد يعني الليزر جروحاً أصغر وألماً أقل في حالات مختارة من البواسير والناسور والكيس الشعراني؛ والجراحة التقليدية أنسب لغيرها. الاختيار الصادق يعتمد على نتائج الفحص — الإجراء الصحيح لحالتك أفضل من الأحدث.",
      },
      {
        q: "هل تعود المشكلة بعد العلاج؟",
        a: "العودة ممكنة في أي من هذه الحالات. تعتمد المخاطرة على الحالة والتقنية، وعلى إبقاء البراز ليّفاً والمنطقة نظيفة بعدها. تُناقش نسبة العودة المتوقعة وكيفية تقليلها بوضوح قبل أي إجراء.",
      },
      {
        q: "كيف التعافي بعد هذه الإجراءات؟",
        a: "معظم المرضى يذهبون إلى البيت في اليوم نفسه. عدم الراحة وحمامات المقعد وملينات البراز جزء من الأيام الأولى؛ الشيء يستغرق أسابيع، وجروح الشرج أو الكيس الشعراني قد تطول أكثر مما يتوقع المرضى.",
      },
      {
        q: "هل أحتاج تنظير قولوني؟",
        a: "ليس دائماً. يُفكّر فيه عند استمرار النزيف أو عودته، مع تغير في طبيعة الإخراج، أو مع عوامل العمر والتاريخ العائلي. القرار يُتخذ في العيادة بعد الفحص — وليس تلقائياً لكل عرض.",
      },
      {
        q: "ماذا لو كان خراجاً؟",
        a: "تورم مشدود مؤلم مع حمى يحتاج تقييماً في اليوم نفسه — الخراجات تُصرّف في المستشفى، لا تُعالج بالمرهمات. لا تنتظر ساعات العيادة إذا كان يحدث الآن.",
      },
    ],
    ctaTitle: "احجز تقييماً صادقاً",
    ctaBody:
      "اطلب موعد استشارة المستقيم والشرج في مستشفى CMC الأهلي، شارع كويه، أربيل. يفتح نموذج الحجز مع تحديد هذه الخدمة مسبقاً.",
    whatsappPrefill:
      "مرحباً عيادة د. هەرمان، أود طلب موعد استشارة لمشاكل المستقيم والشرج (عبر الدليل).",
    schemaConditionName: "Hemorrhoids",
    schemaConditionAlt: ["Anal fissure", "Anal fistula", "Pilonidal disease", "مایەسیری", "ناسور"],
    schemaProcedureName: "Hemorrhoid and anal surgery",
    schemaProcedureDescription:
      "Conventional and laser treatment of hemorrhoids, anal fissure, anal fistula and pilonidal disease, selected individually after clinical examination, with wound-care and follow-up instructions.",
    schemaBodyLocation: "Rectum and anus",
  },
};

const HERNIA: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "Hernia Repair: Open & Laparoscopic (Keyhole) Surgery in Erbil | Dr. Harman",
    metaDescription:
      "Inguinal, umbilical, femoral and incisional hernia repair — open mesh and laparoscopic (keyhole) surgery at CMC Hospital, Koya St, Erbil with Dr. Harman Saber Nanekeli (FICMS-GS, FICS). Assessment first; the technique is tailored to your hernia.",
    keywords: [
      "hernia repair Erbil",
      "inguinal hernia surgery Erbil",
      "laparoscopic hernia Erbil",
      "umbilical hernia Erbil",
      "hernia mesh Erbil",
    ],
    eyebrow: "Hernia Surgery · Patient Guide",
    h1: "Hernia Repair — Open & Laparoscopic (Keyhole) Surgery in Erbil",
    lead:
      "A hernia is a weakness or gap in the abdominal wall or groin through which fat or bowel pushes forward, forming a lump that often appears when you stand or strain. Hernias do not repair themselves — but not every hernia needs surgery today. Examination identifies the type, the urgency, and the repair (open or laparoscopic) that suits you.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · Senior Specialist in General & Laparoscopic Surgery",
    overviewTitle: "What is a hernia?",
    overview: [
      "A hernia is a defect — a weak point or a true gap — in the muscle wall of the abdomen or groin. Fat, or a loop of bowel, pushes through it and forms a soft lump under the skin. It typically grows when you stand, cough or strain, and settles when you lie down.",
      "The common types are groin (inguinal) hernias — the most frequent, especially in men — umbilical hernias around the navel, femoral hernias (more common in women), incisional hernias after previous abdominal surgery, and other abdominal wall hernias. A hiatal ('stomach') hernia is a different condition inside the chest and is managed on its own pathway.",
      "Left alone, a hernia tends to stay the same or slowly enlarge; the wall gap does not close by itself. The reason to treat is risk as well as symptoms: a hernia can suddenly trap bowel (obstruction or strangulation), and that is a surgical emergency.",
    ],
    symptomsTitle: "When a consultation is worth booking",
    symptomsLead: "Consider an assessment if one or more of these apply:",
    symptoms: [
      "A lump in the groin, around the navel or along a previous surgical scar — even if it goes back when you lie down.",
      "Dragging, heaviness or pain at the lump with standing, coughing, sneezing or lifting.",
      "A lump that used to shrink when lying down but now stays out, or has grown noticeably.",
      "A previous hernia repair with a bulge returning in the same area.",
      "Burning or pressure after meals with regurgitation (possible hiatal hernia — assessed on its own pathway), or uncertainty about any lump.",
    ],
    redFlagsTitle: "Urgent symptoms — seek emergency care",
    redFlagsLead: "Groin and abdominal wall hernias are usually planned conditions — but treat these as emergencies:",
    redFlags: [
      "A lump that suddenly becomes hard and painful and cannot be pushed back in.",
      "Severe pain at the lump with nausea or vomiting, abdominal swelling, or inability to pass stool or wind.",
      "Redness, darkening or blistering of the skin over the lump, or extreme tenderness.",
      "A groin lump with sudden testicular pain or swelling (this too needs same-day assessment).",
      "Fever or a racing heartbeat alongside worsening lump pain.",
    ],
    redFlagsAction:
      "A strangulated hernia — trapped bowel whose blood supply is cut off — is a surgical emergency where hours matter. Go to the hospital emergency department now; do not wait for clinic hours or WhatsApp replies, and do not repeatedly force the lump back.",
    optionsTitle: "Care pathway: assessment first, technique tailored to you",
    optionsLead:
      "Surgery is the only definitive repair of an abdominal wall hernia — belts and trusses ease symptoms but do not cure the gap. The right technique depends on the site, size, whether it is bilateral or recurrent, and your health:",
    options: [
      {
        title: "1. History, examination & ultrasound when needed",
        body: "The examination usually identifies the hernia. Ultrasound helps when the lump is small or uncertain, when a femoral hernia is possible, or to compare the other side. Your cough, constipation, urinary or smoking history — drivers of recurrence — are reviewed too.",
      },
      {
        title: "2. Open mesh repair (e.g. Lichtenstein)",
        body: "The most common operation for a groin hernia: the gap is reinforced with mesh under local, regional or general anaesthesia as a tension-free repair with a long evidence base. What mesh means for you — including the small risk of chronic discomfort or a repair you can feel — is discussed openly before consent. We usually perform hernia repair — both open and laparoscopic — using the best available quality mesh, according to international standards.",
      },
      {
        title: "3. Laparoscopic (keyhole) repair — TEP/TAPP",
        body: "For bilateral or recurrent groin hernias and selected umbilical/abdominal wall hernias: the repair is done through small ports behind the muscle wall, with less early pain and a faster return to work for many patients. It requires general anaesthesia and real laparoscopic experience — a core part of Dr. Harman's practice.",
      },
      {
        title: "4. Tissue (non-mesh) repair & emergency situations",
        body: "Shouldice-type suture repairs suit selected patients (young, small hernias, sport, informed preference or mesh concerns). In an emergency — strangulated or obstructed bowel — saving the bowel comes first; mesh is avoided in contaminated fields and the repair may be staged. The plan is explained at consent: benefits, wound care, recovery and recurrence compared openly.",
      },
    ],
    prepareTitle: "What to bring & how to prepare",
    prepareLead: "For your first CMC hernia visit:",
    prepare: [
      "A short history of the lump: when it appeared, how it changed, and what makes it ache or bulge.",
      "Your medicines — especially blood-thinning medicines — and any previous abdominal or groin surgery reports.",
      "Problems that drive hernias — long-standing cough, constipation, difficulty passing urine, smoking — so the cause can be treated too.",
      "Your top questions about mesh, pain relief, recovery time, return to work or sport, and recurrence.",
    ],
    faqTitle: "Hernia questions patients ask",
    faqs: [
      {
        q: "Can a hernia heal or be repaired without surgery?",
        a: "The wall gap does not close on its own, so only surgery repairs it definitively. For a small, minimally troublesome groin hernia, watching safely is sometimes reasonable after assessment; belts and trusses can support symptoms in patients unfit for surgery — they are not a cure. Non-surgical 'shrinking' claims are not evidence-based.",
      },
      {
        q: "Open or laparoscopic — which is better?",
        a: "Neither is better for every hernia. Laparoscopic repair often suits bilateral, recurrent or selected abdominal wall hernias better (faster early recovery); open mesh repair is an excellent, well-proven choice for most first-time groin hernias. The honest match depends on examination findings and your health — the right procedure for your hernia beats the newest one.",
      },
      {
        q: "Is mesh safe? Will I feel it?",
        a: "Mesh reinforcement is the global standard and most patients have no long-term problem with it. A minority feel the mesh or develop chronic discomfort — a real but small risk that is discussed openly before consent, and non-mesh options exist for selected cases. We usually perform hernia repair — both open and laparoscopic — using the best available quality mesh, according to international standards.",
      },
      {
        q: "How is recovery? When can I work and exercise again?",
        a: "Most groin repairs go home the same day; walking starts immediately. Desk work is often possible within days; lifting and sport are usually limited for several weeks, tailored to the repair and your job. Written guidance is given, and heavy-lifting timelines are discussed individually.",
      },
      {
        q: "Can the hernia come back after repair?",
        a: "Recurrence risk exists with every technique — lower with mesh, and lower still when cough, constipation and straining are treated. Expected recurrence is discussed openly at consent; a recurrent hernia can be repaired again, often laparoscopically.",
      },
      {
        q: "What is a strangulated hernia?",
        a: "It is when trapped bowel or fat has its blood supply cut off inside the hernia: a hard, very painful lump with nausea or vomiting that does not go back. It is a surgical emergency — go to the hospital immediately; the operation cannot wait for clinic hours.",
      },
    ],
    ctaTitle: "Book an honest assessment",
    ctaBody:
      "Request a hernia consultation at CMC Private Hospital, Koya Street, Erbil. The booking form opens with this service preselected.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request a hernia consultation appointment (via the hernia guide).",
    schemaConditionName: "Hernia",
    schemaConditionAlt: ["Inguinal hernia", "Umbilical hernia", "Femoral hernia", "Incisional hernia", "فتق", "فتقی سەرمیزەلان", "فتقی ناوک"],
    schemaProcedureName: "Hernia repair surgery",
    schemaProcedureDescription:
      "Open mesh, laparoscopic (TEP/TAPP) and tissue suture repair of groin and abdominal wall hernias, selected individually after clinical examination, with wound-care, activity and follow-up instructions.",
    schemaBodyLocation: "Abdominal wall and groin",
  },
  ku: {
    metaTitle: "چارەسەری فتق، بە شێوازی ئاسایی و بە نازوور (لاپرۆسکۆپ) | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "فتقی سەرمیزەلان، فتقی ناوک، فتقی نەشتەرگەری — چارەسەری بە مێش (شەبەکە) و بە نازوور (لاپرۆسکۆپ) لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر لەگەڵ د. هەرمان صابر نانەکەلی (FICMS-GS، FICS). سەرەتا هەڵسەنگاندن؛ شێوازی چارەسەر بەپێی فتقەکەت دیار دەکرێت.",
    keywords: [
      "چارەسەری فتق هەولێر",
      "فتقی سەرمیزەلان هەولێر",
      "نەشتەرگەری فتق بە نازوور هەولێر",
      "فتقی ناوک هەولێر",
      "مێش و شەبەکەی فتق هەولێر",
    ],
    eyebrow: "نەشتەرگەری فتق · رێنمایی نەخۆش",
    h1: "چارەسەری فتق — بە شێوازی ئاسایی و بە نازوور (لاپرۆسکۆپ)",
    lead:
      "فتق ئەوەیە کە بۆشاییەک یان لاکێشەیەک لە دیواری شیکم یان ژێر راندا هەبێت و چەوری یان بەشێک لە ئەستەر بەهۆی ئەوەوە دەردەپەڕێتە دەرەوە و گرێیەک دروست دەکات کە زۆرجار کاتی وەستان یان زەبر دەردەکەوێت. فتق بەخۆی چاک نابێت — بەڵام هەموو فتقێک ئەمڕۆ پێویستی بە نەشتەرگەری نییە. پیشانە جۆری فتق، فورسی کار و شێوازی گونجاوی چارەسەر (بە شێوازی کرانەوە یان نازوور) دیار دەکات.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
    overviewTitle: "فتق چییە؟",
    overview: [
      "فتق بۆشاییەکی راستەقینە یان لاکێشەیەکیە لە دیواری ماسولکەی شیکم یان ژێر راندا. چەوری، یان گۆڵێک لە ئەستەر، بەهۆی ئەو بۆشایییەوە دەردەپەڕێت و گرێیەکی نەرم لە ژێر پەستدا دروست دەکات کە زۆرجار کاتی وەستان، کۆکە یان زەبر گەورەتر دەبێت و کاتی نوستن دەچێتەوە.",
      "جۆرە باوەکان: فتقی سەرمیزەلان (ناوچەی نێوان شیکم و ران) کە باوترین جۆرەیە، بەتایبەت لە پیاوان؛ فتقی ناوک لە دەوروبەری ناوک؛ فتقێکی تر نزیک ران کە لە ئافرەتاندا زیاترە؛ فتقی نەشتەرگەری پاش نەشتەرگەری پێشتر لە ناوچەی سک؛ و فتقی سک. فتقی ناوپەنچک جیاوازە و لە ناو سنگدا روودەدات و رێگای چارەسەری جیاوازی هەیە.",
      "بەبێ چارەسەر، فتق زۆرجار هەمان دەمێنێتەوە یان بە هێواشی گەورەتر دەبێت؛ ئەو لاکێشانەی دیوارەکە بەخۆی داخڵ نابێتەوە. هۆکاری چارەسەرکردن تەنها نیشانەکان نین، مەترسیش هەیە: فتق دەتوانێت بەناگەانی بەشێک لە ئەستەر بگرێت (لێکەوت یان خەستن)، کە ئەوە فریاکەوتنی نەشتەرگەرییە.",
    ],
    symptomsTitle: "کەی سەردانی نۆرینگە بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "گرێ لە ژێر ران، لە دەوروبەری ناوک یان لەسەر برینی نەشتەرگەری پێشتر — تەنانەت ئەگەر کاتی نوستن دەچێتەوە.",
      "کێشان، قورسی یان ئازار لە شوێنی گرێکە کاتی وەستان، کۆکە، پێکەنین یان زەبر.",
      "گرێیەک کە پێشتر کاتی نوستن دەچوویەوە بەڵام ئێستا دەمێنێتەوە، یان بە شێوەیەکی سەرەکی گەورە بووە.",
      "فتقی پێشتر چارەسەرکراوە و دووبارە دەرپەڕیویەک لە هەمان شوێن دەردەکەوێت.",
      "سووزان یان فشار لەسەر سینگ دوای خواردن لەگەڵ گەڕانەوەی ترشەلۆکی گەدە (لەوانەیە فتقی ناوپەنچک بێت — بە رێگایەکی جیاواز هەڵسەنگاندن دەکرێت)، یان دڵنیانەبوون لە هەر گرێیەک.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — یەکسەر بڕۆ بۆ فریاکەوتنی",
    redFlagsLead: "فتقی سەرمیزەلان و فتقی دیواری شیکم بەزۆری بە پلان چارەسەر دەکرێن — بەڵام ئەمانە وەک فریاکەوتنی وەربگریت:",
    redFlags: [
      "گرێیەک کە بەناگەانی توند و ئازاردار دەبێت و ناتوانرێت بخرێتەوە.",
      "ئازاری توند لە شوێنی گرێکە لەگەڵ دڵتێکچوون یان رشانەوە، وشکبوونی شیکم، یان نەتوانینی جوڵە یان باد.",
      "سووربوونەوە، رەشبوونە یان تاپووشەی پەست لەسەر گرێکە، یان ئازاری زۆری لێهاتوو.",
      "گرێیەکی ژێر ران لەگەڵ ئازار یان وشکبوونی ناگەانی هێلکەسک (ئەوەش پێویستی بە هەڵسەنگاندنی هەمان رۆژ هەیە).",
      "تا یان خێرایی لێدانی دڵ لەگەڵ زیادبوونی ئازاری گرێکە.",
    ],
    redFlagsAction:
      "فتقی خەستراو (Strangulated) — ئەستەری خەستراو کە خوێنگەیانی لەبەرچووە — فریاکەوتنی نەشتەرگەرییە کە کاتژمێر گرنگن: یەکسەر بڕۆ بۆ بەشی فریاکەوتنی نەخۆشخانە؛ چاوەڕێی کاتی نۆرینگە یان وەڵامی واتساپ مەکە، و زۆرجار مەیگەزێنەوە بۆ خستنەوەی گرێکە.",
    optionsTitle: "رێڕەوی چارەسەر: سەرەتا هەڵسەنگاندن، پاشان شێوازی گونجاو",
    optionsLead:
      "نەشتەرگەری تەنها چارەسەری راستەقینەی فتقی دیواری شیکمە — بەستنی پشتوێنی نیشانەکان کەم دەکاتەوە بەڵام بۆشایییەکە چاک ناکات. شێوازی گونجاو بەپێی شوێن، قەبارە، دوو لا بوون یان دووبارەبوونەوە و دۆخی تەندروستیت دیار دەکرێت:",
    options: [
      {
        title: "١. مێژوو، پیشانە و سۆنار کاتێک پێویست بوو",
        body: "پیشانەکە بەزۆری جۆری فتقەکە دیار دەکات. سۆنار کاتێک یارمەتیدەرە کە گرێکە بچووک یان نادیار بێت، یان لەوانەیە فتقێکی نزیک ران بێت، یان بۆ بەراوردکردنی لاکەی تر. مێژووی کۆکە، قەبووکردن، کێشەی بەڵگەکردن یان جگەرەکێشان — هۆکارەکانی دووبارەبوونەوە — لەگەڵدا هەڵسەنگاندن دەکرێن.",
      },
      {
        title: "٢. چارەسەری بە شێوازی کرانەوە بە مێش/شەبەکە (Lichtenstein)",
        body: "باوترین نەشتەرگەری بۆ فتقی سەرمیزەلان: بۆشایییەکە بە مێش بە بێ دەستنیشانی زەبر (Tension-free) بەهۆی بێهوشی لوکاڵ، نائۆسی یان گشتی بەرز دەکرێتەوە، بە بنەمایەکی زۆر باڵا. ئەوەی مێش بۆت بەدەڵت — لەوانەیە ئازاری درێژخایەنی کەم یان هەستکردن بە مێشەکە — پێش دادەنرێتەوە بە روونی باس دەکرێت. ئێمە چارەسەری فتق زۆرجار بە باوترین مێش (شەبەکە)ی بەکوالیتی ئەنجام دەدەین، بەپێی پێوەنەکانی نێودەوڵەتی — هەم بۆ نەشتەرگەری بە شێوازی کرانەوە و هەم بۆ چارەسەری نازوور.",
      },
      {
        title: "٣. چارەسەری بە نازوور (لاپرۆسکۆپ) — TEP/TAPP",
        body: "بۆ فتقی دوو یان چەند ژێر ران یان دووبارەبوونەوە و هەندێک فتقی ناوک/سک: چارەسەر بە چەند کونێکی بچووک لە پشتی ماسولکەکەوە ئەنجام دەدرێت، بە ئازاری کەمتری سەرەتا و گەڕانەوەی خێراتر بۆ کار بۆ زۆربەی نەخۆشەکان. پێویستی بە بێهوشی گشتییە و پێویستی بە ئەزموونی راستەقینەی نازوورە — لە کاری رۆژانەی د. هەرماندایە.",
      },
      {
        title: "٤. چارەسەری بەبێ مێش و دۆخی فریاکەوتنی",
        body: "چارەسەری دەورکردنەوە بە دەست (Shouldice) بۆ هەندێک نەخۆشی هەڵبژێردراو (گەنج، فتقی بچووک، وەرزش، هەڵبژاردنی زانیاری یان نیگەرانی دەربارەی مێش) گونجاوە. لە فریاکەوتنیدا — ئەستەری خەستراو یان گیراو — رزگارکردنی ئەستەر سەرەتایە: مێش لە شوێنی پیسدا نایەکرێت و لەوانەیە چارەسەر بە دوو هەنگام ئەنجام بدرێت. پلانەکە لە کاتی دادەنرێتەوە روون دەکرێتەوە: سوودەکان، چاودێری برین، چاکبوونەوە و مەترسی دووبارەبوونەوە بە روونی بەراورد دەکرێن.",
      },
    ],
    prepareTitle: "چی بەگەڵ ببهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ یەکەم سەردانی فتق لە CMC:",
    prepare: [
      "کورتەیەک لە مێژووی گرێکە: کەی دەردەکەوت، چۆن گۆڕیوە، و چی دەیخاتە ئازار یان دەیخاتە دەرەوە.",
      "دەرمانەکانت — بەتایبەت دەرمانەکانی تەنککەرەوەی خوێن — و راپۆرتی نەشتەرگەری پێشتری شیکم یان ژێر ران، ئەگەر هەبووە.",
      "ئەو کێشانەی هۆکاری فتقن — کۆکەی درێژخایەن، قەبووکردن، ئاستەنگی لە بەڵگەکردن، جگەرەکێشان — تا ئەو هۆکارانەش چارەسەر بکرێن.",
      "سەرەکییەکانت دەربارەی مێش، کەمکردنەوەی ئازار، ماوەی چاکبوونەوە، گەڕانەوە بۆ کار/وەرزش و دووبارەبوونەوە.",
    ],
    faqTitle: "پرسیارەکانی نەخۆش دەربارەی فتق",
    faqs: [
      {
        q: "ئایا فتق بەبێ نەشتەرگەری چاک دەبێت؟",
        a: "ئەو لاکێشانەی دیوارەکە بەخۆی داخڵ نابێتەوە، بۆیە تەنها نەشتەرگەری چارەسەری راستەقینەیە. بۆ فتقێکی بچووکی ژێر ران کە کەم کێشە دروست دەکات، چاوەڕێکردنی ئاسایی لە دوای هەڵسەنگاندن هەندێک جار گونجاوە؛ بەستنی پشتوێنی بۆ ئەو نەخۆشانەی توانای نەشتەرگەریان نییە یارمەتیدەرە — بەڵام چارەسەر نییە. وادانەکانی دەربارەی «کەمکردنەوەی فتق بەبێ نەشتەرگەری» پشتگیری زانیارییان نییە.",
      },
      {
        q: "بە شێوازی کرانەوە یان نازوور — کام باشترە؟",
        a: "هیچیان بۆ هەموو فتقێک باشتر نییە. چارەسەری نازوور زۆرجار بۆ فتقی دوو لا یان دووبارەبوونەوە و هەندێک فتقی دیواری شیکم گونجاوترە (چاکبوونەوەی خێرای سەرەتا)؛ چارەسەری بە شێوازی کرانەوە بە مێش هەڵبژاردنێکی نایاب و پشتگیریبە شێوازی کرانەوە بۆ زۆربەی فتقی یەکەمجاری ژێر ران. گونجاوبوونی راستەقینە بەپێی ئەنجامی پیشانە و تەندروستیت دیار دەبێت — شێوازی گونجاو بۆ فتقەکەت باشترە لە نووترین شێواز.",
      },
      {
        q: "ئایا مێش ئاساییە؟ ئەی هەست بەو دەکەم؟",
        a: "بەرزکردنەوە بە مێش ئاساییی نێودەوڵەتییە و زۆربەی نەخۆشان هیچ کێشەیەکی درێژمەودەتیان لەگەڵ نییە. کەمێک لە نەخۆشان هەست بە مێشەکە دەکەن یان ئازاری درێژخایەنیان دروست دەبێت — مەترسییەکی راستەقینەی بچووک کە پێش دادەنرێتەوە بە روونی باس دەکرێت، و بۆ هەندێک دۆخ هەڵبژاردنی بەبێ مێش هەیە. چارەسەری فتق زۆرجار بە باوترین مێش (شەبەکە)ی بەکوالیتی بەپێی پێوەنەکانی نێودەوڵەتی ئەنجام دەدرێت — هەم بۆ شێوازی کرانەوە و هەم بۆ نازوور.",
      },
      {
        q: "چاکبوونەوە چۆنە؟ کەی دەتوانم بگەڕێمەوە بۆ کار و وەرزش؟",
        a: "زۆربەی چارەسەری ژێر ران هەمان رۆژ دەچێتەوە ماڵەوە؛ پیاسپەران هەر سەرەتا دەستپێدەکات. کاری دانیشتوو زۆرجار لە چەند رۆژێکدا گونجاوە؛ زەبر و وەرزش زۆرجار بۆ چەند هەفتەیەک سنووردار دەکرێن، بەپێی شێوازی چارەسەر و کارەکەت. رێنمایی نووسراو دەدرێت، و ماوەی زەبری قورس بە تایبەتی باس دەکرێت.",
      },
      {
        q: "ئایا فتق دووبارە دەبێتەوە؟",
        a: "مەترسی دووبارەبوونەوە لە هەموو شێوازێکدا هەیە — بە مێش کەمترە، و کاتێک کۆکە، قەبووکردن و زەبر چارەسەر بکرێن کەمتریش دەبێت. ئەو مەترسییە لە کاتی دادەنرێتەوە بە روونی باس دەکرێت؛ فتقی دووبارەبووەوەش دەکرێت دووبارە چارەسەر بکرێت، زۆرجار بە نازوور.",
      },
      {
        q: "فتقی خەستراو (Strangulated) چییە؟",
        a: "کاتێک ئەستەر یان چەوری خەستراو لە ناو فتقەکەدا خوێنگەیانی لەبەردەچێت: گرێیەکی توند و زۆر ئازاردار لەگەڵ دڵتێکچوون یان رشانەوە کە ناکرێتەوە. ئەوە فریاکەوتنی نەشتەرگەرییە — یەکسەر بڕۆ بۆ نەخۆشخانە؛ نەشتەرگەرییەکە ناتوانێت چاوەڕێی کاتی نۆرینگە بکات.",
      },
    ],
    ctaTitle: "هەڵسەنگاندنی راستەقینە بکە",
    ctaBody:
      "داواکردنی نۆرەی فتق لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر. فۆڕمی نۆرە بە هەڵبژاردنی ئەم خزمەتگوزارییە دەکرێتەوە.",
    whatsappPrefill: "سڵاو نۆرینگەی د. هەرمان، دەمەوێت نۆرەیەکی هەڵسەنگاندنی فتق داوا بکەم (بە هۆی رێنمایی فتق).",
    schemaConditionName: "Hernia",
    schemaConditionAlt: ["Inguinal hernia", "Umbilical hernia", "Femoral hernia", "Incisional hernia", "فتق", "فتقی سەرمیزەلان", "فتقی ناوک"],
    schemaProcedureName: "Hernia repair surgery",
    schemaProcedureDescription:
      "Open mesh, laparoscopic (TEP/TAPP) and tissue suture repair of groin and abdominal wall hernias, selected individually after clinical examination, with wound-care, activity and follow-up instructions.",
    schemaBodyLocation: "Abdominal wall and groin",
  },
  ar: {
    metaTitle: "إصلاح الفتوق: الجراحة المفتوحة وبالمنظار في أربيل | د. هرمان",
    metaDescription:
      "إصلاح الفتق الإربي والسرّي والفخذي والندبي — الجراحة بالشبك وبالمنظار في مستشفى CMC، شارع كويه، أربيل مع د. هرمان صابر نانكلي (FICMS-GS، FICS). الفحص أولاً؛ تُختار التقنية وفق حالتك.",
    keywords: [
      "إصلاح الفتق أربيل",
      "جراحة الفتق الإربي أربيل",
      "الفتق بالمنظار أربيل",
      "الفتق السرّي أربيل",
      "شبك الفتق أربيل",
    ],
    eyebrow: "جراحة الفتوق · دليل المريض",
    h1: "إصلاح الفتوق — الجراحة المفتوحة وبالمنظار في أربيل",
    lead:
      "الفتق ضعف أو فجوة في جدار البطن أو الفخذ يبرز عبرها دهون أو أمعاء على شكل انتفاخ يظهر غالباً عند الوقوف أو التحمّل. الفتوق لا تلتئم من تلقاء نفسها — لكن ليس كل فتق يحتاج جراحة اليوم. الفحص يحدد النوع والإلحاح والتقنية المناسبة (مفتوحة أو بالمنظار).",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · أخصائي أول في الجراحة العامة والجراحة بالمنظار",
    overviewTitle: "ما هو الفتق؟",
    overview: [
      "الفتق عيب — نقطة ضعف أو فجوة حقيقية — في عضلة جدار البطن أو منطقة الفخذ. تبرز عبرها دهون أو حلقة من الأمعاء مكوّنة انتفاخاً ليناً تحت الجلد يكبر عادةً عند الوقوف أو السعال أو التحمّل ويستقر عند الاستلقاء.",
      "الأنواع الشائعة: الفتق الإربي (في منطقة الفخذ) وهو الأشيع خاصةً عند الرجال، والفتق السرّي حول السرة، والفتق الفخذي (أكثر عند النساء)، والفتق الندبي بعد جراحات البطن السابقة، وفتوق جدار البطن الأخرى. أما الفتق الحجابي (فتق المعدة) فحالة مختلفة داخل الصدر وتُعالج بمسار مختلف.",
      "إذا ترك الفتق فإما أن يبقى كما هو أو يتضخم ببطء؛ الفجوة في الجدار لا تلتئم من تلقاء نفسها. سبب العلاج هو المخاطر أيضاً وليس الأعراض فقط: قد يحبس الفتق أمعاءً فجأة (انغلاق أو اختناق)، وهذه حالة طارئة جراحية.",
    ],
    symptomsTitle: "متى يستحق الحجز استشارة؟",
    symptomsLead: "فكّر في الفحص إذا كان واحداً أو أكثر مما يلي ينطبق عليك:",
    symptoms: [
      "انتفاخ في الفخذ أو حول السرة أو على أثر جرح جراحة سابقة — حتى لو كان يعود عند الاستلقاء.",
      "شعور بالشدّ أو الثقل أو الألم عند الانتفاخ مع الوقوف أو السعال أو العطس أو رفع الأثقال.",
      "انتفاخ كان يصغر عند الاستلقاء لكنه يبقى الآن بارزاً أو كبر بشكل ملحوظ.",
      "إصلاح فتق سابق مع عودة انتفاخ في المنطقة نفسها.",
      "حرقة أو ضغط بعد الأكل مع ارتجاع (قد يكون فتقاً حجابياً — يُقيَّم بمسار خاص)، أو التشكّك في أي انتفاخ.",
    ],
    redFlagsTitle: "علامات تستدعي الطوارئ",
    redFlagsLead: "فتوق الفخذ وجدار البطن تُعالج غالباً بجراحة مخططة — لكن عامل هذه العلامات على أنها طوارئ:",
    redFlags: [
      "انتفاخ يصبح فجأة صلباً ومؤلماً ولا يمكن إعادته إلى مكانه.",
      "ألم شديد عند الانتفاخ مع غثيان أو قيء، أو انتفاخ البطن، أو عدم القدرة على إخراج الغاز أو البراز.",
      "احمرار أو اسمرار أو تقرّح الجلد فوق الانتفاخ، أو ألم شديد عند اللمس.",
      "انتفاخ في الفخذ مع ألم أو تورّم مفاجئ في الخصية (يحتاج أيضاً تقييماً في اليوم نفسه).",
      "حمّى أو تسارع ضربات القلب مع تزايد ألم الانتفاخ.",
    ],
    redFlagsAction:
      "الفتق المختنق — أمعاء محبوسة يُقطع عنها الدم — حالة طارئة جراحية تُعدّ فيها الساعات بالدقائق. اذهب إلى قسم الطوارئ في المستشفى الآن؛ لا تنتظر موعد العيادة أو ردّ واتساب، ولا تُعد الانتفاخ إلى الداخل بالقوة مراراً.",
    optionsTitle: "مسار العلاج: الفحص أولاً، والتقنية وفق حالتك",
    optionsLead:
      "الجراحة هي الإصلاح الوحيد الحاسم لفتق جدار البطن — الأحزمة والدعامات تُخفّف الأعراض ولا تُصلح الفجوة. تعتمد التقنية المناسبة على المكان والحجم وكون الفتق ثنائياً أو عائداً وعلى صحتك:",
    options: [
      {
        title: "١. التاريخ المرضي والفحص والسونار عند الحاجة",
        body: "يحدد الفحص عادةً نوع الفتق. يساعد السونار عندما يكون الانتفاخ صغيراً أو غير مؤكد، أو عند احتمال فتق فخذي، أو للمقارنة مع الجانب الآخر. تُراجع أيضاً أسباب السعال والإمساك وصعوبة التبول والتدخين — محرّكات العود.",
      },
      {
        title: "٢. الإصلاح المفتوح بالشبك (مثل Lichtenstein)",
        body: "العملية الأكثر شيوعاً لفتق الفخذ: تُعزَّز الفجوة بالشبك تحت تخدير موضعي أو إقليمي أو عام، بإصلاح بلا شدّ (Tension-free) وسجلّ أدلة طويل. ما يعنيه الشبك لك — بما في ذلك خطر الألم المزمن الصغير أو الشعور بالإصلاح — يُناقش بوضوح قبل الموافقة. نقوم عادةً بإصلاح الفتق — المفتوح وبالمنظار — باستخدام أفضل شبك متاح الجودة، وفقاً للمعايير الدولية.",
      },
      {
        title: "٣. الإصلاح بالمنظار — TEP/TAPP",
        body: "للفتق الثنائي أو العائد في الفخذ وبعض فتوق السرّي وجدار البطن: الإصلاح يتم عبر منافذ صغيرة خلف العضلة، بألم أقل في البداية وعودة أسرع للعمل لكثير من المرضى. يتطلب تخديراً عاماً وخبرة منظار حقيقية — وهو جزء أساسي من ممارسة د. هرمان.",
      },
      {
        title: "٤. الإصلاح بدون شبك وفي حالات الطوارئ",
        body: "إصلاحات الغرز (مثل Shouldice) تناسب حالات مختارة (شباب، فتق صغير، رياضة، تفضيل مستنير أو تحفّظ على الشبك). في الطوارئ — أمعاء مختنقة أو محبوسة — إنقاذ الأمعاء يأتي أولاً؛ يُتجنّب الشبك في الحقول الملوّثة وقد يكون الإصلاح على مراحل. يُشرح الخطة عند الموافقة: الفوائد والعناية بالجرح والتعافي وخطر العود تُقارن بوضوح.",
      },
    ],
    prepareTitle: "ماذا تحضر وكيف تستعد؟",
    prepareLead: "لزيارتك الأولى للفتق في CMC:",
    prepare: [
      "ملخص تاريخ الانتفاخ: متى ظهر، وكيف تغيّر، ومتى يؤلم أو يبرز.",
      "أدويةك — خاصة مميعات الدم — وتقارير جراحات البطن أو الفخذ السابقة إن وُجدت.",
      "المساهمات المسببة — السعال المزمن، الإمساك، صعوبة التبول، التدخين — لتُعالج هي أيضاً.",
      "أهم أسئلتك عن الشبك، تسكين الألم، مدة التعافي، العودة للعمل أو الرياضة، وخطر العود.",
    ],
    faqTitle: "أسئلة المرضى عن الفتوق",
    faqs: [
      {
        q: "هل يلتئم الفتق بدون جراحة؟",
        a: "الفجوة في الجدار لا تلتئم من تلقاء نفسها، لذا الجراحة وحدها هي الإصلاح الحاسم. لفتق فخذي صغير قليل الأعراض، أحياناً يكون المراقبة الآمنة معقولة بعد التقييم؛ الأحزمة والدعامات تُخفّف الأعراض لمرضى غير صالحين للجراحة — وهي ليست علاجاً. ادّعاءات «تصغير» الفتق بدون جراحة لا تستند إلى أدلة.",
      },
      {
        q: "المفتوح أم بالمنظار — أيهما أفضل؟",
        a: "لا أحد منهما أفضل لكل فتق. الإصلاح بالمنظار غالباً أنسب للفتق الثنائي أو العائد وبعض فتوق جدار البطن (تعافٍ أبكر أسرع)؛ والإصلاح المفتوح بالشبك خيار ممتاز ومثبَت لأغلب فتوق الفخذ الأولى. المطابقة الصادقة تعتمد على نتائج الفحص وصحتك — الإصلاح المناسب لفتقك أفضل من أحدث تقنية.",
      },
      {
        q: "هل الشبك آمن؟ وهل سأشعر به؟",
        a: "تعزيز الشبك هو المعيار العالمي ومعظم المرضى لا يعانون منه مشكلة طويلة الأمد. أقلية تشعر بالشبك أو تصاب بألم مزمن — خطر حقيقي صغير يُناقش بوضوح قبل الموافقة، وخيارات بدون شبك متاحة لحالات مختارة. نقوم عادةً بإصلاح الفتق — المفتوح وبالمنظار — باستخدام أفضل شبك متاح الجودة، وفقاً للمعايير الدولية.",
      },
      {
        q: "كيف يكون التعافي؟ متى أعود للعمل والرياضة؟",
        a: "معظم إصلاحات الفخذ تعود للمنزل في اليوم نفسه؛ المشي يبدأ فوراً. العمل المكتبي غالباً ممكن خلال أيام؛ الرفع والرياضة تُقيَّد عادةً لأسابيع، وفق الإصلاح وعملك. تُعطى إرشادات مكتوبة، ومدة الرفع الثقيل تُناقش بشكل فردي.",
      },
      {
        q: "هل يمكن أن يعود الفتق بعد الإصلاح؟",
        a: "خطر العود موجود مع كل تقنية — أقل مع الشبك، وأقل عند علاج السعال والإمساك والتحمّل. يُناقش خطر العود المتوقع بوضوح عند الموافقة؛ ويمكن إصلاح الفتق العائد مرة أخرى، غالباً بالمنظار.",
      },
      {
        q: "ما هو الفتق المختنق؟",
        a: "هو انحباس أمعاء أو دهون داخل الفتق مع انقطاع ترويته: انتفاخ صلب ومؤلم جداً مع غثيان أو قيء لا يعود إلى مكانه. حالة طارئة جراحية — اذهب إلى المستشفى فوراً؛ العملية لا تحتمل انتظار موعد العيادة.",
      },
    ],
    ctaTitle: "احجز تقييماً صادقاً",
    ctaBody:
      "اطلب استشارة للفتق في مستشفى CMC الأهلي، شارع كويه، أربيل. يفتح نموذج الحجز مع تحديد هذه الخدمة مسبقاً.",
    whatsappPrefill: "مرحباً عيادة د. هرمان، أودّ طلب موعد استشارة للفتق (عبر دليل الفتوق).",
    schemaConditionName: "Hernia",
    schemaConditionAlt: ["Inguinal hernia", "Umbilical hernia", "Femoral hernia", "Incisional hernia", "فتق", "الفتق الإربي", "الفتق السرّي"],
    schemaProcedureName: "Hernia repair surgery",
    schemaProcedureDescription:
      "Open mesh, laparoscopic (TEP/TAPP) and tissue suture repair of groin and abdominal wall hernias, selected individually after clinical examination, with wound-care, activity and follow-up instructions.",
    schemaBodyLocation: "Abdominal wall and groin",
  },
};

const HPB: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "Liver, Pancreas & Bile Duct Surgery (HPB) in Erbil | Dr. Harman",
    metaDescription:
      "Jaundice, bile-duct stones and strictures, gallstones, liver and pancreatic tumours and cysts — assessment, laparoscopic and open HPB surgery at CMC Hospital, Koya St, Erbil with Dr. Harman Saber Nanekeli (FICMS-GS, FICS). Diagnosis first — never guesswork.",
    keywords: [
      "HPB surgery Erbil",
      "bile duct surgery Erbil",
      "pancreas surgery Erbil",
      "liver tumour Erbil",
      "jaundice Erbil",
    ],
    eyebrow: "Liver, Pancreas & Bile Duct Surgery · Patient Guide",
    h1: "Liver, Pancreas & Bile Duct (HPB) Surgery in Erbil",
    lead:
      "The liver, pancreas and bile ducts sit deep in the abdomen and share one drainage system — which is why their problems overlap: pain under the ribs, jaundice, digestion trouble, or a mass found incidentally on a scan. HPB conditions range from gallstones in the bile duct to tumours; the first and most important step is a precise diagnosis, never a rushed operation.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · Senior Specialist in General & Laparoscopic Surgery",
    overviewTitle: "What is HPB surgery about?",
    overview: [
      "The liver makes bile; the bile ducts carry it to the intestine; the pancreas sits behind the stomach and shares that drainage. A stone, stricture or mass anywhere in this system can block the flow — causing pain, jaundice (yellowing), infection, or indigestion.",
      "The spectrum is wide: gallstones and stones in the bile duct (choledocholithiasis), bile-duct strictures (including after earlier surgery), acute and chronic pancreatitis and its complications, pancreatic cysts and tumours, liver tumours (primary or spread from elsewhere), liver cysts and abscesses, and lesions where the bile duct meets the intestine.",
      "An honest note: many findings on scans are benign — cysts and small liver lesions are common and often need review and follow-up, not panic. But jaundice, or a growing mass, is never 'watch and wait' without a proper workup. Complex cancer operations are planned individually and, where a wider team is needed, coordinated transparently — including referral to super-specialized centers when the case requires it.",
    ],
    symptomsTitle: "When to book an HPB assessment",
    symptomsLead: "Consider an assessment if one or more of these apply:",
    symptoms: [
      "Yellowing of the eyes or skin, dark tea-coloured urine, or unusually pale stools — any jaundice deserves prompt review.",
      "Persistent pain under the ribs or upper abdomen, especially pain that reaches the back or wakes you at night.",
      "Unexplained weight loss, loss of appetite, or new persistent indigestion.",
      "Abnormal liver or pancreas enzymes on blood tests, or a mass/cyst/incidental finding on ultrasound, CT or MRI.",
      "Known gallstones now with new pain, fever, or signs of duct blockage; or a history of pancreatitis with ongoing trouble.",
      "New-onset diabetes together with weight loss in an older adult — a signal worth checking the pancreas.",
    ],
    redFlagsTitle: "Urgent symptoms — seek emergency care",
    redFlagsLead: "HPB conditions can become emergencies quickly. Treat these as such:",
    redFlags: [
      "Jaundice with fever, shivering or severe pain (possible infected bile-duct blockage — cholangitis).",
      "Severe, unrelenting upper-abdominal pain, especially with vomiting (possible acute pancreatitis or obstruction).",
      "Vomiting blood, or black tarry stools.",
      "High fever with right-upper-abdominal pain or tenderness.",
      "Drowsiness, confusion or marked weakness alongside jaundice.",
    ],
    redFlagsAction:
      "Jaundice with fever or severe pain is a same-day hospital emergency. Go to the emergency department now; do not wait for clinic hours or WhatsApp replies.",
    optionsTitle: "Care pathway: find the cause, then match the treatment",
    optionsLead:
      "HPB treatment is diagnosis-led — the same symptom can need medication, endoscopy or surgery. The plan follows the findings:",
    options: [
      {
        title: "1. Assessment, blood tests & imaging",
        body: "A careful history and examination, liver and pancreatic enzymes, tumour markers where indicated, and imaging — ultrasound first, then CT or MRI when needed. A scan reports a finding; the diagnosis comes from the full picture, which is why decisions are made in clinic with your reports in front of us.",
      },
      {
        title: "2. Endoscopic treatment (ERCP) when the duct is the problem",
        body: "ERCP clears stones from the bile duct, opens strictures with stents, and takes samples — through the mouth, without an incision. It is often arranged before or alongside surgery, and by the appropriate endoscopy team when needed. When the duct is the problem, ERCP is frequently the first and definitive step.",
      },
      {
        title: "3. Laparoscopic & open HPB surgery",
        body: "Gallbladder removal and bile-duct exploration, drainage of pancreatic fluid collections, liver resection for selected tumours and cysts, and pancreatic surgery for selected tumours or chronic pancreatitis — open or laparoscopic, chosen by the anatomy and the disease. Complex cancer resections are planned individually with honest discussion of risks and benefits, and coordinated with the oncology team and referral centers where the case requires.",
      },
      {
        title: "4. Non-surgical & supportive care",
        body: "Many benign cysts and small lesions are safely monitored rather than cut. Pancreatitis is treated with fluids, nutrition and treating the cause. In cancer care, surgery is one pillar alongside oncology and symptom control. When surgery is not the right answer, we say so plainly.",
      },
    ],
    prepareTitle: "What to bring & how to prepare",
    prepareLead: "For your first CMC HPB visit:",
    prepare: [
      "All reports and scan images/discs (ultrasound, CT, MRI) and recent blood tests — especially liver and pancrease enzymes.",
      "A clear timeline: when the pain or jaundice started, what makes it better or worse, fevers, weight change.",
      "Your medicines — especially blood-thinning medicines — and alcohol and smoking history, honestly; they change the plan.",
      "Your top questions about the finding itself: what it is, what the next test is, and what the treatment options are.",
    ],
    faqTitle: "HPB questions patients ask",
    faqs: [
      {
        q: "A cyst or mass was found on my scan — do I need surgery?",
        a: "Not automatically. Many liver and pancreatic cysts and small lesions are benign and need review, sometimes repeat imaging, and sometimes nothing more. Size, features, growth and blood tests decide. No one should decide on an operation from a report alone — bring it to the assessment.",
      },
      {
        q: "What is jaundice and why is it urgent?",
        a: "Jaundice is yellowing of the eyes and skin from bile pigment backing up — usually because the bile duct is blocked (stone, stricture or mass) or the liver itself is unwell. Painless, progressive jaundice needs fast evaluation; jaundice with fever or severe pain is a same-day emergency.",
      },
      {
        q: "Do stones in the bile duct need ERCP or surgery?",
        a: "Both can be right, and often they are combined. ERCP removes duct stones through an endoscope; surgery removes the gallbladder and can explore the duct when indicated. The sequence is decided after assessment — not by habit.",
      },
      {
        q: "Is pancreatic surgery very big?",
        a: "Yes — pancreatic resections are major operations with real risks, done in selected patients where the expected benefit justifies them. When surgery is recommended, the benefits, risks and alternatives (including non-surgical cancer care) are compared openly at consent. Nothing is sugar-coated.",
      },
      {
        q: "Will I need chemotherapy?",
        a: "It depends entirely on the diagnosis. Benign disease needs none. In cancer, chemotherapy is a team decision alongside surgery and other modalities. We never promise cure — we promise a fast, honest plan and coordination with the oncology team.",
      },
      {
        q: "Can liver tumours be removed?",
        a: "Some can — selected primary tumours and limited deposits — with open or laparoscopic liver resection. Others are better treated with ablation, oncology, or managed on specialized pathways. Selection happens only after proper staging.",
      },
    ],
    ctaTitle: "Book an honest assessment",
    ctaBody:
      "Request an HPB (liver, pancreas, bile duct) consultation at CMC Private Hospital, Koya Street, Erbil. The booking form opens with this service preselected.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request an HPB (liver, pancreas, bile duct) consultation appointment (via the HPB guide).",
    schemaConditionName: "Hepatopancreatobiliary diseases",
    schemaConditionAlt: ["Choledocholithiasis", "Pancreatitis", "Liver tumour", "Pancreatic tumour", "Jaundice", "بۆری زەرداو", "زەردبوونی چاو یان پێست"],
    schemaProcedureName: "HPB surgery (liver, pancreas, bile duct)",
    schemaProcedureDescription:
      "Laparoscopic and open surgery of the liver, pancreas and biliary tract — gallbladder and bile-duct surgery, ERCP coordination, liver resection and pancreatic surgery — selected individually after clinical examination and imaging, with honest risk discussion and team coordination for complex cases.",
    schemaBodyLocation: "Liver, pancreas and biliary tract",
  },
  ku: {
    metaTitle: "نەشتەرگەری جگەر، پانکریاس و بۆری زەرداو (HPB) لە هەولێر | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "زەردبوونی چاو یان پێست، بەرد و تەسکبوونەوەی بۆری زەرداو، بەردی زەرداو، شێرپەنجە و کیسەەکانی جگەر و پانکریاس — هەڵسەنگاندن و نەشتەرگەری بە نازوور و بە شێوازی کرانەوەی HPB لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر لەگەڵ د. هەرمان صابر نانەکەلی (FICMS-GS، FICS). سەرەتا دیاریکردنی راستەقینە.",
    keywords: [
      "نەشتەرگەری جگەر و پانکریاس هەولێر",
      "بۆری زەرداو هەولێر",
      "زەردبوونی چاو هەولێر",
      "شێرپەنجەی جگەر هەولێر",
      "HPB هەولێر",
    ],
    eyebrow: "نەشتەرگەری جگەر، پانکریاس و بۆری زەرداو · رێنمایی نەخۆش",
    h1: "نەشتەرگەری جگەر، پانکریاس و بۆری زەرداو (HPB) لە هەولێر",
    lead:
      "جگەر، پانکریاس و بۆری زەرداو لە قووڵای شیکمدا دانراون و هەموویان لە یەک رێگای دەرچوون هاوبەشن — بۆیە کێشەکانیان لە یەکتردا تێدەکەون: ئازار لە ژێر قاپکەش، زەردبوونی چاو یان پێست، کێشەی ھەرسکردن، یان گرێیەک کە بە هەڕەمەکی لە وێنەدا دەزرێتەوە. نەخۆشییەکانی HPB لە بەردی ناو بۆری زەرداوەوە تا شێرپەنجە دەگەڕێن؛ یەکەم و گرنگترین هەنگاو دیاریکردنی راستەقینەیە، نەک نەشتەرگەری لەستە.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
    overviewTitle: "نەشتەرگەری HPB دەربارەی چییە؟",
    overview: [
      "جگەر زەرداو دروست دەکات؛ بۆری زەرداو دەیباتە ئەستەرەوە؛ پانکریاس لە پشتی گەدەدا دانراوە و لەگەڵ ئەو رێگایە هاوبەتە. بەردێک، تەسکبوونەوە یان گرێیەک لە هەر شوێنێک لەم سیستەمەدا دەتوانێت رێگاکە دابگرێت — کە ئەنجامی ئازار، زەردبوون (زەردبوونی چاو یان پێست)، هەوکردن، یان کێشەی ھەرسکردن دەبێت.",
      "دەورەپێچەکە فراوانە: بەردی زەرداو و بەردی ناو بۆری زەرداو، تەسکبوونەوەی بۆری زەرداو (لەوانەیە پاش نەشتەرگەری پێشتر)، هەوکردنی توند یان درێژخایەنی پانکریاس و لێکەوتەکانی، کیسە و شێرپەنجەی پانکریاس، شێرپەنجەی جگەر (سەرەکی یان گەیشتنی لە شوێنێکی ترەوە)، کیسە و خوێنلێکراوەکانی جگەر، و لێسەرەکانی شوێنی بەرکەوتنی بۆری زەرداو بە ئەستەر.",
      "تێبینی راستەقینە: زۆر دۆزراوەوەکان لە وێنەکاندا چاکن — کیسە و گرێی بچووکی جگەر باون و زۆرجار پێویستیان بە پشکنین و بەدواداچوونە، نەک ترس. بەڵام زەردبوون، یان گرێیەکی گەورەبووەوە، هەرگیز «چاوەڕێ بکە» نییە بەبێ هەڵسەنگاندنی رێکخراو. نەشتەرگەرییە گەورەکانی شێرپەنجە بە تایبەتی پلان دەکرێن و کاتێک پێویستی بە تیمێکی بەرچاو بوو، هاوکارییەکە بە روونی ئەنجام دەدرێت — لەوانەیە ئاگادارکردنەوەی ناوەندی پسپۆرتریش تێبگایە.",
    ],
    symptomsTitle: "کەی سەردانی هەڵسەنگاندنی HPB بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "زەردبوونی چاو یان پێست، میزی رەنگ تۆخ یان پیسایی رەنگ کال — هەموو زەردبوونێک پێویستی بە پشکنینی خێرا هەیە.",
      "ئازاری بەردەوام لە ژێر قاپکەش یان سەرەوەی شیکم، بەتایبەت ئازارێک کە بۆ پشت دەگات یان شەو تۆ دەهێنێتەوە.",
      "کەمبوونەوەی وزنی روونکراوە، لەدەستدانی ئارەزووی خواردن، یان کێشەی ھەرسکردنی بەردەوامی نوێ.",
      "ئەنزایمە گونجاو نەبوونی جگەر یان پانکریاس لە تاقیگەی خوێندا، یان گرێ/کیسەێک کە لە سۆنار، CT یان MRIدا دەزرێتەوە.",
      "بەردی زەرداوت پێشتر دیاریکراوە و ئێستا ئازاری نوێ، تا، یان نیشانەی گیرانی بۆری زەرداو هەیە؛ یان مێژووی هەوکردنی پانکریاس لەگەڵ کێشەی بەردەوام.",
      "شەکرەی نوێی دەستپێکراو لەگەڵ کەمبوونەوەی وزن لە تەمەنی پێشچوودا — ئاماژەیەکە کە پانکریاس پێویستی بە پشکنینی هەیە.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — یەکسەر بڕۆ بۆ فریاکەوتنی",
    redFlagsLead: "نەخۆشییەکانی HPB دەتوانن بە خێرایی فریاکەوتنی بن. ئەمانە وەک فریاکەوتنی وەربگریت:",
    redFlags: [
      "زەردبوون لەگەڵ تا، رشانەوە یان ئازاری توند (لەوانەیە گیرانی هەوکراوی بۆری زەرداو بێت — cholangitis).",
      "ئازاری توندی بەردەوامی سەرەوەی شیکم، بەتایبەت لەگەڵ رشانەوە (لەوانەیە هەوکردنی توندی پانکریاس یان گیران بێت).",
      "رشانەوەی خوێن، یان پیسایی رەشی زەیتوونی.",
      "تای بەرز لەگەڵ ئازار یان هەستیاری لای راستی سک.",
      "نوستنەوە، شێواوی یان لاوازی سەرەکی لەگەڵ زەردبوون.",
    ],
    redFlagsAction:
      "زەردبوون لەگەڵ تا یان ئازاری توند فریاکەوتنی نەخۆشخانەی هەمان رۆژە. ئێستا بڕۆ بۆ بەشی فریاکەوتنی؛ چاوەڕێی کاتی نۆرینگە یان وەڵامی واتساپ مەکە.",
    optionsTitle: "رێڕەوی چارەسەر: سەرەتا دۆخەکە بزانەوە، پاشان چارەسەری گونجاو",
    optionsLead:
      "چارەسەری HPB بەپێی دیاریکردنەوەیە — هەمان نیشانە دەتوانێت پێویستی بە دەرمان، ئەندۆسکۆپی یان نەشتەرگەری بێت. پلانەکە شوێنی دۆزراوەکان دەکەوێت:",
    options: [
      {
        title: "١. هەڵسەنگاندن، تاقیگەی خوێن و وێنەکردن",
        body: "مێژوو و پیشانەی ورد، ئەنزایمەکانی جگەر و پانکریاس، نیشانەرەکانی شێرپەنجە کاتێک پێویست بوو، و وێنەکردن — سۆرەتا سۆنار، پاشان CT یان MRI کاتێک پێویست بوو. وێنەکە دۆزراوەیەک دەڵێت؛ دیاریکردنەوە لە تەواوی وێنەکەوە دێتەوە، بۆیە بڕیارەکان لە نۆرینگەدا لەپێش رووی راپۆرتەکانت دادەنرێت.",
      },
      {
        title: "٢. چارەسەری ئەندۆسکۆپی (ERCP) کاتێک بۆری زەرداو کێشەکەیە",
        body: "ERCP بەردی ناو بۆری زەرداو دەرهێنێت، تەسکبوونەوەکان بە قاڵب دەکاتەوە، و نموونە دەگرێت — لە رێگەی دەمەوە، بەبێ برین. زۆرجار پێش یان لەگەڵ نەشتەرگەری رێک دەکرێت، و لە لایەن تیمی گونجاوی ئەندۆسکۆپییەوە کاتێک پێویست بوو. کاتێک بۆری زەرداو کێشەکەیە، ERCP زۆرجار یەکەم و کۆتایی هەنگاوە.",
      },
      {
        title: "٣. نەشتەرگەری بە نازوور و بە شێوازی کرانەوەی HPB",
        body: "هەڵگردنی تورەگە و پشکنینی بۆری زەرداو، دەرچوونی کۆکەی شلەی پانکریاس، لابردنی بەشی جگەر بۆ شێرپەنجە و کیسەی هەڵبژێردراو، و نەشتەرگەری پانکریاس بۆ شێرپەنجەی هەڵبژێردراو یان هەوکردنی درێژخایەن — بە شێوازی کرانەوە یان بە نازوور، بەپێی شێوازی ئەندامەکە و نەخۆشییەکە. نەشتەرگەرییە گەورەکانی شێرپەنجە بە تایبەتی پلان دەکرێن لەگەڵ باسی راستەقینەی مەترسی و سوود، و هاوکاری لەگەڵ تیمی ئۆنکۆلۆژی و ناوەندی پسپۆر کاتێک پێویستی نەخۆشییەکەیە.",
      },
      {
        title: "٤. چارەسەری نانەشتەرگەری و پشتگیری",
        body: "زۆر کیسە و گرێی چاک بە ئاسایی چاودێری دەکرێن، نەک لەبردن. هەوکردنی پانکریاس بە ئاو و خۆراک و چارەسەری هۆکارەکە چارەسەر دەکرێت. لە چارەسەری شێرپەنجەدا، نەشتەرگەری ستوونێکە لە پێگای ئۆنکۆلۆژی و کۆنترۆڵی نیشانەکان. کاتێک نەشتەرگەری وەڵامی گونجاو نییە، بە روونی دەڵێین.",
      },
    ],
    prepareTitle: "چی بەگەڵ ببهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ یەکەم سەردانی HPB لە CMC:",
    prepare: [
      "هەموو راپۆرت و وێنە/پەپکەکانی وێنە (سۆنار، CT، MRI) و تاقیکردنەوەی نوێی خوێن — بەتایبەت ئەنزایمەکانی جگەر و پانکریاس.",
      "سەردێڕێکی روون: کەی ئازار یان زەردبوون دەستی پێکرد، چی باشی دەکات یان خراپتر، تاکان، گۆڕینی وزن.",
      "دەرمانەکانت — بەتایبەت دەرمانەکانی تەنککەرەوەی خوێن — و مێژووی خواردنەوەی کحول و جگەرەکێشان، بە راستی؛ پلانەکە دەگۆڕێن.",
      "سەرەکییەکانت دەربارەی ئەو دۆزراوەیە: چییە، پشکنینی داهاتوو چییە، و هەڵبژاردنەکانی چارەسەر کامانەن.",
    ],
    faqTitle: "پرسیارەکانی نەخۆش دەربارەی HPB",
    faqs: [
      {
        q: "کیسە یان گرێیەک لە وێنەکەمدا دۆزرایەوە — پێویستم بە نەشتەرگەرییە؟",
        a: "بە ئاسایی نەخێر. زۆر کیسە و گرێی بچووکی جگەر و پانکریاس چاکن و پێویستیان بە پشکنینە، هەندێک جار دووبارە وێنەکردن، و هەندێک جار هیچی زیاتر. قەبارە، تایبەتمەندی، گەورەبوونەوە و تاقیکردنەوەکان بڕیار دەدەن. هیچ کەس نابێت لەسەر نەشتەرگەری لە راپۆرتێکەوە بڕیار ببات — بیهێنە بۆ هەڵسەنگاندن.",
      },
      {
        q: "زەردبوون چییە و بۆچی خێرایە؟",
        a: "زەردبوون ئەوەیە چاو و پەست زەرد دەبن بەهۆی کۆکردنەوەی رەنگی زەرداوەوە — زۆرجار چونکە بۆری زەرداو گیراوە (بەرد، تەسکبوونەوە یان گرێ) یان خۆی جگەرەکە ناسازە. زەردبوونی بەبێ ئازار و بەردەوام پێویستی بە هەڵسەنگاندنی خێرا هەیە؛ زەردبوون لەگەڵ تا یان ئازاری توند فریاکەوتنی هەمان رۆژە.",
      },
      {
        q: "بەردی ناو بۆری زەرداو پێویستی بە ERCP یان نەشتەرگەری هەیە؟",
        a: "هەردووکیان دەکرێت راست بێت، و زۆرجار لەگەڵ یەکتر بەکاردێن. ERCP بەردی ناو بۆری زەرداو بە ئەندۆسکۆپ دەرهێنێت؛ نەشتەرگەری تورەگە دەباتەوە و دەتوانێت بۆری زەرداو بپشکنێت کاتێک پێویست بوو. ریزبەندییەکە دوای هەڵسەنگاندن دیار دەکرێت — نەک بە عەت.",
      },
      {
        q: "ئایا نەشتەرگەری پانکریاس زۆر گەورەیە؟",
        a: "بەڵێ — لابردنی بەشی پانکریاس نەشتەرگەرییەکی گەورەیە بە مەترسی راستەقینە، بۆ نەخۆشی هەڵبژێردراو کە سوودەکە مەترسییەکە دەبرژێنێت. کاتێک نەشتەرگەری پێشنیار دەکرێت، سوود، مەترسی و هەڵبژاردنەکانی تر (لەوانەیە چارەسەری نانەشتەرگەری ئۆنکۆلۆژی) لە کاتی دادەنرێتەوە بە روونی بەراورد دەکرێن. هیچ شتێک شکۆنەکرێتەوە.",
      },
      {
        q: "ئایا پێویستم بە کیمۆتێراپی دەبێت؟",
        a: "بە تەواوی بەپێی دیاریکردنەوەکەیە. نەخۆشی چاک پێویستی بە هیچ نییە. لە شێرپەنجەدا، کیمۆتێراپی بڕیاری تیمەکەیە لە پێگای نەشتەرگەری و رێگاکانی تر. ئێمە هەرگیز چاوەڕێی چاکبوون نادەین — چاوەڕێی پلانێکی خێرا و راستەقینە و هاوکاری لەگەڵ تیمی ئۆنکۆلۆژی دەکەین.",
      },
      {
        q: "ئایا شێرپەنجەی جگەر دەکرێت لەبرێت؟",
        a: "هەندێکیان دەکرێت — شێرپەنجەی سەرەکیی هەڵبژێردراو و دابەشبوونەوەی کەم — بە لابردنی بەشی جگەر بە شێوازی کرانەوە یان بە نازوور. هەندێکیان باشتر بە چارەسەری تر، ئۆنکۆلۆژی، یان لەسەر رێگای پسپۆر چارەسەر دەکرێن. هەڵبژاردن تەنها دوای پلانکردنی راستەقینەی نەخۆشییەکە.",
      },
    ],
    ctaTitle: "هەڵسەنگاندنی راستەقینە بکە",
    ctaBody:
      "داواکردنی نۆرەی HPB (جگەر، پانکریاس، بۆری زەرداو) لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر. فۆڕمی نۆرە بە هەڵبژاردنی ئەم خزمەتگوزارییە دەکرێتەوە.",
    whatsappPrefill: "سڵاو نۆرینگەی د. هەرمان، دەمەوێت نۆرەیەکی هەڵسەنگاندنی HPB (جگەر، پانکریاس، بۆری زەرداو) داوا بکەم (بە هۆی رێنمایی HPB).",
    schemaConditionName: "Hepatopancreatobiliary diseases",
    schemaConditionAlt: ["Choledocholithiasis", "Pancreatitis", "Liver tumour", "Pancreatic tumour", "Jaundice", "بۆری زەرداو", "زەردبوونی چاو یان پێست"],
    schemaProcedureName: "HPB surgery (liver, pancreas, bile duct)",
    schemaProcedureDescription:
      "Laparoscopic and open surgery of the liver, pancreas and biliary tract — gallbladder and bile-duct surgery, ERCP coordination, liver resection and pancreatic surgery — selected individually after clinical examination and imaging, with honest risk discussion and team coordination for complex cases.",
    schemaBodyLocation: "Liver, pancreas and biliary tract",
  },
  ar: {
    metaTitle: "جراحة الكبد والبنكرياس والقنوات الصفراوية (HPB) في أربيل | د. هرمان",
    metaDescription:
      "اليرقان، حصيات وضيق القنوات الصفراوية، حصيات المرارة، أورام وأكياس الكبد والبنكرياس — التقييم والجراحة بالمنظار والمفتوحة في مستشفى CMC، شارع كويه، أربيل مع د. هرمان صابر نانكلي (FICMS-GS، FICS). التشخيص أولاً — لا اجتهاد.",
    keywords: [
      "جراحة HPB أربيل",
      "جراحة القنوات الصفراوية أربيل",
      "جراحة البنكرياس أربيل",
      "ورم الكبد أربيل",
      "اليرقان أربيل",
    ],
    eyebrow: "جراحة الكبد والبنكرياس والقنوات الصفراوية · دليل المريض",
    h1: "جراحة الكبد والبنكرياس والقنوات الصفراوية (HPB) في أربيل",
    lead:
      "الكبد والبنكرياس والقنوات الصفراوية عميقة داخل البطن وتتشارك مجرى تصريف واحد — لذلك تتشابك مشاكلها: ألم تحت الأضلاع، أو يرقان، أو اضطراب الهضم، أو كتلة اكتُشفت بالصدفة في صورة. أمراض HPB تمتد من حصيات القنوات الصفراوية إلى الأورام؛ الخطوة الأولى والأهم هي تشخيص دقيق، لا عملية متسرعة.",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · أخصائي أول في الجراحة العامة والجراحة بالمنظار",
    overviewTitle: "ما هي جراحة HPB؟",
    overview: [
      "الكبد يصنع العصارة الصفراوية؛ والقنوات الصفراوية تحملها إلى الأمعاء؛ والبنكرياس خلف المعدة ويتشارك هذا المجرى. حصاة أو ضيق أو كتلة في أي نقطة من هذا النظام قد تسدّ المرور — مسبباً ألم، أو يرقان (اصفرار)، أو التهاباً، أو اضطراب هضم.",
      "الطيف واسع: حصيات المرارة وحصيات القنوات الصفراوية، ضيق القنوات (بما فيها بعد جراحات سابقة)، التهاب البنكرياس الحاد والمزمن ومضاعفاته، أكياس وأورام البنكرياس، أورام الكبد (الأولية أو المنتشرة من مكان آخر)، أكياس وخراجات الكبد، والآفات عند التقاء القناة بالأمعاء.",
      "ملاحظة صادقة: كثير من الموجودات في الصور حميدة — الأكياس والآفات الصغيرة في الكبد شائعة وغالباً تحتاج مراجعة ومتابعة لا هلعاً. لكن اليرقان أو كتلة تكبر ليسا أبداً «انتظاراً» بدون فحص متكامل. العمليات المعقدة للسرطان تُخطط بشكل فردي، وعند الحاجة إلى فريق أوسع تُنسَّق بشفافية — بما في ذلك الإحالة إلى مراكز متخصصة.",
    ],
    symptomsTitle: "متى يُستحسن حجز تقييم HPB؟",
    symptomsLead: "فكّر في التقييم إذا كان واحداً أو أكثر مما يلي ينطبق عليك:",
    symptoms: [
      "اصفرار العينين أو الجلد، بول بلون الشاي الداكن، أو براز شاحب بشكل غير مألوف — أي يرقان يستحق مراجعة سريعة.",
      "ألم مستمر تحت الأضلاع أو في أعلى البطن، خاصة ألم يمتد إلى الظهر أو يوقظك ليلاً.",
      "فقدان وزن غير مفسَّر، فقدان الشهية، أو عسر هضم مستمر جديد.",
      "إنزيمات كبدية أو بنكرياسية غير طبيعية في تحاليل الدم، أو كتلة/كيس/موجود بالصدفة في السونار أو CT أو MRI.",
      "حصيات مرارة معروفة مع ألم جديد أو حمى أو علامات انسداد القناة؛ أو تاريخ التهاب بنكرياس مع استمرار المشاكل.",
      "داء سكري جديد مع فقدان وزن عند مسن — إشارة تستحق فحص البنكرياس.",
    ],
    redFlagsTitle: "علامات تستدعي الطوارئ",
    redFlagsLead: "أمراض HPB قد تصبح طارئة بسرعة. عامل هذه العلامات على أنها طوارئ:",
    redFlags: [
      "يرقان مع حمى أو قشعريرة أو ألم شديد (احتمال انسداد ملتهب للقناة الصفراوية — التهاب الأقنية).",
      "ألم شديد مستمر في أعلى البطن خاصة مع قيء (احتمال التهاب بنكرياس حاد أو انسداد).",
      "قيء دموي، أو براز أسود قاري.",
      "حمى مرتفعة مع ألم أو ألمس في أعلى البطن الأيمن.",
      "نعاس أو ارتباك أو ضعف شديد مع اليرقان.",
    ],
    redFlagsAction:
      "اليرقان مع الحمى أو الألم الشديد حالة طارئة في اليوم نفسه. اذهب إلى قسم الطوارئ الآن؛ لا تنتظر موعد العيادة أو ردّ واتساب.",
    optionsTitle: "مسار العلاج: اعرف السبب أولاً، ثم العلاج المناسب",
    optionsLead:
      "علاج HPB يقوده التشخيص — العرض نفسه قد يحتاج دواء أو منظار أو جراحة. الخطة تتبع الموجودات:",
    options: [
      {
        title: "١. التقييم والتحاليل والتصوير",
        body: "تاريخ وفحص دقيق، إنزيمات الكبد والبنكرياس، مؤشرات الأورام عند الحاجة، والتصوير — السونار أولاً، ثم CT أو MRI عند الضرورة. الصورة تصف موجوداً؛ التشخيص يأتي من الصورة الكاملة، ولهذا تُتخذ القرارات في العيادة وتقاريرك أمامنا.",
      },
      {
        title: "٢. العلاج بالمنظار (ERCP) عندما تكون القناة هي المشكلة",
        body: "يُخرج ERCP الحصيات من القناة الصفراوية، ويفتح الضيقات بالدعامات، ويأخذ عينات — عبر الفم، بدون شق. غالباً يُرتَّب قبل الجراحة أو معها، وبالتعاون مع فريق التنظير المناسب. عندما تكون القناة هي المشكلة، يكون ERCP غالباً الخطوة الأولى والحاسمة.",
      },
      {
        title: "٣. جراحة HPB بالمنظار والمفتوحة",
        body: "استئصال المرارة واستكشاف القناة الصفراوية، تصريف تجمعات سوائل البنكرياس، استئصال كبد لبعض الأورام والأكياس المختارة، وجراحة البنكرياس للأورام المختارة أو التهاب البنكرياس المزمن — مفتوحة أو بالمنظار، بحسب التشريح والمرض. عمليات السرطان المعقدة تُخطط فردياً بمناقشة صادقة للمخاطر والفوائد، وبالتنسيق مع فريق الأورام ومراكز الإحالة عند الحاجة.",
      },
      {
        title: "٤. العلاج غير الجراحي والدعم",
        body: "كثير من الأكياس والآفات الصغيرة الحميدة تُراقَب بأمان بدلاً من استئصالها. التهاب البنكرياس يُعالج بالسوائل والتغذية وعلاج السبب. في علاج السرطان، الجراحة ركيزة واحدة إلى جانب الأورام والسيطرة على الأعراض. عندما لا تكون الجراحة الجواب الصحيح، نقول ذلك بوضوح.",
      },
    ],
    prepareTitle: "ماذا تحضر وكيف تستعد؟",
    prepareLead: "لزيارتك الأولى لـ HPB في CMC:",
    prepare: [
      "جميع التقارير والصور/الأقراص (سونار، CT، MRI) والتحاليل الحديثة — خاصة إنزيمات الكبد والبنكرياس.",
      "خط زمني واضح: متى بدأ الألم أو اليرقان، وما يحسّنه أو يسوّئه، الحميات، تغير الوزن.",
      "أدويةك — خاصة مميعات الدم — وتاريخ الكحول والتدخين بصراحة؛ فهي تغيّر الخطة.",
      "أهم أسئلتك عن الموجود نفسه: ما هو، وما الفحص التالي، وما خيارات العلاج.",
    ],
    faqTitle: "أسئلة المرضى عن HPB",
    faqs: [
      {
        q: "اكتُشف كيس أو كتلة في صورتي — هل أحتاج جراحة؟",
        a: "ليس تلقائياً. كثير من أكياس وآفات الكبد والبنكرياس الصغيرة حميدة وتحتاج مراجعة، وأحياناً تصويراً متكرراً، وأحياناً لا شيء أكثر. الحجم والصفات والنمو والتحاليل تقرر. لا يجوز لأحد أن يقرر العملية من تقرير وحده — أحضره إلى التقييم.",
      },
      {
        q: "ما هو اليرقان ولماذا هو عاجل؟",
        a: "اليرقان اصفرار العينين والجلد من تراكم صبغة العصارة الصفراوية — عادةً لأن القناة الصفراوية مسدودة (حصاة أو ضيق أو كتلة) أو الكبد نفسه غير سليم. اليرقان غير المؤلم المتقدم يحتاج تقييماً سريعاً؛ اليرقان مع الحمى أو الألم الشديد طوارئ اليوم نفسه.",
      },
      {
        q: "هل حصيات القناة الصفراوية تحتاج ERCP أم جراحة؟",
        a: "كلاهما قد يكون صحيحاً، وغالباً يُدمجان. ERCP يُخرج حصيات القناة بالمنظار؛ والجراحة تُزيل المرارة وتستكشف القناة عند الحاجة. التسلسل يُقرر بعد التقييم — لا بالعادة.",
      },
      {
        q: "هل جراحة البنكرياس كبيرة جداً؟",
        a: "نعم — استئصال البنكرياس عملية كبرى بمخاطر حقيقية، تُجرى لمرضى مختارة حيث تبرر الفائدة المخاطر. عند التوصية بالجراحة، تُقارن الفوائد والمخاطر والبدائل (بما فيها العلاج غير الجراحي للأورام) بوضوح عند الموافقة. لا شيء يُجمَّل.",
      },
      {
        q: "هل سأحتاج كيماوي؟",
        a: "يعتمد كلياً على التشخيص. المرض الحميد لا يحتاج شيئاً. في السرطان، الكيميائي قرار فريق إلى جانب الجراحة وغيرها. لا نعد أبداً بالشفاء — نعد بخطة سريعة وصادقة وتنسيق مع فريق الأورام.",
      },
      {
        q: "هل يمكن إزالة أورام الكبد؟",
        a: "بعضها يمكن — أورام أولية مختارة ونقائل محدودة — باستئصال كبدي مفتوح أو بالمنظار. وبعضها يُعالج بوسائل أخرى (الإتقاء، الأورام، أو مسارات متخصصة). الاختيار يتم بعد التدريج الكامل فقط.",
      },
    ],
    ctaTitle: "احجز تقييماً صادقاً",
    ctaBody:
      "اطلب استشارة HPB (الكبد، البنكرياس، القنوات الصفراوية) في مستشفى CMC الأهلي، شارع كويه، أربيل. يفتح نموذج الحجز مع تحديد هذه الخدمة مسبقاً.",
    whatsappPrefill: "مرحباً عيادة د. هرمان، أودّ طلب موعد استشارة HPB (الكبد، البنكرياس، القنوات الصفراوية) (عبر دليل HPB).",
    schemaConditionName: "Hepatopancreatobiliary diseases",
    schemaConditionAlt: ["Choledocholithiasis", "Pancreatitis", "Liver tumour", "Pancreatic tumour", "Jaundice", "بۆری زەرداو", "زەردبوونی چاو یان پێست"],
    schemaProcedureName: "HPB surgery (liver, pancreas, bile duct)",
    schemaProcedureDescription:
      "Laparoscopic and open surgery of the liver, pancreas and biliary tract — gallbladder and bile-duct surgery, ERCP coordination, liver resection and pancreatic surgery — selected individually after clinical examination and imaging, with honest risk discussion and team coordination for complex cases.",
    schemaBodyLocation: "Liver, pancreas and biliary tract",
  },
};

const HIATAL: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "Hiatal Hernia & Reflux: Diagnosis and Laparoscopic Repair in Erbil | Dr. Harman",
    metaDescription:
      "Hiatal (stomach) hernia, acid reflux and heartburn — endoscopy-based assessment, medical treatment and laparoscopic repair (fundoplication) at CMC Hospital, Koya St, Erbil with Dr. Harman Saber Nanekeli (FICMS-GS, FICS). Chest pain? Exclude the heart first.",
    keywords: [
      "hiatal hernia Erbil",
      "acid reflux surgery Erbil",
      "heartburn Erbil",
      "fundoplication Erbil",
      "فتقی ناوپەنچک هەولێر",
    "فتقی دەرچەوانەی گەدە هەولێر",
    ],
    eyebrow: "Hiatal Hernia & Reflux · Patient Guide",
    h1: "Hiatal Hernia & Reflux — Medical & Laparoscopic Care in Erbil",
    lead:
      "A hiatal hernia means part of the stomach slides upward through the diaphragm — the muscle that separates the chest from the abdomen. It often brings acid reflux (heartburn, regurgitation), but the size of the hernia does not always match the symptoms. Care is stepwise: confirm the anatomy and the reflux, treat with lifestyle and medication, and reserve surgery (laparoscopic repair ± fundoplication) for the right indications.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · Senior Specialist in General & Laparoscopic Surgery",
    overviewTitle: "What is a hiatal hernia?",
    overview: [
      "The diaphragm has a natural opening (the hiatus) for the food pipe to pass from chest to stomach. In a hiatal hernia, the opening widens and part of the stomach slides or rolls upward. The sliding type is the common one; the paraesophageal type (stomach rolling beside the food pipe) is less common but carries a risk of trapping or twisting, and is treated more proactively.",
      "Typical symptoms: heartburn and acid burning in the chest, regurgitation of food or sour fluid, discomfort after meals, difficulty swallowing, belching and bloating, night cough or hoarseness — and sometimes silent anaemia from small ulcers at the hernia line, discovered only when the blood count drops.",
      "An honest frame: reflux has many drivers — weight, meal size and timing, smoking, and the hiatus anatomy itself. Medication controls acid and heals inflammation but does not close the hole; surgery repairs the anatomy but is not for every reflux patient, and recurrence is higher than with abdominal wall hernias. Chest pain is never assumed to be reflux until cardiac causes are excluded.",
    ],
    symptomsTitle: "When to book an assessment",
    symptomsLead: "Consider an assessment if one or more of these apply:",
    symptoms: [
      "Heartburn or acid regurgitation that keeps returning, especially if you reach for antacids often.",
      "Reflux symptoms despite regular medication, or needing higher and higher doses.",
      "Difficulty swallowing — especially to solids — or food that sticks.",
      "Anaemia or unexplained fatigue, or a hiatal hernia already found on endoscopy or a scan.",
      "Night cough, hoarseness or asthma-like symptoms with heartburn.",
      "A previous repair with symptoms returning, or a large/paraesophageal hernia found incidentally.",
    ],
    redFlagsTitle: "Urgent symptoms — seek emergency care",
    redFlagsLead: "Most reflux is not an emergency — but treat these as one:",
    redFlags: [
      "New, severe or crushing chest pain — this is a heart emergency until proven otherwise; call an ambulance or go to the ER first.",
      "Vomiting that will not stop, or inability to swallow even liquids.",
      "Vomiting blood, or black tarry stools.",
      "Severe shortness of breath or difficulty breathing alongside a known large hernia.",
      "Sudden severe upper-abdominal or chest pain with vomiting (possible trapped or twisted stomach).",
    ],
    redFlagsAction:
      "Never assume chest pain is reflux or the hernia until the heart has been checked. New or severe chest pain means the emergency department now — not the clinic and not WhatsApp.",
    optionsTitle: "Care pathway: stepwise and honest",
    optionsLead:
      "Hiatal hernia care escalates only as far as it needs to. Most patients are well served by steps 1 and 2:",
    options: [
      {
        title: "1. Assessment & endoscopy-based diagnosis",
        body: "History and examination first, then upper endoscopy to see the food pipe and stomach directly (± biopsy when needed). A barium swallow can map the anatomy, and reflux testing (pH study) or pressure studies (manometry) are arranged before any anti-reflux surgery. When chest pain is part of the picture, cardiac assessment comes first.",
      },
      {
        title: "2. Lifestyle & medication",
        body: "Weight management, smaller and earlier meals, raising the head of the bed, stopping smoking, and avoiding personal triggers. Acid-suppressing medication (PPIs) heals inflammation and controls symptoms well for most patients. The honest part: medication manages the acid — it does not close the hernia, and stopping it often brings symptoms back, so the long-term plan is individualized.",
      },
      {
        title: "3. Laparoscopic hiatal hernia repair ± fundoplication (Nissen/Toupet)",
        body: "Surgery is considered for large or paraesophageal hernias, complications (bleeding, ulcers, anaemia), or severe symptoms despite proper medical therapy — or an informed patient preference after open discussion. The stomach is returned below the diaphragm, the hiatus is narrowed, and a partial or full wrap (fundoplication) is added to control reflux — all through keyhole surgery. Benefits, side-effects (early swallowing tightness, gas-bloat) and the real risk of recurrence are compared openly at consent.",
      },
      {
        title: "4. Follow-up & long-term plan",
        body: "Some patients need periodic endoscopy (for ulcers or surveillance), medication tailoring, and weight support. Repair is treatment, not immunity — reflux-friendly habits still matter afterwards. The plan is written down and reviewed with you.",
      },
    ],
    prepareTitle: "What to bring & how to prepare",
    prepareLead: "For your first CMC hiatal hernia visit:",
    prepare: [
      "Any previous endoscopy, barium or scan reports, and your blood count if anaemia was found.",
      "Your medication list — especially PPIs, antacids and anything for the heart — and what doses you take.",
      "A short symptom diary: what burns or sticks, when it is worse (meals, night, bending), and what helps.",
      "Your top questions about medication-versus-surgery, recovery, and the possibility of recurrence.",
    ],
    faqTitle: "Hiatal hernia questions patients ask",
    faqs: [
      {
        q: "Do I need surgery for my hiatal hernia?",
        a: "Not automatically. Size, symptoms, complications and response to medication decide. Many patients live well with lifestyle changes and acid suppression. Surgery is recommended when the hernia is large or paraesophageal, causes complications, or symptoms remain severe despite proper medical therapy.",
      },
      {
        q: "Is my chest pain from the hernia or my heart?",
        a: "It cannot be told apart with certainty without assessment. New or severe chest pain is treated as a heart emergency first. Once cardiac causes are excluded, reflux, the hernia and chest-wall causes are evaluated properly.",
      },
      {
        q: "Will PPIs cure the hernia?",
        a: "No. PPIs reduce acid, heal inflammation and control symptoms — the anatomy is unchanged. Stopping them often brings symptoms back. That does not make them wrong; it makes the plan individual, and reviewed rather than improvised.",
      },
      {
        q: "How is laparoscopic repair done, and what is recovery like?",
        a: "Through several small keyholes, usually with a short hospital stay; a soft diet for a few weeks, then gradual return to normal eating and activity. Some swallowing tightness in the first weeks is common and settles. Exact expectations are explained at consent.",
      },
      {
        q: "Can the hernia come back after repair?",
        a: "Yes — recurrence after hiatal hernia repair is a real risk, higher than with abdominal wall hernias, and it depends on the anatomy, the technique and long-term pressure factors (weight, cough, constipation). It is discussed openly before surgery; recurrences can often be managed, sometimes again by keyhole.",
      },
      {
        q: "What is a paraesophageal hernia?",
        a: "It is when part of the stomach rolls up beside the food pipe instead of sliding. It carries a risk of trapping or twisting, which is why repair is often advised even when symptoms are few — a decision individualized after proper assessment.",
      },
    ],
    ctaTitle: "Book an honest assessment",
    ctaBody:
      "Request a hiatal hernia / reflux consultation at CMC Private Hospital, Koya Street, Erbil. The booking form opens with the hernia service preselected.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request a hiatal hernia / reflux consultation appointment (via the hiatal hernia guide).",
    schemaConditionName: "Hiatal hernia",
    schemaConditionAlt: ["Hiatus hernia", "Gastroesophageal reflux disease", "فتقی ناوپەنچک", "فتقی دەرچەوانەی گەدە", "الفتق الحجابي"],
    schemaProcedureName: "Laparoscopic hiatal hernia repair and fundoplication",
    schemaProcedureDescription:
      "Keyhole repair of hiatal and paraesophageal hernias with return of the stomach below the diaphragm, narrowing of the hiatus, and partial or full fundoplication (Nissen/Toupet) for reflux — selected individually after endoscopy-based assessment, with open discussion of side-effects and recurrence risk.",
    schemaBodyLocation: "Diaphragm, food pipe and stomach",
  },
  ku: {
    metaTitle: "فتقی ناوپەنچک و گەڕانەوەی ترشەلۆکی گەدە: دیاریکردنەوە و چارەسەری بە نازوور لە هەولێر | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "فتقی ناوپەنچک، ترشێتی لە دەمدا و گەڕانەوەی ترشەلۆکی گەدە — هەڵسەنگاندن بە ئەندۆسکۆپی، چارەسەری دەرمانی و چارەسەری بە نازوور (فندۆپلیکەیشن) لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر لەگەڵ د. هەرمان صابر نانەکەلی (FICMS-GS، FICS). ئازاری سینگ؟ سەرەتا دڵ پشکنین بکە.",
    keywords: [
      "فتقی ناوپەنچک هەولێر",
    "فتقی دەرچەوانەی گەدە هەولێر",
      "چارەسەری ترشێتی لە دەمدا هەولێر",
      "گەڕانەوەی ترشەلۆکی گەدە هەولێر",
      "فندۆپلیکەیشن هەولێر",
      "فتقی ناوپەنچک چارەسەر",
    ],
    eyebrow: "فتقی ناوپەنچک و گەڕانەوەی ترشەلۆکی گەدە · رێنمایی نەخۆش",
    h1: "فتقی ناوپەنچک و گەڕانەوەی ترشەلۆکی گەدە — چارەسەری دەرمانی و بە نازوور لە هەولێر",
    lead:
      "فتقی ناوپەنچک ئەوەیە کە بەشێک لە گەدە بەهۆی ناوپەنچکەکەوە بەرز دەچێتە سەرەوە — ئەو ماسولکەی سینگ لە شیکم دەجیاکاتەوە. زۆرجار گەڕانەوەی ترشەلۆکی گەدە (ترشێتی لە دەمدا) لەگەڵدا دێت، بەڵام قەبارەی فتقەکە هەمیشە لەگەڵ قورسی نیشانەکان ناگونجێت. چارەسەر بە هەنگاوە: سەرەتا شێوازی ئەندام و گەڕانەوەکە دیار بکەوە، بە ژیانڕەوانی و دەرمان چارەسەر بکە، و نەشتەرگەری (چارەسەری بە نازوور ± فندۆپلیکەیشن) بۆ ئەو دۆخانەی گونجاون هەڵیبگرە.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
    overviewTitle: "فتقی ناوپەنچک چییە؟",
    overview: [
      "ناوپەنچکەکە کونێکی سروشتی هەیە (کونی ناوپەنچک) بۆ تێپەڕینی دەرگای خواردن لە سینگەوە بۆ گەدە. لە فتقی ناوپەنچکدا، ئەو کونە فراوانتر دەبێت و بەشێک لە گەدە یان لێدەپەڕێت یان دەخاتە سەرەوە. جۆری لێدانی باوترینە؛ جۆری تر (گەدە لە تەنی دەرگای خواردنەکەوە دەردەکەوێت) کەمترە بەڵام مەترسی خستنەوە یان پێچاندنەوەی هەیە و زیاتر بە چالاکی چارەسەر دەکرێت.",
      "نیشانە تایبەتەکان: ترشێتی لە دەمدا و سووزانی ترشی لە سینگدا، گەڕانەوەی خواردن یان شلەی ترش، ناڕەحەتی دوای خواردن، ئاستەنگی لە دەرگەکردن، ئەگەر و دروونبوون، کۆکەی شەوە یان قەراغی دەنگ — و هەندێک جار خوێنبەربوونی بێدەنگ لە تاپووشەکانی شوێنی فتقەکە، تەنها کاتێک دەزرێتەوە کە ژمارەی خوێن دادەبەزێت.",
      "چوارچێوەی راستەقینە: گەڕانەوەی ترشەلۆکی گەدە هۆکارەکانی زۆری هەیە — وزن، قەبارە و کاتی خواردن، جگەرەکێشان، و خۆی شێوازی کونی ناوپەنچکەکە. دەرمان ترشی دەکاتەوە و لوەکە چاک دەکات بەڵام کونەکە داناکاتەوە؛ نەشتەرگەری ئەندامەکە رێک دەخاتەوە بەڵام بۆ هەموو نەخۆشی گەڕانەوەی ترشەلۆکی گەدە نییە، و دووبارەبوونەوە لە فتقی دیواری شیکم زیاترە. ئازاری سینگ هەرگیز گەڕانەوەی ترشەلۆکی گەدە وانا ناکرێت تا دڵ بە تەواوی پشکنین نەکرێتەوە.",
    ],
    symptomsTitle: "کەی سەردانی هەڵسەنگاندن بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "ترشێتی لە دەمدا یان گەڕانەوەی ترشی کە بەردەوام دەگەڕێتەوە، بەتایبەت ئەگەر زۆرجار دەرمانی ترشی دەستپێکەیت.",
      "نیشانەی گەڕانەوەی ترشەلۆکی گەدە تەنانەت لەگەڵ دەرمانی بەردەوام، یان پێویستی بە دۆزی زیاتر و زیاتر.",
      "ئاستەنگی لە دەرگەکردن — بەتایبەت بۆ جامەتان — یان خواردنێک کە دەکەوێتەوە.",
      "خوێنکەمی یان ماندووبونی روونکراوە، یان فتقی ناوپەنچکیەک کە پێشتر لە ئەندۆسکۆپی یان وێنەیەکدا دۆزرایەوە.",
      "کۆکەی شەوە، قەراغی دەنگ یان نیشانەی ئەسمای لەگەڵ ترشێتی لە دەمدا.",
      "چارەسەری پێشتر لەگەڵ گەڕانەوەی نیشانەکان، یان فتقی گەورەیەک کە بە هەڕەمەکی دۆزرایەوە.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — یەکسەر بڕۆ بۆ فریاکەوتنی",
    redFlagsLead: "زۆربەی گەڕانەوەی ترشەلۆکی گەدە فریاکەوتنی نییە — بەڵام ئەمانە وەک فریاکەوتنی وەربگریت:",
    redFlags: [
      "ئازاری سینگی نوێ، توند یان کێشر — ئەوە فریاکەوتنی دڵە تا ئەوەی دیار نەکرێتەوە؛ یەکسەر ژەندنەی 115 یان بڕۆ بۆ فریاکەوتنی.",
      "رشانەوەیەک کە وەستانا، یان نەتوانینی دەرگەکردنی تەنانەت شلە.",
      "رشانەوەی خوێن، یان پیسایی رەشی زەیتوونی.",
      "بێهێنانی دڵگیرانەی توند لەگەڵ فتقی گەورەی ناسراو.",
      "ئازاری توندی ناگەانی سینگ یان سەرەوەی شیکم لەگەڵ رشانەوە (لەوانەیە گەدەیەکی خستراو یان پێچراو).",
    ],
    redFlagsAction:
      "هەرگیز مەزانە ئازاری سینگ گەڕانەوەی ترشەلۆکی گەدە یان فتقە تا دڵ بە تەواوی پشکنین نەکرێتەوە. ئازاری سینگی نوێ یان توند یعنی بەشی فریاکەوتنی ئێستا — نەک نۆرینگە و نەک واتساپ.",
    optionsTitle: "رێڕەوی چارەسەر: بە هەنگاو و راستەقینە",
    optionsLead:
      "چارەسەری فتقی ناوپەنچک تەنها تا ئەو پێویستییە بەرز دەچێت. زۆربەی نەخۆشان لە هەنگاوی ١ و ٢ ەوە باش دەبن:",
    options: [
      {
        title: "١. هەڵسەنگاندن و دیاریکردنەوە بە ئەندۆسکۆپی",
        body: "سەرەتا مێژوو و پیشانە، پاشان ئەندۆسکۆپی سەرەوە بۆ بینینی راستەوخۆی دەرگای خواردن و گەدە (± بایۆپسی کاتێک پێویست بوو). وێنەی باریۆم دەتوانێت شێوازی ئەندامەکە بنێرێت، و تاقیکردنەوەی گەڕانەوە (pH) یان پەستان (manometry) پێش هەموو نەشتەرگەری دژی گەڕانەوە رێک دەکرێن. کاتێک ئازاری سینگش لە وێنەکەدایە، پشکنینی دڵ سەرەتایە.",
      },
      {
        title: "٢. ژیانڕەوانی و دەرمان",
        body: "بەڕێوەبردنی وزن، خواردنی بچووک و زوو، بەرزکردنەوەی سەری جەخت، وازهێنانی جگەرەکێشان، و دوورکەوتن لە ئەو شتانەی تۆ بەتایبەت تۆش دەکەیت. دەرمانی کەمکەرەوەی ترشی (PPI) لوەکە چاک دەکات و نیشانەکان بۆ زۆربەی نەخۆشان باش دەکات. ئەو بەشەی راستەقینەیە: دەرمان ترشی دەکاتەوە — فتقەکە ناداتەوە، و وازهێنانی زۆرجار نیشانەکان دەگەڕێنێتەوە، بۆیە پلانی درێژمەودەت بە تایبەتی دیار دەکرێت و پێداچوونەوەی دەکرێت، نەک لە دەستکرد.",
      },
      {
        title: "٣. چارەسەری بە نازووری فتقی ناوپەنچک ± فندۆپلیکەیشن (Nissen/Toupet)",
        body: "نەشتەرگەری کاتێک ئارەزوو دەکرێت کە فتقەکە گەورە بێت یان جۆری تر بێت، لێکەوت هەبێت (خوێنبەربوون، تاپووش، خوێنکەمی)، یان نیشانەکان توند بن تەنانەت لەگەڵ چارەسەری دەرمانی گونجاو — یان هەڵبژاردنی زانیاری نەخۆش دوای باسی بە شێوازی کرانەوە. گەدەکە دەگەڕێنرێتە ژێر ناوپەنچکەکەوە، کونی ناوپەنچکەکە دەکرێتەوە، و پێچاندنەوەیەکی بەشی یان تەواو (فندۆپلیکەیشن) زیاد دەکرێت بۆ کۆنترۆڵی گەڕانەوە — هەمووی لە رێگەی نەشتەرگەری بە کونی بچووکەوە. سوودەکان، کاریگەرییەکانی لایەن (توندبوونی سەرەتای دەرگەکردن، دروونبوون) و مەترسی راستەقینەی دووبارەبوونەوە لە کاتی دادەنرێتەوە بە روونی بەراورد دەکرێن.",
      },
      {
        title: "٤. بەدواداچوون و پلانی درێژمەودەت",
        body: "هەندێک نەخۆش پێویستی بە ئەندۆسکۆپی بەردەوام (بۆ تاپووش یان چاودێری)، رێکخستنی دەرمان، و پشتگیری وزنەوە. چارەسەرکردن چارەسەرە، نەک بێزاری — ژیانڕەوانی گونجاوی گەڕانەوەی ترشەلۆکی گەدە لە دواییدا گرنگن. پلانەکە دەنوسرێتەوە و لەگەڵت پێداچوونەوەی دەکرێت.",
      },
    ],
    prepareTitle: "چی بەگەڵ ببهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ یەکەم سەردانی فتقی ناوپەنچک لە CMC:",
    prepare: [
      "هەموو راپۆرتەکانی ئەندۆسکۆپی، باریۆم یان وێنەی پێشتر، و ژمارەی خوێنت ئەگەر خوێنکەمی دۆزرایەوە.",
      "لیستی دەرمانەکانت — بەتایبەت PPI و دەرمانی ترشی و هەر شتێک بۆ دڵ — و چ دۆزێک دەخۆیت.",
      "کورتەیەکی رۆژنامەی نیشانەکان: چی دەسووزێت یان دەکەوێتەوە، کەی خراپترە (خواردن، شەو، خمبوون)، و چی یارمەتی دەدات.",
      "سەرەکییەکانت دەربارەی دەرمان-دژ-نەشتەرگەری، چاکبوونەوە، و ئەگەری دووبارەبوونەوە.",
    ],
    faqTitle: "پرسیارەکانی نەخۆش دەربارەی فتقی ناوپەنچک",
    faqs: [
      {
        q: "ئایا پێویستم بە نەشتەرگەری بۆ فتقی ناوپەنچکمە؟",
        a: "بە ئاسایی نەخێر. قەبارە، نیشانەکان، لێکەوتەکان و وەڵامی بە دەرمان بڕیار دەدەن. زۆر نەخۆش لەگەڵ گۆڕینی ژیانڕەوانی و کەمکردنەوەی ترشی باش دەژین. نەشتەرگەری کاتێک پێشنیار دەکرێت کە فتقەکە گەورە بێت یان جۆری تر بێت، لێکەوت دروست بکات، یان نیشانەکان توند بن تەنانەت لەگەڵ چارەسەری دەرمانی گونجاو.",
      },
      {
        q: "ئایا ئازاری سینگەکەم لە فتقەکەیە یان لە دڵەکەمەوە؟",
        a: "بە دڵنیایی ناتوانرێت جیا بکرێتەوە بەبێ هەڵسەنگاندن. ئازاری سینگی نوێ یان توند سەرەتا وەک فریاکەوتنی دڵ رابگیرێت. کاتێک هۆکارەکانی دڵ لادەبرێن، گەڕانەوەی ترشەلۆکی گەدە، فتقەکە و هۆکارەکانی دیواری سینگ بە تەواوی هەڵسەنگاندن دەکرێن.",
      },
      {
        q: "ئایا PPI فتقەکە چاک دەکات؟",
        a: "نەخێر. PPI ترشی دەکاتەوە، لوەکە چاک دەکات و نیشانەکان دەکاتەوە — ئەندامەکە بەبێ گۆڕانکاری دەمێنێتەوە. وازهێنانی زۆرجار نیشانەکان دەگەڕێنێتەوە. ئەوە نایەڵێت هەڵەن؛ ئەوە یعنی پلانەکە تایبەتییە، و پێداچوونەوەی دەکرێت، نەک لە دەستکرد.",
      },
      {
        q: "چارەسەری بە نازوور چۆن ئەنجام دەدرێت و چاکبوونەوە چۆنە؟",
        a: "لە رێگەی چەند کونێکی بچووکەوە، زۆرجار لەگەڵ ماندنی کورتی نەخۆشخانە؛ خواردنی نەرم بۆ چەند هەفتەیەک، پاشان بە هێواشی گەڕانەوە بۆ خواردن و چالاکی ئاسایی. توندبوونی سەرەتای دەرگەکردن لە یەکەم هەفتەکاندا باوە و دەدەچێتەوە. چاوەڕێی ورد لە کاتی دادەنرێتەوە روون دەکرێتەوە.",
      },
      {
        q: "ئایا فتقەکە دووبارە دەبێتەوە دوای چارەسەر؟",
        a: "بەڵێ — دووبارەبوونەوە دوای چارەسەری فتقی ناوپەنچک مەترسییەکی راستەقینەیە، لە فتقی دیواری شیکم زیاترە، و بەپێی ئەندامەکە، شێوازەکە و هۆکارەکانی فشاری درێژمەودەت (وزن، کۆکە، قەبووکردن) دەگۆڕێت. پێش نەشتەرگەری بە روونی باس دەکرێت؛ دووبارەبووەوەکان زۆرجار دەکرێن رێکبخرێن، هەندێک جار دووبارە بە نازوور.",
      },
      {
        q: "فتقی جۆری تر چییە؟",
        a: "ئەوەیە کە بەشێک لە گەدە لە تەنی دەرگای خواردنەکەوە دەردەکەوێت، نەک لێدەپەڕێت. مەترسی خستنەوە یان پێچاندنەوەی هەیە، بۆیە زۆرجار چارەسەرکردن پێشنیار دەکرێت تەنانەت کاتێک نیشانەکان کەمن — بڕیارێکی تایبەتی دوای هەڵسەنگاندنی راستەقینە.",
      },
    ],
    ctaTitle: "هەڵسەنگاندنی راستەقینە بکە",
    ctaBody:
      "داواکردنی نۆرەی فتقی ناوپەنچک / گەڕانەوەی ترشەلۆکی گەدە لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر. فۆڕمی نۆرە بە هەڵبژاردنی خزمەتگوزاری فتق دەکرێتەوە.",
    whatsappPrefill: "سڵاو نۆرینگەی د. هەرمان، دەمەوێت نۆرەیەکی هەڵسەنگاندنی فتقی ناوپەنچک / گەڕانەوەی ترشەلۆکی گەدە داوا بکەم (بە هۆی رێنمایی فتقی ناوپەنچک).",
    schemaConditionName: "Hiatal hernia",
    schemaConditionAlt: ["Hiatus hernia", "Gastroesophageal reflux disease", "فتقی ناوپەنچک", "فتقی دەرچەوانەی گەدە", "الفتق الحجابي"],
    schemaProcedureName: "Laparoscopic hiatal hernia repair and fundoplication",
    schemaProcedureDescription:
      "Keyhole repair of hiatal and paraesophageal hernias with return of the stomach below the diaphragm, narrowing of the hiatus, and partial or full fundoplication (Nissen/Toupet) for reflux — selected individually after endoscopy-based assessment, with open discussion of side-effects and recurrence risk.",
    schemaBodyLocation: "Diaphragm, food pipe and stomach",
  },
  ar: {
    metaTitle: "الفتق الحجابي والارتجاع: التشخيص والإصلاح بالمنظار في أربيل | د. هرمان",
    metaDescription:
      "الفتق الحجابي (فتق المعدة)، الحموضة والارتجاع — تقييم بالتنظير، علاج دوائي وجراحة بالمنظار (الفولدوبل) في مستشفى CMC، شارع كويه، أربيل مع د. هرمان صابر نانكلي (FICMS-GS، FICS). ألم الصدر؟ استبعد القلب أولاً.",
    keywords: [
      "الفتق الحجابي أربيل",
      "جراحة ارتجاع المريء أربيل",
      "الحموضة أربيل",
      "الفولدوبل أربيل",
      "فتق المعدة أربيل",
    ],
    eyebrow: "الفتق الحجابي والارتجاع · دليل المريض",
    h1: "الفتق الحجابي والارتجاع — علاج دوائي وبالمنظار في أربيل",
    lead:
      "الفتق الحجابي يعني انزلاق جزء من المعدة إلى الأعلى عبر الحجاب الحاجز — العضلة التي تفصل الصدر عن البطن. غالباً يصاحبه ارتجاع حمضي (حرقة، ارتجاع)، لكن حجم الفتق لا يطابق الأعراض دائماً. العلاج تدريجي: تأكيد التشريح والارتجاع، العلاج بنمط الحياة والدواء، والجراحة (الإصلاح بالمنظار ± الفولدوبل) للاستطاعات المناسبة فقط.",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · أخصائي أول في الجراحة العامة والجراحة بالمنظار",
    overviewTitle: "ما هو الفتق الحجابي؟",
    overview: [
      "الحجاب الحاجز فيه فتحة طبيعية (الفتق الحجابي) يمر منها المريء من الصدر إلى المعدة. في الفتق الحجابي، تتسع الفتحة وتنزلق أوتدحرج المعدة أو جزء منها إلى الأعلى. النوع الانزلاقي هو الأشيع؛ أما النوع المحيط بالمريء فهو أقل شيوعاً لكنه يحمل خطر الحبس أو التلوّث (التواء) ويُعالج بنشاط أكبر.",
      "الأعراض المعتادة: حرقة واحتراق حمضي في الصدر، ارتجاع الطعام أو السوائل الحامضة، انزعاج بعد الأكل، صعوبة البلع، تجشؤ وانتفاخ، سعال ليلي أو بحة الصوت — وأحياناً فقر دم صامت من قرح صغيرة عند خط الفتق، لا يُكتشف إلا عندما ينخفض الدم.",
      "إطار صادق: للارتجاع محرّات كثيرة — الوزن، حجم الوجبات وتوقيتها، التدخين، وتشريح الفتحة نفسها. الدواء يسيطر على الحمض ويشفي الالتهاب لكنه لا يغلق الفتحة؛ والجراحة تُصلح التشريح لكنها ليست لكل مريض ارتجاع، وخطر العود أعلى من فتوق جدار البطن. ألم الصدر لا يُفترض أبداً أنه ارتجاع قبل استبعاد القلب.",
    ],
    symptomsTitle: "متى يُستحسن حجز تقييم؟",
    symptomsLead: "فكّر في التقييم إذا كان واحداً أو أكثر مما يلي ينطبق عليك:",
    symptoms: [
      "حرقة أو ارتجاع حمضي يتكرر، خاصة إن كنت تمتص الأدوية المضادة للحموضة كثيراً.",
      "أعراض ارتجاع رغم العلاج المنتظم، أو الحاجة إلى جرعات أعلى فأعلى.",
      "صعوبة البلع — خاصة الصلبات — أو طعام يعلق.",
      "فقر دم أو تعب غير مفسَّر، أو فتق حجابي اكتُشف سابقاً في تنظير أو صورة.",
      "سعال ليلي، بحة أو أعراض شبيهة بالربو مع الحرقة.",
      "إصلاح سابق مع عودة الأعراض، أو فتق كبير/محيط بالمريء اكتُشف بالصدفة.",
    ],
    redFlagsTitle: "علامات تستدعي الطوارئ",
    redFlagsLead: "معظم الارتجاع ليس طارئاً — لكن عامل هذه العلامات على أنها طوارئ:",
    redFlags: [
      "ألم صدر جديد أو شديد أو حاصر — هذه حالة قلبية طارئة حتى يثبت العكس؛ اتصل بالإسعاف أو اذهب إلى الطوارئ أولاً.",
      "قيء لا يتوقف، أو عدم القدرة على بلع السوائل حتى.",
      "قيء دموي، أو براز أسود قاري.",
      "ضيق تنفس شديد مع فتق كبير معروف.",
      "ألم مفاجئ شديد في أعلى البطن أو الصدر مع قيء (احتمال حصر أو التواء المعدة).",
    ],
    redFlagsAction:
      "لا تفترض أبداً أن ألم الصدر ارتجاع أو فتق قبل فحص القلب. ألم الصدر الجديد أو الشديد يعني قسم الطوارئ الآن — لا العيادة ولا واتساب.",
    optionsTitle: "مسار العلاج: تدريجي وصادق",
    optionsLead:
      "علاج الفتق الحجابي لا يتصاعد إلا بالقدر اللازم. معظم المرضى يكفيهم الخطوة ١ و ٢:",
    options: [
      {
        title: "١. التقييم والتشخيص بالتنظير",
        body: "التاريخ والفحص أولاً، ثم تنظير الجهاز الهضمي العلوي لرؤية المريء والمعدة مباشرة (± خزعة عند الحاجة). صورة الباريوم قد ترسم التشريح، وتحاليل الارتجاع (pH) أو ضغط المريء (manometry) تُرتَّب قبل أي جراحة مضادة للارتجاع. وعندما يكون ألم الصدر جزءاً من الصورة، تأتي مراعاة القلب أولاً.",
      },
      {
        title: "٢. نمط الحياة والدواء",
        body: "إدارة الوزن، وجبات أصغر وأبكر، رفع رأس السرير، الإقلاع عن التدخين، وتجنب محفزاتك الشخصية. أدوية كبح الحمض (PPI) تشفّي الالتهاب وتسيطر على الأعراض جيداً لمعظم المرضى. الجزء الصادق: الدواء يتحكم بالحمض — ولا يغلق الفتق، وإيقافه غالباً يعيد الأعراض، لذا الخطة طويلة الأمد فردية.",
      },
      {
        title: "٣. الإصلاح بالمنظار للفتق الحجابي ± الفولدوبل (Nissen/Toupet)",
        body: "تُفكَّر الجراحة في الفتق الكبير أو المحيط بالمريء، أو المضاعفات (نزيف، قرح، فقر دم)، أو الأعراض الشديدة رغم العلاج الدوائي الصحيح — أو تفضيل مستنير للمريض بعد نقاش مفتوح. تُعاد المعدة تحت الحجاب الحاجز، وتُضيَّق الفتحة، وتُضاف لفّة جزئية أو كاملة (فولدوبل) للسيطرة على الارتجاع — كلها بالمنظار. الفوائد والآثار الجانبية (ضيق البلع المبكر، انتفاخ) وخطر العود الحقيقي تُقارن بوضوح عند الموافقة.",
      },
      {
        title: "٤. المتابعة والخطة طويلة الأمد",
        body: "بعض المرضى يحتاجون تنظيراً دوريًا (للقرح أو المراقبة)، وتعديل الدواء، ودعماً للوزن. الإصلاح علاج وليس مناعة — عادات صديقة للارتجاع تبقى مهمة بعده. الخطة تُكتب وتُراجع معك.",
      },
    ],
    prepareTitle: "ماذا تحضر وكيف تستعد؟",
    prepareLead: "لزيارتك الأولى للفتق الحجابي في CMC:",
    prepare: [
      "تقارير التنظير أو الباريوم أو الصور السابقة، وصورة دمك إن وُجد فقر دم.",
      "قائمة أدويةك — خاصة PPI والمضادات للحموضة وأي دواء للقلب — والجرعات.",
      "مذكرة أعراض قصيرة: ما يحرق أو يعلق، ومتى يزداد (الأكل، الليل، الانحناء)، وما يساعد.",
      "أهم أسئلتك عن الدواء مقابل الجراحة، التعافي، وإمكانية العود.",
    ],
    faqTitle: "أسئلة المرضى عن الفتق الحجابي",
    faqs: [
      {
        q: "هل أحتاج جراحة لفتق الحجابي؟",
        a: "ليس تلقائياً. الحجم والأعراض والمضاعفات والاستجابة للدواء تقرر. كثير من المرضى يعيشون جيداً بتغيير نمط الحياة وكبح الحمض. الجراحة تُوصى بها عندما يكون الفتق كبيراً أو محيطاً بالمريء، أو يسبب مضاعفات، أو تبقى الأعراض شديدة رغم العلاج الدوائي الصحيح.",
      },
      {
        q: "ألم صدري من الفتق أم من قلبي؟",
        a: "لا يمكن التمييز بيقين بدون تقييم. ألم الصدر الجديد أو الشديد يُعالج كحالة قلبية طارئة أولاً. وبعد استبعاد القلب، تُقيَّم الأسباب الهضمية والصدرية بدقة.",
      },
      {
        q: "هل أدوية PPI تشفي الفتق؟",
        a: "لا. PPI يقلل الحمض ويشفي الالتهاب ويسيطر على الأعراض — التشريح دون تغيير. إيقافه غالباً يعيد الأعراض. هذا لا يجعله خطأً؛ بل يجعل الخطة فردية، وتُراجع لا تُرتجل.",
      },
      {
        q: "كيف يتم الإصلاح بالمنظار وما التعافي؟",
        a: "عبر عدة منافذ صغيرة، عادةً بإقامة قصيرة في المستشفى؛ نظام غذائي لين لأسابيع قليلة، ثم عودة تدريجية للأكل والنشاط الطبيعي. بعض ضيق البلع في الأسابيع الأولى شائع ويزول. التوقعات الدقيقة تُشرح عند الموافقة.",
      },
      {
        q: "هل يمكن أن يعود الفتق بعد الإصلاح؟",
        a: "نعم — العود بعد إصلاح الفتق الحجابي خطر حقيقي، أعلى من فتوق جدار البطن، ويعتمد على التشريح والتقنية وعوامل الضغط طويلة الأمد (الوزن، السعال، الإمساك). يُناقش بوضوح قبل الجراحة؛ ويمكن إدارة العودات، وأحياناً مجدداً بالمنظار.",
      },
      {
        q: "ما هو الفتق المحيط بالمريء؟",
        a: "هو انزلاق جزء من المعدة بجانب المريء بدلاً من الانزلاق. يحمل خطر الحبس أو الالتواء، ولهذا غالباً يُنصح بالإصلاح حتى مع قلة الأعراض — قرار يُتخذ فردياً بعد تقييم متكامل.",
      },
    ],
    ctaTitle: "احجز تقييماً صادقاً",
    ctaBody:
      "اطلب استشارة الفتق الحجابي / الارتجاع في مستشفى CMC الأهلي، شارع كويه، أربيل. يفتح نموذج الحجز مع تحديد خدمة الفتوق مسبقاً.",
    whatsappPrefill: "مرحباً عيادة د. هرمان، أودّ طلب موعد استشارة الفتق الحجابي / الارتجاع (عبر دليل الفتق الحجابي).",
    schemaConditionName: "Hiatal hernia",
    schemaConditionAlt: ["Hiatus hernia", "Gastroesophageal reflux disease", "فتقی ناوپەنچک", "فتقی دەرچەوانەی گەدە", "الفتق الحجابي"],
    schemaProcedureName: "Laparoscopic hiatal hernia repair and fundoplication",
    schemaProcedureDescription:
      "Keyhole repair of hiatal and paraesophageal hernias with return of the stomach below the diaphragm, narrowing of the hiatus, and partial or full fundoplication (Nissen/Toupet) for reflux — selected individually after endoscopy-based assessment, with open discussion of side-effects and recurrence risk.",
    schemaBodyLocation: "Diaphragm, food pipe and stomach",
  },
};

const GI: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "GI & Oncologic Surgery: Digestive Tract Cancers in Erbil | Dr. Harman",
    metaDescription:
      "Cancers of the oesophagus, stomach, colon, rectum, liver, pancreas and bile ducts — fast diagnosis (endoscopy + biopsy + staging), surgical treatment and coordinated cancer care at CMC Hospital, Koya St, Erbil with Dr. Harman Saber Nanekeli (FICMS-GS, FICS).",
    keywords: [
      "GI cancer surgery Erbil",
      "colon cancer surgery Erbil",
      "stomach cancer Erbil",
      "liver tumour Erbil",
      "oncologic surgeon Erbil",
    ],
    eyebrow: "GI & Oncologic Surgery · Patient Guide",
    h1: "Digestive Tract (GIT) Cancers — Diagnosis & Surgical Care in Erbil",
    lead:
      "Cancers of the digestive tract — oesophagus, stomach, colon, rectum, liver, pancreas and bile ducts — are often silent early, and the outcome depends heavily on how early they are found and how carefully treatment is planned. This guide explains what to watch for, how diagnosis actually works (tissue first, never guesswork), and where surgery fits in cancer care.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · Senior Specialist in General & Laparoscopic Surgery",
    overviewTitle: "What are digestive tract cancers?",
    overview: [
      "GIT cancers can arise anywhere along the digestive tract: the food pipe (oesophagus), stomach, colon and rectum (colorectal — among the commonest), liver, pancreas and bile ducts. Many are silent at first, which is exactly why persistent alarm symptoms deserve proper testing rather than reassurance by chat.",
      "The honest core of cancer care: no one can diagnose cancer from a chat or a scan alone. The answer comes from tissue (endoscopy + biopsy) plus staging imaging — a map of exactly where the disease is. Only then is treatment planned: surgery for many localized cancers, ± chemotherapy and other modalities, as a team decision.",
      "What we promise and what we do not: we do not promise cure — nobody honestly can. We promise speed where it matters, honest staging, a clear plan, and coordination with the oncology team. Complex cases (for example oesophageal or major pancreatic resections) are coordinated with super-specialized centers transparently, including referral when the case requires it. Minimally invasive (laparoscopic) surgery follows the same oncologic principles as open surgery for selected cancers.",
    ],
    symptomsTitle: "Symptoms that deserve prompt review",
    symptomsLead: "Most of these have innocent causes — but if they persist, they need testing, not guesswork:",
    symptoms: [
      "Difficulty or pain with swallowing, or food that sticks — especially to solids.",
      "Unintentional weight loss, loss of appetite, or new persistent fatigue.",
      "Persistent indigestion or upper-abdominal discomfort — especially age 55+ or with alarm features.",
      "Bleeding: vomiting blood, black stools, or blood with stool — any bleeding needs review.",
      "Change in bowel habit lasting more than a few weeks: thinner stools, frequency, urgency, incomplete emptying.",
      "Yellowing of the eyes or skin (jaundice), dark urine or pale stools.",
      "Anaemia found on blood tests (especially in men and postmenopausal women) without an obvious explanation.",
      "A family history of bowel, stomach, pancreatic or related cancers, or previous polyps at colonoscopy.",
    ],
    redFlagsTitle: "Urgent symptoms — seek emergency care",
    redFlagsLead: "These can mean bleeding, obstruction or infection — treat them as emergencies:",
    redFlags: [
      "Vomiting blood, or black tarry stools — especially with dizziness, fainting or racing heartbeat.",
      "Complete inability to swallow, or vomiting everything including fluids.",
      "Severe abdominal pain with swelling and vomiting, or inability to pass stool or wind (possible obstruction).",
      "Jaundice with fever and pain (possible infected bile-duct blockage).",
      "Sudden fainting, marked pallor or collapse alongside any bleeding.",
    ],
    redFlagsAction:
      "Acute bleeding or obstruction is a hospital emergency. Go to the emergency department now; do not wait for clinic hours or WhatsApp replies.",
    optionsTitle: "How cancer diagnosis & treatment actually work",
    optionsLead:
      "The order matters: diagnosis, then staging, then treatment. Skipping steps costs time and accuracy:",
    options: [
      {
        title: "1. Diagnosis first: endoscopy + biopsy + staging",
        body: "Gastroscopy or colonoscopy to see the area directly and take tissue samples — pathology is the answer, not impressions. CT (± MRI, ± other imaging) stages the disease; blood tests and tumour markers support but never replace tissue. The plan depends on the full map, which is why staging comes before treatment decisions.",
      },
      {
        title: "2. Surgery — the mainstay for many localized cancers",
        body: "Open or laparoscopic resections of colon and rectum, stomach, selected oesophagus, liver segments and selected pancreatic disease — with lymph-node clearance to oncologic standards. Sometimes surgery is urgent (obstruction, perforation, bleeding); sometimes it relieves symptoms rather than cures (bypass, stents, drainage). Stoma possibility is discussed before surgery — never as a surprise.",
      },
      {
        title: "3. Cancer care is team care",
        body: "Medical oncology (chemotherapy ± other agents), radiotherapy where relevant, nutrition support and pain control are part of the same plan. Sequencing — treatment before or after surgery — is a team decision. Second opinions are welcome; and where a case needs super-specialized surgery, referral and coordination happen openly.",
      },
      {
        title: "4. Follow-up, surveillance & prevention",
        body: "After treatment: a written surveillance schedule, symptom awareness, nutrition and weight support. Prevention genuinely matters — removing polyps at colonoscopy prevents bowel cancer; treating H. pylori lowers stomach-cancer risk; smoking, alcohol and weight change risk across the tract. The best cancer operation is the one you never need.",
      },
    ],
    prepareTitle: "What to bring & how to prepare",
    prepareLead: "For your first CMC cancer-focused visit — and bring a relative:",
    prepare: [
      "Every report you have: endoscopy, pathology, CT/MRI discs and reports, blood tests — originals matter.",
      "A clear symptom timeline: what changed, when, and how fast.",
      "Your medicines — especially blood thinners — allergies, and past surgeries.",
      "Your questions — about the diagnosis, the stage, the plan, stoma possibility, chemotherapy, recovery. Write them down.",
    ],
    faqTitle: "Cancer questions patients ask",
    faqs: [
      {
        q: "Does this symptom mean I have cancer?",
        a: "Most alarm symptoms have innocent causes — but persistent alarm symptoms deserve proper testing, not reassurance by chat. The only way to know is the assessment pathway; and if it is cancer, finding it early is the single biggest thing in your favour.",
      },
      {
        q: "Can a scan diagnose cancer?",
        a: "No. Imaging suspects and stages; only tissue — a biopsy — diagnoses. This is why endoscopy and biopsy come first, and why no treatment should start on a guess.",
      },
      {
        q: "Will I need a stoma?",
        a: "Many resections do not need one; some do, and some need one temporarily. When it is likely, it is discussed and planned before surgery, and you are taught to manage it properly. It is never sprung on you.",
      },
      {
        q: "Is laparoscopic cancer surgery as good as open?",
        a: "For selected cancers and stages, laparoscopic resection follows the same oncologic principles — same margins, same lymph-node clearance — with smaller wounds and faster recovery. The selection is individualized; the oncologic standard never changes.",
      },
      {
        q: "What if the cancer is advanced?",
        a: "The goals shift honestly: controlling the disease where possible (chemotherapy, selected surgery), and quality of life — relieving obstruction, bleeding or pain (stents, bypass, drainage, nutrition, pain control). Hope without promises, and a plan at every step.",
      },
      {
        q: "Why does speed matter?",
        a: "In symptomatic cancer workup, delays cost staging and outcomes. Urgent cases are prioritized for assessment and tests. If you have persistent alarm symptoms, book now — not next month.",
      },
    ],
    ctaTitle: "Book an honest assessment",
    ctaBody:
      "Request a GI & oncologic surgery consultation at CMC Private Hospital, Koya Street, Erbil. The booking form opens with this service preselected.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request a GI / oncologic surgery consultation appointment (via the GI cancers guide).",
    schemaConditionName: "Gastrointestinal cancers",
    schemaConditionAlt: ["Colorectal cancer", "Gastric cancer", "Oesophageal cancer", "Liver cancer", "Pancreatic cancer", "شێرپەنجە"],
    schemaProcedureName: "GI cancer surgery",
    schemaProcedureDescription:
      "Open and laparoscopic oncologic resections of the digestive tract — colorectal, gastric, oesophageal, liver and pancreatic surgery with lymph-node clearance — planned after endoscopic diagnosis (biopsy) and staging, as part of coordinated cancer care with oncology, with honest discussion of cure intent, symptom control and stoma possibility.",
    schemaBodyLocation: "Digestive tract",
  },
  ku: {
    metaTitle: "نەشتەرگەری ریخۆڵە و ئۆنکۆلۆژی: شێرپەنجەکانی سیستەمی ھەرس لە هەولێر | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "شێرپەنجەکانی دەرگای خواردن، گەدە، کۆڵۆن، رێکە، جگەر، پانکریاس و بۆری زەرداو — دیاریکردنەوەی خێرا (ئەندۆسکۆپی + بایۆپسی + پلانکردنی نەخۆشی)، چارەسەری نەشتەرگەری و چارەسەری هاوکراوی شێرپەنجە لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر لەگەڵ د. هەرمان صابر نانەکەلی (FICMS-GS، FICS).",
    keywords: [
      "نەشتەرگەری شێرپەنجەی گەدە و ریخۆڵە هەولێر",
      "شێرپەنجەی کۆڵۆن هەولێر",
      "شێرپەنجەی گەدە هەولێر",
      "شێرپەنجەی جگەر هەولێر",
      "نەشتەرگەری ئۆنکۆلۆژی هەولێر",
    ],
    eyebrow: "نەشتەرگەری ریخۆڵە و ئۆنکۆلۆژی · رێنمایی نەخۆش",
    h1: "شێرپەنجەکانی سیستەمی ھەرس (GIT) — دیاریکردنەوە و چارەسەری نەشتەرگەری لە هەولێر",
    lead:
      "شێرپەنجەکانی سیستەمی ھەرس — دەرگای خواردن، گەدە، کۆڵۆن و رێکە، جگەر، پانکریاس و بۆری زەرداو — لە سەرەتادا زۆرجار بێدەنگن، و ئەنجامەکەان بە زۆری بەپێی زووی دەستنیشانکردن و وردی پلانی چارەسەر گۆڕان دەدەن. ئەم رێنمایییە باسی ئەوە دەکات چی بە چاو بگیرێت، دیاریکردنەوە چۆن کاردەکات (نموونە سەرەتا، نەک گومان)، و نەشتەرگەری لە کوودای چارەسەری شێرپەنجەدا شوێنی کودایە.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
    overviewTitle: "شێرپەنجەکانی سیستەمی ھەرس چین؟",
    overview: [
      "شێرپەنجەی سیستەمی ھەرس دەتوانێت لە هەر شوێنێک لە رێگای ھەرسدا دروست بێت: دەرگای خواردن، گەدە، کۆڵۆن و رێکە (کۆڵۆن-رێکە — لە نێوان باوترینەکاندا)، جگەر، پانکریاس و بۆری زەرداو. زۆریان لە سەرەتادا بێدەنگن، و هەر بۆیە نیشانە ئاگادارکەرەوەی بەردەوام شایستەی تاقیکردنەوەن، نەک دڵنیایی لە چات.",
      "بەرەکەی راستەقینەی چارەسەری شێرپەنجە: هیچ کەس ناتوانێت شێرپەنجە لە چات یان تەنها وێنەیەکەوە دیاری بکاتەوە. وەڵامەکە لە بافتەوە دێت (ئەندۆسکۆپی + بایۆپسی) لەگەڵ وێنەی پلانکردن — نەخشەیەکی وردی شوێنی نەخۆشییەکە. تەنها ئەوسا چارەسەر پلان دەکرێت: نەشتەرگەری بۆ زۆر شێرپەنجەی ناوچەیی، ± کیمۆتێراپی و رێگاکانی تر، وەک بڕیاری تیمەکە.",
      "ئەوەی چاوەڕێ بکە و ئەوەی ناکەین: ئێمە چاوەڕێی چاکبوون نادەین — هیچ کەسی راستەقینە ناتوانێت. ئێمە چاوەڕێی خێرایی کاتێک گرنگە، پلانکردنی راستەقینە، پلانێکی روون، و هاوکاری لەگەڵ تیمی ئۆنکۆلۆژی دەکەین. دۆخە ئاڵۆزەکان (وەک لابردنی گەورەی دەرگای خواردن یان پانکریاس) لەگەڵ ناوەندی پسپۆرتر بە روونی هاوکاری دەکرێن، لەوانەیە ئاگادارکردنەوەی بۆ ناوەندی پسپۆرتریش تێبگایە. نەشتەرگەری کەم ئازار (نازوور) هەمان پێوەنەکانی ئۆنکۆلۆژی وەک نەشتەرگەری بە شێوازی کرانەوە بەدواداچوون دەکات بۆ شێرپەنجەی هەڵبژێردراو.",
    ],
    symptomsTitle: "نیشانەکانی شایستەی پشکنینی خێرا",
    symptomsLead: "زۆربەی ئەمانە هۆکارەکانی بێگوناهیان هەیە — بەڵام ئەگەر بەردەوام بوون، شایستەی تاقیکردنەوەن، نەک گومان:",
    symptoms: [
      "ئاستەنگی یان ئازار لە دەرگەکردن، یان خواردنێک کە دەکەوێتەوە — بەتایبەت بۆ جامەتان.",
      "کەمبوونەوەی وزنی نەخوازراو، لەدەستدانی ئارەزووی خواردن، یان ماندووبونی بەردەوامی نوێ.",
      "کێشەی ھەرسکردنی بەردەوام یان ناڕەحەتی سەرەوەی شیکم — بەتایبەت لە تەمەنی ٥٥ ساڵ یان زیاتر یان لەگەڵ نیشانە ئاگادارکەرەوە.",
      "خوێنبەربوون: رشانەوەی خوێن، پیسایی رەش، یان خوێن لەگەڵ پیسایی — هەموو خوێنبەربوونێک پێویستی بە پشکنینی هەیە.",
      "گۆڕینی رێژەی جوڵەکردن کە زیاتر لە چەند هەفتەیەک دەمێنێت: پیسایی باریک، زۆربوون، خێرایی، بەتاڵ نەبوون.",
      "زەردبوونی چاو یان پێست، میزی رەنگ تۆخ یان پیسایی کاڵ.",
      "خوێنکەمی لە تاقیکردنەوەکاندا دۆزرایەوە (بەتایبەت لە پیاوان و ئافرەتانی دوای مەنۆپۆز) بەبێ روونکردنەوەی روون.",
      "مێژووی خێزانی شێرپەنجەی کۆڵۆن، گەدە، پانکریاس یان نەخۆشی پەیوەندیدار، یان کەلەپ پێشتر لە کۆڵۆنۆسکۆپیدا.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — یەکسەر بڕۆ بۆ فریاکەوتنی",
    redFlagsLead: "ئەمانە دەتوانن ئەوەبن خوێنبەربوون، گیران یان هەوکردن — وەک فریاکەوتنی وەربگریت:",
    redFlags: [
      "رشانەوەی خوێن، یان پیسایی رەشی زەیتوونی — بەتایبەت لەگەڵ سەرگێژی، بێهۆشبوون یان خێرایی لێدانی دڵ.",
      "بە تەواوی نەتوانینی دەرگەکردن، یان رشانەوەی هەموو شتێک تەنانەت شلە.",
      "ئازاری توندی شیکم لەگەڵ وشکبوون و رشانەوە، یان نەتوانینی جوڵە یان باد (لەوانەیە گیران بێت).",
      "زەردبوون لەگەڵ تا و ئازار (لەوانەیە گیرانی هەوکراوی بۆری زەرداو بێت).",
      "بێهۆشبوونی ناگەانی، سپیبوونی بەرچاو یان لەدەستچوون لەگەڵ هەر خوێنبەربوونێک.",
    ],
    redFlagsAction:
      "خوێنبەربوونی توند یان گیران فریاکەوتنی نەخۆشخانەیە. ئێستا بڕۆ بۆ بەشی فریاکەوتنی؛ چاوەڕێی کاتی نۆرینگە یان وەڵامی واتساپ مەکە.",
    optionsTitle: "دیاریکردنەوە و چارەسەری شێرپەنجە چۆن کاردەکات",
    optionsLead:
      "ریزبەندییەکە گرنگە: دیاریکردنەوە، پاشان پلانکردن، پاشان چارەسەر. بازنەی هەنگاو کات و وردی لەدەست دەدات:",
    options: [
      {
        title: "١. دیاریکردنەوە سەرەتا: ئەندۆسکۆپی + بایۆپسی + پلانکردن",
        body: "گاستروسکۆپی یان کۆڵۆنۆسکۆپی بۆ بینینی راستەوخۆی ناوچەکە و گرتنی نموونەی بافتە — پاتۆلۆژی وەڵامەکەیە، نەک بیرکردنەوە. CT (± MRI) نەخۆشییەکە پلان دەکات؛ تاقیکردنەوەی خوێن و نیشانەرەکانی شێرپەنجە پشتگیری دەکەن بەڵام هەرگیز جێگری بافتە نابن. پلانەکە بەپێی تەواوی نەخشەکەیە، بۆیە پلانکردن پێش بڕیاری چارەسەر دێت.",
      },
      {
        title: "٢. نەشتەرگەری — ستوونی سەرەکی بۆ زۆر شێرپەنجەی ناوچەیی",
        body: "لابردنی کۆڵۆن و رێکە، گەدە، بەشی دەرگای خواردنی هەڵبژێردراو، بەشەکانی جگەر و نەخۆشی پانکریاسی هەڵبژێردراو — بە شێوازی کرانەوە یان بە نازوور، لەگەڵ پاککردنەوەی بن کەوش بەپێی پێوەنەکانی ئۆنکۆلۆژی. هەندێک جار نەشتەرگەری خێرایە (گیران، کونبوونەوە، خوێنبەربوون)؛ هەندێک جار نیشانەکان دەکاتەوە نەک چاک دەکات (بایپاس، قاڵب، دەرچوون). ئەگەری دانانی چەندە (Stoma) پێش نەشتەرگەری باس دەکرێت — هەرگیز وەک سوپرایز.",
      },
      {
        title: "٣. چارەسەری شێرپەنجە چارەسەری تیمە",
        body: "ئۆنکۆلۆژی پزیشکی (کیمۆتێراپی ± دەرمانەکانی تر)، تەراپیا تیشکی کاتێک گونجاوە، پشتگیری خۆراک و کۆنترۆڵی ئازار لە هەمان پلاندان. ریزبەندی — چارەسەر پێش یان دوای نەشتەرگەری — بڕیاری تیمەکەیە. وەڵامی دووەم پێشوازی دەکرێت؛ و کاتێک دۆخێک پێویستی بە نەشتەرگەری پسپۆرتری هەیە، ئاگادارکردنەوە و هاوکاری بە روونی ئەنجام دەدرێت.",
      },
      {
        title: "٤. بەدواداچوون، چاودێری و پێشگیری",
        body: "دوای چارەسەر: خشتەی چاودێریی نووسراو، ئاگاداری لە نیشانەکان، پشتگیری خۆراک و وزن. پێشگیری راستەقینە گرنگە — لابردنی کەلەپ لە کۆڵۆنۆسکۆپیدا لە شێرپەنجەی کۆڵۆن دەپارێزێت؛ چارەسەری H. pylori مەترسی شێرپەنجەی گەدە دەکاتەوە؛ جگەرەکێشان، کحول و وزن مەترسی لە تەواوی رێگاکە دەگۆڕن. باشترین نەشتەرگەری ئۆنکۆلۆژی ئەوەیە کە هەرگیز پێویستت پێ نابێت.",
      },
    ],
    prepareTitle: "چی بەگەڵ ببهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ یەکەم سەردانی پەیوەندیدار بە شێرپەنجە لە CMC — و خزمەتگوزارێکی نزیک بەگەڵ ببهێنە:",
    prepare: [
      "هەموو راپۆرتەکانیت: ئەندۆسکۆپی، پاتۆلۆژی، پەپکە و راپۆرتی CT/MRI، تاقیکردنەوەکانی خوێن — رەسەنەکان گرنگن.",
      "سەردێڕێکی روونی نیشانەکان: چی گۆڕی، کەی، و چەند خێرا.",
      "دەرمانەکانت — بەتایبەت تەنککەرەوەکانی خوێن — هەستیارییەکان، و نەشتەرگەرییەکانی پێشتر.",
      "پرسیارەکانت — دەربارەی دیاریکردنەوە، قۆناغ، پلان، ئەگەری چەندە، کیمۆتێراپی، چاکبوونەوە. بنووسەران.",
    ],
    faqTitle: "پرسیارەکانی نەخۆش دەربارەی شێرپەنجە",
    faqs: [
      {
        q: "ئایا ئەم نیشانەیە یعنی شێرپەنجەم هەیە؟",
        a: "زۆربەی نیشانە ئاگادارکەرەوەکان هۆکارەکانی بێگوناهیان هەیە — بەڵام نیشانە ئاگادارکەرەوەی بەردەوام شایستەی تاقیکردنەوەن، نەک دڵنیایی لە چات. تەنها رێگای زانین رێڕەوی هەڵسەنگاندنە؛ و ئەگەر شێرپەنجە بوو، زووی دەستنیشانکردنی گەورەترین شتێکە لەلایەن تۆوە.",
      },
      {
        q: "ئایا وێنەیەک دەتوانێت شێرپەنجە دیاری بکاتەوە؟",
        a: "نەخێر. وێنەکردن گومان و پلان دەکات؛ تەنها بافتە — بایۆپسی — دیاری دەکاتەوە. بۆیە ئەندۆسکۆپی و بایۆپسی سەرەتان، و هیچ چارەسەرێک نابێت لەسەر گومان دەستپێبکرێت.",
      },
      {
        q: "ئایا پێویستم بە چەندە (Stoma) دەبێت؟",
        a: "زۆر لابردن پێویستیان بە چەندە نییە؛ هەندێک پێویستیان هەیە، و هەندێک کاتییە. کاتێک لەوانەیە، پێش نەشتەرگەری باس و پلان دەکرێت، و شێوازی بەڕێوەبردنی باش فێر دەکرێیت. هەرگیز سوپرایز نابێت.",
      },
      {
        q: "ئایا نەشتەرگەری ئۆنکۆلۆژی بە نازوور وەک بە شێوازی کرانەوە باشە؟",
        a: "بۆ شێرپەنجە و قۆناغی هەڵبژێردراو، لابردنی بە نازوور هەمان پێوەنەکانی ئۆنکۆلۆژی بەدواداچوون دەکات — هەمان لێوار، هەمان پاککردنەوەی بن کەوش — بە برینی بچووک و چاکبوونەوەی خێراتر. هەڵبژاردن تایبەتییە؛ پێوەنی ئۆنکۆلۆژی هەرگیز ناگۆڕێت.",
      },
      {
        q: "ئەگەر شێرپەنجەکە پەخشی بوو چی؟",
        a: "ئامانجەکان بە راستی دەگۆڕێن: کۆنترۆڵی نەخۆشییەکە کاتێک دەکرێت (کیمۆتێراپی، نەشتەرگەری هەڵبژێردراو)، و کوالیتی ژیان — کەمکردنەوەی گیران، خوێنبەربوون یان ئازار (قاڵب، بایپاس، دەرچوون، خۆراک، کۆنترۆڵی ئازار). هیوای بێ چاوەڕێی، و پلانێک لە هەر هەنگاوێکدا.",
      },
      {
        q: "بۆچی خێرایی گرنگە؟",
        a: "لە پشکنینی نیشانەکانی شێرپەنجەدا، درێژبوونەوە پلان و ئەنجام لەدەست دەدات. دۆخە خێراکان سەرەتا بۆ هەڵسەنگاندن و تاقیکردنەوە دادەنرێن. ئەگەر نیشانە ئاگادارکەرەوەی بەردەوامت هەیە، ئێستا نۆرە بکە — نەک مانگی داهاتوو.",
      },
    ],
    ctaTitle: "هەڵسەنگاندنی راستەقینە بکە",
    ctaBody:
      "داواکردنی نۆرەی نەشتەرگەری ریخۆڵە و ئۆنکۆلۆژی لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر. فۆڕمی نۆرە بە هەڵبژاردنی ئەم خزمەتگوزارییە دەکرێتەوە.",
    whatsappPrefill: "سڵاو نۆرینگەی د. هەرمان، دەمەوێت نۆرەیەکی نەشتەرگەری ریخۆڵە/ئۆنکۆلۆژی داوا بکەم (بە هۆی رێنمایی شێرپەنجەکانی سیستەمی ھەرس).",
    schemaConditionName: "Gastrointestinal cancers",
    schemaConditionAlt: ["Colorectal cancer", "Gastric cancer", "Oesophageal cancer", "Liver cancer", "Pancreatic cancer", "شێرپەنجە"],
    schemaProcedureName: "GI cancer surgery",
    schemaProcedureDescription:
      "Open and laparoscopic oncologic resections of the digestive tract — colorectal, gastric, oesophageal, liver and pancreatic surgery with lymph-node clearance — planned after endoscopic diagnosis (biopsy) and staging, as part of coordinated cancer care with oncology, with honest discussion of cure intent, symptom control and stoma possibility.",
    schemaBodyLocation: "Digestive tract",
  },
  ar: {
    metaTitle: "جراحة الجهاز الهضمي والأورام: سرطانات الجهاز الهضمي في أربيل | د. هرمان",
    metaDescription:
      "سرطانات المريء والمعدة والقولون والمستقيم والكبد والبنكرياس والقنوات الصفراوية — تشخيص سريع (تنظير + خزعة + تدريج)، علاج جراحي ورعاية منسقة في مستشفى CMC، شارع كويه، أربيل مع د. هرمان صابر نانكلي (FICMS-GS، FICS).",
    keywords: [
      "جراحة أورام الجهاز الهضمي أربيل",
      "جراحة سرطان القولون أربيل",
      "سرطان المعدة أربيل",
      "ورم الكبد أربيل",
      "جراح أورام أربيل",
    ],
    eyebrow: "جراحة الجهاز الهضمي والأورام · دليل المريض",
    h1: "سرطانات الجهاز الهضمي — التشخيص والرعاية الجراحية في أربيل",
    lead:
      "سرطانات الجهاز الهضمي — المريء، المعدة، القولون والمستقيم، الكبد، البنكرياس والقنوات الصفراوية — غالباً صامتة في البداية، والنتيجة تعتمد كثيراً على سرعة اكتشافها ودقة تخطيط العلاج. يشرح هذا الدليل ما يجب الانتباه إليه، وكيف يعمل التشخيص فعلاً (النسيج أولاً، لا اجتهاد)، وأين تقع الجراحة في علاج السرطان.",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · أخصائي أول في الجراحة العامة والجراحة بالمنظار",
    overviewTitle: "ما هي سرطانات الجهاز الهضمي؟",
    overview: [
      "قد تنشأ سرطانات الجهاز الهضمي في أي نقطة على طول الهضم: المريء، المعدة، القولون والمستقيم (سرطان القولون — من الأشيع)، الكبد، البنكرياس والقنوات الصفراوية. كثير منها صامت في البداية، ولهذا تستحق الأعراض التحذيرية المستمرة فحوصات حقيقية لا طمأنينة عبر الدردشة.",
      "جوهر علاج السرطان الصادق: لا أحد يشخص السرطان من دردشة أو صورة وحدها. الجواب يأتي من النسيج (تنظير + خزعة) مع تصوير التدريج — خريطة دقيقة للمرض. عندها فقط يُخطط العلاج: الجراحة لكثير من السرطانات الموضعية، ± الكيميائي ووسائل أخرى، بقرار فريق.",
      "ما نعد به وما لا نعد: لا نعد بالشفاء — لا يستطيع أحد بصدق. نعد بالسرعة حيث يهم، تدريجاً صادقاً، خطة واضحة، وتنسيقاً مع فريق الأورام. الحالات المعقدة (كاستئصال المريء أو البنكرياس الكبير) تُنسَّق مع مراكز متخصصة بشفافية، بما فيها الإحالة. الجراحة بالمنظار تتبع المبادئ الأورامية نفسها للجراحة المفتوحة في السرطانات المختارة.",
    ],
    symptomsTitle: "أعراض تستحق مراجعة سريعة",
    symptomsLead: "معظمها أسباب بريئة — لكن إن استمرت، تستحق فحصاً لا اجتهاداً:",
    symptoms: [
      "صعوبة أو ألم في البلع، أو طعام يعلق — خاصة الصلبات.",
      "فقدان وزن غير مقصود، فقدان الشهية، أو تعب مستمر جديد.",
      "عسر هضم مستمر أو انزعاج أعلى البطن — خاصة فوق 55 أو مع علامات تحذيرية.",
      "نزيف: قيء دموي، براز أسود، أو دم مع البراز — أي نزيف يستحق مراجعة.",
      "تغير في طبيعة الإخراج لأكثر من أسابيع: براز أنكر، تكرار، استعجال، إفراغ غير مكتمل.",
      "اصفرار العينين أو الجلد، بول داكن أو براز شاحب.",
      "فقر دم في التحاليل (خاصة عند الرجال والنساء بعد سن اليأس) بدون تفسير واضح.",
      "تاريخ عائلي لسرطان القولون أو المعدة أو البنكرياس أو ما يرتبط بها، أو قرح سابقة في التنظير.",
    ],
    redFlagsTitle: "علامات تستدعي الطوارئ",
    redFlagsLead: "قد تعني نزيفاً أو انسداداً أو التهاباً — عاملها على أنها طوارئ:",
    redFlags: [
      "قيء دموي، أو براز أسود قاري — خاصة مع دوخة أو إغماء أو خفقان.",
      "عدم القدرة الكاملة على البلع، أو قيء كل شيء حتى السوائل.",
      "ألم بطن شديد مع انتفاخ وقيء، أو عدم القدرة على إخراج البراز أو الغاز (احتمال انسداد).",
      "يرقان مع حمى وألم (احتمال انسداد ملتهب للقناة الصفراوية).",
      "إغماء مفاجئ، شحوب واضح أو انهيار مع أي نزيف.",
    ],
    redFlagsAction:
      "النزيف الحاد أو الانسداد حالة طارئة في المستشفى. اذهب إلى قسم الطوارئ الآن؛ لا تنتظر موعد العيادة أو ردّ واتساب.",
    optionsTitle: "كيف يعمل التشخيص والعلاج فعلاً",
    optionsLead:
      "الترتيب يهم: التشخيص، ثم التدريج، ثم العلاج. تخطي الخطوات يكلّف الوقت والدقة:",
    options: [
      {
        title: "١. التشخيص أولاً: تنظير + خزعة + تدريج",
        body: "تنظير الجهاز الهضمي العلوي أو السفلي لرؤية المنطقة مباشرة وأخذ عينات — الخزعة هي الجواب لا الانطباعات. CT (± MRI) يُدرّج المرض؛ التحاليل ومؤشرات الأورام تدعم ولا تحل محل النسيج أبداً. الخطة تعتمد على الخريطة الكاملة، ولهذا يأتي التدريج قبل قرارات العلاج.",
      },
      {
        title: "٢. الجراحة — الركيزة لكثير من السرطانات الموضعية",
        body: "استئصالات القولون والمستقيم، المعدة، المريء المختار، أجزاء الكبد وأمراض البنكرياس المختارة — مفتوحة أو بالمنظار — مع تنظيف العقد وفق المعايير الأورامية. أحياناً الجراحة عاجلة (انسداد، انثقاب، نزيف)؛ وأحياناً تُخفف الأعراض بدلاً من الشفاء (تحويل، دعامات، تصريف). احتمال الفوهة (الستوما) يُناقش قبل الجراحة — لا كمفاجأة.",
      },
      {
        title: "٣. علاج السرطان عمل فريق",
        body: "العلاج الكيميائي (± أدوية أخرى)، العلاج الشعاعي حيث يلزم، دعم التغذية والسيطرة على الألم جزء من الخطة نفسها. الترتيب — العلاج قبل أو بعد الجراحة — قرار فريق. الآراء الثانية مرحّب بها؛ وعندما تحتاج الحالة جراحة فائقة التخصص، يحدث التنسيق والإحالة بوضوح.",
      },
      {
        title: "٤. المتابعة والوقاية",
        body: "بعد العلاج: جدول مراقبة مكتوب، وعي بالأعراض، دعم التغذية والوزن. الوقاية مهمة فعلاً — إزالة القرح في التنظير تمنع سرطان القولون؛ علاج H. pylori يخفض خطر سرطان المعدة؛ والتدخين والكحول والوزن تغيّر الخطر على طول الجهاز. أفضل عملية سرطان هي التي لا تحتاجها أبداً.",
      },
    ],
    prepareTitle: "ماذا تحضر وكيف تستعد؟",
    prepareLead: "لزيارتك الأولى المتعلقة بالسرطان في CMC — وأحضر قريباً:",
    prepare: [
      "كل تقرير لديك: تنظير، خزعة، أقراص وتقارير CT/MRI، تحاليل الدم — الأصول مهمة.",
      "خط زمني واضح للأعراض: ما الذي تغير، ومتى، وكم سرعته.",
      "أدويةك — خاصة المميعات — الحساسية، والجراحات السابقة.",
      "أسئلتك — عن التشخيص، المرحلة، الخطة، احتمال الستوما، الكيميائي، التعافي. اكتبها.",
    ],
    faqTitle: "أسئلة المرضى عن السرطان",
    faqs: [
      {
        q: "هل هذا العرض يعني أن لدي سرطاناً؟",
        a: "معظم العلامات التحذيرية لها أسباب بريئة — لكن العلامات المستمرة تستحق فحصاً حقيقياً لا طمأنينة عبر الدردشة. الطريقة الوحيدة للمعرفة هي مسار التقييم؛ وإن كان سرطاناً، فإن اكتشافه مبكراً هو أقوى شيء لصالحك.",
      },
      {
        q: "هل الصورة تشخص السرطان؟",
        a: "لا. التصوير يشتبه ويُدرّج؛ فقط النسيج — الخزعة — يشخص. لهذا يأتي التنظير والخزعة أولاً، ولا يبدأ أي علاج على افتراض.",
      },
      {
        q: "هل سأحتاج فوهة (ستوما)؟",
        a: "كثير من الاستئصالات لا تحتاجها؛ وبعضها يحتاجها، وبعضها مؤقتاً. عندما يكون مرجحاً، يُناقش ويُخطط قبل الجراحة، وتُعلَّم إدارتها جيداً. لا تُفاجأ بها أبداً.",
      },
      {
        q: "هل جراحة السرطان بالمنظار بنفس جودة المفتوحة؟",
        a: "للسنطانات والمراحل المختارة، الاستئصال بالمنظار يتبع المبادئ الأورامية نفسها — الحواف نفسها وتنظيف العقد نفسه — بجروح أصغر وتعافٍ أسرع. الاختيار فردي؛ المعيار الأورامي لا يتغير.",
      },
      {
        q: "ماذا لو كان السرطان متقدماً؟",
        a: "تتغير الأهداف بصدق: السيطرة على المرض حيث أمكن (كيميائي، جراحة مختارة)، وجودة الحياة — تخفيف الانسداد أو النزيف أو الألم (دعامات، تحويل، تصريف، تغذية، مسكنات). أمل بدون وعود، وخطة في كل خطوة.",
      },
      {
        q: "لماذا السرعة مهمة؟",
        a: "في فحص الأعراض التحذيرية، التأخير يكلّف التدريج والنتائج. الحالات العاجلة تُعطى الأولوية. إن كانت لديك أعراض تحذيرية مستمرة، احجز الآن — لا الشهر القادم.",
      },
    ],
    ctaTitle: "احجز تقييماً صادقاً",
    ctaBody:
      "اطلب استشارة جراحة الجهاز الهضمي والأورام في مستشفى CMC الأهلي، شارع كويه، أربيل. يفتح نموذج الحجز مع تحديد هذه الخدمة مسبقاً.",
    whatsappPrefill: "مرحباً عيادة د. هرمان، أودّ طلب موعد استشارة جراحة الجهاز الهضمي/الأورام (عبر دليل سرطانات الجهاز الهضمي).",
    schemaConditionName: "Gastrointestinal cancers",
    schemaConditionAlt: ["Colorectal cancer", "Gastric cancer", "Oesophageal cancer", "Liver cancer", "Pancreatic cancer", "شێرپەنجە"],
    schemaProcedureName: "GI cancer surgery",
    schemaProcedureDescription:
      "Open and laparoscopic oncologic resections of the digestive tract — colorectal, gastric, oesophageal, liver and pancreatic surgery with lymph-node clearance — planned after endoscopic diagnosis (biopsy) and staging, as part of coordinated cancer care with oncology, with honest discussion of cure intent, symptom control and stoma possibility.",
    schemaBodyLocation: "Digestive tract",
  },
};

const THYROID: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "Thyroid & Parathyroid Surgery in Erbil | Dr. Harman Saber Nanekeli",
    metaDescription:
      "Thyroid nodules, goitre and thyroid disorders assessed in Erbil — ultrasound, guided biopsy when needed, and thyroid/parathyroid surgery with honest, guideline-based care.",
    keywords: [
      "thyroid surgery Erbil",
      "goitre Erbil",
      "thyroid nodule",
      "total thyroidectomy",
      "parathyroid surgery",
      "thyroid specialist Erbil",
    ],
    eyebrow: "Thyroid & Parathyroid · Patient Guide",
    h1: "Thyroid & Parathyroid Surgery in Erbil",
    lead:
      "The thyroid gland sits at the front of the neck and sets much of the body's pace through its hormones. Most thyroid problems — a nodule, a goitre, an overactive gland — are treatable; the first step is finding out precisely what is happening, because a lump in the neck spans everything from harmless to important.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · Senior Specialist in General & Laparoscopic Surgery",
    overviewTitle: "What is thyroid surgery about?",
    overview: [
      "The thyroid makes hormones that regulate energy, temperature and metabolism. It can misbehave in three main ways: growing lumps (nodules) or an overall enlargement (goitre), producing too much hormone (hyperthyroidism) or too little (hypothyroidism), or — in a minority — harbouring cancer.",
      "The reassuring majority: most thyroid nodules are benign, and most thyroid conditions are managed without an operation — with medicines, monitoring, or radioactive iodine arranged with the endocrine team. Surgery is recommended when there is a suspicious or confirmed cancer, a large or compressing goitre, an overactive gland that has not settled with other treatment, or a nodule that keeps growing.",
      "An honest note: a scan or a report describes a finding — it does not decide. The call on biopsy, medicines or surgery is made with your results in front of us, and when surgery is planned the real trade-offs are discussed openly: the chance of lifelong hormone tablets after total removal, and the small but real risks to the voice nerve and to calcium balance.",
    ],
    symptomsTitle: "When to book a thyroid assessment",
    symptomsLead: "Consider an assessment if one or more of these apply:",
    symptoms: [
      "A visible or felt lump at the front of the neck, or the neck looking thicker.",
      "Pressure symptoms: tightness, trouble swallowing, or discomfort when lying flat.",
      "Overactive-gland symptoms: palpitations, tremor, weight loss despite eating, heat intolerance, anxiety or disturbed sleep.",
      "Underactive-gland symptoms: tiredness, weight gain, cold intolerance, dry skin or low mood.",
      "A new persistent hoarseness or voice change.",
      "Abnormal thyroid hormones on blood tests, or a nodule found incidentally on a scan done for something else.",
    ],
    redFlagsTitle: "Urgent symptoms — seek emergency care",
    redFlagsLead: "Thyroid problems are usually slow — but treat these as emergencies:",
    redFlags: [
      "A hard neck mass that is growing quickly over days to weeks.",
      "Noisy breathing, stridor, or difficulty breathing or swallowing — possible compression of the windpipe or oesophagus. Seek emergency care now.",
      "A new hoarseness that does not settle — needs prompt review (possible nerve involvement).",
      "Fever with a painful, tender thyroid — possible acute thyroiditis.",
      "Palpitations with dizziness, fainting, or a very fast irregular pulse — especially with a known overactive gland.",
    ],
    redFlagsAction:
      "Breathing difficulty with a neck swelling is a same-day hospital emergency. Go to the emergency department now; do not wait for clinic hours or WhatsApp replies.",
    optionsTitle: "Care pathway: confirm what it is, then choose the treatment",
    optionsLead: "Thyroid care is diagnosis-led — the plan follows the findings, not the other way round:",
    options: [
      {
        title: "Assessment, blood tests & ultrasound",
        body:
          "A careful neck examination, thyroid hormone tests (TSH, free T4 ± T3), and a dedicated neck ultrasound that describes any nodule by its features. Blood tests tell us how the gland is working; the ultrasound tells us what it looks like — neither alone decides.",
      },
      {
        title: "Guided needle biopsy (FNA) when indicated",
        body:
          "Not every nodule needs a biopsy — the ultrasound decides which ones do. When it is indicated, a fine-needle biopsy (FNA) takes a small cell sample in clinic, and the report classifies the result (Bethesda) to say whether it is benign, uncertain or suspicious. Uncertain results may need a repeat or a different test — we explain exactly where you stand.",
      },
      {
        title: "Thyroid & parathyroid surgery",
        body:
          "Removal of half the gland (hemi-thyroidectomy) or the whole gland (total thyroidectomy), and exploration for parathyroid disease when indicated. Protecting the voice nerve and checking the calcium-regulating glands are standard parts of the operation; the incision follows a natural skin line. Benefits, alternatives and risks — hormone tablets, voice, calcium, bleeding — are compared openly at consent.",
      },
      {
        title: "Medical treatment & follow-up",
        body:
          "Many overactive glands are treated with medicines or radioactive iodine first — surgery is for selected cases. After total removal, one hormone tablet a day (levothyroxine) replaces what the gland did; most people feel completely normal on it. Follow-up checks hormones and calcium and adjusts the dose — a plan written down and reviewed with you.",
      },
    ],
    prepareTitle: "What to bring & how to prepare",
    prepareLead: "For your first CMC thyroid visit:",
    prepare: [
      "All reports: thyroid blood tests, ultrasound or scan images/discs, and any biopsy result.",
      "Your medicines — especially antithyroid drugs, hormone tablets, blood thinners and supplements (calcium, iodine).",
      "A short timeline: when the swelling or symptoms started, how they changed, and any family history of thyroid disease or thyroid cancer.",
      "Your top questions: whether a biopsy is needed, whether this could be cancer, whether you would need tablets for life, and what happens to your voice and calcium.",
    ],
    faqTitle: "Thyroid questions patients ask",
    faqs: [
      {
        q: "Does a thyroid nodule mean cancer?",
        a: "Usually not. Most nodules — the clear majority — are benign cysts or growths. But 'usually' is not 'always', which is why the ultrasound and, when indicated, the biopsy exist. Nobody should be told 'it is nothing' from a report alone, and nobody should assume the worst from a nodule.",
      },
      {
        q: "Will I need hormone tablets for life?",
        a: "If the whole gland is removed — yes, one tablet a day replaces the hormone, with simple blood tests to adjust the dose. If half is removed, the remaining half often keeps working and tablets are not always needed. We tell you which situation applies to you before the operation, not after.",
      },
      {
        q: "What about my voice?",
        a: "The nerve that moves the vocal cord runs close to the gland. Protecting it is a standard, deliberate part of the operation, and temporary voice tiredness is common after surgery and usually recovers. Permanent voice change is uncommon but real — it is part of the consent discussion, not a surprise.",
      },
      {
        q: "Is the scar obvious?",
        a: "The incision follows a natural skin line at the front of the neck and heals well for most people, though scar healing varies by individual. We talk through placement and scar care before surgery.",
      },
      {
        q: "Can an overactive thyroid be treated without surgery?",
        a: "Often yes — antithyroid drugs or radioactive iodine are first-line for many patients. Surgery is considered when the gland is large or compressing, when other treatments fail or are not tolerated, or when there is a suspicious nodule inside.",
      },
      {
        q: "What is parathyroid surgery for?",
        a: "The parathyroid glands — four small glands behind the thyroid — control calcium. When one becomes overactive, calcium rises and can cause kidney stones, bone thinning, tiredness or abdominal trouble. Surgery removes the overactive gland; the plan is built on the blood tests and scans.",
      },
    ],
    ctaTitle: "A thyroid problem that needs answers?",
    ctaBody:
      "Bring your reports — we will review them with you, decide what is actually needed (often it is less than feared), and plan treatment around the whole picture: at CMC Private Hospital, Erbil.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request a thyroid consultation appointment (via the thyroid guide).",
    schemaConditionName: "Thyroid disease",
    schemaConditionAlt: ["Thyroid nodule", "Goitre", "Hyperthyroidism"],
    schemaProcedureName: "Thyroidectomy",
    schemaProcedureDescription: "Surgical removal of part or all of the thyroid gland.",
    schemaBodyLocation: "Neck",
  },
  ku: {
    metaTitle: "نەشتەرگەری رژێنی دەرەقی و رژێنەکانی تەنیشت رژێنی دەرەقی لە هەولێر | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "گرێ، سستبوون و کێشەکانی رژێنی دەرەقی لە هەولێر هەڵسەنگاندن دەکرێن — سۆنار، بایۆپسی بە دووربین کاتێک پێویست بوو، و نەشتەرگەری رژێنی دەرەقی/رژێنەکانی تەنیشت رژێنی دەرەقی بە چارەسەری راستەقینە و بە پێی رێنمایییە نێودەوڵەتییەکان.",
    keywords: [
      "نەشتەرگەری رژێنی دەرەقی هەولێر",
      "سستبوون",
      "گرێی رژێنی دەرەقی",
      "هەڵگرتنی تەواوی رژێنی دەرەقی",
      "نەشتەرگەری رژێنەکانی تەنیشت رژێنی دەرەقی",
    ],
    eyebrow: "رژێنی دەرەقی · رێنمایی نەخۆش",
    h1: "نەشتەرگەری رژێنی دەرەقی و رژێنەکانی تەنیشت رژێنی دەرەقی لە هەولێر",
    lead:
      "رژێنی دەرەقی لە پێشەوەی مەغەزدا دانراوە و بە هۆرمۆنەکانی خۆی رێنمایی زۆربەی کارەکانی لەش دەکات. زۆربەی کێشەکانی رژێنی دەرەقی — گرێیەک، سستبوون، ژەهراویبوون — چارەسەرکراون؛ یەکەم هەنگاو ئەوەیە کە بە وردی دیار بکرێتەوە چی روودەدات، چونکە گرێیەک لە مەغەزدا دەگونجێتە هەموو شتێک لە زیان نەگونجاوەوە تا گرنگ.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
    overviewTitle: "نەشتەرگەری رژێنی دەرەقی دەربارەی چییە؟",
    overview: [
      "رژێنی دەرەقی هۆرمۆنێک دروست دەکات کە وزە، پلەی گەرمی و میتابۆلیزمی لەش رێکدەخات. سێ شێوەی سەرەکی هەیە بۆ هەڵەکردنی: گرێ (کۆڵەکی) یان گەورەبوونی گشتی (سستبوون)، زیاتبوونی هۆرمۆن (ژەهراویبوون) یان کەمبوونەوەی (کەمکاری)، و — لە کەمدا — شێرپەنجە.",
      "ئەو راستییەی دلۆڤانە: زۆربەی گرێکانی رژێنی دەرەقی گونجاون، و زۆربەی کێشەکان بەبێ نەشتەرگەری رێکدەکرێن — بە دەرمان، چاودێری، یان یۆدی رادیۆئەکتیڤ (بە هاوکاری تیمی ئەندۆکرین). نەشتەرگەری کاتێک پێشنیار دەکرێت کە گرێیەک گومان لێبکرێتەوە یان پشتگیری کراوە بێت بە شێرپەنجە، سستبوونەکی گەورە یان فشاردەر بێت، ژەهراویبوون بە دەرمان نەچاک بووبێت، یان گرێیەک بەردەوام گەورە ببێتەوە.",
      "تێبینی راستەقینە: راپۆرت و وێنە دۆزەوەیەک دەنووسێتەوە — بڕیار ناداتە. بڕیاری بایۆپسی، دەرمان یان نەشتەرگەری لە پێش ئەنجامەکانەکەت دەکرێت، و کاتێک نەشتەرگەری رێکدەکرێت، مامەڵەی راستەقینە دەکرێت: ئەگەری حەبی هۆرمۆن بۆ هەمیشە دوای دەرکردنی تەواو، و مەترسییەکانی بچووکە بەڵام راستەقینەکانی دەنگ و کالسیۆم.",
    ],
    symptomsTitle: "کەی سەردانی هەڵسەنگاندنی رژێنی دەرەقی بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "گرێیەک لە پێشەوەی مەغەزدا کە بینراوە یان هەست پێ دەکرێت، یان مەغەز قورستر دیار بکرێتەوە.",
      "نیشانەی فشار: تەنگی، ئاستەنگی لە دەرەکردن، یان نارەحەتی کاتێک بە درێژی دەنووکەیتەوە.",
      "نیشانەی زیاتکاری: لێدانی دڵ، دەستلێدان، کەمبوونەوەی وزن لەبەرچی خواردن، نەگونجان بە گەرمی، ترس یان بێخەوی.",
      "نیشانەی کەمکاری: ماندووبون، زیادبوونی وزن، نەگونجان بە سەر، وەشانی پێست، یان دۆخی دڵ تەنگ.",
      "خراپبوونی دەنگ یان گۆڕینی دەنگی بەردەوامی نوێ.",
      "هۆرمۆنی رژێنی دەرەقی نائاسایی لە تاقیکردنەوەی خوێندا، یان گرێیەک کە بە هۆکارێکی تر لە سۆناردا دۆزرایەوە.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — یەکسەر بڕۆ بۆ فریاکەوتنی",
    redFlagsLead: "کێشەکانی رژێنی دەرەقی بەهێواشی دەبن — بەڵام ئەمانە وەک فریاکەوتنی وەربگریت:",
    redFlags: [
      "تومەرێکی توندی مەغەز کە بە خێرایی لە چەند رۆژەوە تا چەند هەفتەیەکدا گەورە دەبێتەوە.",
      "دەنگی هاورووک، تینی، یان تەنگەنەفەسی یان دەرەکردن — لەوانەیە فشار لەسەر رێگای هەناسە یان دەرگای خواردن. یەکسەر بڕۆ بۆ فریاکەوتنی.",
      "خراپبوونی دەنگی نوێ کە ناچاک دەبێتەوە — پێویستی بە پێداچوونەوەی خێرا (لەوانەیە کاری دەنگ بەرگری بکرێت).",
      "تێکردن لەگەڵ رژێنی دەرەقیەکی ئازاردار و هەستیار — لەوانەیە هەوکردنی توندی رژێنی دەرەقی.",
      "لێدانی دڵ لەگەڵ سەرگیجان، ئەشکەوتین، یان دەنگێکی خێرای نائاسایی — بەتایبەت لەگەڵ ژەهراویبوونی ناسراو.",
    ],
    redFlagsAction:
      "هەناسە تەنگی لەگەڵ وەرمکردنی مەغەز فریاکەوتنییەکی یەک رۆژەی نەخۆشخانەیە. یەکسەر بڕۆ بۆ بەشی فریاکەوتنی؛ چاوەڕێی کاتی کلینیک یان وەڵامی واتساپ مەکە.",
    optionsTitle: "رێڕەوی چارەسەر: سەرەتا دیاری بکەرەوە چییە، پاشان چارەسەر هەڵبژێرە",
    optionsLead: "چارەسەری رژێنی دەرەقی بە دیاریکردنەوە دەستپێدەکات — پلانەکە شوێنی دۆزەوەکان دەکەوێت، نەک بەرەڤەری:",
    options: [
      {
        title: "هەڵسەنگاندن، تاقیکردنەوەی خوێن و سۆنار",
        body:
          "پشکنینەکی وردی مەغەز، تاقیکردنەوەی هۆرمۆنی رژێنی دەرەقی (TSH، free T4 ± T3)، و سۆناری تایبەتی مەغەز کە هەر گرێیەک بە تایبەتمەندییەکانی دەنووسێتەوە. تاقیکردنەوەکان دەڵێن غەیەکە چۆن کاردەکات؛ سۆنار دەڵێت چۆن دیارە — هیچیان بە تەنیا بڕیار نادات.",
      },
      {
        title: "بایۆپسی بە دووربین (FNA) کاتێک پێویست بوو",
        body:
          "نەهەموو گرێیەک پێویستی بە بایۆپسییە — سۆنار دەیکات کە کامیان پێویستی هەیە. کاتێک پێویست بوو، بایۆپسییەکی دووربینی نەرم (FNA) نموونەیەکی بچووکی خانە لە کلینیکدا دەگرێت، و راپۆرتەکە ئەنجامەکە دەخاتە ژێر (Bethesda) کە بڵێت گونجایە، نادیارە یان گومان لێدەکرێتەوە. ئەنجامی نادیار لەوانەیە پێویستی بە دووبارەکردنەوە یان تاقیکردنەوەیەکی تر بێت — بە روونی دەڵێین لە کوودا وەستاوەیت.",
      },
      {
        title: "نەشتەرگەری رژێنی دەرەقی و رژێنەکانی تەنیشت رژێنی دەرەقی",
        body:
          "دەرکردنی نیوەیەکی غەیەکە (hemi-thyroidectomy) یان تەواوی (هەڵگرتنی تەواوی رژێنی دەرەقی)، و گەڕان بەدوای رژێنەکانی تەنیشت رژێنی دەرەقی کاتێک پێویست بوو. پاراستنی دەنگ و پشکنینی رژێنەکانی رێکخەری کالسیۆم بەشی ئاسایی نەشتەرگەرییەکەن؛ کەوتەکە شوێنی هێڵی سروشتی پێست دەکەوێت. سوود، هەڵبژاردن و مەترسییەکان — حەبی هۆرمۆن، دەنگ، کالسیۆم، خوێن — لە کاتی رێژەدانەوەدا بە روونی بەراورد دەکرێن.",
      },
      {
        title: "چارەسەری دەرمانی و بەدواداچوون",
        body:
          "زۆر ژەهراویبوون سەرەتا بە دەرمان یان یۆدی رادیۆئەکتیڤ چارەسەر دەکرێن — نەشتەرگەری بۆ دۆخی هەڵبژێردراوە. دوای دەرکردنی تەواو، حەبێکی رۆژانە (levothyroxine) ئەو هۆرمۆنە دەگۆڕێتەوە؛ زۆربەی خەڵک بەسەری تەواو ئاسایی هەست دەکەن بەسەردا. بەدواداچوون هۆرمۆن و کالسیۆم دەپشکنێت و دەستی دەگۆڕێت — پلانێکی نووسراو کە لەگەڵت پێداچوونەوەی دەکرێت.",
      },
    ],
    prepareTitle: "چی بەگەڵ ببهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ یەکەم سەردانی رژێنی دەرەقی لە CMC:",
    prepare: [
      "هەموو راپۆرتەکان: تاقیکردنەوەی هۆرمۆنی رژێنی دەرەقی، وێنە/سی دیی سۆنار یان سکان، و ئەنجامی هەر بایۆپسییەک.",
      "لیستی دەرمانەکانت — بەتایبەت دەرمانی ژەهراویبوون، حەبی هۆرمۆن، دەرمانی کێکردنەوەی خوێن و ژەمەکان (کالسیۆم، یۆد).",
      "کورتەیەکی رۆژنامە: کەی وەرمکردن یان نیشانەکان دەستیان پێکرد، چۆن گۆڕیون، و هەر مێژوویەکی خێزانی لە کێشەکانی رژێنی دەرەقی یان شێرپەنجەی رژێنی دەرەقی.",
      "سەرەکییەکانت: ئایا بایۆپسی پێویستە؟ ئایا دەکرێت شێرپەنجە بێت؟ ئایا حەبی بۆ هەمیشەم پێویست دەبێت؟ دەنگ و کالسیۆمەکەم چی دەبن؟",
    ],
    faqTitle: "پرسیارەکانی نەخۆش دەربارەی رژێنی دەرەقی",
    faqs: [
      {
        q: "ئایا گرێی رژێنی دەرەقی یعنی شێرپەنجە؟",
        a: "بە ئاسایی نەخێر. زۆربەی گرێکان — زۆربەی گشتی — کیسە یان گەشەی گونجاون. بەڵام «بە ئاسایی» یعنی «هەمیشە» نا، بۆیە سۆنار و، کاتێک پێویست بوو، بایۆپسی هەن. هیچ کەس نابێت لە راپۆرتێکەوە بڵێت «هیچ نییە»، و هیچ کەس نابێت لە گرێیەکەوە خراپترین بیر بکاتەوە.",
      },
      {
        q: "ئایا حەبی هۆرمۆن بۆ هەمیشەم پێویست دەبێت؟",
        a: "ئەگەر تەواوی غەیەکە دەکرێتەوە — بەڵێ، حەبێکی رۆژانە هۆرمۆنەکە دەگۆڕێتەوە، لەگەڵ تاقیکردنەوەیەکی سادەی خوێن بۆ رێکخستنی دەستی. ئەگەر نیوەیەک دەکرێتەوە، نیوەی ماوە زۆرجار بەردەوام دەبێتە کاردان و پێویستی بە حەب نابێت. پێش نەشتەرگەری دەڵێین کام دۆخت پەیوەندیدارە، نەک دواییدا.",
      },
      {
        q: "دەنگەکەم چی دەبێت؟",
        a: "ئەو ئەنجامەی دەنگ هێد دەکات لە نزیکی غەیەکەدا دەڕێت. پاراستنی بەشی رێکراو و ئاسایی نەشتەرگەرییەکەیە، و ماندووبونی کاتی دەنگ دوای نەشتەرگەری ئاساییە و زۆرجار چاک دەبێتەوە. گۆڕینی بەردەوامی دەنگ کەمە بەڵام راستەقینەیە — بەشێکی رێژەدانەوەیە، نەک سوپرایزێک.",
      },
      {
        q: "ئایا چەکنەکە دیارە؟",
        a: "کەوتەکە شوێنی هێڵی سروشتی پێستی پێشەوەی مەغەز دەکەوێت و بۆ زۆربەی خەڵک باش دەچاکێت، گەرچی چاکبوونەوەی چەکن بە کەس جیاوازە. پێش نەشتەرگەری لەسەر شوێن و چاودێری چەکن قسە دەکەین.",
      },
      {
        q: "ئایا ژەهراویبوون دەکرێت بەبێ نەشتەرگەری چارەسەر بکرێت؟",
        a: "زۆرجار بەڵێ — دەرمانی دژی ژەهراویبوون یان یۆدی رادیۆئەکتیڤ یەکەم هەڵبژاردنی زۆر نەخۆشن. نەشتەرگەری کاتێک بیر دەکرێتەوە کە غەیەکە گەورە یان فشاردەر بێت، چارەسەرەکانی تر سەرکەوتوو نەبن یان نەگونجێن، یان گرێیەکی گومان لێکراو لەناودا بێت.",
      },
      {
        q: "نەشتەرگەری رژێنەکانی تەنیشت رژێنی دەرەقی بۆ چییە؟",
        a: "رژێنەکانی تەنیشت رژێنی دەرەقی — چوار رژێنەی بچووک لە پشتی رژێنی دەرەقیدا — کالسیۆم رێکدەخەن. کاتێک یەکێک زیاد چالاک دەبێت، کالسیۆم بەرز دەبێتەوە و دەکرێت بەردی جەگەر، باریکبوونی ئێسک، ماندووبون یان کێشی سک دروست بکات. نەشتەرگەری ئەو رژێنەی زیاد چالاک دەدات؛ پلانەکە لەسەر تاقیکردنەوەی خوێن و سکانەوە دادەنرێت.",
      },
    ],
    ctaTitle: "کێشەیەکی رژێنی دەرەقیت هەیە کە پێویستی بە وەڵامە؟",
    ctaBody:
      "راپۆرتەکانەکانت بەگەڵ ببهێنە — لەگەڵت پێداچوونەوەیان دەکەین، دیاری دەکەین چی راستەقینە پێویستە (زۆرجار کەمترە لەوەی بیر دەکەیتەوە)، و چارەسەر بەسەر تەواوی وێنەکە رێکدەخەین: لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
    whatsappPrefill: "سڵاو کلینیک د. هەرمان، دەمەوێت نۆرەیەکی راوێژی رژێنی دەرەقی داوا بکەم (بە رێنمایی رژێنی دەرەقی).",
    schemaConditionName: "Thyroid disease",
    schemaConditionAlt: ["Thyroid nodule", "Goitre", "Hyperthyroidism"],
    schemaProcedureName: "Thyroidectomy",
    schemaProcedureDescription: "Surgical removal of part or all of the thyroid gland.",
    schemaBodyLocation: "Neck",
  },
  ar: {
    metaTitle: "جراحة الغدة الدرقية والجارات الدرقية في أربيل | د. هرمان صابر نانەکەلی",
    metaDescription:
      "تقييم عقيدات الدرقية والغُؤور واضطرابات الدرقية في أربيل — الموجات فوق الصوتية والخزعة الموجهة عند الحاجة، وجراحة الدرقية والجارات الدرقية بعناية صادقة ووفق الإرشادات العالمية.",
    keywords: [
      "جراحة الدرقية أربيل",
      "الغُؤور",
      "عقيدة الدرقية",
      "استئصال الغدة الدرقية كاملة",
      "جراحة الجارات الدرقية",
    ],
    eyebrow: "الغدة الدرقية والجارات الدرقية · دليل المريض",
    h1: "جراحة الغدة الدرقية والجارات الدرقية في أربيل",
    lead:
      "تقع الغدة الدرقية في مقدمة الرقبة وتضبط كثيراً من إيقاعات الجسم عبر هرموناتها. معظم مشاكل الدرقية — عقدة، تضخم (الغُؤور)، فرط نشاط — قابلة للعلاج؛ والخطوة الأولى هي معرفة ما يحدث بدقة، لأن كتلة في الرقبة قد تعني كل شيء من البريء إلى المهم.",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · أخصائي أول في الجراحة العامة والجراحة بالمنظار",
    overviewTitle: "ما هي جراحة الدرقية؟",
    overview: [
      "تنتج الدرقية هرموناً ينظم الطاقة ودرجة الحرارة والاستقلاب. قد تعطل بثلاث طرق رئيسية: عقد (عقيدات) أو تضخم عام (الغُؤور)، إنتاج هرمون زائد (فرط النشاط) أو ناقص (خمول)، أو — في الأقلية — سرطان.",
      "الأغلبية مطمئنة: معظم عقيدات الدرقية حميدة، ومعظم حالات الدرقية تُدار دون جراحة — بالأدوية أو المراقبة أو اليود المشع بتنسيق مع فريق الغدد. تُنصح الجراحة عند شبهة أو إصابة سرطان، أو غُؤور كبير أو ضاغط، أو فرط نشاط لم يستجب للعلاج، أو عقدة تنمو باستمرار.",
      "ملاحظة صادقة: التقرير أو الصورة يصف وجوداً — لا يقرر. قرار الخزعة أو الدواء أو الجراحة يُتخذ أمام نتائجك، وعند التخطيط للجراحة تُناقش المبادلات بصدق: احتمال أقراص الهرمون مدى الحياة بعد الإزالة الكاملة، والمخاطر الصغيرة لكن الحقيقية على الصوت والتوازن الكالسيومي.",
    ],
    symptomsTitle: "متى تزور تقييم الدرقية؟",
    symptomsLead: "فكّر في التقييم إذا كان واحداً أو أكثر من هذه ينطبق عليك:",
    symptoms: [
      "كتلة مرئية أو محسوسة في مقدمة الرقبة، أو امتلاء الرقبة.",
      "أعراض الضغط: ضيق، صعوبة البلع، أو انزعاج عند الاستلقاء.",
      "أعراض فرط النشاط: خفقان، رعشة، فقدان وزن رغم الأكل، عدم تحمّل الحرارة، قلق أو اضطراب النوم.",
      "أعراض الخمول: تعب، زيادة وزن، برودة، جفاف الجلد، أو معنويات منخفضة.",
      "بحة جديدة مستمرة أو تغير في الصوت.",
      "هرمونات غير طبيعية في تحاليل الدم، أو عقدة عُثر عليها بالصدفة في صورة لأمر آخر.",
    ],
    redFlagsTitle: "علامات تستدعي الطوارئ",
    redFlagsLead: "مشاكل الدرقية غالباً بطيئة — لكن عامل هذه على أنها طوارئ:",
    redFlags: [
      "كتلة رقبة صلبة تنمو بسرعة خلال أيام إلى أسابيع.",
      "صوت مصحوب بصفير، أو ضيق تنفس أو صعوبة بلع — احتمال انضغاط القصبة الهوائية أو المريء. اطلب الطوارئ الآن.",
      "بحة جديدة لا تزول — تحتاج مراجعة سريعة (احتمال إصابة العصب).",
      "حمى مع درقية مؤلمة وحساسة — التهاب درقية حاد.",
      "خفقان مع دوخة أو إغماء أو نبض سريع غير منتظم — خاصة مع فرط نشاط معروف.",
    ],
    redFlagsAction:
      "ضيق التنفس مع تورم الرقبة حالة طارئة في المستشفى اليوم نفسه. اذهب إلى قسم الطوارئ الآن؛ لا تنتظر موعد العيادة أو ردّ واتساب.",
    optionsTitle: "مسار الرعاية: أكّد ما هو أولاً، ثم اختر العلاج",
    optionsLead: "رعاية الدرقية يقودها التشخيص — الخطة تتبع النتائج لا العكس:",
    options: [
      {
        title: "التقييم والتحاليل والموجات فوق الصوتية",
        body:
          "فحص رقبة دقيق، تحاليل هرمونات الدرقية (TSH، free T4 ± T3)، وموجات فوق صوتية مخصصة للرقبة تصف أي عقدة بخصائصها. التحاليل تخبرنا كيف تعمل الغدة؛ والموجات تخبرنا كيف تبدو — ولا يقرر أيٌّ منها وحده.",
      },
      {
        title: "الخزعة بالإبرة الموجهة (FNA) عند الحاجة",
        body:
          "ليست كل عقدة تحتاج خزعة — الموجات فوق الصوتية تحدد أيها يحتاج. وعند الحاجة، تأخذ خزعة الإبرة الدقيقة (FNA) عينة خلايا صغيرة في العيادة، ويصنّف التقرير النتيجة (Bethesda) لتوضيح ما إذا كانت حميدة أو غير مؤكدة أو مشبوهة. النتائج غير المؤكدة قد تحتاج إعادة أو اختباراً آخر — نوضح لك موقعك بالضبط.",
      },
      {
        title: "جراحة الدرقية والجارات الدرقية",
        body:
          "إزالة نصف الغدة (استئصال نصفي) أو الغدة كاملة (استئصال كامل)، واستكشاف الجارات الدرقية عند الحاجة. حماية عصب الصوت والتحقق من الغدد المنظمة للكالسيوم جزء أساسي من العملية؛ والشق يتبع خطاً طبيعياً في الجلد. الفوائد والبدائل والمخاطر — أقراص الهرمون، الصوت، الكالسيوم، النزيف — تُقارن بوضوح عند الموافقة.",
      },
      {
        title: "العلاج الدوائي والمتابعة",
        body:
          "كثير من حالات فرط النشاط تُعالج بالأدوية أو اليود المشع أولاً — الجراحة للحالات المختارة. بعد الإزالة الكاملة، قرص هرمون واحد يومياً (Levothyroxine) يعوّض وظيفة الغدة؛ ومعظمنا يشعر بحياة طبيعية تماماً عليه. المتابعة تفحص الهرمونات والكالسيوم وتعدّل الجرعة — خطة مكتوبة تُراجع معك.",
      },
    ],
    prepareTitle: "ماذا تحضر وكيف تستعد؟",
    prepareLead: "لزيارتك الأولى للدرقية في CMC:",
    prepare: [
      "كل التقارير: تحاليل هرمونات الدرقية، صور/أقراص الموجات فوق الصوتية أو الأشعة، وأي نتيجة خزعة.",
      "أدويةك — خاصة أدوية فرط النشاط، أقراص الهرمون، المميعات والمكمّلات (كالسيوم، يود).",
      "خط زمني موجز: متى بدأ التورم أو الأعراض، كيف تغيّرت، وأي تاريخ عائلي لأمراض أو سرطان الدرقية.",
      "أسئلتك: هل أحتاج خزعة؟ هل قد يكون هذا سرطاناً؟ هل سأحتاج أقراصاً مدى الحياة؟ ماذا يحدث لصوتي وكالسيومي؟",
    ],
    faqTitle: "أسئلة المرضى عن الدرقية",
    faqs: [
      {
        q: "هل عقدة الدرقية تعني سرطاناً؟",
        a: "عادةً لا. معظم العقد — الأغلبية الواضحة — كيسات أو نموات حميدة. لكن «عادةً» ليست «دائماً»، ولهذا exist الموجات فوق الصوتية وعند الحاجة الخزعة. لا ينبغي لأحد أن يُقال له «لا شيء» من تقرير وحده، ولا لأحد أن يفترض الأسوأ من عقدة.",
      },
      {
        q: "هل سأحتاج أقراص الهرمون مدى الحياة؟",
        a: "إذا أُزيلت الغدة كاملة — نعم، قرص واحد يومياً يعوّض الهرمون، مع تحاليل بسيطة لضبط الجرعة. إذا أُزيل النصف، غالباً يستمر النصف الباقي بالعمل ولا تلزم الأقراص دائماً. نخبرك بأي حالة تنطبق عليك قبل العملية لا بعدها.",
      },
      {
        q: "ماذا عن صوتي؟",
        a: "العصب الذي يحرّك الحبل الصوتي يمر قرب الغدة. حمايته جزء أساسي ومتعمّد من العملية، وإعياء الصوت المؤقت شائع بعد الجراحة ويتعافى عادةً. التغير الدائم للصوت غير شائع لكنه حقيقي — هو جزء من مناقشة الموافقة، لا مفاجأة.",
      },
      {
        q: "هل الندبة واضحة؟",
        a: "الشق يتبع خطاً طبيعياً في جلد مقدمة الرقبة ويلتحم جيداً لدى معظم الناس، وإن كانت التئام الندبة تختلف بين الأفراد. نتحدث عن الموضع ورعاية الندبة قبل الجراحة.",
      },
      {
        q: "هل يمكن علاج فرط نشاط الدرقية دون جراحة؟",
        a: "غالباً نعم — أدوية فرط النشاط أو اليود المشع هي الخط الأول لكثير من المرضى. تُفكر الجراحة عندما تكون الغدة كبيرة أو ضاغطة، أو فشلت العلاجات الأخرى أو لم تُتحمَّل، أو وُجدت عقدة مشبوهة داخل الغدة.",
      },
      {
        q: "لماذا جراحة الجارات الدرقية؟",
        a: "الجارات الدرقية — أربع غدد صغيرة خلف الدرقية — تتحكم بالكالسيوم. عندما تصبح إحداها فائقة النشاط، يرتفع الكالسيوم وقد يسبب حصوات الكلى، وهزال العظام، التعب أو مشاكل بطنية. الجراحة تزيل الغدة الفائقة النشاط؛ والخطة تُبنى على التحاليل والصور.",
      },
    ],
    ctaTitle: "مشكلة درقية تحتاج إجابات؟",
    ctaBody:
      "أحضر تقاريرك — نراجعها معك، ونقرر ما هو مطلوب فعلاً (غالباً أقل مما تخاف)، ونخطط للعلاج على الصورة الكاملة: في مستشفى CMC الأهلي، أربيل.",
    whatsappPrefill:
      "مرحباً عيادة د. هرمان، أودّ طلب موعد استشارة الغدة الدرقية (عبر دليل الدرقية).",
    schemaConditionName: "Thyroid disease",
    schemaConditionAlt: ["Thyroid nodule", "Goitre", "Hyperthyroidism"],
    schemaProcedureName: "Thyroidectomy",
    schemaProcedureDescription: "Surgical removal of part or all of the thyroid gland.",
    schemaBodyLocation: "Neck",
  },
};

const BREAST: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "Breast Surgery & Breast Care in Erbil | Dr. Harman Saber Nanekeli",
    metaDescription:
      "Breast lumps and early breast-cancer detection in Erbil — triple assessment, needle biopsy, breast-conserving surgery, mastectomy and axillary care, planned with a team and explained honestly.",
    keywords: [
      "breast surgery Erbil",
      "breast lump Erbil",
      "breast cancer Erbil",
      "mastectomy",
      "axillary clearance",
      "breast specialist Erbil",
    ],
    eyebrow: "Breast Surgery · Patient Guide",
    h1: "Breast Surgery & Breast Care in Erbil",
    lead:
      "Most breast changes — a lump, a pain, a discharge — turn out to be harmless. But the only way to know is a proper assessment, and early detection genuinely changes outcomes. This guide explains what breast assessment involves, when surgery helps, and how breast cancer is treated as team care — honestly, without guarantees and without fear.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · Senior Specialist in General & Laparoscopic Surgery",
    overviewTitle: "What is breast care about?",
    overview: [
      "Breast lumps are common and mostly benign: cysts, fibroadenomas and hormone-related changes account for the clear majority — at every age. The point of assessment is not to alarm; it is to sort the 'nothing to worry about' from the 'needs action', quickly and kindly.",
      "When it is cancer: the answer comes from tissue — a needle biopsy — never from a photo or a chat. Then come staging scans to map the disease, and a plan built by the team: surgery (breast-conserving or mastectomy), ± oncology and radiotherapy, ± hormone therapy. The oncological standard does not change; how it is delivered is tailored to you.",
      "What we promise and do not promise: we never promise cure — no one honestly can. We promise fast assessment where it matters, honest staging, a clear plan, and team coordination. No step is ever a surprise: margins, nodes, reconstruction and arm-swelling risk are discussed before surgery, not after.",
    ],
    symptomsTitle: "When to book a breast assessment",
    symptomsLead: "Consider an assessment if one or more of these apply:",
    symptoms: [
      "A new lump or thickening in the breast or armpit.",
      "Skin changes: dimpling, puckering, or an orange-peel texture.",
      "Nipple changes: new inversion, or any bloody or clear discharge.",
      "Persistent localised breast pain (usually hormonal and harmless — but persistent pain deserves review).",
      "A lump or swelling in the armpit.",
      "Any new change in shape or size that persists beyond one cycle.",
    ],
    redFlagsTitle: "Urgent symptoms — seek prompt care",
    redFlagsLead: "Most breast changes are not emergencies — but treat these as urgent:",
    redFlags: [
      "A hard, irregular, fixed lump in the breast or armpit.",
      "A red, hot, swollen breast that does not settle — especially if antibiotics did not help (possible inflammatory cancer).",
      "Skin ulceration or a wound on the breast that will not heal.",
      "Bloody nipple discharge.",
      "A new lump with a strong family history (mother, sister) or previous breast cancer.",
    ],
    redFlagsAction:
      "An inflamed or ulcerated breast, or a hard fixed lump, needs same-week hospital review. Go to the emergency department for severe symptoms; book urgently at CMC otherwise — do not wait a month.",
    optionsTitle: "Care pathway: assess, confirm, then treat as a team",
    optionsLead: "Breast care is assessment-led — the plan follows the tissue and the stage:",
    options: [
      {
        title: "Triple assessment",
        body:
          "Clinical examination by the surgeon, age-appropriate imaging (ultrasound and/or mammography), and a needle sample when indicated. All three together give the answer; one alone rarely does.",
      },
      {
        title: "Needle biopsy (core or FNA)",
        body:
          "A small tissue sample under local anaesthetic decides what a lump is — benign, or something that needs treatment. Tissue is the answer; no treatment for cancer is ever started on an assumption.",
      },
      {
        title: "Breast surgery",
        body:
          "Breast-conserving surgery (lumpectomy) when it is oncologically safe, mastectomy when it is not, sentinel-node sampling to plan the axilla, and axillary clearance when nodes are involved. Reconstruction options — immediate or delayed — are discussed before any decision. Benefits and trade-offs (scar, sensation, arm-swelling risk) are compared openly at consent.",
      },
      {
        title: "Team care & follow-up",
        body:
          "Cancer care is a team: surgery, oncology, radiotherapy and hormone therapy where indicated, with nutrition and psychological support. After treatment there is a written surveillance plan and breast-awareness guidance — you know what to watch for.",
      },
    ],
    prepareTitle: "What to bring & how to prepare",
    prepareLead: "For your first CMC breast visit:",
    prepare: [
      "All imaging: ultrasound/mammography discs and reports, plus any previous biopsy.",
      "A clear note of when the change appeared and whether it follows your menstrual cycle.",
      "Family history: which relatives, what cancer, at what age.",
      "Your questions: whether this is cancer, whether the breast can be conserved, about nodes, reconstruction and arm swelling — write them down.",
    ],
    faqTitle: "Breast questions patients ask",
    faqs: [
      {
        q: "Does a breast lump mean cancer?",
        a: "Most lumps are benign — cysts, fibroadenomas, hormonal changes. But 'most' is not 'all', and assessment is quick. The only way to know is the assessment pathway; if it is cancer, finding it early is the strongest thing in your favour.",
      },
      {
        q: "Will I need the whole breast removed?",
        a: "Not always. Many early cancers are treated with breast-conserving surgery plus radiotherapy. Mastectomy is chosen when the disease or the breast makes conservation unsafe. The decision is made with you, by the team — not for you.",
      },
      {
        q: "What is a sentinel node biopsy?",
        a: "The first nodes the cancer would reach are tested; this plans whether more treatment to the armpit is needed, and spares unnecessary clearance for many women.",
      },
      {
        q: "Will I need chemotherapy?",
        a: "It depends on the type and stage of the cancer — decided by the team with oncology. We explain why, not just that. Nothing is promised before staging.",
      },
      {
        q: "Can breast cancer be cured?",
        a: "Many breast cancers are treated with excellent long-term outcomes, especially when found early. We never promise cure — we promise a fast, honest, complete plan and coordination with the oncology team. Hope without guarantees, a plan at every step.",
      },
      {
        q: "What about reconstruction?",
        a: "Options exist for most women — immediate or delayed, implant or own tissue. It is discussed before surgery, and choosing not to reconstruct is equally valid. The choice is yours, made with full information.",
      },
    ],
    ctaTitle: "A breast change that needs answers?",
    ctaBody:
      "Bring your reports — we will review them with you, arrange what is actually needed, and plan treatment around the whole picture: at CMC Private Hospital, Erbil.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request a breast consultation appointment (via the breast guide).",
    schemaConditionName: "Breast cancer",
    schemaConditionAlt: ["Breast lump", "Fibroadenoma"],
    schemaProcedureName: "Breast surgery",
    schemaProcedureDescription: "Surgical treatment of breast conditions, including breast-conserving surgery and mastectomy.",
    schemaBodyLocation: "Breast",
  },
  ku: {
    metaTitle: "نەشتەرگەری مەمک و چاودێری مەمک لە هەولێر | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "گرێ و دەستنیشانکردنی زووی شێرپەنجەی مەمک لە هەولێر — هەڵسەنگاندنی سێ لایەنە، بایۆپسی بە دووربین، نەشتەرگەری پاراستنی مەمک، دەرکردنی مەمک و چاودێری بن کەوش، بە کاری تیمی و باسی راستەقینە.",
    keywords: [
      "نەشتەرگەری مەمک هەولێر",
      "گرێی مەمک",
      "شێرپەنجەی مەمک هەولێر",
      "دەرکردنی مەمک",
      "پاککردنەوەی لیمفەگرێکانی بن باڵ",
    ],
    eyebrow: "نەشتەرگەری مەمک · رێنمایی نەخۆش",
    h1: "نەشتەرگەری مەمک و چاودێری مەمک لە هەولێر",
    lead:
      "زۆربەی گۆڕانکارییەکانی مەمک — گرێ، ئازار، زەوی — بێ زیان دەبن. بەڵام یەکەم رێگای ناسینەوەیان هەڵسەنگاندنێکی راستەقینەیە، و دەستنیشانکردنی زوو راستی کاریگەری گەورەی هەیە لە ئەنجامەکان. ئەم رێنمایییە دەیچێنێتەوە هەڵسەنگاندنی مەمک چی تێدەگونجێت، کەی نەشتەرگەری سوود دەبەخشێت، و چۆن شێرپەنجەی مەمک وەک کاری تیمی چارەسەر دەکرێت — بە راستەقینە، بەبێ بەڵێنی سوورکەوتن و بەبێ ترس.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
    overviewTitle: "چاودێری مەمک دەربارەی چییە؟",
    overview: [
      "گرێی مەمک ئاساییە و زۆربەی گونجاون: کیسە، فایبرۆادێنۆما و گۆڕانکارییەکانی پەیوەندیدار بە هۆرمۆن زۆربەی گشتی دەگونجێنەوە — لە هەموو تەمەنێکدا. مەبەستی هەڵسەنگاندن نە ترساندنە؛ سواڵی «هیچ نییە» لە «پێویستی بە هەنگاوە» بە خێرایی و بە میهرەبانی دەبێتەوە.",
      "کاتێک شێرپەنجە بێت: وەڵامەکە لە بافتەوە دێت — بایۆپسی بە دووربین — هەرگیز لە وێنە یان قسەکردنەوە. پاشان سکانی پلەبەندی دێت بۆ نەخشەکردنی نەخۆشییەکە، و پلانێک لەلایەن تیمەکەوە دادەنرێت: نەشتەرگەری (پاراستنی مەمک یان دەرکردنی مەمک)، ± ئۆنکۆلۆجی و رادیۆتێراپی، ± هۆرمۆنتێراپی. پەیوەندی ئۆنکۆلۆجی راستەقینە ناگۆڕێت؛ چۆنیەتی جێبەجێکردنی بۆ تۆ دیار دەکرێت.",
      "ئەوەی بەڵێمان دەڵێین و ناڵێین: هەرگیز بەڵێنی سوورکەوتن ناداتەوە — هیچ کەس بە راستی ناتوانێت. بەڵێمان دەڵێین بە هەڵسەنگاندنی خێرا کاتێک گرنگە، پلەبەندی راستەقینە، پلانێکی روون، و هاوکاری تیمی. هیچ هەنگاوێک هەرگیز سوپرایز نابێت: لێواری، گرێکان، دووبارەدروستکردنەوە و مەترسی وەرمکردنی دەست پێش نەشتەرگەری دەکرێتەوە، نەک دواییدا.",
    ],
    symptomsTitle: "کەی سەردانی هەڵسەنگاندنی مەمک بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "گرێ یان قورسبوونی نوێ لە مەمک یان بن کەوشدا.",
      "گۆڕانکاری پێست: کەوتنەوە، کێشان، یان شێوەی پێستی ئاپەڵسەنج.",
      "گۆڕانکاری سەری مەمک: کەوتنەوەی نوێ، یان هەر زەویەکی خوێنین یان روون.",
      "ئازاری بەردەوامی مەمک لە شوێنێکی دیار — بە ئاسایی هۆرمۆنیە و بێ زیانە — بەڵام ئازاری بەردەوام شایستەی پێداچوونەوەیە.",
      "گرێ یان وەرمکردنێک لە بن کەوشدا.",
      "هەر گۆڕانکاریەکی نوێ لە شێوە یان قەبارەدا کە لە یەک سایکڵەوە زیات بەردەوام بێت.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — بە خێرایی پێداچوونەوە بکە",
    redFlagsLead: "زۆربەی گۆڕانکارییەکانی مەمک فریاکەوتنی نییە — بەڵام ئەمانە بە خێرایی وەربگریت:",
    redFlags: [
      "گرێیەکی توند، نائاسایی و جێگیر لە مەمک یان بن کەوشدا.",
      "مەمکێکی سوور، گەرم و وەرمکراو کە ناچاک دەبێتەوە — بەتایبەت ئەگەر دەرمانی میکرۆبی یارمەتی نەدابوو (لەوانەیە شێرپەنجەی هەوکردنی).",
      "شکستنەبوونی پێست یان برینێک لەسەر مەمک کە ناچاک دەبێتەوە.",
      "زەوی خوێنین لە سەری مەمکەوە.",
      "گرێیەکی نوێ لەگەڵ مێژووی گەورەی خێزانی (دایک، خوشک) یان شێرپەنجەی مەمکی پێشتر.",
    ],
    redFlagsAction:
      "مەمکێکی هەوکراو یان بریندار، یان گرێیەکی توندی جێگیر، پێویستی بە پێداچوونەوەی نەخۆشخانەی هەفتەی ئێستایە. بۆ نیشانەی توند بڕۆ بۆ فریاکەوتنی؛ جیاتی ئەوە بە خێرایی نۆرە لە CMC بکە — چاوەڕێی مانگ مەکە.",
    optionsTitle: "رێڕەوی چارەسەر: هەڵسەنگاندن، پشتگیری، پاشان چارەسەر بە تیم",
    optionsLead: "چاودێری مەمک بە هەڵسەنگاندن دەستپێدەکات — پلانەکە شوێنی بافتە و پلەکە دەکەوێت:",
    options: [
      {
        title: "هەڵسەنگاندنی سێ لایەنە",
        body:
          "پشکنینی کلینیکی لەلایەن نەشتەرگەرەکەوە، وێنەگرتنی گونجاو بە تەمەن (سۆنار و/یان مامۆگرافی)، و نموونەیەکی دووربین کاتێک پێویست بوو. هەر سێیان لەگەڵ یەکتر وەڵامەکە دەدەن؛ یەکیان بە تەنیا کەم جار وەڵام دەدات.",
      },
      {
        title: "بایۆپسی بە دووربین (core یان FNA)",
        body:
          "نموونەیەکی بچووکی بافتە بە بێهێستانی ناوەڕاست دیاری دەکات گرێیەک چییە — گونجایە، یان شتێکەی پێویستی بە چارەسەری. بافتە وەڵامەکەیە؛ هەرگیز چارەسەری شێرپەنجە لەسەر بیرۆکە دەستپێ ناکرێت.",
      },
      {
        title: "نەشتەرگەری مەمک",
        body:
          "نەشتەرگەری پاراستنی مەمک (lumpectomy) کاتێک بە ئاسایی ئۆنکۆلۆجی گونجاو بێت، دەرکردنی مەمک (mastectomy) کاتێک نەگونجێت، نموونەگرتنی یەکەم گرێکان بۆ پلانکردنی بن کەوش، و پاککردنەوەی لیمفەگرێکانی بن باڵ کاتێک گرێکان بەرگریان تێدابێت. هەڵبژاردنی دووبارەدروستکردنەوە — رەنگە راستەوخۆ یان دواتر — پێش هەر بڕیارێک دەکرێتەوە. سوود و مامەڵەی راستەقینە (چەکن، هەست، مەترسی وەرمکردنی دەست) لە کاتی رێژەدانەوەدا بە روونی بەراورد دەکرێن.",
      },
      {
        title: "کاری تیمی و بەدواداچوون",
        body:
          "چارەسەری شێرپەنجە تیمێکە: نەشتەرگەری، ئۆنکۆلۆجی، رادیۆتێراپی و هۆرمۆنتێراپی کاتێک پێویست بوو، لەگەڵ پشتگیری خۆراک و دەروونی. دوای چارەسەر پلانێکی نووسراوی چاودێری هەیە، و رێنمایی ئاگاداری مەمک — تۆ دەزانیت بۆ چی چاوەڕێ بکەیت.",
      },
    ],
    prepareTitle: "چی بەگەڵ ببهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ یەکەم سەردانی مەمک لە CMC:",
    prepare: [
      "هەموو وێنەکان: سی دی و راپۆرتی سۆنار/مامۆگرافی، لەگەڵ هەر بایۆپسییەکی پێشتر.",
      "تێبینی روون لەوەی کەی گۆڕانکارییەکە دەردەکەوێت و ئایا شوێنی سایکڵی مانگانەت دەکەوێت.",
      "مێژووی خێزانی: کام خزم، چ شێرپەنجەیەک، لە چ تەمەنێکدا.",
      "پرسیارەکانت: ئایا ئەمە شێرپەنجەیە؟ ئایا مەمک دەکرێت پاراستبێت؟ دەربارەی گرێکان، دووبارەدروستکردنەوە و وەرمکردنی دەست — بنووسەرێ.",
    ],
    faqTitle: "پرسیارەکانی نەخۆش دەربارەی مەمک",
    faqs: [
      {
        q: "ئایا گرێی مەمک یعنی شێرپەنجە؟",
        a: "زۆربەی گرێکان گونجاون — کیسە، فایبرۆادێنۆما، گۆڕانکاری هۆرمۆنی. بەڵام «زۆربە» یعنی «هەموو» نا، و هەڵسەنگاندن خێرایە. یەکەم رێگای ناسینەوە ئەوەیە؛ و ئەگەر شێرپەنجە بوو، دۆزینەوەی زوو تەرین شتێکەی لە سودت.",
      },
      {
        q: "ئایا پێویستە تەواوی مەمکەکەم دەکرێتەوە؟",
        a: "هەمیشە نا. زۆر شێرپەنجەی سەرەتایی بە نەشتەرگەری پاراستنی مەمک لەگەڵ رادیۆتێراپی چارەسەر دەکرێن. دەرکردنی مەمک کاتێک هەڵدەبژێرێت کە نەخۆشییەکە یان مەمکەکە پاراستن نەگونجێنێت. بڕیارەکە لەگەڵت، لەلایەن تیمەکەوە دەکرێت — نەک بۆت.",
      },
      {
        q: "بایۆپسی یەکەم گرێکان چییە؟",
        a: "ئەو گرێ سەرەتایانەی شێرپەنجە بۆان دەگات تاقی دەکرێنەوە؛ ئەوە پلان دەکات ئایا چارەسەری زیاتر بۆ بن کەوش پێویستە، و لە زۆر ژنان چاودێری نەپێویست دەپارێزێت.",
      },
      {
        q: "ئایا کێمۆتێراپی پێویستم دەبێت؟",
        a: "بە جۆر و پلەی شێرپەنجەکەوە دەکرێت — لەلایەن تیمەکەوە لەگەڵ ئۆنکۆلۆجی بڕیار دەکرێت. هۆکارەکەمان دەڵێین، نەک تەنها ئەوەی پێویستە. هیچ شتێک پێش پلەبەندی بەڵێن نادرێت.",
      },
      {
        q: "ئایا شێرپەنجەی مەمک دەکرێت چاک بێتەوە؟",
        a: "زۆر شێرپەنجەی مەمک ئەنجامێکی زۆر باشی درێژخۆیان هەیە، بەتایبەت کاتێک زوو دەبینرێتەوە. هەرگیز بەڵێنی سوورکەوتن ناداتەوە — بەڵێمان دەڵێین بە پلانێکی خێرا، راستەقینە و تەواو و هاوکاری لەگەڵ تیمی ئۆنکۆلۆجی. هیواداری بەبێ بەڵێن، پلانێک لە هەر هەنگاوێکدا.",
      },
      {
        q: "دووبارەدروستکردنەوە چی دەبێت؟",
        a: "هەڵبژاردن هەیە بۆ زۆر ژنان — راستەوخۆ یان دواتر، پڕۆتز یان بافتەی خۆت. پێش نەشتەرگەری دەکرێتەوە، و هەڵبژاردنی نەدووبارەدروستکردنەوەش بە تەواوی گونجاوە. هەڵبژاردنەکە هەیەی تۆیە، بە تەواوی زانیاری.",
      },
    ],
    ctaTitle: "گۆڕانکاریەکی مەمکت هەیە کە پێویستی بە وەڵامە؟",
    ctaBody:
      "راپۆرتەکانەکانت بەگەڵ ببهێنە — لەگەڵت پێداچوونەوەیان دەکەین، ئەوەی راستەقینە پێویستە رێکدەخەین، و چارەسەر بەسەر تەواوی وێنەکە رێکدەخەین: لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
    whatsappPrefill: "سڵاو کلینیک د. هەرمان، دەمەوێت نۆرەیەکی راوێژی مەمک داوا بکەم (بە رێنمایی مەمک).",
    schemaConditionName: "Breast cancer",
    schemaConditionAlt: ["Breast lump", "Fibroadenoma"],
    schemaProcedureName: "Breast surgery",
    schemaProcedureDescription: "Surgical treatment of breast conditions, including breast-conserving surgery and mastectomy.",
    schemaBodyLocation: "Breast",
  },
  ar: {
    metaTitle: "جراحة الثدي والرعاية الثديية في أربيل | د. هرمان صابر نانەکەلی",
    metaDescription:
      "كتل الثدي والكشف المبكر عن سرطان الثدي في أربيل — التقييم الثلاثي، الخزعة بالإبرة، الجراحة المحافظة على الثدي، الاستئصال الكامل وتنظيف الإبط، بخطة فريق وشرح صادق.",
    keywords: [
      "جراحة الثدي أربيل",
      "كتلة الثدي",
      "سرطان الثدي أربيل",
      "استئصال الثدي",
      "تنظيف الإبط",
    ],
    eyebrow: "جراحة الثدي · دليل المريض",
    h1: "جراحة الثدي والرعاية الثديية في أربيل",
    lead:
      "معظم تغيرات الثدي — كتلة، ألم، إفراز — تنتهي بأنها غير مؤذية. لكن الطريقة الوحيدة للمعرفة هي تقييم صحيح، والكشف المبكر يغيّر النتائج فعلاً. يشرح هذا الدليل ما يشمله تقييم الثدي، ومتى تساعد الجراحة، وكيف يُعالج سرطان الثدي كرعاية فريق — بصدق، دون ضمانات ودون خوف.",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · أخصائي أول في الجراحة العامة والجراحة بالمنظار",
    overviewTitle: "ما هي رعاية الثدي؟",
    overview: [
      "كتل الثدي شائعة ومعظمها حميدة: الكيسات، الغدد الليفية والتغيرات الهرمونية تمثل الأغلبية الواضحة — في كل الأعمار. هدف التقييم ليس إثارة الخوف؛ بل الفرز السريع واللطيف بين «لا داعي للقلق» و«يحتاج إجراءً».",
      "عندما يكون سرطاناً: الجواب يأتي من النسيج — خزعة بالإبرة — لا من صورة أو دردشة. ثم صور التدريج لرسم خريطة المرض، وخطة يبنيها الفريق: الجراحة (المحافظة على الثدي أو الاستئصال)، ± الأورام والعلاج الشعاعي، ± العلاج الهرموني. المعيار الأورامي لا يتغير؛ وطريقة تنفيذه تُفصَّل عليك.",
      "ما نعد به وما لا نعد: لا نعد بالشفاء — لا يستطيع أحد بصدق. نعد بتقييم سريع حيث يهم، وتدريجاً صادقاً، وخطة واضحة، وتنسيقاً للفريق. لا شيء يكون مفاجأة: الحواف، العقد، إعادة البناء ومخاطر تورم الذراع تُناقش قبل الجراحة لا بعدها.",
    ],
    symptomsTitle: "متى تزور تقييم الثدي؟",
    symptomsLead: "فكّر في التقييم إذا كان واحداً أو أكثر من هذه ينطبق عليك:",
    symptoms: [
      "كتلة أو تثخن جديد في الثدي أو الإبط.",
      "تغيرات الجلد: تجعّد، سحب، أو ملمس قشر البرتقال.",
      "تغيرات الحلمة: انقلاب جديد، أو أي إفراز دموي أو صافٍ.",
      "ألم موضعي مستمر في الثدي (غالباً هرموني وغير مؤذي — لكن الألم المستمر يستحق مراجعة).",
      "كتلة أو تورم في الإبط.",
      "أي تغير جديد في الشكل أو الحجم يستمر أكثر من دورة شهرية.",
    ],
    redFlagsTitle: "علامات تستدعي عناية سريعة",
    redFlagsLead: "معظم تغيرات الثدي ليست طوارئ — لكن عامل هذه على أنها عاجلة:",
    redFlags: [
      "كتلة صلبة غير منتظمة ومثبتة في الثدي أو الإبط.",
      "ثدي أحمر ساخن ملتهب لا يهدأ — خاصة إذا لم تستجب المضادات الحيوية (احتمال سرطان التهابي).",
      "تقرّح الجلد أو جرح على الثدي لا يلتئم.",
      "إفراز دموي من الحلمة.",
      "كتلة جديدة مع تاريخ عائلي قوي (الأم، الأخت) أو سرطان ثدي سابق.",
    ],
    redFlagsAction:
      "الثدي الملتهب أو المقرّح، أو الكتلة الصلبة المثبتة، تحتاج مراجعة مستشفى في نفس الأسبوع. اذهب إلى الطوارئ عند الأعراض الشديدة؛ واحجز بسرعة في CMC خلاف ذلك — لا تنتظر شهراً.",
    optionsTitle: "مسار الرعاية: قيّم، أكّد، ثم عالج كفريق",
    optionsLead: "رعاية الثدي يقودها التقييم — الخطة تتبع النسيج والمرحلة:",
    options: [
      {
        title: "التقييم الثلاثي",
        body:
          "فحص سريري من الجرّاح، تصوير مناسب للعمر (الموجات فوق الصوتية و/أو الماموغرافيا)، وعينة بالإبرة عند الحاجة. الثلاثة معاً تعطي الجواب؛ وواحد منها نادراً ما يكفي.",
      },
      {
        title: "الخزعة بالإبرة (core أو FNA)",
        body:
          "عينة نسيج صغيرة تحت تخدير موضعي تحدد ما هي الكتلة — حميدة، أو شيء يحتاج علاجاً. النسيج هو الجواب؛ ولا يبدأ علاج سرطان على افتراض أبداً.",
      },
      {
        title: "جراحة الثدي",
        body:
          "الجراحة المحافظة على الثدي (استئصال موضعي) عندما يكون آمناً أورامياً، والاستئصال الكامل عندما لا يكون، وفحص العقدة الأولى لتخطيط الإبط، وتنظيف الإبط عند إصابة العقد. خيارات إعادة البناء — فورية أو مؤجلة — تُناقش قبل أي قرار. الفوائد والمبادلات (الندبة، الإحساس، خطر تورم الذراع) تُقارن بوضوح عند الموافقة.",
      },
      {
        title: "رعاية الفريق والمتابعة",
        body:
          "علاج السرطان عمل فريق: الجراحة، الأورام، العلاج الشعاعي والعلاج الهرموني حيث يلزم، مع دعم التغذية والنفسي. بعد العلاج خطة مراقبة مكتوبة وإرشاد الوعي بالثدي — تعرف ماذا تراقب.",
      },
    ],
    prepareTitle: "ماذا تحضر وكيف تستعد؟",
    prepareLead: "لزيارتك الأولى للثدي في CMC:",
    prepare: [
      "كل الصور: أقراص وتقارير الموجات فوق الصوتية/الماموغرافيا، وأي خزعة سابقة.",
      "ملاحظة واضحة متى ظهر التغير وهل يتبع الدورة الشهرية.",
      "التاريخ العائلي: أي الأقارب، أي سرطان، في أي عمر.",
      "أسئلتك: هل هذا سرطاناً؟ هل يمكن المحافظة على الثدي؟ عن العقد، إعادة البناء وتورم الذراع — اكتبها.",
    ],
    faqTitle: "أسئلة المرضى عن الثدي",
    faqs: [
      {
        q: "هل كتلة الثدي تعني سرطاناً؟",
        a: "معظم الكتل حميدة — كيسات، غدد ليفية، تغيرات هرمونية. لكن «معظم» ليست «كل»، والتقييم سريع. الطريقة الوحيدة للمعرفة هي مسار التقييم؛ وإن كان سرطاناً، فالكشف المبكر هو أقوى شيء لصالحك.",
      },
      {
        q: "هل سأحتاج إزالة الثدي كاملاً؟",
        a: "ليس دائماً. كثير من السرطانات المبكرة تُعالج بالجراحة المحافظة على الثدي مع العلاج الشعاعي. يُختار الاستئصال الكامل عندما يجعل المرض أو الثدي المحافظة غير آمنة. القرار يُتخذ معك، من الفريق — لا بدلاً عنك.",
      },
      {
        q: "ما هي خزعة العقدة الأولى؟",
        a: "تُفحص أولى العقد التي قد يصلها السرطان؛ وهذا يخطط هل يلزم علاج إضافي للإبط، ويوفّر تنظيفاً غير ضروري لكثير من النساء.",
      },
      {
        q: "هل سأحتاج علاجاً كيميائياً؟",
        a: "يعتمد على نوع السرطان ومرحلته — يقرره الفريق مع الأورام. نشرح لماذا، لا فقط أنه مطلوب. لا يعد بشيء قبل التدريج.",
      },
      {
        q: "هل يمكن شفاء سرطان الثدي؟",
        a: "كثير من سرطانات الثدي تُعالج بنتائج بعيدة ممتازة، خاصة عند الكشف المبكر. لا نعد بالشفاء أبداً — نعد بخطة سريعة صادقة كاملة وتنسيقاً مع فريق الأورام. أمل بدون ضمانات، وخطة في كل خطوة.",
      },
      {
        q: "ماذا عن إعادة البناء؟",
        a: "خيارات موجودة لمعظم النساء — فورية أو مؤجلة، زرع أو نسيج ذاتي. تُناقش قبل الجراحة، واختيار عدم إعادة البناء صحيح بالقدر نفسه. الخيار لك، بمعلومات كاملة.",
      },
    ],
    ctaTitle: "تغير في الثدي يحتاج إجابات؟",
    ctaBody:
      "أحضر تقاريرك — نراجعها معك، ونرتب ما هو مطلوب فعلاً، ونخطط للعلاج على الصورة الكاملة: في مستشفى CMC الأهلي، أربيل.",
    whatsappPrefill: "مرحباً عيادة د. هرمان، أودّ طلب موعد استشارة الثدي (عبر دليل الثدي).",
    schemaConditionName: "Breast cancer",
    schemaConditionAlt: ["Breast lump", "Fibroadenoma"],
    schemaProcedureName: "Breast surgery",
    schemaProcedureDescription: "Surgical treatment of breast conditions, including breast-conserving surgery and mastectomy.",
    schemaBodyLocation: "Breast",
  },
};

const LAPAROSCOPY: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "Laparoscopic (Keyhole) Surgery in Erbil | Dr. Harman Saber Nanekeli",
    metaDescription:
      "Laparoscopic keyhole surgery in Erbil — gallbladder, hernia, appendix and abdominal operations through tiny incisions, with honest guidance on when open surgery is the better choice.",
    keywords: [
      "laparoscopic surgery Erbil",
      "keyhole surgery Erbil",
      "laparoscopy Erbil",
      "minimally invasive surgery",
      "laparoscopic cholecystectomy Erbil",
    ],
    eyebrow: "Laparoscopic Surgery · Patient Guide",
    h1: "Laparoscopic (Keyhole) Surgery in Erbil",
    lead:
      "Laparoscopic surgery — keyhole surgery — works through a few tiny incisions with a camera instead of one large cut. For most abdominal operations it means less pain, smaller scars and a faster return to normal life. This guide explains how it works, what it is used for, and when an open operation is actually the safer, better choice.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · FMAS & DMAS in Minimal Access Surgery",
    overviewTitle: "What is laparoscopic surgery?",
    overview: [
      "Instead of a long incision, the surgeon works through several small openings — a camera (laparoscope) sends a magnified image to a screen, and fine instruments do the work. The whole operation is real surgery, done with the same standards as open surgery — just through a different door.",
      "It is used across the spectrum: gallbladder and bile-duct surgery, all types of hernia repair, appendix surgery, diagnostic laparoscopy, adhesions, stomach and bowel operations, bariatric surgery, and many emergency operations. The keyhole approach fits a great deal of general surgery.",
      "An honest note: not every case is suited to keyhole surgery. Large tumours, severe inflammation, or many previous operations can make open surgery safer and better. If the operation is started laparoscopically and safety requires an open approach, we convert — that is a safety decision, not a failure. The plan is chosen for your case, not for the technique.",
    ],
    symptomsTitle: "When to book a laparoscopic surgery consultation",
    symptomsLead: "Consider a consultation if one or more of these apply:",
    symptoms: [
      "You have been advised to have an abdominal operation (gallbladder, hernia, appendix, bowel) and want to understand the keyhole option.",
      "You want a second opinion on open versus laparoscopic surgery for your case.",
      "You have recurrent abdominal problems and a diagnostic laparoscopy has been suggested.",
      "You are weighing recovery time and scarring alongside the medical reasons.",
      "You have had previous abdominal surgery and want to discuss adhesions and the safest approach.",
      "You need an honest answer about whether your case is suitable for keyhole surgery — including when it is not.",
    ],
    redFlagsTitle: "Urgent symptoms — seek emergency care",
    redFlagsLead: "Most recoveries are smooth — but after any abdominal surgery, treat these as emergencies:",
    redFlags: [
      "Fever, worsening abdominal pain, or repeated vomiting after surgery.",
      "Redness, swelling, or discharge from any wound.",
      "Breathlessness, chest pain, or calf swelling (possible clot — emergency).",
      "Abdominal pain with a rigid, tender abdomen, or inability to pass gas or stool.",
      "Jaundice, black stools, or blood in vomit at any point.",
    ],
    redFlagsAction:
      "These can be serious after any operation — open or laparoscopic. Go to the emergency department now; do not wait for clinic hours or WhatsApp replies.",
    optionsTitle: "Care pathway: choose the right door, then operate",
    optionsLead: "The approach follows the case — not the other way round:",
    options: [
      {
        title: "Assessment & imaging",
        body:
          "A careful examination and your scans decide what is actually going on — and whether the keyhole route fits safely. You are told the reasoning: why laparoscopic, why open, or why either could be right in your case.",
      },
      {
        title: "The laparoscopic operation",
        body:
          "Under general anaesthesia, a few small incisions are made, the abdomen is gently inflated for space, and the operation is performed with the camera guiding every step. Pain is usually less than open surgery and scars are small — though individual recovery varies. Conversion to open surgery, if safety requires it, is explained at consent before the day.",
      },
      {
        title: "Open surgery — when it is the better choice",
        body:
          "Some cases are genuinely better open: very large or complex masses, severe inflammation, dense adhesions, or instability. Open surgery is not a step down — it is the right tool when it is the right tool. The oncological or safety standard never changes with the approach.",
      },
      {
        title: "Recovery & follow-up",
        body:
          "Many keyhole operations involve a short stay or same-day discharge; larger ones need longer. You leave with written guidance on wounds, activity, pain relief and warning signs, and a follow-up appointment. Back-to-work timing is discussed honestly for your specific job and operation.",
      },
    ],
    prepareTitle: "What to bring & how to prepare",
    prepareLead: "For your first CMC laparoscopic surgery visit:",
    prepare: [
      "All reports and imaging discs (ultrasound, CT, X-ray) and previous operation records.",
      "Your medicines — especially blood thinners, diabetes medicines and supplements.",
      "A clear picture of your health: previous anaesthetics, allergies, chronic illnesses.",
      "Your questions: why this approach for your case, the conversion plan, pain control, and realistic recovery for your work and life.",
    ],
    faqTitle: "Laparoscopic surgery questions patients ask",
    faqs: [
      {
        q: "Is laparoscopic surgery always better than open?",
        a: "No — it is often better, but not always. The right approach depends on the disease, the anatomy and your overall health. A surgeon who only offers one technique is answering with the technique, not with your case.",
      },
      {
        q: "What happens if the operation has to be converted to open?",
        a: "Conversion means switching to an open incision during the operation because safety requires it — for example unexpected inflammation or bleeding control. It is planned for at consent, done for your safety, and it does not mean something went wrong.",
      },
      {
        q: "How painful is it, and how long is recovery?",
        a: "Keyhole surgery usually means less post-operative pain and smaller wounds than open surgery — but every person and operation differs. Many patients are back to light activity within days to a couple of weeks; we give realistic numbers for your specific procedure at the consultation.",
      },
      {
        q: "Will I have scars?",
        a: "The incisions are small — usually a few millimetres to a centimetre — and heal well for most people, though scar healing is individual. An open operation, if needed, gives a single longer scar; placement is discussed with you.",
      },
      {
        q: "Can every abdominal operation be done by keyhole?",
        a: "No. Many can — but some operations are safer or more effective open. Knowing which is which is exactly what the assessment is for.",
      },
      {
        q: "Is the surgery safe with previous operations?",
        a: "Previous surgery can mean adhesions (scar tissue inside), which raises the difficulty of any approach. It is assessed honestly — sometimes it changes the plan to open, sometimes keyhole is still the best route with extra care.",
      },
    ],
    ctaTitle: "Considering keyhole surgery — or told you need an operation?",
    ctaBody:
      "Bring your reports — we will look at your case honestly, explain which approach fits and why, and plan the operation around your safety: at CMC Private Hospital, Erbil.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request a laparoscopic surgery consultation appointment (via the laparoscopy guide).",
    schemaConditionName: "Abdominal surgical condition",
    schemaConditionAlt: ["Gallstones", "Hernia", "Appendicitis"],
    schemaProcedureName: "Laparoscopy",
    schemaProcedureDescription: "Minimally invasive keyhole surgery of the abdomen using a camera and fine instruments.",
    schemaBodyLocation: "Abdomen",
  },
  ku: {
    metaTitle: "نەشتەرگەری بە نازوور (لاپرۆسکۆپ) لە هەولێر | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "نەشتەرگەری بە نازوور (لاپرۆسۆکۆپ) لە هەولێر — تورەگە، فتق، ئەپەندیس و نەشتەرگەری سک بە چەند کونێکی بچووک، لەگەڵ رێنمایی راستەقینە لەسەر ئەوەی کەی نەشتەرگەری ئاسایی هەڵبژاردنێکی باشترە.",
    keywords: [
      "نەشتەرگەری بە نازوور هەولێر",
      "لاپرۆسکۆپ",
      "نەشتەرگەری کەم ئازار",
      "هەڵگرتنی تورەگە بە نازوور",
    ],
    eyebrow: "نەشتەرگەری بە نازوور · رێنمایی نەخۆش",
    h1: "نەشتەرگەری بە نازوور (لاپرۆسکۆپ) لە هەولێر",
    lead:
      "نەشتەرگەری بە نازوور — نەشتەرگەری کونی بچووک — بە چەند کونێکی بچووک بە کامێرا کاردەکات لەجیاتی یەک برینی گەورە. بۆ زۆربەی نەشتەرگەری سک یعنی ئازاری کەمتر، چەکنی بچووکتر و گەڕانەوەی خێراتر بۆ ژیانی ئاسایی. ئەم رێنمایییە دەیچێنێتەوە چۆن کاردەکات، بۆ چی بەکار دێت، و کەی نەشتەرگەری ئاسایی راستی هەڵبژاردنێکی سەلامەتتر و باشترە.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · FMAS و DMAS لە نەشتەرگەری کەم ئازار",
    overviewTitle: "نەشتەرگەری بە نازوور چییە؟",
    overview: [
      "لەجیاتی برینێکی درێژ، نەشتەرگەر بە چەند کونێکی بچووک کاردەکات — کامێرایەک (لاپرۆسکۆپ) وێنەیەکی گەورەکراو نیشانی شاشە دەدات، و ئامرازی نەرم کارەکە دەکات. تەواوی نەشتەرگەرییەکە نەشتەرگەرییەکی راستەقینەیە، بە هەمان پەیوەندی وەک نەشتەرگەری ئاسایی — تەنها بە دەرگایەکی جیاواز.",
      "بۆ هەموو بوارێک بەکار دێت: نەشتەرگەری تورەگە و بۆری زەرداو، چارەسەری هەموو جۆرە فتقێک، نەشتەرگەری ئەپەندیس، نەشتەرگەری پشکنینی، لێکەوتەکان، نەشتەرگەری گەدە و ریخۆڵە، نەشتەرگەری قەڵەوی، و زۆر نەشتەرگەری فریاکەوتنی. شێوازی کونی بچووک گونجایی زۆربەی نەشتەرگەری گشتییە.",
      "تێبینی راستەقینە: نەهەموو دۆخێک گونجای نەشتەرگەری کونی بچووکە. تومەری گەورە، هەوکردنی توند، یان نەشتەرگەری زۆری پێشتر دەکرێت نەشتەرگەری ئاسایی سەلامەتتر و باشتر بێت. ئەگەر نەشتەرگەری بە نازوور دەستپێکرا و سەلامەتی پێویستی بە شێوازی ئاسایی بوو، دەیگۆڕین — ئەوە بڕیاری سەلامەتییە، نەک شکست. پلانەکە بۆ دۆخی تۆ دیار دەکرێت، نەک بۆ تەکنیکەکە.",
    ],
    symptomsTitle: "کەی سەردانی راوێژی نەشتەرگەری بە نازوور بەسوودە؟",
    symptomsLead: "راوێژیەک بیر لێبکەرەوە ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە:",
    symptoms: [
      "پێشنیارت کراوە نەشتەرگەری سک بکەیت (تورەگە، فتق، ئەپەندیس، ریخۆڵە) و دەتەوێت هەڵبژاردنی کونی بچووک تێبگەیت.",
      "دەتەوێت دوایم بیرۆکەیەکی تر لە نەشتەرگەری ئاسایی و بە نازوور بۆ دۆخی تۆ بگریتەوە.",
      "کێشی سکی دووبارەبووەوەت هەیە و نەشتەرگەری پشکنینی پێشنیار کراوە.",
      "کاتی چاکبوونەوە و چەکن لەگەڵ هۆکارە پزیشکییەکان کێڵ دەکەیت.",
      "نەشتەرگەری سکی پێشترت بووە و دەتەوێت لەسەر لێکەوت و سەلامەتترین شێواز قسە بکەیت.",
      "پێویستیت بە وەڵامێکی راستەقینەیە لەسەر ئەوەی ئایا دۆخەکەت گونجای نەشتەرگەری کونی بچووکە — لەوانەشە ئەوەی نا.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — یەکسەر بڕۆ بۆ فریاکەوتنی",
    redFlagsLead: "زۆربەی چاکبوونەوەکان ئاسایین — بەڵام دوای هەر نەشتەرگەری سکێک، ئەمانە وەک فریاکەوتنی وەربگریت:",
    redFlags: [
      "تێکردن، زیادبوونی ئازاری سک، یان دووبارەبوونەوەی هەڵەی دوای نەشتەرگەری.",
      "سوربوونەوە، وەرمکردن، یان دەرچوون لە هەر برینێکەوە.",
      "تەنگەنەفەسی، ئازاری سینگ، یان وەرمکردنی وێچکە (لەوانەیە خوێن دەبەزێت — فریاکەوتنی).",
      "ئازاری سک لەگەڵ سکێکی توند و هەستیار، یان نەتوانینی تێپەڕینی بای یان پیسایی.",
      "زەردبوونی چاو یان پێست، پیسایی رەش، یان خوێن لە هەڵەییەوە لە هەر کاتێکدا.",
    ],
    redFlagsAction:
      "ئەمانە دەکرێت جدی بن دوای هەر نەشتەرگەرییەک — ئاسایی یان بە نازوور. یەکسەر بڕۆ بۆ بەشی فریاکەوتنی؛ چاوەڕێی کاتی کلینیک یان وەڵامی واتساپ مەکە.",
    optionsTitle: "رێڕەوی چارەسەر: دەرگای راست هەڵبژێرە، پاشان نەشتەرگەری بکە",
    optionsLead: "شێوازەکە شوێنی دۆخەکە دەکەوێت — نەک بەرەڤەری:",
    options: [
      {
        title: "هەڵسەنگاندن و وێنەگرتن",
        body:
          "پشکنینێکی ورد و سکانەکانت دیاری دەکەن چی راستی روودەدات — و ئایا رێگای کونی بچووک بە سەلامەتی دەگونجێت. هۆکارەکەت پێدەڵێین: بۆچی بە نازوور، بۆچی ئاسایی، یان بۆچی هەردووکیان دەکرێت راست بێن بۆ دۆخی تۆ.",
      },
      {
        title: "نەشتەرگەری بە نازوور",
        body:
          "ژێر بێهێستانی گشتی، چەند کونێکی بچووک کەندەکرێن، سک بە ئارامی کرایەوە بۆ بۆشایی، و نەشتەرگەری بە رێنمایی کامێرا لە هەر هەنگاوێکدا جێبەجێ دەکرێت. ئازار بە ئاسایی کەمترە لە نەشتەرگەری ئاسایی و چەکنەکان بچووکن — گەرچی چاکبوونەوە بە کەس جیاوازە. گۆڕین بۆ نەشتەرگەری ئاسایی، ئەگەر سەلامەتی پێویستی ببێت، لە کاتی رێژەدانەوەدا پێش رۆژەکە روون دەکرێتەوە.",
      },
      {
        title: "نەشتەرگەری ئاسایی — کاتێک هەڵبژاردنێکی باشترە",
        body:
          "هەندێک دۆخ راستی باشترن بە شێوازی ئاسایی: تومەری زۆر گەورە یان ئاڵۆز، هەوکردنی توند، لێکەوتی چڕ، یان نەدیاری. نەشتەرگەری ئاسایی هەڵەیەکی نییە — ئامرازێکی راستەیە کاتێک بەراورد بکرێت. پەیوەندی ئۆنکۆلۆجی یان سەلامەتی هەرگیز لەگەڵ شێوازەکە ناگۆڕێت.",
      },
      {
        title: "چاکبوونەوە و بەدواداچوون",
        body:
          "زۆر نەشتەرگەری کونی بچووک ماندنی کورتی نەخۆشخانە یان رۆژی نەشتەرگەری دەخەن؛ گەورەترەکان درێژتر. بە رێنماییەکی نووسراو لەسەر برینەکان، چالاکی، کەمکردنەوەی ئازار و نیشانەی ئاگاداری دەڕۆیت، و نۆرەی بەدواداچوون. کاتی گەڕانەوە بۆ کار بە راستەقینە بۆ کار و نەشتەرگەری تایبەتی تۆ دەکرێتەوە.",
      },
    ],
    prepareTitle: "چی بەگەڵ ببهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ یەکەم سەردانی نەشتەرگەری بە نازوور لە CMC:",
    prepare: [
      "هەموو راپۆرت و سی دیی سکان (سۆنار، CT، وێنەی وەرز) و تۆماری نەشتەرگەرییەکانی پێشتر.",
      "لیستی دەرمانەکانت — بەتایبەت دەرمانی کێکردنەوەی خوێن، دەرمانی شەکرە و ژەمەکان.",
      "وێنەیەکی روون لە تەندروستیت: بێهێستانی پێشتر، هەستیاری، نەخۆشییەکانی درێژخایەن.",
      "پرسیارەکانت: بۆچی ئەم شێوازە بۆ دۆخی تۆ، پلانی گۆڕین، کۆنترۆڵی ئازار، و چاکبوونەوەی راستەقینە بۆ کار و ژیانت.",
    ],
    faqTitle: "پرسیارەکانی نەخۆش دەربارەی نەشتەرگەری بە نازوور",
    faqs: [
      {
        q: "ئایا نەشتەرگەری بە نازوور هەمیشە باشترە لە ئاسایی؟",
        a: "نەخێر — زۆرجار باشترە، بەڵام هەمیشە نا. شێوازی راست بە نەخۆشییەکە، ئەندام و تەندروستی گشتیتەوە دەکرێت. نەشتەرگەرێک کە تەنها یەک تەکنیک پێشنیار دەکات، بە تەکنیکەکە وەڵام دەدات، نەک بە دۆخی تۆ.",
      },
      {
        q: "ئەگەر نەشتەرگەرییەکە پێویست بوو بگۆڕدرێت بۆ ئاسایی چی روودەدات؟",
        a: "گۆڕین یعنی گۆڕینەوە بۆ برینێکی ئاسایی لە ناو نەشتەرگەرییەکەدا چونکە سەلامەتی پێویستی پێیەت — وەک هەوکردنی چاوەڕوان نەکراو یان کۆنترۆڵی خوێن. لە کاتی رێژەدانەوەدا بۆی پلان دەکرێت، بۆ سەلامەتیت ئەنجام دەدرێت، و نایەڵێت شتێک هەڕەشی کردووە.",
      },
      {
        q: "چەند ئازارە؟ و کاتی چاکبوونەوە چەندە؟",
        a: "نەشتەرگەری بە نازوور بە ئاسایی ئازاری کەمتری دوای نەشتەرگەری هەیە و برینەکان بچووکترن لە ئاسایی — بەڵام هەر کەس و هەر نەشتەرگەرییەک جیاوازە. زۆر نەخۆش لە چەند رۆژەوە تا چەند هەفتەیەکدا بۆ چالاکی سووک دەگەڕێنەوە؛ ژمارەی راستەقینە بۆ دەستکردە تایبەتی تۆ لە راوێژییەکەدا دەڵێین.",
      },
      {
        q: "ئایا چەکنم هەیە؟",
        a: "کەوتەکان بچووکن — بە ئاسایی چەند میلیمەترەوە تا یەک سانتیمەتر — و بۆ زۆربەی خەڵک باش دەچاکێت، گەرچی چاکبوونەوەی چەکن کەسییە. ئەگەر نەشتەرگەری ئاسایی پێویست بوو، یەک چەکنی درێژتر دەبێتەوە؛ شوێنەکە لەگەڵت دەکرێتەوە.",
      },
      {
        q: "ئایا هەموو نەشتەرگەری سکێک دەکرێت بە کونی بچووک بکرێت؟",
        a: "نەخێر. زۆریان دەکرێت — بەڵام هەندێک نەشتەرگەری سەلامەتتر یان کاریگەرترن بە شێوازی ئاسایی. ناسینەوەی ئەوەی کامیان راستە راستی ئەوەیەی هەڵسەنگاندن بۆیە.",
      },
      {
        q: "ئایا نەشتەرگەرییەکە سەلامەتە لەگەڵ نەشتەرگەری پێشتر؟",
        a: "نەشتەرگەری پێشتر دەکرێت لێکەوت دروست بکات (بافتی چەکن لە ناو سکدا)، کە ئاڵۆزی هەر شێوازێک بەرز دەبات. بە راستەقینە هەڵسەنگاندن دەکرێت — هەندێک جار پلان دەگۆڕێت بۆ ئاسایی، هەندێک جاریش کونی بچووک هێشتا باشترین رێگایە بە وردی زیاتر.",
      },
    ],
    ctaTitle: "بیر دەکەیتەوە نەشتەرگەری کونی بچووک — یان پێشکەشکراویت نەشتەرگەری بکات؟",
    ctaBody:
      "راپۆرتەکانەکانت بەگەڵ ببهێنە — بە راستەقینە سەیری دۆخی تۆ دەکەین، روون دەکەینەوە کام شێواز گونجایە و بۆچی، و نەشتەرگەری بەسەر سەلامەتیت رێکدەخەین: لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
    whatsappPrefill: "سڵاو کلینیک د. هەرمان، دەمەوێت نۆرەیەکی راوێژی نەشتەرگەری بە نازوور داوا بکەم (بە رێنمایی نەشتەرگەری بە نازوور).",
    schemaConditionName: "Abdominal surgical condition",
    schemaConditionAlt: ["Gallstones", "Hernia", "Appendicitis"],
    schemaProcedureName: "Laparoscopy",
    schemaProcedureDescription: "Minimally invasive keyhole surgery of the abdomen using a camera and fine instruments.",
    schemaBodyLocation: "Abdomen",
  },
  ar: {
    metaTitle: "الجراحة التنظيرية (بالمنظار) في أربيل | د. هرمان صابر نانەکەلی",
    metaDescription:
      "الجراحة بالمنظار في أربيل — المرارة، الفتوق، الزائدة وعمليات البطن عبر شقوق صغيرة، مع إرشاد صادق متى تكون الجراحة المفتوحة الخيار الأفضل.",
    keywords: [
      "الجراحة التنظيرية أربيل",
      "جراحة بالمنظار",
      "التنظير البصري",
      "الجراحة قليلة التدخل",
    ],
    eyebrow: "الجراحة التنظيرية · دليل المريض",
    h1: "الجراحة التنظيرية (بالمنظار) في أربيل",
    lead:
      "الجراحة التنظيرية — الجراحة بالمنظار — تتم عبر شقوق صغيرة بكاميرا بدلاً من شق واحد كبير. في معظم عمليات البطن تعني ألماً أقل، وندبات أصغر، وعودة أسرع للحياة الطبيعية. يشرح هذا الدليل كيف تعمل، ومتى تُستخدم، ومتى تكون الجراحة المفتوحة فعلاً الخيار الآمن والأفضل.",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · زمالة ودبلوم الجراحة قليلة التدخل (FMAS، DMAS)",
    overviewTitle: "ما هي الجراحة التنظيرية؟",
    overview: [
      "بدلاً من شق طويل، يعمل الجرّاح عبر عدة فتحات صغيرة — كاميرا (منظار) ترسل صورة مكبّرة إلى شاشة، وأدوات دقيقة تنفّذ العملية. العملية كاملة جراحة حقيقية، بالمعايير نفسها كالمفتوحة — لكن من باب مختلف.",
      "تُستخدم عبر الطيف: جراحة المرارة والقنوات الصفراوية، إصلاح جميع أنواع الفتوق، جراحة الزائدة، التنظير التشخيصي، الالتصاقات، عمليات المعدة والأمعاء، جراحة السمنة، وعمليات الطوارئ الكثيرة. النهج بالمنظار يغطي كثيراً من الجراحة العامة.",
      "ملاحظة صادقة: ليست كل الحالة مناسبة للجراحة بالمنظار. الأورام الكبيرة، الالتهاب الشديد، أو عمليات بطنية سابقة كثيرة قد تجعل الجراحة المفتوحة آمنة وأفضل. إذا بدأت العملية بالمنظار واحتاجت السلامة للنهج المفتوح، نتحوّل — قرار سلامة، لا فشل. الخطة تُختار لحالتك، لا للتقنية.",
    ],
    symptomsTitle: "متى تحجز استشارة الجراحة التنظيرية؟",
    symptomsLead: "فكّر في الاستشارة إذا كان واحداً أو أكثر من هذه ينطبق عليك:",
    symptoms: [
      "نُصحَت بإجراء عملية بطنية (مرارة، فتق، زائدة، أمعاء) وتريد فهم خيار المنظار.",
      "تريد رأياً ثانياً في الجراحة المفتوحة مقابل التنظيرية لحالتك.",
      "لديك مشاكل بطنية متكررة واقتُرِح تنظير تشخيصي.",
      "تزن وقت التعافي والندبات إلى الأسباب الطبية.",
      "لديك جراحة بطنية سابقة وتريد مناقشة الالتصاقات والأنجح آمناً.",
      "تحتاج إجابة صادقة حول ملاءمة حالتك للجراحة بالمنظار — بما فيها متى لا تكون مناسبة.",
    ],
    redFlagsTitle: "علامات تستدعي الطوارئ",
    redFlagsLead: "معظم حالات التعافي سلسة — لكن بعد أي جراحة بطنية، عامل هذه على أنها طوارئ:",
    redFlags: [
      "حمى، تفاقم ألم البطن، أو قيء متكرر بعد الجراحة.",
      "احمرار أو تورم أو إفراز من أي جرح.",
      "ضيق تنفس، ألم صدر، أو تورم الساق (احتمال جلطة — طوارئ).",
      "ألم بطن مع بطن صلب وحساس، أو عدم القدرة على تمرير الغاز أو البراز.",
      "يرقان، براز أسود، أو دم في القيء في أي وقت.",
    ],
    redFlagsAction:
      "قد تكون خطيرة بعد أي عملية — مفتوحة أو بالمنظار. اذهب إلى قسم الطوارئ الآن؛ لا تنتظر موعد العيادة أو ردّ واتساب.",
    optionsTitle: "مسار الرعاية: اختر الباب الصحيح، ثم اعمل",
    optionsLead: "النهج يتبع الحالة — لا العكس:",
    options: [
      {
        title: "التقييم والتصوير",
        body:
          "فحص دقيق وصورك تقرر ما يحدث فعلاً — وهل يناسب مسار المنظار بأمان. يُشرح لك التعليل: لماذا بالمنظار، لماذا مفتوح، أو لماذا كلاهما صحيح في حالتك.",
      },
      {
        title: "العملية التنظيرية",
        body:
          "تحت تخدير عام، تُجرى شقوق صغيرة، يُنفَّخ البطن بلطف لإفساح المجال، وتُنفَّذ العملية بإرشاد الكاميرا في كل خطوة. الألم عادةً أقل من الجراحة المفتوحة والندبات صغيرة — وإن كان التعافي يختلف بين الأفراد. التحويل إلى الجراحة المفتوحة، إذا احتاجته السلامة، يُشرح عند الموافقة قبل اليوم المحدد.",
      },
      {
        title: "الجراحة المفتوحة — متى تكون الخيار الأفضل",
        body:
          "بعض الحالات أفضل فعلاً مفتوحة: كتل كبيرة أو معقدة جداً، التهاب شديد، التصاقات كثيفة، أو عدم استقرار. الجراحة المفتوحة ليست تنازلاً — بل الأداة الصحيحة عندما تكون هي الأداة الصحيحة. المعيار الأورامي أو الأمني لا يتغير مع النهج.",
      },
      {
        title: "التعافي والمتابعة",
        body:
          "كثير من العمليات التنظيرية تتضمن إقامة قصيرة أو خروج اليوم نفسه؛ والأكبر تحتاج أطول. تغادر بإرشادات مكتوبة عن الجروح والنشاط والمسكنات وعلامات التحذير، وموعد متابعة. والعودة إلى العمل تُناقش بصدق لعملك وعمليتك المحددة.",
      },
    ],
    prepareTitle: "ماذا تحضر وكيف تستعد؟",
    prepareLead: "لزيارتك الأولى للجراحة التنظيرية في CMC:",
    prepare: [
      "كل التقارير وأقراص الصور (الموجات فوق الصوتية، الأشعة المقطعية، الأشعة السينية) وسجلات العمليات السابقة.",
      "أدويةك — خاصة المميعات وأدوية السكري والمكمّلات.",
      "صورة واضحة عن صحتك: تخدير سابق، حساسية، أمراض مزمنة.",
      "أسئلتك: لماذا هذا النهج لحالتك، خطة التحويل، السيطرة على الألم، والتعافي الواقعي لعملك وحياتك.",
    ],
    faqTitle: "أسئلة المرضى عن الجراحة التنظيرية",
    faqs: [
      {
        q: "هل الجراحة التنظيرية دائماً أفضل من المفتوحة؟",
        a: "لا — غالباً أفضل، لكن ليس دائماً. النهج الصحيح يعتمد على المرض والتشريح وصحتك العامة. جرّاح يعرض تقنية واحدة فقط يجيب بالتقنية، لا بحالتك.",
      },
      {
        q: "ماذا يحدث إذا اضطررت العملية للتحويل إلى المفتوح؟",
        a: "التحويل يعني التبديل إلى شق مفتوح أثناء العملية لأن السلامة تتطلبه — مثلاً التهاب غير متوقع أو التحكم بالنزيف. يُخطط له عند الموافقة، ويُجرى لسلامتك، ولا يعني أن شيئاً ما سار على ما يرام.",
      },
      {
        q: "ما مقدار الألم، وكم مدة التعافي؟",
        a: "الجراحة بالمنظار عادةً تعني ألماً أقل بعد العملية وجروحاً أصغر من المفتوحة — لكن كل شخص وعملية يختلفان. كثير من المرضى يعودون لنشاط خفيف خلال أيام إلى أسبوعين؛ نعطي أرقاماً واقعية لإجراءك المحدد عند الاستشارة.",
      },
      {
        q: "هل سأبقى بندبات؟",
        a: "الشقوق صغيرة — عادةً بضعة مليمترات إلى سنتيمتر — وتلتئم جيداً لدى معظم الناس، وإن كان التئام الندبات فردياً. العملية المفتوحة، عند الحاجة، تعطي ندبة واحدة أطول؛ ويُناقش موضعها معك.",
      },
      {
        q: "هل كل عملية بطن يمكن إجراؤها بالمنظار؟",
        a: "لا. كثير منها يمكن — لكن بعض العمليات أكثر أماناً أو فعالية مفتوحة. معرفة أيها وأيها هو جوهر التقييم.",
      },
      {
        q: "هل الجراحة آمنة مع العمليات السابقة؟",
        a: "الجراحة السابقة قد تعني التصاقات (نسيج ندبي داخل البطن)، مما يزيد صعوبة أي نهج. تُقيَّم بصدق — أحياناً تغيّر الخطة إلى المفتوح، وأحياناً يبقى المنظار أفضل طريق بحذر إضافي.",
      },
    ],
    ctaTitle: "تفكر الجراحة بالمنظار — أو قيل لك إنك تحتاج عملية؟",
    ctaBody:
      "أحضر تقاريرك — ننظر في حالتك بصدق، ونشرح أي نهج يناسب ولماذا، ونخطط للعملية حول سلامتك: في مستشفى CMC الأهلي، أربيل.",
    whatsappPrefill: "مرحباً عيادة د. هرمان، أودّ طلب موعد استشارة الجراحة التنظيرية (عبر دليل التنظير).",
    schemaConditionName: "Abdominal surgical condition",
    schemaConditionAlt: ["Gallstones", "Hernia", "Appendicitis"],
    schemaProcedureName: "Laparoscopy",
    schemaProcedureDescription: "Minimally invasive keyhole surgery of the abdomen using a camera and fine instruments.",
    schemaBodyLocation: "Abdomen",
  },
};

const WOUNDS: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "Wound Care & Wound Surgery in Erbil | Dr. Harman Saber Nanekeli",
    metaDescription:
      "Acute and chronic wounds in Erbil — diabetic foot, pressure ulcers, infected wounds and abscesses — assessed, treated and followed up with an honest, cause-first approach.",
    keywords: [
      "wound care Erbil",
      "diabetic foot Erbil",
      "pressure ulcer treatment",
      "abscess drainage",
      "chronic wound",
    ],
    eyebrow: "Wound Care · Patient Guide",
    h1: "Wound Care & Wound Surgery in Erbil",
    lead:
      "Wounds range from a fresh cut to an ulcer that has been open for months — and the treatment is nothing like the same. Healing a wound starts with finding why it is not healing: infection, sugar, pressure or blood flow. This guide explains how wounds are assessed and treated — and when a wound is a hospital emergency, not a clinic visit.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · Senior Specialist in General & Laparoscopic Surgery",
    overviewTitle: "What is wound care about?",
    overview: [
      "Acute wounds — cuts, lacerations, surgical wounds, burns — usually heal with the right cleaning, closure and dressings. Chronic wounds — diabetic ulcers, pressure ulcers, venous ulcers — are wounds that stall, and they stall for a reason.",
      "Finding the reason is the treatment: sugar control for diabetic foot, pressure relief for bedsores, circulation assessment, infection control, and careful debridement (cleaning away dead tissue) so healthy tissue can grow. Dressings are chosen for the wound, not by habit.",
      "An honest note: chronic wounds take weeks to months and need patience and follow-up — anyone promising quick cures is not telling you the truth. Diabetic foot disease is genuinely urgent: a small diabetic wound can become limb-threatening quickly, which is why diabetic patients are assessed fast and followed closely.",
    ],
    symptomsTitle: "When to book a wound assessment",
    symptomsLead: "Consider an assessment if one or more of these apply:",
    symptoms: [
      "A wound that has not healed after two weeks — or any ulcer that keeps reopening.",
      "Increasing pain, redness, swelling or warmth around a wound.",
      "Discharge, pus or a bad smell from the wound.",
      "A foot wound, numbness or crack in a diabetic patient.",
      "A pressure sore from bedrest or a wheelchair — especially over the tailbone, heels or hips.",
      "A painful lump that is red, hot and swollen (possible abscess).",
    ],
    redFlagsTitle: "Urgent symptoms — seek emergency care",
    redFlagsLead: "Treat these as emergencies — do not wait for a clinic appointment:",
    redFlags: [
      "Spreading redness, red streaks, or a wound with fever and shivering.",
      "A diabetic foot wound with swelling, blackening, or a foul smell (possible limb-threatening infection).",
      "Severe pain out of proportion to the wound's size.",
      "A wound exposing deep tissue, muscle or bone, or bleeding that does not stop.",
      "Sudden confusion, drowsiness or collapse alongside any infected wound (possible sepsis).",
    ],
    redFlagsAction:
      "A spreading infection or a diabetic foot emergency is a same-day hospital matter. Go to the emergency department now; do not soak, do not wait for clinic hours or WhatsApp replies.",
    optionsTitle: "Care pathway: find the cause, then heal the wound",
    optionsLead: "Wound care is cause-led — the dressing follows the diagnosis:",
    options: [
      {
        title: "Assessment & finding the cause",
        body:
          "The wound is examined and measured, and the cause is worked up: sugar control, circulation, pressure points, infection. Tests — swabs, blood tests, vascular assessment — are used when they change the plan. A wound without a cause-workup is just a bandage.",
      },
      {
        title: "Cleaning, debridement & dressings",
        body:
          "Dead and infected tissue is removed so healthy tissue can grow — in clinic, under local anaesthetic when needed. Dressings are matched to the wound's stage and moisture, and changed on a planned schedule with clear home instructions.",
      },
      {
        title: "Infection control & antibiotics",
        body:
          "Not every wound needs antibiotics — unneeded antibiotics cause resistance and side effects. When infection is present, it is treated properly: drainage of pus, targeted antibiotics, and review to confirm the infection is actually clearing.",
      },
      {
        title: "Minor surgery & follow-up",
        body:
          "Abscesses are drained, wounds debrided, and skin/soft-tissue problems dealt with (see the skin & nail guide) — all as minor procedures where possible. Chronic wounds are followed on a written plan with realistic milestones; complex vascular cases are coordinated or referred honestly.",
      },
    ],
    prepareTitle: "What to bring & how to prepare",
    prepareLead: "For your first CMC wound visit:",
    prepare: [
      "The wound's story: when it started, how it changed, what has been tried, and all previous reports.",
      "Your sugar records (HbA1c if available) and medicines — especially diabetes medicines and blood thinners.",
      "A photo of the wound at its worst, if you have one — healing is a journey and photos help compare.",
      "Your questions: the cause, how long healing takes realistically, dressing frequency, and warning signs at home.",
    ],
    faqTitle: "Wound questions patients ask",
    faqs: [
      {
        q: "Why won't my wound heal?",
        a: "There is always a reason: infection, sugar, pressure, poor circulation, or a mixture. Finding the reason is the first treatment — and it is why wound care starts with assessment, not with a bandage.",
      },
      {
        q: "Do I need antibiotics?",
        a: "Only if the wound is actually infected — redness, warmth, discharge, fever. Antibiotics on uninfected wounds do not speed healing; they cause side effects and resistance. When they are needed, they are prescribed deliberately.",
      },
      {
        q: "How serious is a diabetic foot wound?",
        a: "Serious enough to be assessed immediately. Diabetes hides pain and damages circulation, so small wounds can deepen quickly. Never treat a diabetic foot wound as a minor problem — bring it in the same week, the same day if it is red, swollen or smelly.",
      },
      {
        q: "When does a wound need surgery?",
        a: "When there is an abscess to drain, dead tissue to remove, or a wound that needs proper closure or coverage. Most wound care is non-operative — surgery is for when it genuinely helps.",
      },
      {
        q: "Can old ulcers really heal?",
        a: "Many can — with the right cause-treatment, offloading, dressings and patience. Some need longer or specialist vascular input. We give an honest timeline and review it as the wound changes.",
      },
      {
        q: "How often should dressings be changed?",
        a: "It depends on the wound and the dressing — from daily for infected wounds to every few days for clean ones. You leave with a written schedule, not a guess.",
      },
    ],
    ctaTitle: "A wound that is not healing?",
    ctaBody:
      "Bring it in — we will find why it stalled, treat the cause as well as the wound, and follow it with you until it is closed: at CMC Private Hospital, Erbil.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request a wound care consultation appointment (via the wound care guide).",
    schemaConditionName: "Wound",
    schemaConditionAlt: ["Chronic ulcer", "Diabetic foot ulcer", "Pressure ulcer"],
    schemaProcedureName: "Wound care and debridement",
    schemaProcedureDescription: "Assessment, cleaning, debridement and dressings for acute and chronic wounds.",
    schemaBodyLocation: "Skin",
  },
  ku: {
    metaTitle: "چاودێری برین و نەشتەرگەری برین لە هەولێر | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "برینی نوێ و درێژخایەن لە هەولێر — پێی شەکرە، برینی جێگا (پاڵکەوتن)، برینی هاودراو و خوێنلێکراو — هەڵسەنگاندن، چارەسەر و بەدواداچوون بە شێوازی راستەقینەی سەرەتا هۆکار.",
    keywords: [
      "چاودێری برین هەولێر",
      "پێی شەکرە",
      "برینی جێگا (پاڵکەوتن)",
      "دەردانی خوێنلێکراو",
      "برینی درێژخایەن",
    ],
    eyebrow: "چاودێری برین · رێنمایی نەخۆش",
    h1: "چاودێری برین و نەشتەرگەری برین لە هەولێر",
    lead:
      "برین لە برینێکی نوێوە تا ئەلسرێک کە چەند مانگێک بە شێوازی کرانەوەیە دەگەڕێت — و چارەسەریان تەواو ناوازەیەکە. چاککردنەوەی برین دەستپێدەکات بە دۆزینەوەی ئەوەی بۆچی چاک نابێتەوە: هاودراوی، شەکرە، فشار یان گەڕانەوەی خوێن. ئەم رێنمایییە دەیچێنێتەوە برین چۆن هەڵسەنگاندن و چارەسەر دەکرێن — و کەی برین فریاکەوتنی نەخۆشخانەیە، نەک سەردانی کلینیک.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
    overviewTitle: "چاودێری برین دەربارەی چییە؟",
    overview: [
      "برینی نوێ — برین، شکان، برینی نەشتەرگەری،благо — بە ئاسایی بە پاککردنەوەی راست، داخستن و دەستبەندی گونجاو چاک دەبنەوە. برینی درێژخایەن — ئەلسری پێی شەکرە، برینی جێگا (پاڵکەوتن)، ئەلسری وەینی — برینەکانی وەستانراون، و بە هۆکارێکی دیار وەستاون.",
      "دۆزینەوەی هۆکارەکە چارەسەرەکەیە: کۆنترۆڵی شەکرە بۆ پێی شەکرە، کەمکردنەوەی فشار بۆ برینی جێگا (پاڵکەوتن)، هەڵسەنگاندنی گەڕانەوەی خوێن، کۆنترۆڵی هاودراوی، و پاککردنەوەی ورد (لابردنی بافتی مردوو) تا بافتی تەندروست گەشە بکات. دەستبەند بۆ برینەکە هەڵدەبژێرێت، نەک بە عەت.",
      "تێبینی راستەقینە: برینی درێژخایەن مانگەکان دەخایەنێت و پێویستی بە ئارامی و بەدواداچوونی — هەر کەس بەڵێنی چاکبوونەوەی خێرا دەدات راستی ناڵێت. نەخۆشی پێی شەکرە راستی فریاکەوتنییە: برینێکی بچووکی پێی شەکرە دەکرێت بە خێرایی مەترسی لە لەش بکات، بۆیە نەخۆشانی شەکرە بە خێرایی هەڵسەنگاندن دەکرێن و بە نزیکی شوێنیان کرێت.",
    ],
    symptomsTitle: "کەی سەردانی هەڵسەنگاندنی برین بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "برینێک کە دوای دوو هەفتە چاک نەبووەتەوە — یان ئەلسرێک کە بەردەوام دەکرێتەوە.",
      "زیادبوونی ئازار، سوربوونەوە، وەرمکردن یان گەرمی دەوروبەری برین.",
      "دەرچوون، پوس یان بۆنی خراپ لە برینەکەوە.",
      "برین، بێهێزی یان شکستنەبوونی پێ لە نەخۆشی شەکرەدا.",
      "برینی جێگا (پاڵکەوتن) لە خەوتن یان چەرخی لەستۆرەوە — بەتایبەت لەسەر پشتی خواروو، پاشوانە یان ئەشکەوان.",
      "گرێیەکی ئازاردار کە سوور، گەرم و وەرمکراوە (لەوانەیە خوێنلێکراو).",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — یەکسەر بڕۆ بۆ فریاکەوتنی",
    redFlagsLead: "ئەمانە وەک فریاکەوتنی وەربگریت — چاوەڕێی نۆرەی کلینیک مەکە:",
    redFlags: [
      "بوەڵایی سوور، هێڵی سوور، یان برینێک لەگەڵ تێکردن و رشانەوە.",
      "برینی پێی شەکرە لەگەڵ وەرمکردن، رەشبوونەوە، یان بۆنی خراپ (لەوانەیە هاودراویەکی مەترسی بۆ لەش).",
      "ئازاری توندی زیاتر لە قەبارەی برینەکە.",
      "برینێک کە بافتی قووڵ، ماسولکە یان ئێسک دەبینێت، یان خوێنی وەستانراو.",
      "پریشانی کاتی، ماندووبون یان کەوتن لەگەڵ هەر برینێکی هاودراو (لەوانەیە سێپسیس).",
    ],
    redFlagsAction:
      "هاودراوی بڵاو بوونەوە یان فریاکەوتنی پێی شەکرە کاری یەک رۆژەی نەخۆشخانەیە. یەکسەر بڕۆ بۆ بەشی فریاکەوتنی؛ مەخەنە، چاوەڕێی کاتی کلینیک یان وەڵامی واتساپ مەکە.",
    optionsTitle: "رێڕەوی چارەسەر: هۆکارەکە بدۆزەوە، پاشان برینەکە چاک بکەرەوە",
    optionsLead: "چاودێری برین بە هۆکار دەستپێدەکات — دەستبەندەکە شوێنی دیاریکردنەوەکە دەکەوێت:",
    options: [
      {
        title: "هەڵسەنگاندن و دۆزینەوەی هۆکار",
        body:
          "برینەکە پشکنین و پێوانە دەکرێت، و هۆکارەکە دەکرێتەوە: کۆنترۆڵی شەکرە، گەڕانەوەی خوێن، خاڵەکانی فشار، هاودراوی. تاقیکردنەوەکان — پاکە، تاقیکردنەوەی خوێن، هەڵسەنگاندنی وەینی — کاتێک بەکار دێن کە پلان دەگۆڕن. برینێک بەبێ گەڕانەوە بەدوای هۆکار تەنها دەستبەندێکە.",
      },
      {
        title: "پاککردنەوە، لابردنی بافتی مردوو و دەستبەند",
        body:
          "بافتی مردوو و هاودراو لادەبرێت تا بافتی تەندروست گەشە بکات — لە کلینیکدا، ژێر بێهێستانی ناوەڕاست کاتێک پێویست بوو. دەستبەند بە پلەی برینەکە و چڕی دەستنیشان دەکرێت، و بە پلانێکی رێکخراو دەگۆڕدرێت لەگەڵ رێنمایی روونی ماڵەوە.",
      },
      {
        title: "کۆنترۆڵی هاودراوی و دەرمانی میکرۆبی",
        body: "نەهەموو برینێک پێویستی بە دەرمانی میکرۆبییە — دەرمانی ناپێویست قورسی و کاری لایەن دروست دەکات. کاتێک هاودراوی هەیە، بە راستی چارەسەر دەکرێت: دەردانی پوس، دەرمانی تایبەتی، و پێداچوونەوە بۆ دڵنیابوون لەوەی هاودراوییەکە راستی دەچێتەوە.",
      },
      {
        title: "نەشتەرگەری بچووک و بەدواداچوون",
        body:
          "خوێنلێکراو دەدەرێت، برین پاک دەکرێتەوە، و کێشەکانی پێست/شانەی نەرم رێکدەکرێن (رێنمایی پێست و نینۆک ببینە) — هەمووی وەک دەستکردی بچووک کاتێک بکرێت. برینی درێژخایەن بە پلانێکی نووسراو لەگەڵ مانی راستەقینە شوێنی کرێت؛ دۆخە ئاڵۆزەکانی وەینی بە راستەقینە هاوکار یان نێردراو دەکرێن.",
      },
    ],
    prepareTitle: "چی بەگەڵ ببهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ یەکەم سەردانی برین لە CMC:",
    prepare: [
      "چیرۆکی برینەکە: کەی دەستی پێکرد، چۆن گۆڕی، چی تاقی کراوەتەوە، و هەموو راپۆرتەکانی پێشتر.",
      "تۆماری شەکرەکەت (HbA1c ئەگەر هەیە) و دەرمانەکانت — بەتایبەت دەرمانی شەکرە و کێکردنەوەی خوێن.",
      "وێنەیەکی برینەکە لە خراپترین دۆخیدا، ئەگەرت هەیە — چاکبوونەوە گەشتێکە و وێنە یارمەتی بەراورد دەدات.",
      "پرسیارەکانت: هۆکارەکە، چەند کاتی چاکبوونەوە راستەقینە، دووبارەکردنەوەی دەستبەند، و نیشانەی ئاگاداری لە ماڵەوە.",
    ],
    faqTitle: "پرسیارەکانی نەخۆش دەربارەی برین",
    faqs: [
      {
        q: "بۆچی برینەکەم چاک نابێتەوە؟",
        a: "هەمیشە هۆکارێک هەیە: هاودراوی، شەکرە، فشار، خراپی گەڕانەوەی خوێن، یان تێکەڵەیەک. دۆزینەوەی هۆکارەکە یەکەم چارەسەرە — و بۆیە چاودێری برین بە هەڵسەنگاندن دەستپێدەکات، نەک بە دەستبەند.",
      },
      {
        q: "ئایا پێویستم بە دەرمانی میکرۆبییە؟",
        a: "تەنها ئەگەر برینەکە راستی هاودراو بووبێت — سوربوونەوە، گەرمی، دەرچوون، تێکردن. دەرمان لەسەر برینی بێ هاودراو چاکبوونەوە خێرا ناکات؛ کاری لایەن و قورسی دروست دەکات. کاتێک پێویستن، بە تەمەنی دەنرێت.",
      },
      {
        q: "برینی پێی شەکرە چەند جدییە؟",
        a: "ئەوەندە جدییە کە یەکسەر هەڵسەنگاندن بکرێت. شەکرە ئازار شاردەوە و گەڕانەوەی خوێن تێکدەدات، بۆیە برینی بچووک دەکرێت بە خێرایی قووڵ ببێتەوە. هەرگیز برینی پێی شەکرە وەک کێشەیەکی بچووک مەنێنە — هەفتەکەی ئێستا بیبهێنە، ئەو رۆژە ئەگەر سوور، وەرمکراو یان بۆندار بوو.",
      },
      {
        q: "کەی برین پێویستی بە نەشتەرگەری هەیە؟",
        a: "کاتێک خوێنلێکراو هەبێت بەدەر بکرێت، بافتی مردوو بکرێتەوە، یان برین پێویستی بە داخستن یان داپۆشانی راست دا بێت. زۆربەی چاودێری برین بەبێ نەشتەرگەرییە — نەشتەرگەری بۆ ئەوەیە کە راستی یارمەتی دەدات.",
      },
      {
        q: "ئایا ئەلسرە کۆنەکان راستی دەکرێن چاک ببنەوە؟",
        a: "زۆریان دەکرێن — بە چارەسەری راستی هۆکار، کەمکردنەوەی فشار، دەستبەندی گونجاو و ئارامی. هەندێک پێویستیان بە درێژتر یان یارمەتی تایبەتی وەینی هەیە. رێنمایی راستەقینەی کات دەڵێین و لەگەڵ گۆڕینی برینەکە پێداچوونەوەی دەکەین.",
      },
      {
        q: "چەند جار دەستبەند دەبایە گۆڕدرێت؟",
        a: "بە برینەکە و دەستبەندەکەوە دەکرێت — لە رۆژانە بۆ برینی هاودراو تا چەند رۆژێک بۆ پاکەکان. بە پلانێکی نووسراو دەڕۆیت، نەک بە بیرۆکە.",
      },
    ],
    ctaTitle: "برینێکت هەیە کە چاک نابێتەوە؟",
    ctaBody:
      "بیبهێنە — دەڵێین بۆچی وەستاوە، هۆکارەکەش وەک برینەکە چارەسەر دەکەین، و لەگەڵت شوێنی دەکەین تا داخراو بێت: لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
    whatsappPrefill: "سڵاو کلینیک د. هەرمان، دەمەوێت نۆرەیەکی راوێژی چاودێری برین داوا بکەم (بە رێنمایی چاودێری برین).",
    schemaConditionName: "Wound",
    schemaConditionAlt: ["Chronic ulcer", "Diabetic foot ulcer", "Pressure ulcer"],
    schemaProcedureName: "Wound care and debridement",
    schemaProcedureDescription: "Assessment, cleaning, debridement and dressings for acute and chronic wounds.",
    schemaBodyLocation: "Skin",
  },
  ar: {
    metaTitle: "العناية بالجروح وجراحة الجروح في أربيل | د. هرمان صابر نانەکەلی",
    metaDescription:
      "الجروح الحادة والمزمنة في أربيل — القدم السكري، قرح الفراش، الجروح الملتهبة والدمامل — تُقيَّم وتُعالج وتُتابَع بنهج صادق يبدأ بالسبب.",
    keywords: [
      "العناية بالجروح أربيل",
      "القدم السكري",
      "قرحة الفراش",
      "تصريف الدمل",
      "جرح مزمن",
    ],
    eyebrow: "العناية بالجروح · دليل المريض",
    h1: "العناية بالجروح وجراحة الجروح في أربيل",
    lead:
      "تمتد الجروح من قطع جديد إلى قرحة مفتوحة منذ أشهر — والعلاج ليس هو نفسه إطلاقاً. التئام الجرح يبدأ بمعرفة لماذا لا يلتئم: عدوى، سكر، ضغط أو تدفق دموي. يشرح هذا الدليل كيف تُقيَّم الجروح وتُعالج — ومتى يكون الجرح حالة طارئة في المستشفى، لا زيارة عيادة.",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · أخصائي أول في الجراحة العامة والجراحة بالمنظار",
    overviewTitle: "ما هي العناية بالجروح؟",
    overview: [
      "الجروح الحادة — القطع والشقوق والجروح الجراحية والحروق — تُلتئم عادةً بالتنظيف والإغلاق المناسبين والضمادات. الجروح المزمنة — قرح القدم السكري وقرح الفراش والقرح الوريدية — جروح تتعثر، وتنكفئ لسبب.",
      "إيجاد السبب هو العلاج: ضبط السكر للقدم السكري، تخفيف الضغط لقرح الفراش، تقييم الدورة الدموية، السيطرة على العدوى، والتنظيف الجراحي الدقيق (إزالة النسيج الميت) لينمو النسيج الصحي. الضمادة تُختار للجرح، لا بالعادة.",
      "ملاحظة صادقة: الجروح المزمنة تأخذ أسابيع إلى أشهر وتتطلب صبراً ومتابعة — من يعد بشفاء سريع لا يقول لك الحقيقة. مرض القدم السكري عاجل فعلاً: جرح صغير قد يهدد الطرف بسرعة، ولهذا يُقيَّم مرضى السكر بسرعة ويُتابَعون عن كثب.",
    ],
    symptomsTitle: "متى تحجز تقييم جرح؟",
    symptomsLead: "فكّر في التقييم إذا كان واحداً أو أكثر من هذه ينطبق عليك:",
    symptoms: [
      "جرح لم يلتئم بعد أسبوعين — أو قرحة تظل تعود.",
      "زيادة الألم أو الاحمرار أو التورم أو الحرارة حول الجرح.",
      "إفراز أو صديد أو رائحة كريهة من الجرح.",
      "جرح القدم أو خدر أو شقوق عند مريض السكر.",
      "قرحة فراش من الفراش أو الكرسي المتحرك — خاصة فوق عظم العصعص أو الكعبين أو الوركين.",
      "كتلة مؤلمة حمراء ساخنة ملتهبة (احتمال دمل).",
    ],
    redFlagsTitle: "علامات تستدعي الطوارئ",
    redFlagsLead: "عامل هذه على أنها طوارئ — لا تنتظر موعد العيادة:",
    redFlags: [
      "انتشار الاحمرار أو خطوط حمراء، أو جرح مع حمى وقشعريرة.",
      "جرح القدم السكري مع تورم أو اسوداد أو رائحة كريهة (احتمال عدوى تهدد الطرف).",
      "ألم شديد أكبر من حجم الجرح.",
      "جرح يكشف نسيجاً عميقاً أو عضلاً أو عظماً، أو نزيف لا يتوقف.",
      "ارتباك مفاجئ أو نعاس أو انهيار مع أي جرح ملتهب (احتمال إنتان).",
    ],
    redFlagsAction:
      "العدوى المنتشرة أو طوارئ القدم السكري شأن المستشفى اليوم نفسه. اذهب إلى قسم الطوارئ الآن؛ لا تنقع الجرح، ولا تنتظر موعد العيادة أو ردّ واتساب.",
    optionsTitle: "مسار الرعاية: أوجد السبب، ثم أشفِ الجرح",
    optionsLead: "العناية بالجروح يقودها السبب — الضمادة تتبع التشخيص:",
    options: [
      {
        title: "التقييم وإيجاد السبب",
        body:
          "يُفحص الجرح ويُقاس، ويُبحث عن السبب: ضبط السكر، الدورة الدموية، نقاط الضغط، العدوى. تُستخدم الفحوصات — المسحات، تحاليل الدم، تقييم الأوعية — عندما تغيّر الخطة. جرح بدون بحث عن السبب هو مجرد ضمادة.",
      },
      {
        title: "التنظيف والجراحة الصغيرة والضمادات",
        body:
          "يُزال النسيج الميت والمعدى لينمو النسيج الصحي — في العيادة، تحت تخدير موضعي عند الحاجة. وتُطابق الضمادات مع مرحلة الجرح ورطوبته، وتُغيَّر حسب جدول مخطط مع تعليمات منزلية واضحة.",
      },
      {
        title: "السيطرة على العدوى والمضادات الحيوية",
        body:
          "ليس كل جرح يحتاج مضادات حيوية — غير الضرورية تسبب مقاومة وآثاراً جانبية. وعند وجود عدوى تُعالج بشكل صحيح: تصريف الصديد، مضادات موجهة، ومتابعة للتأكد من انحسار العدوى فعلاً.",
      },
      {
        title: "جراحة صغيرة ومتابعة",
        body:
          "تُصرَّف الدمامل، وتُنظَّف الجروح، وتُحل مشاكل الجلد والأنسجة الرخوة (انظر دليل الجلد والأظافر) — كلها إجراءات طفيفة حيثما أمكن. الجروح المزمنة تُتابَع بخطة مكتوبة بمحطات واقعية؛ والحالات الوعائية المعقّدة تُنسَّق أو تُحال بصدق.",
      },
    ],
    prepareTitle: "ماذا تحضر وكيف تستعد؟",
    prepareLead: "لزيارتك الأولى للجروح في CMC:",
    prepare: [
      "قصة الجرح: متى بدأ، كيف تغيّر، ما الذي جُرِّب، وكل التقارير السابقة.",
      "سجلات السكر (HbA1c إن وُجد) وأدويةك — خاصة أدوية السكري والميعات.",
      "صورة للجرح في أسوأ حالاته، إن وُجدت — الالتئام رحلة والصور تساعد المقارنة.",
      "أسئلتك: السبب، كم يستغرق الالتئم واقعياً، وتكرار الضمادات، وعلامات التحذير في المنزل.",
    ],
    faqTitle: "أسئلة المرضى عن الجروح",
    faqs: [
      {
        q: "لماذا لا يلتئم جرحي؟",
        a: "هناك سبب دائماً: عدوى، سكر، ضغط، ضعف الدورة الدموية، أو خليط. إيجاد السبب هو العلاج الأول — ولهذا تبدأ العناية بالتقييم، لا بالضماد.",
      },
      {
        q: "هل أحتاج مضادات حيوية؟",
        a: "فقط إذا كان الجرح مصاباً فعلاً — احمرار، حرارة، إفراز، حمى. المضادات على الجروح غير المعدية لا تسرّع الالتئم؛ تسبب آثاراً جانبية ومقاومة. وعند الحاجة تُصفَّ عن قصد.",
      },
      {
        q: "ما خطورة جرح القدم السكري؟",
        a: "خطير بما يكفي ليُقيَّم فوراً. السكري يخفي الألم ويضر بالدورة الدموية، فالجروح الصغيرة قد تتعمق بسرعة. لا تعامل جرح القدم السكري كمشكلة طفيفة — أحضره في نفس الأسبوع، ونفس اليوم إذا كان أحمر أو ملتهباً أو كريه الرائحة.",
      },
      {
        q: "متى يحتاج الجرح إلى جراحة؟",
        a: "عند وجود دمل يجب تصريفه، أو نسيج ميت يجب إزالته، أو جرح يحتاج إغلاقاً أو تغطية صحيحة. معظم العناية غير جراحية — الجراحة لما يفيد فعلاً.",
      },
      {
        q: "هل يمكن للقرح القديمة أن تلتئم حقاً؟",
        a: "كثير منها يمكن — بالعلاج الصحيح للسبب، وتخفيف الضغط، والضمادات والصبر. بعضها يحتاج أطول أو تدخلاً وعائياً متخصصاً. نعطي جدولاً واقعياً ونراجعه مع تغير الجرح.",
      },
      {
        q: "كم مرة تُغيَّر الضمادات؟",
        a: "يعتمد على الجرح والضمادة — من يومياً للجروح المعدية إلى كل بضعة أيام للنظيفة. تغادر بجدول مكتوب، لا بتخمين.",
      },
    ],
    ctaTitle: "جرح لا يلتئم؟",
    ctaBody:
      "أحضره — نعرف لماذا تعثّر، ونعالج السبب كما الجرح، ونتابعه معك حتى يُغلق: في مستشفى CMC الأهلي، أربيل.",
    whatsappPrefill: "مرحباً عيادة د. هرمان، أودّ طلب موعد استشارة العناية بالجروح (عبر دليل العناية بالجروح).",
    schemaConditionName: "Wound",
    schemaConditionAlt: ["Chronic ulcer", "Diabetic foot ulcer", "Pressure ulcer"],
    schemaProcedureName: "Wound care and debridement",
    schemaProcedureDescription: "Assessment, cleaning, debridement and dressings for acute and chronic wounds.",
    schemaBodyLocation: "Skin",
  },
};

const SKIN: Record<Lang, ConditionCopy> = {
  en: {
    metaTitle: "Skin, Soft Tissue & Nail Surgery in Erbil | Dr. Harman Saber Nanekeli",
    metaDescription:
      "Skin lumps, cysts, lipomas, abscesses and nail surgery in Erbil — including ingrown toenail removal and the special procedure that stops it growing back. Minor surgery under local anaesthetic.",
    keywords: [
      "skin surgery Erbil",
      "ingrown toenail surgery Erbil",
      "nail removal",
      "lipoma removal",
      "cyst removal",
      "skin lump Erbil",
    ],
    eyebrow: "Skin, Soft Tissue & Nail Surgery · Patient Guide",
    h1: "Skin, Soft Tissue & Nail Surgery in Erbil",
    lead:
      "Most skin and soft-tissue problems are minor — a lump, a cyst, an ingrown toenail — but 'minor' still deserves proper care. This guide covers lumps and bumps, skin lesions, abscesses, and nail surgery: including the special procedure for ingrown toenails that removes the offending nail edge and stops it growing back.",
    credentialNote: "Iraqi Board (FICMS-GS) · FICS · Senior Specialist in General & Laparoscopic Surgery",
    overviewTitle: "What do we treat?",
    overview: [
      "Skin & soft tissue: lumps under the skin (lipomas, cysts), moles and skin lesions, abscesses and infected swellings, and scars. Most are benign — but a growing, changing or suspicious lump is assessed properly, removed when indicated, and sent for laboratory testing (histopathology) rather than assumed.",
      "Nails — the special section: an ingrown toenail happens when the nail edge grows into the surrounding skin — pain, redness, then infection and proud flesh. Mild cases settle with careful home care; but for recurring or infected ingrown nails there is a real procedure: under local anaesthetic, the offending strip of nail is removed (partial nail avulsion) and the nail root under it is treated (matricectomy) so that strip does not grow back. That last step is what makes the difference — it is the difference between fixing it and fixing it for good.",
      "An honest note: nail procedures sound small and are small — but technique decides whether the problem returns. And any lump or lesion that is growing, bleeding or changing is never 'just removed' without knowing what it is first.",
    ],
    symptomsTitle: "When to book a skin & nail assessment",
    symptomsLead: "Consider an assessment if one or more of these apply:",
    symptoms: [
      "A lump under the skin that is growing, painful, or simply bothering you.",
      "A mole or skin lesion changing in size, shape, colour — or bleeding, itching or not healing.",
      "A painful red swelling that may be an abscess.",
      "An ingrown toenail: pain at the nail edge, redness, swelling, or discharge — especially if it keeps coming back.",
      "A thickened, curved or recurring problem nail after previous nail treatment.",
      "A scar that is thick, painful or restricting movement.",
    ],
    redFlagsTitle: "Urgent symptoms — seek prompt care",
    redFlagsLead: "Most of these are not emergencies — but treat these as urgent:",
    redFlags: [
      "A mole or lesion changing quickly — asymmetry, ragged borders, mixed colours, bleeding or ulceration (possible skin cancer — needs urgent review).",
      "A hot, red, spreading swelling with fever (possible spreading infection).",
      "An abscess with fever or severe pain — do not wait for it to 'come to a head'.",
      "Any foot or nail infection in a diabetic patient or someone with poor circulation — same-week, ideally same-day.",
      "A lump that is hard, fixed to deeper tissue, and growing fast.",
    ],
    redFlagsAction:
      "A changing mole or a spreading infection needs hospital review this week. Go to the emergency department for fever with swelling; book urgently at CMC otherwise.",
    optionsTitle: "Care pathway: assess, then treat simply and properly",
    optionsLead: "Minor surgery done right is small surgery with big standards:",
    options: [
      {
        title: "Assessment — and knowing what it is",
        body:
          "Most lumps are diagnosed by examination and ultrasound. Anything suspicious is planned for removal with margins and sent for histopathology — the lab decides what it is. Skin cancers are treated on oncological principles; advanced cases are coordinated with the right centres honestly.",
      },
      {
        title: "Minor excision under local anaesthetic",
        body:
          "Lipomas, cysts, moles and small lesions are removed in a minor-procedure room under local anaesthetic — you are awake, the area is numb, and most people go home shortly after. The scar is discussed with you beforehand, and stitches/wound care instructions are given in writing.",
      },
      {
        title: "Nail surgery — ingrown toenail & nail removal",
        body:
          "For an ingrown toenail: the toe is numbed (local anaesthetic), the ingrown strip of nail is removed (partial nail avulsion), and the underlying nail root is treated (matricectomy) so that edge does not regrow — the special part of the procedure that prevents recurrence. Full nail removal is reserved for severely damaged or fungal nails. You walk out the same day; aftercare is simple and written down.",
      },
      {
        title: "Infection care & follow-up",
        body:
          "Abscesses are drained, antibiotics are used only when truly infected, and wounds are followed to closure (see the wound care guide). Follow-up checks healing and the histopathology result — you are told the answer, whatever it is.",
      },
    ],
    prepareTitle: "What to bring & how to prepare",
    prepareLead: "For your first CMC skin & nail visit:",
    prepare: [
      "The story of the lump or nail: when it appeared, how it changed, and any previous treatment.",
      "Your medicines — especially blood thinners, and anything for diabetes.",
      "Photos over time, if the lesion or nail has been changing.",
      "Your questions: whether it needs removal, whether it will be tested, the scar, and — for nails — the regrowth-prevention plan.",
    ],
    faqTitle: "Skin & nail questions patients ask",
    faqs: [
      {
        q: "Does every lump need to be removed?",
        a: "No. Many lumps are watched safely or need nothing at all. Removal is recommended when a lump grows, hurts, looks suspicious, or bothers you — and anything removed is sent for testing when indicated. Assess first, cut second.",
      },
      {
        q: "Will the surgery leave a scar?",
        a: "Every incision leaves a scar — that is honest surgery. For minor excisions it is usually small and placed to heal well; for nails it is at the toe's edge and barely visible. Scar placement and care are discussed before the procedure.",
      },
      {
        q: "Does ingrown toenail surgery hurt?",
        a: "The toe is fully numbed first — the procedure itself is pressure, not pain. There is mild soreness for a few days afterwards, managed with simple painkillers and written aftercare. The treatment is quick; the relief is usually immediate.",
      },
      {
        q: "Will my nail grow back after the procedure?",
        a: "After partial nail avulsion with matricectomy, the treated strip usually does not grow back — that is exactly why the root is treated. The rest of the nail grows normally. Without treating the root, the same problem tends to return — this is the difference between a temporary fix and the proper operation.",
      },
      {
        q: "Can I walk after nail surgery?",
        a: "Yes — most people walk out of the clinic. Wear open or roomy shoes for the first days, keep the toe dressed and elevated when resting, and follow the written aftercare. Return to sport and tight shoes is discussed at follow-up.",
      },
      {
        q: "Are skin cancers treated here?",
        a: "Suspected skin cancers are properly assessed, excised on oncological principles with margins and histopathology, and staged. Advanced or complex cases are coordinated with specialist centres transparently — including referral when that is the better care. No promises, no assumptions — tissue is the answer.",
      },
    ],
    ctaTitle: "A lump, a lesion or an ingrown toenail that needs sorting?",
    ctaBody:
      "Book an assessment — most of these are simple to fix when done properly, and anything suspicious gets answered, not guessed: at CMC Private Hospital, Erbil.",
    whatsappPrefill:
      "Hello Dr. Harman's clinic, I would like to request a skin/soft tissue/nail consultation appointment (via the skin & nail guide).",
    schemaConditionName: "Ingrown toenail",
    schemaConditionAlt: ["Sebaceous cyst", "Lipoma", "Skin abscess"],
    schemaProcedureName: "Nail avulsion and matricectomy",
    schemaProcedureDescription:
      "Minor surgery under local anaesthetic: removal of an ingrown nail strip with treatment of the nail root to prevent regrowth.",
    schemaBodyLocation: "Toe",
  },
  ku: {
    metaTitle: "نەشتەرگەری پێست، شانەی نەرم و نینۆک لە هەولێر | د. هەرمان صابر نانەکەلی",
    metaDescription:
      "گرێ، کیسە، لیپۆما، خوێنلێکراو و نەشتەرگەری نینۆک لە هەولێر — لەوانە لابردنی نینۆک-چەقیوی ناو گۆشت (ingrown toenail) و ئەو دەستکردە تایبەتەی بەرگری لە گەشەکردنەوەی دووبارە. نەشتەرگەری بچووک ژێر بێهێستانی ناوەڕاست.",
    keywords: [
      "نەشتەرگەری پێست هەولێر",
      "نەشتەرگەری نینۆک-چەقیوی ناو گۆشت",
      "لابردنی نینۆک",
      "لابردنی لیپۆما",
      "لابردنی کیسە",
      "گرێی پێست",
    ],
    eyebrow: "نەشتەرگەری پێست، شانەی نەرم و نینۆک · رێنمایی نەخۆش",
    h1: "نەشتەرگەری پێست، شانەی نەرم و نینۆک لە هەولێر",
    lead:
      "زۆربەی کێشەکانی پێست و شانەی نەرم بچووکن — گرێیەک، کیسەیەک، نینۆک-چەقیوی ناو گۆشت — بەڵام «بچووک» هێشتا شایستەی چاودێرییەکی راستە. ئەم رێنمایییە گرێ و شکەکان، گۆڕانکاری پێست، خوێنلێکراو، و نەشتەرگەری نینۆک دەگونجێنێت: لەوانە ئەو دەستکردە تایبەتە بۆ نینۆک-چەقیوی ناو گۆشت کە لێواری گوندی نینۆکەکە دەدات و بەرگری لە گەشەکردنەوەی دووبارەکەی دەکات.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
    overviewTitle: "چی چارەسەر دەکەین؟",
    overview: [
      "پێست و شانەی نەرم: گرێ ژێر پێست (لیپۆما، کیسە)، ماسک و گۆڕانکارییەکانی پێست، خوێنلێکراو و وەرمکردنی هاودراو، و چەکن. زۆربەیان گونجاون — بەڵام گرێیەکی بەردەوام گەشەدەکات، دەگۆڕێت یان گومان لێدەکرێتەوە بە راستی هەڵسەنگاندن دەکرێت، کاتێک پێویست بوو دەکرێتەوە و بۆ تاقیکردنەوەی تێکۆشانە (histopathology) دەنێردرێت، نەک بە بیرۆکە.",
      "نینۆک — ئەو بەشە تایبەتە: نینۆک-چەقیوی ناو گۆشت (ingrown toenail) کاتێک روودەدات کە لێواری نینۆکەکە ژێر پێستی دەوروبەر گەشە دەکات — ئازار، سوربوونەوە، پاشان هاودراوی و بافتی زیادە. دۆخی نەرم بە چاودێری وردی ماڵەوە چاک دەبێتەوە؛ بەڵام بۆ نینۆک-چەقیوی ناو گۆشت کە دووبارە دەبێتەوە یان هاودراوە، دەستکردێکی راستەقینە هەیە: ژێر بێهێستانی ناوەڕاست، ئەو پارچە نینۆکەی گوند دەکرێتەوە (partial nail avulsion) و رەگی نینۆکی ژێری چارەسەر دەکرێت (matricectomy) تا ئەو پارچەیە دووبارە نەگەشێتەوە. ئەو هەنگاوەی کۆتایی ئەوەیەی جیاوازی دەکات — جیاوازیی نێوان چارەسەرکردن و چارەسەرکردنی بۆ هەمیشە.",
      "تێبینی راستەقینە: دەستکردەکانی نینۆک بچووک دیار دەکەن و بچووکن — بەڵام تەکنیک دیاری دەکات ئایا کێشەکە دەگەڕێتەوە. و هەر گرێ یان گۆڕانکارییەک کە گەشە دەکات، خوێن دەباتەوە یان دەگۆڕێت هەرگیز «تەنها دەکرێتەوە» بەبێ ناسینەوەی ئەوەی چییە.",
    ],
    symptomsTitle: "کەی سەردانی هەڵسەنگاندنی پێست و نینۆک بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "گرێیەک ژێر پێست کە گەشە دەکات، ئازاردارە، یان بە سادەیی ئازاریت پێ دەدات.",
      "ماسکێک یان گۆڕانکاری پێست کە لە قەبارە، شێوە، رەنگدا دەگۆڕێت — یان خوێن دەداتەوە، ئازاری دەکات یان چاک نابێتەوە.",
      "وەرمکردنێکی سووری ئازاردار کە لەوانەیە خوێنلێکراو بێت.",
      "نینۆک-چەقیوی ناو گۆشت: ئازار لە لێواری نینۆکەکە، سوربوونەوە، وەرمکردن، یان دەرچوون — بەتایبەت ئەگەر بەردەوام دەگەڕێتەوە.",
      "نینۆکێکی قورسکراو، چەماوە یان کێشی دووبارەبووەوە دوای چارەسەری پێشتری نینۆک.",
      "چەکنێکی چڕ، ئازاردار یان راگری چالاکی.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — بە خێرایی پێداچوونەوە بکە",
    redFlagsLead: "زۆربەی ئەمانە فریاکەوتنی نییە — بەڵام ئەمانە بە خێرایی وەربگریت:",
    redFlags: [
      "ماسکێک یان گۆڕانکارییەک کە بە خێرایی دەگۆڕێت — نائاسایی، لێواری نائاسایی، رەنگە تێکەڵە، خوێن یان برینبوون (لەوانەیە شێرپەنجەی پێست — پێویستی بە پێداچوونەوەی خێرا).",
      "وەرمکردنێکی گەرم، سوور، بڵاو بووەوە لەگەڵ تێکردن (لەوانەیە هاودراوی بڵاو بوونەوە).",
      "خوێنلێکراو لەگەڵ تێکردن یان ئازاری توند — چاوەڕێ مەکە تا «بەسەر بکەوێت».",
      "هەر هاودراوییەکی پێ یان نینۆک لە نەخۆشی شەکرەدا یان کەسێکی خراپی گەڕانەوەی خوێن — هەفتەکەی ئێستا، باشتر ئەو رۆژە.",
      "گرێیەکی توند، جێگیر لە بافتی قووڵ، و بە خێرایی گەورە دەبێتەوە.",
    ],
    redFlagsAction:
      "ماسکێکی دەگۆڕێت یان هاودراوییەکی بڵاو بووەوە پێویستی بە پێداچوونەوەی نەخۆشخانەی ئەم هەفتەیە. بۆ تێکردن لەگەڵ وەرمکردن بڕۆ بۆ فریاکەوتنی؛ جیاتی ئەوە بە خێرایی نۆرە لە CMC بکە.",
    optionsTitle: "رێڕەوی چارەسەر: هەڵسەنگاندن، پاشان چارەسەری سادە و راست",
    optionsLead: "نەشتەرگەری بچووکی راست ئەنجامدراو نەشتەرگەرییەکی بچووکە بە ستانداردی گەورە:",
    options: [
      {
        title: "هەڵسەنگاندن — و ناسینەوەی ئەوەی چییە",
        body:
          "زۆربەی گرێکان بە پشکنین و سۆنار دەناسدرێتەوە. هەر شتێکی گومانلێکراو بۆ لابردنی لەگەڵ لێواری پارێزراو پلان دەکرێت و بۆ تاقیکردنەوەی تێکۆشانە دەنێردرێت — تێکۆشانەکە دیاری دەکات چییە. شێرپەنجەی پێست لەسەر پەیوەندی ئۆنکۆلۆجی چارەسەر دەکرێن؛ دۆخە پێشکەوتووەکان بە روونی لەگەڵ ناوەندە گونجاوەکان هاوکار دەکرێن.",
      },
      {
        title: "لابردنی بچووک ژێر بێهێستانی ناوەڕاست",
        body:
          "لیپۆما، کیسە، ماسک و گۆڕانکاری بچووک لە ژووری دەستکردی بچووکدا ژێر بێهێستانی ناوەڕاست دەکرێنەوە — تۆ دەتەناسیت، شوێنەکە بێهێستە، و زۆربەی خەڵک لە دوای کورتییەک دەچنە ماڵەوە. چەکنەکە پێش دەستکردەکە لەگەڵت دەکرێتەوە، و رێنمایی دەرمان/چاودێری برین بە نووسراو دەدرێت.",
      },
      {
        title: "نەشتەرگەری نینۆک — نینۆک-چەقیوی ناو گۆشت و لابردنی نینۆک",
        body:
          "بۆ نینۆک-چەقیوی ناو گۆشت: پێنجەکە بێهێست دەکرێت (بێهێستانی ناوەڕاست)، ئەو پارچە نینۆکەی گوند دەکرێتەوە (partial nail avulsion)، و رەگی نینۆکی ژێری چارەسەر دەکرێت (matricectomy) تا ئەو لێوارییە دووبارە نەگەشێتەوە — ئەو بەشە تایبەتەی دەستکردەکەی کە بەرگری لە دووبارەبوونەوە دەکات. لابردنی تەواوی نینۆک بۆ نینۆکی زۆر تێکچوو یان قارچووق دەمێنێتەوە. هەو رۆژەکە دەڕۆیتە دەرەوە؛ چاودێری دوایی سادە و نووسراوە.",
      },
      {
        title: "چاودێری هاودراوی و بەدواداچوون",
        body:
          "خوێنلێکراو دەدەرێت، دەرمانی میکرۆبی تەنها کاتێک بەکار دێت کە راستی هاودراو بێت، و برینەکان تا داخستن شوێنیان کرێت (رێنمایی چاودێری برین ببینە). بەدواداچوون چاکبوونەوە و ئەنجامی تاقیکردنەوەی تێکۆشانە دەپشکنێت — وەڵامەکەت پێدەڵێین، هەرچی بێت.",
      },
    ],
    prepareTitle: "چی بەگەڵ ببهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ یەکەم سەردانی پێست و نینۆک لە CMC:",
    prepare: [
      "چیرۆکی گرێ یان نینۆکەکە: کەی دەردەکەوێت، چۆن گۆڕی، و هەر چارەسەرێکی پێشتر.",
      "لیستی دەرمانەکانت — بەتایبەت دەرمانی کێکردنەوەی خوێن، و هەر شتێک بۆ شەکرە.",
      "وێنە بە کاتەوە، ئەگەر گۆڕانکارییەکە یان نینۆکەکە دەگۆڕیوە.",
      "پرسیارەکانت: ئایا پێویستی بە لابردنە، ئایا تاقی دەکرێتەوە، چەکنەکە، و — بۆ نینۆک — پلانی بەرگری لە گەشەکردنەوە.",
    ],
    faqTitle: "پرسیارەکانی نەخۆش دەربارەی پێست و نینۆک",
    faqs: [
      {
        q: "ئایا هەموو گرێیەک پێویستی بە لابردنە؟",
        a: "نەخێر. زۆر گرێ بە سەلامەتی چاودێری دەکرێن یان هیچ پێویستیان نییە. لابردن کاتێک پێشنیار دەکرێت کە گرێیەک گەشە بکات، ئازار بدات، گومان لێبکرێتەوە، یان ئازاریت پێ بدات — و هەر شتێک دەکرێتەوە کاتێک پێویست بوو بۆ تاقیکردنەوە دەنێردرێت. سەرەتا هەڵسەنگاندن، پاشان بڕین.",
      },
      {
        q: "ئایا نەشتەرگەرییەکە چەکن دەهێنێت؟",
        a: "هەر برینێک چەکن دەهێنێت — ئەوە نەشتەرگەرییەکی راستەقینەیە. بۆ لابردنی بچووک بە ئاسایی بچووکە و بە شێوازێک دادەنرێت کە باش چاک بێتەوە؛ بۆ نینۆک لە لێواری پێنجەیە و بەزووی دیار دەبێت. شوێن و چاودێری چەکن پێش دەستکردەکە دەکرێتەوە.",
      },
      {
        q: "ئایا نەشتەرگەری نینۆک-چەقیوی ناو گۆشت ئازارە؟",
        a: "پێنجەکە سەرەتا بە تەواوی بێهێست دەکرێت — دەستکردەکە پەستانە، نەک ئازار. ماندووبونێکی سووکی چەند رۆژییە دواییدا هەیە، بە مسکنی سادە و چاودێری نووسراو رێکدەکرێت. چارەسەرەکە خێرایە؛ سووربوونەوەکە بە ئاسایی یەکسەرە.",
      },
      {
        q: "ئایا نینۆکەکەم دووبارە دەگەشێتەوە دوای دەستکردەکە؟",
        a: "دوای partial nail avulsion لەگەڵ matricectomy، ئەو پارچە چارەسەرکراوە بە ئاسایی دووبارە ناگەشێتەوە — راستی بۆیە رەگەکە چارەسەر دەکرێت. ماوەی نینۆکەکە بە ئاسایی دەگەشێت. بەبێ چارەسەرکردنی رەگەکە، هەمان کێشە دووبارە دەگەڕێتەوە — ئەوە جیاوازیی نێوان چارەسەری کاتی و نەشتەرگەرییە راستەقینەکەیە.",
      },
      {
        q: "ئایا دەتوانم روو بکەم دوای نەشتەرگەری نینۆک؟",
        a: "بەڵێ — زۆربەی خەڵک لە کلینیکەوە روودەکەن. لە چەند رۆژەی سەرەتادا پێڵاوی بە شێوازی کرانەوە یان فراوان بەکاربهێنە، پێنجەکە بە دەستبەند هەڵبگرە و کاتێک پشوودەدەیت بەرزی بکەرەوە، و شوێنی چاودێری نووسراوەکە بکە. گەڕانەوە بۆ وەرزش و پێڵاوی تەنگ لە بەدواداچووندا دەکرێتەوە.",
      },
      {
        q: "ئایا شێرپەنجەی پێست لێرە چارەسەر دەکرێت؟",
        a: "گۆڕانکارییەکانی گومانلێکراوی پێست بە راستی هەڵسەنگاندن دەکرێن، لەسەر پەیوەندی ئۆنکۆلۆجی لەگەڵ لێواری و تاقیکردنەوەی تێکۆشانە دەکرێنەوە، و پلەبەندی دەکرێن. دۆخە پێشکەوتوو یان ئاڵۆزەکان بە روونی لەگەڵ ناوەندە تایبەتەکان هاوکار دەکرێن — لەوانەشە نێردن کاتێک ئەوە چاودێرییەکی باشترە. هیچ بەڵێنێک، هیچ بیرۆکەیەک — بافتە وەڵامەکەیە.",
      },
    ],
    ctaTitle: "گرێیەک، گۆڕانکارییەک یان نینۆک-چەقیوی ناو گۆشت کە پێویستی بە چارەسەرە؟",
    ctaBody:
      "نۆرەی هەڵسەنگاندن بکە — زۆربەی ئەمانە ئاسان چارەسەر دەکرێن کاتێک بە راستی ئەنجام بدرێن، و هەر شتێکی گومانلێکراو وەڵامی دەدەدرێت، نەک بە بیرۆکە: لە نەخۆشخانەی تایبەتی CMC، هەولێر.",
    whatsappPrefill: "سڵاو کلینیک د. هەرمان، دەمەوێت نۆرەیەکی راوێژی پێست/شانەی نەرم/نینۆک داوا بکەم (بە رێنمایی پێست و نینۆک).",
    schemaConditionName: "Ingrown toenail",
    schemaConditionAlt: ["Sebaceous cyst", "Lipoma", "Skin abscess"],
    schemaProcedureName: "Nail avulsion and matricectomy",
    schemaProcedureDescription:
      "Minor surgery under local anaesthetic: removal of an ingrown nail strip with treatment of the nail root to prevent regrowth.",
    schemaBodyLocation: "Toe",
  },
  ar: {
    metaTitle: "جراحة الجلد والأنسجة الرخوة والأظافر في أربيل | د. هرمان صابر نانەکەلی",
    metaDescription:
      "أورام الجلد والأكياس والدهون والدمامل وجراحة الأظافر في أربيل — بما فيها إزالة الظفر النامي والإجراء الخاص الذي يمنع عودته. جراحة طفيفة تحت تخدير موضعي.",
    keywords: [
      "جراحة الجلد أربيل",
      "جراحة الظفر النامي",
      "إزالة الظفر",
      "إزالة الدهون",
      "إزالة الكيس",
    ],
    eyebrow: "جراحة الجلد والأنسجة الرخوة والأظافر · دليل المريض",
    h1: "جراحة الجلد والأنسجة الرخوة والأظافر في أربيل",
    lead:
      "معظم مشاكل الجلد والأنسجة الرخوة طفيفة — كتلة، كيس، ظفر نامٍ — لكن «طفيفة» تستحق عناية صحيحة. يغطي هذا الدليل الكتل والنتوءات، آفات الجلد، الدمامل، وجراحة الأظافر: بما فيها الإجراء الخاص للظفر النامي الذي يزيل حافة الظفر المسببة ويمنع نموها مجدداً.",
    credentialNote: "البورد العراقي (FICMS-GS) · FICS · أخصائي أول في الجراحة العامة والجراحة بالمنظار",
    overviewTitle: "ماذا نعالج؟",
    overview: [
      "الجلد والأنسجة الرخوة: كتل تحت الجلد (دهون، أكياس)، الشامات وآفات الجلد، الدمامل والتورمات المعدية، والندبات. معظمها حميدة — لكن كتلة تنمو أو تتغير أو مشبوهة تُقيَّم بشكل صحيح، وتُزال عند الحاجة، وتُرسل للفحص المخبري (الأنسجة) بدلاً من الافتراض.",
      "الأظافر — القسم الخاص: يحدث الظفر النامي عندما تنمو حافة الظفر في الجلد المحيط — ألم، احمرار، ثم عدوى ونسيج زائد. الحالات الخفيفة تهدأ برعاية منزلية دقيقة؛ أما الظفر النامي المتكرر أو المصاب فله إجراء حقيقي: تحت تخدير موضعي، يُزال شريط الظفر المسبب (استئصال جزئي للظفر) وتُعالج جذور الظفر تحته (استئصال المصفاة) حتى لا ينمو ذلك الجزء مجدداً. تلك الخطوة الأخيرة هي الفارق — الفرق بين معالجته ومعالجته للأبد.",
      "ملاحظة صادقة: إجراءات الأظافر تبدو صغيرة وهي صغيرة — لكن التقنية تحدد هل تعود المشكلة. وأي كتلة أو آفة تنمو أو تنزف أو تتغير لا «تُزال» أبداً دون معرفة ما هي أولاً.",
    ],
    symptomsTitle: "متى تحجز تقييم الجلد والأظافر؟",
    symptomsLead: "فكّر في التقييم إذا كان واحداً أو أكثر من هذه ينطبق عليك:",
    symptoms: [
      "كتلة تحت الجلد تنمو، تؤلم، أو تزعجك ببساطة.",
      "شامة أو آفة جلدية تتغير في الحجم أو الشكل أو اللون — أو تنزف أو تحك أو لا تلتئم.",
      "تورم أحمر مؤلم قد يكون دملاً.",
      "ظفر نامٍ: ألم عند حافة الظفر، احمرار، تورم، أو إفراز — خاصة إذا كان يتكرر.",
      "ظفر سميك أو مقوّس أو مشكلة متكررة بعد علاج أظافر سابق.",
      "ندبة سميكة أو مؤلمة أو تحدّ الحركة.",
    ],
    redFlagsTitle: "علامات تستدعي عناية سريعة",
    redFlagsLead: "معظمها ليست طوارئ — لكن عامل هذه على أنها عاجلة:",
    redFlags: [
      "شامة أو آفة تتغير بسرعة — عدم تناظر، حواف غير منتظمة، ألوان متعددة، نزف أو تقرّح (احتمال سرطان الجلد — يحتاج مراجعة عاجلة).",
      "تورم حار أحمر منتشر مع حمى (احتمال عدوى منتشرة).",
      "دمل مع حمى أو ألم شديد — لا تنتظر «حتى ينضج».",
      "أي عدوى القدم أو الأظافر عند مريض السكر أو ضعف الدورة الدموية — نفس الأسبوع، ويفضل نفس اليوم.",
      "كتلة صلبة مثبتة في الأنسجة العميقة وتنمو بسرعة.",
    ],
    redFlagsAction:
      "شامة متغيرة أو عدوى منتشرة تحتاج مراجعة مستشفى هذا الأسبوع. اذهب إلى الطوارئ عند الحمى مع التورم؛ واحجز بسرعة في CMC خلاف ذلك.",
    optionsTitle: "مسار الرعاية: قيّم، ثم عالج ببساطة وصحيح",
    optionsLead: "الجراحة الطفيفة الصحيحة جراحة صغيرة بمعايير كبيرة:",
    options: [
      {
        title: "التقييم — ومعرفة ما هي",
        body:
          "معظم الكتل تُشخَّص بالفحص والموجات فوق الصوتية. وأي شيء مشبوه يُخطط لإزالته مع هوامش ويُرسل للأنسجة — المختبر يقرر ما هي. سرطانات الجلد تُعالج على المبادئ الأورامية؛ والحالات المتقدمة تُنسَّق مع المراكز المناسبة بصدق.",
      },
      {
        title: "استئصال طفيف تحت تخدير موضعي",
        body:
          "تُزال الدهون والأكياس والشامات والآفات الصغيرة في غرفة إجراءات طفيفة تحت تخدير موضعي — تكون واعياً، المنطقة مخدّرة، ومعظم الناس يعودون إلى المنزل بعد وقت قصير. الندبة تُناقش معك مسبقاً، وتُعطى تعليمات الغرز والعناية بالجرح مكتوبة.",
      },
      {
        title: "جراحة الأظافر — الظفر النامي وإزالة الظفر",
        body:
          "للظفر النامي: يُخدَّر الإصبع (تخدير موضعي)، يُزال شريط الظفر النامي (استئصال جزئي)، وتُعالج جذور الظفر تحته (استئصال المصفاة) حتى لا تنمو تلك الحافة مجدداً — الجزء الخاص من الإجراء الذي يمنع التكرار. الإزالة الكاملة للظفر تُحفظ للأظافر المتضررة بشدة أو الفطرية. تمشي في اليوم نفسه؛ والعناية اللاحقة بسيطة ومكتوبة.",
      },
      {
        title: "العناية بالعدوى والمتابعة",
        body:
          "تُصرَّف الدمامل، وتُستخدم المضادات الحيوية فقط عند العدوى الحقيقية، وتُتابَع الجروح حتى الإغلاق (انظر دليل العناية بالجروح). المتابعة تفحص الالتئام ونتيجة الأنسجة — تُخبر بالجواب، أيّاً كان.",
      },
    ],
    prepareTitle: "ماذا تحضر وكيف تستعد؟",
    prepareLead: "لزيارتك الأولى للجلد والأظافر في CMC:",
    prepare: [
      "قصة الكتلة أو الظفر: متى ظهر، كيف تغيّر، وأي علاج سابق.",
      "أدويةك — خاصة المميعات، وأي شيء للسكري.",
      "صور عبر الزمن، إذا كانت الآفة أو الظفر يتغيران.",
      "أسئلتك: هل يحتاج إزالة، هل سيُفحص، الندبة، و — للأظافر — خطة منع النمو المجدد.",
    ],
    faqTitle: "أسئلة المرضى عن الجلد والأظافر",
    faqs: [
      {
        q: "هل كل كتلة يجب إزالتها؟",
        a: "لا. كثير من الكتل تُراقب بأمان أو لا تحتاج شيئاً. تُنصح الإزالة عندما تنمو الكتلة أو تؤلم أو تبدو مشبوهة أو تزعجك — وأي شيء يُزال يُرسل للفحص عند الحاجة. قيّم أولاً، اقطع ثانياً.",
      },
      {
        q: "هل تترك الجراحة ندبة؟",
        a: "كل شق يترك ندبة — هذه جراحة صادقة. للإستئصالات الطفيفة عادةً صغيرة وتوضع لتلتئم جيداً؛ وللأظافر عند حافة الإصبع وبالكاد تُرى. موضع الندبة ورعايتها تُناقش قبل الإجراء.",
      },
      {
        q: "هل جراحة الظفر النامي مؤلمة؟",
        a: "يُخدَّر الإصبع أولاً بالكامل — الإجراء نفسه ضغط، ليس ألماً. هناك ألم خفيف لبضعة أيام بعده، يُدار بمسكنات بسيطة وعناية مكتوبة. العلاج سريع؛ والراحة عادةً فورية.",
      },
      {
        q: "هل ينمو ظفري مجدداً بعد الإجراء؟",
        a: "بعد الاستئصال الجزئي مع استئصال المصفاة، الشريط المعالج عادةً لا ينمو مجدداً — لهذا تُعالج الجذور فعلاً. باقي الظفر ينمو بشكل طبيعي. وبدون معالجة الجذور، تعود المشكلة نفسها — هذا هو الفرق بين إصلاح مؤقت والعملية الصحيحة.",
      },
      {
        q: "هل يمكنني المشي بعد جراحة الأظافر؟",
        a: "نعم — معظم الناس يمشون من العيادة. ارتدِ أحذية مفتوحة أو واسعة في الأيام الأولى، وأبقِ الإصبع مضمّداً وارفعه عند الراحة، واتبع العناية المكتوبة. والعودة للرياضة والأحذية الضيقة تُناقش في المتابعة.",
      },
      {
        q: "هل تُعالج سرطانات الجلد هنا؟",
        a: "تُقيَّم الآفات المشبوهة بشكل صحيح، وتُستأصل على المبادئ الأورامية مع هوامش وفحص أنسجة، وتُدرَّج. والحالات المتقدمة أو المعقّدة تُنسَّق مع المراكز المتخصصة بشفافية — بما فيها الإحالة عندما تكون رعاية أفضل. لا وعود، لا افتراضات — النسيج هو الجواب.",
      },
    ],
    ctaTitle: "كتلة أو آفة أو ظفر نامٍ يحتاج ترتيباً؟",
    ctaBody:
      "احجز تقييماً — معظم هذه سهلة الإصلاح عندما تُجرى بشكل صحيح، وأي شيء مشبوه يُجاب عليه، لا يُخمَّن: في مستشفى CMC الأهلي، أربيل.",
    whatsappPrefill:
      "مرحباً عيادة د. هرمان، أودّ طلب موعد استشارة الجلد/الأنسجة الرخوة/الأظافر (عبر دليل الجلد والأظافر).",
    schemaConditionName: "Ingrown toenail",
    schemaConditionAlt: ["Sebaceous cyst", "Lipoma", "Skin abscess"],
    schemaProcedureName: "Nail avulsion and matricectomy",
    schemaProcedureDescription:
      "Minor surgery under local anaesthetic: removal of an ingrown nail strip with treatment of the nail root to prevent regrowth.",
    schemaBodyLocation: "Toe",
  },
};

export const CONDITIONS: Record<ConditionSlug, Record<Lang, ConditionCopy>> = {
  gallbladder: GALLBLADDER,
  bariatric: BARIATRIC,
  colorectal: COLORECTAL,
  hernia: HERNIA,
  hpb: HPB,
  "hiatal-hernia": HIATAL,
  gi: GI,
  thyroid: THYROID,
  breast: BREAST,
  laparoscopy: LAPAROSCOPY,
  wounds: WOUNDS,
  skin: SKIN,
};

export const OTHER_CONDITION: Record<ConditionSlug, ConditionSlug> = {
  gallbladder: "hpb",
  bariatric: "gallbladder",
  colorectal: "gi",
  hernia: "hiatal-hernia",
  hpb: "gallbladder",
  "hiatal-hernia": "hernia",
  gi: "colorectal",
  thyroid: "breast",
  breast: "thyroid",
  laparoscopy: "gallbladder",
  wounds: "skin",
  skin: "wounds",
};
