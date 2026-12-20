import type { Metadata } from "next";
import { clinic, specialHoursSpecs } from "./clinic";
import { CONDITION_UI, CONDITIONS, OTHER_CONDITION, type ConditionSlug } from "./conditions";
import { HOME_FAQ } from "./home-faq";
import { dict, LANGS, type Lang } from "./i18n";
import { APPOINTMENTS, DEGREES, FELLOWSHIPS, MEMBERSHIPS, POST_NOMINALS, PUBLICATIONS } from "./qualifications";
import { SERVICE_ORDER, canonicalServiceLabel } from "./validation";
import { SPECIALTIES, type SpecialtySlug } from "./specialties";
import { BLOG_POSTS, type BlogPost } from "./blog";
import { FAQ_PAGES, type FaqPage } from "./faq-pages";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dr-harman.vercel.app").replace(/\/+$/, "");

if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    "NEXT_PUBLIC_SITE_URL is not set — canonicals, sitemap and JSON-LD will point at dr-harman.vercel.app. Set it to the production domain.",
  );
}

export const LANG_HEADER = "x-dh-lang";

export function localeUrl(lang: Lang): string {
  return `${SITE_URL}/${lang}`;
}

export function conditionUrl(lang: Lang, slug: ConditionSlug): string {
  return `${localeUrl(lang)}/${slug}`;
}

/**
 * Google hreflang map.
 * - Home: `x-default` points to `/` (language redirect).
 * - Condition subpages: `x-default` points directly to the canonical English subpage,
 *   because `/` only redirects to a locale home, never to a condition subpage.
 */
export function hreflangLanguages(slug?: ConditionSlug): Record<string, string> {
  if (slug) {
    return {
      en: conditionUrl("en", slug),
      ku: conditionUrl("ku", slug),
      ar: conditionUrl("ar", slug),
      "x-default": conditionUrl("en", slug),
    };
  }
  return {
    en: localeUrl("en"),
    ku: localeUrl("ku"),
    ar: localeUrl("ar"),
    "x-default": `${SITE_URL}/`,
  };
}

export const SEO_META: Record<
  Lang,
  { title: string; description: string; keywords: string[]; ogLocale: string; jobTitle: string }
