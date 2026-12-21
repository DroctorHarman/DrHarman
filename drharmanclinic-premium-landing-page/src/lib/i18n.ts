import type { ServiceKey } from "./clinic";

export type Lang = "en" | "ar" | "ku";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "ku", label: "کوردی" },
];

export const isRtl = (lang: Lang) => lang !== "en";
export const LANG_COOKIE = "dh_lang";

export function isLang(value: string | undefined | null): value is Lang {
  return value === "en" || value === "ar" || value === "ku";
}

export function detectBrowserLang(acceptLanguage: string | null | undefined): Lang {
  if (!acceptLanguage) return "en";
  const entries = acceptLanguage
    .split(",")
    .map((part, idx) => {
      const [tag = "", ...params] = part.trim().toLowerCase().split(";");
      const qParam = params.find((p) => p.trim().startsWith("q="));
      const q = qParam ? Number(qParam.trim().slice(2)) : 1;
      return { tag: tag.trim(), q: Number.isFinite(q) ? q : 0, idx };
    })
    .filter((e) => e.tag && e.q > 0)
    .sort((a, b) => b.q - a.q || a.idx - b.idx);

  for (const { tag } of entries) {
    const base = tag.split("-")[0];
    if (base === "ku" || base === "ckb") return "ku";
    if (base === "ar") return "ar";
    if (base === "en") return "en";
  }
  return "en";
}

type Dict = {
  brand: { tagline: string; sealTitle: string; sealSub: string };
  a11y: { skip: string; language: string; openMenu: string; closeMenu: string; required: string; optional: string };
  nav: { about: string; qualifications: string; services: string; hours: string; book: string; bookLong: string; contact: string; callShort: string };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    cta: string;
    call: string;
    portraitAlt: string;
    hoursLine: string;
    stat1: string;
    stat1label: string;
    stat2: string;
    stat2label: string;
    stat3: string;
    stat3label: string;
  };
  about: { title: string; lead: string; body: string; creds: string[] };
  qual: {
    title: string;
    lead: string;
    degrees: string;
    fellowships: string;
    memberships: string;
    appointments: string;
    publication: string;
    present: string;
    inProgress: string;
    orcidSource: string;
    readArticle: string;
    viewAll: string;
    wlhTitle: string;
    wlhLinkEndo: string;
    wlhLinkBatch: string;
  };
  services: {
    title: string;
    lead: string;
    cardCta: string;
    unsureTitle: string;
    unsureBody: string;
    showMore: string;
    showLess: string;
    items: Record<ServiceKey, { title: string; desc: string }>;
  };
  hours: {
    title: string;
    lead: string;
    daysSummary: string;
    closed: string;
    address: string;
    addressValue: string;
    locationShort: string;
    directions: string;
    timezone: string;
    openNow: string;
    closedNext: string;
    special: string;
  };
  book: {
    title: string;
    lead: string;
    stepContact: string;
    stepVisit: string;
    name: string;
    namePh: string;
    phone: string;
    phonePh: string;
    phoneHelp: string;
    city: string;
    service: string;
    unsureOption: string;
    date: string;
    time: string;
    timeAny: string;
    notes: string;
    notesHint: string;
    consent: string;
    submit: string;
    sending: string;
    successTitle: string;
    success: string;
    successRef: string;
    successAnother: string;
    consentRequired: string;
    whatsappRef: string;
    whatsappRefPrefill: string;
    callInstead: string;
    whatNextTitle: string;
    whatNext1: string;
    whatNext2: string;
    whatNext3: string;
    error: string;
    required: string;
    nameRequired: string;
    phoneRequired: string;
    phoneInvalid: string;
    serviceRequired: string;
    pastDate: string;
    dateTooFar: string;
    rateLimited: string;
    closedDay: string;
    emergency: string;
  };
  contact: {
    title: string;
    lead: string;
    directTitle: string;
    whatsapp: string;
    whatsappPrefill: string;
    google: string;
    name: string;
    contact: string;
    message: string;
    messageHint: string;
    send: string;
    sending: string;
    sent: string;
    sendAnother: string;
    required: string;
    errorUnavailable: string;
    error: string;
  };
  endo: {
    title: string;
    lead: string;
    ogdTitle: string;
    ogdAlt: string;
    ogdBody: string;
    colTitle: string;
    colAlt: string;
    colBody: string;
  };
  footer: { rights: string; disclaimer: string };
};

