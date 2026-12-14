import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoPageView from "@/components/InfoPageView";
import { isLang, LANGS } from "@/lib/i18n";
import { INFO_PAGES, ORCID_ID, ORCID_URL, PAPER, PAPER2 } from "@/lib/info-pages";
import { localeUrl } from "@/lib/seo";

const KEY = "publications" as const;

export function generateStaticParams() {
  return LANGS.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = isLang(raw) ? raw : "en";
  const t = INFO_PAGES[KEY][lang];
  const pageUrl = `${localeUrl(lang)}/${KEY}`;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: pageUrl,
      languages: {
        en: `${localeUrl("en")}/${KEY}`,
        ku: `${localeUrl("ku")}/${KEY}`,
        ar: `${localeUrl("ar")}/${KEY}`,
        "x-default": `${localeUrl("en")}/${KEY}`,
      },
    },
  };
}

export default async function PublicationsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: "Dr. Harman Saber Nanekeli",
        identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: ORCID_ID },
        url: ORCID_URL,
        jobTitle: "Senior Specialist in General & Laparoscopic Surgery",
        affiliation: { "@type": "Hospital", name: "CMC Private Hospital, Erbil" },
      },
      ...[PAPER2, PAPER].map((p) => ({
        "@type": "ScholarlyArticle",
        headline: p.title,
        datePublished: p.dateIso,
        author: p.authors.map((name) => ({ "@type": "Person", name })),
        publisher: { "@type": "Organization", name: p.journal },
        identifier: `https://doi.org/${p.doi}`,
        url: p.doiUrl,
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <InfoPageView lang={lang} pageKey={KEY} />
    </>
  );
}
