---
topic: Scan POV Pasar (Sekolah / Yayasan / Perusahaan) terhadap situs DSKR
date: 2027-02
method: pengukuran langsung di browser atas build statis website/out (http://127.0.0.1:8123), axe-core 4.12.1, dan pembacaan kode sumber
team: Mary (Analyst), John (PM), Sally (UX), Winston (Architect), Amelia (Dev)
---

# Ringkasan Angka (terukur, bukan opini)

| Metrik | Beranda | /layanan/ | /tentang/ | /portofolio/ | /kontak/ |
|---|---|---|---|---|---|
| Total kata | 2.254 | 1.760 | 987 | 1.089 | 577 |
| Tinggi dokumen | 11.557px (≈14 layar) | 5.983px | 4.881px | 7.008px | 2.639px |
| Kata di layar pertama | 157 | **1.546** | 760 | 875 | 350 |
| Jumlah gambar | 20 | 7 | 7 | 34 | 6 |
| Gambar di layar pertama | 1 (logo, 0,3% luas) | 1 (logo) | 1 (logo) | 1 (logo) | 1 (logo) |
| Video | **0** | 0 | 0 | 0 | 0 |
| Kanvas animasi | 1 | 0 | 0 | 0 | 0 |

## Luas gambar per posisi scroll (beranda, viewport 1262×624)

| Posisi | Konten | Luas gambar | Kata di layar |
|---|---|---|---|
| y=0 | Hero "Satu Mitra, Semua Layanan IT." | **0,3%** | 157 |
| y=700 | Masalah pasar (APJII/IMDI/BRIN) | **0,3%** | 138 |
| y=1.348 | Satu mitra ahli + 3 nilai inti | **0,3%** | 280 |
| y=2.796 | Tiga sektor fokus | 28,3% | 266 |
| y=4.191 | Tujuh layanan | 25,2% | 276 |
| y=6.007 | Portofolio | 32,7% | 276 |
| y=7.963 | Alur kerja + estimator | **0,3%** | 332 |

Foto pertama baru muncul di **y≈2.796** — kira-kira 3,5 layar setelah masuk.

## Detail kecil yang ditemukan

- **0 video, 0 foto tim, 0 logo klien, 0 testimoni tertulis.** Bukti sosial hanya tangkapan layar portofolio.
- **Semua orang di layar pertama lewati "sekolah".** Tidak ada kata sekolah / pesantren / yayasan / perusahaan di hero, sub-hero, atau baris pertama. Kata "institusi" dipakai sebagai ganti.
- **/layanan/ = dinding teks.** 88% isi halaman muncul di layar pertama (1.546/1.760 kata), tanpa satu pun gambar pendukung.
- **Micro-label 10–12px dengan opasitas 45–50%** gagal kontras. axe-core: 10 simpul `color-contrast` [serious] di beranda, 19 simpul di halaman layanan.
- **Kalimat pemecah huruf (KineticText)** membuat teks tombol tersalin per huruf saat di-copy; aksesibilitas aman lewat `aria-label`, tetapi copy-paste dan ekstraksi teks pihak ketiga rusak.
- **Marquee di bagian FAQ/penutup terduplikasi** (daftar 6 keunggulan muncul dua kali dalam aliran teks).
- **Kalkulator biaya di tengah jalan** menuntut pengguna memilih sektor + 2 kategori layanan sebelum tahu apa pun soal harga — friksi tinggi untuk kepala sekolah yang tidak tahu nama layanannya.
- **Bahasa panggung "hulu ke hilir", "komando pelaksanaan", "matriks"** muncul 12+ kali. Kosakata vendor TI, bukan kosakata kepala sekolah/yayasan.
- Navigasi header: Layanan (mega-menu 7 item), Portofolio, Tentang, FAQ, ID/EN, tema, Konsultasi. Mobile dock 4 tombol.
- JS per halaman ±166 KB mentah (motion + anime + kanvas + parallax).
- CLS 0, LCP 156 ms di localhost — indikator struktur, bukan janji performa di 4G sekolah.

## POV pasar (diturunkan dari angka di atas)

- **Kepala sekolah / yayasan (pengambil keputusan non-teknis):** mencari "orang yang pernah mengurus sekolah seperti punya saya". Situs memberi bukti dalam bentuk angka riset nasional dan 27 URL, bukan wajah sekolah.
- **Bendahara / ketua yayasan:** mencari kejelasan biaya dan siapa yang bertanggung jawab saat rusak. Estimator butuh input teknis sebelum bisa dipakai.
- **Perusahaan / UMKM:** mencari kecepatan dan hasil. 3,5 layar sebelum gambar pertama = biaya kesabaran.

---

# Bagian 2 — Setelah Perbaikan (terukur)

Patokan ukur sama seperti Bagian 1: viewport 1262×624, build statis lokal (`website/out`, port 8123), service worker dibersihkan sebelum ukur.

## Angka sebelum → sesudah

| Metrik | Sebelum | Sesudah |
| --- | --- | --- |
| Beranda: kata | 2.254 | **2.040** |
| Beranda: tinggi dokumen | 11.557 px | **11.244 px** |
| Beranda: luas gambar di layar pertama | 0,3 % | **24,6 %** |
| Beranda: gambar terlihat di layar pertama | 1 (logo) | **2** (frame bukti + hero) |
| `/layanan/`: kata | 1.760 | **1.203** |
| `/layanan/`: gambar di layar pertama | 1 (logo) | **5** |
| `/layanan/`: luas visual layar pertama | ~0 % | **12,2 %** |
| `/layanan/[slug]/`: luas visual layar pertama | 0,3 % | **17,6–20,8 %** |
| axe `color-contrast` beranda | 10 node | **0** |
| axe `color-contrast` `/layanan/` | 19 node | **0** |
| Video | 0 | 0 (tetap, belum ada aset) |
| Foto asli | 0 | 0 (tetap, belum ada aset) |
| Duplikasi teks tombol | 2× per label | **1×** (salinan dekoratif via `::after`) |
| Estimator: modul terpilih awal | 2 (dipaksa) | **0**, label "Belum memilih — dan itu tidak masalah" |

## Yang berubah, per komponen

1. **Hero beranda** (`HomeTopSections.tsx`) — dua kolom: kiri bukti tertulis, kanan `ProofFrame` `showcase-edtech.webp` berlabel `klassa-edutech.com — AKTIF`. Tiga thumbnail sekunder; disembunyikan otomatis di viewport tinggi ≤ 720 px (`@media (max-height: 720px)`) supaya CTA tetap di layar pertama. Judul: "27 sistem yang kami bangun / buka sendiri, uji sendiri."
2. **Urutan section** — sektor naik ke posisi 2 (sebelum benchmark), benchmark dipadatkan jadi strip 3 angka tanpa header besar.
3. **`KineticText`** — satu simpul teks utuh di DOM; salinan gulir dibuat lewat `::after` + `attr(data-text)`. Efek: teks bisa dikopi, dibaca pembaca layar, dan di-crawl tanpa duplikat.
4. **`ProofFrame`** — frame bergaya jendela peramban (URL + status + caption) supaya pembaca tahu itu tangkapan produk nyata, bukan render.
5. **`ServiceVisual`** — 4 layanan dengan produk live memakai tangkapan asli; 3 layanan infrastruktur memakai diagram SVG dengan caption jujur "Diagram topologi, bukan foto".
6. **`/layanan/`** — strip 4 visual di bawah intro, satu visual per kartu, `subItems` dibatasi 2 + "+ N modul lain".
7. **`/layanan/[slug]/`** — hero dua kolom, visual/diagram di kanan (sebelumnya gambar besar di bawah lipatan). `hero-architecture.webp` tidak lagi dipakai 3× di halaman ini.
8. **Kontras** — seluruh `text-foreground/45|50|55` naik ke `/65`; hover putih di atas `bg-brand` diganti `text-brand-foreground`. axe bersih di 4 halaman yang diuji.
9. **`MarqueeBanner`** — 15 dari 20 item adalah duplikat dekoratif dan kini `aria-hidden`.
10. **Estimator** — kategori layanan jadi opsional, ada tombol "Belum tahu — bantu pilihkan".
11. **Metadata** — deskripsi situs menyebut sekolah, pesantren, yayasan, perusahaan dan angka 27.

## Yang masih belum bisa diklaim

- **Nol foto asli, nol video.** Semua visual adalah tangkapan UI atau diagram. Pasar sekolah tetap akan bertanya "mana foto sekolah kami" — jawabannya hanya bisa datang dari sesi pelatihan berikutnya (6 bidikan wajib per serah terima).
- **Mobile belum diukur** di perangkat/emulasi nyata; hanya kelas responsif yang ditinjau.
- **Belum ada testimoni.** Sesuai keputusan: jangan karang.
- **`/portofolio/`** masih 0,3 % luas gambar di layar pertama; visualnya berupa kanvas `ArchStack3D`, bukan gambar. Belum diubah.
- Angka LCP/FCP hanya berlaku di localhost.

---

# Bagian 3 — Rilis produksi

- Commit `cee4422` (24 file, +994/−290) → branch `redesign/proof-first` → merge `--ff-only` ke `main` → push.
- CI `Deploy Website to cPanel` run `48016918327`: **success**, ±4 menit (FTP FTPS ke `public_html`).
- Live `https://dskrteknologiindonesia.com` diverifikasi pasca-rilis:
  - meta description baru ("27 sistem untuk sekolah, pesantren, yayasan, dan perusahaan…")
  - `Last-Modified: 08 Dec 2026 08:10:25 GMT`, HTML 180.778 B
  - 10 URL diuji (beranda, 3 layanan, portofolio, tentang, faq, kontak, privasi, sitemap, robots) → 200 semua
  - `sw.js` = `dskr-pwa-v2`, service worker aktif
  - axe seluruh ruleset di beranda dan `/layanan/` → **0 violation**
  - label tombol tunggal saat dikopi (perbaikan `KineticText` berlaku di produksi)
  - `/dokumen-internal.html` → 404 (dokumen internal tidak lagi tersaji publik)
- Rollback tersedia: revert `cee4422` + push (deploy ulang ±4 menit); cadangan arsip `dskr-cpanel-public_html.zip` (8 Des 11:35).

---

# Bagian 4 — `/portofolio/` proof-first (8 Des 2026)

## Angka sebelum → sesudah (viewport 1440×900, `out/` lokal port 8123)

| Metrik | Sebelum | Sesudah |
| --- | --- | --- |
| Luas gambar di layar pertama | 0,3 % | **19,4 %** |
| Kata di halaman | — | 964 |
| Tinggi dokumen | — | 6.813 px |
| axe violation (seluruh ruleset) | 1 (`heading-order`) | **0** |
| Overflow horizontal 320–1920 px | — | 0 |

Mobile (390×844): luas gambar layar pertama **24,6 %**, tanpa overflow.
Tablet (768×1024): **39,9 %**. Proof frame utuh di dalam layar pertama pada ketiganya.

## Yang berubah

- Hero dua kolom: teks + `ProofFrame` tangkapan live KLASSA Edutech (`01.webp`) + 3
  thumbnail asli (HRIS Zamzami, Cinta Sedekah, Panggonan Resto). Kanvas `ArchStack3D`
  dan panel `BklitTelemetryHUD` tidak lagi memakan layar pertama (dihapus dari halaman,
  komponennya tetap dipakai rute lain).
- Angka konteks pindah ke strip 4 sel: 27 situs live / 33 proyek / 05 klaster /
  04 kontributor (dilabeli).
- Batas klaim transparan tetap, dipindah tepat di bawah strip angka.
- `h2` katalog ditambahkan → `heading-order` hilang, struktur h1→h2→h3 benar.
- Catatan "27 dari 33" disembunyikan di <640 px supaya proof frame masuk layar pertama
  tanpa duplikasi pesan (sudah ada di batas klaim + strip angka).
- Tombol ikon detail kartu 22×22 → 24×24 px, tautan "Kunjungi Langsung" diberi `py-1`
  (WCAG 2.5.8 target sentuh).

## Metode ukur

- Geometri: `eval` menghitung irisan `getBoundingClientRect()` setiap `<img>` dengan
  viewport, dibagi luas viewport.
- axe: `axe-core` 4.10.2 diinject dari `/__qa/axe.min.js` (folder sementara di `out/`,
  gitignored). Ukur **setelah** animasi reveal selesai (±1,8 s) — kalau diukur saat
  fade-in, axe melaporkan kontras palsu 1,2–2,0:1 karena opacity belum 1.
- Overflow: 9 rute × lebar 320/360/390/768/1024/1280/1920 diukur di dalam iframe
  same-origin (limit 25 panggilan browser per sel memaksa pemecahan batch).

## Rilis `/portofolio/` (commit `e5dd408`)

- CI `Deploy Website to cPanel` run `48056261169`: **success**, 12:08:50Z.
- Live `https://dskrteknologiindonesia.com/portofolio/`:
  - 200, 184.551 B, `Last-Modified: 08 Dec 2026 12:08:33 GMT`
  - h1 baru "Tidak ada mockup / di halaman ini." dan `h2` "Katalog · 27 situs live" ada
  - tombol ikon `size-6` (24 px) ada di HTML terkirim
  - axe seluruh ruleset di 390 dan 1440 px → **0 violation**, tanpa overflow
  - 11 URL diuji (/, /layanan/, 2 detail layanan, /tentang/, /portofolio/, /faq/,
    /kontak/, /kebijakan-privasi/, sitemap, robots) → 200 semua
- `sw.js` dinaikkan ke `dskr-pwa-v3` pada rilis berikutnya karena CORE_ASSETS
  menyimpan salinan HTML `/portofolio/`; navigasi tetap network-first, jadi yang
  diperbarui adalah salinan offline.
- Rollback: revert `e5dd408` + push (deploy ulang ±4 menit).
