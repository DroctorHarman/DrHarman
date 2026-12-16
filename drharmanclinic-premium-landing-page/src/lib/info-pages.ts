import type { Lang } from "./i18n";

/**
 * Static info pages: publications, privacy, consent.
 *
 * MEDICAL/COPY REVIEW STATUS: Drafted for Dr. Harman Saber Nanekeli's sign-off.
 * Degrees follow the ORCID-verified authority list only
 * (MBChB · FICMS-GS · FICS · FMAS · DMAS · FGIE · FLBS + transplant Fellow framing).
 * AR/CKB ship flagged "MT + human review pending".
 */

export type InfoPageKey = "publications" | "privacy" | "consent";
export type InfoPageSection = { title: string; body: string[] };
export type InfoPage = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  sections: InfoPageSection[];
};

export const PAPER = {
  title:
    "Donor Anatomical Variations and Surgical Complexity in Living-Donor Renal Transplantation: A Multi-Center Experience in The Iraqi Kurdistan Region",
  journal: "Adolescência e Saúde",
  dateIso: "2026-10-04",
  doi: "10.67440/ahj.vi.2664",
  doiUrl: "https://doi.org/10.67440/ahj.vi.2664",
  issn: ["2177-5281", "1679-9941"],
  authors: ["Harman Saber Maaroof", "Abdullah Saeed Abdullah", "Shakir Saleem Jabali"],
} as const;

/** Second peer-reviewed publication (ORCID Works + DOI 10.67440/ahj.vi.3786, verified 2026-12-13). */
export const PAPER2 = {
  title: "Incidence of Post-operative Hypocalcemia following Total Thyroidectomy",
  journal: "Adolescência e Saúde",
  dateIso: "2026-11-23",
  doi: "10.67440/ahj.vi.3786",
  doiUrl: "https://doi.org/10.67440/ahj.vi.3786",
  issn: ["2177-5281", "1679-9941"],
  authors: ["Harman Saber Maaroof", "Ali Abdulrazaq Al-Dabbagh"],
} as const;

export const ORCID_ID = "0009-0005-2460-2297";
export const ORCID_URL = "https://orcid.org/0009-0005-2460-2297";

