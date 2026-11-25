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
