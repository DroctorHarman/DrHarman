import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SpecialtyPageClient from "@/components/SpecialtyPageClient";
import { isLang, LANGS } from "@/lib/i18n";
import { buildSpecialtyJsonLd, safeJsonLd, specialtyMetadata } from "@/lib/seo";
import { SPEC_SLUGS, type SpecialtySlug } from "@/lib/specialties";

export function generateStaticParams() {
  return LANGS.flatMap((l) => SPEC_SLUGS.map((slug) => ({ lang: l.code, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: rawLang, slug: rawSlug } = await params;
  const lang = isLang(rawLang) ? rawLang : "en";
  if (!(SPEC_SLUGS as readonly string[]).includes(rawSlug)) return {};
  return specialtyMetadata(lang, rawSlug as SpecialtySlug);
}

export default async function SpecialtyPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug: rawSlug } = await params;
  if (!isLang(rawLang)) notFound();
  if (!(SPEC_SLUGS as readonly string[]).includes(rawSlug)) notFound();
  const lang = rawLang;
  const slug = rawSlug as SpecialtySlug;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildSpecialtyJsonLd(lang, slug)) }}
      />
      <SpecialtyPageClient lang={lang} slug={slug} />
    </>
  );
}
