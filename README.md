# DSKR Teknologi Indonesia

Dua hal dalam satu repo:

1. **Situs publik** — `index.html`, `layanan/`, `tentang/`, `kontak/`, `kebijakan-privasi/`.
2. **Dokumen internal** — `dokumen-internal.html` (Brand Book 01–09, Business Playbook 10–18, Sales Kit 19–27). `noindex`, jangan di-deploy apa adanya: memuat margin, formula harga, dan risk register.

## Struktur

```
dskr/
├── index.html                    beranda publik
├── layanan/index.html            7 layanan, alur kerja, CTA
├── tentang/index.html            cara pandang, prinsip, peran tim, batasan
├── kontak/index.html             formulir (belum tersambung server) + kanal resmi
├── kebijakan-privasi/index.html  data apa yang benar-benar dikumpulkan
├── dokumen-internal.html         dokumen internal v3.0 (mantan index.html)
├── robots.txt
├── assets/
│   ├── brand.css                 token dokumen internal
│   ├── dskr-logo.png             logo navy transparan
│   ├── dskr-logo-on-dark.png     logo putih untuk latar navy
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
├── tools/
│   ├── check-site.py             audit kelas CSS, tautan, aset
│   ├── og-card.html              sumber kartu OG (render 1200x630)
│   ├── pdf.py                    ekspor dokumen internal ke PDF
│   └── shots/                    tangkapan layar QA
├── source/                       masukan mentah, jangan diedit
├── archive/                      dokumen lama, hanya referensi
└── referensi/andromeda/          kit acuan tata letak (tidak dipakai runtime)
```

## Menjalankan

```
python -m http.server 8099        # lalu buka http://127.0.0.1:8099/index.html
python tools/check-site.py        # audit kelas CSS, tautan lokal, aset
```

Semua berkas lokal: font, GSAP, ScrollTrigger, Swiper tidak diambil dari jaringan.

## Aturan

1. Token warna dan tipografi hanya di `assets/site/dskr.css` (situs publik) dan `assets/brand.css` (dokumen internal). Jangan tulis hex atau `style=` di HTML.
2. `assets/site/andromeda.css` disalin apa adanya dari kit. Perubahan DSKR masuk ke `dskr.css`, bukan ke berkas kit.
3. Data yang belum ada ditandai `<span class="pending">menunggu data final</span>`. Kontak, harga, dan klaim kemitraan tidak boleh dikarang.
4. Formulir kontak sengaja `disabled` sampai ada backend — jangan pasang sukses palsu.
5. Urutan muat CSS: `swiper-bundle.min.css` → `andromeda.css` → `dskr-decor.css` → `dskr.css`.

## Responsif & aksesibilitas

Diuji lewat browser pada 320/360/390/414/768/1024/1440: tanpa geser horizontal (`overflow-x: clip` pada `html, body` menahan elemen animasi yang mulai di luar layar), tanpa error konsol, satu `h1` per halaman, `<main id="main">` + `.skip-link`, sasaran sentuh ≥44px, kontras teks minimal AA.

`prefers-reduced-motion` mematikan seluruh animasi dan langsung menampilkan konten — tanpa GSAP pun konten tetap terbaca.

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