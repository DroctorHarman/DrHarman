import { notFound } from "next/navigation";
import SiteClient from "@/components/SiteClient";
import { isLang } from "@/lib/i18n";
import { buildJsonLd, safeJsonLd } from "@/lib/seo";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const jsonLd = buildJsonLd(lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <SiteClient lang={lang} />
    </>
  );
}
