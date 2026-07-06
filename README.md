# Save the Date — Sam & Glori 💌

Website interaktif bertema photobooth retro, dibuat dengan HTML/CSS/JS murni (tanpa framework, tanpa build step) — jadi tinggal upload ke GitHub dan langsung jalan.

## Struktur file

```
├── index.html      → struktur halaman (jarang perlu diedit)
├── style.css        → tampilan/desain (jarang perlu diedit)
├── script.js         → logika interaktif (jarang perlu diedit)
├── config.js         → SEMUA TEKS & FOTO DIATUR DI SINI ⭐
└── images/            → folder foto
```

## Cara edit isi (nama, tanggal, foto, teks)

Buka file **`config.js`**, semua bisa diganti di situ:

- `namaSatu` / `namaDua` → nama pasangan
- `tanggalAcara` → tanggal acara (dipakai untuk hitung mundur)
- `tanggalTeks` / `hariTeks` → teks tanggal yang tampil di layar
- `lokasi` → lokasi acara (kosongkan `""` kalau belum ada)
- `fotoStrip` → 4 foto yang tampil di strip photobooth atas
- `galeri` → foto-foto di galeri bawah, lengkap dengan caption

Tidak perlu paham coding — cukup ganti teks di antara tanda kutip `" "`.

## Cara ganti/tambah foto

1. Masukkan foto baru ke folder `images/`.
2. Di `config.js`, ubah path-nya, contoh: `"images/nama-foto-baru.jpg"`.
3. Disarankan lebar foto sekitar 1000–1200px supaya halaman tetap ringan.

## Cara upload ke GitHub Pages (gratis hosting)

1. Buat repository baru di GitHub, misal `save-the-date`.
2. Upload semua file di folder ini (`index.html`, `style.css`, `script.js`, `config.js`, folder `images/`) ke repo tersebut.
3. Masuk ke **Settings → Pages**.
4. Di bagian **Branch**, pilih `main` dan folder `/ (root)`, lalu **Save**.
5. Tunggu 1–2 menit, website akan aktif di:
   `https://<username-kamu>.github.io/save-the-date/`

## Fitur interaktif

- Mesin photobooth di layar pembuka: strip foto "dicetak" pelan dari slot
  (kecepatan konstan kayak printer asli), lalu sedikit berayun dan **tetap
  nempel di situ** — tidak hilang
- Ketuk/klik kartu utama atau mesin → efek kilatan kamera (flash)
- **Kisah Kita** — linimasa perjalanan cerita, lengkap dengan foto tiap babak
  (edit di `kisahList` pada `config.js`)
- Hitung mundur otomatis (bulan, hari, jam, menit, detik) menuju tanggal acara
- Kartu **Lokasi Acara** dengan tombol "Buka Google Maps" — edit
  `lokasiNama`, `lokasiAlamat`, `lokasiMapsUrl` di `config.js`
- Foto penuh di bagian bawah dengan nama besar bergaya tulisan tangan
- Form "Kirim Alamat" dan form **Wishes** (ucapan & konfirmasi kehadiran) —
  saat dikirim, otomatis membuka aplikasi email pengunjung dengan data
  sudah terisi, ditujukan ke email di `emailTujuan` pada `config.js`.
  Tidak perlu server/backend.
- **Musik latar** — tombol nada ♪ di pojok kanan atas untuk memutar/
  menghentikan. Karena browser modern memblokir autoplay bersuara, musik
  baru mulai otomatis saat pengunjung menekan tombol "Open Invitation"
  (dihitung sebagai interaksi pengguna), atau bisa ditekan manual kapan saja.

## Tentang musik latar

File musiknya ada di `audio/background-music.mp3`. Untuk mengganti:
1. Ganti file di folder `audio/` dengan file barumu (nama bebas)
2. Update `musikSrc` di `config.js` supaya menunjuk ke file itu
3. Set `musikAktif: false` di `config.js` kalau mau menonaktifkan musik sama sekali

**Catatan penting:** lagu yang dipakai sekarang ("Here, There and
Everywhere" — The Beatles) adalah lagu berhak cipta komersial. Aman untuk
dipakai secara pribadi/personal, tapi kalau situs ini di-hosting publik di
GitHub Pages dan dibagikan luas, ini berpotensi masalah hak cipta.
Alternatif paling aman: pakai lagu bebas royalti (misalnya dari
YouTube Audio Library atau Pixabay Music), atau cover/rekaman sendiri.

## Tentang bagian Wishes

Karena situs ini statis (tanpa server/database), angka **Hadir / Tidak
Hadir / Masih Ragu** dan daftar ucapan di bagian Wishes **tidak otomatis
bertambah** saat pengunjung mengirim form — form itu hanya membuka email.
Untuk menambah ucapan ke daftar yang tampil di situs, edit `wishesDaftar`
di `config.js` secara manual. Angka konfirmasi kehadiran diatur lewat
`wishesCounts`.

Kalau nanti mau ini otomatis (form pengunjung langsung menambah ke daftar
& angka), form-nya bisa disambungkan ke layanan gratis seperti Google
Forms + Google Sheets, atau Formspree.

## Catatan

File `preview.html` (kalau ada) hanya untuk pratinjau cepat — sudah berisi
semua foto di dalam satu file. Untuk upload ke GitHub, **pakai isi folder
ini** (`index.html`, `style.css`, `script.js`, `config.js`, `images/`),
bukan `preview.html`.
