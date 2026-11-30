#!/usr/bin/env python
"""Bangun situs publik DSKR dari sumber tunggal `src/`.

Tanpa dependensi Node. Sumber kebenaran:

    src/site.json           konfigurasi + metadata halaman + data tujuh layanan
    src/partials/*.html     kepala dokumen, header, footer, skrip
    src/pages/*.html        isi <main> per halaman
    src/templates/*.html    kerangka halaman detail layanan

Keluaran (ditulis ulang setiap kali):

    index.html, layanan/index.html, layanan/<slug>/index.html,
    tentang/index.html, kontak/index.html, kebijakan-privasi/index.html,
    sitemap.xml, robots.txt

Pemakaian:

    python tools/build.py            # bangun ulang
    python tools/build.py --check    # bandingkan hasil render vs berkas di disk

`site_url` di src/site.json kosong = domain belum final: canonical, og:url, dan
sitemap.xml sengaja tidak diterbitkan. Isi satu nilai, jalankan ulang, semuanya
menjadi absolut sekaligus.
"""
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

# Berkas keluaran yang dikelola build. Selain ini tidak disentuh.
OUTPUTS = [
    "index.html",
    "layanan/index.html",
    "tentang/index.html",
    "kontak/index.html",
    "kebijakan-privasi/index.html",
    "404.html",
    "sitemap.xml",
    "robots.txt",
]

# Halaman yang tidak boleh masuk sitemap: bukan URL publik yang layak diindeks.
NOT_INDEXED = {"404.html", "dokumen-internal.html"}


def load(name):
    return (SRC / name).read_text(encoding="utf-8")


def root_for(path):
    """Prefix relatif dari kedalaman halaman ke akar situs."""
    depth = path.count("/")
    return "../" * depth


def esc(text):
    return (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )

PENDING = '<span class="pending">menunggu data final</span>'

def contact_value(key, value):
    """Nilai kontak yang belum ada tetap jujur: satu penanda, bukan teks karangan."""
    if not value:
        return PENDING
    if key == "email":
        return '<a href="mailto:%s">%s</a>' % (esc(value), esc(value))
    if key == "whatsapp":
        digits = re.sub(r"[^0-9]", "", value)
        if digits.startswith("0"):
            digits = "62" + digits[1:]
        return '<a href="https://wa.me/%s" rel="noopener">%s</a>' % (digits, esc(value))
    if key == "phone":
        return '<a href="tel:%s">%s</a>' % (re.sub(r"[^0-9+]", "", value), esc(value))
    return esc(value)

def contact_items(cfg):
    """Empat baris kanal resmi di halaman kontak."""
    rows = [
        ("Email", "email"),
        ("WhatsApp", "whatsapp"),
        ("Telepon", "phone"),
        ("Alamat kantor", "address"),
    ]
    return "\n".join(
        "              <li>%s: %s</li>" % (label, contact_value(key, cfg.get("contact", {}).get(key, "")))
        for label, key in rows
    )

def legal_items(cfg):
    """Baris badan hukum; kosong berarti belum ditetapkan, bukan ditebak."""
    rows = [("Badan hukum", "entity"), ("NIB", "nib"), ("NPWP", "npwp")]
    return "\n".join(
        "              <li>%s: %s</li>" % (label, contact_value(key, cfg.get("legal", {}).get(key, "")))
        for label, key in rows
    )

def footer_contact(cfg):
    """Footer: hanya kanal yang benar-benar sudah ada."""
    contact = cfg.get("contact", {})
    rows = [("Email", "email"), ("WhatsApp", "whatsapp"), ("Telepon", "phone")]
    filled = [
        '          <li>%s: %s</li>' % (label, contact_value(key, contact.get(key, "")))
        for label, key in rows
        if contact.get(key)
    ]
    if contact.get("address"):
        filled.append('          <li>%s</li>' % esc(contact["address"]))
    if not filled:
        filled.append(
            '          <li>Email, WhatsApp, dan telepon: %s</li>' % PENDING
        )
        filled.append(
            '          <li><a href="{{root}}kontak/index.html">Rincian kanal resmi</a></li>'
        )
    return "\n".join(filled)


