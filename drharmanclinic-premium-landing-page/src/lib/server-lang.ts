import { cache } from "react";
import { cookies, headers } from "next/headers";
import { detectBrowserLang, isLang, LANG_COOKIE, type Lang } from "./i18n";

/**
 * Per-request language resolution (deduped across layout + page via React cache):
 * 1. Explicit user choice stored in `dh_lang` cookie.
 * 2. Browser `Accept-Language` (Kurdish / Sorani `ku`/`ckb` → Arabic `ar` → English `en`).
 */
export const getRequestLang = cache(async (): Promise<Lang> => {
  const cookieStore = await cookies();
  const saved = cookieStore.get(LANG_COOKIE)?.value;
  if (isLang(saved)) return saved;
  const hdrs = await headers();
  return detectBrowserLang(hdrs.get("accept-language"));
});
