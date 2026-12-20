import type { Lang } from "./i18n";

/**
 * Public ORCID record: https://orcid.org/0009-0005-2460-2297
 * All degrees, fellowships, memberships, appointments and the publications below
 * mirror the entries and dates listed on the doctor's public ORCID profile.
 */

type Localized = Record<Lang, string>;

/** World Laparoscopy Hospital public album pages (verified 2026-12-20). */
export const WLH_ALBUM_ENDOSCOPY = "https://www.laparoscopyhospital.com/endoscopy.php";
export const WLH_ALBUM_BATCH_23MAR = "https://www.laparoscopyhospital.com/23mar.php";

export type CredentialItem = {
  abbr: string;
  title: Localized;
  org: Localized;
  location: Localized;
  start: string;
  end: string | "present";
  inProgress?: boolean;
  note?: Localized;
  /** Public verification links (e.g. WLH batch/album pages) rendered as visible chips. */
  verifyUrls?: { label: "endo" | "batch"; url: string }[];
};

export type MembershipItem = {
  org: Localized;
  role: Localized;
  location: Localized;
  start: string;
  end: string | "present";
};

export type AppointmentItem = {
  role: Localized;
  org: Localized;
  location: Localized;
  start: string;
  end: string | "present";
};

export const POST_NOMINALS = ["MBChB", "FICMS-GS", "FICS", "FMAS", "DMAS", "FGIE", "FLBS"] as const;

const WLH_ORG: Localized = {
  en: "World Laparoscopy Hospital",
  ku: "نەخۆشخانەی جیهانی نەشتەرگەری بە نازوور",
  ar: "مستشفى وورلد لاباروسكوبي",
};

const WLH_LOCATION: Localized = {
  en: "Gurugram, India",
  ku: "گورگرام، هیندستان",
  ar: "غورغرام، الهند",
};

export const DEGREES: CredentialItem[] = [
  {
    abbr: "FICMS-GS",
    title: {
      en: "Board Certification in General Surgery (FICMS-GS / FIBMS)",
      ku: "بۆردی عێراقی (دکتۆرا) لە نەشتەرگەری گشتی",
      ar: "البورد العراقي (دكتوراه) في الجراحة العامة",
    },
    org: {
      en: "Iraqi Board for Medical Specializations · Scientific Council of General Surgery",
      ku: "بۆردی عێراقی بۆ پسپۆرییە پزیشکییەکان · ئەنجوومەنی زانستی نەشتەرگەری گشتی",
      ar: "المجلس العراقي للاختصاصات الطبية · المجلس العلمي للجراحة العامة",
    },
    location: {
      en: "Baghdad, Iraq",
      ku: "بەغداد، عێراق",
      ar: "بغداد، العراق",
    },
    start: "2011",
    end: "2016",
    note: {
      en: "Fellow of the Iraqi Council for Medical Specializations — PhD equivalent",
      ku: "هاوەڵی ئەنجوومەنی عێراقی بۆ پسپۆرییە پزیشکییەکان — بریتییە لە دکتۆرا",
      ar: "زميل المجلس العراقي للاختصاصات الطبية — يعادل درجة الدكتوراه",
    },
  },
  {
    abbr: "MBChB",
    title: {
      en: "Bachelor of Medicine & Bachelor of Surgery (MBChB)",
      ku: "بەکالۆریۆس لە پزیشکی و نەشتەرگەری گشتی",
      ar: "بكالوريوس الطب والجراحة العامة",
    },
    org: {
      en: "College of Medicine, Hawler Medical University",
      ku: "کۆلێژی پزیشکی، زانکۆی هەولێری پزیشکی",
      ar: "كلية الطب، جامعة هولير الطبية",
    },
    location: {
      en: "Erbil, Iraq",
      ku: "هەولێر، عێراق",
      ar: "أربيل، العراق",
    },
    start: "2001",
    end: "2007",
  },
];

