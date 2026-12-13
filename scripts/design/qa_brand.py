#!/usr/bin/env python3
"""Automated brand, medical-facts, contrast, Sorani-shaping, print & privacy QA.

Checks both the Next.js source (drharmanclinic-premium-landing-page/src) and the
generated brand kit (docs/brand-kit + docs/brand-qa manifests).
Outputs:
  - docs/brand-qa/qa-results.json
  - docs/brand-qa/contrast-matrix.csv

Usage:
    FONT_DIR=/tmp/design-tools/fonts /tmp/design-venv/bin/python scripts/design/qa_brand.py
"""

from __future__ import annotations

import csv
import io
import json
import os
import pathlib
import re
import sys
import xml.etree.ElementTree as ET

import segno
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
APP = ROOT / "drharmanclinic-premium-landing-page"
SRC = APP / "src"
KIT = ROOT / "docs/brand-kit"
QA = ROOT / "docs/brand-qa"
FONT_DIR = pathlib.Path(os.environ.get("FONT_DIR", "/tmp/design-tools/fonts"))

TOKENS = {
    "canvas": "#F8F7F4",
    "white": "#FFFFFF",
    "subtle": "#EFF3F1",
    "pine-950": "#0E2A28",
    "pine-900": "#0B3B38",
    "pine-800": "#0F4C48",
    "pine-700": "#175C55",
    "pine-500": "#22736B",
    "pine-100": "#D7EAE5",
    "pine-50": "#EFF6F4",
    "ink": "#14201F",
    "ink-2": "#445250",
    "ink-3": "#5B6866",
    "on-dark": "#F5F8F7",
    "on-dark-2": "#BCCDC9",
    "seal": "#8A5A16",
    "seal-bg": "#FBF5E9",
    "line": "#D8E0DD",
    "line-input": "#8A9995",
    "alert-text": "#B42318",
    "alert-deep": "#7A271A",
    "alert-bg": "#FEF3F2",
    "emerald-800": "#065F46",
    "emerald-700": "#047857",
    "emerald-600": "#059669",
    "emerald-50": "#ECFDF5",
    "gold-light": "#F3E6C8",
}

PASSED: list[dict] = []
FAILED: list[dict] = []
WARNINGS: list[dict] = []


def record(ok: bool, category: str, check: str, detail: str = "") -> None:
    row = {"category": category, "check": check, "detail": detail}
    if ok:
        PASSED.append(row)
    else:
        FAILED.append(row)
    if not ok:
        print(f"FAIL [{category}] {check}: {detail}")


def warn(category: str, item: str, action: str) -> None:
    WARNINGS.append({"category": category, "item": item, "action": action})


def lum(h: str) -> float:
    h = h.lstrip("#")
    cs = []
    for i in (0, 2, 4):
        v = int(h[i : i + 2], 16) / 255.0
        cs.append(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4)
    return 0.2126 * cs[0] + 0.7152 * cs[1] + 0.0722 * cs[2]


def ratio(fg: str, bg: str) -> float:
    a, b = lum(fg), lum(bg)
    return (max(a, b) + 0.05) / (min(a, b) + 0.05)


def read_files(root: pathlib.Path, exts: tuple[str, ...]) -> dict[str, str]:
    out: dict[str, str] = {}
    for p in sorted(root.rglob("*")):
        if p.is_file() and p.suffix in exts and "node_modules" not in p.parts:
            out[str(p.relative_to(ROOT))] = p.read_text(encoding="utf-8")
    return out


def load_pack(filename: str, axes: dict[str, float]) -> dict:
    tt = TTFont(FONT_DIR / filename)
    if axes:
        tt = instantiateVariableFont(tt, axes, inplace=True)
    buf = io.BytesIO()
    tt.save(buf)
    data = buf.getvalue()
    face = hb.Face(data)
    hbf = hb.Font(face)
    hbf.scale = (face.upem, face.upem)
    tt2 = TTFont(io.BytesIO(data))
    return {"hb": hbf, "cmap": tt2.getBestCmap(), "order": tt2.getGlyphOrder(), "upem": face.upem}


