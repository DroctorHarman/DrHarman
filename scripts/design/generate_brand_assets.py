#!/usr/bin/env python3
"""Generate Dr. Harman / CMC brand deliverables as SVG + PNG + A6 PDF.

Sorani/Arabic text is shaped with HarfBuzz (Noto Sans Arabic / Noto Naskh Arabic)
and emitted as vector outlines, so PNG renders and Figma SVG imports never depend
on installed fonts and Kurdish characters (ڕ، ڵ، ێ، ۆ، ە) keep exact joining.

Usage (tooling only — outputs are committed under docs/brand-kit/):
    python3 -m venv /tmp/design-venv
    /tmp/design-venv/bin/pip install uharfbuzz fonttools pillow segno python-bidi
    # Fonts fetched from github.com/google/fonts (OFL):
    #   ofl/notosansarabic/NotoSansArabic[wdth,wght].ttf
    #   ofl/notonaskharabic/NotoNaskhArabic[wght].ttf
    #   ofl/inter/Inter[opsz,wght].ttf -> /tmp/design-tools/fonts/
    FONT_DIR=/tmp/design-tools/fonts \
      SHARP_NODE_MODULES=drharmanclinic-premium-landing-page/node_modules \
      /tmp/design-venv/bin/python scripts/design/generate_brand_assets.py
"""

from __future__ import annotations

import base64
import html
import io
import json
import math
import os
import pathlib
import subprocess
import sys
import unicodedata

import segno
import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
FONT_DIR = pathlib.Path(os.environ.get("FONT_DIR", "/tmp/design-tools/fonts"))
OUT = ROOT / "docs/brand-kit"
PORTRAIT_PATH = ROOT / "drharmanclinic-premium-landing-page/public/images/dr-harman-portrait.jpg"
NODE_MODULES = pathlib.Path(
    os.environ.get("SHARP_NODE_MODULES", ROOT / "drharmanclinic-premium-landing-page/node_modules")
)

# Brand tokens (docs/ux-redesign/design-tokens.json + globals.css)
C = {
    "canvas": "#F8F7F4",
    "subtle": "#EFF3F1",
    "pine950": "#0E2A28",
    "pine900": "#0B3B38",
    "pine800": "#0F4C48",
    "pine700": "#175C55",
    "pine500": "#22736B",
    "pine100": "#D7EAE5",
    "pine50": "#EFF6F4",
    "ink": "#14201F",
    "ink2": "#445250",
    "onDark": "#F5F8F7",
    "onDark2": "#D7EAE5",  # upgraded from #BCCDC9 where small text needs >= 4.5:1 on pine-800
    "seal": "#8A5A16",
    "sealBg": "#FBF5E9",
    "line": "#D8E0DD",
    "alert": "#B42318",
    "alertBg": "#FEF3F2",
    "white": "#FFFFFF",
    "goldLight": "#F3E6C8",
}

QR_URL = "https://dr-harman.vercel.app/ku?utm_source=clinic_qr&utm_medium=print"
CONTRAST_CHECKS: list[dict] = []
COPY_LOG: list[dict] = []


def rel_lum(hex_color: str) -> float:
    h = hex_color.lstrip("#")
    vals = []
    for i in (0, 2, 4):
        c = int(h[i : i + 2], 16) / 255.0
        vals.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * vals[0] + 0.7152 * vals[1] + 0.0722 * vals[2]


def contrast(fg: str, bg: str) -> float:
    l1, l2 = rel_lum(fg), rel_lum(bg)
    return (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)


def check_contrast(fg: str, bg: str, min_ratio: float, context: str) -> None:
    ratio = contrast(fg, bg)
    CONTRAST_CHECKS.append(
        {"context": context, "fg": fg, "bg": bg, "ratio": round(ratio, 2), "min": min_ratio}
    )
    if ratio < min_ratio:
        raise AssertionError(f"Contrast {ratio:.2f}:1 < {min_ratio}:1 for {context} ({fg} on {bg})")


class FontPack:
    def __init__(self, filename: str, axes: dict[str, float]):
        path = FONT_DIR / filename
        if not path.exists():
            raise FileNotFoundError(f"Missing font {path}. See module docstring for download paths.")
        tt = TTFont(path)
        if axes:
            tt = instantiateVariableFont(tt, axes, inplace=True)
        buf = io.BytesIO()
        tt.save(buf)
        data = buf.getvalue()
        face = hb.Face(data)
        self.hb_font = hb.Font(face)
        self.upem = face.upem
        self.hb_font.scale = (self.upem, self.upem)
        self.tt = TTFont(io.BytesIO(data))
        self.cmap = self.tt.getBestCmap()
        self.order = self.tt.getGlyphOrder()
        self.glyph_set = self.tt.getGlyphSet()
        hhea = self.tt["hhea"]
        os2 = self.tt["OS/2"]
        self.ascent = getattr(os2, "sTypoAscender", hhea.ascent) / self.upem
        self.descent = abs(getattr(os2, "sTypoDescender", hhea.descent)) / self.upem

    def shape_single(self, text: str, size: float, rtl: bool) -> tuple[str, float]:
        missing = sorted({ch for ch in text if ord(ch) not in self.cmap and ch not in " \t\n"})
        if missing:
            raise AssertionError(f"Missing glyphs {missing!r} in text: {text!r}")
        buf = hb.Buffer()
        buf.add_str(text)
        buf.direction = "rtl" if rtl else "ltr"
        buf.script = "arab" if rtl else "latn"
        buf.language = "ku" if rtl else "en"
        buf.cluster_level = hb.BufferClusterLevel.MONOTONE_CHARACTERS
        hb.shape(self.hb_font, buf, {"kern": True, "liga": True, "calt": True})
        scale = size / self.upem
        pen = SVGPathPen(self.glyph_set)
        x = 0.0
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            gname = self.order[info.codepoint]
            tpen = TransformPen(
                pen,
                (scale, 0, 0, -scale, x + pos.x_offset * scale, -pos.y_offset * scale),
            )
            self.glyph_set[gname].draw(tpen)
            x += pos.x_advance * scale
        return pen.getCommands(), x


LAT_FOR = {"ar_bold": "lat_bold", "ar_med": "lat_med", "naskh": "lat_med"}


def char_dir(ch: str) -> str:
    b = unicodedata.bidirectional(ch)
    if b in ("R", "AL", "AN"):
        return "R"
    if b in ("L", "EN"):
        return "L"
    return "N"


def split_isolates(text: str, base: str) -> list[tuple[str, str]]:
    """Honor explicit Unicode bidi isolates (LRI \u2066 / RLI \u2067 / PDI \u2069)."""
    out: list[tuple[str, str]] = []
    buf = ""
    stack: list[str] = []
    for ch in text:
        if ch in ("\u2066", "\u2067"):
            if buf:
                out.append((stack[-1] if stack else base, buf))
                buf = ""
            stack.append("L" if ch == "\u2066" else "R")
        elif ch == "\u2069" and stack:
            if buf:
                out.append((stack[-1], buf))
                buf = ""
            stack.pop()
        else:
            buf += ch
    if buf:
        out.append((stack[-1] if stack else base, buf))
    return out


def shape_mixed(font_key: str, text: str, size: float, rtl: bool) -> tuple[str, float]:
    """Itemize into R/L runs (UBA N1/N2 neutral resolution), shape each run with
    HarfBuzz in its own script/direction, then place runs in paragraph visual order.
    Prevents embedded Latin handles/URLs/English phrases from reversing inside RTL lines."""
    if not text:
        return "", 0.0
    base = "R" if rtl else "L"
    runs: list[tuple[str, str]] = []
    for seg_dir, seg in split_isolates(text, base):
        kinds = [char_dir(ch) for ch in seg]
        for k in range(len(seg) - 1):
            # Handle/phone sigils directly attached to a Latin/digit token stay with that token.
            if seg[k] in "@+" and kinds[k] == "N" and kinds[k + 1] == "L":
                kinds[k] = "L"
        i = 0
        while i < len(seg):
            if kinds[i] != "N":
                i += 1
                continue
            j = i
            while j < len(seg) and kinds[j] == "N":
                j += 1
            left = next((kinds[k] for k in range(i - 1, -1, -1) if kinds[k] != "N"), None)
            right = kinds[j] if j < len(seg) else None
            resolved = left if left is not None and left == right else seg_dir
            for k in range(i, j):
                kinds[k] = resolved
            i = j
        for ch, kind in zip(seg, kinds):
            if runs and runs[-1][0] == kind:
                runs[-1] = (kind, runs[-1][1] + ch)
            else:
                runs.append((kind, ch))

    shaped: list[tuple[str, str, float]] = []
    for kind, run_text in runs:
        run_rtl = kind == "R"
        fk = font_key if run_rtl or font_key.startswith("lat_") else LAT_FOR[font_key]
        d, w = FONTS[fk].shape_single(run_text, size, run_rtl)
        shaped.append((kind, d, w))

    total_w = sum(w for _, _, w in shaped)
    ordered = list(reversed(shaped)) if rtl else shaped
    x = 0.0
    parts: list[str] = []
    for _, d, w in ordered:
        if d:
            parts.append(f'<path d="{d}" transform="translate({x:.2f}, 0)"/>')
        x += w
    return "".join(parts), total_w


