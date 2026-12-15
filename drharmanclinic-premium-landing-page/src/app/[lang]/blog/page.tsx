import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogView from "@/components/BlogView";
import { blogUrl, safeJsonLd, SEO_META, SITE_URL } from "@/lib/seo";
import { clinic } from "@/lib/clinic";
import { isLang, LANGS, type Lang } from "@/lib/i18n";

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
  const url = blogUrl(lang);
  const titles: Record<Lang, string> = {
    en: "Surgical Guides & Answers — Blog | Dr. Harman Saber Nanekeli",
    ar: "أدلة جراحية وإجابات — المدونة | د. هرمان صابر نانكيلي",
    ku: "رێنمایی و وەڵامەکانی نەشتەرگەری — بلۆگ | د. هەرمان صابر نانەکەلی",
  };
  const descs: Record<Lang, string> = {
    en: "Clear, evidence-based answers to the questions surgical patients actually ask — gallbladder, hernia, keyhole surgery, thyroid and more, from Dr. Harman's practice in Erbil.",
    ar: "إجابات واضحة قائمة على الأدلة للأسئلة التي يسألها المرضى الجراحيون فعلاً — المرارة، الفتق، المنظار، الدرقية وغيرها، من ممارسة الدكتور هرمان في أربيل.",
    ku: "وەڵامە روون و بنەمای بەڵگە بۆ ئەو پرسیارانەی نەخۆشانی نەشتەرگەری بەڕاستی دەیکەن — زەرداو، فتق، کلیلچی، رژێنی دەرەقی و تر، لە رەفتاری دکتۆر هەرمان لە هەولێر.",
  };
  return {
    title: titles[lang],
    description: descs[lang],
    alternates: {
      canonical: url,
      languages: Object.fromEntries(LANGS.map((l) => [l.code, blogUrl(l.code)])),
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Dr. Harman Saber Nanekeli — CMC Private Hospital, Erbil",
      title: titles[lang],
      description: descs[lang],
      locale: SEO_META[lang].ogLocale,
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: clinic.doctor[lang] }],
    },
  };
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    url: blogUrl(lang),
    inLanguage: lang,
    publisher: { "@id": `${SITE_URL}/#clinic` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <BlogView lang={lang} />
    </>
  );
}