> = {
  en: {
    title: "Dr. Harman Saber Nanekeli | General & Laparoscopic Surgeon in Erbil",
    description:
      "Iraqi Board-certified (FICMS-GS, FICS) general & keyhole surgeon at CMC Private Hospital, Koya St, Erbil. Gallbladder, hernia, thyroid, breast, laser piles & weight-loss surgery. Sat–Wed 16:00–19:30. Call or WhatsApp +964 750 357 7951.",
    keywords: [
      "general surgeon Erbil",
      "laparoscopic surgeon Erbil",
      "Dr Harman Saber Nanekeli",
      "gallbladder surgery Erbil",
      "hernia repair Erbil",
      "laser piles treatment Erbil",
      "thyroid surgery Erbil",
      "sleeve gastrectomy Erbil",
      "gastric bypass Erbil",
      "CMC Private Hospital surgeon",
    ],
    ogLocale: "en_US",
    jobTitle: "Senior Specialist in General & Laparoscopic Surgery",
  },
  ku: {
    title: "د. هەرمان صابر نانەکەلی | پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ) لە هەولێر",
    description:
      "پزیشکی پسپۆری نەشتەرگەری، خاوەن بۆردی عێراقی (FICMS-GS)، و هاوەڵی کۆلێژی نێودەوڵەتی نەشتەرگەران (FICS) لە نەخۆشخانەی تایبەتی CMC، شەقامی کۆیە، هەولێر. بەردی زەرداو، فتق، دەرەقی، مەمک، بەواسیر بە لەیزەر و بڕینی گەدە (سلیڤ). شەممە–چوارشەممە 16:00–19:30. تەلەفۆن و واتسئاپ +964 750 357 7951.",
    keywords: [
      "نەشتەرگەری گشتی هەولێر",
      "نەشتەرگەری بە نازوور هەولێر",
      "دکتۆر هەرمان صابر نانەکەلی",
      "بەردی زەرداو لە هەولێر",
      "چارەسەری فتق هەولێر",
      "بەواسیر بە لەیزەر",
      "مایەسیری هەولێر",
      "نەشتەرگەری دەرەقی",
      "بڕینی گەدە (سلیڤ) هەولێر",
      "بای پاسی گەدە هەولێر",
      "لابردنی بەستنی گەدە هەولێر",
      "نەخۆشخانەی CMC هەولێر",
    ],
    ogLocale: "ku_IQ",
    jobTitle: "پسپۆری نەشتەرگەری گشتی و نەشتەرگەری بە نازوور (لاپرۆسکۆپ)",
  },
  ar: {
    title: "د. هەرمان صابر نانەکەلی | أخصائي الجراحة العامة والمنظار في أربيل",
    description:
      "أخصائي أقدم في الجراحة العامة والتنظيرية (البورد العراقي FICMS-GS، FICS) في مستشفى CMC الأهلي، شارع كويه، أربيل. المرارة، الفتوق، الغدة الدرقية، الثدي، البواسير بالليزر وتصغير المعدة. السبت–الأربعاء 16:00–19:30. هاتف وواتساب +964 750 357 7951.",
    keywords: [
      "جراح عام في أربيل",
      "جراحة المنظار أربيل",
      "دكتور هەرمان صابر نانەکەلی",
      "جراحة المرارة أربيل",
      "عملية الفتق أربيل",
      "علاج البواسير بالليزر أربيل",
      "جراحة الغدة الدرقية أربيل",
      "تصغير المعدة أربيل",
      "تحويل مسار المعدة أربيل",
      "إزالة حلقة المعدة أربيل",
      "مستشفى CMC أربيل",
    ],
    ogLocale: "ar_IQ",
    jobTitle: "أخصائي أقدم في الجراحة العامة والتنظيرية",
  },
};

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Koya Street, inside CMC Private Hospital",
  addressLocality: "Erbil",
  addressRegion: "Kurdistan Region",
  postalCode: "44001",
  addressCountry: "IQ",
} as const;

/** Authoritative Google Business Profile pin (provided by Dr. Harman, 2026-12-16). */
const GEO = {
  "@type": "GeoCoordinates",
  latitude: 36.1998049,
  longitude: 44.0809287,
} as const;

const OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "https://schema.org/Saturday",
      "https://schema.org/Sunday",
      "https://schema.org/Monday",
      "https://schema.org/Tuesday",
      "https://schema.org/Wednesday",
    ],
    opens: "16:00",
    closes: "19:30",
  },
  ...specialHoursSpecs(),
];

const SAME_AS = [
  clinic.orcidUrl,
  clinic.googleBusinessUrl,
  clinic.instagramUrl,
  clinic.facebookUrl,
  clinic.hospitalWebsite,
  "https://www.cmcph.net/clinic-detail?Jimara=22",
  // World Laparoscopy Hospital — official Endoscopy Fellowship album listing Dr. Harman
  "https://www.laparoscopyhospital.com/endoscopy.php",
];

/**
 * Schema.org graph built strictly from verified clinic + public ORCID data.
 * Canonical entity names/IDs stay stable across locales; page/job titles localize.
 */