FONTS: dict[str, FontPack] = {}


def init_fonts() -> None:
    FONTS["ar_bold"] = FontPack("NotoSansArabic[wdth,wght].ttf", {"wght": 700, "wdth": 100})
    FONTS["ar_med"] = FontPack("NotoSansArabic[wdth,wght].ttf", {"wght": 500, "wdth": 100})
    FONTS["naskh"] = FontPack("NotoNaskhArabic[wght].ttf", {"wght": 500})
    FONTS["lat_bold"] = FontPack("Inter[opsz,wght].ttf", {"wght": 700, "opsz": 28})
    FONTS["lat_med"] = FontPack("Inter[opsz,wght].ttf", {"wght": 500, "opsz": 20})


class Canvas:
    def __init__(self, width: int, height: int, bg: str, name: str):
        self.w = width
        self.h = height
        self.name = name
        self.defs: list[str] = []
        self.body: list[str] = [f'<rect width="{width}" height="{height}" fill="{bg}"/>']

    def add(self, frag: str) -> None:
        self.body.append(frag)

    def rect(self, x: float, y: float, w: float, h: float, fill: str, rx: float = 0, stroke: str | None = None, sw: float = 2) -> None:
        s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
        self.add(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx:.1f}" fill="{fill}"{s}/>')

    def circle(self, cx: float, cy: float, r: float, fill: str = "none", stroke: str | None = None, sw: float = 2) -> None:
        s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
        self.add(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}"{s}/>')

    def text(
        self,
        text: str,
        *,
        x_right_or_left: float,
        baseline: float,
        size: float,
        font: str,
        fill: str,
        bg: str,
        align: str = "right",
        rtl: bool = True,
        min_contrast: float = 4.5,
    ) -> float:
        fp = FONTS[font]
        d, run_w = shape_mixed(font, text, size, rtl)
        if align == "right":
            x = x_right_or_left - run_w
            assert x >= 20, f"{self.name}: right-aligned overflow ({x:.1f} < 20): {text}"
        elif align == "center":
            x = x_right_or_left - run_w / 2
            assert x >= 16 and x + run_w <= self.w - 16, f"{self.name}: center overflow: {text}"
        else:
            x = x_right_or_left
            assert x + run_w <= self.w - 20, f"{self.name}: left overflow ({x + run_w:.1f}): {text}"
        check_contrast(fill, bg, min_contrast, f"{self.name}: {text[:28]}")
        COPY_LOG.append({
            "asset": self.name,
            "text": text,
            "size_px": size,
            "font": font,
            "align": align,
            "rtl": rtl,
            "fill": fill,
            "bg": bg,
        })
        self.add(f'<g transform="translate({x:.2f}, {baseline:.2f})" fill="{fill}">{d}</g>')
        return baseline + fp.descent * size

    def wrap_rtl(
        self,
        text: str,
        *,
        right: float,
        top_baseline: float,
        max_w: float,
        size: float,
        line_height: float,
        font: str = "ar_med",
        fill: str = C["ink"],
        bg: str = C["canvas"],
        max_lines: int = 4,
    ) -> float:
        fp = FONTS[font]
        words = text.split()
        lines: list[str] = []
        cur = ""
        for word in words:
            cand = f"{cur} {word}".strip()
            if shape_mixed(font, cand, size, True)[1] <= max_w or not cur:
                cur = cand
            else:
                lines.append(cur)
                cur = word
        if cur:
            lines.append(cur)
        if len(lines) > max_lines:
            raise AssertionError(f"{self.name}: wrapped into {len(lines)} lines (>{max_lines}): {text}")
        y = top_baseline
        for i, line in enumerate(lines):
            y = self.text(line, x_right_or_left=right, baseline=top_baseline + i * line_height, size=size, font=font, fill=fill, bg=bg, align="right")
        return top_baseline + (len(lines) - 1) * line_height + fp.descent * size

    def portrait_arch(self, cx: float, top: float, w: float, h: float, data_uri: str, clip_id: str) -> None:
        x = cx - w / 2
        r = w / 2
        d = (
            f"M {x:.1f} {top + r:.1f} "
            f"A {r:.1f} {r:.1f} 0 0 1 {x + w:.1f} {top + r:.1f} "
            f"L {x + w:.1f} {top + h:.1f} "
            f"Q {x + w:.1f} {top + h + 0:.1f} {x + w - 24:.1f} {top + h:.1f} "
            f"L {x + 24:.1f} {top + h:.1f} "
            f"Q {x:.1f} {top + h:.1f} {x:.1f} {top + h - 24:.1f} Z"
        )
        self.defs.append(f'<clipPath id="{clip_id}"><path d="{d}"/></clipPath>')
        self.add(f'<path d="{d}" fill="{C["pine700"]}" stroke="{C["pine100"]}" stroke-opacity="0.45" stroke-width="3"/>')
        # Portrait is 592x980 (aspect ~0.604); arch w/h ~0.62 fits without cropping head.
        self.add(
            f'<image href="{data_uri}" x="{x:.1f}" y="{top:.1f}" width="{w:.1f}" '
            f'height="{h:.1f}" preserveAspectRatio="xMidYMid slice" clip-path="url(#{clip_id})"/>'
        )

    def to_svg(self) -> str:
        defs = f"<defs>{''.join(self.defs)}</defs>" if self.defs else ""
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" '
            f'viewBox="0 0 {self.w} {self.h}" role="img" aria-label="{html.escape(self.name)}">'
            f"{defs}{''.join(self.body)}</svg>"
        )


def icon_check(cx: float, cy: float, r: float, fg: str, ring: str) -> str:
    return (
        f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{ring}" stroke-width="4"/>'
        f'<path d="M {cx - r * 0.42:.1f} {cy:.1f} L {cx - r * 0.1:.1f} {cy + r * 0.32:.1f} '
        f'L {cx + r * 0.45:.1f} {cy - r * 0.3:.1f}" fill="none" stroke="{fg}" stroke-width="5" '
        f'stroke-linecap="round" stroke-linejoin="round"/>'
    )


def icon_warn(cx: float, cy: float, r: float, fg: str, bg: str) -> str:
    return (
        f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{bg}"/>'
        f'<path d="M {cx} {cy - r * 0.55:.1f} L {cx + r * 0.58:.1f} {cy + r * 0.45:.1f} '
        f'L {cx - r * 0.58:.1f} {cy + r * 0.45:.1f} Z" fill="none" stroke="{fg}" stroke-width="4" stroke-linejoin="round"/>'
        f'<line x1="{cx}" y1="{cy - r * 0.22:.1f}" x2="{cx}" y2="{cy + r * 0.14:.1f}" stroke="{fg}" stroke-width="4.5" stroke-linecap="round"/>'
        f'<circle cx="{cx}" cy="{cy + r * 0.3:.1f}" r="2.6" fill="{fg}"/>'
    )


def badge_hsn(c: Canvas, x: float, y: float, dark: bool) -> None:
    bg = C["pine800"] if not dark else C["pine950"]
    fg = C["onDark"]
    c.rect(x, y, 58, 58, bg, rx=14, stroke=C["pine100"] if dark else None, sw=2)
    c.text("HSN", x_right_or_left=x + 29, baseline=y + 37, size=19, font="lat_bold", fill=fg, bg=bg, align="center", rtl=False)


def draw_swipe_hint(c: Canvas, right: float, baseline: float, fg: str, bg: str) -> None:
    label = "بەرەو لای چەپ"
    run_w = shape_mixed("ar_med", label, 30, True)[1]
    c.text(label, x_right_or_left=right, baseline=baseline, size=30, font="ar_med", fill=fg, bg=bg)
    ax = right - run_w - 56
    ay = baseline - 10
    c.add(
        f'<path d="M {ax + 36:.1f} {ay:.1f} H {ax:.1f} M {ax + 12:.1f} {ay - 10:.1f} '
        f'L {ax:.1f} {ay:.1f} L {ax + 12:.1f} {ay + 10:.1f}" fill="none" stroke="{fg}" '
        f'stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
    )


def footer_carousel(c: Canvas, idx: int, total: int, dark: bool = False) -> None:
    y = c.h - 84
    bg = C["pine950"] if dark else C["canvas"]
    fg = C["onDark2"] if dark else C["ink2"]
    # Dots on left; CTA on right (RTL reading: brand/CTA first from right)
    for i in range(total):
        active = i == idx - 1
        c.circle(96 + i * 26, y + 6, 7 if active else 5, fill=C["pine500"] if active and not dark else (C["pine100"] if active else C["line"]))
    c.text(f"{idx} / {total}", x_right_or_left=96, baseline=y + 42, size=18, font="lat_med", fill=fg, bg=bg, align="left", rtl=False)
    c.text(
        "د. هەرمان صابر نانەکەلی · CMC هەولێر",
        x_right_or_left=c.w - 88,
        baseline=y + 14,
        size=25,
        font="ar_med",
        fill=C["onDark"] if dark else C["pine800"],
        bg=bg,
        align="right",
    )


