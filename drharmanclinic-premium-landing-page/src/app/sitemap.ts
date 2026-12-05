import type { MetadataRoute } from "next";
import { LANGS } from "@/lib/i18n";
import { hreflangLanguages, localeUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const languages = hreflangLanguages();

  return LANGS.map(({ code }) => ({
    url: localeUrl(code),
    lastModified,
    changeFrequency: "weekly",
    priority: code === "ku" ? 1.0 : 0.9,
    alternates: { languages },
  }));
}