export function buildJsonLd(lang: Lang) {
  const pageUrl = localeUrl(lang);
  const clinicId = `${SITE_URL}/#clinic`;
  const physicianId = `${SITE_URL}/#physician`;
  const hospitalId = `${SITE_URL}/#hospital`;
  const websiteId = `${SITE_URL}/#website`;
  const t = dict[lang];

  const credentials = [...DEGREES, ...FELLOWSHIPS.filter((f) => !f.inProgress)].map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: `${c.title.en} (${c.abbr})`,
    credentialCategory: c.abbr === "MBChB" ? "degree" : "certification",
    dateCreated: c.end !== "present" ? c.end : undefined,
    recognizedBy: {
      "@type": "Organization",
      name: c.org.en,
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Hospital",
        "@id": hospitalId,
        name: "CMC Private Hospital",
        alternateName: ["نەخۆشخانەی تایبەتی CMC", "مستشفى CMC الأهلي"],
        url: clinic.hospitalWebsite,
        address: POSTAL_ADDRESS,
      },
      {
        "@type": "MedicalClinic",
        "@id": clinicId,
        name: "Dr. Harman Saber Nanekeli's Clinic — CMC Private Hospital",
        alternateName: [
          "نۆرینگەی د. هەرمان صابر نانەکەلی",
          "عيادة د. هەرمان صابر نانەکەلی",
        ],
        url: pageUrl,
        image: [`${SITE_URL}/opengraph-image`, `${SITE_URL}${clinic.portrait}`],
        telephone: clinic.phoneHref,
        address: POSTAL_ADDRESS,
        location: { "@id": hospitalId },
        openingHoursSpecification: OPENING_HOURS,
        medicalSpecialty: [
          "https://schema.org/Surgical",
          "https://schema.org/Gastroenterologic",
          "https://schema.org/Oncologic",
        ],
        geo: GEO,
        hasMap: clinic.googleBusinessUrl,
        sameAs: SAME_AS,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: clinic.phoneHref,
            contactType: "appointments",
            availableLanguage: ["en", "ku", "ar"],
          },
        ],
        availableService: SERVICE_ORDER.map((key) => ({
          "@type": "MedicalProcedure",
          name: canonicalServiceLabel(key),
        })),
      },
      {
        "@type": ["Physician", "Person"],
        "@id": physicianId,
        name: clinic.doctor.en,
        alternateName: [
          clinic.doctor.ku,
          "Harman Saber Maaroof",
          "دكتور هەرمان صابر معروف",
          `${clinic.doctor.en}, ${POST_NOMINALS.join(", ")}`,
        ],
        givenName: "Harman",
        familyName: "Saber Nanekeli",
        honorificPrefix: "Dr.",
        description: t.about.body,
        jobTitle: SEO_META[lang].jobTitle,
        image: `${SITE_URL}${clinic.portrait}`,
        url: pageUrl,
        telephone: clinic.phoneHref,
        address: POSTAL_ADDRESS,
        medicalSpecialty: [
          "https://schema.org/Surgical",
          "https://schema.org/Gastroenterologic",
          "https://schema.org/Oncologic",
        ],
        geo: GEO,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "ORCID",
          value: clinic.orcid,
          url: clinic.orcidUrl,
        },
        worksFor: { "@id": clinicId },
        workLocation: { "@id": hospitalId },
        hospitalAffiliation: { "@id": hospitalId },
        availableService: { "@id": clinicId },
        openingHoursSpecification: OPENING_HOURS,
        hasCredential: credentials,
        alumniOf: DEGREES.map((d) => ({
          "@type": "EducationalOrganization",
          name: d.org.en,
        })),
        memberOf: MEMBERSHIPS.map((m) => ({
          "@type": "Organization",
          name: m.org.en,
        })),
        hasOccupation: APPOINTMENTS.filter((a) => a.end === "present").map((a) => ({
          "@type": "Occupation",
          name: a.role.en,
          occupationLocation: { "@type": "City", name: "Erbil" },
        })),
        sameAs: SAME_AS,
      },
      ...PUBLICATIONS.map((p, i) => ({
        "@type": "ScholarlyArticle",
        "@id": `${SITE_URL}/#publication-${i + 1}`,
        headline: p.title,
        datePublished: p.year,
        isPartOf: { "@type": "Periodical", name: p.journal },
        author: [{ "@id": physicianId }],
        sameAs: p.url,
      })),
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: "Dr. Harman Saber Nanekeli's Clinic",
        inLanguage: LANGS.map((l) => l.code),
        about: { "@id": physicianId },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: SEO_META[lang].title,
        description: SEO_META[lang].description,
        inLanguage: lang,
        isPartOf: { "@id": websiteId },
        about: { "@id": physicianId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          contentUrl: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: `${pageUrl}#faq`,
        about: { "@id": physicianId },
        mainEntity: HOME_FAQ[lang].items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export function conditionMetadata(lang: Lang, slug: ConditionSlug): Metadata {
  const c = CONDITIONS[slug][lang];
  const url = conditionUrl(lang, slug);
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    keywords: c.keywords,
    alternates: {
      canonical: url,
      languages: hreflangLanguages(slug),
    },
    openGraph: {
      type: "article",
      url,
      siteName: "Dr. Harman Saber Nanekeli — CMC Private Hospital, Erbil",
      title: c.metaTitle,
      description: c.metaDescription,
      locale: SEO_META[lang].ogLocale,
      alternateLocale: LANGS.filter((l) => l.code !== lang).map((l) => SEO_META[l.code].ogLocale),
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: clinic.doctor[lang] }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.metaTitle,
      description: c.metaDescription,
    },
  };
}

