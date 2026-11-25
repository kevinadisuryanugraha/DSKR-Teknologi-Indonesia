# Matriks QA

Diukur di `http://localhost:8099` dengan Chrome (agent-browser), `prefers-reduced-motion: no-preference`.

Kolom **overflow** = `document.documentElement.scrollWidth - window.innerWidth`. `0` berarti tidak ada geser horizontal.

## Lebar layar

| Halaman | 320 | 390 | 768 | 1024 | 1440 | 1920 |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/layanan/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/layanan/sistem-custom/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/layanan/pelatihan-staf/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/layanan/infrastruktur-it/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/layanan/pengadaan-hardware/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/layanan/domain-hosting/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/layanan/api-key-ai/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/layanan/colocation/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/tentang/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/kontak/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/kebijakan-privasi/` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/404.html` | 0 | 0 | 0 | 0 | 0 | 0 |

Beranda punya elemen yang melewati tepi pandang (slide Swiper yang belum aktif, kolom `from-right`). Semuanya berada di dalam `.section` yang memakai `overflow-x: clip`, jadi halaman tetap tidak bergeser. Diukur sebagai `wide` per lebar: 127 (320), 126 (390), 113 (768), 108 (1024), 95 (1440), 80 (1920) — turun seiring lebar layar, sesuai perilaku slider.

## Perilaku runtime

| Yang diperiksa | Hasil |
| --- | --- |
| Header setelah gulir 600px @390 | `header header-sticky unpinned`, `translateY(-100%)` dinetralkan media query, tombol menu `top: 18px` (masih di layar) |
| Header setelah gulir 900px @1440 | `matrix(1, 0, 0, 1, 0, -95)` — unpinned aktif sesuai kit |
| ScrollTrigger aktif | 25 |
| `prefers-reduced-motion: reduce` | tidak aktif pada pengukuran; fallback `revealAll()` tetap tersedia |
| Slider FAQ | `autoplayRunning: false` — autoplay dimatikan, `dynamicBullets` + `autoHeight` tetap |
| Slider brands/features/FAQ | `role="region"`, `aria-roledescription="carousel"`, `aria-label` ada |
| Konsol `/404.html`, `/layanan/`, `/`, `/kontak/` | 0 error, 0 peringatan (GSAP diberi target yang benar-benar ada) |
| Tautan di `/404.html` | `<base href="/">` membuat tautan menunjuk akar situs, jadi tetap benar walau server menyajikan 404 dari URL dalam |

## axe-core (WCAG 2.0/2.1 A + AA)

Diukur dengan `a11y --tags wcag2a,wcag2aa,wcag21a,wcag21aa` (axe 4.x) pada
`/`, `/layanan/`, `/layanan/sistem-custom/`, `/layanan/colocation/`, `/tentang/`,
`/kontak/`, `/kebijakan-privasi/`, `/404.html`.

| Kondisi | Pelanggaran |
| --- | --- |
| Animasi aktif (`no-preference`) | 3 halaman melaporkan `color-contrast` (2–4 node), rasio 3.06–3.49 |
| Animasi mati (`reduced-motion: reduce`) | **0 pelanggaran** di 8 halaman |

Penyebabnya bukan warna: GSAP memulai elemen dari `opacity: 0`, dan axe membaca
warna teks yang masih setengah transparan di atas putih. Warna akhirnya
`rgb(88, 100, 116)` (`#586474`) — rasio 5.9:1 terhadap putih, lolos AA. Jadi
temuan itu artefak pengukuran saat animasi masuk, bukan cacat kontras.

Satu item `incomplete` tersisa di setiap halaman: `color-contrast` pada teks di
atas banner, karena latarnya gambar/lingkaran dekorasi sehingga axe menolak
menebak. Diukur manual terhadap dua warna latar peach yang dipakai
(`#fff7f3`, `#ffece4`):

| Elemen | vs `#fff7f3` | vs `#ffece4` |
| --- | --- | --- |
| `h1` banner | 15.30 | 14.16 |
| `.banner-lead` / `.banner-note` | 5.69 | 5.26 |
| `.eyebrow-label` | 6.47 | 5.99 |
| `.breadcrumb a` | 6.47 | 5.99 |

Semua di atas 4.5:1.

## Menu mobile (390px)

| Aksi | Hasil |
| --- | --- |
| Awal | `aria-expanded="false"`, menu `.hidden` |
| Klik tombol | `aria-expanded="true"`, menu tampil; target tombol 44×44 |
| `Escape` | menu tertutup, fokus kembali ke tombol (`document.activeElement` = toggle) |
| Klik di luar menu | menu tertutup |
| Lebar ≥992px | menu tertutup otomatis |

