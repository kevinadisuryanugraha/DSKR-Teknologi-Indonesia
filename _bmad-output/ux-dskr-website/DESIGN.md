---
title: DSKR Teknologi Indonesia — Visual Design System
status: final
updated: 2026-12-02
reference: referensi/www.codex.io
colors:
  background: "#ffffff"
  foreground: "#181818"
  card: "#f9f9f9"
  primary: "#111111"
  secondary: "#f1f1f1"
  muted: "#f4f4f4"
  muted_foreground: "#5c5c5c"
  accent: "#f7f7f7"
  border: "#e4e4e4"
  brand: "#e5ff5d"
  brand_foreground: "#111111"
  dark_background: "#181818"
  dark_card: "#1f1f1f"
  dark_border: "#292929"
typography:
  display: "Satoshi, Geist, ui-sans-serif, system-ui"
  sans: "Geist, ui-sans-serif, system-ui"
  mono: "JetBrains Mono, ui-monospace, monospace"
  body_alt: "Manrope, ui-sans-serif, system-ui"
rounded:
  sm: "4px"
  md: "0.5rem"
  lg: "16px"
  xl: "18px"
spacing:
  frame_max: "1280px"
  gutter: "calc((100% - min(100% - 24px, 1280px)) / 2)"
  section_top_lg: "192px (pt-48)"
  section_top_sm: "96px (pt-24)"
---

# DESIGN.md — DSKR × Codex.io 100% UI/UX Kit

## Brand & Style
Monokrom presisi berbingkai hairline ala `www.codex.io` yang dipadukan dengan aksen energi `#e5ff5d` (`--brand`) dan tipografi geometris modern (`Geist` + `Satoshi` + `JetBrains Mono`). Identitas DSKR hadir melalui logo resmi `dskr-logo-dark.png` / `dskr-logo-light.png` dan konten terstruktur tanpa mengubah bahasa visual kit.

## Colors
- **Light surface:** `--background: #ffffff`, `--card: #f9f9f9`, `--accent: #f7f7f7`, `--border: #e4e4e4`, `--foreground: #181818`, `--muted-foreground: #5c5c5c`.
- **Dark surface:** `--background: #181818`, `--card: #1f1f1f`, `--accent: #292929`, `--border: #2c2c2c`, `--foreground: #ffffff`.
- **Brand highlight:** `--brand: #e5ff5d` dengan `--brand-foreground: #111111` (dipakai untuk glare reveal sweep, primary indicator badges, active pixel matrix cells, dan highlight CTA).

## Typography
- **Hero H1:** `clamp(2.25rem, 4.3vw, 5.25rem)`, `font-medium`, `leading-[0.92]`, `tracking-[-0.04em]`.
- **Section H2 (2-line split tone):** baris pertama `text-foreground/90`, baris kedua `text-foreground/50`, ukuran `text-[2rem] sm:text-5xl lg:text-[3.5rem]`, `leading-[0.92]`, `tracking-[-0.04em]`.
- **Micro Labels & Code:** `JetBrains Mono` uppercase / tabular numbers untuk badge layanan (`01`–`07`), indikator metrik, dan preview arsitektur.

## Layout & Spacing
- Seluruh halaman berada di dalam rel vertikal `mx-auto w-[calc(100%-24px)] max-w-[1280px] border-x border-hairline`.
- Grid antar sel memakai `gap-px bg-hairline border-y border-hairline` sehingga garis pemisah selalu konsisten `1px`.
- Jarak antar-section besar memakai `pt-24 lg:pt-48` dengan ritme bernafas lega.

## Elevation & Depth
- Permukaan datar dengan `1px` hairline border (`#e4e4e4`), `.illo-frame` memakai `box-shadow: 0px 4.4px 26.4px 0px rgba(0,0,0,0.08)` + mask gradient border 1px, dan dropdown mega-menu memakai `shadow-[0_24px_48px_-12px_rgba(0,0,0,0.18)]`.

## Components
- **Floating Corner Pill Navbar:** Tetap di atas (`fixed inset-x-0 top-0 z-50`), container `bg-[#f7f7f7] dark:bg-[#1f1f1f]` dengan mega-dropdown `Layanan` (7 kategori), `Portofolio`, `Tentang`, `FAQ`, toggle `ID | EN`, toggle tema `Light/Dark`, dan tombol `Konsultasi`.
- **Kinetic Letter-Roll Buttons/Links:** Karakter teks bergeser ke atas (`-translate-y-full`) berurutan pada hover.
- **Endpoint Pixel Grid Cards (`.endpoint-art`):** Kartu layanan dengan matriks sel piksel yang menyala `#e5ff5d` saat hover.
- **Interactive Scope Estimator (Slot Pricing Codex):** Memilih sektor (Pendidikan / UMKM / Filantropi) + kategori layanan + skala proyek secara interaktif.

## Do's and Don'ts
- **Do:** Pertahankan proporsi tipografi dua nada (`90%` vs `50%` opacity), hairline 1px, font lokal WOFF2, dan dukungan `prefers-reduced-motion`.
- **Don't:** Jangan tambahkan drop-shadow generik, gradient ungu/biru acak, atau badge warna-warni di luar token `#e5ff5d` / monokrom.