/**
 * Condition-guide structured data. Entity @ids match the home graph so search engines
 * merge Physician / MedicalClinic / Hospital knowledge rather than creating duplicates.
 */
export function buildConditionJsonLd(lang: Lang, slug: ConditionSlug) {
  const c = CONDITIONS[slug][lang];
  const ui = CONDITION_UI[lang];
  const pageUrl = conditionUrl(lang, slug);
  const homeUrl = localeUrl(lang);
  const clinicId = `${SITE_URL}/#clinic`;
  const physicianId = `${SITE_URL}/#physician`;
  const hospitalId = `${SITE_URL}/#hospital`;
  const conditionId = `${pageUrl}#condition`;
  const procedureId = `${pageUrl}#procedure`;
  const faqId = `${pageUrl}#faq`;
  const otherSlug = OTHER_CONDITION[slug];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Hospital",
        "@id": hospitalId,
        name: "CMC Private Hospital",
        url: clinic.hospitalWebsite,
        address: POSTAL_ADDRESS,
      },
      {
        "@type": "MedicalClinic",
        "@id": clinicId,
        name: "Dr. Harman Saber Nanekeli's Clinic — CMC Private Hospital",
        url: homeUrl,
        telephone: clinic.phoneHref,
        address: POSTAL_ADDRESS,
        location: { "@id": hospitalId },
        openingHoursSpecification: OPENING_HOURS,
        medicalSpecialty: [
          "https://schema.org/Surgical",
          "https://schema.org/Gastroenterologic",
          "https://schema.org/Oncologic",
        ],
        geo: GEO,
      },
      {
        "@type": ["Physician", "Person"],
        "@id": physicianId,
        name: clinic.doctor.en,
        alternateName: [clinic.doctor.ku, "Harman Saber Maaroof", `${clinic.doctor.en}, ${POST_NOMINALS.join(", ")}`],
        jobTitle: SEO_META[lang].jobTitle,
        image: `${SITE_URL}${clinic.portrait}`,
        url: homeUrl,
        telephone: clinic.phoneHref,
        medicalSpecialty: [
          "https://schema.org/Surgical",
          "https://schema.org/Gastroenterologic",
          "https://schema.org/Oncologic",
        ],
        geo: GEO,
        worksFor: { "@id": clinicId },
        workLocation: { "@id": hospitalId },
        identifier: {
          "@type": "PropertyValue",
          propertyID: "ORCID",
          value: clinic.orcid,
          url: clinic.orcidUrl,
        },
        sameAs: SAME_AS,
      },
      {
        "@type": "MedicalCondition",
        "@id": conditionId,
        name: c.schemaConditionName,
        alternateName: c.schemaConditionAlt,
        signOrSymptom: c.symptoms.map((s) => ({ "@type": "MedicalSignOrSymptom", name: s })),
        possibleTreatment: [{ "@id": procedureId }],
      },
      {
        "@type": "MedicalProcedure",
        "@id": procedureId,
        name: c.schemaProcedureName,
        alternateName: c.h1,
        procedureType: "https://schema.org/Surgical",
        bodyLocation: c.schemaBodyLocation,
        description: c.schemaProcedureDescription,
        howPerformed: c.options.map((o) => `${o.title}: ${o.body}`).join(" "),
        preparation: c.prepare,
        provider: { "@id": clinicId },
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        inLanguage: lang,
        isPartOf: { "@id": `${pageUrl}#webpage` },
        mainEntity: c.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.backHome, item: homeUrl },
          { "@type": "ListItem", position: 2, name: ui.guides, item: `${homeUrl}#services` },
          { "@type": "ListItem", position: 3, name: c.h1, item: pageUrl },
        ],
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: c.metaTitle,
        description: c.metaDescription,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: [{ "@id": conditionId }, { "@id": procedureId }],
        reviewedBy: { "@id": physicianId },
        significantLink: [conditionUrl(lang, otherSlug), `${homeUrl}?service=${slug}#book`],
        primaryImageOfPage: {
          "@type": "ImageObject",
          contentUrl: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
        },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
    ],
  };
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

