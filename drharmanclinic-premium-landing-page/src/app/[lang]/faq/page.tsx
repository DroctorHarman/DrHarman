import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { clinic } from "@/lib/clinic";
import { FAQ_PAGES, faqPageText } from "@/lib/faq-pages";
import { isLang, LANGS, type Lang } from "@/lib/i18n";
import { faqPageUrl, localeUrl, safeJsonLd, SITE_URL } from "@/lib/seo";

const TITLES: Record<Lang, string> = {
  en: "Patient Questions, Answered",
  ar: "أسئلة المرضى، مجابة",
  ku: "پرسیارەکانی نەخۆشان، بە وەڵام",
};

const LEADS: Record<Lang, string> = {
  en: "Straight answers to the questions patients ask most — per specialty.",
  ar: "إجابات مباشرة على الأسئلة التي يسألها المرضى أكثر — حسب التخصص.",
  ku: "وەڵامی ڕاستەقینە بۆ ئەو پرسیارانەی نەخۆشان زیاتر دەیانپرسن — بەپێی پسپۆری.",
};

export function generateStaticParams() {
  return LANGS.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Lang = isLang(rawLang) ? rawLang : "en";
  const url = `${localeUrl(lang)}/faq`;
  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[l.code] = `${localeUrl(l.code)}/faq`;
  languages["x-default"] = `${localeUrl("en")}/faq`;
  return {
    title: TITLES[lang],
    description: LEADS[lang],
    alternates: { canonical: url, languages },
  };
}

export default async function FaqIndexPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  if (!isLang(rawLang)) notFound();
  const lang = rawLang;
  const url = `${localeUrl(lang)}/faq`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "@id": url,
                url,
                inLanguage: lang,
                name: TITLES[lang],
                description: LEADS[lang],
                author: { "@id": `${SITE_URL}/#physician` },
                publisher: { "@id": `${SITE_URL}/#clinic` },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: localeUrl(lang) },
                  { "@type": "ListItem", position: 2, name: "FAQ", item: url },
                ],
              },
            ],
          }),
        }}
      />
      <main id="faq-index" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-700">FAQ</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-pine-950 sm:text-4xl">{TITLES[lang]}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-2">{LEADS[lang]}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FAQ_PAGES.map((f) => {
            const c = faqPageText(f, lang);
            return (
              <Link
                key={f.slug}
                href={faqPageUrl(lang, f.slug)}
                className="rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:border-orange-300 hover:shadow-md"
              >
                <h2 className="text-lg font-bold text-pine-950">{c.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{c.dek}</p>
              </Link>
            );
          })}
        </div>
        <p className="mt-10 text-xs leading-relaxed text-ink-2">
          {clinic.doctor[lang]} · CMC Private Hospital, Erbil ·{" "}
          <bdi dir="ltr" className="ltr-isolate">
            {clinic.phone}
          </bdi>
        </p>
      </main>
    </>
  );
}