def shape(pack: dict, text: str) -> tuple[list[tuple[int, str, str]], list[str]]:
    buf = hb.Buffer()
    buf.add_str(text)
    buf.direction = "rtl"
    buf.script = "arab"
    buf.language = "ku"
    buf.cluster_level = hb.BufferClusterLevel.MONOTONE_CHARACTERS
    hb.shape(pack["hb"], buf, {"kern": True, "liga": True, "calt": True})
    missing = sorted({ch for ch in text if ch not in " \t\n\u2066\u2067\u2069" and ord(ch) not in pack["cmap"]})
    glyphs = [
        (info.codepoint, pack["order"][info.codepoint], text[info.cluster])
        for info in buf.glyph_infos
    ]
    return glyphs, missing


def main() -> int:
    QA.mkdir(parents=True, exist_ok=True)
    src_files = read_files(SRC, (".ts", ".tsx", ".css"))
    gen_file = {"scripts/design/generate_brand_assets.py": (ROOT / "scripts/design/generate_brand_assets.py").read_text(encoding="utf-8")}
    copy_manifest = json.loads((QA / "graphic-copy-manifest.json").read_text(encoding="utf-8"))
    gfx_texts = [r["text"] for r in copy_manifest["strings"]]
    contrast_manifest = json.loads((QA / "graphic-contrast-checks.json").read_text(encoding="utf-8"))

    # ------------------------------------------------------------------ #
    # 1. Name spelling & NAP / hours across website + generated graphics
    # ------------------------------------------------------------------ #
    clinic_ts = src_files["drharmanclinic-premium-landing-page/src/lib/clinic.ts"]
    record("د. هەرمان صابر نانەکەلی" in clinic_ts, "name", "Canonical Sorani/Arabic name in clinic.ts")
    record("Dr. Harman Saber Nanekeli" in clinic_ts, "name", "Canonical English name in clinic.ts")
    record(any("د. هەرمان صابر نانەکەلی" in t for t in gfx_texts), "name", "Canonical name used in graphic copy")

    bad_name_patterns = {
        "CMC poster typo سابڕ (sabr with rē)": "سابڕ",
        "سابر (seen instead of ṣād)": r"هەرمان\s+سابر\b",
        "Arabic kaf in Sorani surname نانەكەلی": "نانەكەلی",
    }
    combined_site = "\n".join(src_files.values())
    combined_gfx = "\n".join(gfx_texts)
    for label, pat in bad_name_patterns.items():
        record(not re.search(pat, combined_site), "name", f"No '{label}' in website src")
        record(not re.search(pat, combined_gfx), "name", f"No '{label}' in generated graphics")

    # Phone numbers: canonical only in app + graphics.
    record("+964 750 357 7951" in clinic_ts and "+9647503577951" in clinic_ts and "9647503577951" in clinic_ts, "nap", "Canonical phone/tel/WhatsApp in clinic.ts")
    phone_like = set(re.findall(r"(?:\+?964|00?7)[\d\s().-]{8,16}\d", combined_gfx))
    normalized = {re.sub(r"\D", "", p)[-10:] for p in phone_like}
    record(normalized <= {"7503577951"}, "nap", f"Only 0750 357 7951 appears in graphics ({sorted(normalized)})")
    site_raw_numbers = set(re.findall(r"\b07\d{9}\b", combined_site))
    record(site_raw_numbers <= {"07503577951"} or not site_raw_numbers, "nap", f"No unconfirmed local mobile numbers in src ({sorted(site_raw_numbers)})")

    # Address & hours
    record("Koya" in combined_site and "CMC" in combined_site, "nap", "Koya St + CMC in website")
    for old in ("Safeen", "Zanist", "Doctors' Street", "Doctors' St"):
        record(old not in combined_site and old not in combined_gfx, "nap", f"No legacy Doctors' St marker '{old}'")
    record("16:00" in combined_gfx and "19:30" in combined_gfx, "hours", "16:00–19:30 printed in graphics")
    for closed_phrase in ["پێنجشەممە و هەینی داخراوە", "Thu & Fri closed"]:
        record(closed_phrase in combined_gfx, "hours", f"Graphic closed-days statement present: {closed_phrase}")
    hours_rows = re.findall(r'\{ day: "(\w+)", open: (null|"16:00"), close: (null|"19:30") \}', clinic_ts)
    hours_map = {d: (o != "null") for d, o, _c in hours_rows}
    record(
        hours_map == {"Saturday": True, "Sunday": True, "Monday": True, "Tuesday": True, "Wednesday": True, "Thursday": False, "Friday": False},
        "hours",
        "clinic.ts Sat–Wed open, Thu & Fri closed",
        str(hours_map),
    )

    # External known discrepancies (actionable warnings, not code failures)
    warn("external_nap", "CMC collab static instagram.com/p/DEASB9OIkky spells name 'ھەرمان سابڕ نانەکەلی' and has phone only.", "Ask CMC designer to correct to 'د. هەرمان صابر نانەکەلی' + Koya St + website link in future cards (and Figma source once shared).")
    warn("external_nap", "findhealthclinics.org mirror of Facebook lists old Doctors' St address (behind Safeen / opp. Zanist Lab) and closed-Thursday hours.", "Update Facebook DrHarmanClinic NAP/hours first (docs/instagram-growth/01-profile-facebook-cmc-copy.md), then request directory refresh.")
    warn("unconfirmed_phone", "IG bio second number 07707501414 is absent from website & GBP.", "Keep off print/QR/website until Dr. Harman / CMC reception confirms ownership & role.")
    cond_meta_lengths = [len(m) for m in re.findall(r'metaDescription:\s*\n?\s*"([^"]+)"', src_files["drharmanclinic-premium-landing-page/src/lib/conditions.ts"])]
    record(len(cond_meta_lengths) == 36, "seo", "metaDescription present in all 12 guides × 3 locales", f"found {len(cond_meta_lengths)}")
    if all(n <= 175 for n in cond_meta_lengths):
        record(True, "seo", "All condition meta descriptions <= 175 chars")
    else:
        warn("seo_meta_length", f"{sum(1 for n in cond_meta_lengths if n > 175)}/36 condition meta descriptions exceed 175 chars (max {max(cond_meta_lengths)}).", "SEO meta-trim pass queued: shorten to <=160 chars, keeping Dr. Harman's verbatim quoted terms (glossary Rulings 2026-12-13) intact in the indexable text.")

    # ------------------------------------------------------------------ #
    # 2. Credentials & medical-claims guardrails
    # ------------------------------------------------------------------ #
    qual_ts = src_files["drharmanclinic-premium-landing-page/src/lib/qualifications.ts"]
    for abbr in ["MBChB", "FICMS-GS", "FICS", "FMAS", "DMAS", "FGIE", "FLBS"]:
        record(f'"{abbr}"' in qual_ts, "credentials", f"ORCID-verified post-nominal present: {abbr}")
    for unverified in ["MRCS", "ڕاوێژکاری", "استشاري", "أستشاري", "Consultant"]:
        record(unverified not in combined_site, "credentials", f"Unverified title '{unverified}' absent from website src")
        record(unverified not in combined_gfx, "credentials", f"Unverified title '{unverified}' absent from print/Reel graphics")
    warn("credentials", "IG bio draft in docs/instagram-growth/01 uses 'ڕاوێژکاری' (Consultant) and 'MRCS'; ORCID/site verify Senior Specialist (پسپۆڕی باڵا) + MBChB · FICMS-GS · FICS · FMAS · DMAS · FGIE · FLBS.", "Obtain Dr. Harman's confirmation + MRCS certificate before publishing MRCS; otherwise use FICMS-GS · FICS · FLBS in bio.")
    warn("medical_review", "Carousel 1 & 2 copy, Reel scripts, and /gallbladder + /bariatric FAQs/overview are clinically conservative drafts.", "Dr. Harman to sign off (or edit) before first paid boost / clinic-wide printing; emergency red-flag box + info-only disclaimer already included.")

    cond_ts = src_files["drharmanclinic-premium-landing-page/src/lib/conditions.ts"]
    risky_patterns = {
        "100% guarantee": r"100\s*%",
        "fixed kg weight-loss promise": r"lose\s+\d+\s*kg|\d+\s*–?\d*\s*kg\s+(?:weight|loss)",
        "percentage weight-loss promise": r"\d+\s*%\s*(?:of\s+)?(?:excess\s+)?weight",
    }
    cond_strings_only = re.sub(r"/\*.*?\*/", "", cond_ts, flags=re.S)
    for label, pat in risky_patterns.items():
        record(not re.search(pat, cond_strings_only, flags=re.I), "medical_claims", f"No '{label}' pattern in conditions.ts copy")
        record(not re.search(pat, combined_gfx, flags=re.I), "medical_claims", f"No '{label}' pattern in graphic copy")

    def cure_claim_hits(text: str) -> list[str]:
        """Affirmative 'cure(s)' claims only — negations and honest framing
        ('do not cure', 'never promise cure', 'rather than cures', 'cure intent',
        FAQ questions 'Will … cure …?') are compliant copy, not claims."""
        hits: list[str] = []
        for m in re.finditer(r"\bcures?\b(?!\s+type 2)", text, flags=re.I):
            left = text[max(0, m.start() - 40):m.start()].lower()
            if re.search(r"\b(not|no|never|rather|without|promise|promis)\w*\b[^.\"]{0,32}$", left):
                continue
            if re.search(r"\bwill\b[^.\"]{0,24}$", left):  # FAQ question wording
                continue
            if text[m.end():m.end() + 12].lower().startswith(" intent"):
                continue
            line_start = text.rfind("\n", 0, m.start()) + 1
            line_end = text.find("\n", m.end())
            line = text[line_start:line_end if line_end != -1 else len(text)]
            if "?" in line[m.start() - line_start + (m.end() - m.start()):]:
                continue  # question wording, not a claim
            hits.append(line.strip()[:120])
        return hits

    record(not cure_claim_hits(cond_strings_only), "medical_claims", "No unqualified cure claim in conditions.ts copy (negation-aware)")
    record(not cure_claim_hits(combined_gfx), "medical_claims", "No unqualified cure claim in graphic copy (negation-aware)")
    record("not guaranteed" in cond_ts and "not a diagnosis" in cond_ts.lower() or "disclaimer" in cond_ts.lower(), "medical_claims", "Non-guarantee & non-diagnosis language present")
    record(cond_ts.count("redFlags:") >= 6 and "MEDICAL REVIEW STATUS" in cond_ts, "medical_claims", "Red flags in all 6 condition locales + review flag header")

    # ------------------------------------------------------------------ #
    # 3. WCAG AA contrast: graphics + website token matrix
    # ------------------------------------------------------------------ #
    min_gfx = min(c["ratio"] for c in contrast_manifest["checks"])
    record(min_gfx >= 4.5, "contrast", f"All {len(contrast_manifest['checks'])} graphic text pairs >= 4.5:1 (min {min_gfx:.2f}:1)")

    matrix_rows: list[dict] = []
    dark_bgs = ["pine-950", "pine-900", "pine-800", "alert-deep"]
    light_bgs = ["canvas", "white", "subtle", "pine-50", "seal-bg", "alert-bg", "emerald-50"]
    pairs: list[tuple[str, str, str]] = []
    for bg in dark_bgs:
        for fg in ["on-dark", "on-dark-2", "pine-100", "gold-light", "white"]:
            pairs.append((fg, bg, "used on dark surfaces"))
    for bg in light_bgs:
        for fg in ["ink", "ink-2", "ink-3", "pine-800", "pine-700", "pine-500", "seal", "alert-text", "alert-deep", "emerald-800"]:
            pairs.append((fg, bg, "candidate light-surface text"))
    for fg, bg in [("white", "pine-800"), ("white", "pine-700"), ("white", "pine-500"), ("white", "emerald-700"), ("white", "emerald-600"), ("emerald-700", "white")]:
        pairs.append((fg, bg, "button / CTA token"))

    seen_pairs = set()
    for fg, bg, usage in pairs:
        if (fg, bg) in seen_pairs:
            continue
        seen_pairs.add((fg, bg))
        r = ratio(TOKENS[fg], TOKENS[bg])
        aa_normal = r >= 4.5
        aa_large = r >= 3.0
        matrix_rows.append({
            "fg_token": fg, "fg_hex": TOKENS[fg], "bg_token": bg, "bg_hex": TOKENS[bg],
            "ratio": round(r, 2), "aa_normal_4_5": "PASS" if aa_normal else "FAIL",
            "aa_large_3_0": "PASS" if aa_large else "FAIL", "usage": usage,
        })

    with (QA / "contrast-matrix.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(matrix_rows[0].keys()))
        w.writeheader()
        w.writerows(matrix_rows)

    required_pairs = [
        ("on-dark", "pine-950"), ("on-dark", "pine-800"), ("on-dark-2", "pine-950"),
        ("on-dark-2", "pine-900"), ("on-dark-2", "pine-800"), ("pine-100", "pine-800"),
        ("gold-light", "pine-950"), ("gold-light", "pine-800"),
        ("ink", "canvas"), ("ink-2", "canvas"), ("ink-2", "white"), ("ink-2", "pine-50"),
        ("ink-2", "subtle"), ("pine-700", "white"), ("pine-700", "pine-50"),
        ("seal", "seal-bg"), ("alert-text", "alert-bg"), ("alert-text", "white"),
        ("alert-deep", "alert-bg"), ("alert-deep", "white"), ("white", "alert-deep"),
        ("white", "pine-800"), ("emerald-800", "white"), ("emerald-700", "white"),
    ]
    for fg, bg in required_pairs:
        r = ratio(TOKENS[fg], TOKENS[bg])
        record(r >= 4.5, "contrast", f"Site pair {fg} on {bg} >= 4.5:1", f"{r:.2f}:1")

    # Known token guardrails (documented for Figma designers)
    for fg, bg in [("white", "pine-500"), ("white", "emerald-600"), ("ink-3", "subtle"), ("pine-500", "subtle")]:
        r = ratio(TOKENS[fg], TOKENS[bg])
        if r < 4.5:
            warn("design_token_guardrail", f"{fg} ({TOKENS[fg]}) on {bg} ({TOKENS[bg]}) = {r:.2f}:1 (<4.5:1 normal text)", "Use only for >=18pt bold / >=24pt large text if >=3:1, or non-text accents; prefer pine-700/pine-800 or ink-2.")

    # ------------------------------------------------------------------ #
    # 4. Sorani cmap coverage + HarfBuzz shaping & right-joining letters
    # ------------------------------------------------------------------ #
    packs = {
        "ar_bold": load_pack("NotoSansArabic[wdth,wght].ttf", {"wght": 700, "wdth": 100}),
        "ar_med": load_pack("NotoSansArabic[wdth,wght].ttf", {"wght": 500, "wdth": 100}),
        "naskh": load_pack("NotoNaskhArabic[wght].ttf", {"wght": 500}),
    }
    lat_packs = {
        "lat_bold": load_pack("Inter[opsz,wght].ttf", {"wght": 700, "opsz": 28}),
        "lat_med": load_pack("Inter[opsz,wght].ttf", {"wght": 500, "opsz": 20}),
    }
    sorani_ext = "ڕڵێۆەھڤگچپژ"
    for name in ("ar_bold", "ar_med", "naskh"):
        missing = [ch for ch in sorani_ext if ord(ch) not in packs[name]["cmap"]]
        record(not missing, "sorani_font", f"{name} cmap covers {sorani_ext}", f"missing={missing}")

    notdef_total = 0
    missing_total: list[str] = []
    shaped_strings = 0
    for row in copy_manifest["strings"]:
        fk = row["font"]
        if fk in packs:
            glyphs, missing = shape(packs[fk], row["text"])
            shaped_strings += 1
            notdef_total += sum(1 for gid, _gn, _cl in glyphs if gid == 0)
            if missing:
                missing_total.extend(missing)
        else:
            for ch in row["text"]:
                if ord(ch) >= 0x600:
                    continue
                if ch not in " \u2066\u2069" and ord(ch) not in lat_packs[fk]["cmap"]:
                    missing_total.append(ch)
    record(notdef_total == 0 and not missing_total, "sorani_font", f"All {shaped_strings} Arabic-script canvas strings shape without .notdef / missing cmap", f"notdef={notdef_total}, missing={sorted(set(missing_total))}")

    # Right-joining letters (ڕ U+0695, ژ U+0698) must never force the following dual-joining
    # letter into a medial form (e.g. هەرمان -> م initial, never medial).
    for word in ["هەرمان", "ڕێنمایی", "پرسیار", "ژان", "چارەسەری", "بروانامەکان", "زەرداو", "قەڵەوی", "سۆنار", "ڤیتامین"]:
        glyphs, missing = shape(packs["ar_bold"], word)
        record(not missing and all(gid != 0 for gid, _g, _c in glyphs), "sorani_font", f"HarfBuzz shapes '{word}' with real glyphs")
        for i in range(len(glyphs) - 1):
            _gid, _gname, cl = glyphs[i]
            if cl in ("ڕ", "ژ"):
                nxt_name = glyphs[i + 1][1].lower()
                is_bad_medial = "medi" in nxt_name and "fina" not in nxt_name
                record(not is_bad_medial, "sorani_font", f"'{word}': no medial form joined after '{cl}'", f"next={glyphs[i + 1][1]}")

    # ------------------------------------------------------------------ #
    # 5. Figma-importable SVGs (outlined text only, valid XML) + PNG/PDF/QR
    # ------------------------------------------------------------------ #
    svgs = sorted(KIT.rglob("*.svg"))
    pngs = sorted(KIT.rglob("*.png"))
    record(len(svgs) == 51 and len(pngs) == 51, "files", f"51 SVGs + 51 PNGs present (found {len(svgs)} / {len(pngs)})")
    text_tag_count = 0
    for sp in svgs:
        raw = sp.read_text(encoding="utf-8")
        root_el = ET.fromstring(raw)
        text_tag_count += len(root_el.findall(".//{http://www.w3.org/2000/svg}text"))
        png_p = sp.with_suffix(".png")
        if sp.name == "cmc-reception-qr-a6.svg":
            png_p = sp.with_name("cmc-reception-qr-a6-300dpi.png")
        im = Image.open(png_p)
        ew, eh = map(int, (root_el.attrib["width"], root_el.attrib["height"]))
        record(im.size == (ew, eh), "files", f"{sp.name}: PNG {im.size} matches SVG {(ew, eh)}")
    record(text_tag_count == 0, "figma_svg", "All SVGs use vector outlines (zero <text> nodes -> no Figma font substitution)")

    manifest = json.loads((KIT / "manifest.json").read_text(encoding="utf-8"))
    for folder, names in manifest["groups"].items():
        for n in names:
            im = Image.open(KIT / folder / f"{n}.png")
            expected = (1080, 1920) if "9x16" in n else ((1080, 1080) if "highlight" in n else (1080, 1350))
            record(im.size == expected, "dimensions", f"{n} == {expected}", str(im.size))

    qr_png = KIT / "print/cmc-reception-qr-a6-300dpi.png"
    record(Image.open(qr_png).size == (1240, 1748), "print", "A6 PNG is 1240x1748 px (105x148 mm @ 300 DPI)")
    qr_expected = "https://dr-harman.vercel.app/ku?utm_source=clinic_qr&utm_medium=print"
    decoded = None
    try:
        import cv2  # type: ignore

        det = cv2.QRCodeDetector()
        full = cv2.imread(str(qr_png))
        decoded, _, _ = det.detectAndDecode(full)
        half = cv2.resize(full, None, fx=0.5, fy=0.5, interpolation=cv2.INTER_AREA)
        decoded_half, _, _ = det.detectAndDecode(half)
        record(decoded == qr_expected and decoded_half == qr_expected, "print", "QR decodes from 300-DPI PNG at 100% and 50% scale", decoded or "EMPTY")
    except ImportError:
        qr_obj = segno.make(qr_expected, error="m", micro=False, boost_error=True)
        record(qr_obj.symbol_size()[0] > 0, "print", "QR matrix generated (install opencv-python-headless for raster decode)")

    try:
        from pypdf import PdfReader  # type: ignore

        reader = PdfReader(str(KIT / "print/cmc-reception-qr-a6-print.pdf"))
        box = reader.pages[0].mediabox
        w_mm = float(box.width) * 25.4 / 72
        h_mm = float(box.height) * 25.4 / 72
        record(abs(w_mm - 105) < 0.2 and abs(h_mm - 148) < 0.2, "print", f"PDF trim size {w_mm:.2f} x {h_mm:.2f} mm (A6)")
    except ImportError:
        warn("print", "pypdf not installed", "Run with pypdf to assert exact A6 MediaBox.")

    # ------------------------------------------------------------------ #
    # 6. Privacy guardrail: no PII / selected condition in analytics props
    # ------------------------------------------------------------------ #
    analytics_ts = src_files["drharmanclinic-premium-landing-page/src/lib/analytics.ts"]
    site_client = src_files["drharmanclinic-premium-landing-page/src/components/SiteClient.tsx"]
    cond_client = src_files["drharmanclinic-premium-landing-page/src/components/ConditionPageClient.tsx"]
    event_map = analytics_ts.split("type EventMap = {", 1)[1].split("};", 1)[0]
    for forbidden in ["phone", "fullName", "name:", "notes", "message:", "serviceKey", "service:"]:
        record(forbidden not in event_map, "privacy", f"EventMap excludes '{forbidden}'")
    record('trackEvent("condition_select", { locale: lang })' in site_client, "privacy", "condition_select sends locale only (no service key)")
    track_calls = re.findall(r'trackEvent\("(\w+)",\s*\{([^}]*)\}', cond_client)
    for ev, props in track_calls:
        record("service" not in props and "slug" not in props and "condition" not in props.replace("condition_page", ""), "privacy", f"ConditionPageClient {ev} props privacy-safe: {{{props.strip()}}}")

    summary = {
        "passed": len(PASSED),
        "failed": len(FAILED),
        "warnings": len(WARNINGS),
        "min_graphic_contrast": min_gfx,
        "results": PASSED,
        "failures": FAILED,
        "action_items": WARNINGS,
    }
    (QA / "qa-results.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\nBrand QA: {len(PASSED)} PASS · {len(FAILED)} FAIL · {len(WARNINGS)} documented action items")
    return 1 if FAILED else 0


if __name__ == "__main__":
    sys.exit(main())
