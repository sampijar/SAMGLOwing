/* ============================================================
   EDIT DI SINI SAJA — semua teks & foto diatur dari file ini.
   Tidak perlu sentuh file HTML/CSS/JS lainnya.
   ============================================================ */

const SAVE_THE_DATE = {
  // Nama pasangan
  namaSatu: "Sam",
  namaDua: "Glori",

  // Tanggal acara — dipakai untuk hitung mundur otomatis
  tanggalAcara: {
    tahun: 2029,
    bulan: 7,
    tanggal: 29,
    jam: 10,
    menit: 0,
  },

  // Teks tanggal yang tampil di layar
  hariTeks: "Minggu",
  tanggalTeks: "29 Juli 2029",

  // ---------- Kisah Kita (perjalanan cerita) ----------
  kisahJudul: "Kisah Kita",
  kisahSub: "Sebuah perjalanan dari kampus IPB hingga selamanya",
  kisahList: [
    {
      tanggal: "Awal Mula",
      judul: "Awal Mula di Kampus IPB",
      teks: "Pertemuan kita dimulai di ruang kelas S2 IPB University. Ada harapan kecil saat itu: semoga menemukan teman seiman di kampus ini. Tak kusangka, hasilnya jauh lebih indah dari sekadar teman belajar.",
      foto: "images/story/story-01.jpg",
    },
    {
      tanggal: "2025",
      judul: "Dari LinkedIn ke Instagram",
      teks: "Mencoba kenalan lewat LinkedIn dulu karena takut dianggap terlalu agresif kalau langsung ke Instagram. Ucapan tahun baru 2025 jadi awal obrolan kita — sampai bertukar cerita soal tugas kuliah dan foto makan pakai dua sendok yang bikin penasaran.",
      foto: "images/story/story-02.jpg",
    },
    {
      tanggal: "Okt 2025 – Jan 2026",
      judul: "Popolo & Rumah Nini",
      teks: "20 Okt 2025, pertemuan pertama di Popolo walau sedang flu berat. 23 Jan 2026 di Rumah Nini, dengan sisa nyali yang ada: \"Glo, what do you think kalo kita pacaran?\"",
      foto: "images/story/story-03.jpg",
    },
    {
      tanggal: "Menyatukan Dua Dunia",
      judul: "Menyatukan Dua Dunia",
      teks: "Pengalaman pertama ke gerejanya, GKMI Bogor, terasa asing tapi menenangkan. Makan siang bersama sang ayah yang \"sangar\" membuat grogi bukan kepalang — sampai mendoakan semuanya hingga kehidupan berikutnya.",
      foto: "images/story/story-04.jpg",
    },
  ],

  // ---------- Musik latar ----------
  musikAktif: true,
  musikSrc: "audio/background-music.mp3",
  musikJudul: "Here, There and Everywhere — The Beatles",

  // Lokasi acara (kosongkan "" kalau belum ada)
  lokasi: "Bogor, Indonesia",

  // Baris kecil di paling atas
  eyebrow: "Kami Akan Menikah",

  // Pesan di kartu detail (bagian tengah)
  pesanDetail:
    "Dengan penuh sukacita, kami mengundang Anda untuk hadir dan menjadi bagian dari hari bahagia kami.",
  tandaTangan: "Sam & Glori",

  // ---------- Kartu Lokasi ----------
  lokasiJudul: "Lokasi Acara",
  lokasiNama: "Balaikota Kota Bogor",
  lokasiAlamat: "Jl. Ir. H. Juanda No. 10, Paledang, Bogor Tengah, Kota Bogor",
  lokasiCatatan: "(lokasi sementara — bisa diganti kapan saja lewat config.js)",
  lokasiMapsUrl: "https://www.google.com/maps/search/?api=1&query=Balaikota+Kota+Bogor",
  lokasiTombol: "Buka Google Maps",

  // Bagian countdown
  countdownJudul: "Kami harap Anda bisa hadir dalam...",
  countdownCatatan:
    "Undangan resmi akan menyusul. Klik tombol di bawah untuk mengirimkan alamat Anda.",
  tombolAlamat: "Kirim Alamat Anda",

  // Bagian foto penutup (full photo + nama besar)
  fotoPenutup: "images/booth-04.jpg",
  pertanyaanJudul: "Ada Pertanyaan?",
  pertanyaanTeks: "Untuk pertanyaan apa pun, silakan hubungi kami di:",
  kontakEmail: "samdanglori@email.com",

  // ---------- Wishes (ucapan & konfirmasi kehadiran) ----------
  // Catatan: situs ini statis (tanpa server), jadi angka & daftar ucapan di
  // bawah diisi/diedit manual di sini. Form pengunjung akan mengirim lewat
  // email (mailto), belum otomatis menambah ke daftar/angka ini.
  wishesJudul: "Wishes",
  wishesSub: "Ucapan & Do'a",
  wishesCounts: {
    hadir: 0,
    tidakHadir: 0,
    raguRagu: 0,
  },
  wishesDaftar: [
    {
      nama: "Nama Tamu",
      ucapan: "Contoh ucapan — ganti/tambahkan lewat config.js (wishesDaftar).",
    },
  ],

  // Form kirim alamat (dibuka lewat email saat submit — tanpa server)
  formJudul: "Undangan resmi beserta detail lengkap akan kami kirimkan.",
  formBatasWaktu: "Mohon konfirmasi sebelum 29 Mei 2029",
  emailTujuan: "samdanglori@email.com",

  // Strip foto kecil (accent) — dipakai di kartu utama & kartu detail
  fotoStrip: [
    "images/booth-02.jpg",
    "images/booth-03.jpg",
    "images/booth-01.jpg",
    "images/booth-06.jpg",
  ],
};

