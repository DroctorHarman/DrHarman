import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoPageView from "@/components/InfoPageView";
import { isLang, LANGS } from "@/lib/i18n";
import { INFO_PAGES } from "@/lib/info-pages";
import { localeUrl } from "@/lib/seo";

const KEY = "consent" as const;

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

export default async function ConsentPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <InfoPageView lang={lang} pageKey={KEY} />;
}