def build_carousel_1(portrait: str) -> list[tuple[str, Canvas]]:
    slides: list[tuple[str, Canvas]] = []
    W, H, M = 1080, 1350, 88

    # Slide 1 — Cover
    c = Canvas(W, H, C["pine950"], "carousel-1-slide-01")
    c.rect(0, 0, W, 560, C["pine800"])
    badge_hsn(c, M, 72, dark=True)
    c.text("زانیاری نەشتەرگەری", x_right_or_left=W - M, baseline=116, size=28, font="ar_med", fill=C["onDark2"], bg=C["pine800"])
    c.add(icon_warn(W - M - 44, 300, 46, C["alert"], C["alertBg"]))
    c.wrap_rtl("بەردی زەرداو", right=W - M, top_baseline=415, max_w=W - 2 * M - 110, size=82, line_height=102, font="ar_bold", fill=C["onDark"], bg=C["pine800"], max_lines=1)
    c.wrap_rtl("+ ئەم ٤ نیشانەیە", right=W - M, top_baseline=645, max_w=W - 2 * M, size=66, line_height=88, font="ar_bold", fill=C["goldLight"], bg=C["pine950"], max_lines=1)
    c.wrap_rtl("پێویستی بە پشکنینی خێرا هەیە", right=W - M, top_baseline=755, max_w=W - 2 * M, size=50, line_height=70, font="ar_bold", fill=C["onDark"], bg=C["pine950"], max_lines=1)
    c.rect(M, 860, W - 2 * M, 250, C["pine900"], rx=28, stroke=C["pine700"], sw=2)
    c.wrap_rtl(
        "ئەگەر یەکێک لەم نیشانانەت هەبوو، دوا مەخە — هەندێک جار نیشانەی گیران یان گۆڕانەکە بە بۆری زەرداوە.",
        right=W - M - 36, top_baseline=945, max_w=W - 2 * M - 72, size=36, line_height=58, font="ar_med", fill=C["onDark2"], bg=C["pine900"], max_lines=3,
    )
    draw_swipe_hint(c, W - M, 1200, C["pine100"], C["pine950"])
    footer_carousel(c, 1, 5, dark=True)
    slides.append(("slide-01-cover", c))

    items = [
        (
            "١",
            "ژانی بەردەوامی سەرەوەی سک",
            "بەتایبەت لای ڕاست یان ناوەڕاستی سەرەوەی سک، کە بۆ چەند کاتژمێرێک ئارام نەبێتەوە یان بێتە تایەن و پشت.",
        ),
        (
            "٢",
            "تا و بەزەیان لەگەڵ ژان",
            "تا یان بۆڕینەوە لەگەڵ ژانی سک دەتوانێت نیشانەی گیرانی تورەکەی زەرداو بێت و پێویستی بە هەڵسەنگاندنی خێرا هەیە.",
        ),
        (
            "٣",
            "زەردبوونی چاو یان پێست",
            "هەناسەڕەشک، میزی ڕەنگتۆخ یان کاکڵی زۆر کاڵ ڕەنگە نیشانەی گۆڕانەی بەرد بۆ ناو بۆری زەرداو بێت.",
        ),
        (
            "٤",
            "بەهۆڕینەوەی دووبارەبوونەوە",
            "ئەگەر بەهۆڕینەوە ڕێگەت نەدات خواردنەوە و شلە بخۆیتەوە، یان لەگەڵ ژان و تا بێت، پشکنین دوا مەخە.",
        ),
    ]
    for idx, (num, title, body) in enumerate(items, start=2):
        c = Canvas(W, H, C["canvas"], f"carousel-1-slide-0{idx}")
        c.rect(0, 0, W, 22, C["pine800"])
        badge_hsn(c, M, 74, dark=False)
        c.text("بەردی زەرداو · نیشانە ناڕەحەتکەرەکان", x_right_or_left=W - M, baseline=118, size=28, font="ar_med", fill=C["pine700"], bg=C["canvas"])
        c.circle(W - M - 62, 310, 62, fill=C["alertBg"], stroke=C["alert"], sw=3)
        c.text(num, x_right_or_left=W - M - 62, baseline=338, size=56, font="ar_bold", fill=C["alert"], bg=C["alertBg"], align="center")
        c.text("نیشانە", x_right_or_left=W - M - 150, baseline=325, size=34, font="ar_med", fill=C["ink2"], bg=C["canvas"])
        y_end = c.wrap_rtl(title, right=W - M, top_baseline=485, max_w=W - 2 * M, size=62, line_height=84, font="ar_bold", fill=C["ink"], bg=C["canvas"], max_lines=2)
        c.rect(M, y_end + 48, 120, 8, C["alert"], rx=4)
        # Right-aligned accent bar for RTL
        c.body[-1] = f'<rect x="{W - M - 120}" y="{y_end + 48:.1f}" width="120" height="8" rx="4" fill="{C["alert"]}"/>'
        c.wrap_rtl(body, right=W - M, top_baseline=y_end + 145, max_w=W - 2 * M, size=42, line_height=70, font="naskh", fill=C["ink2"], bg=C["canvas"], max_lines=5)
        c.rect(M, 1040, W - 2 * M, 150, C["alertBg"], rx=24)
        c.add(icon_warn(W - M - 52, 1115, 28, C["alert"], C["alertBg"]))
        c.wrap_rtl(
            "لە کاتی تا یان ژانی تونددا سەردانی فریاکەوتن بکە.",
            right=W - M - 100, top_baseline=1105, max_w=W - 2 * M - 140, size=33, line_height=52, font="ar_med", fill=C["alert"], bg=C["alertBg"], max_lines=2,
        )
        footer_carousel(c, idx, 5)
        slides.append((f"slide-0{idx}-flag-{idx - 1}", c))

    # Slide 5 — CTA / Save
    c = Canvas(W, H, C["canvas"], "carousel-1-slide-05")
    c.rect(0, 0, W, 430, C["pine800"])
    c.text("هەنگاوی داهاتوو", x_right_or_left=W - M, baseline=120, size=30, font="ar_med", fill=C["onDark2"], bg=C["pine800"])
    c.wrap_rtl("سۆنارەکەت ئامادە بێت", right=W - M, top_baseline=235, max_w=W - 2 * M, size=62, line_height=84, font="ar_bold", fill=C["onDark"], bg=C["pine800"], max_lines=1)
    c.wrap_rtl(
        "بڕیاری چاودێری یان نەشتەرگەری بە نازوور، دوای پشکنین و بینینی سۆنار دادەنرێت.",
        right=W - M, top_baseline=330, max_w=W - 2 * M, size=34, line_height=54, font="ar_med", fill=C["onDark2"], bg=C["pine800"], max_lines=2,
    )
    for i, line in enumerate([
        "١. هەلیگرە لای خۆت یان بینێرە بۆ کەسێکی خێزانەکەت",
        "٢. سۆنار و پشکنینی خوێنەکانت کۆ بکەرەوە",
        "٣. نۆرە لە لینکی بایۆ وەربگرە یان لە واتساپ پرسیار بکە",
    ]):
        yy = 515 + i * 118
        c.rect(M, yy - 44, W - 2 * M, 96, C["white"], rx=22, stroke=C["line"])
        c.add(icon_check(W - M - 46, yy + 4, 22, C["pine800"], C["pine700"]))
        c.wrap_rtl(line, right=W - M - 86, top_baseline=yy + 14, max_w=W - 2 * M - 120, size=31, line_height=46, font="ar_med", fill=C["ink"], bg=C["white"], max_lines=2)
    c.rect(M, 905, W - 2 * M, 290, C["pine950"], rx=28)
    c.text("کاتەکانی نۆرینگە · CMC ڕێگای کۆیە", x_right_or_left=W - M - 36, baseline=975, size=32, font="ar_bold", fill=C["onDark"], bg=C["pine950"])
    c.text("شەممە–چوارشەممە (پێنجشەممە و هەینی داخراوە)", x_right_or_left=W - M - 36, baseline=1035, size=29, font="ar_med", fill=C["onDark2"], bg=C["pine950"])
    c.text("16:00–19:30", x_right_or_left=W - M - 36, baseline=1105, size=40, font="lat_bold", fill=C["goldLight"], bg=C["pine950"], rtl=False)
    c.text("+964 750 357 7951", x_right_or_left=M + 36, baseline=1105, size=32, font="lat_bold", fill=C["onDark"], bg=C["pine950"], align="left", rtl=False)
    c.text("ئەم ناودێرە بۆ زانیاری گشتییە و جێگای پشکنینی پزیشکی ناگرێتەوە.", x_right_or_left=W - M, baseline=1242, size=24, font="ar_med", fill=C["ink2"], bg=C["canvas"])
    footer_carousel(c, 5, 5)
    slides.append(("slide-05-cta-save", c))
    return slides


