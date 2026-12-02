---
slug: dskr-website
status: final
updated: 2026-12-02
companions:
  - ../ux-dskr-website/DESIGN.md
  - ../ux-dskr-website/EXPERIENCE.md
  - ../architecture-dskr-website/architecture-dskr-website.md
---

# Spec: DSKR Teknologi Indonesia Public Website

## Why
Institusi pendidikan (sekolah, madrasah, pesantren, perguruan tinggi), pelaku UMKM, dan lembaga filantropi di Indonesia membutuhkan satu mitra IT yang mampu menjembatani kesenjangan literasi digital, infrastruktur, perangkat keras, dan adopsi AI secara terintegrasi. Website publik ini menerjemahkan `source/DSKR_Company_Profile_Fix.pdf` menjadi etalase digital berstandar tinggi menggunakan 100% UI/UX kit `referensi/www.codex.io`.

## Capabilities
- **CAP-1 Bilingual Company Showcase (ID primary, EN switch):** Menyajikan profil DSKR, visi & misi, 3 nilai inti (*Adaptability, Excellence, Collaboration*), 7 kategori layanan, 3 target pasar, 5 keunggulan, 4 pendiri (*Suhandi, Dhayu Setiawan, Kevin Sanjaya, Ridwan Anjasmara*), dan 7 tahap alur kerja sama dalam Bahasa Indonesia sebagai bawaan dan Bahasa Inggris lewat toggle instan.
- **CAP-2 100% Codex.io UI/UX Kit Parity:** Mengimplementasikan 12 section beranda berbingkai hairline `max-w-[1280px]`, floating corner pill navbar dengan mega-dropdown, hero terpusat dengan canvas grid interaktif, Bento grid, panel showcase 5 tab interaktif, benchmark kesiapan digital, grid sektor, process switcher, high-contrast founder proof, kalkulator scope kerja sama interaktif, matriks cakupan 4-stat, explorer 7 layanan, marquee CTA, dan footer 4 kolom (termasuk light/dark mode).
- **CAP-3 Curated 27-Project Founder Track Record:** Menampilkan tepat 27 URL proyek yang disetujui pemilik bisnis dengan filter kategori, tautan eksternal terverifikasi, badge `Kontributor` sesuai catatan PDF, dan batas klaim jujur sebagai rekam jejak profesional para pendiri.
- **CAP-4 Multi-Page Information Architecture:** Menyediakan rute `/`, `/layanan/`, `/layanan/<slug>/` (7 halaman detail), `/portofolio/`, `/tentang/`, `/faq/`, `/kontak/`, dan `/kebijakan-privasi/` serta `/404/`.

## Constraints
- **Static Hosting Ready:** Wajib diekspor ke HTML/CSS/JS statis (`website/out/`) tanpa runtime Node.js di produksi; semua font dan aset tersimpan lokal (tanpa ketergantungan CDN).
- **Data Integrity & Claim Hygiene:** Statistik beranda hanya memakai data terverifikasi dari APJII (81,72% / 235,26 juta), IMDI (17,74% & 28,02%, keraguan data pribadi 8,85%, kekhawatiran perangkat 5,55%), dan BRIN (level 2 dari 5). Kontak perusahaan memakai data dummy terstruktur yang siap diganti satu titik di `src/data/site.ts`.
- **100% Visual Kit Fidelity:** Menggunakan token warna (`#fff`, `#181818`, `#f9f9f9`, `#111`, `#e4e4e4`, `#e5ff5d`), tipografi (`Geist`, `Satoshi`, `JetBrains Mono`, `Manrope`), dan kurva animasi `www.codex.io`.

## Non-goals
- Tidak membangun backend CMS, portal login klien, atau pengiriman formulir SMTP server-side (formulir kontak menyusun pratinjau pesan/WhatsApp/email client-side secara jujur).
- Tidak mempublikasikan angka harga tetap dalam Rupiah karena skema kerja sama DSKR bersifat *Flexible Partnership*.
- Tidak menyertakan dokumen internal (`dokumen-internal.html`) atau margin/strategi internal ke folder rilis `website/out/`.

## Success Signal
- Seluruh halaman statis ter-generate bersih (`next build` sukses tanpa error), lolos audit link, aksesibilitas, responsivitas (390px mobile & 1440px desktop), pergantian bahasa ID ↔ EN, dan pergantian tema Light ↔ Dark di browser nyata.