const services = {
  en: {
    laparoscopy: { title: "Laparoscopic Surgery", desc: "Minimally invasive keyhole surgery with faster recovery and smaller scars." },
    gallbladder: { title: "Gallbladder & Bile Duct", desc: "Gallstones, cholecystitis and laparoscopic cholecystectomy." },
    hernia: { title: "Hernia Repair", desc: "All hernia types repaired openly or laparoscopically with mesh." },
    thyroid: { title: "Thyroid & Parathyroid", desc: "Goitre, nodules, hyperthyroidism, total thyroidectomy and parathyroid surgery." },
    breast: { title: "Breast Surgery", desc: "Early breast-cancer detection, lumps, mastectomy and axillary clearance." },
    colorectal: { title: "Colorectal & Laser Proctology", desc: "Piles, fistula, fissure and pilonidal sinus treated with modern laser techniques." },
    gi: { title: "GI & Oncologic Surgery", desc: "Oesophagus, stomach, bowel, pancreas, colon and liver tumours." },
    hpb: { title: "Liver, Pancreas & Bile Duct (HPB)", desc: "Jaundice, bile-duct stones and strictures, liver and pancreatic tumours — assessed and treated to international standards." },
    bariatric: { title: "Weight-Loss Surgery", desc: "Metabolic & weight-loss surgery: sleeve, gastric bypass and more — tailored to each patient." },
    wounds: { title: "Wound Care", desc: "Acute and chronic wounds, diabetic foot and pressure ulcers." },
    skin: { title: "Skin, Soft Tissue & Nail Surgery", desc: "Diagnosis and removal of skin lumps, cysts, lipomas and tumours, plus ingrown toenail and nail surgery." },
    endoscopy: { title: "OGD & Colonoscopy", desc: "Camera examination of the stomach (OGD) and the colon (colonoscopy): reflux, bleeding, polyps and bowel changes — with biopsy or polyp removal in the same session when needed." },
  },
  ku: {
    laparoscopy: { title: "نەشتەرگەری بە نازوور", desc: "نەشتەرگەری کەم ئازار بە کونی بچووک، چاکبوونەوەی خێراتر." },
    gallbladder: { title: "تورەگەی زەرداو", desc: "بەردی زەرداو، هەوکردن و هەڵگرتنی تورەگە بە نازوور." },
    hernia: { title: "چارەسەری فتق", desc: "هەموو جۆرە فتقێک بە نازوور یان بە شێوازی ئاسایی." },
    thyroid: { title: "رژێنی دەرەقی (غودە)", desc: "گرێ، سستبوون و ژەهراویبوونی غودە، هەڵگرتنی تەواوی رژێنی دەرەقی." },
    breast: { title: "نەشتەرگەری مەمک", desc: "دەستنیشانکردنی زووی شێرپەنجەی مەمک و پاککردنەوەی لیمفەگرێکانی بن باڵ." },
    colorectal: { title: "چارەسەری کێشەکانی کۆم و رێکە، بە شێوازی ئاسایی و بە لەیزەر", desc: "مایەسیری، ناسور، درزی کۆم، شەقبووونی کۆم، کیسەی مووینە (ناسور)، بە شێوازی نەشتەرگەری ئاسایه و بە لەیزەر" },
    gi: { title: "نەشتەرگەری گەدە و ریخۆڵە", desc: "گرێ و شێرپەنجەی گەدە، ریخۆڵە، پانکریاس، کۆڵۆن و جگەر." },
    hpb: { title: "جگەر، پانکریاس و بۆری زەرداو (HPB)", desc: "زەردبوونی چاو یان پێست، بەرد و تەسکبوونەوەی بۆری زەرداو، شێرپەنجەی جگەر و پانکریاس — بەپێی پێوەنەکانی نێودەوڵەتی هەڵسەنگاندن و چارەسەر دەکرێن." },
    bariatric: { title: "نەشتەرگەری قەڵەوی", desc: "بڕینی گەدە (سلیڤ) و گۆڕینی رێڕەوی گەدە (بایپاس) بە هەناوبین" },
    wounds: { title: "چاودێری برین", desc: "برینی نوێ و درێژخایەن، پێی شەکرە و برینی جێگا (پاڵکەوتن)." },
    skin: { title: "پێست، شانەی نەرم و نینۆک", desc: "دەستنیشانکردن و لابردنی گرێ، کیسە و شێرپەنجەی پێست، لەگەڵ نەشتەرگەری نینۆک و نینۆک-چەقیوی ناو گۆشت (ingrown toenail)." },
    endoscopy: { title: "پێبینی گەدە و قۆلۆن", desc: "پێبینی بە کامێرا بۆ گەدە (نازووری گەدە) و قۆلۆن (نازووری قۆلۆن): گەڕانەوەی ترشەلۆکی گەدە، خوێن، پۆلیپ و گۆڕینی ڕەفتاری دەرچوون — لەگەڵ وەرگرتنی نموونە یان لابردنی پۆلیپ لە هەمان دانیشتندا کاتێک پێویست بێ." },
  },
  ar: {
    laparoscopy: { title: "الجراحة التنظيرية", desc: "جراحة بالمنظار بجروح صغيرة وشفاء أسرع." },
    gallbladder: { title: "المرارة والقناة الصفراوية", desc: "حصوات المرارة والالتهابات ورفع المرارة بالناظور." },
    hernia: { title: "إصلاح الفتوق", desc: "جميع أنواع الفتوق بالناظور أو بالطريقة المفتوحة." },
    thyroid: { title: "الغدة الدرقية والجنبدرقية", desc: "الأورام، الكسل والانسمام، رفع الغدة كاملة." },
    breast: { title: "جراحة الثدي", desc: "التشخيص المبكر لسرطان الثدي ورفع الثدي وتنظيف الإبط." },
    colorectal: { title: "جراحة الشرج بالليزر", desc: "البواسير، الناسور، الشقوق والناسور العصعصي بالليزر." },
    gi: { title: "جراحة الجهاز الهضمي والأورام", desc: "المريء، المعدة، الأمعاء، البنكرياس، القولون والكبد." },
    hpb: { title: "الكبد والبنكرياس والقنوات الصفراوية (HPB)", desc: "اليرقان، حصيات وضيق القنوات الصفراوية، أورام الكبد والبنكرياس — تُقيَّم وتُعالج وفق المعايير الدولية." },
    bariatric: { title: "علاج السمنة", desc: "جراحة الاستقلاب والسمنة: تكميم المعدة، تحويل مسار المعدة والمزيد — مختارة لكل مريض." },
    wounds: { title: "العناية بالجروح", desc: "الجروح الحادة والمزمنة، القدم السكري وقرحة الفراش." },
    skin: { title: "الجلد والأنسجة الرخوة والأظافر", desc: "تشخيص ورفع الأورام والأكياس الجلدية، مع جراحة الأظافر والظفر النامي (ingrown toenail)." },
    endoscopy: { title: "تنظير المعدة والقولون", desc: "فحص بالكاميرا للمعدة (تنظير المعدة) والقولون (تنظير القولون): الارتجاع، النزف، البوليب وتغيرات الإخراج — مع أخذ عينة أو إزالة البوليب في الجلسة نفسها عند الحاجة." },
  },
};

