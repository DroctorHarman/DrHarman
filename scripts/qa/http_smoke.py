#!/usr/bin/env python3
"""Read-only HTTP + SEO + JSON-LD smoke test for a locally running `next start`.

Never sends POST/PUT/PATCH/DELETE — safe to run against any environment.
    BASE_URL=http://localhost:3000 python3 scripts/qa/http_smoke.py
    BASE_URL=http://localhost:3000 QA_OUT=docs/brand-qa/http-smoke-results.json python3 scripts/qa/http_smoke.py
"""

from __future__ import annotations

import json
import os
import pathlib
import sys
import urllib.error
import urllib.request
from html.parser import HTMLParser

BASE = os.environ.get("BASE_URL", "http://localhost:3000").rstrip("/")
SITE = os.environ.get("SITE_URL", "https://dr-harman.vercel.app").rstrip("/")


class CheckHTML(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.canonical: list[str | None] = []
        self.hreflangs: dict[str, str | None] = {}
        self.title = ""
        self._in_title = False
        self.ld_blocks: list[str] = []
        self._in_ld = False
        self._ld_buf: list[str] = []
        self.desc = ""
        self.a_depth = 0
        self.nested_a = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = dict(attrs)
        if tag == "title":
            self._in_title = True
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a.get("href"))
        if tag == "link" and a.get("rel") == "alternate" and a.get("hreflang"):
            self.hreflangs[a["hreflang"]] = a.get("href")
        if tag == "meta" and a.get("name") == "description":
            self.desc = a.get("content") or ""
        if tag == "a":
            if self.a_depth > 0:
                self.nested_a += 1
            self.a_depth += 1
        if tag == "script" and a.get("type") == "application/ld+json":
            self._in_ld = True
            self._ld_buf = []

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self._in_title = False
        if tag == "a":
            self.a_depth = max(0, self.a_depth - 1)
        if tag == "script" and self._in_ld:
            self._in_ld = False
            self.ld_blocks.append("".join(self._ld_buf))

    def handle_data(self, data: str) -> None:
        if self._in_title:
            self.title += data
        if self._in_ld:
            self._ld_buf.append(data)


def get(path: str, headers: dict[str, str] | None = None, follow: bool = True) -> tuple[int, dict[str, str], str]:
    req = urllib.request.Request(BASE + path, headers=headers or {})

    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *args, **kwargs):  # type: ignore[no-untyped-def]
            return None

    opener = urllib.request.build_opener() if follow else urllib.request.build_opener(NoRedirect)
    try:
        with opener.open(req, timeout=15) as r:
            return r.status, {k.lower(): v for k, v in r.headers.items()}, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, {k.lower(): v for k, v in e.headers.items()}, e.read().decode("utf-8", "replace")