def build_carousel_2() -> list[tuple[str, Canvas]]:
    W, H, M = 1080, 1350, 88
    slides: list[tuple[str, Canvas]] = []

    c = Canvas(W, H, C["canvas"], "carousel-2-slide-01")
    c.rect(0, 0, W, 540, C["pine800"])
    badge_hsn(c, M, 72, dark=True)
    c.text("ئامادەکاری سەردان", x_right_or_left=W - M, baseline=116, size=28, font="ar_med", fill=C["onDark2"], bg=C["pine800"])
    c.add(icon_check(W - M - 50, 260, 42, C["pine950"], C["pine100"]))
    c.wrap_rtl("پێش سەردانی نۆرینگە", right=W - M, top_baseline=410, max_w=W - 2 * M - 120, size=64, line_height=86, font="ar_bold", fill=C["onDark"], bg=C["pine800"], max_lines=2)
    c.wrap_rtl("ئەم ٤ شتە لەگەڵ خۆت بهێنە", right=W - M, top_baseline=650, max_w=W - 2 * M, size=58, line_height=80, font="ar_bold", fill=C["pine950"], bg=C["canvas"], max_lines=1)
    c.wrap_rtl(
        "کاتی سەردانەکەت کاراتر دەبێت و یارمەتی نەشتەرگەر دەدات وەڵامی پرسیارەکانت وردتر بدات.",
        right=W - M, top_baseline=755, max_w=W - 2 * M, size=40, line_height=66, font="naskh", fill=C["ink2"], bg=C["canvas"], max_lines=3,
    )
    c.rect(M, 960, W - 2 * M, 180, C["pine50"], rx=26, stroke=C["pine100"])
    c.text("CMC · شەقامی کۆیە · هەولێر", x_right_or_left=W - M - 32, baseline=1035, size=34, font="ar_bold", fill=C["pine800"], bg=C["pine50"])
    c.text("شەممە–چوارشەممە · پێنجشەممە و هەینی داخراوە", x_right_or_left=W - M - 32, baseline=1095, size=29, font="ar_med", fill=C["ink2"], bg=C["pine50"])
    draw_swipe_hint(c, W - M, 1225, C["pine700"], C["canvas"])
    footer_carousel(c, 1, 5)
    slides.append(("slide-01-cover", c))

    items = [
        ("١", "سۆنار و خوێن", "نوێترین ڕاپۆرتی سۆنار، سیتي سکان یان پشکنینی خوێنەکانت بهێنە — تەنانەت ئەگەر لە نەخۆشخانەیەکی تر ئەنجام درابن."),
        ("٢", "لیستی دەرمانەکان", "ناوی هەموو دەرمان و ڤیتامینێک بنووسە، بەتایبەت تەنککەرەوەکانی خوێن و دەرمانی شەکرە."),
        ("٣", "مێژووی نەشتەرگەری", "ڕاپۆرتی هەر نەشتەرگەرییەکی پێشوو یان هەستیاری بە دەرمان و سرکاری، ئەگەر هەبێت."),
        ("٤", "پرسیارەکانت", "گرنگترین ٢–٣ پرسیارەکەت لە مۆبایلت بنووسە بۆ ئەوەی لە کاتی سەردان لەبیرت نەچن."),
    ]
    for idx, (num, title, body) in enumerate(items, start=2):
        c = Canvas(W, H, C["canvas"], f"carousel-2-slide-0{idx}")
        c.rect(0, 0, W, 22, C["pine800"])
        badge_hsn(c, M, 74, dark=False)
        c.text("ئامادەکاری سەردان · CMC", x_right_or_left=W - M, baseline=118, size=28, font="ar_med", fill=C["pine700"], bg=C["canvas"])
        c.circle(W - M - 62, 310, 62, fill=C["pine50"], stroke=C["pine700"], sw=3)
        c.text(num, x_right_or_left=W - M - 62, baseline=338, size=56, font="ar_bold", fill=C["pine800"], bg=C["pine50"], align="center")
        c.text("بهێنە", x_right_or_left=W - M - 150, baseline=325, size=34, font="ar_med", fill=C["ink2"], bg=C["canvas"])
        y_end = c.wrap_rtl(title, right=W - M, top_baseline=485, max_w=W - 2 * M, size=64, line_height=86, font="ar_bold", fill=C["ink"], bg=C["canvas"], max_lines=2)
        c.rect(W - M - 120, y_end + 48, 120, 8, C["pine700"], rx=4)
        c.wrap_rtl(body, right=W - M, top_baseline=y_end + 145, max_w=W - 2 * M, size=43, line_height=72, font="naskh", fill=C["ink2"], bg=C["canvas"], max_lines=5)
        c.rect(M, 1040, W - 2 * M, 150, C["subtle"], rx=24)
        c.add(icon_check(W - M - 50, 1115, 26, C["pine800"], C["pine700"]))
        c.wrap_rtl(
            "دەتوانیت پێش سەردان وێنەی ڕاپۆرتەکانت لە واتساپ بنێریت.",
            right=W - M - 96, top_baseline=1105, max_w=W - 2 * M - 136, size=32, line_height=52, font="ar_med", fill=C["pine800"], bg=C["subtle"], max_lines=2,
        )
        footer_carousel(c, idx, 5)
        slides.append((f"slide-0{idx}-item-{idx - 1}", c))

    c = Canvas(W, H, C["pine950"], "carousel-2-slide-05")
    c.text("ئامادەیی بۆ سەردان؟", x_right_or_left=W - M, baseline=135, size=32, font="ar_med", fill=C["onDark2"], bg=C["pine950"])
    c.wrap_rtl("نۆرە وەربگرە یان واتساپ بنێرە", right=W - M, top_baseline=265, max_w=W - 2 * M, size=62, line_height=86, font="ar_bold", fill=C["onDark"], bg=C["pine950"], max_lines=2)
    c.rect(M, 400, W - 2 * M, 430, C["pine900"], rx=30, stroke=C["pine700"])
    for i, (k, v) in enumerate([
        ("ناونیشان", "نەخۆشخانەی CMC · شەقامی کۆیە"),
        ("ڕۆژەکان", "شەممە–چوارشەممە"),
        ("داخراوە", "پێنجشەممە و هەینی"),
    ]):
        yy = 485 + i * 112
        c.text(k, x_right_or_left=M + 36, baseline=yy, size=28, font="ar_med", fill=C["onDark2"], bg=C["pine900"], align="left")
        c.text(v, x_right_or_left=W - M - 36, baseline=yy, size=32, font="ar_bold", fill=C["onDark"], bg=C["pine900"])
    c.text("16:00–19:30", x_right_or_left=W / 2, baseline=795, size=44, font="lat_bold", fill=C["goldLight"], bg=C["pine900"], align="center", rtl=False)
    c.rect(M, 880, W - 2 * M, 120, C["white"], rx=24)
    c.text("کرتە لە لینکی بایۆ بکە · \u2066@doctorharman\u2069", x_right_or_left=W - M - 32, baseline=935, size=30, font="ar_bold", fill=C["pine800"], bg=C["white"])
    c.text("+964 750 357 7951", x_right_or_left=W / 2, baseline=982, size=30, font="lat_bold", fill=C["pine950"], bg=C["white"], align="center", rtl=False)
    c.wrap_rtl("ئەم پۆستە هەلیگرە لای خۆت — یارمەتیت دەدات پێش ڕۆیشتن هیچت لەبیر نەچێت.", right=W - M, top_baseline=1105, max_w=W - 2 * M, size=34, line_height=56, font="naskh", fill=C["onDark2"], bg=C["pine950"], max_lines=2)
    footer_carousel(c, 5, 5, dark=True)
    slides.append(("slide-05-book-whatsapp", c))
    return slides


