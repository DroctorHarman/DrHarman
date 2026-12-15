"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { initAttribution, trackEvent, type CtaLocation } from "@/lib/analytics";
import { clinic, whatsappUrl } from "@/lib/clinic";
import { BLOG_UI } from "@/lib/blog";
import { CONDITION_UI, CONDITIONS, OTHER_CONDITION, type ConditionSlug } from "@/lib/conditions";
import { GUIDE_PARENT, SPECIALTIES, SPECIALTY_UI } from "@/lib/specialties";
import { dayNames, dict, isRtl, LANG_COOKIE, LANGS, type Lang } from "@/lib/i18n";
import { POST_NOMINALS } from "@/lib/qualifications";
import { specialtyUrl } from "@/lib/seo";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flip-rtl inline-block ${className}`}>
      →
    </span>
  );
}

function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.63a2 2 0 0 1-.45 2.11L8.04 9.73a16 16 0 0 0 6.23 6.23l1.27-1.27a2 2 0 0 1 2.11-.45c.85.31 1.73.53 2.63.65A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`${className} shrink-0`} fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.69 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.29z" />
    </svg>
  );
}

function WarningIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function persistLangCookie(code: Lang) {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LANG_COOKIE}=${encodeURIComponent(code)}; path=/; max-age=31536000; samesite=lax${secure}`;
}

