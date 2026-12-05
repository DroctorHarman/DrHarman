import type { Metadata } from "next";
import type { ReactNode } from "react";
import { isLang, LANGS, type Lang } from "@/lib/i18n";
import { hreflangLanguages, localeUrl, SEO_META } from "@/lib/seo";

export function generateStaticParams() {
  return LANGS.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: Lang = isLang(raw) ? raw : "en";
  const meta = SEO_META[lang];
  const url = localeUrl(lang);

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: url,
      languages: hreflangLanguages(),
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Dr. Harman Saber Nanekeli — CMC Private Hospital, Erbil",
      title: meta.title,
      description: meta.description,
      locale: meta.ogLocale,
      alternateLocale: LANGS.filter((l) => l.code !== lang).map((l) => SEO_META[l.code].ogLocale),
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default function LocaleLayout({ children }: { children: ReactNode }) {
  return children;
}