def render_page(cfg, page, body, partials):
    root = root_for(page["path"])
    site_url = cfg["site_url"].rstrip("/")
    absolute = site_url + "/" + page["path"] if site_url else ""

    # Swiper hanya dimuat halaman yang benar-benar punya slider (beranda):
    # 170 KB CSS+JS tidak perlu ikut ke 12 halaman lain.
    swiper_css = swiper_js = ""
    if page.get("sliders"):
        swiper_css = '<link rel="stylesheet" href="%sassets/vendor/swiper-bundle.min.css">' % root
        swiper_js = '<script src="%sassets/vendor/swiper-bundle.min.js"></script>' % root
    base_href = '<base href="%s">' % page["base"] if page.get("base") else ""
    canonical = '<link rel="canonical" href="%s">' % absolute if absolute else ""
    og_url = '<meta property="og:url" content="%s">' % absolute if absolute else ""
    og_image = site_url + "/" + cfg["og_image"] if site_url else root + cfg["og_image"]

    nav_items = []
    for item in cfg["nav"]:
        active = item["key"] == page.get("nav")
        attrs = ' class="nav-link block active" aria-current="page"' if active else ' class="nav-link block"'
        nav_items.append(
            '      <li class="nav-item"><a%s href="%s%s">%s</a></li>'
            % (attrs, root, item["path"], item["label"])
        )

    footer_services = "\n".join(
        '          <li><a href="%slayanan/%s/index.html">%s</a></li>'
        % (root, svc["slug"], esc(svc["title"]))
        for svc in cfg["services"]
    )

    ctx = {
        "lang": cfg["lang"],
        "brand": esc(cfg["brand"]),
        "root": root,
        "robots": page.get("robots", "index, follow"),
        "title": esc(page["title"]),
        "description": esc(page["description"]),
        "og_title": esc(page["og_title"]),
        "og_description": esc(page["og_description"]),
        "og_image": og_image,
        "base_href": base_href,
        "swiper_css": swiper_css,
        "swiper_js": swiper_js,
        "canonical": canonical,
        "og_url": og_url,
        "nav_items": "\n".join(nav_items),
        "footer_services": footer_services,
        "footer_contact": footer_contact(cfg),
        "contact_items": contact_items(cfg),
        "legal_items": legal_items(cfg),
        "contact_hours": esc(cfg.get("contact", {}).get("hours", "")),
        "service_cards": service_cards(cfg),
        "service_cards_grid": service_cards_grid(cfg, root),
        "jsonld": "",
    }
    head = partials["head"]
    header = partials["header"]
    footer = partials["footer"]
    # Dua putaran: potongan yang dihasilkan generator (kartu layanan, tautan
    # footer) sendiri memakai token {{root}}, jadi satu putaran saja menyisakan
    # token di dalam potongan itu.
    for _ in range(2):
        for key, value in ctx.items():
            body = body.replace("{{%s}}" % key, value)
            head = head.replace("{{%s}}" % key, value)
            header = header.replace("{{%s}}" % key, value)
            footer = footer.replace("{{%s}}" % key, value)

    rendered = head + header + "\n<main id=\"main\">\n" + body + "\n</main>\n\n" + footer
    rendered = re.sub(r"\n\n+", "\n", rendered)
    rendered = inject_schema(cfg, page, rendered)
    left = re.findall(r"\{\{[a-z_]+\}\}", rendered)
    if left:
        raise SystemExit("token belum terisi di %s: %s" % (page["path"], left))
    return rendered


def jsonld_block(obj):
    payload = json.dumps(drop_empty(obj), indent=2, ensure_ascii=False)
    return '<script type="application/ld+json">\n%s\n</script>' % payload


def drop_empty(value):
    """Buang kunci bernilai kosong: skema tanpa domain tetap valid, bukan `null`."""
    if isinstance(value, dict):
        return {k: drop_empty(v) for k, v in value.items() if v is not None and v != ""}
    if isinstance(value, list):
        return [drop_empty(item) for item in value if item is not None]
    return value


