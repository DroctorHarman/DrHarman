import { cache } from "react";
import { cookies, headers } from "next/headers";
import { detectBrowserLang, isLang, LANG_COOKIE, type Lang } from "./i18n";
import { LANG_HEADER } from "./seo";

/**
 * Per-request language resolution (deduped across layout + page via React cache):
 * 1. Explicit locale route (`x-dh-lang` set by src/proxy.ts for /en, /ku, /ar).
 * 2. Explicit user choice stored in `dh_lang` cookie (e.g. /admin pages).
 * 3. Browser `Accept-Language` (Kurdish / Sorani `ku`/`ckb` → Arabic `ar` → English `en`).
 */
export const getRequestLang = cache(async (): Promise<Lang> => {
  const hdrs = await headers();
  const routeLang = hdrs.get(LANG_HEADER);
  if (isLang(routeLang)) return routeLang;

  const cookieStore = await cookies();
  const saved = cookieStore.get(LANG_COOKIE)?.value;
  if (isLang(saved)) return saved;

  return detectBrowserLang(hdrs.get("accept-language"));
});