def build_carousel_3() -> list[tuple[str, Canvas]]:
    """Month-2 carousel: 6 urgent signs → ER now (emergency-routing only)."""
    slides: list[tuple[str, Canvas]] = []
    W, H, M = 1080, 1350, 88

    c = Canvas(W, H, C["pine950"], "carousel-3-slide-01")
    c.rect(0, 0, W, 560, C["pine800"])
    badge_hsn(c, M, 72, dark=True)
    c.text("زانیاری نەشتەرگەری", x_right_or_left=W - M, baseline=116, size=28, font="ar_med", fill=C["onDark2"], bg=C["pine800"])
    c.add(icon_warn(W - M - 44, 300, 46, C["alert"], C["alertBg"]))
    c.wrap_rtl("ئەم ٦ نیشانە", right=W - M, top_baseline=415, max_w=W - 2 * M - 110, size=82, line_height=102, font="ar_bold", fill=C["onDark"], bg=C["pine800"], max_lines=1)
    c.wrap_rtl("یەکسەر بۆ نەخۆشخانە", right=W - M, top_baseline=645, max_w=W - 2 * M, size=62, line_height=84, font="ar_bold", fill=C["goldLight"], bg=C["pine950"], max_lines=1)
    c.wrap_rtl("چاوەڕوانی نۆرینگە ناکەن", right=W - M, top_baseline=755, max_w=W - 2 * M, size=50, line_height=70, font="ar_bold", fill=C["onDark"], bg=C["pine950"], max_lines=1)
    c.rect(M, 860, W - 2 * M, 250, C["pine900"], rx=28, stroke=C["pine700"], sw=2)
    c.wrap_rtl(
        "ئەگەر یەکێک لەم نیشانانەت هەبوو، بڕۆ بەشی فریاکەوتنی نەخۆشخانە — نەک چاوەڕوانی کاتی نۆرینگە.",
        right=W - M - 36, top_baseline=945, max_w=W - 2 * M - 72, size=36, line_height=58, font="ar_med", fill=C["onDark2"], bg=C["pine900"], max_lines=3,
    )
    draw_swipe_hint(c, W - M, 1200, C["pine100"], C["pine950"])
    footer_carousel(c, 1, 7, dark=True)
    slides.append(("slide-01-cover", c))

    items = [
        ("١", "گرێیەکی توند و ئازاردار", "کە ناتوانرێت بخرێتەوە — دەتوانێت نیشانەی گیرانی ئەستەر بێت. یەکسەر بۆ فریاکەوتن."),
        ("٢", "زەردبوونی چاو یان پێست", "لەگەڵ ئەشکە یان تووشبوون — پێویستی بە هەڵسەنگاندنی خێرای جگەر و تورەکەی زەرداوە."),
        ("٣", "برینی پێ لە نەخۆشی شەکرەدا", "وەرمکردن، ئاگر یان بۆن — هەفتەکەی ئێستا باشترە لە هەفتەی داهاتوو."),
        ("٤", "خوێن لە دەمدا یان لە ژێرەوە", "بە ئازار، سەرگیزان یان لاوازی — یەکسەر بۆ نەخۆشخانە."),
        ("٥", "گرێی مەمکی ڕەق یان گۆڕانی پێست", "سنووری مەمک یان خوێن لە سنوور — دوا مەخە بۆ هەڵسەنگاندن."),
        ("٦", "گرێی مل کە فشار دەخاتە سەر هەناسە", "قورسی دەستکردن یان قووتدان لەگەڵگرێی مل — هەڵسەنگاندنی خێرا."),
    ]
    for idx, (num, title, body) in enumerate(items, start=2):
        c = Canvas(W, H, C["canvas"], f"carousel-3-slide-0{idx}")
        c.rect(0, 0, W, 22, C["pine800"])
        badge_hsn(c, M, 74, dark=False)
        c.text("نیشانە ناڕەحەتکەرەکان", x_right_or_left=W - M, baseline=118, size=28, font="ar_med", fill=C["pine700"], bg=C["canvas"])
        c.circle(W - M - 62, 310, 62, fill=C["alertBg"], stroke=C["alert"], sw=3)
        c.text(num, x_right_or_left=W - M - 62, baseline=338, size=56, font="ar_bold", fill=C["alert"], bg=C["alertBg"], align="center")
        c.text("نیشانە", x_right_or_left=W - M - 150, baseline=325, size=34, font="ar_med", fill=C["ink2"], bg=C["canvas"])
        y_end = c.wrap_rtl(title, right=W - M, top_baseline=485, max_w=W - 2 * M, size=58, line_height=80, font="ar_bold", fill=C["ink"], bg=C["canvas"], max_lines=2)
        c.rect(W - M - 120, y_end + 48, 120, 8, C["alert"], rx=4)
        c.wrap_rtl(body, right=W - M, top_baseline=y_end + 145, max_w=W - 2 * M, size=42, line_height=70, font="naskh", fill=C["ink2"], bg=C["canvas"], max_lines=5)
        c.rect(M, 1040, W - 2 * M, 150, C["alertBg"], rx=24)
        c.add(icon_warn(W - M - 52, 1115, 28, C["alert"], C["alertBg"]))
        c.wrap_rtl(
            "ئەمانە چاوەڕوانی نۆرینگە ناکەن — بڕۆ بەشی فریاکەوتنی نەخۆشخانە.",
            right=W - M - 100, top_baseline=1105, max_w=W - 2 * M - 140, size=33, line_height=52, font="ar_med", fill=C["alert"], bg=C["alertBg"], max_lines=2,
        )
        footer_carousel(c, idx, 7)
        slides.append((f"slide-0{idx}-flag-{idx - 1}", c))

    c = Canvas(W, H, C["canvas"], "carousel-3-slide-08")
    c.rect(0, 0, W, 430, C["pine800"])
    c.text("بیرۆکەی کۆتایی", x_right_or_left=W - M, baseline=120, size=30, font="ar_med", fill=C["onDark2"], bg=C["pine800"])
    c.wrap_rtl("هەلیگرە لای خۆت", right=W - M, top_baseline=235, max_w=W - 2 * M, size=62, line_height=84, font="ar_bold", fill=C["onDark"], bg=C["pine800"], max_lines=1)
    c.wrap_rtl(
        "ئەم کارتە یارمەتیت دەدات لە کاتی پێویستیدا خێرتر بڕۆیتە نەخۆشخانە.",
        right=W - M, top_baseline=330, max_w=W - 2 * M, size=34, line_height=54, font="ar_med", fill=C["onDark2"], bg=C["pine800"], max_lines=2,
    )
    for i, line in enumerate([
        "١. هەلیگرە لای خۆت یان بنێرە بۆ کەسێکی خێزانەکەت",
        "٢. ئەگەر ئێستات یەکێک لەم نیشانانەت هەیە — بڕۆ نەخۆشخانە",
        "٣. بۆ نۆرەی پلانی نەشتەرگەری: لینکی بایۆ یان واتساپ",
    ]):
        yy = 515 + i * 118
        c.rect(M, yy - 44, W - 2 * M, 96, C["white"], rx=22, stroke=C["line"])
        c.add(icon_check(W - M - 46, yy + 4, 22, C["pine800"], C["pine700"]))
        c.wrap_rtl(line, right=W - M - 86, top_baseline=yy + 14, max_w=W - 2 * M - 120, size=31, line_height=46, font="ar_med", fill=C["ink"], bg=C["white"], max_lines=2)
    c.rect(M, 905, W - 2 * M, 290, C["pine950"], rx=28)
    c.text("کاتەکانی نۆرینگە · CMC ڕێگای کۆیە", x_right_or_left=W - M - 36, baseline=975, size=32, font="ar_bold", fill=C["onDark"], bg=C["pine950"])
    c.text("شەممە–چوارشەممە (پێنجشەممە و هەینی داخراوە)", x_right_or_left=W - M - 36, baseline=1035, size=29, font="ar_med", fill=C["onDark2"], bg=C["pine950"])
    c.text("16:00–19:30", x_right_or_left=W - M - 36, baseline=1105, size=40, font="lat_bold", fill=C["goldLight"], bg=C["pine950"], rtl=False)
    c.text("+964 750 357 7951", x_right_or_left=M + 36, baseline=1105, size=32, font="lat_bold", fill=C["onDark"], bg=C["pine950"], align="left", rtl=False)
    c.text("ئەم ناودێرە بۆ زانیاری گشتییە و جێگای پشکنینی پزیشکی ناگرێتەوە.", x_right_or_left=W - M, baseline=1242, size=24, font="ar_med", fill=C["ink2"], bg=C["canvas"])
    footer_carousel(c, 7, 7)
    slides.append(("slide-08-cta-save", c))
    return slides


