import { NextResponse } from "next/server";
import { LANGS } from "@/lib/i18n";
import { conditionUrl, localeUrl, SITE_URL } from "@/lib/seo";
import { CONDITION_SLUGS } from "@/lib/conditions";

export const dynamic = "force-dynamic";

/**
 * IndexNow ping — ask Bing/IndexNow-adopting engines to re-crawl the site's URLs.
 *
 * Setup (one-time, human): claim the key in Bing Webmaster Tools. The key file
 * is served at `/{INDEXNOW_KEY}.txt` from `public/`.
 * Usage: `GET or POST /api/indexnow` after each content deploy.
 */

const KEY_FILE = "2f7c1a9b4e6d8f0a3c5b7d9e1f2a4c6b";

function allUrls(): string[] {
  const urls = [`${SITE_URL}/`, ...LANGS.map(({ code }) => localeUrl(code))];
  for (const slug of CONDITION_SLUGS) {
    for (const { code } of LANGS) urls.push(conditionUrl(code, slug));
  }
  return urls;
}

async function ping() {
  const host = new URL(SITE_URL).host;
  const urls = allUrls();
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key: KEY_FILE,
      keyLocation: `${SITE_URL}/${KEY_FILE}.txt`,
      urlList: urls,
    }),
    cache: "no-store",
  }).catch(() => null);
  return {
    ok: response?.ok ?? false,
    status: response?.status ?? 0,
    submitted: urls.length,
  };
}

export async function GET() {
  return NextResponse.json(await ping(), { headers: { "Cache-Control": "no-store" } });
}

export async function POST() {
  return NextResponse.json(await ping(), { headers: { "Cache-Control": "no-store" } });
}
