# DSKR Teknologi Indonesia

Dua hal dalam satu repo:

1. **Situs publik** — `index.html`, `layanan/`, `tentang/`, `kontak/`, `kebijakan-privasi/`.
2. **Dokumen internal** — `dokumen-internal.html` (Brand Book 01–09, Business Playbook 10–18, Sales Kit 19–27). `noindex`, jangan di-deploy apa adanya: memuat margin, formula harga, dan risk register.

## Struktur

```
dskr/
├── index.html                    beranda publik
├── layanan/index.html            7 layanan, alur kerja, CTA
├── layanan/<slug>/index.html     7 halaman detail layanan
├── tentang/index.html            cara pandang, prinsip, peran tim, batasan
├── kontak/index.html             formulir (belum tersambung server) + kanal resmi
├── kebijakan-privasi/index.html  data apa yang benar-benar dikumpulkan
├── 404.html                      halaman tidak ditemukan (noindex)
├── dokumen-internal.html         dokumen internal v3.0 (mantan index.html)
├── robots.txt
├── assets/
│   ├── brand.css                 token dokumen internal
│   ├── dskr-logo.png             logo navy transparan, 480x157 lossless
│   ├── dskr-logo-on-dark.png     logo putih untuk latar navy, 480x157
│   ├── og-image.png              1200x630 kartu pratinjau tautan
│   ├── favicon.png / apple-touch-icon.png
│   ├── fonts/                    Plus Jakarta Sans 300–800 (woff, lokal)
│   ├── img/                      hero-dskr.svg, segmen-*.svg, wave.svg
│   ├── site/
│   │   ├── andromeda.css         CSS kit terkompilasi, disalin apa adanya
│   │   ├── dskr-decor.css        dekorasi SVG (data-URI) versi DSKR
│   │   ├── dskr.css              token + komponen + override DSKR
│   │   └── dskr.js               header, menu, GSAP, Swiper
│   └── vendor/                   gsap, ScrollTrigger, swiper (lokal, tanpa CDN)
├── src/                          sumber tunggal halaman (jangan edit HTML terbit)
│   ├── site.json                 metadata situs, nav, layanan, schema
│   ├── partials/                 head.html, header.html, footer.html
│   ├── pages/                    isi <main> per halaman (6 berkas)
│   └── templates/service.html    kerangka halaman detail layanan
├── tools/
│   ├── build.py                  generator statis: src/ -> HTML terbit
│   ├── check-site.py             audit build, kelas CSS, tautan, aksesibilitas, schema
│   ├── og-card.html              sumber kartu OG (render 1200x630)
│   ├── pdf.py                    ekspor dokumen internal ke PDF
│   └── shots/                    tangkapan layar QA
├── docs/
│   ├── isi-data-final.md         isi kontak/hukum/domain di src/site.json
│   └── qa-matrix.md              hasil ukur overflow 320-1920 + kontrak cek
├── source/                       masukan mentah, jangan diedit
│   └── logo/                     master logo + ekspor 1600px
├── archive/                      dokumen lama, hanya referensi
└── referensi/andromeda/          kit acuan tata letak (tidak dipakai runtime)
```

## Menjalankan

```
python tools/build.py             # hasilkan semua HTML dari src/ + site.json
python tools/build.py --check     # gagal (exit 1) bila HTML terbit beda dari src/
python tools/build.py --site-url https://domain-final   # tanpa menyunting JSON
python tools/check-site.py        # audit build, kelas CSS, tautan, aset, aksesibilitas, schema
python -m http.server 8099        # lalu buka http://127.0.0.1:8099/index.html
```

Semua berkas lokal: font, GSAP, ScrollTrigger, Swiper tidak diambil dari jaringan.

## Sumber tunggal & build

HTML terbit (`index.html`, `layanan/`, `tentang/`, `kontak/`, `kebijakan-privasi/`) adalah **keluaran** `tools/build.py`. Sumbernya:

- `src/site.json` — `brand`, `tagline`, `nav`, `pages` (title/description/OG/breadcrumb), `services` (7 layanan: `num`, `title`, `card`, `lead`, `includes`, `fits`, `boundary`), `contact`, `legal`, dan `org`.
- `src/partials/*.html` — potongan bersama dengan token `{{root}}`, `{{nav_items}}`, `{{footer_contact}}`, `{{footer_services}}`, dsb.
- `src/pages/*.html` — isi `<main>` saja, tanpa head/header/footer.
- `src/templates/service.html` — kerangka halaman detail; kartu layanan dan daftar "layanan lain" ikut digenerate dari JSON, jadi tidak bisa melenceng dari `site.json`.

Kontak dan nomor badan hukum hanya ditulis sekali di `src/site.json` (`contact`, `legal`). Halaman kontak menampilkan setiap kanal (kosong → `pending`), sedangkan footer hanya menampilkan kanal yang sudah terisi: bila semuanya kosong, yang muncul satu baris jujur plus tautan rincian, bukan tiga baris kosong. Panduan pengisian: `docs/isi-data-final.md`.

JSON-LD (Organization, WebSite, ItemList, Service, FAQPage, BreadcrumbList) juga digenerate. `FAQPage` dibaca dari FAQ yang benar-benar ter-render (`faq_pairs`), bukan data ganda.

