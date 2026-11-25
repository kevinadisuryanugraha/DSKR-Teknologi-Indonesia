# Isi data final — satu tempat

Situs ini sengaja tidak mengarang data. Semua yang belum ada muncul sebagai
`<span class="pending">menunggu data final</span>` dan `tools/check-site.py` akan
menolak bila penandanya hilang padahal nilainya memang kosong.

Isi satu tempat saja: **`src/site.json`**. Lalu:

```
python tools/build.py
python tools/check-site.py
```

## 1. Kanal kontak

```json
"contact": {
  "email": "halo@contoh-domain",
  "whatsapp": "0812xxxxxxx",
  "phone": "021-xxxxxxx",
  "address": "Alamat lengkap kantor",
  "hours": "Senin sampai Jumat, jam kerja. ..."
}
```

Efeknya:

- `kontak/index.html` — email menjadi `mailto:`, WhatsApp menjadi `wa.me/62…`
  (awalan `0` otomatis diubah ke `62`), telepon menjadi `tel:`.
- Footer — hanya kanal yang terisi yang tampil. Selama kosong, footer menampilkan
  satu baris jujur, bukan tiga baris kosong.
- `kebijakan-privasi` menyebut "kanal permintaan data belum final". Setelah
  `email` terisi, ganti kalimat itu secara manual di `src/pages/kebijakan-privasi.html`
  (tidak otomatis, supaya tidak ada klaim yang belum ditinjau).

`hours` boleh dikosongkan; paragraf waktu tanggapan akan kosong dan sebaiknya
ikut dihapus dari `src/pages/kontak.html`.

## 2. Badan hukum

```json
"legal": {
  "entity": "PT ...",
  "nib": "xxxxxxxxxxxxx",
  "npwp": "xx.xxx.xxx.x-xxx.xxx"
}
```

Tampil sebagai tiga baris di kartu "Badan hukum" pada halaman kontak. Kosong
berarti "belum ditetapkan", bukan "disembunyikan" — kalimat itu sudah tertulis
di halaman.

## 3. Domain

```json
"site_url": "https://domain-final"
```

Atau tanpa menyunting JSON:

```
python tools/build.py --site-url https://domain-final
```

Isi satu nilai itu menyalakan sekaligus: `canonical`, `og:url`, `og:image`
(absolut), `url` pada JSON-LD, `sitemap.xml`, dan baris `Sitemap:` di
`robots.txt`. selama kosong, semuanya sengaja tidak terbit.

## 4. Harga

Belum ada skema harga di `site.json` karena belum ditetapkan. Bila nanti ada,
jangan taruh angka di halaman HTML: tambahkan `pricing` di JSON dan biarkan
generator yang menulis. Aturan yang berlaku sekarang: tidak ada satu pun
angka rupiah di situs, karena belum ada yang bisa dipertanggungjawabkan.

## 5. Formulir kontak

Formulir sengaja `disabled` dengan `aria-describedby` yang menjelaskan alasannya.
Untuk mengaktifkan:

1. Sediakan endpoint (POST) yang benar-benar menerima dan menyimpan pesan.
2. Hapus `disabled` pada tombol, isi `action` dengan URL endpoint, dan hapus
   paragraf `#catatan-formulir` beserta `aria-describedby`.
3. `tools/check-site.py` akan gagal bila formulir punya `disabled` tanpa
   `aria-describedby`, jadi langkah ini tidak bisa setengah jalan.

## 6. Bukti yang tidak boleh dikarang

- **Klien, testimoni, jumlah proyek, uptime, sertifikasi.** Tidak ada satu pun di
  situs. Bila nanti ditambahkan, harus ada bukti yang bisa ditunjukkan.
- **Kemitraan.** Delapan chip di beranda adalah teknologi yang dipakai, bukan
  klaim "mitra resmi". Verifikasi tertulis (Tokease, RNA.id, Perwira Cloud
  AS211407, PT Ref Group Indonesia) belum ada.
- **NIB/NPWP.** Kosong sampai dokumennya benar-benar ada.

## 7. Lisensi kit Andromeda

Struktur tata letak mengikuti kit **Andromeda** (Themefisher). Kredit sudah
tercantum di footer. Sebelum rilis komersial: beli lisensi, atau ganti struktur
tata letaknya. Jangan hapus kredit selama lisensi belum jelas.