// ── Specialty pillar pages (DOMINATION ENGINE) ────────────────────────────

export function specialtyUrl(lang: Lang, slug: SpecialtySlug): string {
  return `${localeUrl(lang)}/specialties/${slug}`;
}

export function specialtyHreflang(slug: SpecialtySlug): Record<string, string> {
  const entries: Record<string, string> = {};
  for (const l of LANGS) entries[l.code] = specialtyUrl(l.code, slug);
  entries["x-default"] = specialtyUrl("en", slug);
  return entries;
}

export function specialtyMetadata(lang: Lang, slug: SpecialtySlug): Metadata {
  const s = SPECIALTIES[slug][lang];
  const url = specialtyUrl(lang, slug);
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: {
      canonical: url,
      languages: specialtyHreflang(slug),
    },
    openGraph: {
      type: "article",
      url,
      siteName: "Dr. Harman Saber Nanekeli — CMC Private Hospital, Erbil",
      title: s.metaTitle,
      description: s.metaDescription,
      locale: SEO_META[lang].ogLocale,
      alternateLocale: LANGS.filter((l) => l.code !== lang).map((l) => SEO_META[l.code].ogLocale),
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: clinic.doctor[lang] }],
    },
    twitter: {
      card: "summary_large_image",
      title: s.metaTitle,
      description: s.metaDescription,
    },
  };
}

/**
 * Specialty pillar structured data: MedicalWebPage about the MedicalSpecialty,
 * a breadcrumb, an FAQPage mirroring the pillar FAQ, and significantLink to the
 * cluster guides (silo signal).
 */
