import { NextResponse, type NextRequest } from "next/server";
import { detectBrowserLang, isLang, LANG_COOKIE } from "@/lib/i18n";
import { LANG_HEADER } from "@/lib/seo";

/**
 * Next 16 Proxy:
 * - `/` 307-redirects to `/en`, `/ku` or `/ar` (saved dh_lang cookie → Accept-Language → en)
 *   so every language has one canonical, shareable, crawlable URL.
 * - `/{lang}` forwards `x-dh-lang` so RootLayout renders `<html lang dir>` correctly in SSR.
 */
export default function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/") {
    const cookieLang = request.cookies.get(LANG_COOKIE)?.value;
    const lang = isLang(cookieLang) ? cookieLang : detectBrowserLang(request.headers.get("accept-language"));
    const url = new URL(`/${lang}${search}`, request.url);
    const res = NextResponse.redirect(url, 307);
    // `/` varies per visitor's cookie / browser language — never serve a cached locale redirect to everyone.
    res.headers.set("Vary", "Cookie, Accept-Language");
    res.headers.set("Cache-Control", "private, no-cache");
    return res;
  }

  const seg = pathname.split("/")[1];
  if (isLang(seg)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set(LANG_HEADER, seg);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  return NextResponse.next();
}

export const config = {
  // Cover locale sub-pages too (e.g. /en/gallbladder) so x-dh-lang is set
  // for every /{lang}/… route, not just the locale home pages.
  matcher: ["/", "/en/:path*", "/ku/:path*", "/ar/:path*"],
};
