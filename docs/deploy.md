# Panduan terbit (deploy)

Situs ini murni statis: 14 berkas HTML, `robots.txt`, satu folder `assets/`.
Tidak ada PHP, tidak ada Node, tidak ada database. Syarat server apa pun:
sajikan berkas apa adanya, dan arahkan URL tak dikenal ke `/404.html`.

## Sebelum unggah

1. Isi `contact` dan `legal` di `src/site.json` (lihat `docs/isi-data-final.md`).
2. Isi `site_url`, lalu bangun dengan override:

   ```bash
   python tools/build.py --site-url https://domain-final
   python tools/check-site.py --site-url https://domain-final
   ```

   Tanpa `site_url`, `canonical`, `og:url`, dan `sitemap.xml` sengaja tidak
   terbit. Jangan mengunggah hasil build tanpa override itu ke domain produksi.

3. Pastikan `python tools/build.py --check` bersih, supaya HTML yang diunggah
   benar-benar berasal dari `src/`.

Yang diunggah: seluruh isi repo **kecuali** `src/`, `tools/`, `referensi/`,
`archive/`, `docs/`, `.github/`, dan berkas `README.md`. `dokumen-internal.html`
boleh diunggah atau tidak — berkas itu `noindex` dan bukan bagian promo.

## nginx

```nginx
server {
    listen 443 ssl http2;
    server_name dskr.example;
    root /var/www/dskr;
    index index.html;

    # URL dengan garis miring di akhir memakai index.html di folder itu.
    location / {
        try_files $uri $uri/ $uri/index.html =404;
    }

    # Halaman 404 khusus.
    error_page 404 /404.html;
    location = /404.html {
        internal;
    }

    # Aset berversi (?v=hash) aman di-cache lama; HTML selalu divalidasi ulang.
    location ~* ^/assets/.*\.(css|js|woff2?|png|svg)$ {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
    location ~* \.html$ {
        add_header Cache-Control "no-cache";
    }

    gzip on;
    gzip_comp_level 6;
    gzip_min_length 512;
    gzip_types text/css application/javascript application/json image/svg+xml text/plain;

    # Brotli hanya bila modulnya terpasang.
    # brotli on;
    # brotli_types text/css application/javascript image/svg+xml;
}
```

Catatan: `swiper-bundle.min.css` dan `swiper-bundle.min.js` tidak memakai
`?v=`, tetapi isinya tidak pernah berubah, jadi `immutable` tetap benar.
Kalau kelak berkas vendor diganti, ganti namanya (misal
`swiper-bundle.11.1.14.min.js`) alih-alih menimpa berkas lama.

## Apache (.htaccess di root)

```apache
ErrorDocument 404 /404.html

<IfModule mod_headers.c>
  <FilesMatch "\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  <FilesMatch "\.(css|js|woff2?|png|svg)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/css application/javascript application/json image/svg+xml text/plain
</IfModule>
```

## Setelah terbit

1. Buka `https://domain-final/404.html` — halaman 404 tampil, tautannya benar.
   Halaman ini memakai `<base href="/">`, jadi pratinjau lewat `file://` tidak
   mewakili perilaku sebenarnya.
2. Buka `https://domain-final/sitemap.xml` dan pastikan 12 URL (13 halaman
   dikurangi `404.html`). Daftarkan ke Google Search Console.
3. Periksa `robots.txt` memuat baris `Sitemap:`.
4. Uji formulir kontak: masih `disabled` sampai backend tersedia. Jangan aktifkan
   tanpa endpoint yang benar-benar menerima kiriman.
5. Jalankan `python tools/check-site.py --site-url https://domain-final` pada
   salinan hasil unggah untuk memastikan tidak ada berkas yang tertinggal.