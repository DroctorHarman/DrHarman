import Link from "next/link";
import { clinic } from "@/lib/clinic";
import { INFO_PAGES, ORCID_ID, ORCID_URL, type InfoPageKey } from "@/lib/info-pages";
import type { Lang } from "@/lib/i18n";

/** Renders a trilingual info page (publications / privacy / consent). */
function linkify(text: string) {
  if (text.startsWith("DOI: ")) {
    const doi = text.match(/DOI: (\S+)/)?.[1] ?? "";
    return (
      <>
        DOI:{" "}
        <a href={`https://doi.org/${doi}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-pine-700">
          {doi}
        </a>
        {text.slice(`DOI: ${doi}`.length)}
      </>
    );
  }
  if (text.includes(ORCID_ID)) {
    return (
      <>
        {text.split(ORCID_ID).flatMap((part, i, arr) =>
          i < arr.length - 1
            ? [
                part,
                <a
                  key="orcid"
                  href={ORCID_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-pine-700"
                >
                  {ORCID_ID}
                </a>,
              ]
            : [part],
        )}
      </>
    );
  }
  return text;
}

export default function InfoPageView({ lang, pageKey }: { lang: Lang; pageKey: InfoPageKey }) {
  const t = INFO_PAGES[pageKey][lang];
  return (
    <main id="info-main" className="mx-auto w-full max-w-3xl px-5 pb-20 pt-12">
      <p className="eyebrow text-sm font-semibold uppercase tracking-widest text-pine-700">{t.eyebrow}</p>
      <h1 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">{t.h1}</h1>
      <p className="mt-5 text-lg leading-relaxed text-ink-70">{t.lead}</p>
      {t.sections.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="text-xl font-bold text-ink">{s.title}</h2>
          <div className="mt-3 space-y-3 leading-relaxed text-ink-70">
            {s.body.map((line, i) => (
              <p key={i}>{linkify(line)}</p>
            ))}
          </div>
        </section>
      ))}
      <div className="mt-12 border-t border-line pt-6 text-sm text-ink-70">
        <Link href={`/${lang}#book`} className="font-semibold text-pine-700 underline underline-offset-4">
          {lang === "ku" ? "داواکردنی نۆرە" : lang === "ar" ? "طلب موعد" : "Request an appointment"}
        </Link>
        <span className="mx-2">·</span>
        <a href={`tel:${clinic.phone.replace(/\s/g, "")}`} className="underline underline-offset-4">
          {clinic.phone}
        </a>
      </div>
    </main>
  );
}