**Jangan edit HTML terbit langsung.** Ubah `src/`, jalankan `python tools/build.py`, lalu `python tools/check-site.py`. `--check` dipakai sebagai gerbang: keluar 1 bila ada yang lupa di-build.

## Domain dan `site_url`

`src/site.json` punya `site_url`. Selama kosong (`""`):

- `canonical`, `og:url`, dan `sitemap.xml` **tidak terbit** (tidak ada URL absolut palsu);
- baris `Sitemap:` di `robots.txt` juga tidak ditulis.

Isi satu nilai (misal `"https://dskr.id"`), jalankan build, dan semua URL absolut muncul sekaligus. Ini sengaja satu saklar supaya tidak ada halaman yang setengah ter-canonical. Bisa juga lewat CLI: `python tools/build.py --site-url https://dskr.id`.

## Aturan

1. Token warna dan tipografi hanya di `assets/site/dskr.css` (situs publik) dan `assets/brand.css` (dokumen internal). Jangan tulis hex atau `style=` di HTML.
2. `assets/site/andromeda.css` disalin apa adanya dari kit. Perubahan DSKR masuk ke `dskr.css`, bukan ke berkas kit.
3. Data yang belum ada ditandai `<span class="pending">menunggu data final</span>`. Kontak, harga, dan klaim kemitraan tidak boleh dikarang.
4. Formulir kontak sengaja `disabled` sampai ada backend — jangan pasang sukses palsu.
5. Urutan muat CSS: `swiper-bundle.min.css` → `andromeda.css` → `dskr-decor.css` → `dskr.css`. Swiper hanya dimuat halaman bertanda `"sliders": true` di `site.json` (sekarang hanya beranda) — jangan kembalikan ke footer/head bersama.

## Responsif & aksesibilitas

Diuji lewat browser pada 320/390/768/1024/1440/1920 di semua 13 halaman publik: tanpa geser horizontal (`overflow-x: clip` pada `.section` menahan elemen animasi yang mulai di luar layar, tanpa mematikan `position: sticky`), tanpa error konsol, satu `h1` per halaman, `<main id="main">` + `.skip-link`, sasaran sentuh ≥44px, kontras teks minimal AA. Angka lengkap ada di `docs/qa-matrix.md`.

Breadcrumb setiap halaman dalam (layanan/tentang/kontak/kebijakan) dibungkus `<nav aria-label="Breadcrumb">`.

Target sentuh: tautan daftar, breadcrumb, dan tautan kartu diberi `min-height` 26–28px, jadi tidak ada sasaran di bawah 24×24 pada 390px.

axe-core (WCAG 2.0/2.1 A+AA) di 8 halaman: 0 pelanggaran saat animasi dimatikan. Dengan animasi aktif muncul laporan `color-contrast` palsu, karena GSAP memulai elemen dari `opacity: 0` dan axe mengukur warna yang belum final. Rincian dan angka kontras banner ada di `docs/qa-matrix.md`. Halaman 404 memakai `noindex, follow` dan menawarkan empat jalan keluar; ia tidak masuk `sitemap.xml`.

Header memakai quirk kit: `unpinned` + `translateY(-100%)` saat menggulir ke bawah. Di bawah 992px itu dinonaktifkan supaya tombol menu tidak hilang dari layar. Slider FAQ memakai `dynamicBullets` + `autoHeight` tanpa `autoplay`.

`prefers-reduced-motion` mematikan seluruh animasi dan langsung menampilkan konten — tanpa GSAP pun konten tetap terbaca.

## Cache aset

Setiap build menempelkan `?v=<sha1>` pada `andromeda.css`, `dskr-decor.css`, `dskr.css`, dan `dskr.js`. Jangan menghapusnya: tanpa itu peramban akan menyajikan CSS/JS lama setelah situs diperbarui, dan hasil pengukuran QA jadi menyesatkan. Berkas vendor tidak diberi versi.

## Terbit

`docs/deploy.md` memuat syarat hosting, contoh nginx dan `.htaccess` (404 fallback,
`Cache-Control`, gzip), serta urutan pemeriksaan setelah unggah.

## Gerbang otomatis

`.github/workflows/cek-situs.yml` menjalankan `python tools/build.py --check` lalu
`python tools/check-site.py` pada setiap push dan pull request. Pull request
gagal bila HTML terbit tidak lagi cocok dengan `src/`, atau bila kontrak publik
(h1, alt, label formulir, breadcrumb, JSON-LD, sitemap) rusak.

## Kredit tata letak

Struktur tata letak mengikuti kit **Andromeda** (Themefisher), lisensi belum diverifikasi. Bila kit tersebut berbayar, lisensi harus dibeli atau struktur diganti sebelum rilis komersial.

## Blocker belum selesai

- [ ] Kontak resmi: telepon, WhatsApp, email, alamat, handle sosial
- [ ] Harga paket dan tenor cicilan
- [ ] NIB / NPWP / rekening bisnis
- [ ] Backend formulir kontak
- [ ] Verifikasi kemitraan: Tokease, RNA.id, Perwira Cloud AS211407, PT Ref Group Indonesia
- [ ] Lisensi kit Andromeda
- [ ] Domain final untuk `robots.txt` dan sitemap
- [ ] Master logo SVG/AI (sekarang hanya PNG raster)