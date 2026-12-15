import type { MetadataRoute } from "next";
import { CONDITION_SLUGS } from "@/lib/conditions";
import { LANGS } from "@/lib/i18n";
import { blogPostHreflang, blogPostUrl, blogUrl, conditionUrl, faqPageHreflang, faqPageUrl, hreflangLanguages, localeUrl, specialtyHreflang, specialtyUrl } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/blog";
import { CLUSTERS } from "@/lib/clusters";
import { FAQ_PAGES } from "@/lib/faq-pages";
import { SPEC_SLUGS } from "@/lib/specialties";

export const dynamic = "force-static";

// Fixed last-modified: using `new Date()` on every build falsely signals
// fresh content to Google on every deploy. Bump this when page content changes.
const LAST_MODIFIED = new Date("2026-12-26T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const homeLanguages = hreflangLanguages();

  const homeEntries: MetadataRoute.Sitemap = LANGS.map(({ code }) => ({
    url: localeUrl(code),
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: code === "ku" ? 1.0 : 0.9,
    alternates: { languages: homeLanguages },
  }));

  const conditionEntries: MetadataRoute.Sitemap = CONDITION_SLUGS.flatMap((slug) => {
    const languages = hreflangLanguages(slug);
    return LANGS.map(({ code }) => ({
      url: conditionUrl(code, slug),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: code === "ku" ? 0.8 : 0.7,
      alternates: { languages },
    }));
  });

  const specialtyEntries: MetadataRoute.Sitemap = SPEC_SLUGS.flatMap((slug) => {
    const languages = specialtyHreflang(slug);
    return LANGS.map(({ code }) => ({
      url: specialtyUrl(code, slug),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: code === "ku" ? 0.9 : 0.8,
      alternates: { languages },
    }));
  });

  const blogIndexEntries: MetadataRoute.Sitemap = LANGS.map(({ code }) => ({
    url: blogUrl(code),
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: code === "ku" ? 0.7 : 0.6,
  }));

  const blogPostEntries: MetadataRoute.Sitemap = [...BLOG_POSTS, ...CLUSTERS].flatMap((post) => {
    const languages = blogPostHreflang(post.slug);
    return LANGS.map(({ code }) => ({
      url: blogPostUrl(code, post.slug),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: code === "ku" ? 0.8 : 0.7,
      alternates: { languages },
    }));
  });

  const faqIndexEntries: MetadataRoute.Sitemap = LANGS.map(({ code }) => ({
    url: `${localeUrl(code)}/faq`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: code === "ku" ? 0.7 : 0.6,
  }));

  const faqPageEntries: MetadataRoute.Sitemap = FAQ_PAGES.flatMap((page) => {
    const languages = faqPageHreflang(page.slug);
    return LANGS.map(({ code }) => ({
      url: faqPageUrl(code, page.slug),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: code === "ku" ? 0.8 : 0.7,
      alternates: { languages },
    }));
  });

  const INFO_KEYS = ["publications", "privacy", "consent"] as const;
  const infoEntries: MetadataRoute.Sitemap = INFO_KEYS.flatMap((key) => {
    const languages: Record<string, string> = {
      en: `${localeUrl("en")}/${key}`,
      ku: `${localeUrl("ku")}/${key}`,
      ar: `${localeUrl("ar")}/${key}`,
      "x-default": `${localeUrl("en")}/${key}`,
    };
    return LANGS.map(({ code }) => ({
      url: `${localeUrl(code)}/${key}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: code === "ku" ? 0.5 : 0.4,
      alternates: { languages },
    }));
  });

  return [...homeEntries, ...conditionEntries,
    ...specialtyEntries,
    ...blogIndexEntries,
    ...blogPostEntries, ...faqIndexEntries, ...faqPageEntries, ...infoEntries];
}
