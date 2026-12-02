---
title: DSKR Teknologi Indonesia — Experience Specification
status: final
updated: 2026-12-02
---

# EXPERIENCE.md — DSKR Public Website

## Foundation
- **Form Factor:** Responsive Web (Desktop 1280px–1920px, Tablet 768px–1024px, Mobile 320px–430px), static export (`website/out/`).
- **Visual Contract:** Mengacu pada `DESIGN.md` (`{colors.brand}`, `{colors.background}`, `{colors.border}`).

## Information Architecture
1. `/` — **Beranda (12 Section Codex Flow):**
   1. Hero Canvas + Headline + Announcement Pill (`#benchmarks`) + Dual CTA
   2. Bento Ekosistem Layanan (`Custom System` + `AI & Infrastruktur`)
   3. Interactive 5-Tab Solution Explorer (*Custom System*, *AI & API*, *Infrastruktur*, *Hardware*, *Colocation & Hosting*)
   4. Benchmark Kesenjangan Digital Indonesia (`#benchmarks` — APJII 81,72%, IMDI 17,74% & 28,02%, BRIN Level 2/5)
   5. 3 Target Pasar + Sorotan Karya Nyata (Pendidikan, UMKM, Filantropi)
   6. Ekosistem & Alur Kerja Sama 7 Tahap (Interactive Step Switcher)
   7. Kepemimpinan 4 Pendiri & Buktinya (High-contrast Editorial Showcase)
   8. 5 Keunggulan & 3 Nilai Perusahaan (3-column Hairline Grid)
   9. Skema Kerja Sama Fleksibel & Scope Estimator (Interactive Card Trio ala Pricing Codex)
   10. Cakupan Terintegrasi (4-stat Accordion Matrix: 7 Kategori, 27+ Karya Pendiri, 4 Pendiri, 3 Sektor)
   11. Jelajahi Semua Layanan (`.endpoint-art` 4×2 Grid ke `/layanan/<slug>/` & `/portofolio/`)
   12. Marquee Highlights + CTA Penutup + Footer 4 Kolom
2. `/layanan/` — Katalog lengkap 7 kategori layanan + perbandingan scope.
3. `/layanan/<slug>/` — 7 halaman detail layanan (rincian sub-layanan PDF, sektor yang cocok, alur pengiriman, FAQ mini, CTA konsultasi).
4. `/portofolio/` — 27 tautan proyek terverifikasi dengan filter kategori (EdTech, Enterprise, Website Bisnis, Filantropi, AI & Web3), badge `Kontributor`, dan keterangan batas klaim pendiri.
5. `/tentang/` — Latar belakang, Visi & Misi, 3 Nilai Perusahaan, 4 Pendiri, 5 Keunggulan.
6. `/faq/` — FAQ terstruktur (skema kerja sama, durasi, layanan, dukungan berkelanjutan, klaim portofolio, privasi).
7. `/kontak/` — Alur kerja sama 7 tahap + builder pesan konsultasi interaktif (salin ringkasan kebutuhan / buka WhatsApp / email dummy resmi).
8. `/kebijakan-privasi/` — Transparansi penyimpanan preferensi tema/bahasa lokal tanpa pelacakan pihak ketiga.

## Voice and Tone
- Bahasa Indonesia default (`id`), profesional, lugas, bebas jargon berlebih; Bahasa Inggris (`en`) tersedia satu klik di navbar & footer.

## Key Flows
- **Flow 1 (Kepala Sekolah / Yayasan):** Masuk ke Beranda → eksplorasi tab *Custom System* & *Pendidikan* → cek 4 Pendiri & portofolio `KLASSA Edutech` / `Sekolah Akhwat Shofiyyah` → gunakan *Scope Estimator* → klik *Mulai Konsultasi* ke `/kontak/`.
- **Flow 2 (Pelaku UMKM / Mitra B2B):** Buka mega-dropdown `Layanan` → masuk `/layanan/ai-integration/` atau `/layanan/server-colocation/` → cek `/portofolio/` → ubah bahasa ke `EN` bila dibutuhkan tim eksternal.
