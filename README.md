# DSKR Teknologi Indonesia — situs publik

Situs resmi PT DSKR Teknologi Indonesia (Perseroan Perorangan). Aplikasi
Next.js 16 (App Router, static export) di `website/`, dideploy ke `public_html`
cPanel lewat GitHub Actions.

## Struktur

```
dskr/
├── website/                    sumber situs (satu-satunya kode yang dirilis)
│   ├── src/app/                rute: /, /layanan/, /layanan/[slug]/, /portofolio/,
│   │                           /tentang/, /faq/, /kontak/, /kebijakan-privasi/
│   ├── src/components/         Header, Footer, MobileDock, PortfolioCard,
│   │                           CodexPrimitives (ProofFrame, ServiceVisual, ...),
│   │                           Arch3D, HomeTop/BottomSections, ScrollParallax
│   ├── src/data/site.ts        SUMBER TUNGGAL konten: layanan, portofolio 27 proyek,
│   │                           benchmark pasar, kontak, legal, FAQ, i18n ID/EN
│   ├── public/                 gambar (WebP), 27 tangkapan portofolio, font, ikon, logo
│   ├── out/                    hasil `npm run build` (gitignored, yang dideploy)
│   └── next.config.ts          `output: "export"`, trailing slash, tanpa server
├── .github/workflows/          deploy-cpanel.yml: build → verifikasi → FTP ke cPanel
├── vercel.json                 preview Vercel (root project, output `website/out`)
├── _bmad/                      metode & skrip BMAD (bukan bagian situs)
├── _bmad-output/               artefak kerja: spec, architecture, DESIGN/EXPERIENCE,
│                               party-mode/market-pov-scan.md, memlog keputusan
├── source/                     materi mentah yang sudah ter-commit (lihat catatan keamanan)
├── docs/                       materi sumber lokal — GITIGNORED, jangan di-commit
├── dokumen-internal.html       arsip dokumen internal (noindex, aset lama sudah tidak ada)
└── robots.txt                  sisa struktur lama; robots.txt situs ada di website/public
```

## Menjalankan

```bash
cd website
npm ci
npm run dev            # http://localhost:3000
npx tsc --noEmit       # gerbang tipe
npm run build          # static export ke website/out
cd out && python -m http.server 8123   # pratinjau hasil build apa adanya
```

Catatan Windows: hentikan server pratinjau sebelum `npm run build`, kalau tidak
`out/` terkunci (EBUSY) dan build gagal.

## Deploy

Push ke `main` yang menyentuh `website/**` memicu `.github/workflows/deploy-cpanel.yml`:

1. `npm ci` → `npx tsc --noEmit` → `npm run build`
2. verifikasi `out/index.html`, `out/.htaccess`, `out/sitemap.xml`
3. sinkron FTP ke `public_html` (secret: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`;
   variabel opsional: `FTP_PROTOCOL`, `FTP_SECURITY`, `FTP_SERVER_DIR`)

Durasi deploy ±4 menit. Rollback = revert commit lalu push (deploy ulang), atau
pulihkan `dskr-cpanel-public_html.zip` (cadangan 8 Des 2026 11:35).

## Aturan isi

- **Satu sumber data**: semua teks, angka, layanan, dan tautan portofolio ada di
  `website/src/data/site.ts`. Jangan menulis konten langsung di komponen.
- **Angka pasar wajib benar skala & penyebutnya**: APJII 81,72% dari total populasi
  (235,26 juta jiwa, SPII 2026); IMDI 28,02% "tidak tertarik" dan 17,74% "tidak paham
  cara memakai" (survei 2025, Databoks 6 Okt 2025); BRIN kesiapan digital UMKM
  **Level 2 dari 4** (kategori Learner, 600 UMKM, 10 provinsi). Angka turunan tidak dipakai.
- **Bukti di atas klaim**: nol testimoni karangan, nol logo klien tanpa izin, nol foto
  stok. Visual = tangkapan layar produk sendiri atau diagram yang diberi label.
- **Batas klaim**: 27 tautan live dari 33 proyek rekam jejak pendiri; proyek kontributor
  selalu dilabeli. Bukan klaim kontrak badan usaha.

## Gerbang mutu sebelum rilis

```bash
cd website && npx tsc --noEmit && npm run build
```

Lalu pada hasil `out/`:

- axe (`axe-core`, seluruh ruleset) → 0 violation di 390 / 768 / 1024 / 1440 px
- tidak ada overflow horizontal di 320 / 360 / 390 / 768 / 1024 / 1280 / 1920 px
- target sentuh ≥ 24×24 px (WCAG 2.5.8) untuk tombol ikon
- screenshot per lebar layar disimpan di `_bmad-output/party-mode/screens/` (gitignored)

## Catatan keamanan

Repo GitHub ini **publik**. `docs/` sudah dikecualikan karena berisi SK Kemenkum,
surat pengajuan, dan company profile. `source/proposal_bisnis_it.pdf` sudah terlanjur
ter-commit dan memuat margin/DP internal — perlu keputusan pemilik sebelum dibersihkan
dari riwayat (rewrite history + force push) atau repo diprivatkan.
