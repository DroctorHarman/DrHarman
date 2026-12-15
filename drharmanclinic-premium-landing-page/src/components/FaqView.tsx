"use client";

import Link from "next/link";
import { useEffect } from "react";
import { initAttribution, trackEvent } from "@/lib/analytics";
import { BLOG_UI } from "@/lib/blog";
import { clinic, whatsappUrl } from "@/lib/clinic";
import type { FaqPage } from "@/lib/faq-pages";
import { dict, isRtl, LANG_COOKIE, LANGS, type Lang } from "@/lib/i18n";
import { faqPageUrl } from "@/lib/seo";
import { SPECIALTY_UI } from "@/lib/specialties";

function persistLangCookie(code: Lang) {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LANG_COOKIE}=${encodeURIComponent(code)}; path=/; max-age=31536000; samesite=lax${secure}`;
}

export default function FaqView({ lang, page }: { lang: Lang; page: FaqPage }) {
  const t = dict[lang];
  const ui = BLOG_UI[lang];
  const rtl = isRtl(lang);
  const c = page[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    initAttribution(lang);
  }, [lang, rtl]);

  return (
    <div dir={rtl ? "rtl" : "ltr"} className="text-ink">
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center gap-3 px-5 py-2 sm:px-8">
          <Link href={`/${lang}`} className="flex min-h-11 min-w-0 items-center gap-3">
            <span dir="ltr" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pine-800 font-mono text-xs font-bold tracking-wide text-white">
              DH
            </span>
            <span className="hidden min-w-0 text-sm font-semibold leading-tight text-pine-950 sm:block">
              <span className="block truncate">{clinic.doctor[lang]}</span>
              <span className="block truncate text-xs font-normal text-ink-2">{t.brand.tagline}</span>
            </span>
          </Link>
          <div className="ms-auto flex shrink-0 items-center gap-2">
            <nav aria-label={t.a11y.language} className="inline-flex overflow-hidden rounded-xl border border-line bg-white text-xs font-semibold">
              {LANGS.map((l) => {
                const active = l.code === lang;
                return (
                  <Link
                    key={l.code}
                    href={faqPageUrl(l.code, page.slug)}
                    hrefLang={l.code}
                    lang={l.code}
                    dir={isRtl(l.code) ? "rtl" : "ltr"}
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      persistLangCookie(l.code);
                      if (!active) trackEvent("language_switch", { from: lang, to: l.code, location: "header" });
                    }}
                    className={`min-h-11 px-3 py-2 ${active ? "bg-pine-800 text-white" : "text-ink-2 hover:bg-pine-50 hover:text-pine-800"}`}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>
            <Link
              href={`/${lang}#book`}
              className="inline-flex min-h-11 items-center rounded-xl bg-orange-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
              onClick={() => trackEvent("form_start", { form: "booking", locale: lang })}
            >
              {ui.bookCta}
            </Link>
          </div>
        </div>
      </header>

      <main id="faq-main">
        <section className="on-dark bg-gradient-to-br from-pine-950 via-pine-900 to-pine-800">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-300">FAQ</p>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">{c.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-pine-100 sm:text-lg">{c.dek}</p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
          <div className="grid gap-4">
            {c.faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-pine-950">{f.q}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="on-dark bg-gradient-to-br from-pine-900 to-pine-800">
          <div className="mx-auto max-w-3xl px-5 py-12 text-center sm:px-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{c.ctaTitle}</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-pine-100">{c.ctaBody}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/${lang}#book`}
                className="inline-flex min-h-11 items-center rounded-xl bg-orange-600 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
                onClick={() => trackEvent("form_start", { form: "booking", locale: lang })}
              >
                {ui.bookCta}
              </Link>
              <a
                href={whatsappUrl(`Hello Dr. Harman, I read your FAQ page "${c.title}" and would like to ask a question.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-xl border border-white/30 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                onClick={() => trackEvent("whatsapp_tap", { locale: lang, location: "faq_page" })}
              >
                {SPECIALTY_UI[lang].whatsappCta}
              </a>
            </div>
            <p className="mx-auto mt-6 max-w-xl text-xs leading-relaxed text-pine-300">{c.disclaimer}</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-xs text-ink-2 sm:px-8">
          <p>
            {clinic.doctor[lang]} · CMC Private Hospital, Erbil
          </p>
          <p>
            <bdi dir="ltr" className="ltr-isolate">
              {clinic.phone}
            </bdi>{" "}
            ·{" "}
            <Link href={`/${lang}/privacy`} className="underline hover:text-pine-800">
              {SPECIALTY_UI[lang].privacy}
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