export default function ConditionPageClient({ lang, slug }: { lang: Lang; slug: ConditionSlug }) {
  const t = dict[lang];
  const c = CONDITIONS[slug][lang];
  const ui = CONDITION_UI[lang];
  const rtl = isRtl(lang);
  // Guide slug → booking service key (hiatal-hernia books under the hernia service).
  const bookService = slug === "hiatal-hernia" ? "hernia" : slug;
  const bookHref = `/${lang}?service=${bookService}#book`;
  const otherSlug = OTHER_CONDITION[slug];
  const otherCopy = CONDITIONS[otherSlug][lang];
  const location: CtaLocation = "condition_page";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl(lang) ? "rtl" : "ltr";
    initAttribution(lang);
  }, [lang]);

  return (
    <div dir={rtl ? "rtl" : "ltr"} className="pb-safe-sticky text-ink">
      <a
        href="#condition-main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-pine-800 focus:shadow-lg"
      >
        {t.a11y.skip}
      </a>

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
                    href={`/${l.code}/${slug}`}
                    hrefLang={l.code}
                    lang={l.code}
                    dir={isRtl(l.code) ? "rtl" : "ltr"}
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      persistLangCookie(l.code);
                      if (!active) trackEvent("language_switch", { from: lang, to: l.code, location: "header" });
                    }}
                    className={`tap-target inline-flex items-center justify-center px-3 transition-colors ${
                      active ? "bg-pine-800 text-white" : "text-ink-2 hover:bg-pine-50 hover:text-pine-800"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>
            <Link
              href={bookHref}
              className="hidden min-h-11 items-center rounded-xl bg-pine-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-pine-900 sm:inline-flex"
            >
              {t.nav.book}
            </Link>
          </div>
        </div>
      </header>

      <main id="condition-main">
        {/* Silo breadcrumb: guide belongs to a specialty pillar */}
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-5 pt-4 text-xs text-ink-2 sm:px-8">
          <Link href={`/${lang}`} className="hover:text-pine-800">
            {ui.backHome}
          </Link>
          <span aria-hidden>/</span>
          <Link
            href={specialtyUrl(lang, GUIDE_PARENT[slug])}
            className="font-semibold text-orange-700 hover:underline"
          >
            {SPECIALTY_UI[lang].partOf} {SPECIALTIES[GUIDE_PARENT[slug]][lang].h1}
          </Link>
        </div>
        {/* Hero */}
        <div className="on-dark relative overflow-hidden bg-gradient-to-br from-pine-950 via-pine-900 to-pine-800">
          <div aria-hidden="true" className="pointer-events-none absolute -end-24 -top-24 h-80 w-80 rounded-full bg-pine-500/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-pine-100">
                <Link href={`/${lang}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {ui.backHome}
                </Link>
                <span aria-hidden="true" className="flip-rtl">/</span>
                <Link href={`/${lang}#services`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {ui.guides}
                </Link>
                <span aria-hidden="true" className="flip-rtl">/</span>
                <span aria-current="page" className="font-semibold text-on-dark">{slug === "hiatal-hernia" ? ui.hiatalGuideLabel : t.services.items[slug].title}</span>
              </nav>
              <p className="mt-4 inline-flex items-center rounded-full border border-pine-100/30 bg-white/5 px-4 py-2 text-sm font-medium text-pine-100">
                {c.eyebrow}
              </p>
              <h1 className="mt-5 text-3xl font-bold leading-tight text-on-dark sm:text-5xl sm:leading-[1.15]">{c.h1}</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-pine-100 sm:text-lg">{c.lead}</p>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                <Link
                  href={bookHref}
                  className="col-span-2 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-pine-950 shadow-lg shadow-black/10 hover:bg-pine-50 sm:col-span-1"
                >
                  {ui.bookCta}
                  <Arrow />
                </Link>
                <a
                  href={`tel:${clinic.phoneHref}`}
                  onClick={() => trackEvent("call_tap", { locale: lang, location })}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-white/35 px-4 py-3 text-base font-semibold text-on-dark hover:bg-white/10"
                >
                  <PhoneIcon />
                  <span>{ui.callCta}</span>
                </a>
                <a
                  href={whatsappUrl(c.whatsappPrefill)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent("whatsapp_tap", { locale: lang, location })}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-emerald-300/50 bg-emerald-500/15 px-4 py-3 text-base font-semibold text-on-dark hover:bg-emerald-500/25"
                >
                  <WhatsAppIcon />
                  <span>{ui.whatsappCta}</span>
                </a>
              </div>
              <p className="mt-3 text-sm text-pine-100">{ui.bookPreselected}</p>
              <div className="mt-4 space-y-1.5 text-sm text-pine-100">
                <p>{t.hours.daysSummary}</p>
                <a
                  href={`tel:${clinic.phoneHref}`}
                  onClick={() => trackEvent("call_tap", { locale: lang, location })}
                  className="inline-flex min-h-11 items-center font-semibold text-on-dark underline-offset-4 hover:underline"
                >
                  <bdi dir="ltr" className="ltr-isolate">{clinic.phone}</bdi>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <figure className="mx-auto w-full max-w-[300px] rounded-3xl border border-white/15 bg-white/[0.06] p-4">
                <div className="overflow-hidden rounded-t-[8rem] rounded-b-2xl border border-white/20">
                  <Image
                    src={clinic.portrait}
                    alt={t.hero.portraitAlt}
                    width={592}
                    height={980}
                    priority
                    sizes="(max-width: 1024px) 280px, 300px"
                    className="h-auto w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 text-center">
                  <p className="text-sm font-semibold text-on-dark">{clinic.doctor[lang]}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-pine-100">{c.credentialNote}</p>
                  <Link
                    href={`/${lang}#qualifications`}
                    className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-pine-100 underline decoration-pine-100/50 underline-offset-4 hover:text-white"
                  >
                    {t.qual.viewAll}
                    <Arrow />
                  </Link>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Emergency red-flag box — placed before long educational copy */}
        <section
          aria-labelledby="red-flags-heading"
          className="border-b border-[#F3C6C1] bg-[#FEF3F2]"
        >
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
            <div className="rounded-2xl border-2 border-[#D92D20] bg-white p-5 sm:p-7">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FEF3F2] text-[#B42318]">
                  <WarningIcon />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#B42318]">{ui.emergencyLabel}</p>
                  <h2 id="red-flags-heading" className="mt-1 text-xl font-bold text-[#7A271A] sm:text-2xl">
                    {c.redFlagsTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#7A271A] sm:text-base">{c.redFlagsLead}</p>
                </div>
              </div>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {c.redFlags.map((flag) => (
                  <li key={flag} className="flex items-start gap-2.5 rounded-xl bg-[#FEF3F2] px-4 py-3 text-[15px] leading-relaxed text-[#7A271A]">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#B42318]" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl bg-[#7A271A] px-4 py-3.5 text-sm font-semibold leading-relaxed text-white sm:text-base">
                {c.redFlagsAction}
              </p>
            </div>
          </div>
        </section>

        {/* Body + clinic aside */}
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <section aria-labelledby="overview-heading">
              <h2 id="overview-heading" className="text-2xl font-bold text-ink sm:text-3xl">{c.overviewTitle}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-2">
                {c.overview.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="symptoms-heading" className="rounded-3xl border border-pine-100 bg-pine-50 p-6 sm:p-8">
              <h2 id="symptoms-heading" className="text-2xl font-bold text-pine-950">{c.symptomsTitle}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{c.symptomsLead}</p>
              <ul className="mt-5 space-y-3">
                {c.symptoms.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink">
                    <span aria-hidden="true" className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pine-100 text-xs font-bold text-pine-800">✓</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="options-heading">
              <h2 id="options-heading" className="text-2xl font-bold text-ink sm:text-3xl">{c.optionsTitle}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{c.optionsLead}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {c.options.map((o) => (
                  <article key={o.title} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
                    <h3 className="text-lg font-semibold text-pine-800">{o.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{o.body}</p>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="prepare-heading" className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <h2 id="prepare-heading" className="text-2xl font-bold text-ink">{c.prepareTitle}</h2>
              <p className="mt-2 text-[15px] text-ink-2">{c.prepareLead}</p>
              <ol className="mt-5 space-y-3">
                {c.prepare.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3 rounded-xl bg-subtle px-4 py-3.5 text-[15px] leading-relaxed text-ink">
                    <span aria-hidden="true" dir="ltr" className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-pine-800 text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="text-2xl font-bold text-ink sm:text-3xl">{c.faqTitle}</h2>
              <div className="mt-5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
                {c.faqs.map((f, idx) => (
                  <details key={f.q} className="group" open={idx === 0}>
                    <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-semibold text-pine-950 marker:hidden hover:bg-pine-50 [&::-webkit-details-marker]:hidden">
                      <span>{f.q}</span>
                      <span aria-hidden="true" className="text-xl font-normal text-pine-700 transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-2">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <aside className="rounded-2xl border border-pine-100 bg-pine-50 p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-pine-700">{ui.otherGuideTitle}</p>
              <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-pine-950">{otherCopy.h1}</h2>
                  <p className="mt-1 line-clamp-2 max-w-xl text-sm leading-relaxed text-ink-2">{otherCopy.lead}</p>
                </div>
                <Link
                  href={`/${lang}/${otherSlug}`}
                  className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-pine-800 bg-white px-5 py-2.5 text-sm font-semibold text-pine-800 hover:bg-pine-50"
                >
                  {CONDITION_UI[lang].otherGuideCta}
                  <Arrow />
                </Link>
              </div>
            </aside>
          </div>

          {/* Sticky conversion / NAP rail */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
            <div className="on-dark rounded-3xl bg-pine-950 p-6 text-on-dark">
              <h2 className="text-xl font-bold">{c.ctaTitle}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-pine-100">{c.ctaBody}</p>
              <Link
                href={bookHref}
                className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-pine-950 hover:bg-pine-50"
              >
                {ui.bookCta}
                <Arrow />
              </Link>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${clinic.phoneHref}`}
                  onClick={() => trackEvent("call_tap", { locale: lang, location })}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/30 px-3 text-sm font-semibold text-on-dark hover:bg-white/10"
                >
                  <PhoneIcon className="h-4 w-4" />
                  {t.nav.callShort}
                </a>
                <a
                  href={whatsappUrl(c.whatsappPrefill)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent("whatsapp_tap", { locale: lang, location })}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-300/50 bg-emerald-500/15 px-3 text-sm font-semibold text-on-dark hover:bg-emerald-500/25"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {ui.whatsappCta}
                </a>
              </div>
              <a
                href={`tel:${clinic.phoneHref}`}
                onClick={() => trackEvent("call_tap", { locale: lang, location })}
                className="mt-4 inline-flex min-h-11 items-center text-base font-bold text-pine-100 hover:text-white"
              >
                <bdi dir="ltr" className="ltr-isolate">{clinic.phone}</bdi>
              </a>
            </div>

            <div className="rounded-3xl border border-line bg-white p-6">
              <h2 className="text-base font-bold text-pine-950">{t.hours.title}</h2>
              <p className="mt-2 text-sm font-semibold text-pine-800">{t.hours.daysSummary}</p>
              <table className="mt-3 w-full text-sm">
                <caption className="sr-only">{t.hours.daysSummary}</caption>
                <tbody>
                  {clinic.hours.map((h) => (
                    <tr key={h.day} className="border-b border-slate-100 last:border-0">
                      <th scope="row" className="py-2 text-start font-medium text-ink-2">{dayNames[lang][h.day]}</th>
                      <td className="py-2 text-end">
                        {h.open ? (
                          <bdi dir="ltr" className="ltr-isolate font-semibold text-pine-800">{h.open}–{h.close}</bdi>
                        ) : (
                          <span className="font-semibold text-ink-2">{t.hours.closed}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-sm leading-relaxed text-ink-2">{t.hours.addressValue}</p>
              <a
                href={clinic.mapsUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("directions_tap", { locale: lang, location })}
                className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-pine-700 underline underline-offset-4 hover:text-pine-900"
              >
                {t.hours.directions}
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={clinic.hospitalWebsite}
                target="_blank"
                rel="noreferrer"
                className="mt-1 flex min-h-11 items-center gap-1.5 text-sm font-medium text-pine-700 underline underline-offset-4"
              >
                <bdi dir="ltr" className="ltr-isolate">www.cmcph.net</bdi>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="rounded-2xl border border-seal/25 bg-seal-bg p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-seal">{t.qual.orcidSource}</p>
              <p dir="ltr" className="ltr-isolate mt-2 text-xs font-semibold leading-relaxed text-pine-950">
                {POST_NOMINALS.join(" · ")}
              </p>
              <a
                href={clinic.orcidUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-pine-800 underline underline-offset-4"
              >
                <bdi dir="ltr" className="ltr-isolate">ORCID {clinic.orcid}</bdi> ↗
              </a>
            </div>
          </aside>
        </div>
      </main>

      <footer className="on-dark border-t border-white/10 bg-pine-950 py-10 text-pine-100">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="max-w-2xl">
              <p className="text-base font-semibold text-on-dark">{clinic.doctor[lang]}</p>
              <p className="mt-1 text-sm">{t.brand.sealSub}</p>
              <p className="mt-4 text-sm leading-relaxed">{ui.disclaimerExtra}</p>
              <p className="mt-2 text-sm leading-relaxed">{t.footer.disclaimer}</p>
            </div>
            <div className="flex flex-wrap gap-2 text-sm">
              <Link href={`/${lang}`} className="inline-flex min-h-11 items-center rounded-xl border border-white/20 px-4 py-2 font-medium text-on-dark hover:bg-white/5">
                {ui.backHome}
              </Link>
              <Link href={`/${lang}/${otherSlug}`} className="inline-flex min-h-11 items-center rounded-xl border border-white/20 px-4 py-2 font-medium text-on-dark hover:bg-white/5">
                {otherCopy.h1}
              </Link>
            </div>
          </div>
          <p className="mt-8 border-t border-white/10 pt-5 text-sm">© {new Date().getFullYear()} · {t.footer.rights}</p>
        </div>
      </footer>

      {/* Sticky mobile conversion bar (>=48px targets) */}
      <div className="on-dark fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href={`tel:${clinic.phoneHref}`}
            onClick={() => trackEvent("call_tap", { locale: lang, location: "sticky_bar" })}
            className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-pine-800 px-2 text-sm font-semibold text-pine-800"
          >
            <PhoneIcon className="h-4 w-4" />
            {t.nav.callShort}
          </a>
          <a
            href={whatsappUrl(c.whatsappPrefill)}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("whatsapp_tap", { locale: lang, location: "sticky_bar" })}
            className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-emerald-700 px-2 text-sm font-semibold text-emerald-800"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {ui.whatsappCta}
          </a>
          <Link
            href={bookHref}
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-pine-800 px-2 text-sm font-semibold text-white"
          >
            {t.nav.book}
          </Link>
        </div>
      </div>
    </div>
  );
}