export const FELLOWSHIPS: CredentialItem[] = [
  {
    abbr: "Transplant",
    title: {
      en: "Fellowship in Intra-Abdominal Solid Organ Transplant",
      ku: "هاوەل - چاندنی ئەندامە پتەوەکانی ناو سک",
      ar: "زمالة زراعة الأعضاء الصلبة داخل البطن",
    },
    org: {
      en: "Kurdistan Higher Council of Medical Specialties · Surgical Council",
      ku: "ئەنجوومەنی باڵای پسپۆرییە پزیشکییەکانی کوردستان · ئەنجوومەنی نەشتەرگەری",
      ar: "المجلس الكردستاني الأعلى للاختصاصات الطبية · المجلس الجراحي",
    },
    location: {
      en: "Erbil, Iraq",
      ku: "هەولێر، عێراق",
      ar: "أربيل، العراق",
    },
    start: "2025",
    end: "present",
    inProgress: true,
  },
  {
    abbr: "FICS",
    title: {
      en: "Fellow of the International College of Surgeons (FICS)",
      ku: "هاوەڵی کۆلێژی نێودەوڵەتی نەشتەرگەران",
      ar: "زميل الكلية الدولية للجراحين",
    },
    org: {
      en: "International College of Surgeons · General Surgery",
      ku: "کۆلێژی نێودەوڵەتی نەشتەرگەران · نەشتەرگەری گشتی",
      ar: "الكلية الدولية للجراحين · الجراحة العامة",
    },
    location: {
      en: "Chicago, USA",
      ku: "شیکاگۆ، ئەمریکا",
      ar: "شيكاغو، الولايات المتحدة",
    },
    start: "2021",
    end: "2021",
    note: {
      en: "Fellow member since November 2020; FICS distinction awarded November 2021",
      ku: "ئەندامی هاوەڵ لە تشرینی دووەمی 2020ـەوە؛ نازناوی FICS لە تشرینی دووەمی 2021",
      ar: "عضو زميل منذ تشرين الثاني 2020؛ مُنح لقب FICS في تشرين الثاني 2021",
    },
  },
  {
    abbr: "FMAS",
    title: {
      en: "Fellowship in Minimal Access Surgery (FMAS)",
      ku: "هاوبەشی نەشتەرگەری بە نازوور (کەم ئازار)",
      ar: "زمالة الجراحة بالمنظار ذات التدخل الأدنى",
    },
    org: WLH_ORG,
    location: WLH_LOCATION,
    verifyUrls: [{ label: "batch", url: WLH_ALBUM_BATCH_23MAR }],
    start: "2023",
    end: "2023",
  },
  {
    abbr: "DMAS",
    title: {
      en: "Diploma in Minimal Access Surgery (DMAS)",
      ku: "دیپلۆمی نەشتەرگەری بە نازوور (کەم ئازار)",
      ar: "دبلوم الجراحة بالمنظار ذات التدخل الأدنى",
    },
    org: WLH_ORG,
    location: WLH_LOCATION,
    start: "2023",
    end: "2023",
  },
  {
    abbr: "FLBS",
    title: {
      en: "Fellowship in Laparoscopic Bariatric Surgery (FLBS)",
      ku: "هاوبەشی نەشتەرگەری قەڵەوی بە نازوور",
      ar: "زمالة جراحة السمنة بالمنظار",
    },
    org: WLH_ORG,
    location: WLH_LOCATION,
    start: "2023",
    end: "2023",
  },
  {
    abbr: "FGIE",
    title: {
      en: "Fellowship in Upper & Lower GI Endoscopy (FGIE)",
      ku: "هاوبەشی پێبینی گەدە و قۆلۆن (سەروو و خواروو)",
      ar: "زمالة تنظير الجهاز الهضمي العلوي والسفلي",
    },
    org: WLH_ORG,
    location: WLH_LOCATION,
    verifyUrls: [
      { label: "endo", url: WLH_ALBUM_ENDOSCOPY },
      { label: "batch", url: WLH_ALBUM_BATCH_23MAR },
    ],
    start: "2023",
    end: "2023",
  },
];

export const MEMBERSHIPS: MembershipItem[] = [
  {
    org: {
      en: "International College of Surgeons",
      ku: "کۆلێژی نێودەوڵەتی نەشتەرگەران",
      ar: "الكلية الدولية للجراحين",
    },
    role: {
      en: "Fellow",
      ku: "هاوەڵ",
      ar: "زميل",
    },
    location: {
      en: "Chicago, USA",
      ku: "شیکاگۆ، ئەمریکا",
      ar: "شيكاغو، الولايات المتحدة",
    },
    start: "2020",
    end: "present",
  },
  {
    org: {
      en: "Asia Pacific Society of Thyroid Surgery",
      ku: "کۆمەڵەی ئاسیا و زەریای هێمن بۆ نەشتەرگەری رژێنی دەرەقی",
      ar: "جمعية آسيا والمحيط الهادئ لجراحة الغدة الدرقية",
    },
    role: {
      en: "Active Member",
      ku: "ئەندامی چالاک",
      ar: "عضو فعال",
    },
    location: {
      en: "Seoul, South Korea",
      ku: "سیئۆڵ، کۆریای باشوور",
      ar: "سيول، كوريا الجنوبية",
    },
    start: "2019",
    end: "present",
  },
  {
    org: {
      en: "Kurdistan Association of Surgeons",
      ku: "کۆمەڵەی نەشتەرگەرانی کوردستان",
      ar: "جمعية جراحي كردستان",
    },
    role: {
      en: "Active Member",
      ku: "ئەندامی چالاک",
      ar: "عضو فعال",
    },
    location: {
      en: "Erbil, Iraq",
      ku: "هەولێر، عێراق",
      ar: "أربيل، العراق",
    },
    start: "2017",
    end: "present",
  },
  {
    org: {
      en: "Society of Iraqi Surgeons",
      ku: "کۆمەڵەی نەشتەرگەرانی عێراق",
      ar: "جمعية الجراحين العراقيين",
    },
    role: {
      en: "Active Member",
      ku: "ئەندامی چالاک",
      ar: "عضو فعال",
    },
    location: {
      en: "Baghdad, Iraq",
      ku: "بەغداد، عێراق",
      ar: "بغداد، العراق",
    },
    start: "2026",
    end: "present",
  },
  {
    org: {
      en: "Kurdistan Doctors Syndicate",
      ku: "سەندیکای پزیشکانی کوردستان",
      ar: "نقابة أطباء كردستان",
    },
    role: {
      en: "Active Member",
      ku: "ئەندامی چالاک",
      ar: "عضو فعال",
    },
    location: {
      en: "Erbil, Iraq",
      ku: "هەولێر، عێراق",
      ar: "أربيل، العراق",
    },
    start: "2007",
    end: "present",
  },
];