def faq_pairs(html):
    """Ambil pasangan pertanyaan/jawaban dari markup slider FAQ beranda."""
    pairs = []
    for block in re.findall(r'<div class="faq-card[^"]*">(.*?)</div>', html, re.S):
        q = re.search(r"<h3>(.*?)</h3>", block, re.S)
        a = re.search(r"<p>(.*?)</p>", block, re.S)
        if q and a:
            pairs.append((re.sub(r"<[^>]+>", "", q.group(1)).strip(), re.sub(r"<[^>]+>", "", a.group(1)).strip()))
    return pairs


def inject_schema(cfg, page, rendered):
    site_url = cfg["site_url"].rstrip("/")
    org = cfg["org"]
    org_obj = {
        "@type": "Organization",
        "@id": (site_url + "/#organization") if site_url else "#organization",
        "name": org["name"],
        "description": org["description"],
        "areaServed": org["area"],
    }
    if site_url:
        org_obj["url"] = site_url + "/"
        org_obj["logo"] = site_url + "/" + cfg["og_image"]

    blocks = []
    wanted = page.get("schema", [])
    if "organization" in wanted:
        website = {
            "@type": "WebSite",
            "@id": (site_url + "/#website") if site_url else "#website",
            "name": cfg["brand"],
            "inLanguage": cfg["lang"],
            "publisher": {"@id": org_obj["@id"]},
        }
        if site_url:
            website["url"] = site_url + "/"
        blocks.append({"@context": "https://schema.org", "@graph": [org_obj, website]})
    if "services" in wanted:
        item_list = {
            "@type": "ItemList",
            "name": "Layanan DSKR Teknologi Indonesia",
            "itemListElement": [
                {
                    "@type": "ListItem",
                    "position": index + 1,
                    "name": svc["title"],
                    "url": (site_url + "/layanan/%s/" % svc["slug"]) if site_url else None,
                    "description": svc["card"],
                }
                for index, svc in enumerate(cfg["services"])
            ],
        }
        blocks.append({"@context": "https://schema.org", "@type": "ItemList", **{
            k: v for k, v in item_list.items() if k != "@type"
        }})
    if "service" in wanted:
        svc = page["service"]
        provider = {"@type": "Organization", "name": org["name"]}
        if site_url:
            provider["@id"] = org_obj["@id"]
        obj = {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": svc["title"],
            "description": svc["card"],
            "serviceType": svc["title"],
            "areaServed": org["area"],
            "provider": provider,
        }
        if site_url:
            obj["url"] = site_url + "/layanan/%s/" % svc["slug"]
        blocks.append(obj)
    if "faq" in wanted:
        pairs = faq_pairs(rendered)
        if pairs:
            blocks.append({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": q,
                        "acceptedAnswer": {"@type": "Answer", "text": a},
                    }
                    for q, a in pairs
                ],
            })
    if "breadcrumb" in wanted and page["breadcrumb"]:
        items = [{"@type": "ListItem", "position": 1, "name": "Beranda",
                  "item": (site_url + "/") if site_url else None}]
        for index, crumb in enumerate(page["breadcrumb"], start=2):
            items.append({
                "@type": "ListItem",
                "position": index,
                "name": crumb["label"],
                "item": (site_url + "/" + crumb["path"]) if site_url else None,
            })
        for item in items:
            if item["item"] is None:
                item.pop("item")
        blocks.append({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": items})

    if not blocks:
        return rendered
    schema = "\n".join(jsonld_block(block) for block in blocks)
    return rendered.replace("</head>", "%s\n</head>" % schema, 1)


def service_cards(cfg):
    """Slides slider beranda."""
    out = []
    for svc in cfg["services"]:
        out.append(
            """            <div class="swiper-slide">
              <article class="feature-card">
                <div class="feature-card__top">
                  <div class="feature-card-icon inline-flex h-20 w-20 items-center justify-center rounded-md border">
                    %s
                  </div>
                  <span class="feature-card__num" aria-hidden="true">%s</span>
                </div>
                <h3 class="h4">%s</h3>
                <p>%s</p>
                <a class="feature-link" href="{{root}}layanan/%s/index.html">Detail layanan<span class="visually-hidden">: %s</span></a>
              </article>
            </div>""" % (svc["icon"], svc["num"], svc["title"], svc["card"], svc["slug"], svc["title"])
        )
    return "\n".join(out)


def service_cards_grid(cfg, root):
    """Kartu di halaman daftar layanan."""
    out = []
    for svc in cfg["services"]:
        bullets = "\n".join("                <li>%s</li>" % esc(item) for item in svc["includes"][:3])
        out.append(
            """      <div class="row">
        <div class="col-12 md:col-6 lg:col-4">
          <article class="info-card h-full">
            <span class="faq-tag">%s</span>
            <h2 class="h4 mt-3">%s</h2>
            <p>%s</p>
            <ul class="check-list">
%s
            </ul>
            <p class="mt-6"><a href="%slayanan/%s/index.html">Detail layanan<span class="visually-hidden">: %s</span></a></p>
          </article>
        </div>
      </div>""" % (svc["num"], svc["title"], svc["card"], bullets, root, svc["slug"], svc["title"])
        )
    return "\n".join(out)


def other_services(cfg, svc, root):
    picks = [item for item in cfg["services"] if item["slug"] != svc["slug"]][:3]
    return "\n".join(
        """        <div class="col-12 md:col-6 lg:col-4">
          <div class="info-card h-full">
            <span class="faq-tag">%s</span>
            <h3 class="h4 mt-3">%s</h3>
            <p>%s</p>
            <p class="mt-6"><a href="%slayanan/%s/index.html">Buka layanan<span class="visually-hidden">: %s</span></a></p>
          </div>
        </div>""" % (item["num"], item["title"], item["card"], root, item["slug"], item["title"])
        for item in picks
    )


def render_service(cfg, svc, partials, template):
    page = {
        "path": "layanan/%s/index.html" % svc["slug"],
        "nav": "layanan",
        "title": "%s — DSKR Teknologi Indonesia" % svc["title"],
        "description": svc["card"],
        "og_title": "%s — DSKR Teknologi Indonesia" % svc["title"],
        "og_description": svc["lead"],
        "breadcrumb": [
            {"label": "Layanan", "path": "layanan/index.html"},
            {"label": svc["title"], "path": "layanan/%s/index.html" % svc["slug"]},
        ],
        "schema": ["service", "breadcrumb"],
        "service": svc,
    }
    root = root_for(page["path"])
    body = template
    body = body.replace("{{svc_num}}", svc["num"])
    body = body.replace("{{svc_title}}", svc["title"])
    body = body.replace("{{svc_lead}}", svc["lead"])
    body = body.replace("{{svc_boundary}}", svc["boundary"])
    body = body.replace("{{svc_includes}}", "\n".join(
        "              <li>%s</li>" % esc(item) for item in svc["includes"]))
    body = body.replace("{{svc_fits}}", "\n".join(
        "              <li>%s</li>" % esc(item) for item in svc["fits"]))
    body = body.replace("{{other_services}}", other_services(cfg, svc, root))
    return render_page(cfg, page, body, partials)


NOT_FOUND_PAGE = {
    "id": "not-found",
    "path": "404.html",
    "title": "Halaman tidak ditemukan — DSKR Teknologi Indonesia",
    "description": "Alamat yang dibuka tidak ada atau sudah dipindahkan. Tautan ke beranda, layanan, tentang, dan kontak ada di halaman ini.",
    "og_title": "Halaman tidak ditemukan — DSKR Teknologi Indonesia",
    "og_description": "Alamat yang dibuka tidak ada atau sudah dipindahkan.",
    "robots": "noindex, follow",
    # 404 bisa disajikan server pada kedalaman URL apa pun; <base> menjaga tautan.
    "base": "/",
    "breadcrumb": [],
    "schema": [],
}

# Berkas milik DSKR sendiri yang boleh berubah: HTML terbit menempelkan ?v=<hash>
# supaya peramban tidak menyajikan CSS/JS lama setelah situs diperbarui.
VERSIONED_ASSETS = ("andromeda.css", "dskr-decor.css", "dskr.css", "dskr.js")
_asset_hash = {}


def asset_version(name):
    if name not in _asset_hash:
        data = (ROOT / "assets" / "site" / name).read_bytes()
        _asset_hash[name] = hashlib.sha1(data).hexdigest()[:8]
    return _asset_hash[name]


def version_assets(html):
    for name in VERSIONED_ASSETS:
        html = html.replace("assets/site/%s" % name,
                            "assets/site/%s?v=%s" % (name, asset_version(name)))
    return html


def build(site_url_override=None):
    cfg = json.loads(load("site.json"))
    if site_url_override is not None:
        cfg["site_url"] = site_url_override.strip().rstrip("/")
    partials = {name: load("partials/%s.html" % name) for name in ("head", "header", "footer")}
    template = load("templates/service.html")
    files = {}

    for page in cfg["pages"]:
        body = load("pages/%s.html" % page["id"])
        files[page["path"]] = version_assets(render_page(cfg, page, body, partials))
    for svc in cfg["services"]:
        path = "layanan/%s/index.html" % svc["slug"]
        files[path] = version_assets(render_service(cfg, svc, partials, template))
    files[NOT_FOUND_PAGE["path"]] = version_assets(render_page(
        cfg, NOT_FOUND_PAGE, load("pages/%s.html" % NOT_FOUND_PAGE["id"]), partials))

    site_url = cfg["site_url"].rstrip("/")
    all_paths = [p for p in files if p not in NOT_INDEXED]
    if site_url:
        urls = "".join(
            "  <url><loc>%s/%s</loc></url>\n" % (site_url, path) for path in all_paths
        )
        files["sitemap.xml"] = ('<?xml version="1.0" encoding="UTF-8"?>\n'
                                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                "%s</urlset>\n" % urls)
        files["robots.txt"] = "User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n" % site_url
    else:
        files["robots.txt"] = ("User-agent: *\nAllow: /\n"
                               "# sitemap.xml terbit otomatis setelah site_url diisi di src/site.json\n")
    return files


def main():
    site_url = None
    for index, arg in enumerate(sys.argv[1:]):
        if arg.startswith("--site-url"):
            if "=" in arg:
                site_url = arg.split("=", 1)[1]
            elif index + 1 < len(sys.argv[1:]):
                site_url = sys.argv[1:][index + 1]
    files = build(site_url)
    check = "--check" in sys.argv
    problems = []
    for path, content in files.items():
        target = ROOT / path
        if check:
            current = target.read_text(encoding="utf-8") if target.exists() else None
            if current != content:
                problems.append(path)
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            if not target.exists() or target.read_text(encoding="utf-8") != content:
                target.write_text(content, encoding="utf-8")
                print("tulis %s (%d B)" % (path, len(content)))

    stale = [p for p in OUTPUTS if p not in files and (ROOT / p).exists()]
    for path in stale:
        if check:
            problems.append("%s (tidak lagi dikelola build)" % path)
        else:
            (ROOT / path).unlink()
            print("hapus %s (situs belum punya site_url)" % path)

    if check:
        if problems:
            print("Hasil build berbeda dari berkas di disk:")
            for path in problems:
                print("  - %s" % path)
            return 1
        print("Bangunan sinkron: %d berkas." % len(files))
        return 0

    if problems:
        print("Peringatan:")
        for path in problems:
            print("  - %s" % path)
    print("Selesai: %d halaman + robots.txt%s." % (
        len(files) - 1 - (1 if "sitemap.xml" in files else 0),
        " + sitemap.xml" if "sitemap.xml" in files else " (sitemap menunggu site_url)"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