def main() -> int:
    results: list[str] = []

    def ok(cond: bool, label: str) -> None:
        if not cond:
            raise AssertionError(f"FAIL: {label}")
        results.append(label)
        print("PASS:", label)

    st, hdr, _ = get(
        "/?utm_source=clinic_qr&utm_medium=print",
        {"Accept-Language": "ckb-IQ, ku;q=0.9"},
        follow=False,
    )
    loc = hdr.get("location", "")
    ok(st == 307 and loc.endswith("/ku?utm_source=clinic_qr&utm_medium=print"), f"/ 307 -> {loc}")
    ok("private, no-cache" in hdr.get("cache-control", ""), "/ redirect Cache-Control private, no-cache")

    for lang, d in [("en", "ltr"), ("ku", "rtl"), ("ar", "rtl")]:
        for slug, other in [("gallbladder", "bariatric"), ("bariatric", "gallbladder")]:
            st, _, body = get(f"/{lang}/{slug}")
            ok(st == 200, f"/{lang}/{slug} HTTP 200")
            ok(f'<html lang="{lang}" dir="{d}"' in body, f"/{lang}/{slug} SSR <html lang={lang} dir={d}>")
            p = CheckHTML()
            p.feed(body)
            ok(p.canonical == [f"{SITE}/{lang}/{slug}"], f"/{lang}/{slug} canonical {p.canonical[0] if p.canonical else None}")
            ok(
                p.hreflangs.get("en") == f"{SITE}/en/{slug}"
                and p.hreflangs.get("ku") == f"{SITE}/ku/{slug}"
                and p.hreflangs.get("ar") == f"{SITE}/ar/{slug}",
                f"/{lang}/{slug} en/ku/ar hreflang",
            )
            ok(p.hreflangs.get("x-default") == f"{SITE}/en/{slug}", f"/{lang}/{slug} x-default -> /en/{slug}")
            ok(len(p.desc) > 120 and bool(p.title), f"/{lang}/{slug} localized title ({len(p.title)}ch) + description ({len(p.desc)}ch)")
            ok(p.nested_a == 0, f"/{lang}/{slug} zero nested <a>")
            ok(len(p.ld_blocks) == 1, f"/{lang}/{slug} single JSON-LD block")
            ld = json.loads(p.ld_blocks[0])
            types: set[str] = set()
            faq_count = 0
            for node in ld["@graph"]:
                nt = node.get("@type")
                for t in nt if isinstance(nt, list) else [nt]:
                    types.add(t)
                if nt == "FAQPage":
                    faq_count = len(node["mainEntity"])
            need = {
                "MedicalCondition",
                "MedicalProcedure",
                "Physician",
                "MedicalClinic",
                "Hospital",
                "FAQPage",
                "MedicalWebPage",
                "BreadcrumbList",
            }
            ok(need.issubset(types) and faq_count == 5, f"/{lang}/{slug} JSON-LD graph complete + 5 FAQs")
            for fragment in [
                f"/{lang}?service={slug}#book",
                f"/{lang}/{other}",
                "tel:+9647503577951",
                "wa.me/9647503577951",
                '<bdi dir="ltr"',
                "red-flags-heading",
            ]:
                ok(fragment in body, f"/{lang}/{slug} contains {fragment}")

    for lang in ("en", "ku", "ar"):
        st, _, body = get(f"/{lang}")
        p = CheckHTML()
        p.feed(body)
        ok(st == 200 and p.nested_a == 0, f"/{lang} home 200 + zero nested <a>")
        ok(f'href="/{lang}/gallbladder"' in body and f'href="/{lang}/bariatric"' in body, f"/{lang} home links both condition guides")
        ok(
            body.count(f'href="/{lang}/gallbladder"') >= 2 and body.count(f'href="/{lang}/bariatric"') >= 2,
            f"/{lang} guides linked in Services AND footer",
        )

    st, _, sm = get("/sitemap.xml")
    ok(st == 200 and sm.count("<url>") == 9, f"sitemap.xml 200 with {sm.count('<url>')} URLs")
    ok(sm.count("xhtml:link") == 9 * 4, "sitemap.xml 4 hreflang alternates per URL")
    for slug in ("gallbladder", "bariatric"):
        ok(f'href="{SITE}/en/{slug}"' in sm, f"sitemap x-default English for {slug}")

    st, _, gsc = get("/google0929f5cbae4144fd.html")
    ok(st == 200 and gsc.strip() == "google-site-verification: google0929f5cbae4144fd.html", "GSC HTML file intact")
    st, _, rb = get("/robots.txt")
    ok(st == 200 and "sitemap.xml" in rb and "/admin" in rb and "/api/" in rb, "robots.txt intact")
    st, _, _ = get("/api/appointments")
    ok(st == 401, "GET /api/appointments -> 401 (read-only, no DB write)")
    st, _, _ = get("/en/hernia")
    ok(st == 404, "/en/hernia -> 404")
    st, _, _ = get("/fr/gallbladder")
    ok(st == 404, "/fr/gallbladder -> 404")

    out = os.environ.get("QA_OUT")
    if out:
        pout = pathlib.Path(out)
        pout.parent.mkdir(parents=True, exist_ok=True)
        pout.write_text(
            json.dumps({"base_url": BASE, "passed": len(results), "failed": 0, "checks": results}, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
    print(f"\nALL {len(results)} HTTP CHECKS PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
