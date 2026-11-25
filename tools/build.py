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
    "sitemap.xml",
    "robots.txt",
]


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


def render_page(cfg, page, body, partials):
    root = root_for(page["path"])
    site_url = cfg["site_url"].rstrip("/")
    absolute = site_url + "/" + page["path"] if site_url else ""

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
        "canonical": canonical,
        "og_url": og_url,
        "nav_items": "\n".join(nav_items),
        "footer_services": footer_services,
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
              <div class="feature-card m-4 rounded-md border border-transparent px-7 py-16 shadow-[0px_4px_25px_rgba(0,0,0,.05)] transition-all duration-300 hover:border-[#ffece4] hover:shadow-none">
                <div class="feature-card-icon inline-flex h-20 w-20 items-center justify-center rounded-md border">
                  %s
                </div>
                <h3 class="h4 mb-5 mt-6">%s</h3>
                <p>%s</p>
                <a class="feature-link" href="{{root}}layanan/%s/index.html">Detail layanan<span class="visually-hidden">: %s</span></a>
              </div>
            </div>""" % (svc["icon"], svc["title"], svc["card"], svc["slug"], svc["title"])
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


def build():
    cfg = json.loads(load("site.json"))
    partials = {name: load("partials/%s.html" % name) for name in ("head", "header", "footer")}
    template = load("templates/service.html")
    files = {}

    for page in cfg["pages"]:
        body = load("pages/%s.html" % page["id"])
        files[page["path"]] = render_page(cfg, page, body, partials)
    for svc in cfg["services"]:
        path = "layanan/%s/index.html" % svc["slug"]
        files[path] = render_service(cfg, svc, partials, template)

    site_url = cfg["site_url"].rstrip("/")
    all_paths = list(files)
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
    files = build()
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

    stale = [p for p in OUTPUTS if p not in files and (ROOT / p).exists() and p != "sitemap.xml"]
    for path in stale:
        problems.append("%s (tidak lagi dikelola build)" % path)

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
        len(files) - 2, " + sitemap.xml" if "sitemap.xml" in files else " (sitemap menunggu site_url)"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