def build_carousel_4() -> list[tuple[str, Canvas]]:
    """Month-2 carousel: post-surgery care checklist."""
    W, H, M = 1080, 1350, 88
    slides: list[tuple[str, Canvas]] = []

    c = Canvas(W, H, C["canvas"], "carousel-4-slide-01")
    c.rect(0, 0, W, 540, C["pine800"])
    badge_hsn(c, M, 72, dark=True)
    c.text("چاودێری پاش نەشتەرگەری", x_right_or_left=W - M, baseline=116, size=28, font="ar_med", fill=C["onDark2"], bg=C["pine800"])
    c.add(icon_check(W - M - 50, 260, 42, C["pine950"], C["pine100"]))
    c.wrap_rtl("دوای نەشتەرگەری", right=W - M, top_baseline=410, max_w=W - 2 * M - 120, size=64, line_height=86, font="ar_bold", fill=C["onDark"], bg=C["pine800"], max_lines=1)
    c.wrap_rtl("ئەم ٤ خاڵە بیر بکەرەوە", right=W - M, top_baseline=650, max_w=W - 2 * M, size=58, line_height=80, font="ar_bold", fill=C["pine950"], bg=C["canvas"], max_lines=1)
    c.wrap_rtl(
        "چاودێری سادە و ڕاست چەکنێکی باش و چاکبوونەوەییەکی ئارام دەداتەوە — هەلیگرە لای خۆت.",
        right=W - M, top_baseline=755, max_w=W - 2 * M, size=40, line_height=66, font="naskh", fill=C["ink2"], bg=C["canvas"], max_lines=3,
    )
    c.rect(M, 960, W - 2 * M, 180, C["pine50"], rx=26, stroke=C["pine100"])
    c.text("CMC · شەقامی کۆیە · هەولێر", x_right_or_left=W - M - 32, baseline=1035, size=34, font="ar_bold", fill=C["pine800"], bg=C["pine50"])
    c.text("شەممە–چوارشەممە · پێنجشەممە و هەینی داخراوە", x_right_or_left=W - M - 32, baseline=1095, size=29, font="ar_med", fill=C["ink2"], bg=C["pine50"])
    draw_swipe_hint(c, W - M, 1225, C["pine700"], C["canvas"])
    footer_carousel(c, 1, 5)
    slides.append(("slide-01-cover", c))

    items = [
        ("١", "ئازار و دەرمانەکان", "بەپێی ئەوەی نووسراوە بەکاربهێنە. دەرمانی تەنککەرەوەی خوێن تەنها لەگەڵ ڕێنمایی نەشتەرگەرەکەت."),
        ("٢", "چاودێری برین و چەکن", "شوێنەکە پاک و وشک بھێڵەوە و چاودێری نووسراوەکە بکە — چۆنیەتی چەکن بەپێی شوێن دەگۆڕێت."),
        ("٣", "ڕۆیشتن، کار و وەرزش", "کاری مەکتەبی زۆرجار لە چەند ڕۆژێکدا؛ باری قورس و وەرزشی توند چەند هەفتەیەک دوا — بەپێی ڕێنمایی."),
        ("٤", "کەی پێویستە بپرسیت؟", "ئەشکە، وەرمکردنی زیادە، خوێن یان ئازاری زیادە — سەردان بکە. سووزان، تا یان خوێنی توند — بڕۆ فریاکەوتن."),
    ]
    for idx, (num, title, body) in enumerate(items, start=2):
        c = Canvas(W, H, C["canvas"], f"carousel-4-slide-0{idx}")
        c.rect(0, 0, W, 22, C["pine800"])
        badge_hsn(c, M, 74, dark=False)
        c.text("چاودێری پاش نەشتەرگەری · CMC", x_right_or_left=W - M, baseline=118, size=28, font="ar_med", fill=C["pine700"], bg=C["canvas"])
        c.circle(W - M - 62, 310, 62, fill=C["pine50"], stroke=C["pine700"], sw=3)
        c.text(num, x_right_or_left=W - M - 62, baseline=338, size=56, font="ar_bold", fill=C["pine800"], bg=C["pine50"], align="center")
        c.text("گرنگە", x_right_or_left=W - M - 155, baseline=325, size=34, font="ar_med", fill=C["ink2"], bg=C["canvas"])
        y_end = c.wrap_rtl(title, right=W - M, top_baseline=485, max_w=W - 2 * M, size=64, line_height=86, font="ar_bold", fill=C["ink"], bg=C["canvas"], max_lines=2)
        c.rect(W - M - 120, y_end + 48, 120, 8, C["pine700"], rx=4)
        c.wrap_rtl(body, right=W - M, top_baseline=y_end + 145, max_w=W - 2 * M, size=43, line_height=72, font="naskh", fill=C["ink2"], bg=C["canvas"], max_lines=5)
        c.rect(M, 1040, W - 2 * M, 150, C["subtle"], rx=24)
        c.add(icon_check(W - M - 50, 1115, 26, C["pine800"], C["pine700"]))
        c.wrap_rtl(
            "چاودێری نووسراوەکەت لە کاتی دەرچوون پێت دەدرێت — پارێزراوی بکە.",
            right=W - M - 96, top_baseline=1105, max_w=W - 2 * M - 136, size=32, line_height=52, font="ar_med", fill=C["pine800"], bg=C["subtle"], max_lines=2,
        )
        footer_carousel(c, idx, 5)
        slides.append((f"slide-0{idx}-item-{idx - 1}", c))

    c = Canvas(W, H, C["pine950"], "carousel-4-slide-05")
    c.text("پرسیارت هەیە؟", x_right_or_left=W - M, baseline=135, size=32, font="ar_med", fill=C["onDark2"], bg=C["pine950"])
    c.wrap_rtl("نۆرە وەربگرە یان واتساپ بنێرە", right=W - M, top_baseline=265, max_w=W - 2 * M, size=62, line_height=86, font="ar_bold", fill=C["onDark"], bg=C["pine950"], max_lines=2)
    c.rect(M, 400, W - 2 * M, 430, C["pine900"], rx=30, stroke=C["pine700"])
    for i, (k, v) in enumerate([
        ("ناونیشان", "نەخۆشخانەی CMC · شەقامی کۆیە"),
        ("ڕۆژەکان", "شەممە–چوارشەممە"),
        ("داخراوە", "پێنجشەممە و هەینی"),
    ]):
        yy = 485 + i * 112
        c.text(k, x_right_or_left=M + 36, baseline=yy, size=28, font="ar_med", fill=C["onDark2"], bg=C["pine900"], align="left")
        c.text(v, x_right_or_left=W - M - 36, baseline=yy, size=32, font="ar_bold", fill=C["onDark"], bg=C["pine900"])
    c.text("16:00–19:30", x_right_or_left=W / 2, baseline=795, size=44, font="lat_bold", fill=C["goldLight"], bg=C["pine900"], align="center", rtl=False)
    c.rect(M, 880, W - 2 * M, 120, C["white"], rx=24)
    c.text("کرتە لە لینکی بایۆ بکە · \u2066@doctorharman\u2069", x_right_or_left=W - M - 32, baseline=935, size=30, font="ar_bold", fill=C["pine800"], bg=C["white"])
    c.text("+964 750 357 7951", x_right_or_left=W / 2, baseline=982, size=30, font="lat_bold", fill=C["pine950"], bg=C["white"], align="center", rtl=False)
    c.wrap_rtl("ئەم پۆستە هەلیگرە لای خۆت — یارمەتیت دەدات پاش نەشتەرگەری هیچت لەبیر نەچێت.", right=W - M, top_baseline=1105, max_w=W - 2 * M, size=34, line_height=56, font="naskh", fill=C["onDark2"], bg=C["pine950"], max_lines=2)
    footer_carousel(c, 5, 5, dark=True)
    slides.append(("slide-05-cta-save", c))
    return slides


def build_reel_kit(portrait: str) -> list[tuple[str, Canvas]]:
    W, H = 1080, 1920
    out: list[tuple[str, Canvas]] = []

    # Cover (9:16; top/bottom UI safe zones kept clear)
    c = Canvas(W, H, C["pine950"], "reel-cover-gallbladder")
    c.rect(0, 0, W, 930, C["pine800"])
    c.portrait_arch(W / 2, 200, 420, 695, portrait, "reel-cover-portrait")
    c.rect(W / 2 - 220, 130, 440, 62, C["pine950"], rx=31, stroke=C["pine100"], sw=2)
    c.text("٣٠ چرکە · زانیاری نەشتەرگەری", x_right_or_left=W / 2, baseline=173, size=26, font="ar_med", fill=C["onDark"], bg=C["pine950"], align="center")
    c.wrap_rtl("بەردی زەرداو", right=W - 80, top_baseline=1075, max_w=W - 160, size=84, line_height=104, font="ar_bold", fill=C["goldLight"], bg=C["pine950"], max_lines=1)
    c.wrap_rtl("بەبێ ژان — نەشتەرگەری دەویت؟", right=W - 80, top_baseline=1205, max_w=W - 160, size=62, line_height=86, font="ar_bold", fill=C["onDark"], bg=C["pine950"], max_lines=2)
    c.rect(W - 80 - 140, 1420, 140, 10, C["pine100"], rx=5)
    c.text("د. هەرمان صابر نانەکەلی", x_right_or_left=W - 80, baseline=1525, size=40, font="ar_bold", fill=C["onDark"], bg=C["pine950"])
    c.text("پسپۆڕی باڵای نەشتەرگەری گشتی، نازوور و قەڵەوی", x_right_or_left=W - 80, baseline=1590, size=30, font="ar_med", fill=C["onDark2"], bg=C["pine950"])
    c.text("MBChB · FICMS-GS · FICS · FLBS", x_right_or_left=W - 80, baseline=1650, size=26, font="lat_med", fill=C["pine100"], bg=C["pine950"], rtl=False)
    c.text("CMC Private Hospital · Erbil", x_right_or_left=80, baseline=1800, size=24, font="lat_med", fill=C["onDark2"], bg=C["pine950"], align="left", rtl=False)
    out.append(("reel-cover-gallbladder-9x16", c))

    # End card (2–3s hold)
    c = Canvas(W, H, C["pine800"], "reel-end-card-cta")
    c.portrait_arch(W / 2, 210, 300, 495, portrait, "reel-end-portrait")
    c.text("د. هەرمان صابر نانەکەلی", x_right_or_left=W / 2, baseline=800, size=46, font="ar_bold", fill=C["onDark"], bg=C["pine800"], align="center")
    c.text("CMC · ڕێگای کۆیە · هەولێر", x_right_or_left=W / 2, baseline=862, size=32, font="ar_med", fill=C["onDark2"], bg=C["pine800"], align="center")
    c.wrap_rtl("بۆ نۆرە یان ناردنی ڕاپۆرت لە واتساپ", right=W - 90, top_baseline=1015, max_w=W - 180, size=52, line_height=74, font="ar_bold", fill=C["onDark"], bg=C["pine800"], max_lines=2)
    c.rect(90, 1180, W - 180, 130, C["white"], rx=28)
    c.text("کرتە لە لینکی بایۆ بکە", x_right_or_left=W / 2, baseline=1262, size=44, font="ar_bold", fill=C["pine800"], bg=C["white"], align="center")
    c.rect(90, 1365, W - 180, 220, C["pine950"], rx=28)
    c.text("شەممە–چوارشەممە | پێنجشەممە و هەینی داخراوە", x_right_or_left=W / 2, baseline=1445, size=30, font="ar_med", fill=C["onDark2"], bg=C["pine950"], align="center")
    c.text("16:00–19:30  ·  +964 750 357 7951", x_right_or_left=W / 2, baseline=1535, size=32, font="lat_bold", fill=C["goldLight"], bg=C["pine950"], align="center", rtl=False)
    c.text("@doctorharman", x_right_or_left=W / 2, baseline=1700, size=30, font="lat_med", fill=C["onDark2"], bg=C["pine800"], align="center", rtl=False)
    out.append(("reel-end-card-cta-9x16", c))
    return out