export function buildSpecialtyJsonLd(lang: Lang, slug: SpecialtySlug) {
  const entry = SPECIALTIES[slug];
  const s = entry[lang];
  const url = specialtyUrl(lang, slug);
  const breadcrumbId = `${url}#breadcrumb`;
  const faqId = `${url}#faq`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: s.metaTitle,
        description: s.metaDescription,
        inLanguage: lang,
        breadcrumb: { "@id": breadcrumbId },
        about: { "@type": "MedicalSpecialty", name: entry.schemaName },
        reviewedBy: { "@id": `${SITE_URL}/#physician` },
        significantLink: entry.guides.map((g) => conditionUrl(lang, g)),
        mainEntity: { "@id": faqId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: localeUrl(lang) },
          { "@type": "ListItem", position: 2, name: s.h1, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: s.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}


// ── Blog (DOMINATION ENGINE) ───────────────────────────────────────────

export function blogUrl(lang: Lang): string {
  return `${localeUrl(lang)}/blog`;
}

export function blogPostUrl(lang: Lang, slug: string): string {
  return `${blogUrl(lang)}/${slug}`;
}

export function blogPostHreflang(slug: string): Record<string, string> {
  const entries: Record<string, string> = {};
  for (const l of LANGS) entries[l.code] = blogPostUrl(l.code, slug);
  entries["x-default"] = blogPostUrl("en", slug);
  return entries;
}

export function blogPostMetadata(lang: Lang, slug: string): Metadata {
  const post = BLOG_POSTS.find((b) => b.slug === slug);
  if (!post) return {};
  const c = post[lang];
  const url = blogPostUrl(lang, slug);
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url, languages: blogPostHreflang(slug) },
    openGraph: {
      type: "article",
      url,
      siteName: "Dr. Harman Saber Nanekeli — CMC Private Hospital, Erbil",
      title: c.metaTitle,
      description: c.metaDescription,
      locale: SEO_META[lang].ogLocale,
      alternateLocale: LANGS.filter((l) => l.code !== lang).map((l) => SEO_META[l.code].ogLocale),
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: clinic.doctor[lang] }],
      publishedTime: post.publishedOn,
    },
    twitter: { card: "summary_large_image", title: c.metaTitle, description: c.metaDescription },
  };
}

export function buildBlogPostJsonLd(lang: Lang, post: BlogPost) {
  const c = post[lang];
  const url = blogPostUrl(lang, post.slug);
  const breadcrumbId = `${url}#breadcrumb`;
  const faqId = `${url}#faq`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: c.title,
        description: c.metaDescription,
        datePublished: post.publishedOn,
        inLanguage: lang,
        url,
        author: { "@id": `${SITE_URL}/#physician` },
        reviewedBy: { "@id": `${SITE_URL}/#physician` },
        publisher: { "@id": `${SITE_URL}/#clinic` },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: localeUrl(lang) },
          { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl(lang) },
          { "@type": "ListItem", position: 3, name: c.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: c.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export function faqPageUrl(lang: Lang, slug: string): string {
  return `${localeUrl(lang)}/faq/${slug}`;
}

export function faqPageHreflang(slug: string): Record<string, string> {
  const entries: Record<string, string> = {};
  for (const l of LANGS) entries[l.code] = faqPageUrl(l.code, slug);
  entries["x-default"] = faqPageUrl("en", slug);
  return entries;
}

export function faqPageMetadata(lang: Lang, slug: string): Metadata {
  const page = FAQ_PAGES.find((f) => f.slug === slug);
  if (!page) return {};
  const c = page[lang];
  const url = faqPageUrl(lang, slug);
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url, languages: faqPageHreflang(slug) },
    openGraph: {
      type: "website",
      url,
      siteName: "Dr. Harman Saber Nanekeli — CMC Private Hospital, Erbil",
      title: c.metaTitle,
      description: c.metaDescription,
      locale: SEO_META[lang].ogLocale,
      alternateLocale: LANGS.filter((l) => l.code !== lang).map((l) => SEO_META[l.code].ogLocale),
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: clinic.doctor[lang] }],
    },
    twitter: { card: "summary_large_image", title: c.metaTitle, description: c.metaDescription },
  };
}

export function buildFaqPageJsonLd(lang: Lang, page: FaqPage) {
  const c = page[lang];
  const url = faqPageUrl(lang, page.slug);
  const breadcrumbId = `${url}#breadcrumb`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        inLanguage: lang,
        name: c.title,
        description: c.metaDescription,
        author: { "@id": `${SITE_URL}/#physician` },
        reviewedBy: { "@id": `${SITE_URL}/#physician` },
        publisher: { "@id": `${SITE_URL}/#clinic` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: localeUrl(lang) },
          { "@type": "ListItem", position: 2, name: "FAQ", item: `${localeUrl(lang)}/faq` },
          { "@type": "ListItem", position: 3, name: c.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: c.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