export const APPOINTMENTS: AppointmentItem[] = [
  {
    role: {
      en: "Senior Specialist in General & Laparoscopic Surgery",
      ku: "پسپۆری باڵا لە نەشتەرگەری گشتی و نازووری",
      ar: "أخصائي أقدم في الجراحة العامة والتنظيرية",
    },
    org: {
      en: "CMC Private Hospital",
      ku: "نەخۆشخانەی تایبەتی CMC",
      ar: "مستشفى CMC الأهلي",
    },
    location: {
      en: "Erbil, Iraq",
      ku: "هەولێر، عێراق",
      ar: "أربيل، العراق",
    },
    start: "2017",
    end: "present",
  },
  {
    role: {
      en: "Fellow · Intra-Abdominal Solid Organ Transplant",
      ku: "هاوەل - چاندنی ئەندامە پتەوەکانی ناو سک",
      ar: "زميل · زراعة الأعضاء الصلبة داخل البطن",
    },
    org: {
      en: "Kurdistan Higher Council of Medical Specialties",
      ku: "ئەنجوومەنی باڵای پسپۆرییە پزیشکییەکانی کوردستان",
      ar: "المجلس الكردستاني الأعلى للاختصاصات الطبية",
    },
    location: {
      en: "Erbil, Iraq",
      ku: "هەولێر، عێراق",
      ar: "أربيل، العراق",
    },
    start: "2025",
    end: "present",
  },
  {
    role: {
      en: "Specialist in General & Laparoscopic Surgery",
      ku: "پسپۆری نەشتەرگەری گشتی و نازووری",
      ar: "أخصائي الجراحة العامة والتنظيرية",
    },
    org: {
      en: "Erbil Directorate of Health · Department of General Surgery",
      ku: "بەڕێوەبەرایەتی تەندروستی هەولێر · بەشی نەشتەرگەری گشتی",
      ar: "مديرية صحة أربيل · دائرة الجراحة العامة",
    },
    location: {
      en: "Erbil, Iraq",
      ku: "هەولێر، عێراق",
      ar: "أربيل، العراق",
    },
    start: "2017",
    end: "2024",
  },
  {
    role: {
      en: "Head of Surgical Departments",
      ku: "سەرۆکی بەشە نەشتەرگەرییەکان",
      ar: "رئيس الأقسام الجراحية",
    },
    org: {
      en: "CMC Private Hospital · Surgical Departments & Operating Theater",
      ku: "نەخۆشخانەی تایبەتی CMC · بەشە نەشتەرگەرییەکان و هۆڵی نەشتەرگەری",
      ar: "مستشفى CMC الأهلي · الأقسام الجراحية وصالة العمليات",
    },
    location: {
      en: "Erbil, Iraq",
      ku: "هەولێر، عێراق",
      ar: "أربيل، العراق",
    },
    start: "2017",
    end: "2018",
  },
];

/** All peer-reviewed publications (ORCID Works = 2), newest first. */
export const PUBLICATIONS = [
  {
    title: "Incidence of Post-operative Hypocalcemia following Total Thyroidectomy",
    authors: "Harman Saber Maaroof, Ali Abdulrazaq Al-Dabbagh",
    journal: "Adolescência e Saúde",
    year: "2026",
    doi: "10.67440/ahj.vi.3786",
    url: "https://doi.org/10.67440/ahj.vi.3786",
  },
  {
    title:
      "Donor Anatomical Variations and Surgical Complexity in Living-Donor Renal Transplantation: A Multi-Center Experience in The Iraqi Kurdistan Region",
    authors: "Harman Saber Maaroof, Abdullah Saeed Abdullah, Shakir Saleem Jabali",
    journal: "Adolescência e Saúde",
    year: "2026",
    doi: "10.67440/ahj.vi.2664",
    url: "https://doi.org/10.67440/ahj.vi.2664",
  },
] as const;
