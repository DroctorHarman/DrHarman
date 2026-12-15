"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { initAttribution, trackEvent } from "@/lib/analytics";
import { clinic, whatsappUrl } from "@/lib/clinic";
import { BLOG_UI } from "@/lib/blog";
import { dayNames, dict, isRtl, LANG_COOKIE, LANGS, type Lang } from "@/lib/i18n";
import { SPECIALTIES, SPECIALTY_UI, type SpecialtySlug } from "@/lib/specialties";
import { conditionUrl, localeUrl, specialtyUrl } from "@/lib/seo";

function persistLangCookie(code: Lang) {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LANG_COOKIE}=${encodeURIComponent(code)}; path=/; max-age=31536000; samesite=lax${secure}`;
}

export default function SpecialtyPageClient({ lang, slug }: { lang: Lang; slug: SpecialtySlug }) {
  const t = dict[lang];
  const entry = SPECIALTIES[slug];
  const s = entry[lang];
  const ui = SPECIALTY_UI[lang];
  const rtl = isRtl(lang);
  const bookHref = entry.bookService ? `/${lang}?service=${entry.bookService}#book` : `/${lang}#book`;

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
              HSN
            </span>
            <span className="hidden min-w-0 text-sm font-semibold leading-tight text-pine-950 sm:block">
              <span className="block truncate">{clinic.doctor[lang]}</span>
              <span className="block truncate text-xs font-normal text-ink-2">{t.brand.tagline}</span>
            </span>
          </Link>
          <div className="ms-auto flex shrink-0 items-center gap-2">
            <Link
              href={`/${lang}#services`}
              className="hidden min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ink-2 hover:bg-pine-50 hover:text-pine-800 md:inline-flex"
            >
              {ui.backServices}
            </Link>
            <Link
              href={`/${lang}/blog`}
              className="hidden min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ink-2 hover:bg-pine-50 hover:text-pine-800 md:inline-flex"
            >
              {BLOG_UI[lang].blog}
            </Link>
            <nav aria-label={t.a11y.language} className="inline-flex overflow-hidden rounded-xl border border-line bg-white text-xs font-semibold">
              {LANGS.map((l) => {
                const active = l.code === lang;
                return (
                  <Link
                    key={l.code}
                    href={specialtyUrl(l.code, slug)}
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
              href={bookHref}
              className="inline-flex min-h-11 items-center rounded-xl bg-orange-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
            >
              {ui.bookCta}
            </Link>
          </div>
        </div>
      </header>

      <main id="specialty-main">
        {/* Hero */}
        <section className="on-dark relative overflow-hidden bg-gradient-to-br from-pine-950 via-pine-900 to-pine-800">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-300">{s.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">{s.h1}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-pine-100 sm:text-lg">{s.lead}</p>
            <p className="mt-4 text-sm font-semibold text-pine-200">{s.credentialNote}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={bookHref}
                className="inline-flex min-h-11 items-center rounded-xl bg-orange-500 px-6 text-sm font-semibold text-white transition hover:bg-orange-600"
                onClick={() => trackEvent("form_start", { form: "booking", locale: lang })}
              >
                {ui.bookCta}
              </Link>
              <a
                href={whatsappUrl(s.whatsappPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-xl border border-white/30 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                onClick={() => trackEvent("whatsapp_tap", { locale: lang, location: "hero" })}
              >
                {ui.whatsappCta}
              </a>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="text-2xl font-bold text-pine-950">{s.overviewTitle}</h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {s.overview.map((para, i) => (
              <p key={i} className="text-base leading-relaxed text-ink-2">
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* Conditions */}
        <section className="border-t border-line bg-pine-50/40">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <h2 className="text-2xl font-bold text-pine-950">{s.conditionsTitle}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-2">{s.conditionsLead}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.conditions.map((c) => {
                const body = (
                  <>
                    <h3 className="text-base font-semibold text-pine-900">{c.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-2">{c.blurb}</p>
                    {c.guide ? <p className="mt-2 text-sm font-semibold text-orange-700">{ui.readGuide} →</p> : null}
                  </>
                );
                return c.guide ? (
                  <Link
                    key={c.name}
                    href={conditionUrl(lang, c.guide)}
                    className="rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:border-orange-300 hover:shadow-md"
                                      >
                    {body}
                  </Link>
                ) : (
                  <div key={c.name} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                    {body}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Procedures */}
        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="text-2xl font-bold text-pine-950">{s.proceduresTitle}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {s.procedures.map((p) => (
              <div key={p.name} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="text-base font-semibold text-pine-900">{p.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-2">{p.blurb}</p>
              </div>
            ))}
          </div>
        </section>

        {/* When to see a surgeon — safety */}
        <section className="border-t border-line bg-amber-50/50">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <h2 className="text-2xl font-bold text-pine-950">{s.whenTitle}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {s.when.map((w, i) => (
                <li key={i} className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-white p-4">
                  <span aria-hidden className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-amber-500 text-sm font-bold text-white">
                    !
                  </span>
                  <p className="text-sm leading-relaxed text-ink">{w}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-semibold leading-relaxed text-amber-900">{s.emergencyNote}</p>
          </div>
        </section>

        {/* Journey */}
        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="text-2xl font-bold text-pine-950">{s.journeyTitle}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {s.journey.map((step, i) => (
              <li key={i} className="rounded-2xl border border-line bg-white p-5">
                <span aria-hidden dir="ltr" className="grid h-8 w-8 place-items-center rounded-lg bg-pine-800 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">{step}</p>
              </li>
            ))}
          </ol>
          <h2 className="mt-12 text-2xl font-bold text-pine-950">{s.recoveryTitle}</h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {s.recovery.map((para, i) => (
              <p key={i} className="text-base leading-relaxed text-ink-2">
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-line bg-pine-50/40">
          <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
            <h2 className="text-2xl font-bold text-pine-950">{s.faqTitle}</h2>
            <div className="mt-6 space-y-4">
              {s.faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-line bg-white p-5">
                  <summary className="cursor-pointer list-none text-base font-semibold text-pine-900">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Authority */}
        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="text-2xl font-bold text-pine-950">{s.authorityTitle}</h2>
          <div className="mt-4 rounded-2xl border border-line bg-white p-6">
            <p className="text-base leading-relaxed text-ink-2">{s.authority}</p>
            {s.pubNote ? <p className="mt-3 text-sm leading-relaxed text-ink-2">{s.pubNote}</p> : null}
            <p className="mt-4 text-sm">
              <Link href={`/${lang}/publications`} className="font-semibold text-orange-700 hover:underline">
                {ui.publicationsLink} →
              </Link>
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="on-dark bg-pine-950">
          <div className="mx-auto max-w-6xl px-5 py-14 text-center sm:px-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{s.ctaTitle}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-pine-100">{s.ctaBody}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href={bookHref}
                className="inline-flex min-h-11 items-center rounded-xl bg-orange-500 px-6 text-sm font-semibold text-white transition hover:bg-orange-600"
                onClick={() => trackEvent("form_start", { form: "booking", locale: lang })}
              >
                {ui.bookCta}
              </Link>
              <a
                href={`tel:${clinic.phoneHref}`}
                dir="ltr"
                onClick={() => trackEvent("call_tap", { locale: lang, location: "footer" })}
                className="inline-flex min-h-11 items-center rounded-xl border border-white/30 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {clinic.phone}
              </a>
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-xs leading-relaxed text-pine-300">{s.disclaimer}</p>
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
              {ui.privacy}
            </Link>
          </p>
          <p>
            {clinic.hours.map((h, i) => (
              <span key={i} className="inline-block">
                {i > 0 ? " · " : ""}
                {dayNames[lang][h.day]} <bdi dir="ltr" className="ltr-isolate">{h.open}–{h.close}</bdi>
              </span>
            ))}
          </p>
        </div>
      </footer>
    </div>
  );
}
