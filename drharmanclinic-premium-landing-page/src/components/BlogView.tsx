"use client";

import Link from "next/link";
import { useEffect } from "react";
import { initAttribution, trackEvent } from "@/lib/analytics";
import { BLOG_POSTS, BLOG_UI, type BlogPost } from "@/lib/blog";
import { CLUSTERS } from "@/lib/clusters";
import { clinic, whatsappUrl } from "@/lib/clinic";
import { CONDITIONS } from "@/lib/conditions";
import { dict, isRtl, LANG_COOKIE, LANGS, type Lang } from "@/lib/i18n";
import { blogPostUrl, blogUrl, conditionUrl, specialtyUrl } from "@/lib/seo";
import { GUIDE_PARENT, SPECIALTIES, SPECIALTY_UI } from "@/lib/specialties";

function persistLangCookie(code: Lang) {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LANG_COOKIE}=${encodeURIComponent(code)}; path=/; max-age=31536000; samesite=lax${secure}`;
}

export default function BlogView({ lang, post }: { lang: Lang; post?: BlogPost }) {
  const t = dict[lang];
  const ui = BLOG_UI[lang];
  const rtl = isRtl(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    initAttribution(lang);
  }, [lang, rtl]);

  const header = (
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
          <nav aria-label={t.a11y.language} className="inline-flex overflow-hidden rounded-xl border border-line bg-white text-xs font-semibold">
            {LANGS.map((l) => {
              const active = l.code === lang;
              const href = post ? blogPostUrl(l.code, post.slug) : blogUrl(l.code);
              return (
                <Link
                  key={l.code}
                  href={href}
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
  );

  const footer = (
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
  );

  // ── Index ──
  if (!post) {
    return (
      <div dir={rtl ? "rtl" : "ltr"} className="text-ink">
        {header}
        <main id="blog-main">
          <section className="on-dark bg-gradient-to-br from-pine-950 via-pine-900 to-pine-800">
            <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-300">{ui.blog}</p>
              <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">{ui.title}</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-pine-100 sm:text-lg">{ui.lead}</p>
            </div>
          </section>
          <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              {BLOG_POSTS.map((b) => {
                const c = b[lang];
                return (
                  <Link
                    key={b.slug}
                    href={blogPostUrl(lang, b.slug)}
                    className="rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:border-orange-300 hover:shadow-md"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">
                      {ui.publishedLabel}: <bdi dir="ltr" className="ltr-isolate">{b.publishedOn}</bdi>
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-pine-950">{c.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">{c.dek}</p>
                    <p className="mt-4 text-sm font-semibold text-orange-700">{ui.readMore} →</p>
                  </Link>
                );
              })}
            </div>
          </section>
          <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-8">
            <h2 className="text-2xl font-bold text-pine-950">{ui.quickAnswers}</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {CLUSTERS.map((b) => {
                const c = b[lang];
                return (
                  <Link
                    key={b.slug}
                    href={blogPostUrl(lang, b.slug)}
                    className="rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:border-orange-300 hover:shadow-md"
                  >
                    <h3 className="text-lg font-bold text-pine-950">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">{c.dek}</p>
                    <p className="mt-3 text-sm font-semibold text-orange-700">{ui.readMore} →</p>
                  </Link>
                );
              })}
            </div>
          </section>
        </main>
        {footer}
      </div>
    );
  }

  // ── Post ──
  const c = post[lang];
  return (
    <div dir={rtl ? "rtl" : "ltr"} className="text-ink">
      {header}
      <main id="blog-main">
        <article>
          <header className="on-dark bg-gradient-to-br from-pine-950 via-pine-900 to-pine-800">
            <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-300">
                {ui.publishedLabel}: <bdi dir="ltr" className="ltr-isolate">{post.publishedOn}</bdi>
              </p>
              <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">{c.title}</h1>
              <p className="mt-5 text-base leading-relaxed text-pine-100 sm:text-lg">{c.dek}</p>
            </div>
          </header>

          <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
            {c.sections.map((sec) => (
              <section key={sec.h2} className="mb-10">
                <h2 className="text-2xl font-bold text-pine-950">{sec.h2}</h2>
                {sec.paras.map((para, i) => (
                  <p key={i} className="mt-4 text-base leading-relaxed text-ink-2">
                    {para}
                  </p>
                ))}
              </section>
            ))}

            <section className="mt-12 border-t border-line pt-8">
              <h2 className="text-2xl font-bold text-pine-950">{ui.faqTitle}</h2>
              <div className="mt-4 space-y-4">
                {c.faqs.map((f) => (
                  <details key={f.q} className="group rounded-2xl border border-line bg-white p-5">
                    <summary className="cursor-pointer list-none text-base font-semibold text-pine-900">{f.q}</summary>
                    <p className="mt-3 text-sm leading-relaxed text-ink-2">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="mt-12 rounded-2xl border border-line bg-pine-50/40 p-6">
              <h2 className="text-lg font-bold text-pine-950">{ui.relatedGuides}</h2>
              <div className="mt-3 flex flex-wrap gap-3">
                {c.guideLinks.map((g) => (
                  <Link
                    key={g}
                    href={conditionUrl(lang, g)}
                    className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold text-orange-700 transition hover:border-orange-300"
                  >
                    {CONDITIONS[g][lang].h1} →
                  </Link>
                ))}
                {c.guideLinks.slice(0, 1).map((g) => (
                  <Link
                    key={`p-${g}`}
                    href={specialtyUrl(lang, GUIDE_PARENT[g])}
                    className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold text-pine-800 transition hover:border-orange-300"
                  >
                    {SPECIALTY_UI[lang].partOf} {SPECIALTIES[GUIDE_PARENT[g]][lang].h1} →
                  </Link>
                ))}
              </div>
            </section>

            <section className="mt-12 rounded-2xl bg-pine-950 p-8 text-center">
              <h2 className="text-2xl font-bold text-white">{c.ctaTitle}</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-pine-100">{c.ctaBody}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href={`/${lang}#book`}
                  className="inline-flex min-h-11 items-center rounded-xl bg-orange-500 px-6 text-sm font-semibold text-white transition hover:bg-orange-600"
                  onClick={() => trackEvent("form_start", { form: "booking", locale: lang })}
                >
                  {ui.bookCta}
                </Link>
                <a
                  href={whatsappUrl(`Hello Dr. Harman, I read your article "${c.title}" and would like to ask a question.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-xl border border-white/30 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                  onClick={() => trackEvent("whatsapp_tap", { locale: lang, location: "condition_page" })}
                >
                  {SPECIALTY_UI[lang].whatsappCta}
                </a>
              </div>
              <p className="mx-auto mt-6 max-w-xl text-xs leading-relaxed text-pine-300">{c.disclaimer}</p>
            </section>
          </div>
        </article>
      </main>
      {footer}
    </div>
  );
}