export const INFO_PAGES: Record<InfoPageKey, Record<Lang, InfoPage>> = {
  publications: {
    en: {
      metaTitle: "Research & Publications | Dr. Harman Saber Nanekeli",
      metaDescription:
        "Peer-reviewed research, ORCID academic record and professional memberships of Dr. Harman Saber Nanekeli — Senior Specialist in General & Laparoscopic Surgery, Erbil.",
      eyebrow: "Research & Publications",
      h1: "Research, Publications & Academic Background",
      lead:
        "Surgical care is built on training and evidence — and on research that asks real questions. This page lists Dr. Harman's peer-reviewed publications, his ORCID academic record, and his verified qualifications and memberships.",
      sections: [
        {
          title: "Peer-reviewed publications",
          body: [
            PAPER2.title,
            `${PAPER2.journal} · Journal article · 23 November 2026`,
            `Authors: ${PAPER2.authors[0]} (Dr. Harman Saber Nanekeli); ${PAPER2.authors.slice(1).join("; ")}`,
            `DOI: ${PAPER2.doi} (ISSN ${PAPER2.issn.join(" / ")})`,
            "A prospective study of how often blood calcium drops after total thyroidectomy, and how 24-hour postoperative calcium measurement detects it early.",
            PAPER.title,
            `${PAPER.journal} · Journal article · 4 October 2026`,
            `Authors: ${PAPER.authors[0]} (Dr. Harman Saber Nanekeli); ${PAPER.authors.slice(1).join("; ")}`,
            `DOI: ${PAPER.doi} (ISSN ${PAPER.issn.join(" / ")})`,
            "A multi-center study of donor anatomical variations and how they affect surgical complexity in living-donor kidney transplantation across the Iraqi Kurdistan Region.",
          ],
        },
        {
          title: "ORCID academic record",
          body: [
            `ORCID iD: ${ORCID_ID}`,
            "ORCID is the authoritative record of Dr. Harman's education, qualifications, employment and research — kept current and open for verification.",
            "Degrees verified there: MBChB · FICMS-GS · FICS · FMAS · DMAS · FGIE · FLBS — the complete list, with nothing added or inflated.",
            "Name forms: Dr. Harman Saber Nanekeli and Harman Saber Maaroof (the ORCID record name) — both refer to the same surgeon.",
          ],
        },
        {
          title: "Academic & professional background",
          body: [
            "MBChB — College of Medicine, Hawler Medical University (2001–2007).",
            "Iraqi Board in General Surgery (FICMS-GS) — Iraqi Board for Medical Specializations, Baghdad (2011–2016).",
            "FMAS & DMAS (Minimal Access Surgery) and FLBS (Laparoscopic Bariatric Surgery) — World Laparoscopy Hospital, Gurugram, India (2023).",
            "FGIE — Fellowship in Upper & Lower GI Endoscopy (2023).",
            "FICS — Fellow of the International College of Surgeons (awarded 2021; Fellow member since 2020).",
            "Fellow in Intra-Abdominal Solid Organ Transplant — Kurdistan Higher Council of Medical Specialties (2025–present).",
            "Senior Specialist in General & Laparoscopic Surgery — CMC Private Hospital, Erbil (2017–present; former Head of Surgical Departments, 2017–2018).",
            "Specialist in General & Laparoscopic Surgery — Erbil Directorate of Health (2017–2024).",
          ],
        },
        {
          title: "Professional memberships",
          body: [
            "Society of Iraqi Surgeons — Active Member.",
            "International College of Surgeons — Fellow.",
            "Asia Pacific Society of Thyroid Surgery — Active Member.",
            "Kurdistan Association of Surgeons — Active Member.",
            "Kurdistan Doctors Syndicate — Active Member (since 2007).",
          ],
        },
      ],
    },
    ku: {
      metaTitle: "توێژینەوە و بڵاوکردنەوەکان | د. هەرمان صابر نانەکەلی",
      metaDescription:
        "توێژینەوەی هاوکاری پێداچوونکراو، تۆماری ئەکادیمی ORCID و ئەندامییە پشتڕاستکراوەکانی د. هەرمان صابر نانەکەلی — پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور، هەولێر.",
      eyebrow: "توێژینەوە و بڵاوکردنەوەکان",
      h1: "توێژینەوە، بڵاوکردنەوەکان و پاشینەوەی ئەکادیمی",
      lead:
        "چاودێری نەشتەرگەری لەسەر خوێندن و بەڵگەنامە دادەنرێت — و لەسەر توێژینەوەیەک کە پرسیاری راستەقینە دەکات. ئەم پەڕەیە بڵاوکردنەوەکانی هاوکاری پێداچوونکراوی د. هەرمان، تۆماری ئەکادیمی ORCID، و بڕوانامە و ئەندامییە پشتڕاستکراوەکانی دەنووسێتەوە.",
      sections: [
        {
          title: "بڵاوکردنەوەکانی هاوکاری پێداچوونکراو",
          body: [
            PAPER2.title,
            `${PAPER2.journal} · بڵاوکردنەوەی گۆڤار · ٢٣ی تشرینی یەکەمی ٢٠٢٦`,
            `نووسەران: ${PAPER2.authors[0]} (د. هەرمان صابر نانەکەلی)؛ ${PAPER2.authors.slice(1).join("؛ ")}`,
            `DOI: ${PAPER2.doi} (ISSN ${PAPER2.issn.join(" / ")})`,
            "توێژینەوەیەکی رەوادار دەربارەی ئەوەی چەند جار کەمبوونەوەی کالسیۆمی خوێن لە دوای لابردنی تەواوی رژێنی دەرەقی روودەدات، و چۆن پێوانەی کالسیۆمی ٢٤ کاتژمێری دوای نەشتەرگەری زوو دەیگرێتەوە.",
            PAPER.title,
            `${PAPER.journal} · بڵاوکردنەوەی گۆڤار · ٤ی تشرینی دووەمی ٢٠٢٦`,
            `نووسەران: ${PAPER.authors[0]} (د. هەرمان صابر نانەکەلی)؛ ${PAPER.authors.slice(1).join("؛ ")}`,
            `DOI: ${PAPER.doi} (ISSN ${PAPER.issn.join(" / ")})`,
            "توێژینەوەیەکی فراوانی ناوەندەکان دەربارەی جۆرە جیاوازەکانی ئەندامی داهێنەر و چۆن کاریگەریان لەسەر ئاڵۆزی نەشتەرگەری دەکەن لە چاندنی گردووی پێ لە هەرێمی کوردستان.",
          ],
        },
        {
          title: "تۆماری ئەکادیمی ORCID",
          body: [
            `ناسنامەی ORCID: ${ORCID_ID}`,
            "ORCID ئەو تۆمارە راستەقینەیەی خوێندن، بڕوانامە، کار و توێژینەوەکانی د. هەرمان — بەردەوام نوێ دەکرێتەوە و کراوەیە بۆ پشتڕاستکردنەوە.",
            "بڕوانامەی پشتڕاستکراو لەوێ: MBChB · FICMS-GS · FICS · FMAS · DMAS · FGIE · FLBS — لیستی تەواو، بەبێ هیچ زیادکراوێک یان گەورەکراوێک.",
            "ناوەکان: د. هەرمان صابر نانەکەلی و Harman Saber Maaroof (ناوی تۆماری ORCID) — هەردوو ناوەکە بۆ یەک نەشتەرگەری یەکسانن.",
          ],
        },
        {
          title: "پاشینەوەی ئەکادیمی و پەیشەسازی",
          body: [
            "MBChB — پزیشکخانەی پزیشکی، زانکۆی پزیشکی هەولێر (٢٠٠١–٢٠٠٧).",
            "بۆردی عێراقی لە نەشتەرگەری گشتی (FICMS-GS) — بۆردی عێراقی بۆ تایبەتمەندی پزیشکی، بەغدا (٢٠١١–٢٠١٦).",
            "FMAS و DMAS (نەشتەرگەری کەم ئازار) و FLBS (نەشتەرگەری قەڵەوی بە نازوور) — World Laparoscopy Hospital، گورووگرام، ھیندستان (٢٠٢٣).",
            "FGIE — هاوبەشی ئەندۆسکۆپی سەرەوە و خوارەوەی گەدە و ریخۆڵە (٢٠٢٣).",
            "FICS — هاوەڵی کۆلێژی نێودەوڵەتی نەشتەرگەران (٢٠٢١؛ ئەندامی هاوەڵی لە ٢٠٢٠).",
            "هاوەڵی چاندنی ئەندامە پتەوەکانی ناو سک (Intra-Abdominal Solid Organ Transplant) — کۆبەری بەرزی تایبەتمەندی پزیشکی کوردستان (٢٠٢٥–ئێستا).",
            "پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور — نەخۆشخانەی تایبەتی CMC، هەولێر (٢٠١٧–ئێستا؛ پێشتر سەرپەرشتیاری بەشەکانی نەشتەرگەری، ٢٠١٧–٢٠١٨).",
            "تایبەتمەندی نەشتەرگەری گشتی و بە نازوور — بەرێوەبەرایەتی پزیشکی هەولێر (٢٠١٧–٢٠٢٤).",
          ],
        },
        {
          title: "ئەندامییە پەیشەسازییەکان",
          body: [
            "کۆمەڵەی نەشتەرگەرانی عێراق — ئەندامی چالاک.",
            "کۆلێژی نێودەوڵەتی نەشتەرگەران — هاوەڵ.",
            "کۆمەڵەی ئاسیایی نەشتەرگەری رژێنی دەرەقی — ئەندامی چالاک.",
            "کۆمەڵەی نەشتەرگەرانی کوردستان — ئەندامی چالاک.",
            "یەکێتی پزیشکانی کوردستان — ئەندامی چالاک (لە ٢٠٠٧).",
          ],
        },
      ],
    },
    ar: {
      metaTitle: "الأبحاث والمنشورات | د. هرمان صابر نانەکەلی",
      metaDescription:
        "الأبحاث المحكّمة وسجل ORCID الأكاديمي والعضويات المهنية الموثّقة للدكتور هرمان صابر نانەکەلی — أخصائي أول في الجراحة العامة والجراحة بالمنظار، أربيل.",
      eyebrow: "الأبحاث والمنشورات",
      h1: "الأبحاث والمنشورات والخلفية الأكاديمية",
      lead:
        "الرعاية الجراحية تُبنى على التدريب والأدلة — وعلى أبحاث تسأل أسئلة حقيقية. تعرض هذه الصفحة منشورات الدكتور هرمان المحكّمة، وسجله الأكاديمي على ORCID، ومؤهلاته وعضوياته الموثقة.",
      sections: [
        {
          title: "منشورات محكّمة",
          body: [
            PAPER2.title,
            `${PAPER2.journal} · مقالة مجلة · 23 تشرين الثاني 2026`,
            `المؤلفون: ${PAPER2.authors[0]} (د. هرمان صابر نانەکەلی)؛ ${PAPER2.authors.slice(1).join("؛ ")}`,
            `DOI: ${PAPER2.doi} (ISSN ${PAPER2.issn.join(" / ")})`,
            "دراسة استباقية عن مدى شيوع انخفاض كالسيوم الدم بعد استئصال الغدة الدرقية الكلي، وكيف يكشف قياس الكالسيوم بعد 24 ساعة الأمر مبكراً.",
            PAPER.title,
            `${PAPER.journal} · مقالة مجلة · 4 أكتوبر 2026`,
            `المؤلفون: ${PAPER.authors[0]} (د. هرمان صابر نانەکەلی)؛ ${PAPER.authors.slice(1).join("؛ ")}`,
            `DOI: ${PAPER.doi} (ISSN ${PAPER.issn.join(" / ")})`,
            "دراسة متعددة المراكز عن التغيرات التشريحية للمتبرع وكيف تؤثر في التعقيد الجراحي في زراعة الكلية من المتبرع الحي في إقليم كوردستان العراق.",
          ],
        },
        {
          title: "السجل الأكاديمي ORCID",
          body: [
            `معرّف ORCID: ${ORCID_ID}`,
            "ORCID هو السجل الموثق لتعليم الدكتور هرمان ومؤهلاته وتوظيفه وأبحاثه — يُحدَّث باستمرار ومفتوح للتحقق.",
            "الدرجات الموثقة هناك: MBChB · FICMS-GS · FICS · FMAS · DMAS · FGIE · FLBS — القائمة الكاملة، دون إضافة أو مبالغة.",
            "الأسماء: د. هرمان صابر نانەکەلی و Harman Saber Maaroof (اسم سجل ORCID) — الاسمان يشيران إلى الجرّاح نفسه.",
          ],
        },
        {
          title: "الخلفية الأكاديمية والمهنية",
          body: [
            "بكالوريوس الطب والجراحة (MBChB) — كلية الطب، جامعة هولير الطبية (2001–2007).",
            "البورد العراقي في الجراحة العامة (FICMS-GS) — البورد العراقي للتخصصات الطبية، بغداد (2011–2016).",
            "FMAS و DMAS (الجراحة قليلة التدخل) و FLBS (جراحة السمنة بالمنظار) — World Laparoscopy Hospital، جوروجرام، الهند (2023).",
            "FGIE — زمالة التنظير العلوي والسفلي للجهاز الهضمي (2023).",
            "FICS — زميل الكلية الدولية للجراحين (2021؛ عضو زميل منذ 2020).",
            "زميل زراعة الأعضاء الصلبة داخل البطن — المجلس الأعلى للتخصصات الطبية في كوردستان (2025–حتى الآن).",
            "أخصائي أول في الجراحة العامة والجراحة بالمنظار — مستشفى CMC الأهلي، أربيل (2017–حتى الآن؛ رئيس الأقسام الجراحية سابقاً، 2017–2018).",
            "أخصائي في الجراحة العامة والجراحة بالمنظار — مديرية صحة أربيل (2017–2024).",
          ],
        },
        {
          title: "العضويات المهنية",
          body: [
            "جمعية الجراحين العراقيين — عضو نشط.",
            "الكلية الدولية للجراحين — زميل.",
            "جمعية جراحة الغدة الدرقية لمنطقة آسيا والمحيط الهادئ — عضو نشط.",
            "جمعية جراحي كوردستان — عضو نشط.",
            "نقابة أطباء كوردستان — عضو نشط (منذ 2007).",
          ],
        },
      ],
    },
  },
  privacy: {
    en: {
      metaTitle: "Privacy Policy | Dr. Harman Saber Nanekeli",
      metaDescription:
        "How the clinic website handles your data: what is collected when you request an appointment, how it is used, and your rights — written in plain language.",
      eyebrow: "Privacy",
      h1: "Privacy Policy",
      lead:
        "Your trust matters. This page explains — in plain language — what this website collects when you request an appointment, how it is used, and what we never do with it.",
      sections: [
        {
          title: "What we collect",
          body: [
            "When you request an appointment we collect only what is needed to manage it: your name, phone number, the service you need, and your preferred date and time.",
            "Please do not include detailed medical history in the booking form. Urgent clinical questions are not handled through the web form — use the phone or come to the clinic.",
          ],
        },
        {
          title: "How it is used",
          body: [
            "Your booking details are used only to confirm and manage your appointment, and to contact you about it.",
            "Appointment requests are delivered as internal alerts to the clinic's staff channels. Those alerts carry logistics only — never your medical details.",
          ],
        },
        {
          title: "What we never do",
          body: [
            "We never sell your data, and never share it with advertisers or ad platforms.",
            "We never put health information into messaging-app alerts.",
            "We never use your data for anything beyond your care and your appointment.",
          ],
        },
        {
          title: "Cookies & analytics",
          body: [
            "The website uses privacy-friendly usage analytics to understand which pages help patients. There are no advertising trackers.",
          ],
        },
        {
          title: "Your rights",
          body: [
            "You can ask at any time to see, correct, or delete the data we hold about your appointment requests — just call or message the clinic.",
            "Photographs, testimonials and before-after images are handled only with separate written consent — see the Consent page.",
          ],
        },
      ],
    },
    ku: {
      metaTitle: "سیاسەتی تایبەتمەندی | د. هەرمان صابر نانەکەلی",
      metaDescription:
        "چۆن ماڵپەڕی کلینیک دەگەڵ زانیارییەکانت دەمێڵێت: چی کۆدەکرێتەوە کاتێک داواکاری نۆرە دەکەیت، چۆن بەکاردێت، و مافەکانت — بە زمانی روون.",
      eyebrow: "تایبەتمەندی",
      h1: "سیاسەتی تایبەتمەندی",
      lead:
        "متمانەکەت گرنگە. ئەم پەڕەیە بە زمانی روون دەیچێنێتەوە ئەم ماڵپەڕە چی کۆدەکاتەوە کاتێک داواکاری نۆرە دەکەیت، چۆن بەکار دێت، و ئەوەی هەرگیز ناکەین.",
      sections: [
        {
          title: "ئەوەی کۆدەکەینەوە",
          body: [
            "کاتێک داواکاری نۆرە دەکەیت، تەنها ئەوەی پێویستی پێیەت کۆدەکەینەوە: ناو، ژمارەی تەلەفۆن، ئەو خزمەتگوزارییەی پێویستت پێیەت، و رۆژ و کاتی دڵخواز.",
            "تکایە مێژووی وردی پزیشکی لە فۆرمی نۆرەدا مەنووسە. پرسیاری کلینیکی فریاکەوتنی بە فۆرمی ماڵپەڕ رێک نادرێن — تەلەفۆن بکە یان بۆ کلینیکەوە بچۆ.",
          ],
        },
        {
          title: "چۆن بەکار دێت",
          body: [
            "زانیارییەکانی نۆرەکەت تەنها بۆ پشتڕاستکردنەوە و بەڕێوەبردنی نۆرەکەت و پەیوەندیکردنت لەبارەی بەکار دێن.",
            "داواکاری نۆرەکان وەک ئاگاداری ناوەڕاستی بۆ کانالەکانی ستافی کلینیک نێردراون. ئەو ئاگاداریانە تەنها زانیاری رێکخستنە — هەرگیز وردەکاری پزیشکیت ناگونجێنێت.",
          ],
        },
        {
          title: "ئەوەی هەرگیز ناکەین",
          body: [
            "هەرگیز زانیارییەکانت نافرۆشین، و هەرگیز لەگەڵ ریکلامچی یان پلاتفۆرمی ریکلام ناهاودەکین.",
            "هەرگیز زانیاری تەندروستی دانانە ئاگادارییەکانی ئەپەکانی پەیام.",
            "هەرگیز زانیارییەکانت بۆ هیچ مەبەستێکی تر لەبەرچی چاودێریت و نۆرەکەت بەکار ناهێنین.",
          ],
        },
        {
          title: "کووکی و شیکاری بەکارهێنان",
          body: [
            "ماڵپەڕەکە شیکاری بەکارهێنانی پارێزراوی تایبەتمەندی بەکار دەهێنێت بۆ تێگەیشتن لەو پەڕانەی یارمەتیدەری نەخۆشن. هیچ شوێنکەوتووی ریکلام نییە.",
          ],
        },
        {
          title: "مافەکانت",
          body: [
            "دەتوانیت هەر کاتێک داوا بکەیت زانیارییەکانی داواکاری نۆرەکانت ببینیت، راست بکەیتەوە یان بسڕیتەوە — تەنها تەلەفۆن یان پەیام بۆ کلینیکەوە.",
            "وێنە، بەڵێنەکانی خەڵک و وێنەی پێش-دوای تەنها بە رێژەی نووسراوی جیاواز دەمێڵێن — پەڕەی رێژە ببینە.",
          ],
        },
      ],
    },
    ar: {
      metaTitle: "سياسة الخصوصية | د. هرمان صابر نانەکەلی",
      metaDescription:
        "كيف يتعامل موقع العيادة مع بياناتك: ما الذي يُجمع عند طلب موعد، وكيف يُستخدم، وحقوقك — بلغة واضحة.",
      eyebrow: "الخصوصية",
      h1: "سياسة الخصوصية",
      lead:
        "ثقتك مهمة. توضح هذه الصفحة — بلغة واضحة — ما يجمعه هذا الموقع عند طلب موعد، وكيف يُستخدم، وما لا نفعله به أبداً.",
      sections: [
        {
          title: "ما نجمعه",
          body: [
            "عند طلب موعد نجمع فقط ما يلزم لإدارته: الاسم، رقم الهاتف، الخدمة المطلوبة، والتاريخ والوقت المفضل.",
            "يرجى عدم كتابة التاريخ الطبي المفصّل في نموذج الحجز. الأسئلة السريرية العاجلة لا تُعالج عبر النموذج — اتصل بالهاتف أو أحضر إلى العيادة.",
          ],
        },
        {
          title: "كيف يُستخدم",
          body: [
            "تُستخدم بيانات حجزك فقط لتأكيد موعدك وإدارته والتواصل معك بشأنه.",
            "تُسلَّم طلبات المواعيد كتنبيهات داخلية إلى قنوات فريق العيادة. تلك التنبيهات لوجستية فقط — دون تفاصيلك الطبية أبداً.",
          ],
        },
        {
          title: "ما لا نفعله أبداً",
          body: [
            "لا نبيع بياناتك أبداً، ولا نشاركها مع المعلنين أو منصات الإعلانات.",
            "لا نضع معلومات صحية في تنبيهات تطبيقات المراسلة.",
            "لا نستخدم بياناتك لأي غرض خارج رعايتك وموعدك.",
          ],
        },
        {
          title: "ملفات الارتباط والتحليلات",
          body: [
            "يستخدم الموقع تحليلات استخدام تحترم الخصوصية لفهم الصفحات التي تساعد المرضى. لا توجد متتبعات إعلانية.",
          ],
        },
        {
          title: "حقوقك",
          body: [
            "يمكنك في أي وقت طلب الاطلاع على بيانات طلبات مواعيدك أو تصحيحها أو حذفها — اتصل بالعيادة أو راسلها.",
            "الصور والشهادات وصور ما قبل-بعد تُدار فقط بموافقة خطية منفصلة — انظر صفحة الموافقة.",
          ],
        },
      ],
    },
  },
  consent: {
    en: {
      metaTitle: "Consent & Communication | Dr. Harman Saber Nanekeli",
      metaDescription:
        "How consent works at the clinic: appointment communication, photography and testimonial consent, informed consent for procedures, and research use — in plain language.",
      eyebrow: "Consent",
      h1: "Consent & Communication",
      lead:
        "Nothing about your care happens without your agreement. This page explains how consent works here — for contact, for photographs, for procedures, and for research.",
      sections: [
        {
          title: "Contact consent",
          body: [
            "When you request an appointment, you agree that the clinic may contact you by phone or WhatsApp about that appointment.",
            "For your privacy, please keep WhatsApp to logistics — dates, times, documents. Detailed medical questions belong in the consultation room, not in messages.",
          ],
        },
        {
          title: "Photographs & testimonials",
          body: [
            "Before-and-after photographs, clinical images and patient testimonials are used only with separate written consent — never assumed, never automatic.",
            "Consent can be withdrawn at any time, and images already published will be removed.",
            "Personal health information is never shared with advertising platforms.",
          ],
        },
        {
          title: "Informed consent for procedures",
          body: [
            "Before any operation or procedure, the benefits, risks and alternatives are discussed with you in person and signed for at the clinic.",
            "This website is information — it cannot examine you and is not a substitute for the consent conversation with your surgeon.",
          ],
        },
        {
          title: "Research & publications",
          body: [
            "Published research uses de-identified, aggregate data — never identifiable patient information without explicit written consent.",
          ],
        },
      ],
    },
    ku: {
      metaTitle: "رێژە و پەیوەندی | د. هەرمان صابر نانەکەلی",
      metaDescription:
        "رێژە چۆن کاردەکات لە کلینیکدا: پەیوەندی نۆرە، رێژەی وێنە و بەڵێن، رێژەی زانیاری بۆ دەستکردەکان، و بەکارهێنانی توێژینەوە — بە زمانی روون.",
      eyebrow: "رێژە",
      h1: "رێژە و پەیوەندی",
      lead:
        "هیچ شتێک دەربارەی چاودێریت بەبێ رازیبوونت روو نادات. ئەم پەڕەیە دەیچێنێتەوە رێژە لێرەدا چۆن کاردەکات — بۆ پەیوەندی، وێنە، دەستکرد، و توێژینەوە.",
      sections: [
        {
          title: "رێژەی پەیوەندی",
          body: [
            "کاتێک داواکاری نۆرە دەکەیت، رازی دەبیت کە کلینیک لە رێگەی تەلەفۆن یان واتساپەوە لەبارەی ئەو نۆرەیەتت پەیوەندی بکات.",
            "بۆ تایبەتمەندیت، واتساپ بۆ رێکخستن هەڵبژێرە — رۆژ، کات، دۆکیومێنت. پرسیارە وردەکاری پزیشکی شایستەی ئۆتێی راوێژن، نەک پەیام.",
          ],
        },
        {
          title: "وێنە و بەڵێنەکان",
          body: [
            "وێنەی پێش-دوای، وێنەی کلینیکی و بەڵێنەکانی نەخۆش تەنها بە رێژەیەکی نووسراوی جیاواز بەکار دێن — هەرگیز بە بیرۆکە نا، هەرگیز بەکاری خۆکار نا.",
            "رێژە هەر کاتێک دەکرێتەوە و وێنەی بڵاوکراوە لادەبرێت.",
            "زانیاری تایبەتمەندی تەندروستی هەرگیز لەگەڵ پلاتفۆرمەکانی ریکلام ناهاودەکرێت.",
          ],
        },
        {
          title: "رێژەی زانیاری بۆ دەستکردەکان",
          body: [
            "پێش هەر ئۆپەراسیۆنێک یان دەستکردێک، سوود، مەترسی و هەڵبژاردنەکان لەگەڵت لە کلینیکدا دەکرێتەوە و واژۆ دەکرێت.",
            "ئەم ماڵپەڕە زانیارییە — ناتوانێت پشکنینت بکات و نایەڵێت جێگای قسەی رێژە لەگەڵ نەشتەرگەرەکەت.",
          ],
        },
        {
          title: "توێژینەوە و بڵاوکردنەوەکان",
          body: [
            "توێژینەوەی بڵاوکراو زانیاری کۆکراوەی نەناسراو بەکار دەهێنێت — هەرگیز زانیاری نەناسراوی نەخۆش بەبێ رێژەیەکی روونی نووسراو.",
          ],
        },
      ],
    },
    ar: {
      metaTitle: "الموافقة والتواصل | د. هرمان صابر نانەکەلی",
      metaDescription:
        "كيف تعمل الموافقة في العيادة: التواصل بشأن المواعيد، موافقة التصوير والشهادات، الموافقة المستنيرة على الإجراءات، والاستخدام البحثي — بلغة واضحة.",
      eyebrow: "الموافقة",
      h1: "الموافقة والتواصل",
      lead:
        "لا يحدث شيء في رعايتك دون موافقتك. توضح هذه الصفحة كيف تعمل الموافقة هنا — على التواصل، والصور، والإجراءات، والبحوث.",
      sections: [
        {
          title: "موافقة التواصل",
          body: [
            "عند طلب موعد، فإنك توافق على أن تتواصل العيادة معك بالهاتف أو واتساب بشأن ذلك الموعد.",
            "لخصوصيتك، يُرجى إبقاء واتساب للوجستيات — التواريخ والأوقات والمستندات. الأسئلة الطبية المفصلة مكانها غرفة الاستشارة، لا الرسائل.",
          ],
        },
        {
          title: "الصور والشهادات",
          body: [
            "صور ما قبل-بعد والصور السريرية وشهادات المرضى تُستخدم فقط بموافقة خطية منفصلة — لا تُفترض أبداً، ولا تلقائية أبداً.",
            "يمكن سحب الموافقة في أي وقت، وتُزال الصور المنشورة.",
            "لا تُشارك المعلومات الصحية الشخصية مع منصات الإعلانات أبداً.",
          ],
        },
        {
          title: "الموافقة المستنيرة على الإجراءات",
          body: [
            "قبل أي عملية أو إجراء، تُناقش الفوائد والمخاطر والبدائل معك حضورياً وتُوقَّع في العيادة.",
            "هذا الموقع معلومات — لا يستطيع فحصك وليس بديلاً عن حوار الموافقة مع جرّاحك.",
          ],
        },
        {
          title: "الأبحاث والمنشورات",
          body: [
            "الأبحاث المنشورة تستخدم بيانات مجمعة غير معرَّفة — دون معلومات مرضى يمكن التعرف عليها دون موافقة خطية صريحة.",
          ],
        },
      ],
    },
  },
};