## Cache aset

`tools/build.py` menempelkan `?v=<sha1 8 karakter>` pada `andromeda.css`,
`dskr-decor.css`, `dskr.css`, dan `dskr.js` di setiap HTML terbit, dihitung dari
isi berkasnya. Tanpa itu, peramban menyajikan CSS/JS lama setelah pembaruan —
persis yang terjadi saat audit ini dan sempat membuat tiga putaran pengukuran
salah. Vendor (`gsap`, `ScrollTrigger`, `swiper`) tidak diberi versi karena
isinya tidak pernah berubah.

## Target sentuh (WCAG 2.5.8)

Diukur pada 390×844 di tujuh halaman. Awalnya tautan daftar (footer, breadcrumb,
`check-list`, `leading-10`) hanya 19–23px tinggi. Setelah aturan
`.footer ul li a`, `.breadcrumb a`, `.section ul li a`, `.leading-10 li a`, dan
`.feature-link` diberi `min-height` 26–28px, hasilnya **0 tautan/tombol di bawah
24×24**. Tautan yang berada di dalam kalimat tidak dihitung, sesuai pengecualian
WCAG.

## Bobot aset

| Berkas | Mentah | gzip |
| --- | --- | --- |
| `andromeda.css` (kit, apa adanya) | 75.529 B | 18.202 B |
| `dskr.css` | 13.381 B | 3.717 B |
| `dskr-decor.css` | 10.349 B | 5.232 B |
| `swiper-bundle.min.css` | 18.459 B | 4.849 B |
| `gsap.min.js` | 72.214 B | 28.012 B |
| `ScrollTrigger.min.js` | 43.380 B | 17.663 B |
| `swiper-bundle.min.js` | 151.701 B | 41.915 B |
| `dskr.js` | 7.420 B | 2.294 B |
| `index.html` | 34.855 B | 6.885 B |

Swiper (170.160 B mentah, 46.764 B gzip) hanya dimuat beranda — satu-satunya
halaman dengan `.swiper`. Dua belas halaman lain tidak lagi mengunduhnya;
diverifikasi di browser: `link[href*=swiper]` dan `script[src*=swiper]` = 0 di
`/layanan/`, `/tentang/`, `/kontak/`, `/kebijakan-privasi/`, semua detail
layanan, dan `/404.html`. `tools/check-site.py` menolak halaman yang memuat
Swiper tanpa slider, atau sebaliknya.

## Vitals beranda (lokal, Chrome)

| Metrik | Nilai |
| --- | --- |
| TTFB | 1.3 ms |
| FCP | 104 ms |
| CLS | 0 (tanpa entri pergeseran) |
| LCP | 104 ms, elemen `div` berlatar dekorasi SVG data-URI |

LCP jatuh pada latar dekorasi banner, bukan `img` hero: latar itu data-URI di CSS
sehingga tidak menambah permintaan jaringan. Tidak ada CDN, tidak ada font atau
skrip dari domain luar.

## Tautan internal

14 berkas HTML, 35 tautan/aset unik, diambil lewat HTTP: **0 gagal (semua 200)**.

## Kontrak statis (`python tools/check-site.py`)

`14 halaman diperiksa, 0 masalah, 1 saran.`

Saran yang tersisa: 239 kelas kit terdefinisi tapi tidak dipakai. Kelas itu milik
`andromeda.css` yang disalin apa adanya — bukan kode mati milik DSKR, dan
tidak dihapus supaya berkas kit tetap bisa diperbarui dari sumbernya.

Yang diperiksa otomatis:

- hasil `build.py` identik dengan berkas di disk (gerbang sumber tunggal);
- setiap kelas di HTML punya aturan CSS (kit, dekorasi, atau `dskr.css`);
- setiap `src`/`href` relatif menunjuk berkas yang ada;
- `title`, `description`, OG lengkap; `canonical` hanya terbit bila `site_url` terisi;
- satu `h1`, `<main id="main">`, skip link, `img` dengan `alt` + `width` + `height`;
- label formulir menunjuk `id` kontrol, `disabled` wajib punya `aria-describedby`;
- `nav[aria-label="Breadcrumb"]` untuk setiap daftar breadcrumb;
- JSON-LD bisa diparse; `404.html` dan `dokumen-internal.html` wajib `noindex`;
- `sitemap.xml` hanya ada bila `site_url` terisi dan setiap `<loc>` punya berkas.
