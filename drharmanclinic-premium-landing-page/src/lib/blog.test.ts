import { describe, expect, it } from "vitest";

import { BLOG_POSTS, BLOG_UI } from "./blog";
import { CLUSTERS } from "./clusters";
import { buildBlogPostJsonLd, blogPostUrl } from "./seo";
import { CONDITIONS } from "./conditions";
import { SERVICE_ORDER } from "./validation";

describe("blog posts", () => {
  it("every post is complete in all three locales", () => {
    for (const post of BLOG_POSTS) {
      expect(post.slug).toMatch(/^[a-z0-9-]+$/);
      expect(post.publishedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (post.service) expect(SERVICE_ORDER).toContain(post.service);
      for (const lang of ["en", "ar", "ku"] as const) {
        const c = post[lang];
        expect(c.metaTitle.length).toBeGreaterThan(10);
        expect(c.metaDescription.length).toBeGreaterThan(50);
        expect(c.sections.length).toBeGreaterThanOrEqual(3);
        expect(c.faqs.length).toBeGreaterThanOrEqual(3);
        expect(c.guideLinks.length).toBeGreaterThanOrEqual(1);
        for (const g of c.guideLinks) expect(CONDITIONS[g]).toBeTruthy();
        expect(c.disclaimer.length).toBeGreaterThan(30);
      }
    }
  });

  it("buildBlogPostJsonLd emits Article + BreadcrumbList + FAQPage", () => {
    for (const post of BLOG_POSTS) {
      const ld = buildBlogPostJsonLd("en", post) as { "@graph": Array<Record<string, unknown>> };
      expect(ld["@graph"].map((n) => n["@type"])).toEqual(["Article", "BreadcrumbList", "FAQPage"]);
      const article = ld["@graph"][0] as { url: string; datePublished: string };
      expect(article.url).toBe(blogPostUrl("en", post.slug));
      expect(article.datePublished).toBe(post.publishedOn);
    }
  });

  it("clusters are complete in all three locales", () => {
    const slugs = new Set([...BLOG_POSTS, ...CLUSTERS].map((b) => b.slug));
    expect(slugs.size).toBe(BLOG_POSTS.length + CLUSTERS.length);
    for (const post of CLUSTERS) {
      expect(post.slug).toMatch(/^[a-z0-9-]+$/);
      if (post.service) expect(SERVICE_ORDER).toContain(post.service);
      for (const lang of ["en", "ar", "ku"] as const) {
        const c = post[lang];
        expect(c.metaTitle.length).toBeGreaterThan(10);
        expect(c.sections.length).toBeGreaterThanOrEqual(3);
        expect(c.faqs.length).toBeGreaterThanOrEqual(2);
        for (const g of c.guideLinks) expect(CONDITIONS[g]).toBeTruthy();
      }
    }
  });

  it("BLOG_UI covers all locales", () => {
    for (const lang of ["en", "ar", "ku"] as const) {
      expect(BLOG_UI[lang].faqTitle.length).toBeGreaterThan(2);
    }
  });
});