REEL_COVERS_BATCH2: list[tuple[str, str, str, str | None]] = [
    ("reel-07-cover-recovery", "دوای لابردنی زەرداو", "کەی دەگەڕێیتەوە سەر کار؟", None),
    ("reel-08-cover-thyroid", "گرێی ڕژێنی دەرەقی", "هەمووی شێرپەنجە نییە", None),
    ("reel-09-cover-sleeve", "٤ هەفتەی یەکەم", "دوای بچووککردنەوەی گەدە", None),
    ("reel-10-cover-breast", "گرێی مەمک", "کەی پێویستە پشکنین بکرێت؟", None),
    (
        "reel-11-cover-ercp",
        "بەردی زەرداو",
        "نازوور یان ئەندۆسکۆپ (\u2066ERCP\u2069)؟",
        "هاوکاری لەگەڵ \u2066@cmch.private.hospital\u2069",
    ),
    ("reel-12-cover-qa", "وەڵامی پرسیارەکان", "زۆرترین پرسیاری ئەم مانگە", None),
]

REEL_COVERS_MONTH2: list[tuple[str, str, str, str | None]] = [
    ("reel-13-cover-mesh", "مێش (شەبەکە)", "ئایا ئاساییە؟", None),
    ("reel-14-cover-diabetic-foot", "برینی پێ لە شەکرەدا", "کەی دوا مەخەیت؟", None),
    ("reel-15-cover-first-visit", "یەکەم سەردان", "چۆن دەپێوێت؟", None),
    ("reel-16-cover-reflux", "ترشێتی لە دەمدا", "سووزانی سینگ — چی دەکرێت؟", None),
    ("reel-17-cover-ingrown-nail", "نینۆک-چەقیوی ناو گۆشت", "چارەسەری ڕاستەقینە چییە؟", None),
    ("reel-18-cover-endoscopy", "قاڵب و ئەندۆسکۆپ", "کەی پشکنین پێویستە؟", None),
    ("reel-19-cover-bariatric", "قەڵەوی — کام چارەسەر؟", "بەپێی تەندروستیت دادەنرێت", None),
    ("reel-20-cover-laparoscopy", "نازوور بە کونی بچووک", "چۆن کار دەکات؟", None),
    ("reel-21-cover-fna", "نموونەی سرنج", "پێش بڕیار — چی دەبێت؟", None),
    ("reel-22-cover-laser", "مایەسیری و ناسور", "چارەسەری لەیزەر و سادە", None),
    ("reel-23-cover-scars", "چەکن و چاودێری برین", "ڕێنمایی پاش نەشتەرگەری", None),
    ("reel-24-cover-qa2", "پرسیارەکانی ئەم مانگە", "وەڵامی ڕاستەوخۆ", None),
]


def build_reel_covers(portrait: str, items: list[tuple[str, str, str, str | None]]) -> list[tuple[str, Canvas]]:
    """9:16 hook covers (1080×1920), one per calendar Reel. Hooks copied verbatim from
    docs/instagram-growth/02 (batch 2) and 06 (month 2) calendars."""
    W, H = 1080, 1920
    out: list[tuple[str, Canvas]] = []
    for slug, title, subtitle, collab in items:
        c = Canvas(W, H, C["pine950"], slug)
        c.rect(0, 0, W, 930, C["pine800"])
        c.portrait_arch(W / 2, 200, 420, 695, portrait, "reel-cover-portrait")
        c.rect(W / 2 - 220, 130, 440, 62, C["pine950"], rx=31, stroke=C["pine100"], sw=2)
        c.text(
            "٣٠ چرکە · زانیاری نەشتەرگەری",
            x_right_or_left=W / 2,
            baseline=173,
            size=26,
            font="ar_med",
            fill=C["onDark"],
            bg=C["pine950"],
            align="center",
        )
        t_size = 76 if len(title) <= 18 else 62
        c.wrap_rtl(title, right=W - 80, top_baseline=1075, max_w=W - 160, size=t_size, line_height=96, font="ar_bold", fill=C["goldLight"], bg=C["pine950"], max_lines=1)
        c.wrap_rtl(subtitle, right=W - 80, top_baseline=1205, max_w=W - 160, size=56, line_height=80, font="ar_bold", fill=C["onDark"], bg=C["pine950"], max_lines=2)
        if collab:
            c.text(collab, x_right_or_left=W - 80, baseline=1355, size=28, font="ar_med", fill=C["onDark2"], bg=C["pine950"])
        c.rect(W - 80 - 140, 1420, 140, 10, C["pine100"], rx=5)
        c.text("د. هەرمان صابر نانەکەلی", x_right_or_left=W - 80, baseline=1525, size=40, font="ar_bold", fill=C["onDark"], bg=C["pine950"])
        c.text("پسپۆڕی باڵای نەشتەرگەری گشتی، نازوور و قەڵەوی", x_right_or_left=W - 80, baseline=1590, size=30, font="ar_med", fill=C["onDark2"], bg=C["pine950"])
        c.text("MBChB · FICMS-GS · FICS · FLBS", x_right_or_left=W - 80, baseline=1650, size=26, font="lat_med", fill=C["pine100"], bg=C["pine950"], rtl=False)
        c.text("CMC Private Hospital · Erbil", x_right_or_left=80, baseline=1800, size=24, font="lat_med", fill=C["onDark2"], bg=C["pine950"], align="left", rtl=False)
        out.append((f"{slug}-9x16", c))
    return out


def build_highlights() -> list[tuple[str, Canvas]]:
    # 1080x1080 with all content inside r<=300 safe circle for IG crop.
    items = [
        ("highlight-1-booking", "نۆرە | حجز", "calendar"),
        ("highlight-2-gallbladder-hernia", "زەرداو و فتق", "shield"),
        ("highlight-3-bariatric", "قەڵەوی | السمنة", "rings"),
        ("highlight-4-credentials", "بروانامەکان", "seal"),
    ]
    out: list[tuple[str, Canvas]] = []
    for slug, label, kind in items:
        c = Canvas(1080, 1080, C["pine800"], slug)
        c.circle(540, 540, 430, fill=C["pine950"], stroke=C["pine100"], sw=6)
        c.circle(540, 430, 96, fill=C["pine800"], stroke=C["pine100"], sw=4)
        if kind == "calendar":
            c.rect(500, 396, 80, 70, "none", rx=10, stroke=C["onDark"], sw=5)
            c.add(f'<line x1="500" y1="418" x2="580" y2="418" stroke="{C["onDark"]}" stroke-width="5"/>')
            c.add(icon_check(540, 444, 14, C["goldLight"], C["pine800"]))
        elif kind == "shield":
            c.add(f'<path d="M 540 380 L 586 398 L 580 448 Q 572 478 540 492 Q 508 478 500 448 L 494 398 Z" fill="none" stroke="{C["onDark"]}" stroke-width="5" stroke-linejoin="round"/>')
            c.add(f'<circle cx="540" cy="436" r="13" fill="{C["goldLight"]}"/>')
        elif kind == "rings":
            c.circle(522, 436, 28, stroke=C["onDark"], sw=5)
            c.circle(558, 436, 28, stroke=C["goldLight"], sw=5)
        else:
            c.add(icon_check(540, 426, 34, C["goldLight"], C["onDark"]))
            c.add(f'<path d="M 520 462 L 512 492 L 540 480 L 568 492 L 560 462" fill="{C["pine700"]}" stroke="{C["onDark"]}" stroke-width="4" stroke-linejoin="round"/>')
        c.text(label, x_right_or_left=540, baseline=640, size=44, font="ar_bold", fill=C["onDark"], bg=C["pine950"], align="center")
        c.text("DR. HARMAN · CMC", x_right_or_left=540, baseline=700, size=20, font="lat_bold", fill=C["onDark2"], bg=C["pine950"], align="center", rtl=False)
        out.append((slug, c))
    return out


