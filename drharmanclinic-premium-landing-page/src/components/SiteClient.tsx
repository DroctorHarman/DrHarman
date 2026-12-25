"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import HeroField from "@/components/HeroField";
import MotionBoot from "@/components/MotionBoot";
import { initAttribution, trackEvent } from "@/lib/analytics";
import { clinic, isClinicOpenOn, SPECIAL_HOURS, whatsappUrl } from "@/lib/clinic";
import { CONDITION_UI, isConditionSlug } from "@/lib/conditions";
import { HOME_FAQ } from "@/lib/home-faq";
import {
  dayNames,
  dict,
  isRtl,
  LANG_COOKIE,
  LANGS,
  type Lang,
} from "@/lib/i18n";
import {
  APPOINTMENTS,
  DEGREES,
  FELLOWSHIPS,
  MEMBERSHIPS,
  POST_NOMINALS,
  PUBLICATIONS,
  type CredentialItem,
  WLH_ALBUM_BATCH_23MAR,
  WLH_ALBUM_ENDOSCOPY,
} from "@/lib/qualifications";
import {
  ANY_TIME,
  getClinicStatus,
  isBookingServiceKey,
  isPastDate,
  normalizePhone,
  SERVICE_ORDER,
  TIME_SLOTS,
  todayInIraq,
  UNSURE_KEY,
  type BookingServiceKey,
  type ClinicStatus,
} from "@/lib/validation";

function Section({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24 ${className}`}>
      {children}
    </section>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flip-rtl inline-block ${className}`}>
      →
    </span>
  );
}

/** ZRD-style editorial heading: wraps a key word in an italic-serif accent span.
 *  Picks the final word; skips trailing EN function words ("for it." → accent
 *  "appointment"). Strings stay verbatim — only styling is split out. */
function accentize(text: string) {
  const trimmed = text.trimEnd();
  const words = [...trimmed.matchAll(/\S+/g)];
  if (words.length < 2) return trimmed;
  const weak = /^(it|the|an?|of|to|in|on|at|for|and|or|you|your|our|we|is|are|with)[.?!:,;]?$/i;
  let i = words.length - 1;
  while (i > 0 && weak.test(words[i][0])) i--;
  const chosen = words[i];
  const start = chosen.index ?? 0;
  return (
    <>
      {trimmed.slice(0, start)}
      <em className="accent-word">{chosen[0]}</em>
      {trimmed.slice(start + chosen[0].length)}
    </>
  );
}

