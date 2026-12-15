import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FaqView from "@/components/FaqView";
import { FAQ_PAGES, findFaqPage } from "@/lib/faq-pages";
import { isLang, LANGS } from "@/lib/i18n";
import { buildFaqPageJsonLd, faqPageMetadata, safeJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return LANGS.flatMap((l) => FAQ_PAGES.map((f) => ({ lang: l.code, slug: f.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  return faqPageMetadata(isLang(rawLang) ? rawLang : "en", slug);
}

export default async function FaqPageRoute({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  if (!isLang(rawLang)) notFound();
  const page = findFaqPage(slug);
  if (!page) notFound();
  const lang = rawLang;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildFaqPageJsonLd(lang, page)) }}
      />
      <FaqView lang={lang} page={page} />
    </>
  );
}