def build_qr_card(portrait: str) -> tuple[Canvas, pathlib.Path]:
    # A6 @ 300 DPI: 105 x 148 mm = 1240 x 1748 px. Safe margin 90 px (~7.6 mm).
    W, H, M = 1240, 1748, 90
    c = Canvas(W, H, C["canvas"], "cmc-reception-qr-a6")
    c.rect(0, 0, W, 560, C["pine950"])
    c.portrait_arch(270, 90, 250, 412, portrait, "qr-portrait")
    c.wrap_rtl("د. هەرمان صابر نانەکەلی", right=W - M, top_baseline=170, max_w=730, size=48, line_height=64, font="ar_bold", fill=C["onDark"], bg=C["pine950"], max_lines=1)
    c.wrap_rtl("پسپۆڕی باڵای نەشتەرگەری گشتی و نازووری و هاوبەشی قەڵەوی", right=W - M, top_baseline=250, max_w=730, size=31, line_height=48, font="ar_med", fill=C["onDark2"], bg=C["pine950"], max_lines=2)
    c.text("MBChB · FICMS-GS · FICS · FLBS", x_right_or_left=W - M, baseline=385, size=24, font="lat_bold", fill=C["goldLight"], bg=C["pine950"], rtl=False)
    c.text("Senior Specialist · General, Laparoscopic & Bariatric Surgery", x_right_or_left=W - M, baseline=435, size=22, font="lat_med", fill=C["onDark2"], bg=C["pine950"], rtl=False)
    c.text("أخصائي أقدم في الجراحة العامة والمنظار وجراحة السمنة", x_right_or_left=W - M, baseline=492, size=28, font="ar_med", fill=C["onDark"], bg=C["pine950"])

    c.text("بۆ نۆرە یان واتساپ سکان بکە", x_right_or_left=W / 2, baseline=655, size=44, font="ar_bold", fill=C["pine950"], bg=C["canvas"], align="center")
    c.text("امسح للحجز أو واتساب  ·  Scan to book or WhatsApp", x_right_or_left=W / 2, baseline=712, size=27, font="ar_med", fill=C["ink2"], bg=C["canvas"], align="center")

    # QR matrix via segno, error correction M, >=4-module quiet zone on white card.
    qr = segno.make(QR_URL, error="m", micro=False, boost_error=True)
    n = qr.symbol_size(scale=1, border=0)[0]
    box = 560
    c.rect(W / 2 - box / 2, 755, box, box, C["white"], rx=28, stroke=C["line"], sw=3)
    pad = 48
    mod = (box - 2 * pad) / n
    ox = W / 2 - (n * mod) / 2
    oy = 755 + pad
    parts: list[str] = []
    for row in range(n):
        col = 0
        while col < n:
            if qr.matrix[row][col]:
                start = col
                while col < n and qr.matrix[row][col]:
                    col += 1
                parts.append(f"M {ox + start * mod:.2f} {oy + row * mod:.2f} h {(col - start) * mod:.2f} v {mod:.2f} h -{(col - start) * mod:.2f} Z")
            else:
                col += 1
    c.add(f'<path d="{" ".join(parts)}" fill="{C["pine950"]}"/>')
    c.text("dr-harman.vercel.app/ku", x_right_or_left=W / 2, baseline=1362, size=25, font="lat_med", fill=C["pine800"], bg=C["canvas"], align="center", rtl=False)

    c.rect(M, 1405, W - 2 * M, 250, C["pine800"], rx=26)
    c.text("CMC Private Hospital · Koya St · Erbil", x_right_or_left=W / 2, baseline=1465, size=26, font="lat_bold", fill=C["onDark"], bg=C["pine800"], align="center", rtl=False)
    c.text("شەممە–چوارشەممە | السبت–الأربعاء | Sat–Wed", x_right_or_left=W / 2, baseline=1525, size=29, font="ar_med", fill=C["onDark2"], bg=C["pine800"], align="center")
    c.text("پێنجشەممە و هەینی داخراوە · Thu & Fri closed", x_right_or_left=W / 2, baseline=1572, size=25, font="ar_med", fill=C["onDark2"], bg=C["pine800"], align="center")
    c.text("16:00–19:30  ·  +964 750 357 7951", x_right_or_left=W / 2, baseline=1625, size=30, font="lat_bold", fill=C["goldLight"], bg=C["pine800"], align="center", rtl=False)
    return c, qr


def render_pngs(jobs: list[tuple[pathlib.Path, pathlib.Path, int, int]]) -> None:
    """Render SVGs to PNGs in one Node/sharp invocation."""
    script = r"""
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const jobs = JSON.parse(fs.readFileSync(0, 'utf8'));
(async () => {
  for (const j of jobs) {
    const svg = fs.readFileSync(j.svg);
    // Unitless SVG px render 1:1 at density 72; enforce exact target pixel size.
    let p = sharp(svg, { density: 72 }).resize({ width: j.width, height: j.height, fit: 'fill' });
    await p.png({ compressionLevel: 9 }).toFile(j.png);
  }
  console.log('Rendered', jobs.length, 'PNGs');
})().catch(e => { console.error(e); process.exit(1); });
"""
    payload = [{"svg": str(svg), "png": str(png), "width": w, "height": h} for svg, png, w, h in jobs]
    subprocess.run(["node", "-e", script], input=json.dumps(payload).encode(), check=True, env={**os.environ, "NODE_PATH": str(NODE_MODULES)})


def main() -> None:
    init_fonts()
    portrait_uri = "data:image/jpeg;base64," + base64.b64encode(PORTRAIT_PATH.read_bytes()).decode()

    jobs: list[tuple[pathlib.Path, pathlib.Path, int, int]] = []
    manifest: dict[str, list[str]] = {}

    groups = [
        ("instagram/carousel-1-gallbladder-red-flags", build_carousel_1(portrait_uri)),
        ("instagram/carousel-2-appointment-checklist", build_carousel_2()),
        ("instagram/carousel-3-urgent-signs", build_carousel_3()),
        ("instagram/carousel-4-post-op-care", build_carousel_4()),
        ("instagram/reel-kit", build_reel_kit(portrait_uri)),
        ("instagram/reel-covers-batch-2", build_reel_covers(portrait_uri, REEL_COVERS_BATCH2)),
        ("instagram/reel-covers-month-2", build_reel_covers(portrait_uri, REEL_COVERS_MONTH2)),
        ("instagram/highlights", build_highlights()),
    ]
    for folder, canvases in groups:
        gdir = OUT / folder
        gdir.mkdir(parents=True, exist_ok=True)
        manifest[folder] = []
        for name, c in canvases:
            svg_path = gdir / f"{name}.svg"
            png_path = gdir / f"{name}.png"
            svg_path.write_text(c.to_svg(), encoding="utf-8")
            jobs.append((svg_path, png_path, c.w, c.h))
            manifest[folder].append(name)

    pdir = OUT / "print"
    pdir.mkdir(parents=True, exist_ok=True)
    qr_canvas, _ = build_qr_card(portrait_uri)
    qr_svg = pdir / "cmc-reception-qr-a6.svg"
    qr_png = pdir / "cmc-reception-qr-a6-300dpi.png"
    qr_svg.write_text(qr_canvas.to_svg(), encoding="utf-8")
    jobs.append((qr_svg, qr_png, 1240, 1748))

    render_pngs(jobs)

    # Exact A6 PDF (105 x 148 mm) at 300 DPI via Pillow resolution tag.
    img = Image.open(qr_png).convert("RGB")
    pdf_path = pdir / "cmc-reception-qr-a6-print.pdf"
    img.save(pdf_path, "PDF", resolution=300.0, title="Dr. Harman Saber Nanekeli — CMC Reception QR (A6)")

    # Contact sheet (thumbnails) for visual QA & quick review.
    thumbs = []
    for folder, names in manifest.items():
        for name in names:
            im = Image.open(OUT / folder / f"{name}.png").convert("RGB")
            im.thumbnail((300, 420))
            thumbs.append((f"{folder.split('/')[-1]}/{name}", im))
    im_qr = Image.open(qr_png).convert("RGB")
    im_qr.thumbnail((300, 420))
    thumbs.append(("print/a6-qr", im_qr))

    cols = 5
    rows = math.ceil(len(thumbs) / cols)
    cell_w, cell_h = 330, 470
    sheet = Image.new("RGB", (cols * cell_w, rows * cell_h), "#E6ECE9")
    from PIL import ImageDraw

    draw = ImageDraw.Draw(sheet)
    for i, (label, im) in enumerate(thumbs):
        cx = (i % cols) * cell_w
        cy = (i // cols) * cell_h
        sheet.paste(im, (cx + (cell_w - im.width) // 2, cy + 10))
        draw.text((cx + 12, cy + 440), label[:38], fill="#14201F")
    pview = OUT / "preview"
    pview.mkdir(parents=True, exist_ok=True)
    sheet.save(pview / "contact-sheet.jpg", quality=88)

    # Machine-readable QA artifact consumed by scripts/design/qa_brand.py.
    qa_dir = ROOT / "docs/brand-qa"
    qa_dir.mkdir(parents=True, exist_ok=True)
    (qa_dir / "graphic-copy-manifest.json").write_text(
        json.dumps({"strings": COPY_LOG, "total": len(COPY_LOG)}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    (qa_dir / "graphic-contrast-checks.json").write_text(
        json.dumps({"checks": CONTRAST_CHECKS, "min_observed": min(x["ratio"] for x in CONTRAST_CHECKS)}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    (OUT / "manifest.json").write_text(
        json.dumps({"qr_target": QR_URL, "a6_px_300dpi": [1240, 1748], "groups": manifest}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    total_bytes = sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file())
    print(f"Generated {len(jobs)} designs | {len(CONTRAST_CHECKS)} contrast checks (min {min(x['ratio'] for x in CONTRAST_CHECKS):.2f}:1) | {total_bytes / 1024:.0f} KB")


if __name__ == "__main__":
    main()
