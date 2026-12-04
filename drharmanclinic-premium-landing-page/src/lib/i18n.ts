export type Lang = "en" | "ar" | "ku";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "ku", label: "کوردی" },
  { code: "ar", label: "عربي" },
];

export const isRtl = (lang: Lang) => lang !== "en";

type Dict = {
  nav: { about: string; qualifications: string; services: string; hours: string; book: string; contact: string };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    cta: string;
    call: string;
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
  };
  services: { title: string; lead: string; items: Record<string, { title: string; desc: string }> };
  hours: { title: string; lead: string; daysSummary: string; closed: string; address: string; addressValue: string; directions: string };
  book: {
    title: string;
    lead: string;
    name: string;
    phone: string;
    city: string;
    service: string;
    date: string;
    time: string;
    notes: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    required: string;
    closedDay: string;
    emergency: string;
  };
  contact: { title: string; lead: string; name: string; contact: string; message: string; send: string; sent: string };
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
    bariatric: { title: "Weight-Loss Surgery", desc: "Laparoscopic sleeve gastrectomy and gastric banding for obesity." },
    wounds: { title: "Wound Care", desc: "Acute and chronic wounds, diabetic foot and pressure ulcers." },
    skin: { title: "Skin & Soft Tissue", desc: "Diagnosis and removal of skin lumps, cysts, lipomas and tumours." },
  },
  ku: {
    laparoscopy: { title: "نەشتەرگەری بە نازوور", desc: "نەشتەرگەری کەم ئازار بە کونی بچووک، چاکبوونەوەی خێراتر." },
    gallbladder: { title: "تورەگەی زەرداو", desc: "بەردی زەرداو، هەوکردن و هەڵگرتنی تورەگە بە نازوور." },
    hernia: { title: "چارەسەری فتق", desc: "هەموو جۆرە فتقێک بە نازوور یان بە شێوازی ئاسایی." },
    thyroid: { title: "ڕژێنی دەرەقی", desc: "گرێ، تەمبەڵی و ژەهراویبوون، هەڵگرتنی تەواوی ڕژێنی دەرەقی." },
    breast: { title: "نەشتەرگەری مەمک", desc: "دەستنیشانکردنی زووی شێرپەنجەی مەمک و خاوێنکردنەوەی بن کەوش." },
    colorectal: { title: "چارەسەری ڕیخۆڵەی کۆتایی بە لەیزەر", desc: "بەواسیر، ناسوور، درزی قوون و کیسەی مووینە بە لەیزەر." },
    gi: { title: "نەشتەرگەری گەدە و ڕیخۆڵە", desc: "گرێ و شێرپەنجەی گەدە، ڕیخۆڵە، پانکریاس، کۆڵۆن و جگەر." },
    bariatric: { title: "چارەسەری قەڵەوی", desc: "بچووککردنەوەی گەدە و بەستنی گەدە بە نازوور." },
    wounds: { title: "چاودێری برین", desc: "برینی نوێ و درێژخایەن، پێی شەکرە و برینی سەرجێ." },
    skin: { title: "پێست و شانەی نەرم", desc: "دەستنیشانکردن و لابردنی گرێ، کیسە و شێرپەنجەی پێست." },
  },
  ar: {
    laparoscopy: { title: "الجراحة التنظيرية", desc: "جراحة بالمنظار بجروح صغيرة وشفاء أسرع." },
    gallbladder: { title: "المرارة والقناة الصفراوية", desc: "حصوات المرارة والالتهابات ورفع المرارة بالناظور." },
    hernia: { title: "إصلاح الفتوق", desc: "جميع أنواع الفتوق بالناظور أو بالطريقة المفتوحة." },
    thyroid: { title: "الغدة الدرقية والجنبدرقية", desc: "الأورام، الكسل والانسمام، رفع الغدة كاملة." },
    breast: { title: "جراحة الثدي", desc: "التشخيص المبكر لسرطان الثدي ورفع الثدي وتنظيف الإبط." },
    colorectal: { title: "جراحة الشرج بالليزر", desc: "البواسير، الناسور، الشقوق والناسور العصعصي بالليزر." },
    gi: { title: "جراحة الجهاز الهضمي والأورام", desc: "المريء، المعدة، الأمعاء، البنكرياس، القولون والكبد." },
    bariatric: { title: "علاج السمنة", desc: "تصغير المعدة وربط المعدة بالناظور." },
    wounds: { title: "العناية بالجروح", desc: "الجروح الحادة والمزمنة، القدم السكري وقرحة الفراش." },
    skin: { title: "الجلد والأنسجة الرخوة", desc: "تشخيص ورفع الأورام والأكياس الجلدية." },
  },
};

