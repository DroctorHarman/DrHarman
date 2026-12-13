import type { MetadataRoute } from "next";
import { LANGS } from "@/lib/i18n";
import { hreflangLanguages, localeUrl } from "@/lib/seo";

export const dynamic = "force-static";

// Fixed last-modified: using `new Date()` on every build falsely signals
// fresh content to Google on every deploy. Bump this when page content changes.
const LAST_MODIFIED = new Date("2026-12-12T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = hreflangLanguages();

  return LANGS.map(({ code }) => ({
    url: localeUrl(code),
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: code === "ku" ? 1.0 : 0.9,
    alternates: { languages },
  }));
}
