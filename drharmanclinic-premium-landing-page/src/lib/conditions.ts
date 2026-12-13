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

export const CONDITION_SLUGS = ["gallbladder", "bariatric", "colorectal", "hernia"] as const;
export type ConditionSlug = (typeof CONDITION_SLUGS)[number];

export function isConditionSlug(value: string | undefined | null): value is ConditionSlug {
  return value === "gallbladder" || value === "bariatric" || value === "colorectal" || value === "hernia";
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
    backHome: "سەرەکیی نۆرینگە",
    backServices: "هەموو نەخۆشی و نەشتەرگەرییەکان",
    guides: "ڕێنمایی نەخۆش",
    readGuide: "ڕێنمایی نەخۆش بخوێنەرەوە",
    bookCta: "داواکردنی نۆرە",
    bookPreselected: "فۆڕمی نۆرە بە هەڵبژاردنی ئەم خزمەتگوزارییە دەکرێتەوە",
    callCta: "تەلەفۆن بۆ نۆرینگە",
    whatsappCta: "واتساپ",
    emergencyLabel: "نیشانە فریاکەوتنییەکان",
    otherGuideTitle: "هەروەها بخوێنەرەوە",
    otherGuideCta: "کردنەوەی ڕێنماییش",
    disclaimerExtra:
      "ئەم ناودێرە تەنها بۆ زانیاری گشتییە، نە دیاریکردنی نەخۆشییە و نە پلانی چارەسەری تایبەت بە تۆ. بڕیاری چاودێری، دەرمان، ئەندۆسکۆپی یان نەشتەرگەری دوای پشکنین و بینینی پشکنینەکان دادەنرێت.",
  },
  ar: {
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
      "Severe or persistent upper-abdominal pain lasting more than 4–6 hours, or pain with marked tenderness.",
      "Fever, shivering or chills together with abdominal pain.",
      "Yellowing of the eyes or skin, dark tea-coloured urine or unusually pale stools.",
      "Repeated vomiting or inability to keep fluids down.",
      "Fainting, confusion, severe weakness, or severe pain going straight through to the back.",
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
      "ژانی لای ڕاستی سک",
      "دکتۆر هەرمان صابر زەرداو",
    ],
    eyebrow: "تورەگە و بۆری زەرداو · ڕێنمایی نەخۆش",
    h1: "بەردی زەرداو و نەشتەرگەری بە نازوور لە هەولێر",
    lead:
      "هەموو بەردێکی زەرداو پێویستی بە نەشتەرگەری نییە. بڕیاری ڕاست لەسەر نیشانەکانت، سۆنار و پشکنینی خوێن وەستاوە — لە نەخۆشخانەی تایبەتی CMC لەگەڵ پسپۆڕی باڵای بۆردی عێراقی.",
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
      "ژان لە لای ڕاست یان ناوەڕاستی سەرەوەی سک، زۆرجار دوای خواردنی چەور.",
      "ژان بچێتە تایەنی ڕاست یان پشت و لە ٣٠ خولەک تا چەند کاتژمێرێک بهێنێت.",
      "بەزەیان یان پەریزاوی لەگەڵ هێرشەکانی ژان.",
      "لە سۆناردا بەرد، لێژە بەرد، پۆلیپ یان ئەستووربوونی دیواری تورەگە نووسرابێت و نەزانیت واتای چییە.",
    ],
    redFlagsTitle: "لەم دۆخانەدا چاوەڕێی نۆرەی ئاسایی مەکە:",
    redFlagsLead: "لەوانەیە نیشانەی هەوکردنی توند، گیرانی بۆری زەرداو یان هەوکردنی پانکریاس بن:",
    redFlags: [
      "ژانی توند یان بەردەوامی سەرەوەی سک زیاتر لە ٤–٦ کاتژمێر بخایەنێت، یان دەستخستنەسەر سک زۆر ناڕەحەت بێت.",
      "تا یان بۆڕینەوە لەگەڵ ژانی سک.",
      "زەردبوونی چاو یان پێست، میزی ڕەنگتۆخ یان کاکڵی زۆر کاڵ ڕەنگ.",
      "بەهۆڕینەوەی دووبارەبوونەوە یان نەتوانین لە شلە هەڵگرتندا.",
      "بێهۆشبوون، تێکچوونی هۆش، لاوازیی توند یان ژانی توند بێتە ڕاستەوخۆی پشت.",
    ],
    redFlagsAction:
      "یەکسەر سەردانی فریاکەوتنی نەخۆشخانە بکە؛ چاوەڕێی کاتەکانی نۆرینگەی شەممە–چوارشەممە مەکە.",
    optionsTitle: "چۆن بەردی زەرداو چارەسەر دەکرێت",
    optionsLead: "پلانەکە بەپێی نیشانەکان، ئەنجامی پشکنین و ئامادەیی تەندروستیت دیاری دەکرێت:",
    options: [
      {
        title: "١. دڵنیابوونەوە لە هۆکاری ژان",
        body: "سۆنار و پشکنینی خوێنی ئاراستەکراو جیا دەکاتەوە ئایا بەردی سادەیە، هەوکردن هەیە، بۆری زەرداو گیراوە یان هۆکارێکی تری گەدە و ڕیخۆڵەیە.",
      },
      {
        title: "٢. چاودێری کاتێک گونجاو بێت",
        body: "بەردی بێ نیشانە زۆرجار پێویستی بە نەشتەرگەری خێرا نابێت؛ ڕێنمایی دەربارەی خواردن، چاودێری و ئەو نیشانانە دەدەیت کە پلانەکە دەگۆڕن.",
      },
      {
        title: "٣. هەڵگرتنی تورەگە بە نازوور",
        body: "بۆ بەردی نیشانەدار یان ئاڵۆزبوو، هەڵگرتن بە کونی بچووک چارەسەری سەرەکییە. زۆر نەخۆش لە دۆخی سادەدا هەمان ڕۆژ یان ڕۆژی دواتر دەچێتەوە ماڵەوە؛ ماوەی مانەوە و چاکبوونەوە بەپێی هەوکردن و تەندروستیت دەگۆڕێت.",
      },
      {
        title: "٤. پاککردنەوەی بۆری زەرداو یان نەشتەرگەری کراوە پێویست بوو",
        body: "ئەگەر گومانی بەرد لە بۆری زەرداو هەبوو، ڕەنگە پاککردنەوە بە ERCP پێش یان دوای نەشتەرگەری پلان بۆ دابڕژێت. گۆڕین بۆ نەشتەرگەری کراوە تەنها ئەنجام دەدەیت ئەگەر بۆ سەلامەتیت پێویست بێت.",
      },
    ],
    prepareTitle: "پێش سەردانی CMC ئەم ٤ شتە بهێنە",
    prepareLead: "هێنانی ئەمانە سەردانی یەکەم خێراتر و بەسوودتر دەکات:",
    prepare: [
      "نوێترین ڕاپۆرتی سۆنار (و سیتي سکان یان MRCP ئەگەر لە شوێنێکی تر کردووبێت).",
      "پشکنینی خوێنی نوێ، بەتایبەت ئەنزایمەکانی جگەر، بیلیروبین و ژمارەی خوێن.",
      "لیستی هەموو دەرمان و ڤیتامینەکان — بەتایبەت تەنککەرەوەی خوێن و دەرمانی شەکرە.",
      "ڕاپۆرتی نەشتەرگەری یان مانی پێشوو، هەستیاری بە دەرمان و ٢–٣ پرسیاری سەرەکیت.",
    ],
    faqTitle: "پرسیارە باوەکان دەربارەی زەرداو",
    faqs: [
      {
        q: "ئایا هەموو بەردێکی زەرداو نەشتەرگەری دەەوێت؟",
        a: "نەخێر. بەردێک بە هەڕەمەکی دۆزرابێتەوە و نیشانەی نەدابێت، زۆرجار چاودێری و ڕێنمایی بەس دەبێت. نەشتەرگەری بەتایبەت کاتێک دەخرێتە بەرچاو ژان دووبارە ببێتەوە، ئاڵۆزی ڕوو بدات یان لە پشکنیندا مەترسی تایبەت دیار بکرێت.",
      },
      {
        q: "دەتوانرێت بەبێ هەڵگرتنی تورەگە بەردەکان چارەسەر بکرێن؟",
        a: "ژانشێن و کەمکردنەوەی خواردنی چەور لەوانەیە هێرشەکان کەم بکاتەوە، بەڵام بەردەکان دەمێننەوە و زۆرجار ژان دەگەڕێتەوە. حەبی تووندکردنەوەی بەرد تەنها بۆ هەڵبژاردەیەکی کەم و هێواش کاردەکات. ERCP بەردی ناو بۆری زەرداو دەرهێنێت، نەک ناو تورەگە.",
      },
      {
        q: "دوای هەڵگرتنی تورەگە خواردنم ئاسایی دەهەرس دەبێت؟",
        a: "زۆربەی خەڵک دەگەڕێنەوە سەر خواردنی ئاسایی، چونکە جگەر هەر زەرداوی دەردەکات و ڕاستەوخۆ دەڕواتە ڕیخۆڵە. لە سەرەتادا ژەمی بچووک و کەم چەور ئارامترە و هەندێک کەس کاتی ڕشانەوە دوای چەورنییان هەدەبێت.",
      },
      {
        q: "چاکبوونەوە دوای نەشتەرگەری بە نازوور چەند دەخایەنێت؟",
        a: "لە دۆخی سادەدا زۆر نەخۆش هەمان ڕۆژ هەدەستێت، هەمان ڕۆژ یان ڕۆژی دواتر دەڕواتەوە ماڵەوە و لە ماوەی چەند ڕۆژ تا ١–٢ هەفتەدا دەگەڕێتەوە چالاکی سووک. هەڵگرتنی کێش، گەڕانەوە بۆ کار و لێخوڕین بەپێی چاکبوونەوەت و ڕێنمایی نەشتەرگەرە؛ دۆخی هەوکراو زیاتر کات دەخایەنێت.",
      },
      {
        q: "پێش سەردان یان نەشتەرگەری تەنککەرەوەی خوێن ڕاگرم؟",
        a: "بە خۆت تەنککەرەوەی خوێن، ئاسپرین یان دەرمانی شەکرە ڕامەگرە. ناو و بڕی وردیان بهێنە بۆ ئەوەی تیمی نەشتەرگەری و بێهۆشکەر پلانی سەلامەتت بۆ دابنێن.",
      },
    ],
    ctaTitle: "سۆنارەکەت بهێنە — بە هەنگاوێکی ڕوون بڕۆرەوە",
    ctaBody:
      "داوای سەردان بکە لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر. فۆڕمی نۆرە بە هەڵبژاردنی تورەگە و بۆری زەرداو دەکرێتەوە.",
    whatsappPrefill:
      "سڵاو نۆرینگەی د. هەرمان، دەمەوێت نۆرەی ڕاوێژی نەشتەرگەری وەربگرەم (لە ڕێنمایی زەرداوەوە).",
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
      "ألم شديد أو مستمر في أعلى البطن يدوم أكثر من 4–6 ساعات أو مع ألم واضح عند الضغط.",
      "حمى أو قشعريرة ورعشة مع ألم البطن.",
      "اصفرار العينين أو الجلد، أو بول داكن كلون الشاي، أو براز شاحب جداً.",
      "قيء متكرر أو عدم القدرة على الاحتفاظ بالسوائل.",
      "إغماء أو تشوش أو ضعف شديد، أو ألم شديد ينفذ مباشرة إلى الظهر.",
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
      "بچووککردنەوەی گەدە هەولێر",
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
      "نەشتەرگەری میتابۆلیزم و قەڵەوی لە CMC کۆیە، هەولێر لای د. هەرمان صابر نانەکەلی (FICMS-GS، FICS، FLBS). سلیڤ، گۆڕینی ڕێڕەوی گەدە (بای‌پاس) و BPD/DS — بەپێی دۆخی تۆ.",
    keywords: [
      "بچووککردنەوەی گەدە هەولێر",
      "نەشتەرگەری قەڵەوی هەولێر",
      "بای پاسی گەدە هەولێر",
      "گۆڕینی ڕێڕەوی گەدە هەولێر",
      "چارەسەری قەڵەوی CMC",
      "هاوبەشی نەشتەرگەری قەڵەوی FLBS",
      "دکتۆر هەرمان صابر قەڵەوی",
    ],
    eyebrow: "نەشتەرگەری قەڵەوی و میتابۆلیزم · ڕێنمایی نەخۆش",
    h1: "نەشتەرگەری میتابۆلیزم و قەڵەوی لە هەولێر",
    lead:
      "پرۆگرامی نەشتەرگەری قەڵەویمان تەواوی جۆرە نەشتەرگەرییەکانی میتابۆلیزم و قەڵەوی دەگرێتەوە — بچووککردنەوەی گەدە (سلیڤ)، گۆڕینی ڕێڕەوی گەدەی Roux-en-Y، بچووککردنەوەی گەدەی بچووک (one-anastomosis)، و biliopancreatic diversion لەگەڵ duodenal switch، لەوانەش شێوازە تێکەڵە/جۆراوەرەکان. نەشتەرگەرییەکی کەمتر باوەش وەک SASI (single-anastomosis sleeve ileal) زیادە کردین. هەڵبژاردنی نەشتەرگەری بەپێی کەلیپی لەش، نەخۆشییەکانی هاوشێوە و ئامانجەکانی هەر نەخۆشێک دیار دەکرێت. نەشتەرگەری قەڵەوی چارەسەرێکی پزیشکییە لەگەڵ ڕێژیمی خۆراک، جوڵە و چاودێری درێژخایەن — نەک ڕێگەیەکی خێرای جوانکاری.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · FLBS هاوبەشی نەشتەرگەری قەڵەوی بە نازوور",
    overviewTitle: "کێ دەتوانێت بۆ نەشتەرگەری قەڵەوی یان میتابۆلیزم هەڵبژێردرێت؟",
    overview: [
      "بەپێی ڕێنماییە نێودەوڵەتییەکان، بەزۆری بۆ ئەو بەسالاوانە دێتە بەرچاو کە BMI ≥ 40 kg/m² بێت، یان BMI ≥ 35 kg/m² لەگەڵ نەخۆشی پەیوەست بە قەڵەوی وەک شەکرەی جۆری دووەم، فشاری خوێن یان پچڕانی هەناسە لە خەودا.",
      "ڕێنماییە نوێکانی نەشتەرگەری میتابۆلیزم هەروەها هەڵسەنگاندن پێشنیار دەکەن بۆ هەڵبژاردەیەک کە BMI 30–34.9 kg/m² بێت و نەخۆشی میتابۆلیکییان (وەک شەکرەی جۆری دووەم) بە چارەسەری نانەشتەرگەری کۆنترۆڵ نەبێت.",
      "تەنها ژمارەی BMI بڕیاری نەشتەرگەری نادات. تەمەن، هەوڵە پێشووکان، شێوازی خواردن، دەرمانەکان، مەترسی بێهۆشکەر، ئامادەیی خۆراکی و بەردەوامبوون لە چاودێری هەموو دەبینرێن پێش پێشنیاری نەشتەرگەری.",
    ],
    symptomsTitle: "کەی سەردانی نۆرینگەی قەڵەوی بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "چەند بەرنامەیەکی ڕێکخراوی خۆراک و وەرزشت تاقی کردۆتەوە بەڵام کەمبوونەوەی کێش بەردەوام نەبووە یان کێشەکەت گەڕاوەتەوە.",
      "نەخۆشی پەیوەست بە کێش: شەکرە یان پێش شەکرە، فشاری خوێن، چەوری جگەر، چەوری خوێن یان کیسانی هێلکەدان (PCOS).",
      "خۆڕەخۆڕێکی توند، وەستانی هەناسە لە خەو یان خەواڵووبوونی بەرچاو لە ڕۆژدا کە گومانی پچڕانی هەناسەی خەو لێ بکرێت.",
      "ژانی جومگە و پشت و پەتی و تەنک نەفەسی کە ڕۆیشتن و کارە ڕۆژانەکانت سنووردار بکات.",
      "دڵنیانەبوون لە BMI (کێش بە کیلۆگرام ÷ دووجای باڵا بە مەتر) یان ئەوەی دەرمان، ئەندۆسکۆپی یان نەشتەرگەری بۆ دۆخی تۆ گونجاوە.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — پێش یان دوای نەشتەرگەری قەڵەوی",
    redFlagsLead:
      "ئەگەر پێشتر نەشتەرگەری قەڵەویت کردووە (لێرە یان شوێنێکی تر)، ئەمانە وەک مەترسی لێکەوتنەوە، خوێنبەربوون، ووشکبوونەوە یان پشتەوەی خوێن با جدی وەربگریت:",
    redFlags: [
      "ژانی توند، زیادبوو یان بەردەوامی سک، بەتایبەت لەگەڵ خێرایی لێدانی دڵ یان ژانی لووتکەی شان.",
      "تا (٣٨°C یان زیاتر)، بۆڕینەوە، سەرگێژی یان بێهۆشبوون.",
      "بەهۆڕینەوەی بەردەوام یان نەتوانین تەنانەت چەمکی ئاویش هەڵبگریت.",
      "ژانی سنگ، تەنک نەفەسی لەناکاو، بەهۆڕینی خوێن یان ژان و ئاوسانی یەک لای قوتە بەر.",
      "کاکڵی ڕەشی زەیتوونی، بەهۆڕینی خوێن یان خوێنبەربوونی زۆر.",
    ],
    redFlagsAction:
      "یەکسەر بڕۆ فریاکەوتنی نەخۆشخانە و تیمی نەشتەرگەری قەڵەوی ئاگادار بکەرەوە؛ چاوەڕێی کاتی نۆرینگە یان وەڵامی واتساپ مەکە.",
    optionsTitle: "ڕێڕەوی چارەسەر: سەرەتا هەڵسەنگاندن، پاشان نەشتەرگەری",
    optionsLead: "سەلامەتترین پلان لەوانەیە نانەشتەرگەری بێت، نەشتەرگەری بێت یان قۆناغ بە قۆناغ:",
    options: [
      {
        title: "١. هەڵسەنگاندنی پزیشکی، خۆراکی و بێهۆشکەر",
        body: "پێداچوونەوە بە مێژووی کێش، نەخۆشی هاوشێوە، دەرمان، پشکنینی خوێن و خووەکانی خواردن و ئامادەییت. ئەندۆسکۆپی گەدە، هەڵسەنگاندنی خەو یان دڵ و سۆناری زەرداو تەنها بەپێی پێویستی داوا دەکرێن.",
      },
      {
        title: "٢. چارەسەری ڕێکخراوی نانەشتەرگەری و دەرمانی",
        body: "ڕێنمایی پسپۆڕی خۆراک، جوڵەی گونجاو لەگەڵ جومگە و دڵ، چارەسەری شەکرە و پچڕانی هەناسەی خەو و دەرمانی کێش بە سەرپەرشتی پزیشک کاتێک گونجاو بێت — وەک چارەسەری سەرەکی یان پاڵپشتی پێش و دوای نەشتەرگەری.",
      },
      {
        title: "٣. بچووککردنەوەی گەدە بە نازوور (سلیڤ)",
        body: "بە کونی بچووک قەبارەی گەدە دەبێتە بۆرییەکی تەسک و هۆرمۆنەکانی برسێتی دەگۆڕێت. ناگەڕێتەوە سەر خۆی و پێویستی بە قۆناغی جۆری خواردن، پڕۆتینی بەس و ڤیتامین و کانزای ڕۆژانە و پشکنینی خوێنی درێژخایەن هەیە.",
      },
      {
        title: "٤. گۆڕینی ڕێڕەوی گەدە (بای‌پاس) و نەشتەرگەری میتابۆلیکی",
        body: "پرۆگرامەکە تەواوی مەیدانی میتابۆلیزم و قەڵەوی دەگرێتەوە: گۆڕینی ڕێڕەوی گەدەی Roux-en-Y، بچووککردنەوەی گەدەی بچووک (one-anastomosis)، biliopancreatic diversion لەگەڵ duodenal switch لەوانەش شێوازە تێکەڵە/جۆراوەرەکان، و نەشتەرگەرییەکی کەمتر باوەش وەک SASI (single-anastomosis sleeve ileal). هەڵبژاردنی نەشتەرگەری بەپێی کەلیپی لەشت، نەخۆشییەکانی هاوشێوە و ئامانجەکانت دیار دەکرێت؛ سوود، هەڵبژاردەکان و ئاڵۆزییەکان بە ڕوونی لە کاتی ڕازیمەندیدا گفتوگۆیان دەکرێت. هەروەها لابردنی بەستنی گەدە دەکرێت کاتێک بەستنیەکی لە شوێنێکی تر داناوە کێشە دروست بکات یان کاری نەکردووە.",
      },
    ],
    prepareTitle: "چی بهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ سەردانی یەکەمی قەڵەوی لە CMC:",
    prepare: [
      "پشکنینی خوێنی نوێ (ژمارەی خوێن، کارکردنی جگەر و گورچیلە، HbA1c/شەکر، چەوری خوێن، دەرەقی و ڤیتامین ئەگەر بەردەست بن).",
      "ڕاپۆرتی ئەندۆسکۆپی، پشکنینی خەو، سۆنار یان نەشتەرگەری پێشوو.",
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
        q: "دوای بچووککردنەوەی گەدە چەند کەم دەکەمەوە؟",
        a: "هیچ نەشتەرگەرێکی بەرپرس پێش هەڵسەنگاندن ژمارەیەکی دیاریکراو بەڵێن نادات. ئەنجام بەپێی کێشی سەرەتا، جۆری نەشتەرگەری، لەش، پابەندبوون بە پڕۆتین و خواردن، جوڵە و چاودێری دەگۆڕێت. لە سەرداندا مەودای چاوەڕوانکراو، ئەگەری گەڕانەوەی کێش و شێوازی پێوانەکردنی پێشکەوتن دەخرێتە ڕوو.",
      },
      {
        q: "ئایا نەشتەرگەری قەڵەوی شەکرە یان پچڕانی هەناسەی خەو چارەسەر دەکات؟",
        a: "لای زۆر نەخۆش زۆر باشتر دەبێت و هەندێک جار چاکبوونەوەی تەواو (ڕیمیشەن) ڕوو دەدات، بەڵام بەڵێن نییە. دەرمانی شەکرە و فشار زۆرجار بە سەرپەرشتی پزیشک پێویستیان بە دەستکاریکردن هەیە، و ئامێری CPAP نابێت ڕابگریت تا تیمی خەو دووبارە هەڵتسەنگێنێت.",
      },
      {
        q: "سەرەکیترین مەترسییەکانی بچووککردنەوەی گەدە چین؟",
        a: "لە کاتی ڕازیمەندیدا مەترسی لێکەوتنەوەی هێڵی تەلبەند، خوێنبەربوون، هەوکردن، پشتەوەی خوێن لە بۆنەڕەت، ووشکبوونەوە، گەڕانەوەی ترشە، تەسکبوونەوە و کەمی ڤیتامین و کانزا و پڕۆتین و مەترسی بێهۆشکەر دەخرێنە ڕوو. ئامادەکاری باش، زوو جوڵان، شلەخواردنەوە و چاودێری خێرا بۆ کەمکردنەوە و زوو دۆزینەوەی کێشە یارمەتی دەدەن.",
      },
      {
        q: "کام نەشتەرگەری کێش بۆ من گونجاوە؟",
        a: "هیچ نەشتەرگەرییەکی باشترین نییە بۆ هەموو کەس. بچووککردنەوەی گەدە (سلیڤ)، گۆڕینی ڕێڕەوی گەدەی Roux-en-Y یان بچووک (one-anastomosis)، biliopancreatic diversion لەگەڵ duodenal switch (لەوانەش شێوازە تێکەڵە/جۆراوەر) و نەشتەرگەرییەکی کەمتر باوەش وەک SASI لە کاریگەریان سەر کێش، شەکرە، ترشە، خۆراک و پێویستی چاودێریدا جیاوازن. هەڵبژاردن بەپێی کەلیپی لەشت، نەخۆشییەکانت و ئامانجەکانت دوای هەڵسەنگاندنی تەواو دیار دەکرێت — هەڵبژاردەکانت لەگەڵ نەشتەرگەر گفتوگۆ دەکەیت پێش بڕیار.",
      },
      {
        q: "بەستنی گەدەم لە شوێنێکی تر داناوە — دەتوانرێت لابدرێت؟",
        a: "بەڵێ. کاتێک بەستنی گەدە کێشە دروست دەکات یان کاری نەکردووە، لابردنی دوای هەڵسەنگاندن پێشنیار دەکرێت. لابردنی بەستنی گەدە نەشتەرگەرییەکی ڕاستەقینەیە بە ئامادەکاری و چاودێری خۆی — کات و وردەکارییەکان لە نۆرینگەدا بە ڕوونی دەخرێنە ڕوو.",
      },
      {
        q: "بۆ درێژخایەن پێویستم بە ڤیتامین و چاودێری دەبێت؟",
        a: "بەڵێ. نەشتەرگەری سەرەتای چاودێری درێژخایەنە: قۆناغ بە قۆناغ گۆڕینی خواردن، بڕی پڕۆتینی ڕۆژانە، ڤیتامین و کانزای نووسراو و پشکنینی خوێنی خولی بۆ ئاسن، B12، فۆلەی کەسید، ڤیتامینی D و ماددە خۆراکییەکانی تر.",
      },
    ],
    ctaTitle: "بە هەڵسەنگاندنێکی ڕۆشن و ڕاستگۆیانەی گونجاوی و مەترسی دەست پێ بکە",
    ctaBody:
      "داوای سەردانی قەڵەوی بکە لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر. فۆڕمی نۆرە بە هەڵبژاردنی چارەسەری قەڵەوی دەکرێتەوە.",
    whatsappPrefill:
      "سڵاو نۆرینگەی د. هەرمان، دەمەوێت نۆرەی ڕاوێژی قەڵەوی وەربگرەم (لە ڕێنمایی قەڵەوییەوە).",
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
      "ناسور ڕێکە هەولێر",
      "درزی کۆم هەولێر",
      "کیسەی مووینە هەولێر",
      "چارەسەری کۆم و رێکە هەولێر",
    ],
    eyebrow: "نەشتەرگەری کۆم و رێکە · ڕێنمایی نەخۆش",
    h1: "چارەسەری کێشەکانی کۆم و رێکە، بە شێوازی ئاسایی و بە لەیزەر",
    lead:
      "مایەسیری، ناسور، درزی کۆم، شەقبووونی کۆم، کیسەی مووینە (ناسور) — بە شێوازی نەشتەرگەری ئاسایه و بە لەیزەر دەچارەسەردرێن؛ هەڵبژاردنی چارەسەری گونجاو بەپێی جۆری کێشەکە، ئەنجامی پیشانەکە و ماوەی نیشانەکان دیار دەکرێت. زۆر کێشە بەبێ نەشتەرگەری چاک دەبن — سەرەتا هەڵسەنگاندن.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
    overviewTitle: "کێشەکانی کۆم و رێکە چین؟",
    overview: [
      "کێشەکانی کۆم و رێکە زۆر باوە و چارەسەریان هەیە: خوێن لەگەڵ جوڵە، ئازار لە کاتی جوڵەکردن یان دوای ئەوە، گرێ، خەڵە یان تەریی بەردەوام، یان وشکبوونەیەکی ئازاردار لە سەرووی شەقام — هەموویان هۆکاری سەردانی نۆرینگەن.",
      "هەمان نیشانە دەتوانێت هۆکارەکانی جیاواز هەبێت — خوێنەکە بە خۆی «مایەسیری» نییە، و گرێیەکی بچووکیش بە خۆی زیانلێک نییە. تەنها پیشانەی ڕاستەوخۆ (± ئەندۆسکۆپی ڕێکە) جیاکردنەوە دەکات؛ لە چاتدا ناتوانرێت.",
      "کاتێک خوێنەکە بەردەوام بێت یان بگەڕێتەوە، یان ڕێژەی جوڵەکردن گۆڕبێت، لەوانەیە پشکنینی زیاتر وەک کۆلۆنۆسکۆپی پێشنیار بکرێت بۆ پشکنینی ڕیخۆڵەیەکە — ئەمە لە نۆرینگەدا بەپێی تەمەن و مێژووت بڕیار دەکرێت.",
    ],
    symptomsTitle: "کەی سەردانی نۆرینگە بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "خوێن لەگەڵ جوڵە یان دوای ئەوە — لەسەر کاغەز، لەناو قاپەکەدا یان تێکەڵی جوڵەکە.",
      "ئازاری توند لە کاتی جوڵەکردن یان دوای ئەوە، یان ئازارێک کە چەند کاتژمێرێک دەمێنێتەوە.",
      "گرێ لە ڕێکە، خەڵە، تەریی بەردەوام یان مژوژ کە بەردەوام دەگەڕێتەوە.",
      "وشکبوونی ئازارداری دووبارە نزیک ڕێکە (لەوانەیە ئارام بێت و دووبارە بگیرێتەوە) یان کون/وشکبوونێک لە سەرووی شەقام لەگەڵ خەڵە.",
      "تەسکبوون یان ئاستەنگی لە جوڵەکردن، یان دڵنیانەبوون لە هەر یەکێک لەوانە.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — یەکسەر بڕۆ بۆ فریاکەوتنی",
    redFlagsLead:
      "کێشەکانی کۆم و رێکە بەزۆری فریاکەوتنی نین — بەڵام ئەمانە وەک مەترسی جدی وەربگریت (وەک خوێنبەربوونی توند یان وشکبوونی خوێنلێکراو):",
    redFlags: [
      "خوێنبەربوونی توند یان بەردەوامی ڕێکە، یان کاکڵی ڕەشی زەیتوونی.",
      "سەرگێژی، بێهۆشبوون، خێرایی لێدانی دڵ یان سپیبوونی بەرچاو لەگەڵ خوێنبەربوون.",
      "ئازاری توندی ڕێکە یان ناو داروو، بەتایبەت لەگەڵ تا (٣٨°C یان زیاتر) یان وشکبوونیەکی توند و ئازاردار.",
      "نەتوانینی جوڵەکردن، یان بڵاوبوونەوەی سووری، وشکبوون و ئازاری دەوروبەری ڕێکە لەگەڵ تا.",
      "بەهۆڕینەوە لەگەڵ وشکبوونی شیکم و نەتوانینی جوڵە یان باد.",
    ],
    redFlagsAction:
      "یەکسەر بڕۆ بۆ بەشی فریاکەوتنی نەخۆشخانە؛ چاوەڕێی کاتی نۆرینگە یان وەڵامی واتساپ مەکە. خوێنبەربوونی توند یان وشکبوونی خوێنلێکراو پێویستی بە چارەسەری هەمان ڕۆژ هەیە.",
    optionsTitle: "ڕێڕەوی چارەسەر: سەرەتا هەڵسەنگاندن، پاشان چارەسەر",
    optionsLead: "چارەسەر بەپێی کێشەکە هەڵدەبژێردرێت — لەیزەر ئامێرێکیە، نەک وەڵامی هەموو شتێک:",
    options: [
      {
        title: "١. مێژوو، پیشانە و پشکنین کاتێک پێویست بوو",
        body: "مێژووی ورد و پیشانەی مەسکینانه (± ئەندۆسکۆپی ڕێکە) جۆری کێشەکە دیار دەکات. کۆلۆنۆسکۆپی یان پشکنینی تر کاتێک پێویست بوو ڕێک دەکرێن — وەک خوێنبەربوونی بەردەوام، گۆڕینی ڕێژەی جوڵەکردن، یان پێوەستی تەمەن و مێژووی خێزانەکەت.",
      },
      {
        title: "٢. چارەسەری ڕێکخراوی نانەشتەرگەری و دەرمانی",
        body: "خۆراکی ڕیشاوی، ئاو، نەرمکەرەوەی جوڵە، مەرھەم، دارۆکەی گەرم و چارەسەری قەبووکردن زۆر مایەسیری و درزی بەبێ نەشتەرگەری چاک دەکات. ئەمە زۆرجار یەکەم هەنگاوە — و هەندێک جار تەنها هەنگاو.",
      },
      {
        title: "٣. چارەسەری لەیزەر و کەم ئازار",
        body: "چارەسەری لەیزەر دەتوانێت بۆ هەندێک مایەسیری، ناسور و کیسەی مووینەی گونجاو بێت کاتێک کەلیپی لەش ڕێگە بدات: برینی بچووکتر و ئازاری کەمتر دوای چارەسەر بۆ ئەو کەسانەی گونجاون. هەڵبژاردن دوای پیشانە دەکرێت — لەیزەر بە خۆی هەڵبژاردەی باشتر نییە.",
      },
      {
        title: "٤. نەشتەرگەری ئاسایی (کراوە) کاتێک پێویست بوو",
        body: "لابردنی مایەسیری، نەشتەرگەری درزی، نەشتەرگەری ناسور یان لابردنی کیسەی مووینە هێشتا هەڵبژاردەی ڕاستن بۆ زۆر نەخۆش. سوود، چاودێری برین، چاکبوونەوە و مەترسی گەڕانەوە بە ڕوونی لە کاتی ڕازیمەندیدا دەخرێنە ڕوو.",
      },
    ],
    prepareTitle: "چی بهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ سەردانی یەکەمی کۆم و رێکە لە CMC:",
    prepare: [
      "مێژووی ڕوونی نیشانەکە: کەی دەستی پێکرد، چەند جار، چی باشی دەکات یان خراپتری دەکات.",
      "لیستی دەرمانەکانت — بەتایبەت تەنککەرەوەی خوێن و ئاسن — و هەر شتێکی تاقیت کردووەتەوە.",
      "ڕاپۆرتی کۆلۆنۆسکۆپی/ئەندۆسکۆپی پێشوو یان نەشتەرگەری ڕێکە، ئەگەر هەبووە.",
      "گرنگترین پرسیارەکانت دەربارەی ئازار، کاتی چاکبوونەوە، گەڕانەوە و چاودێری.",
    ],
    faqTitle: "پرسیارە باوەکان دەربارەی کۆم و رێکە",
    faqs: [
      {
        q: "ئایا هەموو خوێنێکی ڕێکە مایەسیرییە؟",
        a: "نەخێر. خوێن زۆرجار لە مایەسیری یان درزی دێت، بەڵام هۆکاری تری دەبێت. تەنها دوای ئەوەی پیشانە بڵێت «مایەسیرییە» — و ئەگەر خوێنەکە بەردەوام بوو یان گەڕایەوە، یان ڕێژەی جوڵەکردن گۆڕا، لەوانەیە پشکنینی زیاتر پێویست بێت.",
      },
      {
        q: "ئایا لەیزەر باشترە یان نەشتەرگەری ئاسایی؟",
        a: "هیچیان بۆ هەموو کەس باشتر نییە. لەیزەر دەتوانێت برینی بچووکتر و ئازاری کەمتر بێت بۆ هەندێک مایەسیری، ناسور و کیسەی مووینەی گونجاو؛ نەشتەرگەری ئاسایی بۆ ئەوانی تر گونجاوترە. هەڵبژاردنی ڕاست لەسەر ئەنجامی پیشانەکە دانراوە — نەشتەرگەرییەکی گونجاوی کێشەکەت باشترە لە نوێترینە.",
      },
      {
        q: "ئایا کێشەکە دووبارە دەگەڕێتەوە دوای چارەسەر؟",
        a: "گەڕانەوە لەسەر هەموو ئەم کێشانەیە گونجاوە. مەترسی بەپێی جۆری کێشە، شێوازی چارەسەر، و نەرم نگەداشتنی جوڵە و پاکیی شوێنەکە دەگۆڕێت. ڕێژەی چاوەڕوانکراوی گەڕانەوە و چۆنیەتی کەمکردنەوەی پێش هەر چارەسەرێک بە ڕوونی دەخرێتە ڕوو.",
      },
      {
        q: "چاکبوونەوە دوای ئەم چارەسەرانە چۆنە؟",
        a: "زۆربەی نەخۆشان هەمان ڕۆژ دەچنە ماڵەوە. ئازاری کەم، دارۆکەی گەرم و نەرمکەرەوەی جوڵە بەشێکی ڕۆژەکانی یەکەمن؛ شیاکردنەوە هەفتەکان دەخایەنێت، و برینی ڕێکە یان کیسەی مووینە لەوانەیە درێژتر خایەنێت لەوەی نەخۆش چاوەڕوانی دەکات.",
      },
      {
        q: "ئایا پێویستم بە کۆلۆنۆسکۆپییە؟",
        a: "هەمیشە نا. کاتێک خوێنەکە بەردەوام بێت یان بگەڕێتەوە، گۆڕینی ڕێژەی جوڵەکردن هەبێت، یان پێوەستی تەمەن و مێژووی خێزانەکەت هەبێت بیر دەکرێتەوە. بڕیار لە نۆرینگەدا دوای پیشانە دەکرێت — نەک بۆ هەموو نیشانەیەک.",
      },
      {
        q: "ئەگەر خوێنلێکراو بوو چی؟",
        a: "وشکبوونیەکی توند و ئازاردار لەگەڵ تا پێویستی بە هەڵسەنگاندنی هەمان ڕۆژ هەیە — خوێنلێکراو لە نەخۆشخانەدا دەکرێتەوە، نەک بە مەرھەم. ئەگەر ئێستا ڕوودەدات چاوەڕێی کاتی نۆرینگە مەکە.",
      },
    ],
    ctaTitle: "هەڵسەنگاندنێکی ڕاستگۆ داوا بکە",
    ctaBody:
      "داواکاری نۆرەی کۆم و رێکە لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر بکە. فۆڕمی نۆرە بە هەڵبژاردنی ئەم خزمەتگوزارییە دەکرێتەوە.",
    whatsappPrefill:
      "سڵاو نۆرینگەی د. هەرمان، دەمەوێت نۆرەی چارەسەری کۆم و رێکە بکەم (لە ڕێنمایی کۆم و رێکەوە).",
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
    eyebrow: "نەشتەرگەری فتق · ڕێنمایی نەخۆش",
    h1: "چارەسەری فتق — بە شێوازی ئاسایی و بە نازوور (لاپرۆسکۆپ)",
    lead:
      "فتق ئەوەیە کە بۆشاییەک یان لاکێشەیەک لە دیواری شیکم یان ژێر ڕاندا هەبێت و چەوری یان بەشێک لە ئەستەر بەهۆی ئەوەوە دەردەپەڕێتە دەرەوە و گرێیەک دروست دەکات کە زۆرجار کاتی وەستان یان زەبر دەردەکەوێت. فتق بەخۆی چاک نابێت — بەڵام هەموو فتقێک ئەمڕۆ پێویستی بە نەشتەرگەری نییە. پیشانە جۆری فتق، فورسی کار و شێوازی گونجاوی چارەسەر (کراوە یان نازوور) دیار دەکات.",
    credentialNote: "بۆردی عێراقی (FICMS-GS) · FICS · پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
    overviewTitle: "فتق چییە؟",
    overview: [
      "فتق بۆشاییەکی ڕاستەقینە یان لاکێشەیەکیە لە دیواری ماسولکەی شیکم یان ژێر ڕاندا. چەوری، یان گۆڵێک لە ئەستەر، بەهۆی ئەو بۆشایییەوە دەردەپەڕێت و گرێیەکی نەرم لە ژێر پەستدا دروست دەکات کە زۆرجار کاتی وەستان، کۆکە یان زەبر گەورەتر دەبێت و کاتی نوستن دەچێتەوە.",
      "جۆرە باوەکان: فتقی سەرمیزەلان (ناوچەی نێوان شیکم و ڕان) کە باوترین جۆرەیە، بەتایبەت لە پیاوان؛ فتقی ناوک لە دەوروبەری ناوک؛ فتقێکی تر نزیک ڕان کە لە ئافرەتاندا زیاترە؛ فتقی نەشتەرگەری پاش نەشتەرگەری پێشتر لە ناوچەی سک؛ و فتقی سک. فتقی گەدە جیاوازە و لە ناو سنگدا ڕوودەدات و ڕێگای چارەسەری جیاوازی هەیە.",
      "بەبێ چارەسەر، فتق زۆرجار هەمان دەمێنێتەوە یان بە هێواشی گەورەتر دەبێت؛ ئەو لاکێشانەی دیوارەکە بەخۆی داخڵ نابێتەوە. هۆکاری چارەسەرکردن تەنها نیشانەکان نین، مەترسیش هەیە: فتق دەتوانێت بەناگەانی بەشێک لە ئەستەر بگرێت (لێکەوت یان خەستن)، کە ئەوە فریاکەوتنی نەشتەرگەرییە.",
    ],
    symptomsTitle: "کەی سەردانی نۆرینگە بەسوودە؟",
    symptomsLead: "ئەگەر یەکێک یان زیاتر لەم دۆخانەت هەیە، هەڵسەنگاندن بکە:",
    symptoms: [
      "گرێ لە ژێر ڕان، لە دەوروبەری ناوک یان لەسەر برینی نەشتەرگەری پێشتر — تەنانەت ئەگەر کاتی نوستن دەچێتەوە.",
      "کێشان، قورسی یان ئازار لە شوێنی گرێکە کاتی وەستان، کۆکە، پێکەنین یان زەبر.",
      "گرێیەک کە پێشتر کاتی نوستن دەچوویەوە بەڵام ئێستا دەمێنێتەوە، یان بە شێوەیەکی سەرەکی گەورە بووە.",
      "فتقی پێشتر چارەسەرکراوە و دووبارە دەرپەڕیویەک لە هەمان شوێن دەردەکەوێت.",
      "سووزان یان فشار لەسەر سینگ دوای خواردن لەگەڵ گەڕانەوەی ژەم (لەوانەیە فتقی گەدە بێت — بە ڕێگایەکی جیاواز هەڵسەنگاندن دەکرێت)، یان دڵنیانەبوون لە هەر گرێیەک.",
    ],
    redFlagsTitle: "نیشانە فریاکەوتنییەکان — یەکسەر بڕۆ بۆ فریاکەوتنی",
    redFlagsLead: "فتقی سەرمیزەلان و فتقی دیواری شیکم بەزۆری بە پلان چارەسەر دەکرێن — بەڵام ئەمانە وەک فریاکەوتنی وەربگریت:",
    redFlags: [
      "گرێیەک کە بەناگەانی توند و ئازاردار دەبێت و ناتوانرێت بخرێتەوە.",
      "ئازاری توند لە شوێنی گرێکە لەگەڵ دڵتێکچوون یان ڕشانەوە، وشکبوونی شیکم، یان نەتوانینی جوڵە یان باد.",
      "سووربوونەوە، ڕەشبوونە یان تاپووشەی پەست لەسەر گرێکە، یان ئازاری زۆری لێهاتوو.",
      "گرێیەکی ژێر ڕان لەگەڵ ئازار یان وشکبوونی ناگەانی هێلکەسک (ئەوەش پێویستی بە هەڵسەنگاندنی هەمان ڕۆژ هەیە).",
      "تا یان خێرایی لێدانی دڵ لەگەڵ زیادبوونی ئازاری گرێکە.",
    ],
    redFlagsAction:
      "فتقی خەستراو (Strangulated) — ئەستەری خەستراو کە خوێنگەیانی لەبەرچووە — فریاکەوتنی نەشتەرگەرییە کە کاتژمێر گرنگن: یەکسەر بڕۆ بۆ بەشی فریاکەوتنی نەخۆشخانە؛ چاوەڕێی کاتی نۆرینگە یان وەڵامی واتساپ مەکە، و زۆرجار مەیگەزێنەوە بۆ خستنەوەی گرێکە.",
    optionsTitle: "ڕێڕەوی چارەسەر: سەرەتا هەڵسەنگاندن، پاشان شێوازی گونجاو",
    optionsLead:
      "نەشتەرگەری تەنها چارەسەری ڕاستەقینەی فتقی دیواری شیکمە — بەستنی پشتوێنی نیشانەکان کەم دەکاتەوە بەڵام بۆشایییەکە چاک ناکات. شێوازی گونجاو بەپێی شوێن، قەبارە، دوو لا بوون یان دووبارەبوونەوە و دۆخی تەندروستیت دیار دەکرێت:",
    options: [
      {
        title: "١. مێژوو، پیشانە و سۆنار کاتێک پێویست بوو",
        body: "پیشانەکە بەزۆری جۆری فتقەکە دیار دەکات. سۆنار کاتێک یارمەتیدەرە کە گرێکە بچووک یان نادیار بێت، یان لەوانەیە فتقێکی نزیک ڕان بێت، یان بۆ بەراوردکردنی لاکەی تر. مێژووی کۆکە، قەبووکردن، کێشەی بەڵگەکردن یان جگەرەکێشان — هۆکارەکانی دووبارەبوونەوە — لەگەڵدا هەڵسەنگاندن دەکرێن.",
      },
      {
        title: "٢. چارەسەری کراوە بە مێش/شەبەکە (Lichtenstein)",
        body: "باوترین نەشتەرگەری بۆ فتقی سەرمیزەلان: بۆشایییەکە بە مێش بە بێ دەستنیشانی زەبر (Tension-free) بەهۆی بێهوشی لوکاڵ، نائۆسی یان گشتی بەرز دەکرێتەوە، بە بنەمایەکی زۆر باڵا. ئەوەی مێش بۆت بەدەڵت — لەوانەیە ئازاری درێژخایەنی کەم یان هەستکردن بە مێشەکە — پێش دادەنرێتەوە بە ڕوونی باس دەکرێت. ئێمە چارەسەری فتق زۆرجار بە باوترین مێش (شەبەکە)ی بەکوالیتی ئەنجام دەدەین، بەپێی پێوەنەکانی نێودەوڵەتی — هەم بۆ نەشتەرگەری کراوە و هەم بۆ چارەسەری نازوور.",
      },
      {
        title: "٣. چارەسەری بە نازوور (لاپرۆسکۆپ) — TEP/TAPP",
        body: "بۆ فتقی دوو یان چەند ژێر ڕان یان دووبارەبوونەوە و هەندێک فتقی ناوک/سک: چارەسەر بە چەند کونێکی بچووک لە پشتی ماسولکەکەوە ئەنجام دەدرێت، بە ئازاری کەمتری سەرەتا و گەڕانەوەی خێراتر بۆ کار بۆ زۆربەی نەخۆشەکان. پێویستی بە بێهوشی گشتییە و پێویستی بە ئەزموونی ڕاستەقینەی نازوورە — لە کاری ڕۆژانەی د. هەرماندایە.",
      },
      {
        title: "٤. چارەسەری بەبێ مێش و دۆخی فریاکەوتنی",
        body: "چارەسەری دەورکردنەوە بە دەست (Shouldice) بۆ هەندێک نەخۆشی هەڵبژێردراو (گەنج، فتقی بچووک، وەرزش، هەڵبژاردنی زانیاری یان نیگەرانی دەربارەی مێش) گونجاوە. لە فریاکەوتنیدا — ئەستەری خەستراو یان گیراو — ڕزگارکردنی ئەستەر سەرەتایە: مێش لە شوێنی پیسدا نایەکرێت و لەوانەیە چارەسەر بە دوو هەنگام ئەنجام بدرێت. پلانەکە لە کاتی دادەنرێتەوە ڕوون دەکرێتەوە: سوودەکان، چاودێری برین، چاکبوونەوە و مەترسی دووبارەبوونەوە بە ڕوونی بەراورد دەکرێن.",
      },
    ],
    prepareTitle: "چی بەگەڵ ببهێنیت و چۆن ئامادە بیت",
    prepareLead: "بۆ یەکەم سەردانی فتق لە CMC:",
    prepare: [
      "کورتەیەک لە مێژووی گرێکە: کەی دەردەکەوت، چۆن گۆڕیوە، و چی دەیخاتە ئازار یان دەیخاتە دەرەوە.",
      "دەرمانەکانت — بەتایبەت دەرمانەکانی تەنککەرەوەی خوێن — و ڕاپۆرتی نەشتەرگەری پێشتری شیکم یان ژێر ڕان، ئەگەر هەبووە.",
      "ئەو کێشانەی هۆکاری فتقن — کۆکەی درێژخایەن، قەبووکردن، ئاستەنگی لە بەڵگەکردن، جگەرەکێشان — تا ئەو هۆکارانەش چارەسەر بکرێن.",
      "سەرەکییەکانت دەربارەی مێش، کەمکردنەوەی ئازار، ماوەی چاکبوونەوە، گەڕانەوە بۆ کار/وەرزش و دووبارەبوونەوە.",
    ],
    faqTitle: "پرسیارەکانی نەخۆش دەربارەی فتق",
    faqs: [
      {
        q: "ئایا فتق بەبێ نەشتەرگەری چاک دەبێت؟",
        a: "ئەو لاکێشانەی دیوارەکە بەخۆی داخڵ نابێتەوە، بۆیە تەنها نەشتەرگەری چارەسەری ڕاستەقینەیە. بۆ فتقێکی بچووکی ژێر ڕان کە کەم کێشە دروست دەکات، چاوەڕێکردنی ئاسایی لە دوای هەڵسەنگاندن هەندێک جار گونجاوە؛ بەستنی پشتوێنی بۆ ئەو نەخۆشانەی توانای نەشتەرگەریان نییە یارمەتیدەرە — بەڵام چارەسەر نییە. وادانەکانی دەربارەی «کەمکردنەوەی فتق بەبێ نەشتەرگەری» پشتگیری زانیارییان نییە.",
      },
      {
        q: "کراوە یان نازوور — کام باشترە؟",
        a: "هیچیان بۆ هەموو فتقێک باشتر نییە. چارەسەری نازوور زۆرجار بۆ فتقی دوو لا یان دووبارەبوونەوە و هەندێک فتقی دیواری شیکم گونجاوترە (چاکبوونەوەی خێرای سەرەتا)؛ چارەسەری کراوە بە مێش هەڵبژاردنێکی نایاب و پشتگیریکراوە بۆ زۆربەی فتقی یەکەمجاری ژێر ڕان. گونجاوبوونی ڕاستەقینە بەپێی ئەنجامی پیشانە و تەندروستیت دیار دەبێت — شێوازی گونجاو بۆ فتقەکەت باشترە لە نووترین شێواز.",
      },
      {
        q: "ئایا مێش ئاساییە؟ ئەی هەست بەو دەکەم؟",
        a: "بەرزکردنەوە بە مێش ئاساییی نێودەوڵەتییە و زۆربەی نەخۆشان هیچ کێشەیەکی درێژمەودەتیان لەگەڵ نییە. کەمێک لە نەخۆشان هەست بە مێشەکە دەکەن یان ئازاری درێژخایەنیان دروست دەبێت — مەترسییەکی ڕاستەقینەی بچووک کە پێش دادەنرێتەوە بە ڕوونی باس دەکرێت، و بۆ هەندێک دۆخ هەڵبژاردنی بەبێ مێش هەیە. چارەسەری فتق زۆرجار بە باوترین مێش (شەبەکە)ی بەکوالیتی بەپێی پێوەنەکانی نێودەوڵەتی ئەنجام دەدرێت — هەم بۆ کراوە و هەم بۆ نازوور.",
      },
      {
        q: "چاکبوونەوە چۆنە؟ کەی دەتوانم بگەڕێمەوە بۆ کار و وەرزش؟",
        a: "زۆربەی چارەسەری ژێر ڕان هەمان ڕۆژ دەچێتەوە ماڵەوە؛ پیاسپەران هەر سەرەتا دەستپێدەکات. کاری دانیشتوو زۆرجار لە چەند ڕۆژێکدا گونجاوە؛ زەبر و وەرزش زۆرجار بۆ چەند هەفتەیەک سنووردار دەکرێن، بەپێی شێوازی چارەسەر و کارەکەت. ڕێنمایی نووسراو دەدرێت، و ماوەی زەبری قورس بە تایبەتی باس دەکرێت.",
      },
      {
        q: "ئایا فتق دووبارە دەبێتەوە؟",
        a: "مەترسی دووبارەبوونەوە لە هەموو شێوازێکدا هەیە — بە مێش کەمترە، و کاتێک کۆکە، قەبووکردن و زەبر چارەسەر بکرێن کەمتریش دەبێت. ئەو مەترسییە لە کاتی دادەنرێتەوە بە ڕوونی باس دەکرێت؛ فتقی دووبارەبووەوەش دەکرێت دووبارە چارەسەر بکرێت، زۆرجار بە نازوور.",
      },
      {
        q: "فتقی خەستراو (Strangulated) چییە؟",
        a: "کاتێک ئەستەر یان چەوری خەستراو لە ناو فتقەکەدا خوێنگەیانی لەبەردەچێت: گرێیەکی توند و زۆر ئازاردار لەگەڵ دڵتێکچوون یان ڕشانەوە کە ناکرێتەوە. ئەوە فریاکەوتنی نەشتەرگەرییە — یەکسەر بڕۆ بۆ نەخۆشخانە؛ نەشتەرگەرییەکە ناتوانێت چاوەڕێی کاتی نۆرینگە بکات.",
      },
    ],
    ctaTitle: "هەڵسەنگاندنی ڕاستەقینە بکە",
    ctaBody:
      "داواکردنی نۆرەی فتق لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر. فۆڕمی نۆرە بە هەڵبژاردنی ئەم خزمەتگوزارییە دەکرێتەوە.",
    whatsappPrefill: "سڵاو نۆرینگەی د. هەرمان، دەمەوێت نۆرەیەکی هەڵسەنگاندنی فتق داوا بکەم (بە هۆی ڕێنمایی فتق).",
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

export const CONDITIONS: Record<ConditionSlug, Record<Lang, ConditionCopy>> = {
  gallbladder: GALLBLADDER,
  bariatric: BARIATRIC,
  colorectal: COLORECTAL,
  hernia: HERNIA,
};

export const OTHER_CONDITION: Record<ConditionSlug, ConditionSlug> = {
  gallbladder: "bariatric",
  bariatric: "gallbladder",
  colorectal: "hernia",
  hernia: "colorectal",
};