export const dict: Record<Lang, Dict> = {
  en: {
    nav: { about: "About", qualifications: "Qualifications", services: "Services", hours: "Hours", book: "Book", contact: "Contact" },
    hero: {
      badge: "Specialist General & Laparoscopic Surgeon — Erbil",
      title: "Dr. Harman Saber Nanekeli's Clinic",
      subtitle:
        "Board-certified general surgery with a focus on minimally invasive (keyhole) procedures, thyroid, breast, hernia and laser proctology care in Erbil, Kurdistan Region of Iraq.",
      cta: "Book an appointment",
      call: "Call the clinic",
      stat1: "15+",
      stat1label: "Years of surgical practice",
      stat2: "10",
      stat2label: "Core surgical services",
      stat3: "5",
      stat3label: "Clinic days per week",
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
      publication: "Selected Publication",
      present: "Present",
      inProgress: "In progress",
      orcidSource: "Verified against public ORCID record",
      readArticle: "Read article (DOI)",
      viewAll: "View all qualifications & fellowships",
    },
    services: { title: "Surgical services", lead: "Diagnosis, consultation and surgery across general and laparoscopic surgery.", items: services.en },
    hours: {
      title: "Clinic hours & location",
      lead: "Walk-in consultations are available, but booking ahead reduces waiting.",
      daysSummary: "Open Saturday–Wednesday, 16:00–19:30 · Closed Thursday & Friday",
      closed: "Closed",
      address: "Address",
      addressValue: "Erbil, Koya Street — inside CMC Private Hospital, Kurdistan Region, Iraq",
      directions: "Open in Google Maps",
    },
    book: {
      title: "Request an appointment",
      lead: "Fill the form and the clinic will confirm your slot by phone.",
      name: "Full name",
      phone: "Phone number",
      city: "City",
      service: "Service needed",
      date: "Preferred date",
      time: "Preferred time",
      notes: "Describe your condition (optional)",
      submit: "Send request",
      sending: "Sending…",
      success: "Thank you. Your request was received — the clinic will call you to confirm.",
      error: "Something went wrong. Please call the clinic instead.",
      required: "Please fill in your name, phone and service.",
      closedDay: "The clinic is closed on Thursdays and Fridays. Please choose a date from Saturday to Wednesday.",
      emergency: "For emergencies, go to the nearest hospital or call the clinic directly.",
    },
    contact: { title: "Send a message", lead: "Questions about a procedure, report or follow-up?", name: "Your name", contact: "Phone or email", message: "Message", send: "Send message", sent: "Message sent. Thank you!" },
    footer: { rights: "All rights reserved.", disclaimer: "This website is for information only and does not replace a medical consultation." },
  },
  ku: {
    nav: { about: "دەربارە", qualifications: "بڕوانامەکان", services: "خزمەتگوزاری", hours: "کاتژمێر", book: "نۆرە", contact: "پەیوەندی" },
    hero: {
      badge: "پسپۆڕی نەشتەرگەری گشتی و نازووری — هەولێر",
      title: "نۆرینگەی د. هەرمان صابر نانەکەلی",
      subtitle:
        "پسپۆڕی نەشتەرگەری گشتی و نەشتەرگەری بە نازوور، ڕژێنی دەرەقی، مەمک، فتق و چارەسەری بە لەیزەر لە هەولێر، هەرێمی کوردستان.",
      cta: "نۆرە بگرە",
      call: "پەیوەندی بە نۆرینگە",
      stat1: "+١٥",
      stat1label: "ساڵ ئەزموونی نەشتەرگەری",
      stat2: "١٠",
      stat2label: "خزمەتگوزاری سەرەکی",
      stat3: "٥",
      stat3label: "ڕۆژی کارکردن لە هەفتەدا",
    },
    about: {
      title: "دەربارەی دکتۆر",
      lead: "د. هەرمان صابر نانەکەلی — پسپۆڕی باڵای نەشتەرگەری گشتی و نازووری",
      body:
        "پسپۆڕی باڵای نەشتەرگەری گشتی و نازووری لە هەولێر، خاوەنی زیاتر لە ١٥ ساڵ ئەزموونی کلینیکی، نەشتەرگەری و ئەکادیمی لە بواری تەندروستی حوکومی و تایبەت. نۆرینگەی تایبەتی لە نەخۆشخانەی تایبەتی CMC بەڕێوە دەبات و پێشتر سەرۆکی بەشە نەشتەرگەرییەکانی هەمان نەخۆشخانە بووە. بەکالۆریۆسی لە زانکۆی هەولێری پزیشکی وەرگرتووە (٢٠٠٧) و بۆردی عێراقی لە نەشتەرگەری گشتی تەواوکردووە (٢٠١٦). دواتر هاوبەشی و دیپلۆمی لە نەخۆشخانەی جیهانی نەشتەرگەری بە نازوور لە هیندستان وەرگرتووە (FMAS, DMAS, FLBS, FGIE لە ٢٠٢٣)، هاوەڵی کۆلێژی نێودەوڵەتی نەشتەرگەرانە (FICS) و لە ئێستادا وەک هاوەڵ لە پیچاندنی ئەندامە ڕێکخراوەکانی ناو سک لە ئەنجوومەنی باڵای پسپۆڕییە پزیشکییەکانی کوردستان بەردەوامە (٢٠٢٥ – ئێستا). هەروەها خولی پێشکەوتووی لەیزەری نەخۆشییەکانی قوونی لە میسر تەواوکردووە.",
      creds: [
        "بەکالۆریۆسی پزیشکی و نەشتەرگەری — زانکۆی هەولێری پزیشکی (٢٠٠٧)",
        "بۆردی عێراقی (دکتۆرا) لە نەشتەرگەری گشتی — بەغداد (٢٠١٦)",
        "هاوەڵی کۆلێژی نێودەوڵەتی نەشتەرگەران — FICS (٢٠٢١)",
        "FMAS · DMAS · FLBS · FGIE — نەخۆشخانەی جیهانی نازوور، هیندستان (٢٠٢٣)",
      ],
    },
    qual: {
      title: "بڕوانامە و هاوبەشییەکان",
      lead: "دەرەجە زانستییەکان، بۆرد، هاوبەشییە نێودەوڵەتییەکان و ئەندامەتییە پیشەیییەکان — بەپێی تۆماری گشتی دکتۆر لە ORCID.",
      degrees: "دەرەجە زانستییەکان و بۆرد",
      fellowships: "هاوبەشی و دیپلۆمەکان",
      memberships: "ئەندامەتییە پیشەیییەکان",
      appointments: "پۆست و ئەزموونە کلینیکییەکان",
      publication: "بڵاوکراوەی زانستی",
      present: "ئێستا",
      inProgress: "بەردەوامە",
      orcidSource: "بەپێی تۆماری گشتی ORCID",
      readArticle: "خوێندنەوەی وتارەکە (DOI)",
      viewAll: "بینینی هەموو بڕوانامە و هاوبەشییەکان",
    },
    services: { title: "خزمەتگوزارییەکان", lead: "پشکنین، ڕاوێژ و نەشتەرگەری لە بواری نەشتەرگەری گشتی و نازووری.", items: services.ku },
    hours: {
      title: "کاتژمێری کارکردن و شوێن",
      lead: "دەتوانیت ڕاستەوخۆ سەردانمان بکەیت، بەڵام گرتنی نۆرە چاوەڕوانی کەم دەکاتەوە.",
      daysSummary: "کراوەیە شەممە–چوارشەممە، ١٦:٠٠–١٩:٣٠ · پێنجشەممە و هەینی داخراوە",
      closed: "داخراوە",
      address: "ناونیشان",
      addressValue: "هەولێر، شەقامی کۆیە — لەناو نەخۆشخانەی تایبەتی CMC",
      directions: "کردنەوە لە گووگڵ مەپ",
    },
    book: {
      title: "داواکردنی نۆرە",
      lead: "فۆڕمەکە پڕ بکەرەوە، نۆرینگە پەیوەندیت پێوە دەکات بۆ دڵنیاکردنەوە.",
      name: "ناوی تەواو",
      phone: "ژمارەی مۆبایل",
      city: "شار",
      service: "جۆری خزمەتگوزاری",
      date: "ڕێکەوتی دڵخواز",
      time: "کاتی دڵخواز",
      notes: "باسی دۆخەکەت بکە (ئارەزوومەندانە)",
      submit: "ناردن",
      sending: "دەنێردرێت…",
      success: "سوپاس. داواکارییەکەت وەرگیرا — پەیوەندیت پێوە دەکەین.",
      error: "هەڵەیەک ڕوویدا. تکایە پەیوەندی بە نۆرینگە بکە.",
      required: "تکایە ناو، ژمارە و خزمەتگوزاری پڕ بکەرەوە.",
      closedDay: "نۆرینگە ڕۆژانی پێنجشەممە و هەینی داخراوە. تکایە ڕێکەوتێک لە شەممە بۆ چوارشەممە هەڵبژێرە.",
      emergency: "لە کاتی فریاگوزاریدا ڕاستەوخۆ سەردانی نزیکترین نەخۆشخانە بکە.",
    },
    contact: { title: "نامە بنێرە", lead: "پرسیارت هەیە دەربارەی نەشتەرگەری یان ئەنجامی تاقیگە؟", name: "ناو", contact: "ژمارە یان ئیمەیل", message: "نامە", send: "ناردنی نامە", sent: "نامەکەت نێردرا. سوپاس!" },
    footer: { rights: "هەموو مافەکان پارێزراون.", disclaimer: "ئەم ماڵپەڕە تەنها بۆ زانیارییە و جێگرەوەی پشکنینی پزیشکی نییە." },
  },
  ar: {
    nav: { about: "عن الطبيب", qualifications: "المؤهلات", services: "الخدمات", hours: "الأوقات", book: "حجز", contact: "اتصل" },
    hero: {
      badge: "اخصائي الجراحة العامة والتنظيرية — أربيل",
      title: "عيادة د. هەرمان صابر نانەکەلی",
      subtitle:
        "اختصاصي الجراحة العامة والجراحة بالمنظار، الغدة الدرقية، الثدي، الفتوق وعلاج أمراض الشرج بالليزر في أربيل، إقليم كوردستان العراق.",
      cta: "احجز موعداً",
      call: "اتصل بالعيادة",
      stat1: "+١٥",
      stat1label: "سنة من الممارسة الجراحية",
      stat2: "١٠",
      stat2label: "خدمات جراحية أساسية",
      stat3: "٥",
      stat3label: "أيام عمل أسبوعياً",
    },
    about: {
      title: "عن الطبيب",
      lead: "د. هەرمان صابر نانەکەلی — أخصائي أقدم في الجراحة العامة والتنظيرية",
      body:
        "أخصائي أقدم في الجراحة العامة والتنظيرية في أربيل بخبرة تزيد عن ١٥ عاماً في العمل السريري والجراحي والتدريب الأكاديمي في القطاعين الحكومي والأهلي. يدير عيادته الخاصة في مستشفى CMC الأهلي حيث شغل سابقاً منصب رئيس الأقسام الجراحية. حصل على بكالوريوس الطب والجراحة من جامعة هولير الطبية (2007) وأكمل البورد العراقي في الجراحة العامة (FICMS-GS، 2016)، ثم نال زمالات ودبلوماً من مستشفى وورلد لاباروسكوبي في الهند (FMAS وDMAS وFLBS وFGIE عام 2023)، وزمالة الكلية الدولية للجراحين (FICS)، وهو حالياً زميل في زراعة الأعضاء الصلبة داخل البطن لدى المجلس الكردستاني الأعلى للاختصاصات الطبية (2025 – حتى الآن)، إلى جانب تدريب متقدم في علاج أمراض الشرج بالليزر في مصر.",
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
      publication: "منشور علمي مختار",
      present: "حتى الآن",
      inProgress: "قيد الإنجاز",
      orcidSource: "وفقاً لسجل ORCID العلني",
      readArticle: "قراءة البحث (DOI)",
      viewAll: "عرض جميع المؤهلات والزمالات",
    },
    services: { title: "الخدمات الجراحية", lead: "تشخيص واستشارة وعمليات في الجراحة العامة والتنظيرية.", items: services.ar },
    hours: {
      title: "أوقات الدوام والموقع",
      lead: "المراجعة المباشرة متاحة، لكن الحجز المسبق يقلل الانتظار.",
      daysSummary: "مفتوح السبت–الأربعاء، 16:00–19:30 · مغلق الخميس والجمعة",
      closed: "مغلق",
      address: "العنوان",
      addressValue: "أربيل، شارع كويه — داخل مستشفى CMC الأهلي",
      directions: "افتح في خرائط جوجل",
    },
    book: {
      title: "طلب موعد",
      lead: "املأ النموذج وسيتم الاتصال بك لتأكيد الموعد.",
      name: "الاسم الكامل",
      phone: "رقم الهاتف",
      city: "المدينة",
      service: "الخدمة المطلوبة",
      date: "التاريخ المفضل",
      time: "الوقت المفضل",
      notes: "صف حالتك (اختياري)",
      submit: "إرسال الطلب",
      sending: "جاري الإرسال…",
      success: "شكراً لك. تم استلام طلبك وسنتصل بك للتأكيد.",
      error: "حدث خطأ. يرجى الاتصال بالعيادة.",
      required: "يرجى إدخال الاسم والهاتف والخدمة.",
      closedDay: "العيادة مغلقة يومي الخميس والجمعة. يرجى اختيار تاريخ من السبت إلى الأربعاء.",
      emergency: "في الحالات الطارئة توجه إلى أقرب مستشفى.",
    },
    contact: { title: "أرسل رسالة", lead: "لديك سؤال عن عملية أو تقرير أو متابعة؟", name: "الاسم", contact: "هاتف أو بريد", message: "الرسالة", send: "إرسال", sent: "تم إرسال الرسالة. شكراً!" },
    footer: { rights: "جميع الحقوق محفوظة.", disclaimer: "هذا الموقع للمعلومات فقط ولا يغني عن الاستشارة الطبية." },
  },
};

export const dayNames: Record<Lang, Record<string, string>> = {
  en: { Saturday: "Saturday", Sunday: "Sunday", Monday: "Monday", Tuesday: "Tuesday", Wednesday: "Wednesday", Thursday: "Thursday", Friday: "Friday" },
  ku: { Saturday: "شەممە", Sunday: "یەکشەممە", Monday: "دووشەممە", Tuesday: "سێشەممە", Wednesday: "چوارشەممە", Thursday: "پێنجشەممە", Friday: "هەینی" },
  ar: { Saturday: "السبت", Sunday: "الأحد", Monday: "الاثنين", Tuesday: "الثلاثاء", Wednesday: "الأربعاء", Thursday: "الخميس", Friday: "الجمعة" },
};