function persistLangCookie(code: Lang) {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LANG_COOKIE}=${encodeURIComponent(code)}; path=/; max-age=31536000; samesite=lax${secure}`;
}

export default function SiteClient({ lang }: { lang: Lang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<BookingServiceKey | "">("");
  const bookingRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const t = dict[lang];
  const rtl = isRtl(lang);

  // Keep <html lang/dir> synced on client-side <Link> navigation between /en, /ku and /ar
  // (root layout does not remount during App Router param transitions).
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl(lang) ? "rtl" : "ltr";
    initAttribution(lang);
  }, [lang]);

  // Deep-link preselection from condition guides: /{lang}?service=gallbladder#book.
  // Read after hydration (rAF) so SSR HTML stays locale-only and no sync setState runs in an effect.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const raw = new URLSearchParams(window.location.search).get("service");
      if (raw && isBookingServiceKey(raw)) {
        setSelectedService(raw);
        if (window.location.hash === "#book") {
          // Privacy-safe: never send the selected service key to analytics.
          trackEvent("condition_select", { locale: lang });
        }
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [lang]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function chooseService(key: BookingServiceKey) {
    setSelectedService(key);
    setMenuOpen(false);
    trackEvent("condition_select", { locale: lang });
  }

  const navLinks = [
    { href: "#services", label: t.nav.services },
    { href: "#about", label: t.nav.about },
    { href: "#hours", label: t.nav.hours },
    { href: "#qualifications", label: t.nav.qualifications },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <div dir={rtl ? "rtl" : "ltr"} className="pb-safe-sticky text-ink">
      <MotionBoot />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-pine-800 focus:shadow-lg"
      >
        {t.a11y.skip}
      </a>

      {/* Emergency disclaimer — top of every page (compliance: not an emergency channel) */}
      <aside
        role="note"
        aria-label={t.book.emergency}
        className="border-b border-amber-200 bg-amber-50 text-amber-950"
      >
        <p className="mx-auto flex max-w-6xl items-start gap-2 px-5 py-2 text-xs leading-relaxed sm:px-8 sm:text-[13px]">
          <span aria-hidden="true" className="mt-0.5 shrink-0">⚠</span>
          <span>{t.book.emergency}</span>
        </p>
      </aside>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center gap-3 px-5 py-2 sm:px-8">
          <a href="#top" className="flex min-h-11 min-w-0 items-center gap-3">
            <span
              dir="ltr"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pine-800 font-mono text-xs font-bold tracking-wide text-white"
            >
              HSN
            </span>
            <span className="hidden min-w-0 text-sm font-semibold leading-tight text-pine-950 md:block">
              <span className="block truncate">{clinic.doctor[lang]}</span>
              <span className="block truncate text-xs font-normal text-ink-2">{t.brand.tagline}</span>
            </span>
          </a>

          <nav aria-label={t.a11y.openMenu} className="mx-auto hidden items-center gap-1 text-sm font-medium text-ink-2 lg:flex xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-3 transition-colors hover:bg-pine-50 hover:text-pine-800"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="ms-auto flex shrink-0 items-center gap-2 lg:ms-0">
            <LanguageSwitcher lang={lang} location="header" label={t.a11y.language} className="hidden xl:flex" />
            <a
              href="#book"
              className="hidden min-h-11 items-center rounded-xl bg-pine-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pine-900 sm:inline-flex"
            >
              {t.nav.book}
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              onClick={() => setMenuOpen((v) => !v)}
              className="tap-target inline-flex items-center justify-center rounded-xl border border-line bg-white text-pine-800 lg:hidden"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-nav" className="border-t border-line bg-white px-5 pb-6 pt-3 sm:px-8 lg:hidden">
            <nav className="mx-auto max-w-6xl">
              <ul className="divide-y divide-slate-100">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-12 items-center justify-between py-2 text-base font-semibold text-ink hover:text-pine-800"
                    >
                      {link.label}
                      <Arrow />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-col gap-3">
                <LanguageSwitcher lang={lang} location="mobile_menu" label={t.a11y.language} fullWidth />
                <div className="grid grid-cols-3 gap-2.5 sm:hidden">
                  <a
                    href={`tel:${clinic.phoneHref}`}
                    onClick={() => trackEvent("call_tap", { locale: lang, location: "mobile_menu" })}
                    className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-pine-800 px-2 text-sm font-semibold text-pine-800"
                  >
                    <PhoneIcon className="h-4 w-4" />
                    {t.nav.callShort}
                  </a>
                  <a
                    href={whatsappUrl(t.contact.whatsappPrefill)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent("whatsapp_tap", { locale: lang, location: "mobile_menu" })}
                    className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-emerald-700 px-2 text-sm font-semibold text-emerald-800"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    {t.contact.whatsapp}
                  </a>
                  <a
                    href="#book"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex min-h-12 items-center justify-center rounded-xl bg-pine-800 px-2 text-sm font-semibold text-white"
                  >
                    {t.nav.book}
                  </a>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="main">
        {/* Hero — deep-pine panel + real verified portrait & credential seal */}
        <div id="top" className="on-dark relative overflow-hidden bg-gradient-to-br from-pine-950 via-pine-900 to-pine-800">
          <HeroField />
          <div aria-hidden="true" className="pointer-events-none absolute -end-24 -top-24 h-80 w-80 rounded-full bg-pine-500/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 sm:py-18 lg:grid-cols-12 lg:items-center lg:py-20">
            <div data-hero-copy className="lg:col-span-7">
              <p className="inline-flex items-center rounded-full border border-pine-100/30 bg-white/5 px-4 py-2 text-sm font-medium text-pine-100">
                {t.hero.badge}
              </p>
              <div>
                <h1 className="display mt-6 text-4xl leading-[1.08] text-on-dark sm:text-6xl sm:leading-[1.05]">
                  {accentize(t.hero.title)}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-on-dark-2 sm:text-lg">{t.hero.subtitle}</p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                <a
                  href="#book"
                  className="col-span-2 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-pine-950 shadow-lg shadow-black/10 transition-colors hover:bg-pine-50 sm:col-span-1"
                >
                  {t.hero.cta}
                  <Arrow />
                </a>
                <a
                  href={`tel:${clinic.phoneHref}`}
                  onClick={() => trackEvent("call_tap", { locale: lang, location: "hero" })}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-white/35 px-4 py-3 text-base font-semibold text-on-dark transition-colors hover:bg-white/10 sm:px-5"
                >
                  <PhoneIcon />
                  <span>{t.hero.call}</span>
                </a>
                <a
                  href={whatsappUrl(t.contact.whatsappPrefill)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent("whatsapp_tap", { locale: lang, location: "hero" })}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-emerald-300/50 bg-emerald-500/15 px-4 py-3 text-base font-semibold text-on-dark transition-colors hover:bg-emerald-500/25 sm:px-5"
                >
                  <WhatsAppIcon />
                  <span>{t.contact.whatsapp}</span>
                </a>
              </div>
              <div className="mt-4 space-y-1.5 text-sm text-on-dark-2">
                <p>{t.hero.hoursLine}</p>
                <a href={`tel:${clinic.phoneHref}`} onClick={() => trackEvent("call_tap", { locale: lang, location: "hero" })} className="inline-flex min-h-11 items-center font-semibold text-pine-100 underline-offset-4 hover:underline">
                  <bdi dir="ltr" className="ltr-isolate">{clinic.phone}</bdi>
                </a>
              </div>

              <dl className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-3">
                {[
                  [t.hero.stat1, t.hero.stat1label],
                  [t.hero.stat2, t.hero.stat2label],
                  [t.hero.stat3, t.hero.stat3label],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/15 bg-white/5 p-3.5 sm:p-4">
                    <dt dir="ltr" className="ltr-isolate text-xl font-bold text-pine-100 sm:text-2xl">
                      {value}
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-on-dark-2 sm:text-sm">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div data-hero-portrait className="lg:col-span-5">
              <figure className="mx-auto w-full max-w-[340px] sm:max-w-[360px]">
                <div className="relative rounded-t-[10.5rem] rounded-b-3xl border border-white/25 bg-white/10 p-2 shadow-2xl shadow-black/25">
                  <Image
                    src={clinic.portrait}
                    alt={t.hero.portraitAlt}
                    width={592}
                    height={980}
                    priority
                    sizes="(max-width: 640px) 340px, 360px"
                    className="h-auto w-full rounded-t-[9.75rem] rounded-b-2xl object-cover"
                  />
                </div>
                <figcaption className="mt-4 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 text-center">
                  <p dir="ltr" className="ltr-isolate block text-sm font-bold text-seal-bg">
                    {t.brand.sealTitle}
                  </p>
                  <p className="mt-1 text-sm text-on-dark-2">{t.brand.sealSub}</p>
                  <a
                    href="#qualifications"
                    className="mt-1.5 inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-pine-100 underline decoration-pine-100/50 underline-offset-4 hover:text-white"
                  >
                    {t.qual.viewAll}
                    <Arrow />
                  </a>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Credential strip — ZRD "built for the tools" band, surgical edition */}
        <div className="border-b border-line bg-white">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-8 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-3">
              <bdi dir="ltr" className="ltr-isolate">Board-certified · Fellowship-trained</bdi>
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-2.5">
              {POST_NOMINALS.map((p) => (
                <li
                  key={p}
                  dir="ltr"
                  className="ltr-isolate rounded-full border border-line bg-subtle px-4 py-2 text-sm font-semibold tracking-wide text-pine-900"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Services FIRST — answer "Can he treat my problem?" before the long CV */}
        <ServicesSection lang={lang} onSelect={chooseService} selected={selectedService} />

        {/* Endoscopy deep-dive — OGD & colonoscopy (his ruled Sorani terms) + WLH verification links */}
        <EndoscopySection lang={lang} />

        {/* About — broken clinic.jpg replaced with verified CMC appointment summary */}
        <Section id="about">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="rounded-3xl border border-pine-100 bg-pine-50 p-6 sm:p-8">
              <p className="eyebrow text-sm font-semibold uppercase tracking-widest text-pine-700">{t.qual.appointments}</p>
              <ul className="mt-5 space-y-5">
                {APPOINTMENTS.map((a) => (
                  <li key={`${a.role.en}-${a.start}`} className="border-b border-pine-100 pb-5 last:border-0 last:pb-0">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="font-semibold text-pine-950">{a.role[lang]}</p>
                      <PeriodBadge start={a.start} end={a.end} presentLabel={t.qual.present} />
                    </div>
                    <p className="mt-1 text-sm text-ink-2">{a.org[lang]}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-ink-2">
                <a href={clinic.orcidUrl} target="_blank" rel="noreferrer" className="font-medium text-pine-700 underline underline-offset-4">
                  {t.qual.orcidSource} <bdi dir="ltr" className="ltr-isolate">0009-0005-2460-2297</bdi> ↗
                </a>
              </p>
            </div>

            <div>
              <p className="eyebrow text-sm font-semibold uppercase tracking-widest text-pine-700">{t.about.title}</p>
              <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">{accentize(t.about.lead)}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {POST_NOMINALS.map((p) => (
                  <li
                    key={p}
                    dir="ltr"
                    className="ltr-isolate rounded-full border border-pine-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-pine-800"
                  >
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-5 leading-relaxed text-ink-2">{t.about.body}</p>
              <ul className="mt-6 space-y-3">
                {t.about.creds.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-ink">
                    <span aria-hidden="true" className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pine-100 text-xs text-pine-800">
                      ✓
                    </span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <a
                  href="#qualifications"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-pine-800 px-5 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-pine-900"
                >
                  {t.qual.viewAll}
                  <Arrow />
                </a>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-sm">
                <ExternalPill href={clinic.orcidUrl} label={`ORCID ${clinic.orcid}`} ltr />
                <ExternalPill href={clinic.instagramUrl} label={`Instagram @${clinic.instagram}`} ltr />
                <ExternalPill href={clinic.facebookUrl} label="Facebook" />
              </div>
            </div>
          </div>
        </Section>

        {/* Editorial band — surgical precision still life (ZRD cover-image rhythm) */}
        <div className="mx-auto w-full max-w-6xl px-5 pb-2 sm:px-8">
          <figure className="overflow-hidden rounded-3xl border border-line">
            <Image
              src="/images/surgical-instruments.jpg"
              alt=""
              aria-hidden="true"
              width={2400}
              height={1024}
              className="h-48 w-full object-cover sm:h-64 lg:h-72"
            />
          </figure>
        </div>

        {/* Hours & Location */}
        <div className="border-y border-line bg-subtle">
          <HoursSection lang={lang} />
        </div>

        {/* Booking + Contact */}
        <Section id="book">
          <div className="grid items-start gap-8 lg:grid-cols-5">
            <div ref={bookingRef} data-booking-card className="lg:col-span-3">
              <BookingForm
                lang={lang}
                selectedService={selectedService}
                onServiceChange={setSelectedService}
              />
            </div>
            <div id="contact" className="scroll-mt-24 lg:col-span-2">
              <ContactForm lang={lang} />
            </div>
          </div>
        </Section>

        {/* FAQ (educational, symptom-level — mirrors FAQPage JSON-LD) */}
        <div className="border-t border-line bg-subtle">
          <FaqSection lang={lang} />
        </div>

        {/* Full ORCID CV retained below the conversion path */}
        <div className="border-t border-line bg-white">
          <QualificationsSection lang={lang} />
        </div>
      </main>

      <footer className="on-dark bg-pine-950 py-12 text-on-dark-2">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="display text-xl text-on-dark">{accentize(clinic.doctor[lang])}</p>
              <p dir="ltr" className="ltr-isolate mt-2 block text-sm text-pine-100">
                {POST_NOMINALS.join(" · ")}
              </p>
              <p className="mt-3 text-sm leading-relaxed">{t.hours.addressValue}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-on-dark">{t.hours.title}</p>
              <p className="mt-3 text-sm">{t.hours.daysSummary}</p>
              <a
                href={`tel:${clinic.phoneHref}`}
                onClick={() => trackEvent("call_tap", { locale: lang, location: "footer" })}
                className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-on-dark hover:text-pine-100"
              >
                <PhoneIcon />
                <bdi dir="ltr" className="ltr-isolate">{clinic.phone}</bdi>
              </a>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link href={`/${lang}/gallbladder`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {t.services.items.gallbladder.title}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/bariatric`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {t.services.items.bariatric.title}
                  </Link>
                  <Link href={`/${lang}/colorectal`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {t.services.items.colorectal.title}
                  </Link>
                  <Link href={`/${lang}/hernia`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {t.services.items.hernia.title}
                  </Link>
                  <Link href={`/${lang}/hpb`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {t.services.items.hpb.title}
                  </Link>
                  <Link href={`/${lang}/hiatal-hernia`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {CONDITION_UI[lang].hiatalGuideLabel}
                  </Link>
                  <Link href={`/${lang}/gi`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {t.services.items.gi.title}
                  </Link>
                  <Link href={`/${lang}/thyroid`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {t.services.items.thyroid.title}
                  </Link>
                  <Link href={`/${lang}/breast`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {t.services.items.breast.title}
                  </Link>
                  <Link href={`/${lang}/laparoscopy`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {t.services.items.laparoscopy.title}
                  </Link>
                  <Link href={`/${lang}/wounds`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {t.services.items.wounds.title}
                  </Link>
                  <Link href={`/${lang}/skin`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                    {t.services.items.skin.title}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <LanguageSwitcher lang={lang} location="footer" label={t.a11y.language} dark />
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <Link href={`/${lang}/publications`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                  {lang === "ku" ? "بڵاوکردنەوەکان" : lang === "ar" ? "المنشورات" : "Publications"}
                </Link>
                <Link href={`/${lang}/privacy`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                  {lang === "ku" ? "تایبەتمەندی" : lang === "ar" ? "الخصوصية" : "Privacy"}
                </Link>
                <Link href={`/${lang}/consent`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-dark hover:underline">
                  {lang === "ku" ? "رێژە" : lang === "ar" ? "الموافقة" : "Consent"}
                </Link>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-sm">
                <ExternalPill href={whatsappUrl(t.contact.whatsappPrefill)} label={t.contact.whatsapp} dark onClick={() => trackEvent("whatsapp_tap", { locale: lang, location: "footer" })} />
                <ExternalPill href={clinic.googleBusinessUrl} label={t.contact.google} dark onClick={() => trackEvent("google_profile_tap", { locale: lang, location: "footer" })} />
                <ExternalPill href={clinic.orcidUrl} label={`ORCID ${clinic.orcid}`} dark ltr />
                <ExternalPill href={clinic.instagramUrl} label={`@${clinic.instagram}`} dark ltr />
                <ExternalPill href={clinic.facebookUrl} label="Facebook" dark />
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 text-sm leading-relaxed">
            <p>{t.footer.disclaimer}</p>
            <p className="mt-2">© {new Date().getFullYear()} · {t.footer.rights}</p>
          </div>
        </div>
      </footer>

      <StickyMobileCta lang={lang} bookingRef={bookingRef} />
    </div>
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

function LanguageSwitcher({
  lang,
  label,
  location,
  className = "",
  fullWidth = false,
  dark = false,
}: {
  lang: Lang;
  label: string;
  location: "header" | "mobile_menu" | "footer";
  className?: string;
  fullWidth?: boolean;
  dark?: boolean;
}) {
  return (
    <nav aria-label={label}>
      <p className={`mb-1.5 text-xs font-semibold ${dark ? "text-on-dark-2" : "sr-only"}`}>{label}</p>
      <div
        className={`${fullWidth ? "grid grid-cols-3" : "inline-flex"} overflow-hidden rounded-xl border ${
          dark ? "border-white/20" : "border-line bg-white"
        } text-xs font-semibold ${className}`}
      >
        {LANGS.map((l) => {
          const active = lang === l.code;
          return (
            <Link
              key={l.code}
              href={`/${l.code}`}
              hrefLang={l.code}
              lang={l.code}
              dir={isRtl(l.code) ? "rtl" : "ltr"}
              aria-current={active ? "page" : undefined}
              onClick={() => {
                persistLangCookie(l.code);
                if (!active) trackEvent("language_switch", { from: lang, to: l.code, location });
              }}
              className={`tap-target inline-flex items-center justify-center px-3 transition-colors ${
                active
                  ? dark
                    ? "bg-white text-pine-950"
                    : "bg-pine-800 text-white"
                  : dark
                    ? "text-on-dark hover:bg-white/10"
                    : "text-ink-2 hover:bg-pine-50 hover:text-pine-800"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function ExternalPill({
  href,
  label,
  dark = false,
  ltr = false,
  onClick,
}: {
  href: string;
  label: string;
  dark?: boolean;
  ltr?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl border px-4 py-2 font-medium transition-colors ${
        dark
          ? "border-white/20 text-on-dark hover:border-pine-100 hover:bg-white/5"
          : "border-line bg-white text-ink-2 hover:border-pine-500 hover:text-pine-800"
      }`}
    >
      {ltr ? (
        <bdi dir="ltr" className="ltr-isolate">
          {label}
        </bdi>
      ) : (
        label
      )}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function ServicesSection({
  lang,
  onSelect,
  selected,
}: {
  lang: Lang;
  onSelect: (key: BookingServiceKey) => void;
  selected: BookingServiceKey | "";
}) {
  const t = dict[lang];
  const [showAll, setShowAll] = useState(false);
  const serviceList = useMemo(
    () => SERVICE_ORDER.map((key) => ({ key, ...t.services.items[key] })),
    [t],
  );

  return (
    <div className="border-b border-line bg-white">
      <Section id="services">
        <p data-reveal className="eyebrow text-sm font-semibold uppercase tracking-widest text-pine-700">{t.services.title}</p>
        <h2 data-reveal style={{ "--reveal-i": 1 } as React.CSSProperties} className="display mt-3 max-w-3xl text-4xl text-ink sm:text-5xl">{accentize(t.services.lead)}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceList.map((s, idx) => {
            const isSelected = selected === s.key;
            const guideSlug = isConditionSlug(s.key) ? s.key : null;
            return (
              <article
                key={s.key}
                data-reveal
                style={{ "--reveal-i": idx % 3 } as React.CSSProperties}
                className={`group card-lift flex h-full flex-col rounded-2xl border bg-white p-6 transition-colors hover:border-pine-500 hover:bg-pine-50/50 ${
                  isSelected ? "border-pine-700 ring-2 ring-pine-100" : "border-line"
                } ${!showAll && idx >= 6 ? "hidden sm:flex" : "flex"}`}
              >
                <h3 className="text-lg font-semibold text-ink group-hover:text-pine-800">{accentize(s.title)}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-2">{s.desc}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a
                    href="#book"
                    onClick={() => onSelect(s.key)}
                    aria-label={`${s.title} — ${t.services.cardCta}`}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-pine-700 underline-offset-4 hover:text-pine-900 hover:underline"
                  >
                    {t.services.cardCta}
                    <Arrow />
                  </a>
                  {guideSlug && (
                    <Link
                      href={`/${lang}/${guideSlug}`}
                      className="inline-flex min-h-11 items-center text-sm font-semibold text-pine-800 underline decoration-pine-100 underline-offset-4 hover:text-pine-950"
                    >
                      {CONDITION_UI[lang].readGuide}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-4 sm:hidden">
          <button
            type="button"
            onClick={() =>
              setShowAll((v) => {
                trackEvent("services_expand", { locale: lang, expanded: !v });
                return !v;
              })
            }
            aria-expanded={showAll}
            className="min-h-12 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm font-semibold text-pine-800"
          >
            {showAll ? t.services.showLess : t.services.showMore}
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-pine-100 bg-pine-50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-pine-950">{accentize(t.services.unsureTitle)}</h3>
            <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-ink-2">{t.services.unsureBody}</p>
          </div>
          <a
            href="#book"
            onClick={() => onSelect(UNSURE_KEY)}
            className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl bg-pine-800 px-5 py-3 text-sm font-semibold text-white hover:bg-pine-900"
          >
            {t.nav.bookLong}
            <Arrow />
          </a>
        </div>
      </Section>
    </div>
  );
}

function FaqSection({ lang }: { lang: Lang }) {
  const copy = HOME_FAQ[lang];
  return (
    <Section id="faq">
      <p className="eyebrow text-sm font-semibold uppercase tracking-widest text-pine-700">
        {copy.eyebrow}
      </p>
      <h2 className="display mt-3 max-w-2xl text-4xl text-ink">{accentize(copy.heading)}</h2>
      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        {copy.items.map((item) => (
          <div key={item.q} className="card-lift rounded-2xl border border-line bg-white p-5 sm:p-6">
            <dt className="text-base font-semibold text-ink">{item.q}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-ink-2">{item.a}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function HoursSection({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [status, setStatus] = useState<ClinicStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getClinicStatus());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const statusText = status
    ? status.isOpen
      ? t.hours.openNow
      : t.hours.closedNext.replace("{day}", dayNames[lang][status.nextDayKey])
    : null;

  return (
    <Section id="hours">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-sm font-semibold uppercase tracking-widest text-pine-700">{t.hours.title}</p>
          <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">{accentize(t.hours.lead)}</h2>
          <p className="mt-3 text-base font-semibold text-pine-800">{t.hours.daysSummary}</p>
          <p className="mt-1 text-sm text-ink-2">{t.hours.timezone}</p>

          {statusText && (
            <p
              className={`mt-5 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold ${
                status?.isOpen ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200" : "bg-white text-ink-2 ring-1 ring-line"
              }`}
            >
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${status?.isOpen ? "bg-emerald-600" : "bg-slate-500"}`} />
              {statusText}
            </p>
          )}

          <table className="mt-6 w-full overflow-hidden rounded-2xl border border-line bg-white text-sm">
            <caption className="sr-only">{t.hours.daysSummary}</caption>
            <tbody>
              {clinic.hours.map((h) => (
                <tr key={h.day} className="border-b border-slate-100 last:border-0">
                  <th scope="row" className="px-5 py-3.5 text-start font-semibold text-ink">
                    {dayNames[lang][h.day]}
                  </th>
                  <td className="px-5 py-3.5 text-end">
                    {h.open ? (
                      <bdi dir="ltr" className="ltr-isolate font-semibold text-pine-800">
                        {h.open} – {h.close}
                      </bdi>
                    ) : (
                      <span className="font-semibold text-ink-2">{t.hours.closed}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {SPECIAL_HOURS.length > 0 && (
            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm">
              <p className="font-semibold text-amber-900">{t.hours.special}</p>
              {SPECIAL_HOURS.map((s) => (
                <p key={`${s.validFrom}-${s.validThrough}`} className="mt-1.5 text-ink">
                  {s.label[lang]} ·{" "}
                  <bdi dir="ltr" className="ltr-isolate font-semibold">
                    {s.validFrom} → {s.validThrough}
                  </bdi>{" "}
                  ·{" "}
                  {s.opens && s.closes ? (
                    <bdi dir="ltr" className="ltr-isolate font-semibold text-pine-800">
                      {s.opens} – {s.closes}
                    </bdi>
                  ) : (
                    <span className="font-semibold text-ink-2">{t.hours.closed}</span>
                  )}
                  {s.days
                    ? ` (${s.days.map((d) => dayNames[lang][d]).join(lang === "en" ? ", " : "، ")})`
                    : ""}
                </p>
              ))}
            </div>
          )}
        </div>

        <div className="on-dark flex flex-col justify-between rounded-3xl bg-pine-950 p-7 text-on-dark sm:p-8">
          <div>
            <h3 className="text-xl font-semibold">{t.hours.address}</h3>
            <p className="mt-3 leading-relaxed text-on-dark-2">{t.hours.addressValue}</p>
            <a
              href={clinic.hospitalWebsite}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-pine-100 underline underline-offset-4 hover:text-white"
            >
              <bdi dir="ltr" className="ltr-isolate">www.cmcph.net</bdi>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={`tel:${clinic.phoneHref}`}
              onClick={() => trackEvent("call_tap", { locale: lang, location: "hours" })}
              className="mt-6 inline-flex min-h-11 items-center gap-3 text-2xl font-bold tracking-wide text-on-dark hover:text-pine-100"
            >
              <PhoneIcon />
              <bdi dir="ltr" className="ltr-isolate">{clinic.phone}</bdi>
            </a>
          </div>
          <a
            href={clinic.mapsUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("directions_tap", { locale: lang, location: "hours" })}
            className="mt-8 inline-flex min-h-[52px] w-fit items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-pine-950 transition-colors hover:bg-pine-50"
          >
            {t.hours.directions}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </Section>
  );
}

function PeriodBadge({ start, end, presentLabel }: { start: string; end: string | "present"; presentLabel: string }) {
  const label = start === end ? start : `${start} – ${end === "present" ? presentLabel : end}`;
  return (
    <span dir="ltr" className="ltr-isolate inline-flex shrink-0 items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
      {label}
    </span>
  );
}

function CredentialCard({ item, lang }: { item: CredentialItem; lang: Lang }) {
  const t = dict[lang];
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition-colors hover:border-pine-500">
      <div className="flex flex-wrap items-center gap-2">
        <span dir="ltr" className="ltr-isolate rounded-lg bg-pine-50 px-2.5 py-1 font-mono text-xs font-bold text-pine-800">
          {item.abbr}
        </span>
        <PeriodBadge start={item.start} end={item.end} presentLabel={t.qual.present} />
        {item.inProgress && (
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
            {t.qual.inProgress}
          </span>
        )}
      </div>
      <h4 className="mt-4 text-base font-semibold leading-snug text-ink">{item.title[lang]}</h4>
      <p className="mt-2 text-sm leading-relaxed text-ink">{item.org[lang]}</p>
      <p className="mt-1 text-sm text-ink-2">{item.location[lang]}</p>
      {item.note && <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-relaxed text-ink-2">{item.note[lang]}</p>}
      {item.verifyUrls && item.verifyUrls.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
          {item.verifyUrls.map((v) => (
            <a
              key={v.url}
              href={v.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-pine-200 bg-pine-50 px-3 py-1.5 text-xs font-semibold text-pine-800 hover:border-pine-400 hover:bg-pine-100"
            >
              {v.label === "endo" ? t.qual.wlhLinkEndo : t.qual.wlhLinkBatch}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

function EndoscopySection({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const d = t.endo;
  return (
    <Section id="endoscopy">
      <div className="max-w-3xl">
        <h2 className="display text-4xl text-ink sm:text-5xl">{accentize(d.title)}</h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-2">{d.lead}</p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <article data-reveal className="card-lift rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h3 className="text-xl font-bold text-ink">{d.ogdTitle}</h3>
          <p className="mt-1 text-sm font-medium text-pine-700">{d.ogdAlt}</p>
          <p className="mt-4 text-base leading-relaxed text-ink-2">{d.ogdBody}</p>
        </article>
        <article data-reveal style={{ "--reveal-i": 1 } as React.CSSProperties} className="card-lift rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h3 className="text-xl font-bold text-ink">{d.colTitle}</h3>
          <p className="mt-1 text-sm font-medium text-pine-700">{d.colAlt}</p>
          <p className="mt-4 text-base leading-relaxed text-ink-2">{d.colBody}</p>
        </article>
      </div>
      <div className="mt-10 rounded-2xl border border-pine-100 bg-pine-50 p-6 sm:p-7">
        <p className="text-base font-semibold text-pine-950">{t.qual.wlhTitle}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <ExternalPill href={WLH_ALBUM_ENDOSCOPY} label={t.qual.wlhLinkEndo} />
          <ExternalPill href={WLH_ALBUM_BATCH_23MAR} label={t.qual.wlhLinkBatch} />
        </div>
      </div>
    </Section>
  );
}

function QualificationsSection({ lang }: { lang: Lang }) {
  const t = dict[lang];

  return (
    <Section id="qualifications">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="eyebrow text-sm font-semibold uppercase tracking-widest text-pine-700">{t.qual.title}</p>
          <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">{accentize(t.qual.lead)}</h2>
        </div>
        <ExternalPill href={clinic.orcidUrl} label={`ORCID ${clinic.orcid}`} ltr />
      </div>

      <div className="mt-12">
        <h3 className="text-xl font-bold text-ink">{t.qual.degrees}</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {DEGREES.map((item) => (
            <CredentialCard key={item.abbr} item={item} lang={lang} />
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-xl font-bold text-ink">{t.qual.fellowships}</h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FELLOWSHIPS.map((item) => (
            <CredentialCard key={item.abbr} item={item} lang={lang} />
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h3 className="text-xl font-bold text-ink">{t.qual.memberships}</h3>
          <ul className="mt-4 divide-y divide-slate-100">
            {MEMBERSHIPS.map((m) => (
              <li key={m.org.en} className="flex flex-col gap-2 py-4 first:pt-1 last:pb-0 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-semibold text-ink">{m.org[lang]}</p>
                  <p className="mt-0.5 text-sm text-ink-2">
                    {m.role[lang]} · {m.location[lang]}
                  </p>
                </div>
                <PeriodBadge start={m.start} end={m.end} presentLabel={t.qual.present} />
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h3 className="text-xl font-bold text-ink">{t.qual.appointments}</h3>
          <ul className="mt-4 divide-y divide-slate-100">
            {APPOINTMENTS.map((a) => (
              <li key={`${a.role.en}-${a.start}`} className="flex flex-col gap-2 py-4 first:pt-1 last:pb-0 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-semibold text-ink">{a.role[lang]}</p>
                  <p className="mt-0.5 text-sm text-ink-2">{a.org[lang]}</p>
                  <p className="text-sm text-ink-2">{a.location[lang]}</p>
                </div>
                <PeriodBadge start={a.start} end={a.end} presentLabel={t.qual.present} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-pine-100 bg-pine-50 p-6 sm:p-7">
        <p className="eyebrow text-sm font-semibold uppercase tracking-widest text-pine-700">{t.qual.publication}</p>
        <div className="mt-3 flex flex-col gap-6">
          {PUBLICATIONS.map((p) => (
            <div key={p.doi} dir="ltr" className="flex flex-col gap-5 text-left lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h4 className="max-w-3xl text-base font-semibold leading-relaxed text-ink">{p.title}</h4>
                <p className="mt-2 text-sm text-ink-2">{p.authors}</p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {p.journal} · {p.year} · DOI: {p.doi}
                </p>
              </div>
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] w-fit shrink-0 items-center gap-2 rounded-xl bg-pine-800 px-5 py-3 text-sm font-semibold text-white hover:bg-pine-900"
              >
                {t.qual.readArticle}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function inputClass(invalid = false) {
  return `min-h-[52px] w-full rounded-xl border bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-slate-500 focus:ring-2 focus:ring-pine-100 ${
    invalid ? "border-red-700 focus:border-red-700" : "border-line-input focus:border-pine-700"
  }`;
}

function Label({ htmlFor, children, required, requiredText, optionalText }: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
  requiredText?: string;
  optionalText?: string;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 flex flex-wrap items-center gap-2 text-[15px] font-semibold text-ink">
      <span>{children}</span>
      {required ? (
        <span className="text-xs font-medium text-ink-2">({requiredText})</span>
      ) : optionalText ? (
        <span className="text-xs font-medium text-ink-2">({optionalText})</span>
      ) : null}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700">
      <span aria-hidden="true">⚠</span>
      <span>{message}</span>
    </p>
  );
}

function Honeypot({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -start-[9999px] top-0 h-px w-px overflow-hidden">
      <label htmlFor={id}>Website</label>
      <input
        id={id}
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

type BookingFields = {
  fullName: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  consent: boolean;
  website: string;
};

type Confirmation = {
  reference: string | null;
  firstName: string;
  fullName: string;
  phone: string;
  serviceKey: BookingServiceKey;
  preferredDate: string;
  preferredTime: string;
};

function BookingForm({
  lang,
  selectedService,
  onServiceChange,
}: {
  lang: Lang;
  selectedService: BookingServiceKey | "";
  onServiceChange: (key: BookingServiceKey | "") => void;
}) {
  const t = dict[lang];
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<BookingFields>({
    fullName: "",
    phone: "",
    preferredDate: "",
    preferredTime: ANY_TIME,
    notes: "",
    consent: false,
    website: "",
  });
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const startedAt = useRef<number>(0);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const formStarted = useRef(false);

  function onFormFocus() {
    if (formStarted.current) return;
    formStarted.current = true;
    trackEvent("form_start", { form: "booking", locale: lang });
  }

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function focusField(name: string) {
    if (name === "fullName") nameRef.current?.focus();
    else if (name === "phone") phoneRef.current?.focus();
    else if (name === "service") serviceRef.current?.focus();
    else if (name === "preferredDate") dateRef.current?.focus();
    else if (name === "consent") consentRef.current?.focus();
  }

  useEffect(() => {
    if (state === "done") successHeadingRef.current?.focus();
  }, [state]);

  const minDate = todayInIraq();
  const update = <K extends keyof BookingFields>(key: K, value: BookingFields[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    if (formError) setFormError("");
  };

  function validate(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) errors.fullName = t.book.nameRequired;
    if (!form.phone.trim()) errors.phone = t.book.phoneRequired;
    else if (!normalizePhone(form.phone)) errors.phone = t.book.phoneInvalid;
    if (!selectedService) errors.service = t.book.serviceRequired;
    if (form.preferredDate) {
      if (isPastDate(form.preferredDate)) errors.preferredDate = t.book.pastDate;
      else if (!isClinicOpenOn(form.preferredDate)) errors.preferredDate = t.book.closedDay;
    }
    if (!form.consent) errors.consent = t.book.consentRequired;
    return errors;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    const errors = validate();
    setFieldErrors(errors);
    setFormError("");
    const firstError = Object.keys(errors)[0];
    if (firstError) {
      trackEvent("booking_error", { locale: lang, code: `validation_${firstError}` });
      focusField(firstError);
      return;
    }
    if (!selectedService) return;

    if (startedAt.current === 0) startedAt.current = Date.now() - 10_000;
    setState("sending");
    trackEvent("booking_submit", { locale: lang });
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          phone: form.phone,
          serviceKey: selectedService,
          preferredDate: form.preferredDate,
          preferredTime: form.preferredTime,
          notes: form.notes,
          consent: form.consent,
          website: form.website,
          startedAt: startedAt.current,
          language: lang,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; reference?: string | null; error?: string; summary?: { phone?: string } }
        | null;

      if (!res.ok) {
        trackEvent("booking_error", { locale: lang, code: data?.error ?? `http_${res.status}` });
        if (data?.error === "closed_day") {
          setFieldErrors({ preferredDate: t.book.closedDay });
          focusField("preferredDate");
        } else if (data?.error === "past_date") {
          setFieldErrors({ preferredDate: t.book.pastDate });
          focusField("preferredDate");
        } else if (data?.error === "invalid_date") {
          setFieldErrors({ preferredDate: t.book.dateTooFar });
          focusField("preferredDate");
        } else if (data?.error === "invalid_phone") {
          setFieldErrors({ phone: t.book.phoneInvalid });
          focusField("phone");
        } else if (data?.error === "consent_required") {
          setFieldErrors({ consent: t.book.consentRequired });
          focusField("consent");
        } else if (data?.error === "rate_limited") {
          setFormError(t.book.rateLimited);
        } else {
          setFormError(t.book.error);
        }
        setState("idle");
        return;
      }

      setConfirmation({
        reference: data?.reference ?? null,
        firstName: form.fullName.trim().split(/\s+/)[0] ?? "",
        fullName: form.fullName.trim(),
        phone: data?.summary?.phone ?? normalizePhone(form.phone) ?? form.phone,
        serviceKey: selectedService,
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
      });
      setState("done");
      trackEvent("booking_success", { locale: lang, has_reference: Boolean(data?.reference) });
      setForm({ fullName: "", phone: "", preferredDate: "", preferredTime: ANY_TIME, notes: "", consent: false, website: "" });
      onServiceChange("");
    } catch {
      trackEvent("booking_error", { locale: lang, code: "network_error" });
      setFormError(t.book.error);
      setState("idle");
    }
  }

  function resetForm() {
    startedAt.current = Date.now();
    formStarted.current = false;
    setFormError("");
    setFieldErrors({});
    setState("idle");
  }

  const serviceLabel = confirmation
    ? confirmation.serviceKey === UNSURE_KEY
      ? t.book.unsureOption
      : t.services.items[confirmation.serviceKey].title
    : "";

  return (
    <div className="relative rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <p className="eyebrow text-sm font-semibold uppercase tracking-widest text-pine-700">{t.book.title}</p>
      <h2 className="display mt-2 text-3xl leading-snug text-ink sm:text-4xl">{accentize(t.book.lead)}</h2>

      {state === "done" && confirmation ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
          <h3 ref={successHeadingRef} tabIndex={-1} role="status" className="text-lg font-bold outline-none">
            ✓ {t.book.successTitle.replace("{name}", confirmation.firstName ? ` ${confirmation.firstName}` : "")}
          </h3>
          {confirmation.reference && (
            <p className="mt-2 text-sm font-semibold">
              {t.book.successRef}: <bdi dir="ltr" className="ltr-isolate">{confirmation.reference}</bdi>
            </p>
          )}
          <p className="mt-3 text-[15px] leading-relaxed">{t.book.success}</p>
          <dl className="mt-4 space-y-1.5 border-t border-emerald-200 pt-4 text-sm">
            <div className="flex flex-wrap gap-2">
              <dt className="font-semibold">{t.book.service}:</dt>
              <dd>{serviceLabel}</dd>
            </div>
            <div className="flex flex-wrap gap-2">
              <dt className="font-semibold">{t.book.phone}:</dt>
              <dd><bdi dir="ltr" className="ltr-isolate">{confirmation.phone}</bdi></dd>
            </div>
            {confirmation.preferredDate && (
              <div className="flex flex-wrap gap-2">
                <dt className="font-semibold">{t.book.date}:</dt>
                <dd><bdi dir="ltr" className="ltr-isolate">{confirmation.preferredDate}</bdi></dd>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <dt className="font-semibold">{t.book.time}:</dt>
              <dd>
                {confirmation.preferredTime === ANY_TIME ? (
                  t.book.timeAny
                ) : (
                  <bdi dir="ltr" className="ltr-isolate">{confirmation.preferredTime}</bdi>
                )}
              </dd>
            </div>
          </dl>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`tel:${clinic.phoneHref}`}
              onClick={() => trackEvent("call_tap", { locale: lang, location: "booking_success" })}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-pine-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-pine-900"
            >
              <PhoneIcon />
              <bdi dir="ltr" className="ltr-isolate">{clinic.phone}</bdi>
            </a>
            <a
              href={whatsappUrl(
                t.book.whatsappRefPrefill
                  .replace("{ref}", confirmation.reference ?? "")
                  .replace("{name}", confirmation.fullName),
              )}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("whatsapp_tap", { locale: lang, location: "booking_success" })}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              <WhatsAppIcon />
              {t.book.whatsappRef}
            </a>
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-emerald-300 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-900 hover:bg-emerald-100"
            >
              {t.book.successAnother}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} onFocusCapture={onFormFocus} noValidate aria-busy={state === "sending"} className="mt-6">
          <Honeypot id="bk-website" value={form.website} onChange={(v) => update("website", v)} />

          {formError && (
            <p role="alert" className="mb-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
              <span aria-hidden="true">⚠</span>
              <span>{formError}</span>
            </p>
          )}

          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="mb-4 text-base font-bold text-ink">{t.book.stepContact}</legend>
            <div>
              <Label htmlFor="bk-name" required requiredText={t.a11y.required}>{t.book.name}</Label>
              <input
                ref={nameRef}
                id="bk-name"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                maxLength={160}
                placeholder={t.book.namePh}
                aria-invalid={Boolean(fieldErrors.fullName)}
                aria-describedby={fieldErrors.fullName ? "err-bk-name" : undefined}
                className={inputClass(Boolean(fieldErrors.fullName))}
                value={form.fullName}
                onChange={(e) => update("fullName", e.target.value)}
              />
              <FieldError id="err-bk-name" message={fieldErrors.fullName} />
            </div>

            <div>
              <Label htmlFor="bk-phone" required requiredText={t.a11y.required}>{t.book.phone}</Label>
              <input
                ref={phoneRef}
                id="bk-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                required
                maxLength={40}
                placeholder={t.book.phonePh}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={`help-bk-phone${fieldErrors.phone ? " err-bk-phone" : ""}`}
                className={inputClass(Boolean(fieldErrors.phone))}
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
              />
              <p id="help-bk-phone" className="mt-1.5 text-sm text-ink-2">{t.book.phoneHelp}</p>
              <FieldError id="err-bk-phone" message={fieldErrors.phone} />
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="bk-service" required requiredText={t.a11y.required}>{t.book.service}</Label>
              <select
                ref={serviceRef}
                id="bk-service"
                name="serviceKey"
                required
                aria-invalid={Boolean(fieldErrors.service)}
                aria-describedby={fieldErrors.service ? "err-bk-service" : undefined}
                className={inputClass(Boolean(fieldErrors.service))}
                value={selectedService}
                onChange={(e) => {
                  onServiceChange(e.target.value as BookingServiceKey | "");
                  if (fieldErrors.service) {
                    setFieldErrors((prev) => {
                      const next = { ...prev };
                      delete next.service;
                      return next;
                    });
                  }
                }}
              >
                <option value="">{t.book.service}</option>
                {SERVICE_ORDER.map((k) => (
                  <option key={k} value={k}>{t.services.items[k].title}</option>
                ))}
                <option value={UNSURE_KEY}>{t.book.unsureOption}</option>
              </select>
              <FieldError id="err-bk-service" message={fieldErrors.service} />
            </div>
          </fieldset>

          <fieldset className="mt-7 grid gap-4 sm:grid-cols-2">
            <legend className="mb-4 text-base font-bold text-ink">{t.book.stepVisit}</legend>
            <div>
              <Label htmlFor="bk-date">{t.book.date}</Label>
              <input
                ref={dateRef}
                id="bk-date"
                name="preferredDate"
                type="date"
                min={minDate}
                dir="ltr"
                aria-invalid={Boolean(fieldErrors.preferredDate)}
                aria-describedby={fieldErrors.preferredDate ? "err-bk-date" : undefined}
                className={inputClass(Boolean(fieldErrors.preferredDate))}
                value={form.preferredDate}
                onChange={(e) => update("preferredDate", e.target.value)}
              />
              <FieldError id="err-bk-date" message={fieldErrors.preferredDate} />
            </div>

            <div>
              <Label htmlFor="bk-time">{t.book.time}</Label>
              <select
                id="bk-time"
                name="preferredTime"
                className={inputClass()}
                value={form.preferredTime}
                onChange={(e) => update("preferredTime", e.target.value)}
              >
                <option value={ANY_TIME}>{t.book.timeAny}</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="bk-notes">{t.book.notes}</Label>
              <textarea
                id="bk-notes"
                name="notes"
                rows={3}
                maxLength={1000}
                aria-describedby="bk-notes-hint"
                className={`min-h-24 ${inputClass()}`}
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
              />
              <p id="bk-notes-hint" className="mt-1.5 text-xs leading-relaxed text-ink-2">{t.book.notesHint}</p>
            </div>
          </fieldset>

          <div className="mt-5">
            <label htmlFor="bk-consent" className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-2">
              <input
                ref={consentRef}
                id="bk-consent"
                name="consent"
                type="checkbox"
                required
                checked={form.consent}
                aria-invalid={Boolean(fieldErrors.consent)}
                aria-describedby={fieldErrors.consent ? "err-bk-consent" : undefined}
                onChange={(e) => update("consent", e.target.checked)}
                className="mt-1 h-5 w-5 shrink-0 accent-teal-800"
              />
              <span>{t.book.consent}</span>
            </label>
            <FieldError id="err-bk-consent" message={fieldErrors.consent} />
          </div>

          <button
            type="submit"
            disabled={state === "sending"}
            className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-pine-800 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-pine-900 disabled:opacity-70"
          >
            {state === "sending" && (
              <span aria-hidden="true" className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none" />
            )}
            {state === "sending" ? t.book.sending : t.book.submit}
          </button>

          <p className="mt-4 text-center text-sm text-ink-2">
            {t.book.callInstead}{" "}
            <a href={`tel:${clinic.phoneHref}`} onClick={() => trackEvent("call_tap", { locale: lang, location: "booking_card" })} className="inline-flex min-h-11 items-center font-semibold text-pine-800 underline underline-offset-4">
              <bdi dir="ltr" className="ltr-isolate">{clinic.phone}</bdi>
            </a>
          </p>
        </form>
      )}

      <div className="mt-7 border-t border-slate-100 pt-6">
        <h3 className="text-sm font-bold text-ink">{t.book.whatNextTitle}</h3>
        <ol className="mt-3 space-y-2.5">
          {[t.book.whatNext1, t.book.whatNext2, t.book.whatNext3].map((step, i) => (
            <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-ink-2">
              <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pine-50 font-mono text-xs font-bold text-pine-800">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-5 flex items-start gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950 ring-1 ring-amber-200">
          <span aria-hidden="true" className="font-bold">⚠</span>
          <span>{t.book.emergency}</span>
        </p>
      </div>
    </div>
  );
}

function ContactForm({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", contact: "", body: "", website: "" });
  const startedAt = useRef<number>(0);
  const formStarted = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function onFormFocus() {
    if (formStarted.current) return;
    formStarted.current = true;
    trackEvent("form_start", { form: "message", locale: lang });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    if (startedAt.current === 0) startedAt.current = Date.now() - 10_000;
    if (form.name.trim().length < 2 || !form.contact.trim() || form.body.trim().length < 2) {
      trackEvent("message_error", { locale: lang, code: "missing_fields" });
      setError(t.contact.required);
      return;
    }
    setError("");
    setState("sending");
    trackEvent("message_submit", { locale: lang });
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        trackEvent("message_error", { locale: lang, code: data?.error ?? `http_${res.status}` });
        setError(
          data?.error === "rate_limited"
            ? t.book.rateLimited
            : data?.error === "unavailable"
              ? t.contact.errorUnavailable
              : t.contact.error,
        );
        setState("idle");
        return;
      }
      setState("sent");
      trackEvent("message_success", { locale: lang });
      setForm({ name: "", contact: "", body: "", website: "" });
    } catch {
      trackEvent("message_error", { locale: lang, code: "network_error" });
      setError(t.contact.error);
      setState("idle");
    }
  }

  return (
    <div className="on-dark relative rounded-3xl bg-pine-950 p-6 text-on-dark sm:p-8">
      <p className="eyebrow text-sm font-semibold uppercase tracking-widest text-pine-100">{t.contact.title}</p>
      <h2 className="display mt-2 text-3xl leading-snug text-on-dark sm:text-4xl">{accentize(t.contact.lead)}</h2>

      <div className="mt-5 rounded-2xl border border-white/15 bg-white/5 p-4">
        <p className="text-sm font-semibold text-pine-100">{t.contact.directTitle}</p>
        <a
          href={`tel:${clinic.phoneHref}`}
          onClick={() => trackEvent("call_tap", { locale: lang, location: "contact_card" })}
          className="mt-2 flex min-h-11 items-center gap-2.5 text-lg font-bold text-on-dark hover:text-pine-100"
        >
          <PhoneIcon />
          <bdi dir="ltr" className="ltr-isolate">{clinic.phone}</bdi>
        </a>
        <a
          href={whatsappUrl(t.contact.whatsappPrefill)}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent("whatsapp_tap", { locale: lang, location: "contact_card" })}
          className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
        >
          <WhatsAppIcon />
          <span>{t.contact.whatsapp}</span>
          <bdi dir="ltr" className="ltr-isolate">{clinic.phone}</bdi>
        </a>
        <p className="mt-3 text-sm leading-relaxed text-on-dark-2">{t.hours.locationShort}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a href={clinic.mapsUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent("directions_tap", { locale: lang, location: "contact_card" })} className="inline-flex min-h-11 items-center gap-1 font-medium text-pine-100 underline underline-offset-4">
            {t.hours.directions} ↗
          </a>
          <a href={clinic.googleBusinessUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent("google_profile_tap", { locale: lang, location: "contact_card" })} className="inline-flex min-h-11 items-center font-medium text-pine-100 underline underline-offset-4">
            {t.contact.google} ↗
          </a>
          <a href={clinic.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-medium text-pine-100 underline underline-offset-4">
            <bdi dir="ltr" className="ltr-isolate">@{clinic.instagram}</bdi> ↗
          </a>
        </div>
      </div>

      {state === "sent" ? (
        <div className="mt-6 rounded-2xl bg-emerald-500/15 p-5 text-emerald-100" role="status">
          <p className="font-semibold">✓ {t.contact.sent}</p>
          <button
            type="button"
            onClick={() => {
              startedAt.current = Date.now();
              formStarted.current = false;
              setState("idle");
            }}
            className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-on-dark underline underline-offset-4"
          >
            {t.contact.sendAnother}
          </button>
        </div>
      ) : (
        <form onSubmit={submit} onFocusCapture={onFormFocus} noValidate aria-busy={state === "sending"} className="mt-6 space-y-4">
          <Honeypot id="ct-website" value={form.website} onChange={(v) => setForm({ ...form, website: v })} />
          {error && (
            <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-300/40 bg-red-950/60 px-4 py-3 text-sm font-medium text-red-100">
              <span aria-hidden="true">⚠</span>
              <span>{error}</span>
            </p>
          )}
          <div>
            <label htmlFor="ct-name" className="mb-1.5 block text-sm font-semibold text-on-dark">{t.contact.name}</label>
            <input
              id="ct-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={160}
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                if (error) setError("");
              }}
              className="min-h-[52px] w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-base text-on-dark outline-none focus:border-pine-100"
            />
          </div>
          <div>
            <label htmlFor="ct-contact" className="mb-1.5 block text-sm font-semibold text-on-dark">{t.contact.contact}</label>
            <input
              id="ct-contact"
              name="contact"
              type="text"
              autoComplete="tel"
              maxLength={160}
              value={form.contact}
              onChange={(e) => {
                setForm({ ...form, contact: e.target.value });
                if (error) setError("");
              }}
              className="min-h-[52px] w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-base text-on-dark outline-none focus:border-pine-100"
            />
          </div>
          <div>
            <label htmlFor="ct-body" className="mb-1.5 block text-sm font-semibold text-on-dark">{t.contact.message}</label>
            <textarea
              id="ct-body"
              name="body"
              rows={4}
              maxLength={4000}
              aria-describedby="ct-body-hint"
              value={form.body}
              onChange={(e) => {
                setForm({ ...form, body: e.target.value });
                if (error) setError("");
              }}
              className="min-h-28 w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-base text-on-dark outline-none focus:border-pine-100"
            />
            <p id="ct-body-hint" className="mt-1.5 text-xs leading-relaxed text-on-dark/70">{t.contact.messageHint}</p>
          </div>
          <button
            type="submit"
            disabled={state === "sending"}
            className="min-h-[52px] w-full rounded-xl bg-white px-6 py-3 text-base font-semibold text-pine-950 transition-colors hover:bg-pine-50 disabled:opacity-70"
          >
            {state === "sending" ? t.contact.sending : t.contact.send}
          </button>
        </form>
      )}
    </div>
  );
}

function StickyMobileCta({
  lang,
  bookingRef,
}: {
  lang: Lang;
  bookingRef: React.RefObject<HTMLDivElement | null>;
}) {
  const t = dict[lang];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let scrolled = false;
    let bookingVisible = false;
    let fieldFocused = false;

    const sync = () => setVisible(scrolled && !bookingVisible && !fieldFocused);
    const onScroll = () => {
      scrolled = window.scrollY > 120;
      sync();
    };
    const onFocusIn = (e: FocusEvent) => {
      if (e.target instanceof HTMLElement && e.target.matches("input:not([type='checkbox']), select, textarea")) {
        fieldFocused = true;
        sync();
      }
    };
    const onFocusOut = () => {
      window.setTimeout(() => {
        fieldFocused = false;
        sync();
      }, 120);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    const node = bookingRef.current;
    const observer =
      node && "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              bookingVisible = entry.intersectionRatio > 0.35;
              sync();
            },
            { threshold: [0, 0.35, 0.75] },
          )
        : null;
    if (node && observer) observer.observe(node);

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      observer?.disconnect();
    };
  }, [bookingRef]);

  if (!visible) return null;

  return (
    <div
      className="on-dark fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/98 px-3 pt-2 shadow-[0_-4px_20px_rgba(14,42,40,0.12)] backdrop-blur lg:hidden"
      style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
        <a
          href={`tel:${clinic.phoneHref}`}
          onClick={() => trackEvent("call_tap", { locale: lang, location: "sticky_bar" })}
          className="inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-xl border-2 border-pine-800 bg-white px-2 text-sm font-semibold text-pine-800"
        >
          <PhoneIcon className="h-4 w-4" />
          <span className="truncate">{t.nav.callShort}</span>
        </a>
        <a
          href={whatsappUrl(t.contact.whatsappPrefill)}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent("whatsapp_tap", { locale: lang, location: "sticky_bar" })}
          className="inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-xl border-2 border-emerald-700 bg-white px-2 text-sm font-semibold text-emerald-800"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span className="truncate">{t.contact.whatsapp}</span>
        </a>
        <a
          href="#book"
          className="inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-xl bg-pine-800 px-2 text-sm font-semibold text-white"
        >
          <span className="truncate">{t.nav.book}</span>
          <Arrow />
        </a>
      </div>
    </div>
  );
}