export const dict: Record<Lang, Dict> = {
  en: {
    brand: {
      tagline: "Erbil · CMC Private Hospital",
      sealTitle: "Iraqi Board (FICMS-GS) · FICS",
      sealSub: "Senior Specialist · CMC Private Hospital, Erbil",
    },
    a11y: {
      skip: "Skip to main content",
      language: "Language",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      required: "required",
      optional: "optional",
    },
    nav: { about: "About", qualifications: "Qualifications", services: "Conditions & Surgery", hours: "Hours & Location", book: "Book", bookLong: "Request an Appointment", contact: "Contact", callShort: "Call" },
    hero: {
      badge: "CMC Private Hospital · Koya Street, Erbil",
      title: "Dr. Harman Saber Nanekeli — General & Keyhole Surgery in Erbil",
      subtitle:
        "Iraqi Board-certified surgeon (FICMS-GS) and Fellow of the International College of Surgeons (FICS) with 15+ years of surgical experience. Clear diagnosis, honest advice on whether you need surgery, and minimally invasive care when you do.",
      cta: "Request an Appointment",
      call: "Call the clinic",
      portraitAlt: "Dr. Harman Saber Nanekeli, Senior Specialist in General & Laparoscopic Surgery at CMC Private Hospital, Erbil",
      hoursLine: "Clinic: Sat–Wed 16:00–19:30 (Iraq time, GMT+3) · Closed Thu & Fri",
      stat1: "15+",
      stat1label: "Years of surgical practice",
      stat2: "FICMS-GS",
      stat2label: "Iraqi Board in General Surgery (2016)",
      stat3: "FICS",
      stat3label: "Fellow, International College of Surgeons",
    },
    about: {
      title: "About the doctor",
      lead: "Dr. Harman Saber Nanekeli — Senior Specialist in General & Laparoscopic Surgery",
      body:
        "Board-certified Senior Specialist in General and Laparoscopic Surgery based in Erbil with over 15 years of clinical, surgical and academic experience across governmental and private healthcare. He runs his private surgical practice at CMC Private Hospital, where he previously served as Head of Surgical Departments. After earning his MBChB from Hawler Medical University (2007) and the Iraqi Board in General Surgery (FICMS-GS, 2016), he completed fellowships and a diploma at World Laparoscopy Hospital in India (FMAS, DMAS, FLBS, FGIE, 2023), was elected Fellow of the International College of Surgeons (FICS), and is currently a Fellow in Intra-Abdominal Solid Organ Transplant with the Kurdistan Higher Council of Medical Specialties (2025–present). He also holds advanced training in laser proctology (Egypt).",
      creds: [
        "MBChB — Hawler Medical University, Erbil (2007)",
        "FICMS-GS — Iraqi Board in General Surgery, Baghdad (2016)",
        "FICS — Fellow, International College of Surgeons (2021)",
        "FMAS · DMAS · FLBS · FGIE — World Laparoscopy Hospital, India (2023)",
      ],
    },
    qual: {
      title: "Qualifications & Fellowships",
      lead: "Degrees, board certification, international fellowships and professional memberships — as listed on the doctor's public ORCID record.",
      degrees: "Degrees & Board Certification",
      fellowships: "Fellowships & Diplomas",
      memberships: "Professional Memberships",
      appointments: "Clinical Appointments",
      publication: "Peer-reviewed Publications",
      present: "Present",
      inProgress: "In progress",
      orcidSource: "Verified against public ORCID record",
      readArticle: "Read article (DOI)",
      viewAll: "View all qualifications & fellowships",
      wlhTitle: "Verified training — World Laparoscopy Hospital",
      wlhLinkEndo: "Endoscopy Fellowship album (March 2023)",
      wlhLinkBatch: "F.MAS & D.MAS batch album (March 2023)",
    },
    services: {
      title: "How Dr. Harman can help",
      lead: "Find your condition — tap a card to request an appointment for it.",
      cardCta: "Request visit for this condition",
      unsureTitle: "Not sure what you need?",
      unsureBody: "Describe your symptoms in the form or call the clinic — you don't need a diagnosis before booking.",
      showMore: "Show all surgical services",
      showLess: "Show fewer services",
      items: services.en,
    },
    hours: {
      title: "Plan your visit",
      lead: "Walk-in consultations are available, but booking ahead reduces waiting.",
      daysSummary: "Open Saturday–Wednesday, 16:00–19:30 · Closed Thursday & Friday",
      closed: "Closed",
      address: "Address",
      addressValue: "Erbil, Koya Street — inside CMC Private Hospital, Kurdistan Region, Iraq",
      locationShort: "Inside CMC Private Hospital, Koya Street, Erbil",
      directions: "Get Directions",
      timezone: "All times are Iraq time (GMT+3).",
      openNow: "Open now — closes at 19:30 (Iraq time)",
      closedNext: "Closed now — next clinic: {day} at 16:00 (Iraq time)",
      special: "Special hours",
    },
    book: {
      title: "Appointments",
      lead: "Request your appointment — takes under a minute. The clinic will call to confirm.",
      stepContact: "1. Your details",
      stepVisit: "2. Preferred visit (optional)",
      name: "Full name",
      namePh: "e.g. Ahmed Kareem",
      phone: "Mobile number",
      phonePh: "+964 750 123 4567",
      phoneHelp: "Iraqi (0750…) or international (+…). Only used to confirm your appointment.",
      city: "City",
      service: "Reason for visit",
      unsureOption: "Not sure yet / general surgical consultation",
      date: "Preferred date (Sat–Wed)",
      time: "Preferred time (16:00–19:30)",
      timeAny: "Any time between 16:00 and 19:30",
      notes: "Symptoms or reports (optional)",
      notesHint: "A short description is enough — please do not paste lab results, ID numbers, or full medical records here or into WhatsApp.",
      consent: "I agree that the clinic may contact me by phone to arrange this appointment. My details are kept confidential.",
      submit: "Send Appointment Request",
      sending: "Sending your request…",
      successTitle: "Request received — thank you{name}.",
      success: "The clinic team will call you during clinic hours (Sat–Wed, 16:00–19:30, Iraq time) to confirm your slot.",
      successRef: "Reference",
      successAnother: "Submit another request",
      consentRequired: "Please agree to be contacted by phone so we can confirm your appointment.",
      whatsappRef: "Send reference on WhatsApp",
      whatsappRefPrefill: "Hello Dr. Harman's clinic, I submitted an appointment request ({ref}) on the website. My name is {name}.",
      callInstead: "Prefer to talk now? Call",
      whatNextTitle: "What happens next",
      whatNext1: "The clinic team reviews your request and symptoms note.",
      whatNext2: "We call your mobile number to confirm the day and time.",
      whatNext3: "You meet Dr. Harman at CMC Private Hospital, Koya Street, Erbil.",
      error: "Your request wasn't sent — your details are still here. Please try again or call +964 750 357 7951.",
      required: "Please fill in your name, phone and reason for visit.",
      nameRequired: "Please enter your full name.",
      phoneRequired: "Please enter a mobile number so we can confirm your visit.",
      phoneInvalid: "Enter a valid mobile number (e.g. 0750 123 4567 or +964 750 123 4567).",
      serviceRequired: "Please choose a reason for your visit (or 'Not sure yet').",
      pastDate: "Please choose today or a future clinic day.",
      dateTooFar: "Please choose a date within the next 90 days.",
      rateLimited: "Too many requests from this number today. Please call +964 750 357 7951 instead.",
      closedDay: "The clinic is closed on Thursdays and Fridays. Please choose a date from Saturday to Wednesday.",
      emergency: "Not for emergencies. For severe pain, heavy bleeding or trouble breathing, go to the nearest emergency department immediately.",
    },
    contact: {
      title: "Questions before you book?",
      lead: "Ask about a procedure, report or follow-up — or call the clinic directly.",
      directTitle: "Speak with the clinic",
      whatsapp: "WhatsApp",
      whatsappPrefill: "Hello Dr. Harman's clinic, I would like to ask about an appointment.",
      google: "Google Reviews",
      name: "Your name",
      contact: "Phone or email",
      message: "Message",
      messageHint: "Please don't paste lab results, ID numbers, or full medical records — a short message is enough.",
      send: "Send message",
      sending: "Sending…",
      sent: "Message sent. Thank you!",
      sendAnother: "Send another message",
      required: "Please fill in your name, contact details and message.",
      error: "Your message wasn't sent — please try again or call +964 750 357 7951.",
      errorUnavailable: "Your message couldn't be saved right now — please call +964 750 357 7951 or reach us on WhatsApp.",
    },
    endo: {
      title: "Endoscopy",
      lead: "Upper and lower camera examinations — clear answers about the stomach and colon.",
      ogdTitle: "OGD — Upper Endoscopy",
      ogdAlt: "Gastroscopy",
      ogdBody: "A thin camera examines the oesophagus and stomach: reflux and heartburn, difficulty swallowing, upper abdominal discomfort, anaemia or weight-loss work-up — with biopsy when needed. Sedation is given; the exam usually takes 10–15 minutes.",
      colTitle: "Colonoscopy — Lower Endoscopy",
      colAlt: "Lower GI endoscopy",
      colBody: "A thin camera examines the colon and rectum: bleeding, a change in bowel habit, long-standing diarrhoea or constipation, family-history and screening checks — with polyp removal and biopsy in the same session when needed.",
    },
    footer: { rights: "All rights reserved.", disclaimer: "This website is for information only and does not replace a medical consultation." },
  },
  ku: {
    brand: {
      tagline: "هەولێر · نەخۆشخانەی تایبەتی CMC",
      sealTitle: "بۆردی عێراقی (FICMS-GS) · FICS",
      sealSub: "پسپۆری باڵا · نەخۆشخانەی تایبەتی CMC، هەولێر",
    },
    a11y: {
      skip: "بازدان بۆ ناوەڕۆکی سەرەکی",
      language: "زمان",
      openMenu: "کردنەوەی لیستی بەشەکان",
      closeMenu: "داخستنی لیستی بەشەکان",
      required: "پێویستە",
      optional: "ئارەزوومەندانە",
    },
    nav: { about: "دەربارە", qualifications: "بڕوانامەکان", services: "نەخۆشییەکان و نەشتەرگەری", hours: "کاتژمێر و ناونیشان", book: "نۆرە", bookLong: "داواکردنی نۆرە", contact: "پەیوەندی", callShort: "تەلەفۆن" },
    hero: {
      badge: "نەخۆشخانەی تایبەتی CMC · شەقامی کۆیە، هەولێر",
      title: "د. هەرمان صابر نانەکەلی — پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ) لە هەولێر",
      subtitle:
        "پزیشکی پسپۆری نەشتەرگەری، خاوەن بۆردی عێراقی (FICMS-GS)، و هاوەڵی کۆلێژی نێودەوڵەتی نەشتەرگەران (FICS) بە زیاتر لە 15 ساڵ ئەزموون. دیاریکردنی هۆکارەکە بە روونی، راوێژی راستگۆیانە دەربارەی پێویستیت بە نەشتەرگەری، و چارەسەری کەم ئازار بە نازوور کاتێک پێویست بوو.",
      cta: "داواکردنی نۆرە",
      call: "پەیوەندی بە نۆرینگە",
      portraitAlt: "وێنەی د. هەرمان صابر نانەکەلی — پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ) لە هەولێر",
      hoursLine: "نۆرینگە: شەممە–چوارشەممە 16:00–19:30 (بە کاتی عێراق) · پێنجشەممە و هەینی داخراوە",
      stat1: "+15",
      stat1label: "ساڵ ئەزموونی نەشتەرگەری",
      stat2: "FICMS-GS",
      stat2label: "بۆردی عێراقی لە نەشتەرگەری گشتی (2016)",
      stat3: "FICS",
      stat3label: "هاوەڵی کۆلێژی نێودەوڵەتی نەشتەرگەران",
    },
    about: {
      title: "دەربارەی دکتۆر",
      lead: "د. هەرمان صابر نانەکەلی — پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
      body:
        "پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ) لە هەولێر، خاوەنی زیاتر لە 15 ساڵ ئەزموونی کلینیکی، نەشتەرگەری و ئەکادیمی لە بواری تەندروستی حوکومی و تایبەت. نۆرینگەی تایبەتی لە نەخۆشخانەی تایبەتی CMC بەڕێوەدەبات و پێشتر سەرۆکی بەشە نەشتەرگەرییەکانی هەمان نەخۆشخانە بووە. بەکالۆریۆسی لە زانکۆی هەولێری پزیشکی وەرگرتووە (2007) و بۆردی عێراقی لە نەشتەرگەری گشتی تەواوکردووە (2016). دواتر هاوبەشی و دیپلۆمی لە نەخۆشخانەی جیهانی نەشتەرگەری بە نازوور لە هیندستان وەرگرتووە (FMAS, DMAS, FLBS, FGIE لە 2023)، هاوەڵی کۆلێژی نێودەوڵەتی نەشتەرگەرانە (FICS) و لە ئێستادا وەک هاوەل لە چاندنی ئەندامە پتەوەکانی ناو سک لە ئەنجوومەنی باڵای پسپۆرییە پزیشکییەکانی کوردستان بەردەوامە (2025 – ئێستا). هەروەها خولی پێشکەوتووی لەیزەری نەخۆشییەکانی قوونی لە میسر تەواوکردووە.",
      creds: [
        "بەکالۆریۆسی پزیشکی و نەشتەرگەری — زانکۆی هەولێری پزیشکی (2007)",
        "بۆردی عێراقی (دکتۆرا) لە نەشتەرگەری گشتی — بەغداد (2016)",
        "هاوەڵی کۆلێژی نێودەوڵەتی نەشتەرگەران — FICS (2021)",
        "FMAS · DMAS · FLBS · FGIE — نەخۆشخانەی جیهانی نازوور، هیندستان (2023)",
      ],
    },
    qual: {
      title: "بڕوانامە و هاوبەشییەکان",
      lead: "دەرەجە زانستییەکان، بۆرد، هاوبەشییە نێودەوڵەتییەکان و ئەندامەتییە پیشەیییەکان — بەپێی تۆماری گشتی دکتۆر لە ORCID.",
      degrees: "دەرەجە زانستییەکان و بۆرد",
      fellowships: "هاوبەشی و دیپلۆمەکان",
      memberships: "ئەندامەتییە پیشەیییەکان",
      appointments: "پۆست و ئەزموونە کلینیکییەکان",
      publication: "بڵاوکراوەکانی زانستی",
      present: "ئێستا",
      inProgress: "بەردەوامە",
      orcidSource: "بەپێی تۆماری گشتی ORCID",
      readArticle: "خوێندنەوەی وتارەکە (DOI)",
      viewAll: "بینینی هەموو بڕوانامە و هاوبەشییەکان",
      wlhTitle: "خولی پشتڕاستکراو — نەخۆشخانەی جیهانی نەشتەرگەری بە نازوور",
      wlhLinkEndo: "ئەلبەمی خولی پێبینی (مارچ ٢٠٢٣)",
      wlhLinkBatch: "ئەلبەمی کۆمەڵەی F.MAS و D.MAS (مارچ ٢٠٢٣)",
    },
    services: {
      title: "د. هەرمان چۆن یارمەتیت دەدات",
      lead: "نەخۆشییەکەت هەڵبژێرە — کرتە (کلیک) لە سەر بابەتەکە بکە بۆ داواکردنی نۆرە.",
      cardCta: "داواکردنی نۆرە بۆ ئەم نەخۆشییە",
      unsureTitle: "دڵنیا نیت چی پێویستتە؟",
      unsureBody: "نیشانەکانت لە فۆڕمەکەدا بنووسە یان پەیوەندی بە نۆرینگە بکە — پێویست ناکات پێش گرتنی نۆرە دیاریکراوەکەت بزانیت.",
      showMore: "بینینی هەموو خزمەتگوزارییە نەشتەرگەرییەکان",
      showLess: "کەمتر پیشانبدە",
      items: services.ku,
    },
    hours: {
      title: "پلان بۆ سەردانەکەت",
      lead: "دەتوانیت راستەوخۆ سەردانمان بکەیت، بەڵام گرتنی نۆرە چاوەڕوانی کەم دەکاتەوە.",
      daysSummary: "کراوەیە شەممە–چوارشەممە، 16:00–19:30 · پێنجشەممە و هەینی داخراوە",
      closed: "داخراوە",
      address: "ناونیشان",
      addressValue: "هەولێر، شەقامی کۆیە — لەناو نەخۆشخانەی تایبەتی CMC، هەرێمی کوردستان، عێراق",
      locationShort: "لەناو نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر",
      directions: "رێنمایی شوێن",
      timezone: "هەموو کاتەکان بە کاتی عێراقن (GMT+3).",
      openNow: "ئێستا کراوەیە — لە 19:30 دادەخرێت (بە کاتی عێراق)",
      closedNext: "ئێستا داخراوە — کاتی داهاتووی نۆرینگە: {day} لە 16:00 (بە کاتی عێراق)",
      special: "کاتی تایبەت",
    },
    book: {
      title: "نۆرەکان",
      lead: "داواکردنی نۆرەکەت — کەمتر لە خولەکێک. نۆرینگە پەیوەندیت پێوە دەکات بۆ دڵنیاکردنەوە.",
      stepContact: "1. زانیارییەکانت",
      stepVisit: "2. کاتی دڵخواز (ئارەزوومەندانە)",
      name: "ناوی تەواو",
      namePh: "بۆ نموونە: ئەحمەد کەریم",
      phone: "ژمارەی مۆبایل",
      phonePh: "+964 750 123 4567",
      phoneHelp: "ژمارەی عێراقی (0750…) یان نێودەوڵەتی (+…). تەنها بۆ دڵنیاکردنەوەی نۆرە بەکاردێت.",
      city: "شار",
      service: "هۆکاری سەردان",
      unsureOption: "هێشتا دڵنیا نیم / راوێژی نەشتەرگەری گشتی",
      date: "رێکەوتی دڵخواز (شەممە–چوارشەممە)",
      time: "کاتی دڵخواز (16:00–19:30)",
      timeAny: "هەر کاتێک لە نێوان 16:00 و 19:30",
      notes: "نیشانەکان یان ئەنجامە پشکنینەکان (ئارەزوومەندانە)",
      notesHint: "پێناسەیەکی کورت بەسە — تکایە ئەنجامی تاقیگە، ژمارەی ناسنامە یان تۆماری تەواوی پزیشکی لێرەدا و لە واتسئاپدا مەنوسە.",
      consent: "رازیم نۆرینگە بە تەلەفۆن پەیوەندیم پێوە بکات بۆ رێکخستنی ئەم نۆرەیە. زانیارییەکانم بە نهێنی دەپارێزرێن.",
      submit: "ناردنی داواکاری نۆرە",
      sending: "داواکارییەکەت دەنێردرێت…",
      successTitle: "داواکارییەکەت وەرگیرا — سوپاس{name}.",
      success: "تیمی نۆرینگە لە کاتژمێرەکانی کارکردندا (شەممە–چوارشەممە، 16:00–19:30 بە کاتی عێراق) پەیوەندیت پێوە دەکات بۆ دڵنیاکردنەوەی کاتەکەت.",
      successRef: "ژمارەی داواکاری",
      successAnother: "ناردنی داواکارییەکی تر",
      consentRequired: "تکایە رازیبە لەسەر پەیوەندیکردن بە تەلەفۆن بۆ ئەوەی بتوانین نۆرەکەت دڵنیا بکەینەوە.",
      whatsappRef: "ناردنی ژمارەی داواکاری بە واتسئاپ",
      whatsappRefPrefill: "سڵاو نۆرینگەی د. هەرمان، من لە ماڵپەڕەوە داواکاری نۆرم ناردووە ({ref}). ناوم {name}.",
      callInstead: "حەز دەکەیت ئێستا قسە بکەیت؟ پەیوەندی بکە بە",
      whatNextTitle: "دوای ناردن چی روودەدات",
      whatNext1: "تیمی نۆرینگە داواکاری و تێبینی نیشانەکانت دەخوێنێتەوە.",
      whatNext2: "پەیوەندی بە ژمارەی مۆبایلەکەتەوە دەکەین بۆ دڵنیاکردنەوەی رۆژ و کات.",
      whatNext3: "سەردانی د. هەرمان دەکەیت لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر.",
      error: "داواکارییەکەت نەنێردرا — زانیارییەکانت ماوەتەوە. تکایە دووبارە هەوڵبدەرەوە یان پەیوەندی بکە بە +964 750 357 7951.",
      required: "تکایە ناو، ژمارە و هۆکاری سەردان پڕ بکەرەوە.",
      nameRequired: "تکایە ناوی تەواوت بنووسە.",
      phoneRequired: "تکایە ژمارەی مۆبایل بنووسە بۆ ئەوەی بتوانین نۆرەکەت دڵنیا بکەینەوە.",
      phoneInvalid: "ژمارەیەکی دروستی مۆبایل بنووسە (بۆ نموونە: 0750 123 4567 یان +964 750 123 4567).",
      serviceRequired: "تکایە هۆکاری سەردان هەڵبژێرە (یان 'هێشتا دڵنیا نیم').",
      pastDate: "تکایە ئەمڕۆ یان رۆژێکی کاتی داهاتووی نۆرینگە هەڵبژێرە.",
      dateTooFar: "تکایە ڕۆژێک لە ناوەندی 90 ڕۆژی داهاتوودا هەڵبژێرە.",
      rateLimited: "ژمارەی داواکارییەکان لەم ژمارەیەوە بۆ ئەمڕۆ زۆرە. تکایە پەیوەندی بکە بە +964 750 357 7951.",
      closedDay: "نۆرینگە رۆژانی پێنجشەممە و هەینی داخراوە. تکایە رێکەوتێک لە شەممە بۆ چوارشەممە هەڵبژێرە.",
      emergency: "ئەم فۆڕمە بۆ فریاگوزاری نییە. لە کاتی ئازاری توند، خوێنبەربوونی زۆر یان تەنگەنەفەسیدا، دەستبەجێ بڕۆ بۆ نزیکترین بەشی فریاگوزاری.",
    },
    contact: {
      title: "پێش گرتنی نۆرە پرسیارت هەیە؟",
      lead: "پرسیار بکە دەربارەی نەشتەرگەری، ئەنجامی تاقیگە یان سەردانی دووبارە — یان راستەوخۆ پەیوەندی بکە.",
      directTitle: "قسە لەگەڵ نۆرینگە بکە",
      whatsapp: "واتسئاپ",
      whatsappPrefill: "سڵاو نۆرینگەی د. هەرمان، دەمەوێت پرسیار دەربارەی نۆرە بکەم.",
      google: "هەڵسەنگاندن لە گووگڵ",
      name: "ناو",
      contact: "ژمارە یان ئیمەیل",
      message: "نامە",
      messageHint: "تکایە ئەنجامی تاقیگە، ژمارەی ناسنامە یان تۆماری تەواوی پزیشکی مەنوسە — نامەیەکی کورت بەسە.",
      send: "ناردنی نامە",
      sending: "دەنێردرێت…",
      sent: "نامەکەت نێردرا. سوپاس!",
      sendAnother: "ناردنی نامەیەکی تر",
      required: "تکایە ناو، ژمارە/ئیمەیل و نامەکە پڕ بکەرەوە.",
      error: "نامەکەت نەنێردرا — تکایە دووبارە هەوڵبدەرەوە یان پەیوەندی بکە بە +964 750 357 7951.",
      errorUnavailable: "نامەکەت نەتوانرا هەڵبگیرێت — تکایە پەیوەندی بکە بە +964 750 357 7951 یان لە ڕێگای واتسابەوە.",
    },
    endo: {
      title: "پێبینی گەدە و پێبینی قۆلۆن",
      lead: "پێبینی سەروو و خواروو بە کامێرا — وەڵامی ڕوون بۆ گەدە و قۆلۆن.",
      ogdTitle: "پێبینی گەدە (نازووری گەدە)",
      ogdAlt: "OGD · گاستروسکۆپی",
      ogdBody: "کامێرایەکی باریک سۆرە و گەدە دەبینێت: گەڕانەوەی ترشەلۆکی گەدە، قورسی دەرگە خواردن، ناراحتی سکی سەروو، کەمێنی خوێن یان کەمبوونەوەی کێش — و وەرگرتنی نموونە کاتێک پێویست بێ. ئارامکەرەوە دەدرێت و تاقیکردنەوەکە دەبێتە نزیکەی ١٠–١٥ خولەک.",
      colTitle: "پێبینی قۆلۆن (نازووری قۆلۆن)",
      colAlt: "کۆلۆنۆسکۆپی",
      colBody: "کامێرایەکی باریک قۆلۆن و رێکتەم دەبینێت: خوێن، گۆڕینی ڕەفتاری دەرچوون، دەرچوونی درێژخایەن یان قورسی دەرچوون، مێژووی خێزانی یان پشکنینی پێشگیرانە — لەگەڵ لابردنی پۆلیپ و وەرگرتنی نموونە لە هەمان دانیشتندا کاتێک پێویست بێ.",
    },
    footer: { rights: "هەموو مافەکان پارێزراون.", disclaimer: "ئەم ماڵپەڕە تەنها بۆ زانیارییە و جێگرەوەی پشکنینی پزیشکی نییە." },
  },
  ar: {
    brand: {
      tagline: "أربيل · مستشفى CMC الأهلي",
      sealTitle: "البورد العراقي (FICMS-GS) · FICS",
      sealSub: "أخصائي أقدم · مستشفى CMC الأهلي، أربيل",
    },
    a11y: {
      skip: "تخطَّ إلى المحتوى الرئيسي",
      language: "اللغة",
      openMenu: "فتح قائمة التنقل",
      closeMenu: "إغلاق قائمة التنقل",
      required: "مطلوب",
      optional: "اختياري",
    },
    nav: { about: "عن الطبيب", qualifications: "المؤهلات", services: "الحالات والعمليات", hours: "أوقات الدوام والموقع", book: "حجز", bookLong: "اطلب موعداً", contact: "اتصل", callShort: "اتصال" },
    hero: {
      badge: "مستشفى CMC الأهلي · شارع كويه، أربيل",
      title: "د. هەرمان صابر نانەکەلی — الجراحة العامة وجراحة المنظار في أربيل",
      subtitle:
        "جراح حاصل على البورد العراقي (FICMS-GS) وزميل الكلية الدولية للجراحين (FICS) بخبرة تتجاوز 15 عاماً. تشخيص واضح، ومشورة صادقة بشأن حاجتك للعملية، وعلاج بالمنظار قليل التدخل عند الحاجة.",
      cta: "اطلب موعداً",
      call: "اتصل بالعيادة",
      portraitAlt: "صورة د. هەرمان صابر نانەکەلی، أخصائي أقدم في الجراحة العامة والتنظيرية في مستشفى CMC الأهلي، أربيل",
      hoursLine: "العيادة: السبت–الأربعاء 16:00–19:30 (بتوقيت العراق) · مغلق الخميس والجمعة",
      stat1: "+15",
      stat1label: "عاماً من الممارسة الجراحية",
      stat2: "FICMS-GS",
      stat2label: "البورد العراقي في الجراحة العامة (2016)",
      stat3: "FICS",
      stat3label: "زميل الكلية الدولية للجراحين",
    },
    about: {
      title: "عن الطبيب",
      lead: "د. هەرمان صابر نانەکەلی — أخصائي أقدم في الجراحة العامة والتنظيرية",
      body:
        "أخصائي أقدم في الجراحة العامة والتنظيرية في أربيل بخبرة تزيد عن 15 عاماً في العمل السريري والجراحي والتدريب الأكاديمي في القطاعين الحكومي والأهلي. يدير عيادته الخاصة في مستشفى CMC الأهلي حيث شغل سابقاً منصب رئيس الأقسام الجراحية. حصل على بكالوريوس الطب والجراحة من جامعة هولير الطبية (2007) وأكمل البورد العراقي في الجراحة العامة (FICMS-GS، 2016)، ثم نال زمالات ودبلوماً من مستشفى وورلد لاباروسكوبي في الهند (FMAS وDMAS وFLBS وFGIE عام 2023)، وزمالة الكلية الدولية للجراحين (FICS)، وهو حالياً زميل في زراعة الأعضاء الصلبة داخل البطن لدى المجلس الكردستاني الأعلى للاختصاصات الطبية (2025 – حتى الآن)، إلى جانب تدريب متقدم في علاج أمراض الشرج بالليزر في مصر.",
      creds: [
        "بكالوريوس الطب والجراحة — جامعة هولير الطبية، أربيل (2007)",
        "البورد العراقي (دكتوراه) في الجراحة العامة — بغداد (2016)",
        "زميل الكلية الدولية للجراحين — FICS (2021)",
        "FMAS · DMAS · FLBS · FGIE — مستشفى وورلد لاباروسكوبي، الهند (2023)",
      ],
    },
    qual: {
      title: "المؤهلات والزمالات",
      lead: "الشهادات الجامعية، البورد، الزمالات الدولية والعضويات المهنية — وفقاً لسجل الطبيب العلني في ORCID.",
      degrees: "الشهادات والبورد",
      fellowships: "الزمالات والدبلومات",
      memberships: "العضويات المهنية",
      appointments: "المناصب والخبرات السريرية",
      publication: "المنشورات المحكّمة",
      present: "حتى الآن",
      inProgress: "قيد الإنجاز",
      orcidSource: "وفقاً لسجل ORCID العلني",
      readArticle: "قراءة البحث (DOI)",
      viewAll: "عرض جميع المؤهلات والزمالات",
      wlhTitle: "تدريب موثّق — مستشفى وورلد لاباروسكوبي",
      wlhLinkEndo: "ألبوم زمالة التنظير (آذار 2023)",
      wlhLinkBatch: "ألبوم دفعة F.MAS و D.MAS (آذار 2023)",
    },
    services: {
      title: "كيف يمكن لد. هەرمان مساعدتك",
      lead: "اختر الحالة التي تهمك — اضغط على البطاقة لطلب موعد لها.",
      cardCta: "اطلب موعداً لهذه الحالة",
      unsureTitle: "لست متأكداً من حالتك؟",
      unsureBody: "صف الأعراض التي تشعر بها في النموذج أو اتصل بالعيادة — لا تحتاج إلى تشخيص مسبق لحجز موعد.",
      showMore: "عرض جميع الخدمات الجراحية",
      showLess: "عرض عدد أقل",
      items: services.ar,
    },
    hours: {
      title: "خطط لزيارتك",
      lead: "المراجعة المباشرة متاحة، لكن الحجز المسبق يقلل الانتظار.",
      daysSummary: "مفتوح السبت–الأربعاء، 16:00–19:30 · مغلق الخميس والجمعة",
      closed: "مغلق",
      address: "العنوان",
      addressValue: "أربيل، شارع كويه — داخل مستشفى CMC الأهلي، إقليم كوردستان، العراق",
      locationShort: "داخل مستشفى CMC الأهلي، شارع كويه، أربيل",
      directions: "احصل على الاتجاهات",
      timezone: "جميع الأوقات بتوقيت العراق (GMT+3).",
      openNow: "مفتوح الآن — يغلق الساعة 19:30 (بتوقيت العراق)",
      closedNext: "مغلق الآن — الموعد القادم للعيادة: {day} الساعة 16:00 (بتوقيت العراق)",
      special: "ساعات خاصة",
    },
    book: {
      title: "المواعيد",
      lead: "اطلب موعدك — يستغرق أقل من دقيقة. ستتصل بك العيادة للتأكيد.",
      stepContact: "1. بياناتك",
      stepVisit: "2. الموعد المفضل (اختياري)",
      name: "الاسم الكامل",
      namePh: "مثال: أحمد كريم",
      phone: "رقم الموبايل",
      phonePh: "+964 750 123 4567",
      phoneHelp: "رقم عراقي (0750…) أو دولي (+…). نستخدمه فقط لتأكيد موعدك.",
      city: "المدينة",
      service: "سبب الزيارة",
      unsureOption: "لست متأكداً بعد / استشارة جراحية عامة",
      date: "التاريخ المفضل (السبت–الأربعاء)",
      time: "الوقت المفضل (16:00–19:30)",
      timeAny: "أي وقت بين 16:00 و19:30",
      notes: "الأعراض أو التقارير (اختياري)",
      notesHint: "وصف قصير يكفي — يرجى عدم لصق نتائج التحاليل أو أرقام الهوية أو السجل الطبي الكامل هنا أو في واتساب.",
      consent: "أوافق على تواصل العيادة معي هاتفياً لترتيب هذا الموعد، وأن تبقى بياناتي سرية.",
      submit: "إرسال طلب الموعد",
      sending: "جارٍ إرسال طلبك…",
      successTitle: "تم استلام طلبك — شكراً{name}.",
      success: "سيتصل بك فريق العيادة خلال ساعات الدوام (السبت–الأربعاء، 16:00–19:30 بتوقيت العراق) لتأكيد موعدك.",
      successRef: "رقم المرجع",
      successAnother: "إرسال طلب آخر",
      consentRequired: "يرجى الموافقة على التواصل هاتفياً حتى نتمكن من تأكيد موعدك.",
      whatsappRef: "إرسال الرقم المرجعي عبر واتساب",
      whatsappRefPrefill: "مرحباً عيادة د. هەرمان، لقد أرسلت طلب موعد عبر الموقع ({ref}). اسمي {name}.",
      callInstead: "تفضل التحدث الآن؟ اتصل على",
      whatNextTitle: "ماذا يحدث بعد الإرسال",
      whatNext1: "يراجع فريق العيادة طلبك وملاحظة الأعراض.",
      whatNext2: "نتصل برقم موبايلك لتأكيد اليوم والوقت.",
      whatNext3: "تلتقي د. هەرمان في مستشفى CMC الأهلي، شارع كويه، أربيل.",
      error: "لم يتم إرسال طلبك — بياناتك ما زالت هنا. يرجى المحاولة مجدداً أو الاتصال على +964 750 357 7951.",
      required: "يرجى إدخال الاسم والهاتف وسبب الزيارة.",
      nameRequired: "يرجى إدخال الاسم الكامل.",
      phoneRequired: "يرجى إدخال رقم موبايل لنتمكن من تأكيد موعدك.",
      phoneInvalid: "أدخل رقم موبايل صحيحاً (مثال: 0750 123 4567 أو +964 750 123 4567).",
      serviceRequired: "يرجى اختيار سبب الزيارة (أو 'لست متأكداً بعد').",
      pastDate: "يرجى اختيار اليوم أو يوم قادم من أيام العيادة.",
      dateTooFar: "يرجى اختيار موعد خلال الـ 90 يوماً القادمة.",
      rateLimited: "طلبات كثيرة من هذا الرقم اليوم. يرجى الاتصال على +964 750 357 7951 بدلاً من ذلك.",
      closedDay: "العيادة مغلقة يومي الخميس والجمعة. يرجى اختيار تاريخ من السبت إلى الأربعاء.",
      emergency: "هذا النموذج غير مخصص للطوارئ. عند وجود ألم شديد أو نزيف حاد أو صعوبة في التنفس، توجه فوراً إلى أقرب قسم طوارئ.",
    },
    contact: {
      title: "أسئلة قبل الحجز؟",
      lead: "اسأل عن عملية أو تقرير أو متابعة — أو اتصل بالعيادة مباشرة.",
      directTitle: "تحدث مع العيادة",
      whatsapp: "واتساب",
      whatsappPrefill: "مرحباً عيادة د. هەرمان، أود الاستفسار عن حجز موعد.",
      google: "تقييمات Google",
      name: "الاسم",
      contact: "هاتف أو بريد",
      message: "الرسالة",
      messageHint: "يرجى عدم لصق نتائج التحاليل أو أرقام الهوية أو السجل الطبي الكامل — رسالة قصيرة تكفي.",
      send: "إرسال الرسالة",
      sending: "جارٍ الإرسال…",
      sent: "تم إرسال الرسالة. شكراً!",
      sendAnother: "إرسال رسالة أخرى",
      required: "يرجى إدخال الاسم وبيانات التواصل والرسالة.",
      error: "لم يتم إرسال رسالتك — يرجى المحاولة مجدداً أو الاتصال على +964 750 357 7951.",
      errorUnavailable: "تعذّر حفظ رسالتك الآن — يرجى الاتصال على +964 750 357 7951 أو التواصل عبر واتساب.",
    },
    endo: {
      title: "تنظير المعدة والقولون",
      lead: "فحص بالكاميرا للعلوي والسفلي — إجابات واضحة عن المعدة والقولون.",
      ogdTitle: "تنظير المعدة (التنظير العلوي)",
      ogdAlt: "OGD · تنظير الجهاز الهضمي العلوي",
      ogdBody: "يفحص كاميرا رقيقة المريء والمعدة: الارتجاع والحريق، صعوبة البلع، انزعاج أعلى البطن، فقر الدم أو فقدان الوزن — مع أخذ عينة عند الحاجة. يُعطى التهدئة؛ ويستغرق الفحص عادة 10–15 دقيقة.",
      colTitle: "تنظير القولون (التنظير السفلي)",
      colAlt: "Colonoscopy · تنظير القولون",
      colBody: "يفحص كاميرا رقيقة القولون والمستقيم: النزف، تغير عادة الإخراج، إسهال أو إمساك مزمن، الفحص الوقائي والتاريخ العائلي — مع إزالة البوليب وأخذ العينة في الجلسة نفسها عند الحاجة.",
    },
    footer: { rights: "جميع الحقوق محفوظة.", disclaimer: "هذا الموقع للمعلومات فقط ولا يغني عن الاستشارة الطبية." },
  },
};

export const dayNames: Record<Lang, Record<string, string>> = {
  en: { Saturday: "Saturday", Sunday: "Sunday", Monday: "Monday", Tuesday: "Tuesday", Wednesday: "Wednesday", Thursday: "Thursday", Friday: "Friday" },
  ku: { Saturday: "شەممە", Sunday: "یەکشەممە", Monday: "دووشەممە", Tuesday: "سێشەممە", Wednesday: "چوارشەممە", Thursday: "پێنجشەممە", Friday: "هەینی" },
  ar: { Saturday: "السبت", Sunday: "الأحد", Monday: "الاثنين", Tuesday: "الثلاثاء", Wednesday: "الأربعاء", Thursday: "الخميس", Friday: "الجمعة" },
};
