import type { MetadataRoute } from "next";
import { CONDITION_SLUGS } from "@/lib/conditions";
import { LANGS } from "@/lib/i18n";
import { conditionUrl, hreflangLanguages, localeUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const homeLanguages = hreflangLanguages();

  const homeEntries: MetadataRoute.Sitemap = LANGS.map(({ code }) => ({
    url: localeUrl(code),
    lastModified,
    changeFrequency: "weekly",
    priority: code === "ku" ? 1.0 : 0.9,
    alternates: { languages: homeLanguages },
  }));

  const conditionEntries: MetadataRoute.Sitemap = CONDITION_SLUGS.flatMap((slug) => {
    const languages = hreflangLanguages(slug);
    return LANGS.map(({ code }) => ({
      url: conditionUrl(code, slug),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: code === "ku" ? 0.8 : 0.7,
      alternates: { languages },
    }));
  });

  return [...homeEntries, ...conditionEntries];
}
