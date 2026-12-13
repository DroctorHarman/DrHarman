import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ConditionPageClient from "@/components/ConditionPageClient";
import { isLang, LANGS } from "@/lib/i18n";
import { buildConditionJsonLd, conditionMetadata, safeJsonLd } from "@/lib/seo";

const SLUG = "hiatal-hernia" as const;

export function generateStaticParams() {
  return LANGS.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  return conditionMetadata(isLang(raw) ? raw : "en", SLUG);
}

export default async function HiatalHerniaGuidePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildConditionJsonLd(lang, SLUG)) }}
      />
      <ConditionPageClient lang={lang} slug={SLUG} />
    </>
  );
}
