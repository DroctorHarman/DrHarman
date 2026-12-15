import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogView from "@/components/BlogView";
import { BLOG_POSTS } from "@/lib/blog";
import { CLUSTERS } from "@/lib/clusters";
import { isLang, LANGS } from "@/lib/i18n";
import { buildBlogPostJsonLd, blogPostMetadata, safeJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return LANGS.flatMap((l) => [...BLOG_POSTS, ...CLUSTERS].map((b) => ({ lang: l.code, slug: b.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  return blogPostMetadata(isLang(rawLang) ? rawLang : "en", slug);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  if (!isLang(rawLang)) notFound();
  const post = [...BLOG_POSTS, ...CLUSTERS].find((b) => b.slug === slug);
  if (!post) notFound();
  const lang = rawLang;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildBlogPostJsonLd(lang, post)) }}
      />
      <BlogView lang={lang} post={post} />
    </>
  );
}
