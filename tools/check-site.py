#!/usr/bin/env python3
"""Audit situs DSKR: kelas CSS, tautan lokal, dan aset.

Dipakai sebelum rilis: setiap kelas di HTML harus ada di salah satu berkas CSS
(yang disalin apa adanya dari kit, atau milik DSKR sendiri), setiap tautan
relatif harus menunjuk berkas yang ada, dan setiap src/href aset harus ada.

Jalankan dari akar repo:  python tools/check-site.py
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HTML_FILES = sorted(
    p for p in ROOT.rglob("*.html")
    if not any(part in {"referensi", "archive", "node_modules", "tools"} for part in p.relative_to(ROOT).parts)
)
CSS_FILES = [
    ROOT / "assets" / "brand.css",
    ROOT / "assets" / "site" / "andromeda.css",
    ROOT / "assets" / "site" / "dskr-decor.css",
    ROOT / "assets" / "site" / "dskr.css",
    ROOT / "assets" / "vendor" / "swiper-bundle.min.css",
]

# Kelas yang tidak punya aturan CSS: hook JavaScript / kait animasi kit.
JS_HOOKS = {
    "banner-bg", "banner-content", "banner-title", "banner-btn", "banner-img",
    "banner-note", "animated-bg", "animate", "fade", "from-left", "from-right",
    "opacity-0", "is-stuck", "nav-menu", "swiper",
    "brands-slider", "features-slider", "faq-slider", "slider-bar",
}

ESCAPE_CHARS = set(':[]()./,%#!&*<>=@+ \'"')


def css_tokens(path: Path) -> set[str]:
    """Ambil semua nama kelas dari berkas CSS, dengan escape dilepas."""
    try:
        text = path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return set()
    tokens: set[str] = set()
    i = 0
    length = len(text)
    while i < length:
        if text[i] != ".":
            i += 1
            continue
        j = i + 1
        buf: list[str] = []
        while j < length:
            ch = text[j]
            if ch == "\\" and j + 1 < length:
                k = j + 1
                hexpart = ""
                while k < length and len(hexpart) < 6 and text[k] in "0123456789abcdefABCDEF":
                    hexpart += text[k]
                    k += 1
                if hexpart:
                    buf.append(chr(int(hexpart, 16)))
                    if k < length and text[k] == " ":
                        k += 1
                else:
                    buf.append(text[j + 1])
                    k = j + 2
                j = k
                continue
            if ch.isalnum() or ch in "-_" or ord(ch) > 127:
                buf.append(ch)
                j += 1
                continue
            break
        if buf:
            tokens.add("".join(buf))
        i = j if j > i else i + 1
    return tokens


def html_classes(path: Path) -> dict[str, set[str]]:
    text = path.read_text(encoding="utf-8")
    found: dict[str, set[str]] = {}
    for attr in re.findall(r'class="([^"]*)"', text):
        for token in attr.split():
            found.setdefault(token, set()).add("")
    return found


def refs(path: Path) -> list[tuple[str, str, str]]:
    text = path.read_text(encoding="utf-8")
    out: list[tuple[str, str, str]] = []
    for attr, value in re.findall(r'\b(src|href)="([^"]*)"', text):
        out.append((attr, value, ""))
    return out


def main() -> int:
    known: set[str] = set()
    for css in CSS_FILES:
        known |= css_tokens(css)

    problems = 0

    for page in HTML_FILES:
        missing = sorted(c for c in html_classes(page) if c not in known and c not in JS_HOOKS)
        if missing:
            problems += len(missing)
            print(f"\n[class] {page.relative_to(ROOT)}")
            for c in missing:
                print(f"  - {c}")

    for page in HTML_FILES:
        for attr, value, _ in refs(page):
            if not value or value.startswith(("#", "mailto:", "tel:", "http:", "https:", "data:")):
                continue
            target = (page.parent / value.split("#")[0].split("?")[0]).resolve()
            if not target.exists():
                problems += 1
                print(f"\n[aset] {page.relative_to(ROOT)} -> {attr}=\"{value}\" tidak ditemukan")

    print(f"\n{len(HTML_FILES)} halaman diperiksa, {problems} masalah.")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())