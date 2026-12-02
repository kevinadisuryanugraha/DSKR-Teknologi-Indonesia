---
title: Architecture Spine — DSKR Public Website
status: final
updated: 2026-12-02
scope: website/
purpose: Static-exported Next.js web application matching 100% www.codex.io UI/UX kit
altitude: system
---

# Architecture Spine: `website/`

## Paradigm
Static-Site Generation (SSG) via Next.js App Router (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`) + Tailwind CSS v4 + TypeScript, menghasilkan bundel statis murni di `website/out/` yang kompatibel dengan shared hosting Apache/Nginx/Laragon (`hosting biasa`).

## Architectural Decisions
- **AD-1 Static Export Pipeline**
  - **Binds:** Seluruh halaman dan aset di-build ke `website/out/`.
  - **Prevents:** Ketergantungan server Node.js, SSR runtime, atau API route dinamis yang gagal di shared hosting biasa.
  - **Rule:** `next.config.ts` wajib mengaktifkan `output: "export"`, `trailingSlash: true`, dan `images: { unoptimized: true }`; sediakan `public/.htaccess`, `public/robots.txt`, dan `public/sitemap.xml`.
- **AD-2 Single Bilingual Content Contract (`src/data/site.ts`)**
  - **Binds:** Seluruh teks ID & EN, 7 layanan (`services`), 27 portofolio (`portfolio`), 4 pendiri (`founders`), 7 alur kerja sama (`workflow`), benchmark (`benchmarks`), FAQ, dan kontak dummy.
  - **Prevents:** Drift konten antarhalaman, hardcode ganda, atau terjemahan tidak sinkron antara ID dan EN.
  - **Rule:** Komponen UI membaca teks melalui `useLanguage()` (`"id" | "en"`, default `"id"`), dengan `document.documentElement.lang` tersinkronisasi di client.
- **AD-3 Self-Hosted Codex Typography & Token System**
  - **Binds:** Font WOFF2 (`Geist`, `Satoshi`, `JetBrains Mono`, `Manrope`) disalin ke `website/public/fonts/` dan didaftarkan lewat `@font-face` di `src/app/globals.css`.
  - **Prevents:** Request eksternal ke Google Fonts/CDN serta pergeseran font saat offline atau hosting terbatas.
  - **Rule:** Token CSS `:root` dan `.dark` mengikuti 100% palet `www.codex.io` (`--background`, `--foreground`, `--card`, `--border`, `--brand: #e5ff5d`, `--ease-codex`, `--ease-out-expo`).
- **AD-4 Static Contact Interaction Integrity**
  - **Binds:** Formulir di `/kontak/` dan `/#estimator`.
  - **Prevents:** Klaim pengiriman email palsu tanpa backend.
  - **Rule:** Formulir memvalidasi input, menyusun ringkasan proyek terformat, dan menyediakan aksi langsung salin ringkasan / buka `mailto:` / buka tautan WhatsApp.
