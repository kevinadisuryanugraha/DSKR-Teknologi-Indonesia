#!/usr/bin/env python3
"""Audit situs DSKR: kesinkronan build, kelas CSS, tautan, aset, kepala dokumen,
aksesibilitas dasar, dan data terstruktur.

Dipakai sebelum rilis. Setiap halaman harus:
  - hasil build.py yang sama persis dengan berkas di disk (sumber tunggal src/),
  - semua kelas di HTML punya aturan CSS (kit, dekorasi, atau milik DSKR),
  - semua tautan/aset relatif menunjuk berkas yang ada,
  - punya satu h1, main, skip link, canonical sesuai konfigurasi, og lengkap,
  - tanpa atribut style= sebaris,
  - JSON-LD yang bisa diparse.

Jalankan dari akar repo:  python tools/check-site.py
"""
from __future__ import annotations

import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

import build as site_build  # noqa: E402

SITE = json.loads((ROOT / "src" / "site.json").read_text(encoding="utf-8"))
HTML_FILES = sorted(
    p for p in ROOT.rglob("*.html")
    if not any(part in {"referensi", "archive", "node_modules", "tools", "src"} for part in p.relative_to(ROOT).parts)
)
# Halaman dengan kontrak publik penuh. Dokumen internal berdiri sendiri
# (brand.css, noindex): hanya aset dan kelasnya yang diperiksa.
PUBLIC_PAGES = [p for p in HTML_FILES if p.name != "dokumen-internal.html"]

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

# Kelas yang dibuat saat runtime oleh Swiper (pagination, animasi).
RUNTIME_PREFIXES = ("swiper-", "swiper_")

problems = 0
warnings = 0


def fail(where: str, message: str) -> None:
    global problems
    problems += 1
    print(f"\n[gagal] {where}: {message}")


def warn(where: str, message: str) -> None:
    global warnings
    warnings += 1
    print(f"[saran] {where}: {message}")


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
            token = "".join(buf)
            # Nilai seperti .5s atau .00002rem bukan nama kelas: kelas selalu
            # diawali huruf, sedangkan angka tidak.
            if token[0].isalpha() or token[0] in "-_":
                tokens.add(token)
        i = j if j > i else i + 1
    return tokens


def html_classes(text: str) -> set[str]:
    found: set[str] = set()
    for attr in re.findall(r'class="([^"]*)"', text):
        found.update(attr.split())
    return found


def refs(text: str) -> list[tuple[str, str]]:
    return re.findall(r'\b(src|href)="([^"]*)"', text)


def check_build_sync() -> None:
    files = site_build.build()
    for path, content in files.items():
        target = ROOT / path
        if not target.exists():
            fail("build", f"{path} belum ada; jalankan: python tools/build.py")
        elif target.read_text(encoding="utf-8") != content:
            fail("build", f"{path} berbeda dari sumber src/; jalankan: python tools/build.py")


def check_classes(known: set[str]) -> None:
    used: set[str] = set()
    for page in HTML_FILES:
        used |= html_classes(page.read_text(encoding="utf-8"))
    for page in HTML_FILES:
        text = page.read_text(encoding="utf-8")
        missing = sorted(
            c for c in html_classes(text)
            if c not in known and c not in JS_HOOKS and not c.startswith(RUNTIME_PREFIXES)
        )
        if missing:
            fail(str(page.relative_to(ROOT)), f"kelas tanpa aturan CSS: {', '.join(missing)}")
    dead = sorted(
        c for c in known
        if c not in used and not c.startswith(RUNTIME_PREFIXES)
        and c not in JS_HOOKS and not c.startswith("swiper")
    )
    if dead:
        warn("css", f"kelas terdefinisi tapi tidak dipakai ({len(dead)}): {', '.join(dead[:12])}"
                    + (" …" if len(dead) > 12 else ""))


def check_assets() -> None:
    for page in HTML_FILES:
        for attr, value in refs(page.read_text(encoding="utf-8")):
            if not value or value.startswith(("#", "mailto:", "tel:", "http:", "https:", "data:")):
                continue
            target = (page.parent / value.split("#")[0].split("?")[0]).resolve()
            if not target.exists():
                fail(str(page.relative_to(ROOT)), f'{attr}="{value}" tidak ditemukan')


def check_head(page: Path, text: str) -> None:
    rel = str(page.relative_to(ROOT))
    if not re.search(r"<title>[^<]{10,}</title>", text):
        fail(rel, "judul kosong atau terlalu pendek")
    title = re.search(r"<title>(.*?)</title>", text, re.S)
    page_key = re.search(r'<link rel="canonical"', text)
    site_url = SITE["site_url"].rstrip("/")
    if site_url and not page_key:
        fail(rel, "site_url terisi tetapi canonical hilang")
    if not site_url and page_key:
        fail(rel, "canonical terbit padahal site_url masih kosong")
    if not re.search(r'<meta name="description" content="[^"]{40,}"', text):
        fail(rel, "meta description hilang atau terlalu pendek")
    desc = re.search(r'<meta name="description" content="([^"]*)"', text)
    if desc and len(desc.group(1)) > 300:
        warn(rel, f"meta description {len(desc.group(1))} karakter (>300)")
    for prop in ("og:type", "og:title", "og:description", "og:image"):
        if f'property="{prop}"' not in text:
            fail(rel, f"Open Graph {prop} hilang")
    if page.name != "dokumen-internal.html" and "noindex" in text[:2000] and not re.search(
        r'name="robots" content="[^"]*noindex', text
    ):
        pass
    if re.search(r'name="robots" content="[^"]*noindex', text) and page.name != "dokumen-internal.html":
        fail(rel, "halaman publik ditandai noindex")
    if title and len(title.group(1)) > 70:
        warn(rel, f"judul {len(title.group(1))} karakter (>70)")


def check_a11y(page: Path, text: str) -> None:
    rel = str(page.relative_to(ROOT))
    h1 = len(re.findall(r"<h1\b", text))
    if h1 != 1:
        fail(rel, f"{h1} elemen h1 (harus 1)")
    if 'id="main"' not in text:
        fail(rel, 'tidak ada <main id="main">, skip link tidak punya tujuan')
    if 'class="skip-link"' not in text:
        fail(rel, "skip link hilang")
    for src in re.findall(r"<img\b[^>]*>", text):
        if "alt=" not in src:
            fail(rel, f"img tanpa alt: {src[:70]}")
    for label in ("Navigasi utama", "Buka menu navigasi"):
        if label not in text:
            fail(rel, f'label aria "{label}" hilang')
    for swiper in re.findall(r'<div class="swiper [^"]*"[^>]*>', text):
        if "aria-label=" not in swiper:
            fail(rel, f"slider tanpa aria-label: {swiper[:60]}")
    for attrs, inner in re.findall(r"<a\b([^>]*)>(.*?)</a>", text, re.S):
        letters = re.sub(r"<[^>]+>|\s|&nbsp;", "", inner)
        if not letters and "aria-label=" not in attrs:
            fail(rel, f"tautan tanpa teks maupun aria-label: {attrs.strip()[:60]}")
    ids = re.findall(r'\bid="([^"]+)"', text)
    dupes = {i for i in ids if ids.count(i) > 1}
    if dupes:
        fail(rel, f"id ganda: {', '.join(sorted(dupes))}")
    if re.search(r"\bstyle=\"", text):
        count = len(re.findall(r'\bstyle="', text))
        fail(rel, f"{count} atribut style= sebaris (pakai kelas CSS)")
    if re.search(r'aria-expanded="false"', text) and 'aria-controls="nav-menu"' not in text:
        fail(rel, "tombol menu tanpa aria-controls")


def check_schema(page: Path, text: str) -> None:
    rel = str(page.relative_to(ROOT))
    blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', text, re.S)
    if not blocks:
        fail(rel, "tidak ada JSON-LD")
        return
    for block in blocks:
        try:
            json.loads(block)
        except json.JSONDecodeError as exc:
            fail(rel, f"JSON-LD tidak bisa diparse: {exc}")


def check_pages_meta(page: Path, text: str) -> None:
    rel = str(page.relative_to(ROOT))
    nav_paths = {item["path"] for item in SITE["nav"]}
    if page.relative_to(ROOT).as_posix() in nav_paths and 'aria-current="page"' not in text:
        fail(rel, "halaman navigasi tanpa penanda aria-current")


def check_services() -> None:
    slugs = [svc["slug"] for svc in SITE["services"]]
    listing = ROOT / "layanan" / "index.html"
    if listing.exists():
        text = listing.read_text(encoding="utf-8")
        for slug in slugs:
            if f"layanan/{slug}/index.html" not in text:
                fail("layanan/index.html", f"kartu layanan {slug} tidak tertaut")
    for slug in slugs:
        target = ROOT / "layanan" / slug / "index.html"
        if not target.exists():
            fail("layanan", f"halaman detail {slug} tidak dibangun")


def check_sitemap() -> None:
    site_url = SITE["site_url"].rstrip("/")
    path = ROOT / "sitemap.xml"
    if not site_url:
        if path.exists():
            fail("sitemap.xml", "sitemap terbit padahal site_url masih kosong")
        return
    if not path.exists():
        fail("sitemap.xml", "site_url terisi tetapi sitemap.xml belum dibangun")
        return
    try:
        tree = ET.parse(path)
    except ET.ParseError as exc:
        fail("sitemap.xml", f"XML tidak valid: {exc}")
        return
    ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
    locs = [el.text for el in tree.iter(ns + "loc")]
    if not locs:
        fail("sitemap.xml", "tidak ada <loc>")
    for loc in locs:
        if not loc.startswith(site_url + "/"):
            fail("sitemap.xml", f"{loc} tidak memakai site_url")
        relative = loc[len(site_url) + 1:]
        if not (ROOT / relative).exists():
            fail("sitemap.xml", f"{loc} tidak punya berkas")


def main() -> int:
    known: set[str] = set()
    for css in CSS_FILES:
        known |= css_tokens(css)

    check_build_sync()
    check_classes(known)
    check_assets()

    for page in PUBLIC_PAGES:
        text = page.read_text(encoding="utf-8")
        check_head(page, text)
        check_a11y(page, text)
        check_schema(page, text)
        check_pages_meta(page, text)

    check_services()
    check_sitemap()

    print(f"\n{len(HTML_FILES)} halaman diperiksa, {problems} masalah, {warnings} saran.")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
