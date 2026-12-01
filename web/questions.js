// Data soal TIU CPNS 2026 — 450 soal (300 level + 150 soal bos B1-B5).
// 51 soal dari 6 subtype di luar kisi-kisi KepmenPANRB 674/2026 dihapus
// 2026-11-30 — daftar keenam subtype ada di REMOVAL-6-TIPE-DI-LUAR-KISI.md.
// 2026-11-30: 51 soal baru (id 451–501) ditambahkan sebagai pengganti —
// lihat BACKFILL-51-SOAL-BARU.md. TIU kembali 450 soal (300 level + 150 bos).
// Soal figural kini 125 (sempat 120 setelah penghapusan 2026-11-30).
// Soal figural (125) memakai stem singkat dari JSON yang merujuk ke gambar SVG di
// figural-images/. 25 soal lama tersisa (LAMA-04..27, LAMA-30) cocok dengan v1
// berdasarkan code/orig_no (opsi/kunci/cat sama seperti v1).
// Setiap sub-materi tepat 30 soal (kembali setelah backfill 2026-11-30).
// Skor maks level = 150.
// Tiap bos = 30 soal BARU (field boss = 1..5); 7 figural bergambar per bos.
// CATATAN: kunci jawaban ("k") tersimpan di data ini supaya penilaian bisa jalan
// sepenuhnya offline, tetapi TIDAK PERNAH ditampilkan di UI mana pun.
(function (root, factory) {
  var data = factory();
  if (typeof module !== 'undefined' && module.exports) { module.exports = data; }
  else { root.TIU_QUESTIONS = data; }
})(typeof self !== 'undefined' ? self : this, function () {
  return [
  {
    id: 1,
    code: "LAMA-04",
    cat: "Verbal",
    type: "Silogisme: Semua + Sebagian",
    q: "Premis 1: Semua dokter adalah tenaga kesehatan. Premis 2: Sebagian tenaga kesehatan bekerja di puskesmas. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua dokter bekerja di puskesmas",
      "Sebagian dokter bekerja di puskesmas",
      "Tidak ada dokter yang bekerja di puskesmas",
      "Tidak dapat disimpulkan apakah ada dokter yang bekerja di puskesmas",
      "Semua tenaga kesehatan adalah dokter"
    ],
    k: "D",
    expOpts: {
      A: "Terlalu kuat: premis tidak menjamin kesimpulan \"semua\" ini, karena bagian yang dibicarakan premis tidak tentu mencakup kelompok yang dimaksud.",
      B: "Tidak dapat dipastikan: premis tidak menjamin adanya irisan seperti yang dinyatakan opsi ini.",
      C: "Premis tidak menyatakan peniadaan ini, dan tidak ada informasi yang membenarkan kesimpulan \"tidak ada\" tersebut.",
      D: "Tidak ada kesimpulan pasti yang dapat ditarik karena premis kedua hanya berlaku untuk sebagian kelompok kedua, dan tidak diketahui apakah bagian itu mencakup kelompok pertama.",
      E: "Opsi ini membalik premis: premis menyatakan semua dokter adalah tenaga kesehatan, bukan sebaliknya."
    },
    image: null,
    boss: null
  },
  {
    id: 2,
    code: "LAMA-05",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Modus Tollens",
    q: "Jika seorang pegawai disiplin, maka ia mendapat tunjangan penuh. Budi tidak mendapat tunjangan penuh. Kesimpulan yang paling tepat adalah…",
    options: [
      "Budi disiplin",
      "Budi tidak disiplin",
      "Semua pegawai disiplin mendapat tunjangan",
      "Budi mendapat tunjangan penuh",
      "Tidak dapat disimpulkan apa-apa tentang Budi"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “Budi disiplin” tidak mengikuti premis: premis tidak menyatakan budi disiplin; kesimpulan yang mengikuti premis adalah “Budi tidak disiplin”.",
      B: "Premisnya \"jika seorang pegawai disiplin, maka ia mendapat tunjangan penuh\", tetapi akibatnya (\"ia mendapat tunjangan penuh\") tidak terjadi, sehingga syaratnya (\"seorang pegawai disiplin\") pasti tidak terpenuhi (modus tollens).",
      C: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Budi tidak disiplin\".",
      D: "Opsi “Budi mendapat tunjangan penuh” bertentangan dengan premis: premis menyatakan “Budi tidak mendapat tunjangan penuh”; kesimpulan yang mengikuti premis adalah “Budi tidak disiplin”.",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Budi tidak disiplin\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: null
  },
  {
    id: 3,
    code: "LAMA-06",
    cat: "Verbal",
    type: "Silogisme: Semua + Sebagian",
    q: "Premis 1: Semua guru adalah pendidik. Premis 2: Sebagian pendidik bekerja di sekolah negeri. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua guru bekerja di sekolah negeri",
      "Sebagian guru bekerja di sekolah negeri",
      "Tidak ada guru yang bekerja di sekolah negeri",
      "Tidak dapat disimpulkan apakah ada guru yang bekerja di sekolah negeri",
      "Semua pendidik adalah guru"
    ],
    k: "D",
    expOpts: {
      A: "Terlalu kuat: premis tidak menjamin kesimpulan \"semua\" ini, karena bagian yang dibicarakan premis tidak tentu mencakup kelompok yang dimaksud.",
      B: "Tidak dapat dipastikan: premis tidak menjamin adanya irisan seperti yang dinyatakan opsi ini.",
      C: "Premis tidak menyatakan peniadaan ini, dan tidak ada informasi yang membenarkan kesimpulan \"tidak ada\" tersebut.",
      D: "Tidak ada kesimpulan pasti yang dapat ditarik karena premis kedua hanya berlaku untuk sebagian kelompok kedua, dan tidak diketahui apakah bagian itu mencakup kelompok pertama.",
      E: "Opsi ini membalik premis: premis menyatakan semua guru adalah pendidik, bukan sebaliknya."
    },
    image: null,
    boss: null
  },
  {
    id: 4,
    code: "LAMA-07",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Perhatikan fakta berikut: (1) Setiap tanaman yang disiram setiap hari tumbuh subur. (2) Tanaman di kebun A disiram setiap hari dan tumbuh subur. (3) Tanaman di kebun B disiram setiap hari dan tumbuh subur. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Semua tanaman pasti tumbuh subur",
      "Menyiram tanaman setiap hari membuat tanaman tumbuh subur",
      "Tanaman yang tidak disiram pasti mati",
      "Kebun A lebih baik daripada kebun B",
      "Tanaman hanya bisa tumbuh di kebun"
    ],
    k: "B",
    expOpts: {
      A: "Kata “semua” pada opsi “Semua tanaman pasti tumbuh subur” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Menyiram tanaman setiap hari membuat tanaman tumbuh subur”.",
      B: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      C: "Kata “pasti” pada opsi “Tanaman yang tidak disiram pasti mati” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Menyiram tanaman setiap hari membuat tanaman tumbuh subur”.",
      D: "Opsi ini hanya mengulang sebagian fakta atau membahas hal di luar pola umum yang ditunjukkan seluruh fakta pada soal, bukan generalisasi yang tepat.",
      E: "Kata “hanya” pada opsi “Tanaman hanya bisa tumbuh di kebun” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Menyiram tanaman setiap hari membuat tanaman tumbuh subur”."
    },
    image: null,
    boss: null
  },
  {
    id: 5,
    code: "LAMA-08",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Setiap kali harga BBM naik, harga bahan pokok ikut naik. Tahun ini harga BBM naik dua kali, dan harga bahan pokok naik dua kali. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Kenaikan harga BBM cenderung diikuti kenaikan harga bahan pokok",
      "Semua kenaikan harga bahan pokok disebabkan oleh BBM",
      "Harga bahan pokok tidak pernah turun",
      "Harga BBM adalah satu-satunya penyebab inflasi",
      "Tahun depan harga bahan pokok pasti naik"
    ],
    k: "A",
    expOpts: {
      A: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Kenaikan harga BBM cenderung diikuti kenaikan harga bahan pokok\" — adalah kesimpulan yang paling mungkin benar.",
      B: "Kata “semua” pada opsi “Semua kenaikan harga bahan pokok disebabkan oleh BBM” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kenaikan harga BBM cenderung diikuti kenaikan harga bahan pokok”.",
      C: "Kata “tidak pernah” pada opsi “Harga bahan pokok tidak pernah turun” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kenaikan harga BBM cenderung diikuti kenaikan harga bahan pokok”.",
      D: "Kata “satu-satunya” pada opsi “Harga BBM adalah satu-satunya penyebab inflasi” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kenaikan harga BBM cenderung diikuti kenaikan harga bahan pokok”.",
      E: "Kata “pasti” pada opsi “Tahun depan harga bahan pokok pasti naik” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kenaikan harga BBM cenderung diikuti kenaikan harga bahan pokok”."
    },
    image: null,
    boss: null
  },
  {
    id: 6,
    code: "LAMA-09",
    cat: "Verbal",
    type: "Analitis",
    q: "Dalam sebuah rapat, lima orang duduk berurutan: Andi, Budi, Cici, Dedi, dan Eni. Syaratnya: (1) Andi duduk di sebelah Budi. (2) Cici tidak duduk di ujung. (3) Dedi duduk di antara Budi dan Eni. Urutan duduk yang memenuhi semua syarat adalah…",
    options: [
      "Andi – Budi – Dedi – Eni – Cici",
      "Cici – Andi – Budi – Dedi – Eni",
      "Eni – Dedi – Budi – Andi – Cici",
      "Budi – Andi – Cici – Dedi – Eni",
      "Dedi – Eni – Cici – Budi – Andi"
    ],
    k: "D",
    expOpts: {
      A: "Pada urutan “Andi – Budi – Dedi – Eni – Cici”, Cici berada di ujung (posisi 5 dari 5), sehingga melanggar syarat “Cici tidak duduk di ujung”. Urutan yang memenuhi semua syarat adalah “Budi – Andi – Cici – Dedi – Eni”.",
      B: "Pada urutan “Cici – Andi – Budi – Dedi – Eni”, Cici berada di ujung (posisi 1 dari 5), sehingga melanggar syarat “Cici tidak duduk di ujung”. Urutan yang memenuhi semua syarat adalah “Budi – Andi – Cici – Dedi – Eni”.",
      C: "Pada urutan “Eni – Dedi – Budi – Andi – Cici”, Cici berada di ujung (posisi 5 dari 5), sehingga melanggar syarat “Cici tidak duduk di ujung”. Urutan yang memenuhi semua syarat adalah “Budi – Andi – Cici – Dedi – Eni”.",
      D: "Urutan ini memenuhi semua syarat pada soal: Andi duduk di sebelah Budi; Cici tidak duduk di ujung; Dedi duduk di antara Budi dan Eni.",
      E: "Melanggar syarat \"Dedi duduk di antara Budi dan Eni\" — urutan ini tidak memenuhi syarat tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 7,
    code: "LAMA-10",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima karyawan piket Senin sampai Jumat: Rina, Sinta, Tono, Udin, dan Wati. Syaratnya: (1) Rina piket sebelum Sinta. (2) Tono piket tepat setelah Udin. (3) Wati piket hari Jumat. (4) Sinta tidak piket hari Selasa. Urutan piket yang memenuhi semua syarat adalah…",
    options: [
      "Udin – Tono – Rina – Sinta – Wati",
      "Rina – Sinta – Udin – Tono – Wati",
      "Tono – Udin – Rina – Sinta – Wati",
      "Udin – Rina – Tono – Sinta – Wati",
      "Rina – Udin – Tono – Wati – Sinta"
    ],
    k: "A",
    expOpts: {
      A: "Berdasarkan syarat-syarat pada soal, Udin – Tono – Rina – Sinta – Wati adalah jawaban yang memenuhi seluruh ketentuan.",
      B: "\"Rina – Sinta – Udin – Tono – Wati\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Udin – Tono – Rina – Sinta – Wati.",
      C: "Pada urutan “Tono – Udin – Rina – Sinta – Wati”, Tono tidak piket tepat setelah Udin (posisinya 1, sedangkan Udin di posisi 2), sehingga melanggar syarat “Tono piket tepat setelah Udin”. Urutan yang memenuhi semua syarat adalah “Udin – Tono – Rina – Sinta – Wati”.",
      D: "Pada urutan “Udin – Rina – Tono – Sinta – Wati”, Tono tidak piket tepat setelah Udin (posisinya 3, sedangkan Udin di posisi 1), sehingga melanggar syarat “Tono piket tepat setelah Udin”. Urutan yang memenuhi semua syarat adalah “Udin – Tono – Rina – Sinta – Wati”.",
      E: "\"Rina – Udin – Tono – Wati – Sinta\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Udin – Tono – Rina – Sinta – Wati."
    },
    image: null,
    boss: null
  },
  {
    id: 8,
    code: "LAMA-11",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 2027² − 2026² adalah…",
    options: [
      "1",
      "2026",
      "2027",
      "4053",
      "8106"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 4053; 1 lebih kecil 4052 dari hasil yang benar.",
      B: "Hasil yang benar adalah 4053; 2026 lebih kecil 2027 dari hasil yang benar.",
      C: "Hasil yang benar adalah 4053; 2027 lebih kecil 2026 dari hasil yang benar.",
      D: "Dihitung dari soal, hasilnya adalah 4053.",
      E: "Hasil yang benar adalah 4053; 8106 lebih besar 4053 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 9,
    code: "LAMA-12",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 0,25 × 48 + ⅓ × 27 adalah…",
    options: [
      "18",
      "19",
      "20",
      "21",
      "24"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 21; 18 lebih kecil 3 dari hasil yang benar.",
      B: "Hasil yang benar adalah 21; 19 lebih kecil 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 21; 20 lebih kecil 1 dari hasil yang benar.",
      D: "Dihitung dari soal, hasilnya adalah 21.",
      E: "Hasil yang benar adalah 21; 24 lebih besar 3 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 10,
    code: "LAMA-13",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Sebuah toko memberi diskon 20% untuk barang seharga Rp250.000. Berapa harga barang setelah diskon?",
    options: [
      "Rp180.000",
      "Rp190.000",
      "Rp200.000",
      "Rp210.000",
      "Rp220.000"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 200000; 180000 lebih kecil 20000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 200000; 190000 lebih kecil 10000 dari hasil yang benar.",
      C: "Harga setelah diskon 20% adalah Rp250.000 − Rp50.000 = Rp200.000.",
      D: "Hasil yang benar adalah 200000; 210000 lebih besar 10000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 200000; 220000 lebih besar 20000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 11,
    code: "LAMA-14",
    cat: "Numerik",
    type: "Deret angka selang-seling/lompat pola",
    q: "Perhatikan deret: 2, 5, 4, 6, 6, 7, 8, 8, … Angka berikutnya adalah…",
    options: [
      "7",
      "8",
      "9",
      "10",
      "12"
    ],
    k: "D",
    expOpts: {
      A: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 10, bukan 7 — nilai 7 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 10, bukan 8 — nilai 8 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 10, bukan 9 — nilai 9 pada posisi ke-1 tidak mengikuti pola.",
      D: "Polanya dua larik selang-seling: suku ganjil bertambah 2 (2, 4, 6, 8), suku genap bertambah 1 (5, 6, 7, 8), sehingga lanjutan deretnya adalah 10.",
      E: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 10, bukan 12 — nilai 12 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 12,
    code: "LAMA-15",
    cat: "Numerik",
    type: "Deret angka bertingkat",
    q: "Perhatikan deret: 3, 4, 6, 9, 13, 18, … Angka berikutnya adalah…",
    options: [
      "22",
      "23",
      "24",
      "25",
      "26"
    ],
    k: "C",
    expOpts: {
      A: "Pola selisihnya bertambah 1 setiap langkah memberi 24, bukan 22 — nilai 22 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisihnya bertambah 1 setiap langkah memberi 24, bukan 23 — nilai 23 pada posisi ke-1 tidak mengikuti pola.",
      C: "Polanya selisihnya bertambah 1 setiap langkah (selisih: 1, 2, 3, 4, 5), sehingga lanjutan deretnya adalah 24.",
      D: "Pola selisihnya bertambah 1 setiap langkah memberi 24, bukan 25 — nilai 25 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola selisihnya bertambah 1 setiap langkah memberi 24, bukan 26 — nilai 26 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 13,
    code: "LAMA-16",
    cat: "Numerik",
    type: "Deret angka kali/bagi",
    q: "Perhatikan deret: 3, 7, 15, 31, 63, … Angka berikutnya adalah…",
    options: [
      "125",
      "126",
      "127",
      "129",
      "131"
    ],
    k: "C",
    expOpts: {
      A: "Pola tiap suku dikali 2 lalu ditambah 1 memberi 127, bukan 125 — nilai 125 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola tiap suku dikali 2 lalu ditambah 1 memberi 127, bukan 126 — nilai 126 pada posisi ke-1 tidak mengikuti pola.",
      C: "Polanya tiap suku dikali 2 lalu ditambah 1, sehingga lanjutan deretnya adalah 127.",
      D: "Pola tiap suku dikali 2 lalu ditambah 1 memberi 127, bukan 129 — nilai 129 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola tiap suku dikali 2 lalu ditambah 1 memberi 127, bukan 131 — nilai 131 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 14,
    code: "LAMA-17",
    cat: "Numerik",
    type: "Deret angka bertingkat",
    q: "Perhatikan deret: 2, 6, 12, 20, 30, … Angka berikutnya adalah…",
    options: [
      "36",
      "40",
      "42",
      "44",
      "48"
    ],
    k: "C",
    expOpts: {
      A: "Pola selisihnya bertambah 2 setiap langkah memberi 42, bukan 36 — nilai 36 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisihnya bertambah 2 setiap langkah memberi 42, bukan 40 — nilai 40 pada posisi ke-1 tidak mengikuti pola.",
      C: "Polanya selisihnya bertambah 2 setiap langkah (selisih: 4, 6, 8, 10), sehingga lanjutan deretnya adalah 42.",
      D: "Pola selisihnya bertambah 2 setiap langkah memberi 42, bukan 44 — nilai 44 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola selisihnya bertambah 2 setiap langkah memberi 42, bukan 48 — nilai 48 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 15,
    code: "LAMA-18",
    cat: "Numerik",
    type: "Deret angka bertingkat",
    q: "Perhatikan deret: 135, 139, 145, 155, 173, 207, … Angka berikutnya adalah…",
    options: [
      "243",
      "261",
      "273",
      "285",
      "303"
    ],
    k: "C",
    expOpts: {
      A: "Pola selisih tingkat keduanya berlipat 2 setiap langkah memberi 273, bukan 243 — nilai 243 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisih tingkat keduanya berlipat 2 setiap langkah memberi 273, bukan 261 — nilai 261 pada posisi ke-1 tidak mengikuti pola.",
      C: "Polanya selisih tingkat keduanya berlipat 2 setiap langkah (selisih: 4, 6, 10, 18, 34), sehingga lanjutan deretnya adalah 273.",
      D: "Pola selisih tingkat keduanya berlipat 2 setiap langkah memberi 273, bukan 285 — nilai 285 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola selisih tingkat keduanya berlipat 2 setiap langkah memberi 273, bukan 303 — nilai 303 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 16,
    code: "LAMA-19",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Manakah yang lebih besar?",
    options: [
      "3/5 dari 100",
      "2/3 dari 90",
      "5/8 dari 96",
      "4/7 dari 105",
      "Semuanya sama besar"
    ],
    k: "E",
    expOpts: {
      A: "“3/5 dari 100” bernilai 60 — sama besar dengan semua opsi lainnya, jadi tidak ada yang lebih besar; yang benar adalah “Semuanya sama besar”.",
      B: "“2/3 dari 90” bernilai 60 — sama besar dengan semua opsi lainnya, jadi tidak ada yang lebih besar; yang benar adalah “Semuanya sama besar”.",
      C: "“5/8 dari 96” bernilai 60 — sama besar dengan semua opsi lainnya, jadi tidak ada yang lebih besar; yang benar adalah “Semuanya sama besar”.",
      D: "“4/7 dari 105” bernilai 60 — sama besar dengan semua opsi lainnya, jadi tidak ada yang lebih besar; yang benar adalah “Semuanya sama besar”.",
      E: "Semua nilai sama besar (60): 3/5 dari 100 = 60; 2/3 dari 90 = 60; 5/8 dari 96 = 60; 4/7 dari 105 = 60."
    },
    image: null,
    boss: null
  },
  {
    id: 17,
    code: "LAMA-20",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Sebuah pekerjaan selesai dalam 12 hari oleh 6 pekerja. Jika dikerjakan 9 pekerja dengan kemampuan sama, pekerjaan selesai dalam … hari.",
    options: [
      "6",
      "7",
      "8",
      "9",
      "10"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 8; 6 lebih kecil 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 8; 7 lebih kecil 1 dari hasil yang benar.",
      C: "Dihitung dari soal, hasil yang benar adalah 8.",
      D: "Hasil yang benar adalah 8; 9 lebih besar 1 dari hasil yang benar.",
      E: "Hasil yang benar adalah 8; 10 lebih besar 2 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 18,
    code: "LAMA-21",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah toko menjual 120 baju dalam seminggu. Sebanyak 3/5 dari baju tersebut adalah baju anak-anak. Berapa banyak baju dewasa yang terjual?",
    options: [
      "36",
      "48",
      "60",
      "72",
      "84"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 48; 36 lebih kecil 12 dari hasil yang benar.",
      B: "Baju anak-anak = 3/5 × 120 = 72; baju dewasa = 120 − 72 = 48.",
      C: "Hasil yang benar adalah 48; 60 lebih besar 12 dari hasil yang benar.",
      D: "72 — ini jumlah baju anak-anak, bukan baju dewasa.",
      E: "Hasil yang benar adalah 48; 84 lebih besar 36 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 19,
    code: "LAMA-22",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Andi menabung Rp50.000 per minggu. Setelah 8 minggu, ia memakai 2/5 tabungannya untuk membeli buku. Berapa sisa tabungan Andi?",
    options: [
      "Rp160.000",
      "Rp200.000",
      "Rp240.000",
      "Rp280.000",
      "Rp320.000"
    ],
    k: "C",
    expOpts: {
      A: "160000 — ini jumlah tabungan yang dipakai, bukan sisanya.",
      B: "Hasil yang benar adalah 240000; 200000 lebih kecil 40000 dari hasil yang benar.",
      C: "Total tabungan = Rp50.000 × 8 = Rp400.000; dipakai 2/5 × Rp400.000 = Rp160.000; sisa = Rp400.000 − Rp160.000 = Rp240.000.",
      D: "Hasil yang benar adalah 240000; 280000 lebih besar 40000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 240000; 320000 lebih besar 80000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 20,
    code: "LAMA-23",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah mobil menempuh jarak 240 km dalam 3 jam. Berapa jarak yang ditempuh mobil itu dalam 5 jam dengan kecepatan yang sama?",
    options: [
      "320 km",
      "360 km",
      "380 km",
      "400 km",
      "420 km"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 400; 320 lebih kecil 80 dari hasil yang benar.",
      B: "Hasil yang benar adalah 400; 360 lebih kecil 40 dari hasil yang benar.",
      C: "Hasil yang benar adalah 400; 380 lebih kecil 20 dari hasil yang benar.",
      D: "Kecepatan = 240 km : 3 jam = 80 km/jam; jarak dalam 5 jam = 80 × 5 = 400 km.",
      E: "Hasil yang benar adalah 400; 420 lebih besar 20 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 21,
    code: "LAMA-24",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan deret bangun pada gambar berikut. Bangun manakah yang melanjutkan deret ini?",
    options: [
      "Segitiga dengan 4 titik di dalamnya",
      "Segi empat dengan 4 titik di dalamnya",
      "Segitiga dengan 5 titik di dalamnya",
      "Lingkaran dengan 4 titik di dalamnya",
      "Segitiga tanpa titik di dalamnya"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: jumlah titik bertambah 1 setiap gambar (1, 2, 3), maka gambar berikutnya berisi 4 titik — yaitu Segitiga dengan 4 titik di dalamnya.",
      B: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Segi empat.",
      C: "Salah pada jumlah titiknya: pola gambar memberi 4, bukan 5.",
      D: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Lingkaran.",
      E: "Salah pada jumlah titiknya: pola gambar memberi 4; opsi \"Segitiga tanpa titik di dalamnya\" tidak memiliki titik yang sesuai."
    },
    image: "figural-images/LAMA-24.svg",
    boss: null
  },
  {
    id: 22,
    code: "LAMA-25",
    cat: "Figural",
    type: "Serial",
    q: "Amati arah panah pada gambar. Ke arah mana panah berikutnya menghadap?",
    options: [
      "Panah menghadap ke atas",
      "Panah menghadap ke kanan",
      "Panah menghadap ke bawah",
      "Panah menghadap ke kiri",
      "Panah menghadap diagonal"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi kiri, bukan atas.",
      B: "Salah pada arahnya: pola gambar memberi kiri, bukan kanan.",
      C: "Salah pada arahnya: pola gambar memberi kiri, bukan bawah.",
      D: "Pola gambarnya: panah berputar 90 derajat searah jarum jam setiap langkah (0°, 90°, 180°), maka gambar berikutnya: panah menunjuk ke kiri — yaitu Panah menghadap ke kiri.",
      E: "Salah pada arahnya: pola gambar memberi kiri, bukan diagonal."
    },
    image: "figural-images/LAMA-25.svg",
    boss: null
  },
  {
    id: 23,
    code: "LAMA-26",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan pasangan bangun dan jumlah sisinya berikut. Bangun manakah yang melengkapi pasangan kedua?",
    options: [
      "4 sisi",
      "5 sisi",
      "6 sisi",
      "3 sisi",
      "8 sisi"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah sisinya: pola gambar memberi 5, bukan 4.",
      B: "Hubungan pada gambar: pasangan pertama: bangun 3 sisi berpasangan dengan angka 3, jadi pasangan kedua: bangun 5 sisi berpasangan dengan angka 5.",
      C: "Salah pada jumlah sisinya: pola gambar memberi 5, bukan 6.",
      D: "Salah pada jumlah sisinya: pola gambar memberi 5, bukan 3.",
      E: "Salah pada jumlah sisinya: pola gambar memberi 5, bukan 8."
    },
    image: "figural-images/LAMA-26.svg",
    boss: null
  },
  {
    id: 24,
    code: "LAMA-27",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Gambar pertama berubah menjadi gambar kedua dengan menambah satu sisi. Gambar manakah yang melengkapi pasangan kedua?",
    options: [
      "Segitiga",
      "Segi lima",
      "Segi enam",
      "Lingkaran",
      "Tetap segi empat"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Segitiga.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: Segi lima.",
      C: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Segi enam.",
      D: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Lingkaran.",
      E: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan segi empat."
    },
    image: "figural-images/LAMA-27.svg",
    boss: null
  },
  {
    id: 25,
    code: "LAMA-30",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan matriks gambar berikut. Gambar manakah yang tepat untuk mengisi kotak bertanda tanya?",
    options: [
      "1 lingkaran",
      "3 lingkaran",
      "4 lingkaran",
      "5 lingkaran",
      "6 lingkaran"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada jumlah lingkarannya: pola gambar memberi 5, bukan 1.",
      B: "Salah pada jumlah lingkarannya: pola gambar memberi 5, bukan 3.",
      C: "Salah pada jumlah lingkarannya: pola gambar memberi 5, bukan 4.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: 5 lingkaran.",
      E: "Salah pada jumlah lingkarannya: pola gambar memberi 5, bukan 6."
    },
    image: "figural-images/LAMA-30.svg",
    boss: null
  },
  {
    id: 26,
    code: "S1-01",
    cat: "Verbal",
    type: "Silogisme: Semua + Semua",
    q: "Premis 1: Semua apel adalah buah. Premis 2: Semua buah mengandung vitamin. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua apel mengandung vitamin",
      "Sebagian apel mengandung vitamin",
      "Tidak ada apel yang mengandung vitamin",
      "Semua buah adalah apel",
      "Tidak dapat disimpulkan apakah apel mengandung vitamin"
    ],
    k: "A",
    expOpts: {
      A: "Semua apel adalah buah, dan semua buah juga termasuk kelompok berikutnya dalam premis, sehingga rantai \"semua\" ini berlaku penuh sampai ke kesimpulan.",
      B: "Terlalu lemah: premis sebenarnya menjamin semua, bukan hanya sebagian, sehingga opsi ini bukan kesimpulan yang paling tepat.",
      C: "Premis tidak menyatakan peniadaan seperti ini; justru premis mendukung kesimpulan yang berlawanan arah dengannya.",
      D: "Opsi ini membalik premis: premis menyatakan semua apel adalah buah, bukan sebaliknya.",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Semua apel mengandung vitamin\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: null
  },
  {
    id: 27,
    code: "S1-02",
    cat: "Verbal",
    type: "Silogisme: Semua + Semua",
    q: "Premis 1: Semua mawar adalah bunga. Premis 2: Semua bunga adalah tumbuhan. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua tumbuhan adalah mawar",
      "Sebagian mawar adalah tumbuhan",
      "Semua mawar adalah tumbuhan",
      "Tidak ada mawar yang termasuk tumbuhan",
      "Tidak dapat disimpulkan apakah mawar termasuk tumbuhan"
    ],
    k: "C",
    expOpts: {
      A: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Semua mawar adalah tumbuhan\".",
      B: "Terlalu lemah: premis sebenarnya menjamin semua, bukan hanya sebagian, sehingga opsi ini bukan kesimpulan yang paling tepat.",
      C: "Semua mawar adalah bunga, dan semua bunga juga termasuk kelompok berikutnya dalam premis, sehingga rantai \"semua\" ini berlaku penuh sampai ke kesimpulan.",
      D: "Premis tidak menyatakan peniadaan seperti ini; justru premis mendukung kesimpulan yang berlawanan arah dengannya.",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Semua mawar adalah tumbuhan\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: null
  },
  {
    id: 28,
    code: "S1-03",
    cat: "Verbal",
    type: "Silogisme: Semua + Semua",
    q: "Premis 1: Semua kucing adalah mamalia. Premis 2: Semua mamalia berdarah panas. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua mamalia adalah kucing",
      "Sebagian kucing berdarah panas",
      "Tidak ada kucing yang berdarah panas",
      "Semua kucing berdarah panas",
      "Tidak dapat disimpulkan apakah kucing berdarah panas"
    ],
    k: "D",
    expOpts: {
      A: "Opsi ini membalik premis: premis menyatakan semua kucing adalah mamalia, bukan sebaliknya.",
      B: "Terlalu lemah: premis sebenarnya menjamin semua, bukan hanya sebagian, sehingga opsi ini bukan kesimpulan yang paling tepat.",
      C: "Premis tidak menyatakan peniadaan seperti ini; justru premis mendukung kesimpulan yang berlawanan arah dengannya.",
      D: "Semua kucing adalah mamalia, dan semua mamalia juga termasuk kelompok berikutnya dalam premis, sehingga rantai \"semua\" ini berlaku penuh sampai ke kesimpulan.",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Semua kucing berdarah panas\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: null
  },
  {
    id: 29,
    code: "S2-01",
    cat: "Verbal",
    type: "Silogisme: Semua + Sebagian",
    q: "Premis 1: Semua atlet adalah olahragawan. Premis 2: Sebagian olahragawan berlatih di stadion. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua atlet berlatih di stadion",
      "Tidak dapat disimpulkan apakah ada atlet yang berlatih di stadion",
      "Semua olahragawan adalah atlet",
      "Tidak ada atlet yang berlatih di stadion",
      "Sebagian atlet berlatih di stadion"
    ],
    k: "B",
    expOpts: {
      A: "Terlalu kuat: premis tidak menjamin kesimpulan \"semua\" ini, karena bagian yang dibicarakan premis tidak tentu mencakup kelompok yang dimaksud.",
      B: "Tidak ada kesimpulan pasti yang dapat ditarik karena premis kedua hanya berlaku untuk sebagian kelompok kedua, dan tidak diketahui apakah bagian itu mencakup kelompok pertama.",
      C: "Opsi ini membalik premis: premis menyatakan semua atlet adalah olahragawan, bukan sebaliknya.",
      D: "Premis tidak menyatakan peniadaan ini, dan tidak ada informasi yang membenarkan kesimpulan \"tidak ada\" tersebut.",
      E: "Tidak dapat dipastikan: premis tidak menjamin adanya irisan seperti yang dinyatakan opsi ini."
    },
    image: null,
    boss: null
  },
  {
    id: 30,
    code: "S3-01",
    cat: "Verbal",
    type: "Silogisme: Sebagian + Semua",
    q: "Premis 1: Sebagian siswa adalah anggota OSIS. Premis 2: Semua anggota OSIS mengikuti rapat bulanan. Kesimpulan yang paling tepat adalah…",
    options: [
      "Tidak dapat disimpulkan apakah ada siswa yang mengikuti rapat bulanan",
      "Tidak ada siswa yang mengikuti rapat bulanan",
      "Semua anggota OSIS adalah siswa",
      "Semua siswa mengikuti rapat bulanan",
      "Sebagian siswa mengikuti rapat bulanan"
    ],
    k: "E",
    expOpts: {
      A: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Sebagian siswa mengikuti rapat bulanan\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      B: "Premis tidak menyatakan peniadaan seperti ini; justru premis mendukung kesimpulan yang berlawanan arah dengannya.",
      C: "Opsi “Semua anggota OSIS adalah siswa” tidak mengikuti premis: premis tidak menyatakan anggota OSIS adalah siswa; kesimpulan yang mengikuti premis adalah “Sebagian siswa mengikuti rapat bulanan”.",
      D: "Opsi “Semua siswa mengikuti rapat bulanan” terlalu mutlak: premis hanya menjamin sebagian, bukan semua — kesimpulan “semua” itu tidak dapat dipastikan, sedangkan yang mengikuti premis adalah “Sebagian siswa mengikuti rapat bulanan”.",
      E: "Sebagian kelompok pertama termasuk kelompok kedua, dan semua anggota kelompok kedua memiliki sifat dalam premis, sehingga sebagian kelompok pertama itu pasti memiliki sifat tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 31,
    code: "S3-02",
    cat: "Verbal",
    type: "Silogisme: Sebagian + Semua",
    q: "Premis 1: Sebagian buku di rak itu adalah buku sejarah. Premis 2: Semua buku sejarah membahas masa lalu. Kesimpulan yang paling tepat adalah…",
    options: [
      "Tidak dapat disimpulkan apakah ada buku di rak itu yang membahas masa lalu",
      "Semua buku di rak itu membahas masa lalu",
      "Semua buku sejarah ada di rak itu",
      "Sebagian buku di rak itu membahas masa lalu",
      "Tidak ada buku di rak itu yang membahas masa lalu"
    ],
    k: "D",
    expOpts: {
      A: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Sebagian buku di rak itu membahas masa lalu\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      B: "Opsi “Semua buku di rak itu membahas masa lalu” terlalu mutlak: premis hanya menjamin sebagian, bukan semua — kesimpulan “semua” itu tidak dapat dipastikan, sedangkan yang mengikuti premis adalah “Sebagian buku di rak itu membahas masa lalu”.",
      C: "Opsi “Semua buku sejarah ada di rak itu” tidak mengikuti premis: premis tidak menyatakan buku sejarah ada di rak itu; kesimpulan yang mengikuti premis adalah “Sebagian buku di rak itu membahas masa lalu”.",
      D: "Sebagian kelompok pertama termasuk kelompok kedua, dan semua anggota kelompok kedua memiliki sifat dalam premis, sehingga sebagian kelompok pertama itu pasti memiliki sifat tersebut.",
      E: "Premis tidak menyatakan peniadaan seperti ini; justru premis mendukung kesimpulan yang berlawanan arah dengannya."
    },
    image: null,
    boss: null
  },
  {
    id: 32,
    code: "S3-03",
    cat: "Verbal",
    type: "Silogisme: Sebagian + Semua",
    q: "Ada siswa yang hobi menggambar. Semua siswa yang hobi menggambar mengikuti klub seni. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua siswa mengikuti klub seni",
      "Ada siswa yang mengikuti klub seni",
      "Tidak ada siswa yang mengikuti klub seni",
      "Tidak dapat disimpulkan apakah ada siswa yang mengikuti klub seni",
      "Semua anggota klub seni hobi menggambar"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “Semua siswa mengikuti klub seni” tidak mengikuti premis: premis tidak menyatakan siswa mengikuti klub seni; kesimpulan yang mengikuti premis adalah “Ada siswa yang mengikuti klub seni”.",
      B: "Premis pertama menyatakan ada anggota kelompok pertama dengan sifat itu, dan premis kedua menyatakan semua yang bersifat itu memiliki sifat lanjutannya, sehingga ada anggota yang memiliki sifat lanjutan itu — persis seperti opsi ini.",
      C: "Premis tidak menyatakan peniadaan seperti ini; justru premis mendukung kesimpulan yang berlawanan arah dengannya.",
      D: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Ada siswa yang mengikuti klub seni\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      E: "Opsi “Semua anggota klub seni hobi menggambar” tidak mengikuti premis: premis tidak menyatakan anggota klub seni hobi menggambar; kesimpulan yang mengikuti premis adalah “Ada siswa yang mengikuti klub seni”."
    },
    image: null,
    boss: null
  },
  {
    id: 33,
    code: "S4-01",
    cat: "Verbal",
    type: "Silogisme: Sebagian + Sebagian",
    q: "Premis 1: Sebagian siswa suka matematika. Premis 2: Sebagian siswa suka bahasa Inggris. Kesimpulan yang paling tepat adalah…",
    options: [
      "Sebagian siswa yang suka matematika juga suka bahasa Inggris",
      "Tidak ada siswa yang suka matematika sekaligus bahasa Inggris",
      "Tidak dapat disimpulkan apakah ada siswa yang suka matematika sekaligus bahasa Inggris",
      "Semua siswa yang suka matematika juga suka bahasa Inggris",
      "Semua siswa suka matematika dan bahasa Inggris"
    ],
    k: "C",
    expOpts: {
      A: "Tidak dapat dipastikan: premis tidak menjamin adanya irisan seperti yang dinyatakan opsi ini.",
      B: "Premis tidak menyatakan peniadaan ini, dan tidak ada informasi yang membenarkan kesimpulan \"tidak ada\" tersebut.",
      C: "Tidak ada kesimpulan pasti yang dapat ditarik karena dua premis \"sebagian\" tidak menjamin kedua kelompok itu beririsan.",
      D: "Opsi “Semua siswa yang suka matematika juga suka bahasa Inggris” terlalu jauh: premis tidak menjamin kesimpulan itu, karena hubungan yang dinyatakan tidak dapat dipastikan dari premis; yang tepat adalah “Tidak dapat disimpulkan apakah ada siswa yang suka matematika sekaligus bahasa Inggris”.",
      E: "Opsi “Semua siswa suka matematika dan bahasa Inggris” terlalu jauh: premis tidak menjamin kesimpulan itu, karena hubungan yang dinyatakan tidak dapat dipastikan dari premis; yang tepat adalah “Tidak dapat disimpulkan apakah ada siswa yang suka matematika sekaligus bahasa Inggris”."
    },
    image: null,
    boss: null
  },
  {
    id: 34,
    code: "S4-02",
    cat: "Verbal",
    type: "Silogisme: Sebagian + Sebagian",
    q: "Premis 1: Sebagian pegawai bekerja di bagian keuangan. Premis 2: Sebagian pegawai mendapat tunjangan kinerja. Kesimpulan yang paling tepat adalah…",
    options: [
      "Sebagian pegawai bagian keuangan mendapat tunjangan kinerja",
      "Semua pegawai mendapat tunjangan kinerja",
      "Semua pegawai bagian keuangan mendapat tunjangan kinerja",
      "Tidak dapat disimpulkan apakah ada pegawai bagian keuangan yang mendapat tunjangan kinerja",
      "Tidak ada pegawai bagian keuangan yang mendapat tunjangan kinerja"
    ],
    k: "D",
    expOpts: {
      A: "Tidak dapat dipastikan: premis tidak menjamin adanya irisan seperti yang dinyatakan opsi ini.",
      B: "Opsi “Semua pegawai mendapat tunjangan kinerja” terlalu jauh: premis tidak menjamin kesimpulan itu, karena hubungan yang dinyatakan tidak dapat dipastikan dari premis; yang tepat adalah “Tidak dapat disimpulkan apakah ada pegawai bagian keuangan yang mendapat tunjangan kinerja”.",
      C: "Opsi “Semua pegawai bagian keuangan mendapat tunjangan kinerja” terlalu jauh: premis tidak menjamin kesimpulan itu, karena hubungan yang dinyatakan tidak dapat dipastikan dari premis; yang tepat adalah “Tidak dapat disimpulkan apakah ada pegawai bagian keuangan yang mendapat tunjangan kinerja”.",
      D: "Tidak ada kesimpulan pasti yang dapat ditarik karena dua premis \"sebagian\" tidak menjamin kedua kelompok itu beririsan.",
      E: "Premis tidak menyatakan peniadaan ini, dan tidak ada informasi yang membenarkan kesimpulan \"tidak ada\" tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 35,
    code: "S4-03",
    cat: "Verbal",
    type: "Silogisme: Sebagian + Sebagian",
    q: "Premis 1: Sebagian buku di rak itu tebal. Premis 2: Sebagian buku di rak itu berwarna merah. Kesimpulan yang paling tepat adalah…",
    options: [
      "Sebagian buku tebal di rak itu berwarna merah",
      "Tidak ada buku tebal di rak itu yang berwarna merah",
      "Semua buku di rak itu tebal dan berwarna merah",
      "Semua buku tebal di rak itu berwarna merah",
      "Tidak dapat disimpulkan apakah ada buku tebal di rak itu yang berwarna merah"
    ],
    k: "E",
    expOpts: {
      A: "Tidak dapat dipastikan: premis tidak menjamin adanya irisan seperti yang dinyatakan opsi ini.",
      B: "Premis tidak menyatakan peniadaan ini, dan tidak ada informasi yang membenarkan kesimpulan \"tidak ada\" tersebut.",
      C: "Opsi “Semua buku di rak itu tebal dan berwarna merah” terlalu jauh: premis tidak menjamin kesimpulan itu, karena hubungan yang dinyatakan tidak dapat dipastikan dari premis; yang tepat adalah “Tidak dapat disimpulkan apakah ada buku tebal di rak itu yang berwarna merah”.",
      D: "Opsi “Semua buku tebal di rak itu berwarna merah” terlalu jauh: premis tidak menjamin kesimpulan itu, karena hubungan yang dinyatakan tidak dapat dipastikan dari premis; yang tepat adalah “Tidak dapat disimpulkan apakah ada buku tebal di rak itu yang berwarna merah”.",
      E: "Tidak ada kesimpulan pasti yang dapat ditarik karena dua premis \"sebagian\" tidak menjamin kedua kelompok itu beririsan."
    },
    image: null,
    boss: null
  },
  {
    id: 36,
    code: "S5-01",
    cat: "Verbal",
    type: "Silogisme: Tidak ada + Semua",
    q: "Tidak ada siswa di kelas itu yang membawa payung. Rudi adalah siswa di kelas itu. Kesimpulan yang paling tepat adalah…",
    options: [
      "Tidak dapat disimpulkan apakah Rudi membawa payung",
      "Sebagian siswa membawa payung",
      "Semua siswa membawa payung",
      "Rudi membawa payung",
      "Rudi tidak membawa payung"
    ],
    k: "E",
    expOpts: {
      A: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Rudi tidak membawa payung\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      B: "Opsi “Sebagian siswa membawa payung” tidak mengikuti premis: premis tidak menyatakan siswa membawa payung; kesimpulan yang mengikuti premis adalah “Rudi tidak membawa payung”.",
      C: "Opsi “Semua siswa membawa payung” tidak mengikuti premis: premis tidak menyatakan siswa membawa payung; kesimpulan yang mengikuti premis adalah “Rudi tidak membawa payung”.",
      D: "Opsi “Rudi membawa payung” tidak mengikuti premis: premis tidak menyatakan rudi membawa payung; kesimpulan yang mengikuti premis adalah “Rudi tidak membawa payung”.",
      E: "Premis menyatakan tidak ada anggota kelompok itu yang memiliki sifat tersebut, dan Rudi adalah anggota kelompok itu, sehingga Rudi pasti tidak memilikinya."
    },
    image: null,
    boss: null
  },
  {
    id: 37,
    code: "S5-02",
    cat: "Verbal",
    type: "Silogisme: Tidak ada + Semua",
    q: "Tidak ada tumbuhan yang dapat hidup tanpa air. Kaktus adalah tumbuhan. Kesimpulan yang paling tepat adalah…",
    options: [
      "Tidak dapat disimpulkan apakah kaktus membutuhkan air",
      "Kaktus dapat hidup tanpa air",
      "Tidak ada kaktus yang membutuhkan air",
      "Kaktus membutuhkan air untuk hidup",
      "Semua tumbuhan adalah kaktus"
    ],
    k: "D",
    expOpts: {
      A: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Kaktus membutuhkan air untuk hidup\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      B: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Kaktus membutuhkan air untuk hidup\".",
      C: "Premis tidak menyatakan peniadaan seperti ini; justru premis mendukung kesimpulan yang berlawanan arah dengannya.",
      D: "Premis menyatakan tidak ada anggota kelompok itu yang memiliki sifat tersebut, dan Kaktus adalah anggota kelompok itu, sehingga Kaktus pasti tidak memilikinya.",
      E: "Opsi ini menyimpulkan \"semua\", padahal premis hanya membahas kasus tertentu dalam soal, bukan seluruh kelompok."
    },
    image: null,
    boss: null
  },
  {
    id: 38,
    code: "S5-03",
    cat: "Verbal",
    type: "Silogisme: Tidak ada + Semua",
    q: "Premis 1: Tidak ada tumbuhan yang dapat hidup tanpa cahaya matahari. Premis 2: Semua lumut adalah tumbuhan. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua lumut dapat hidup tanpa cahaya matahari",
      "Sebagian lumut dapat hidup tanpa cahaya matahari",
      "Tidak ada lumut yang dapat hidup tanpa cahaya matahari",
      "Tidak dapat disimpulkan apakah lumut membutuhkan cahaya matahari",
      "Semua tumbuhan adalah lumut"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “Semua lumut dapat hidup tanpa cahaya matahari” tidak mengikuti premis: premis tidak menyatakan lumut dapat hidup tanpa cahaya matahari; kesimpulan yang mengikuti premis adalah “Tidak ada lumut yang dapat hidup tanpa cahaya matahari”.",
      B: "Opsi “Sebagian lumut dapat hidup tanpa cahaya matahari” tidak mengikuti premis: premis tidak menyatakan lumut dapat hidup tanpa cahaya matahari; kesimpulan yang mengikuti premis adalah “Tidak ada lumut yang dapat hidup tanpa cahaya matahari”.",
      C: "Premis \"tidak ada\" berlaku untuk seluruh anggota kelompok itu, sehingga kesimpulan peniadaan ini mengikuti premis secara langsung.",
      D: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Tidak ada lumut yang dapat hidup tanpa cahaya matahari\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      E: "Opsi ini membalik premis: premis menyatakan semua lumut adalah tumbuhan, bukan sebaliknya."
    },
    image: null,
    boss: null
  },
  {
    id: 39,
    code: "S6a-01",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Modus Ponens",
    q: "Jika Sinta belajar dengan giat, maka ia lulus ujian. Sinta belajar dengan giat. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua yang belajar giat pasti lulus",
      "Sinta tidak belajar",
      "Tidak dapat disimpulkan apa-apa tentang Sinta",
      "Sinta tidak lulus ujian",
      "Sinta lulus ujian"
    ],
    k: "E",
    expOpts: {
      A: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Sinta lulus ujian\".",
      B: "Opsi “Sinta tidak belajar” bertentangan dengan premis: premis menyatakan “Sinta belajar dengan giat”; kesimpulan yang mengikuti premis adalah “Sinta lulus ujian”.",
      C: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Sinta lulus ujian\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      D: "Opsi “Sinta tidak lulus ujian” tidak mengikuti premis: premis tidak menyatakan sinta tidak lulus ujian; kesimpulan yang mengikuti premis adalah “Sinta lulus ujian”.",
      E: "Premisnya berbentuk \"jika Sinta belajar dengan giat, maka ia lulus ujian\" dan syarat \"Sinta belajar dengan giat\" terpenuhi, sehingga akibatnya \"ia lulus ujian\" pasti terjadi (modus ponens)."
    },
    image: null,
    boss: null
  },
  {
    id: 40,
    code: "S6a-02",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Modus Ponens",
    q: "Jika mesin dipanaskan terlebih dahulu, maka mobil mudah menyala. Mesin mobil itu dipanaskan terlebih dahulu. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua mobil mudah menyala",
      "Mobil itu sulit menyala",
      "Tidak dapat disimpulkan apa-apa tentang mobil itu",
      "Mobil itu mudah menyala",
      "Mesin mobil itu tidak dipanaskan"
    ],
    k: "D",
    expOpts: {
      A: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Mobil itu mudah menyala\".",
      B: "Premis tidak memberi informasi tentang \"sulit\"; kesimpulan yang pasti dari premis adalah \"Mobil itu mudah menyala\".",
      C: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Mobil itu mudah menyala\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      D: "Premisnya berbentuk \"jika mesin dipanaskan terlebih dahulu, maka mobil mudah menyala\" dan syarat \"mesin dipanaskan terlebih dahulu\" terpenuhi, sehingga akibatnya \"mobil mudah menyala\" pasti terjadi (modus ponens).",
      E: "Bertentangan dengan modus ponens: syarat premis terpenuhi, sehingga akibatnya harus terjadi, bukan sebaliknya."
    },
    image: null,
    boss: null
  },
  {
    id: 41,
    code: "S6a-03",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Modus Ponens",
    q: "Jika Dina membaca peta dengan benar, maka ia tidak tersesat. Dina membaca peta dengan benar. Kesimpulan yang paling tepat adalah…",
    options: [
      "Dina tersesat",
      "Dina tidak tersesat",
      "Dina tidak membaca peta",
      "Semua yang membaca peta pasti tidak tersesat",
      "Tidak dapat disimpulkan apa-apa tentang Dina"
    ],
    k: "B",
    expOpts: {
      A: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Dina tidak tersesat\".",
      B: "Premisnya berbentuk \"jika Dina membaca peta dengan benar, maka ia tidak tersesat\" dan syarat \"Dina membaca peta dengan benar\" terpenuhi, sehingga akibatnya \"ia tidak tersesat\" pasti terjadi (modus ponens).",
      C: "Opsi “Dina tidak membaca peta” bertentangan dengan premis: premis menyatakan “Dina membaca peta dengan benar”; kesimpulan yang mengikuti premis adalah “Dina tidak tersesat”.",
      D: "Opsi “Semua yang membaca peta pasti tidak tersesat” tidak mengikuti premis: premis tidak menyatakan yang membaca peta pasti tidak tersesat; kesimpulan yang mengikuti premis adalah “Dina tidak tersesat”.",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Dina tidak tersesat\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: null
  },
  {
    id: 42,
    code: "S6b-01",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Modus Tollens",
    q: "Jika hujan deras, maka pertandingan sepak bola ditunda. Ternyata pertandingan sepak bola tidak ditunda. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua pertandingan ditunda saat hujan",
      "Hujan deras",
      "Pertandingan tetap ditunda",
      "Tidak dapat disimpulkan apa-apa",
      "Tidak hujan deras"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “Semua pertandingan ditunda saat hujan” tidak mengikuti premis: premis tidak menyatakan pertandingan ditunda saat hujan; kesimpulan yang mengikuti premis adalah “Tidak hujan deras”.",
      B: "Opsi “Hujan deras” bertentangan dengan modus tollens: “Hujan deras” hanya syarat dalam premis (“Jika …, maka …”), sedangkan fakta pada soal menunjukkan akibatnya tidak terjadi — jadi syaratnya justru tidak terpenuhi; yang mengikuti premis adalah “Tidak hujan deras”.",
      C: "Premis tidak memberi informasi tentang \"tetap\"; kesimpulan yang pasti dari premis adalah \"Tidak hujan deras\".",
      D: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Tidak hujan deras\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      E: "Premisnya \"jika hujan deras, maka pertandingan sepak bola ditunda\", tetapi akibatnya (\"pertandingan sepak bola ditunda\") tidak terjadi, sehingga syaratnya (\"hujan deras\") pasti tidak terpenuhi (modus tollens)."
    },
    image: null,
    boss: null
  },
  {
    id: 43,
    code: "S6b-02",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Modus Tollens",
    q: "Jika Ani menabung setiap bulan, maka ia dapat membeli sepeda. Ani tidak dapat membeli sepeda. Kesimpulan yang paling tepat adalah…",
    options: [
      "Ani tidak menabung setiap bulan",
      "Ani dapat membeli sepeda",
      "Ani menabung setiap bulan",
      "Semua yang menabung dapat membeli sepeda",
      "Tidak dapat disimpulkan apa-apa tentang Ani"
    ],
    k: "A",
    expOpts: {
      A: "Premisnya \"jika Ani menabung setiap bulan, maka ia dapat membeli sepeda\", tetapi akibatnya (\"ia dapat membeli sepeda\") tidak terjadi, sehingga syaratnya (\"Ani menabung setiap bulan\") pasti tidak terpenuhi (modus tollens).",
      B: "Opsi “Ani dapat membeli sepeda” bertentangan dengan premis: premis menyatakan “Ani tidak dapat membeli sepeda”; kesimpulan yang mengikuti premis adalah “Ani tidak menabung setiap bulan”.",
      C: "Opsi “Ani menabung setiap bulan” bertentangan dengan modus tollens: “Ani menabung setiap bulan” hanya syarat dalam premis (“Jika …, maka …”), sedangkan fakta pada soal menunjukkan akibatnya tidak terjadi — jadi syaratnya justru tidak terpenuhi; yang mengikuti premis adalah “Ani tidak menabung setiap bulan”.",
      D: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Ani tidak menabung setiap bulan\".",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Ani tidak menabung setiap bulan\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: null
  },
  {
    id: 44,
    code: "S6c-01",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Silogisme Hipotetis",
    q: "Premis 1: Jika Rina rajin belajar, maka ia memahami pelajaran. Premis 2: Jika ia memahami pelajaran, maka ia lulus ujian. Kesimpulan yang paling tepat adalah…",
    options: [
      "Jika Rina rajin belajar, maka ia lulus ujian",
      "Jika Rina lulus ujian, maka ia rajin belajar",
      "Rina pasti lulus ujian",
      "Rina tidak rajin belajar",
      "Tidak dapat disimpulkan hubungan antara rajin belajar dan lulus ujian"
    ],
    k: "A",
    expOpts: {
      A: "Dua premis \"jika-maka\" dirangkai: \"Rina rajin belajar\" mengarah ke \"ia memahami pelajaran\" dan berlanjut ke akibat berikutnya, sehingga hubungan sebab-akibat dari awal sampai akhir berlaku (silogisme hipotetis).",
      B: "Opsi ini membalik arah rantai sebab-akibat: premis merangkai dari sebab awal ke akibat akhir, bukan sebaliknya.",
      C: "Opsi “Rina pasti lulus ujian” tidak mengikuti premis: premis tidak menyatakan rina pasti lulus ujian; kesimpulan yang mengikuti premis adalah “Jika Rina rajin belajar, maka ia lulus ujian”.",
      D: "Opsi “Rina tidak rajin belajar” tidak mengikuti premis: premis tidak menyatakan rina tidak rajin belajar; kesimpulan yang mengikuti premis adalah “Jika Rina rajin belajar, maka ia lulus ujian”.",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Jika Rina rajin belajar, maka ia lulus ujian\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: null
  },
  {
    id: 45,
    code: "S6c-02",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Silogisme Hipotetis",
    q: "Premis 1: Jika harga barang turun, maka permintaan naik. Premis 2: Jika permintaan naik, maka produksi ditambah. Kesimpulan yang paling tepat adalah…",
    options: [
      "Jika produksi ditambah, maka harga barang turun",
      "Jika harga barang turun, maka produksi ditambah",
      "Harga barang pasti turun",
      "Produksi pasti ditambah",
      "Tidak dapat disimpulkan hubungan antara harga barang dan produksi"
    ],
    k: "B",
    expOpts: {
      A: "Opsi ini membalik arah rantai sebab-akibat: premis merangkai dari sebab awal ke akibat akhir, bukan sebaliknya.",
      B: "Dua premis \"jika-maka\" dirangkai: \"harga barang turun\" mengarah ke \"permintaan naik\" dan berlanjut ke akibat berikutnya, sehingga hubungan sebab-akibat dari awal sampai akhir berlaku (silogisme hipotetis).",
      C: "Opsi “Harga barang pasti turun” tidak mengikuti premis: premis tidak menyatakan harga barang pasti turun; kesimpulan yang mengikuti premis adalah “Jika harga barang turun, maka produksi ditambah”.",
      D: "Opsi “Produksi pasti ditambah” tidak mengikuti premis: premis tidak menyatakan produksi pasti ditambah; kesimpulan yang mengikuti premis adalah “Jika harga barang turun, maka produksi ditambah”.",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Jika harga barang turun, maka produksi ditambah\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: null
  },
  {
    id: 46,
    code: "S6d-01",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Menegaskan Akibat (jebakan)",
    q: "Jika Budi belajar dengan giat, maka ia lulus ujian. Budi lulus ujian. Kesimpulan yang paling tepat adalah…",
    options: [
      "Budi tidak belajar dengan giat",
      "Budi pasti tidak lulus ujian",
      "Tidak dapat disimpulkan apakah Budi belajar dengan giat",
      "Budi pasti belajar dengan giat",
      "Semua yang lulus ujian pasti belajar dengan giat"
    ],
    k: "C",
    expOpts: {
      A: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Tidak dapat disimpulkan apakah Budi belajar dengan giat\".",
      B: "Opsi “Budi pasti tidak lulus ujian” adalah jebakan “menegaskan akibat”: premis “Jika …, maka …” hanya berlaku satu arah — terjadinya akibat tidak berarti sebabnya pasti terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah Budi belajar dengan giat”.",
      C: "Tidak ada kesimpulan pasti yang dapat ditarik karena akibat yang terjadi tidak membuktikan sebabnya, karena akibat yang sama bisa disebabkan hal lain.",
      D: "Opsi “Budi pasti belajar dengan giat” adalah jebakan “menegaskan akibat”: premis “Jika …, maka …” hanya berlaku satu arah — terjadinya akibat tidak berarti sebabnya pasti terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah Budi belajar dengan giat”.",
      E: "Terlalu kuat: premis tidak menjamin kesimpulan \"semua\" ini, karena bagian yang dibicarakan premis tidak tentu mencakup kelompok yang dimaksud."
    },
    image: null,
    boss: null
  },
  {
    id: 47,
    code: "S6d-02",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Menegaskan Akibat (jebakan)",
    q: "Jika hujan turun, maka jalan menjadi basah. Jalan menjadi basah. Kesimpulan yang paling tepat adalah…",
    options: [
      "Tidak hujan turun",
      "Semua jalan basah pasti disebabkan hujan",
      "Pasti hujan turun",
      "Jalan pasti tidak basah",
      "Tidak dapat disimpulkan apakah hujan turun"
    ],
    k: "E",
    expOpts: {
      A: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Tidak dapat disimpulkan apakah hujan turun\".",
      B: "Terlalu kuat: premis tidak menjamin kesimpulan \"semua\" ini, karena bagian yang dibicarakan premis tidak tentu mencakup kelompok yang dimaksud.",
      C: "Opsi “Pasti hujan turun” adalah jebakan “menegaskan akibat”: premis “Jika …, maka …” hanya berlaku satu arah — terjadinya akibat tidak berarti sebabnya pasti terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah hujan turun”.",
      D: "Opsi “Jalan pasti tidak basah” adalah jebakan “menegaskan akibat”: premis “Jika …, maka …” hanya berlaku satu arah — terjadinya akibat tidak berarti sebabnya pasti terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah hujan turun”.",
      E: "Tidak ada kesimpulan pasti yang dapat ditarik karena akibat yang terjadi tidak membuktikan sebabnya, karena akibat yang sama bisa disebabkan hal lain."
    },
    image: null,
    boss: null
  },
  {
    id: 48,
    code: "S6e-01",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Menyangkal Sebab (jebakan)",
    q: "Jika Sari menabung, maka ia dapat membeli buku. Sari tidak menabung. Kesimpulan yang paling tepat adalah…",
    options: [
      "Sari pasti dapat membeli buku",
      "Sari pasti menabung",
      "Tidak dapat disimpulkan apakah Sari dapat membeli buku",
      "Sari pasti tidak dapat membeli buku",
      "Semua yang tidak menabung pasti tidak dapat membeli buku"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “Sari pasti dapat membeli buku” adalah jebakan “menyangkal sebab”: premis “Jika …, maka …” hanya berlaku satu arah — tidak terjadinya sebab tidak berarti akibatnya pasti tidak terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah Sari dapat membeli buku”.",
      B: "Opsi “Sari pasti menabung” adalah jebakan “menyangkal sebab”: premis “Jika …, maka …” hanya berlaku satu arah — tidak terjadinya sebab tidak berarti akibatnya pasti tidak terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah Sari dapat membeli buku”.",
      C: "Tidak ada kesimpulan pasti yang dapat ditarik karena premis hanya berlaku satu arah: tidak terjadinya sebab tidak berarti akibatnya pasti tidak terjadi.",
      D: "Opsi “Sari pasti tidak dapat membeli buku” adalah jebakan “menyangkal sebab”: premis “Jika …, maka …” hanya berlaku satu arah — tidak terjadinya sebab tidak berarti akibatnya pasti tidak terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah Sari dapat membeli buku”.",
      E: "Terlalu kuat: premis tidak menjamin kesimpulan \"semua\" ini, karena bagian yang dibicarakan premis tidak tentu mencakup kelompok yang dimaksud."
    },
    image: null,
    boss: null
  },
  {
    id: 49,
    code: "S6e-02",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Menyangkal Sebab (jebakan)",
    q: "Jika Toni berlatih dengan keras, maka ia memenangkan lomba. Toni tidak berlatih dengan keras. Kesimpulan yang paling tepat adalah…",
    options: [
      "Toni pasti tidak memenangkan lomba",
      "Semua yang tidak berlatih pasti kalah",
      "Toni pasti memenangkan lomba",
      "Toni pasti berlatih dengan keras",
      "Tidak dapat disimpulkan apakah Toni memenangkan lomba"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “Toni pasti tidak memenangkan lomba” adalah jebakan “menyangkal sebab”: premis “Jika …, maka …” hanya berlaku satu arah — tidak terjadinya sebab tidak berarti akibatnya pasti tidak terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah Toni memenangkan lomba”.",
      B: "Terlalu kuat: premis tidak menjamin kesimpulan \"semua\" ini, karena bagian yang dibicarakan premis tidak tentu mencakup kelompok yang dimaksud.",
      C: "Opsi “Toni pasti memenangkan lomba” adalah jebakan “menyangkal sebab”: premis “Jika …, maka …” hanya berlaku satu arah — tidak terjadinya sebab tidak berarti akibatnya pasti tidak terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah Toni memenangkan lomba”.",
      D: "Opsi “Toni pasti berlatih dengan keras” adalah jebakan “menyangkal sebab”: premis “Jika …, maka …” hanya berlaku satu arah — tidak terjadinya sebab tidak berarti akibatnya pasti tidak terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah Toni memenangkan lomba”.",
      E: "Tidak ada kesimpulan pasti yang dapat ditarik karena premis hanya berlaku satu arah: tidak terjadinya sebab tidak berarti akibatnya pasti tidak terjadi."
    },
    image: null,
    boss: null
  },
  {
    id: 50,
    code: "S7-01",
    cat: "Verbal",
    type: "Silogisme: Disjungtif / Atau",
    q: "Dina pergi ke perpustakaan atau ke laboratorium. Dina tidak pergi ke perpustakaan. Kesimpulan yang paling tepat adalah…",
    options: [
      "Dina tidak pergi ke mana-mana",
      "Dina pergi ke laboratorium",
      "Dina pergi ke perpustakaan",
      "Tidak dapat disimpulkan ke mana Dina pergi",
      "Dina pergi ke perpustakaan dan laboratorium"
    ],
    k: "B",
    expOpts: {
      A: "Salah: premis \"atau\" memastikan salah satu dari dua kemungkinan itu terjadi, jadi tidak mungkin tidak pergi ke mana-mana.",
      B: "Premis memberi dua kemungkinan (\"atau\") dan salah satunya dinyatakan tidak terjadi, sehingga kemungkinan yang satunya lagi yang pasti terjadi.",
      C: "Opsi “Dina pergi ke perpustakaan” bertentangan dengan premis: premis menyatakan “Dina tidak pergi ke perpustakaan”; kesimpulan yang mengikuti premis adalah “Dina pergi ke laboratorium”.",
      D: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Dina pergi ke laboratorium\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      E: "Opsi “Dina pergi ke perpustakaan dan laboratorium” tidak mengikuti premis: premis tidak menyatakan dina pergi ke perpustakaan dan laboratorium; kesimpulan yang mengikuti premis adalah “Dina pergi ke laboratorium”."
    },
    image: null,
    boss: null
  },
  {
    id: 51,
    code: "S7-02",
    cat: "Verbal",
    type: "Silogisme: Disjungtif / Atau",
    q: "Eko pulang naik bus atau naik kereta. Eko tidak naik bus. Kesimpulan yang paling tepat adalah…",
    options: [
      "Eko naik kereta",
      "Eko tidak pulang",
      "Eko naik bus",
      "Tidak dapat disimpulkan kendaraan apa yang dinaiki Eko",
      "Eko naik bus dan kereta"
    ],
    k: "A",
    expOpts: {
      A: "Premis memberi dua kemungkinan (\"atau\") dan salah satunya dinyatakan tidak terjadi, sehingga kemungkinan yang satunya lagi yang pasti terjadi.",
      B: "Opsi “Eko tidak pulang” tidak mengikuti premis: premis tidak menyatakan eko tidak pulang; kesimpulan yang mengikuti premis adalah “Eko naik kereta”.",
      C: "Opsi “Eko naik bus” bertentangan dengan premis: premis menyatakan “Eko tidak naik bus”; kesimpulan yang mengikuti premis adalah “Eko naik kereta”.",
      D: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Eko naik kereta\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      E: "Opsi “Eko naik bus dan kereta” tidak mengikuti premis: premis tidak menyatakan eko naik bus dan kereta; kesimpulan yang mengikuti premis adalah “Eko naik kereta”."
    },
    image: null,
    boss: null
  },
  {
    id: 52,
    code: "S7-03",
    cat: "Verbal",
    type: "Silogisme: Disjungtif / Atau",
    q: "Fajar makan nasi goreng atau mi goreng untuk sarapan. Fajar tidak makan mi goreng. Kesimpulan yang paling tepat adalah…",
    options: [
      "Fajar tidak sarapan",
      "Fajar makan mi goreng",
      "Fajar makan nasi goreng",
      "Tidak dapat disimpulkan apa yang dimakan Fajar",
      "Fajar makan nasi goreng dan mi goreng"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “Fajar tidak sarapan” tidak mengikuti premis: premis tidak menyatakan fajar tidak sarapan; kesimpulan yang mengikuti premis adalah “Fajar makan nasi goreng”.",
      B: "Opsi “Fajar makan mi goreng” bertentangan dengan premis: premis menyatakan “Fajar tidak makan mi goreng”; kesimpulan yang mengikuti premis adalah “Fajar makan nasi goreng”.",
      C: "Premis memberi dua kemungkinan (\"atau\") dan salah satunya dinyatakan tidak terjadi, sehingga kemungkinan yang satunya lagi yang pasti terjadi.",
      D: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Fajar makan nasi goreng\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      E: "Opsi “Fajar makan nasi goreng dan mi goreng” tidak mengikuti premis: premis tidak menyatakan fajar makan nasi goreng dan mi goreng; kesimpulan yang mengikuti premis adalah “Fajar makan nasi goreng”."
    },
    image: null,
    boss: null
  },
  {
    id: 53,
    code: "V9-01",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Tiga siswa yang membaca buku 30 menit setiap malam selama sebulan nilai bahasa Indonesianya membaik. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Siswa yang tidak membaca pasti nilai bahasanya turun",
      "Membaca buku adalah satu-satunya cara menaikkan nilai",
      "Bulan depan semua nilai bahasa Indonesia pasti naik",
      "Membaca buku secara rutin cenderung meningkatkan nilai bahasa Indonesia",
      "Semua siswa yang membaca pasti nilai bahasanya membaik"
    ],
    k: "D",
    expOpts: {
      A: "Kata “pasti” pada opsi “Siswa yang tidak membaca pasti nilai bahasanya turun” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Membaca buku secara rutin cenderung meningkatkan nilai bahasa Indonesia”.",
      B: "Kata “satu-satunya” pada opsi “Membaca buku adalah satu-satunya cara menaikkan nilai” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Membaca buku secara rutin cenderung meningkatkan nilai bahasa Indonesia”.",
      C: "Kata “semua” pada opsi “Bulan depan semua nilai bahasa Indonesia pasti naik” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Membaca buku secara rutin cenderung meningkatkan nilai bahasa Indonesia”.",
      D: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Membaca buku secara rutin cenderung meningkatkan nilai bahasa Indonesia\" — adalah kesimpulan yang paling mungkin benar.",
      E: "Kata “semua” pada opsi “Semua siswa yang membaca pasti nilai bahasanya membaik” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Membaca buku secara rutin cenderung meningkatkan nilai bahasa Indonesia”."
    },
    image: null,
    boss: null
  },
  {
    id: 54,
    code: "V9-02",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Setiap kali hujan deras turun, jalan di depan sekolah tergenang. Dalam tiga hujan deras terakhir, jalan itu selalu tergenang. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Semua hujan pasti menyebabkan banjir besar",
      "Hujan deras berikutnya pasti menenggelamkan sekolah",
      "Jalan di depan sekolah tidak pernah kering",
      "Hujan deras adalah satu-satunya penyebab genangan",
      "Hujan deras cenderung menyebabkan jalan di depan sekolah tergenang"
    ],
    k: "E",
    expOpts: {
      A: "Kata “semua” pada opsi “Semua hujan pasti menyebabkan banjir besar” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Hujan deras cenderung menyebabkan jalan di depan sekolah tergenang”.",
      B: "Kata “pasti” pada opsi “Hujan deras berikutnya pasti menenggelamkan sekolah” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Hujan deras cenderung menyebabkan jalan di depan sekolah tergenang”.",
      C: "Kata “tidak pernah” pada opsi “Jalan di depan sekolah tidak pernah kering” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Hujan deras cenderung menyebabkan jalan di depan sekolah tergenang”.",
      D: "Kata “satu-satunya” pada opsi “Hujan deras adalah satu-satunya penyebab genangan” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Hujan deras cenderung menyebabkan jalan di depan sekolah tergenang”.",
      E: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Hujan deras cenderung menyebabkan jalan di depan sekolah tergenang\" — adalah kesimpulan yang paling mungkin benar."
    },
    image: null,
    boss: null
  },
  {
    id: 55,
    code: "V9-03",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Tiga pelanggan yang dilayani dengan ramah di sebuah warung kembali lagi minggu berikutnya. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Pelayanan yang ramah cenderung membuat pelanggan kembali lagi",
      "Semua pelanggan pasti kembali jika dilayani",
      "Pelanggan yang tidak dilayani ramah pasti tidak kembali",
      "Keramahan adalah satu-satunya alasan pelanggan kembali",
      "Warung itu pasti selalu ramai"
    ],
    k: "A",
    expOpts: {
      A: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Pelayanan yang ramah cenderung membuat pelanggan kembali lagi\" — adalah kesimpulan yang paling mungkin benar.",
      B: "Kata “semua” pada opsi “Semua pelanggan pasti kembali jika dilayani” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pelayanan yang ramah cenderung membuat pelanggan kembali lagi”.",
      C: "Kata “pasti” pada opsi “Pelanggan yang tidak dilayani ramah pasti tidak kembali” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pelayanan yang ramah cenderung membuat pelanggan kembali lagi”.",
      D: "Kata “satu-satunya” pada opsi “Keramahan adalah satu-satunya alasan pelanggan kembali” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pelayanan yang ramah cenderung membuat pelanggan kembali lagi”.",
      E: "Kata “pasti” pada opsi “Warung itu pasti selalu ramai” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pelayanan yang ramah cenderung membuat pelanggan kembali lagi”."
    },
    image: null,
    boss: null
  },
  {
    id: 56,
    code: "V9-04",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Setiap pagi toko itu buka satu jam lebih awal, antrean pembeli menjadi lebih pendek. Hal ini terjadi pada hari Senin, Rabu, dan Jumat. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Antrean tidak pernah panjang di toko itu",
      "Membuka toko lebih awal cenderung membuat antrean lebih pendek",
      "Buka lebih awal adalah satu-satunya cara mengurangi antrean",
      "Semua toko yang buka lebih awal pasti sepi",
      "Antrean di toko itu pasti hilang selamanya"
    ],
    k: "B",
    expOpts: {
      A: "Kata “tidak pernah” pada opsi “Antrean tidak pernah panjang di toko itu” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Membuka toko lebih awal cenderung membuat antrean lebih pendek”.",
      B: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Membuka toko lebih awal cenderung membuat antrean lebih pendek\" — adalah kesimpulan yang paling mungkin benar.",
      C: "Kata “satu-satunya” pada opsi “Buka lebih awal adalah satu-satunya cara mengurangi antrean” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Membuka toko lebih awal cenderung membuat antrean lebih pendek”.",
      D: "Kata “semua” pada opsi “Semua toko yang buka lebih awal pasti sepi” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Membuka toko lebih awal cenderung membuat antrean lebih pendek”.",
      E: "Kata “pasti” pada opsi “Antrean di toko itu pasti hilang selamanya” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Membuka toko lebih awal cenderung membuat antrean lebih pendek”."
    },
    image: null,
    boss: null
  },
  {
    id: 57,
    code: "V9-05",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Tiga anak yang tidur cukup setiap malam tampak lebih fokus di kelas keesokan harinya. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Tidur cukup adalah satu-satunya penentu fokus belajar",
      "Semua anak yang tidur cukup pasti selalu fokus",
      "Anak yang kurang tidur pasti tidak bisa belajar",
      "Tidur yang cukup cenderung membantu anak lebih fokus di kelas",
      "Semua anak harus tidur sepuluh jam setiap malam"
    ],
    k: "D",
    expOpts: {
      A: "Kata “satu-satunya” pada opsi “Tidur cukup adalah satu-satunya penentu fokus belajar” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Tidur yang cukup cenderung membantu anak lebih fokus di kelas”.",
      B: "Kata “semua” pada opsi “Semua anak yang tidur cukup pasti selalu fokus” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Tidur yang cukup cenderung membantu anak lebih fokus di kelas”.",
      C: "Kata “pasti” pada opsi “Anak yang kurang tidur pasti tidak bisa belajar” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Tidur yang cukup cenderung membantu anak lebih fokus di kelas”.",
      D: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Tidur yang cukup cenderung membantu anak lebih fokus di kelas\" — adalah kesimpulan yang paling mungkin benar.",
      E: "Kata “semua” pada opsi “Semua anak harus tidur sepuluh jam setiap malam” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Tidur yang cukup cenderung membantu anak lebih fokus di kelas”."
    },
    image: null,
    boss: null
  },
  {
    id: 58,
    code: "V9-06",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Kota Semarang dan Kota Surabaya sama-sama kota pelabuhan dengan curah hujan tinggi. Di Surabaya, penanaman mangrove di pesisir berhasil mengurangi abrasi pantai. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Semarang pasti mengalami abrasi yang sama dengan Surabaya",
      "Penanaman mangrove di Semarang juga berpotensi mengurangi abrasi pantai",
      "Abrasi pantai hanya bisa diatasi di Surabaya",
      "Mangrove adalah satu-satunya tanaman yang tumbuh di pesisir",
      "Semua kota pelabuhan pasti bebas abrasi jika menanam mangrove"
    ],
    k: "B",
    expOpts: {
      A: "Kata “pasti” pada opsi “Semarang pasti mengalami abrasi yang sama dengan Surabaya” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Penanaman mangrove di Semarang juga berpotensi mengurangi abrasi pantai”.",
      B: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      C: "Kata “hanya” pada opsi “Abrasi pantai hanya bisa diatasi di Surabaya” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Penanaman mangrove di Semarang juga berpotensi mengurangi abrasi pantai”.",
      D: "Kata “satu-satunya” pada opsi “Mangrove adalah satu-satunya tanaman yang tumbuh di pesisir” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Penanaman mangrove di Semarang juga berpotensi mengurangi abrasi pantai”.",
      E: "Kata “semua” pada opsi “Semua kota pelabuhan pasti bebas abrasi jika menanam mangrove” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Penanaman mangrove di Semarang juga berpotensi mengurangi abrasi pantai”."
    },
    image: null,
    boss: null
  },
  {
    id: 59,
    code: "V9-07",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Sepeda motor A dan sepeda motor B sama-sama berkapasitas 150 cc, memakai bahan bakar yang sama, dan dipakai di rute yang sama setiap hari. Motor A menghabiskan 1 liter bensin untuk 40 km. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Semua motor 150 cc pasti menempuh 40 km per liter",
      "Motor B pasti lebih boros daripada motor A",
      "Motor A dan motor B pasti buatan pabrik yang sama",
      "Motor B pasti menghabiskan tepat 1 liter untuk 40 km",
      "Motor B kemungkinan besar juga menempuh sekitar 40 km per liter"
    ],
    k: "E",
    expOpts: {
      A: "Kata “semua” pada opsi “Semua motor 150 cc pasti menempuh 40 km per liter” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Motor B kemungkinan besar juga menempuh sekitar 40 km per liter”.",
      B: "Kata “pasti” pada opsi “Motor B pasti lebih boros daripada motor A” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Motor B kemungkinan besar juga menempuh sekitar 40 km per liter”.",
      C: "Kata “pasti” pada opsi “Motor A dan motor B pasti buatan pabrik yang sama” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Motor B kemungkinan besar juga menempuh sekitar 40 km per liter”.",
      D: "Kata “pasti” pada opsi “Motor B pasti menghabiskan tepat 1 liter untuk 40 km” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Motor B kemungkinan besar juga menempuh sekitar 40 km per liter”.",
      E: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Motor B kemungkinan besar juga menempuh sekitar 40 km per liter\" — adalah kesimpulan yang paling mungkin benar."
    },
    image: null,
    boss: null
  },
  {
    id: 60,
    code: "V9-08",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Setelah jalan di depan pasar diperlebar, kemacetan di sana berkurang drastis selama tiga bulan berturut-turut. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Pelebaran jalan adalah satu-satunya penyebab kemacetan berkurang",
      "Pelebaran jalan cenderung mengurangi kemacetan di depan pasar itu",
      "Kemacetan tidak pernah terjadi lagi di kota itu",
      "Semua kemacetan pasti hilang jika jalan diperlebar",
      "Pasar itu pasti selalu sepi setelah jalannya diperlebar"
    ],
    k: "B",
    expOpts: {
      A: "Kata “satu-satunya” pada opsi “Pelebaran jalan adalah satu-satunya penyebab kemacetan berkurang” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pelebaran jalan cenderung mengurangi kemacetan di depan pasar itu”.",
      B: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Pelebaran jalan cenderung mengurangi kemacetan di depan pasar itu\" — adalah kesimpulan yang paling mungkin benar.",
      C: "Kata “tidak pernah” pada opsi “Kemacetan tidak pernah terjadi lagi di kota itu” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pelebaran jalan cenderung mengurangi kemacetan di depan pasar itu”.",
      D: "Kata “semua” pada opsi “Semua kemacetan pasti hilang jika jalan diperlebar” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pelebaran jalan cenderung mengurangi kemacetan di depan pasar itu”.",
      E: "Kata “pasti” pada opsi “Pasar itu pasti selalu sepi setelah jalannya diperlebar” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pelebaran jalan cenderung mengurangi kemacetan di depan pasar itu”."
    },
    image: null,
    boss: null
  },
  {
    id: 61,
    code: "V9-09",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Sejak kantin sekolah menyediakan buah setiap hari, jumlah siswa yang membeli makanan manis di kantin menurun selama satu semester. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Siswa yang makan buah pasti tidak pernah sakit",
      "Kantin sekolah pasti tidak lagi menjual makanan manis",
      "Menyediakan buah di kantin cenderung mengurangi pembelian makanan manis",
      "Buah adalah satu-satunya makanan yang disukai siswa",
      "Semua siswa pasti berhenti membeli makanan manis"
    ],
    k: "C",
    expOpts: {
      A: "Kata “pasti” pada opsi “Siswa yang makan buah pasti tidak pernah sakit” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Menyediakan buah di kantin cenderung mengurangi pembelian makanan manis”.",
      B: "Kata “pasti” pada opsi “Kantin sekolah pasti tidak lagi menjual makanan manis” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Menyediakan buah di kantin cenderung mengurangi pembelian makanan manis”.",
      C: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Menyediakan buah di kantin cenderung mengurangi pembelian makanan manis\" — adalah kesimpulan yang paling mungkin benar.",
      D: "Kata “satu-satunya” pada opsi “Buah adalah satu-satunya makanan yang disukai siswa” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Menyediakan buah di kantin cenderung mengurangi pembelian makanan manis”.",
      E: "Kata “semua” pada opsi “Semua siswa pasti berhenti membeli makanan manis” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Menyediakan buah di kantin cenderung mengurangi pembelian makanan manis”."
    },
    image: null,
    boss: null
  },
  {
    id: 62,
    code: "V9-10",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Penjualan sebuah toko: Januari 100 unit, Februari 120 unit, Maret 140 unit. Jika tren kenaikan yang sama berlanjut, prediksi penjualan bulan April yang paling masuk akal adalah…",
    options: [
      "150 unit",
      "160 unit",
      "200 unit",
      "130 unit",
      "180 unit"
    ],
    k: "B",
    expOpts: {
      A: "Pola +20 memberi 160, bukan 150.",
      B: "Data pada soal membentuk pola kenaikan tetap +20 (100, 120, 140), sehingga prediksi berikutnya adalah 140 + 20 = 160.",
      C: "Pola +20 memberi 160, bukan 200.",
      D: "Pola +20 memberi 160, bukan 130.",
      E: "Pola +20 memberi 160, bukan 180."
    },
    image: null,
    boss: null
  },
  {
    id: 63,
    code: "V9-11",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Jumlah pengunjung perpustakaan: Senin 50 orang, Selasa 60 orang, Rabu 70 orang. Jika tren yang sama berlanjut, prediksi pengunjung hari Kamis yang paling masuk akal adalah…",
    options: [
      "85 orang",
      "90 orang",
      "75 orang",
      "80 orang",
      "100 orang"
    ],
    k: "D",
    expOpts: {
      A: "Pola +10 memberi 80, bukan 85.",
      B: "Pola +10 memberi 80, bukan 90.",
      C: "Pola +10 memberi 80, bukan 75.",
      D: "Data pada soal membentuk pola kenaikan tetap +10 (50, 60, 70), sehingga prediksi berikutnya adalah 70 + 10 = 80.",
      E: "Pola +10 memberi 80, bukan 100."
    },
    image: null,
    boss: null
  },
  {
    id: 64,
    code: "V9-12",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Lima siswa yang rajin mengerjakan pekerjaan rumah mendapat nilai ulangan di atas rata-rata kelas. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Rajin mengerjakan pekerjaan rumah cenderung berkaitan dengan nilai ulangan yang baik",
      "Pekerjaan rumah adalah satu-satunya penentu nilai ulangan",
      "Semua siswa yang mengerjakan PR pasti mendapat nilai tertinggi",
      "Siswa yang tidak mengerjakan PR pasti mendapat nilai jelek",
      "Nilai ulangan tidak ada hubungannya dengan pekerjaan rumah"
    ],
    k: "A",
    expOpts: {
      A: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Rajin mengerjakan pekerjaan rumah cenderung berkaitan dengan nilai ulangan yang baik\" — adalah kesimpulan yang paling mungkin benar.",
      B: "Kata “satu-satunya” pada opsi “Pekerjaan rumah adalah satu-satunya penentu nilai ulangan” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Rajin mengerjakan pekerjaan rumah cenderung berkaitan dengan nilai ulangan yang baik”.",
      C: "Kata “semua” pada opsi “Semua siswa yang mengerjakan PR pasti mendapat nilai tertinggi” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Rajin mengerjakan pekerjaan rumah cenderung berkaitan dengan nilai ulangan yang baik”.",
      D: "Kata “pasti” pada opsi “Siswa yang tidak mengerjakan PR pasti mendapat nilai jelek” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Rajin mengerjakan pekerjaan rumah cenderung berkaitan dengan nilai ulangan yang baik”.",
      E: "Bertentangan dengan pola pada fakta-fakta di atas, yang justru menunjukkan kecenderungan seperti pada jawaban benar."
    },
    image: null,
    boss: null
  },
  {
    id: 65,
    code: "V9-13",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Di tiga desa yang warganya rutin bergotong royong, jalan desa terawat dengan baik. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Gotong royong yang rutin cenderung membuat jalan desa terawat baik",
      "Desa yang tidak bergotong royong pasti jalannya rusak",
      "Semua desa yang bergotong royong pasti jalannya bagus",
      "Gotong royong adalah satu-satunya cara merawat jalan",
      "Semua jalan desa di Indonesia pasti terawat baik"
    ],
    k: "A",
    expOpts: {
      A: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Gotong royong yang rutin cenderung membuat jalan desa terawat baik\" — adalah kesimpulan yang paling mungkin benar.",
      B: "Kata “pasti” pada opsi “Desa yang tidak bergotong royong pasti jalannya rusak” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Gotong royong yang rutin cenderung membuat jalan desa terawat baik”.",
      C: "Kata “semua” pada opsi “Semua desa yang bergotong royong pasti jalannya bagus” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Gotong royong yang rutin cenderung membuat jalan desa terawat baik”.",
      D: "Kata “satu-satunya” pada opsi “Gotong royong adalah satu-satunya cara merawat jalan” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Gotong royong yang rutin cenderung membuat jalan desa terawat baik”.",
      E: "Kata “semua” pada opsi “Semua jalan desa di Indonesia pasti terawat baik” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Gotong royong yang rutin cenderung membuat jalan desa terawat baik”."
    },
    image: null,
    boss: null
  },
  {
    id: 66,
    code: "V9-14",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Kabupaten P dan Kabupaten Q sama-sama kabupaten dataran tinggi penghasil kopi dengan curah hujan yang hampir sama. Di Kabupaten P, penanaman pohon pelindung di kebun kopi berhasil meningkatkan hasil panen. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Kabupaten Q pasti mengalami hasil panen yang sama persis dengan Kabupaten P",
      "Kopi hanya bisa tumbuh baik di Kabupaten P",
      "Semua kebun kopi di Indonesia pasti panennya meningkat jika ditanami pohon pelindung",
      "Pohon pelindung adalah satu-satunya cara meningkatkan panen kopi",
      "Penanaman pohon pelindung di Kabupaten Q juga berpotensi meningkatkan hasil panen kopi"
    ],
    k: "E",
    expOpts: {
      A: "Kata “pasti” pada opsi “Kabupaten Q pasti mengalami hasil panen yang sama persis dengan Kabupaten P” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Penanaman pohon pelindung di Kabupaten Q juga berpotensi meningkatkan hasil panen kopi”.",
      B: "Kata “hanya” pada opsi “Kopi hanya bisa tumbuh baik di Kabupaten P” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Penanaman pohon pelindung di Kabupaten Q juga berpotensi meningkatkan hasil panen kopi”.",
      C: "Kata “semua” pada opsi “Semua kebun kopi di Indonesia pasti panennya meningkat jika ditanami pohon pelindung” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Penanaman pohon pelindung di Kabupaten Q juga berpotensi meningkatkan hasil panen kopi”.",
      D: "Kata “satu-satunya” pada opsi “Pohon pelindung adalah satu-satunya cara meningkatkan panen kopi” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Penanaman pohon pelindung di Kabupaten Q juga berpotensi meningkatkan hasil panen kopi”.",
      E: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data."
    },
    image: null,
    boss: null
  },
  {
    id: 67,
    code: "V9-15",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Sekolah X dan Sekolah Y sama-sama sekolah dengan kurikulum dan jumlah siswa yang hampir sama. Di Sekolah X, penerapan belajar kelompok berhasil menaikkan nilai rata-rata siswa. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Belajar kelompok di Sekolah Y juga berpotensi menaikkan nilai rata-rata siswa",
      "Kurikulum adalah satu-satunya penentu nilai siswa",
      "Sekolah Y pasti mendapat nilai yang sama persis dengan Sekolah X",
      "Nilai siswa hanya bisa naik dengan belajar kelompok",
      "Semua sekolah yang memakai belajar kelompok pasti nilai siswanya naik"
    ],
    k: "A",
    expOpts: {
      A: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      B: "Kata “satu-satunya” pada opsi “Kurikulum adalah satu-satunya penentu nilai siswa” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Belajar kelompok di Sekolah Y juga berpotensi menaikkan nilai rata-rata siswa”.",
      C: "Kata “pasti” pada opsi “Sekolah Y pasti mendapat nilai yang sama persis dengan Sekolah X” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Belajar kelompok di Sekolah Y juga berpotensi menaikkan nilai rata-rata siswa”.",
      D: "Kata “hanya” pada opsi “Nilai siswa hanya bisa naik dengan belajar kelompok” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Belajar kelompok di Sekolah Y juga berpotensi menaikkan nilai rata-rata siswa”.",
      E: "Kata “semua” pada opsi “Semua sekolah yang memakai belajar kelompok pasti nilai siswanya naik” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Belajar kelompok di Sekolah Y juga berpotensi menaikkan nilai rata-rata siswa”."
    },
    image: null,
    boss: null
  },
  {
    id: 68,
    code: "V9-16",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Pabrik roti A dan pabrik roti B memakai mesin dan bahan baku yang sama serta memproduksi jenis roti yang sama. Di pabrik A, penataan ulang alur kerja membuat waktu produksi menjadi lebih cepat. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Semua pabrik roti pasti lebih cepat jika menata ulang alur kerja",
      "Penataan ulang alur kerja di pabrik B kemungkinan besar juga membuat waktu produksinya lebih cepat",
      "Waktu produksi hanya ditentukan oleh mesin yang dipakai",
      "Pabrik A dan pabrik B pasti dimiliki oleh pemilik yang sama",
      "Pabrik B pasti memproduksi roti lebih cepat tepat sama dengan pabrik A"
    ],
    k: "B",
    expOpts: {
      A: "Kata “semua” pada opsi “Semua pabrik roti pasti lebih cepat jika menata ulang alur kerja” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Penataan ulang alur kerja di pabrik B kemungkinan besar juga membuat waktu produksinya lebih cepat”.",
      B: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Penataan ulang alur kerja di pabrik B kemungkinan besar juga membuat waktu produksinya lebih cepat\" — adalah kesimpulan yang paling mungkin benar.",
      C: "Opsi ini hanya mengulang sebagian fakta atau membahas hal di luar pola umum yang ditunjukkan seluruh fakta pada soal, bukan generalisasi yang tepat.",
      D: "Kata “pasti” pada opsi “Pabrik A dan pabrik B pasti dimiliki oleh pemilik yang sama” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Penataan ulang alur kerja di pabrik B kemungkinan besar juga membuat waktu produksinya lebih cepat”.",
      E: "Kata “pasti” pada opsi “Pabrik B pasti memproduksi roti lebih cepat tepat sama dengan pabrik A” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Penataan ulang alur kerja di pabrik B kemungkinan besar juga membuat waktu produksinya lebih cepat”."
    },
    image: null,
    boss: null
  },
  {
    id: 69,
    code: "V9-17",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Sungai A dan Sungai B sama-sama sungai kecil yang mengalir melewati permukiman dengan jumlah penduduk yang hampir sama. Di Sungai A, pemasangan perangkap sampah membuat air sungai menjadi lebih jernih. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Sampah hanya berasal dari permukiman di sekitar sungai",
      "Perangkap sampah adalah satu-satunya cara menjernihkan air sungai",
      "Pemasangan perangkap sampah di Sungai B juga berpotensi membuat airnya lebih jernih",
      "Semua sungai pasti jernih jika dipasang perangkap sampah",
      "Sungai B pasti memiliki air sejernih Sungai A"
    ],
    k: "C",
    expOpts: {
      A: "Opsi ini hanya mengulang sebagian fakta atau membahas hal di luar pola umum yang ditunjukkan seluruh fakta pada soal, bukan generalisasi yang tepat.",
      B: "Kata “satu-satunya” pada opsi “Perangkap sampah adalah satu-satunya cara menjernihkan air sungai” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pemasangan perangkap sampah di Sungai B juga berpotensi membuat airnya lebih jernih”.",
      C: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      D: "Kata “semua” pada opsi “Semua sungai pasti jernih jika dipasang perangkap sampah” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pemasangan perangkap sampah di Sungai B juga berpotensi membuat airnya lebih jernih”.",
      E: "Kata “pasti” pada opsi “Sungai B pasti memiliki air sejernih Sungai A” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pemasangan perangkap sampah di Sungai B juga berpotensi membuat airnya lebih jernih”."
    },
    image: null,
    boss: null
  },
  {
    id: 70,
    code: "V9-18",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Setelah pemerintah desa memasang lampu jalan di sepanjang jalan utama, jumlah kecelakaan pada malam hari di jalan itu menurun selama enam bulan berturut-turut. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Kecelakaan tidak pernah terjadi lagi di desa itu",
      "Lampu jalan adalah satu-satunya penyebab kecelakaan berkurang",
      "Jalan utama desa itu pasti selalu sepi pada malam hari",
      "Pemasangan lampu jalan cenderung mengurangi kecelakaan pada malam hari di jalan itu",
      "Semua kecelakaan pasti hilang jika jalan diberi lampu"
    ],
    k: "D",
    expOpts: {
      A: "Kata “tidak pernah” pada opsi “Kecelakaan tidak pernah terjadi lagi di desa itu” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pemasangan lampu jalan cenderung mengurangi kecelakaan pada malam hari di jalan itu”.",
      B: "Kata “satu-satunya” pada opsi “Lampu jalan adalah satu-satunya penyebab kecelakaan berkurang” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pemasangan lampu jalan cenderung mengurangi kecelakaan pada malam hari di jalan itu”.",
      C: "Kata “pasti” pada opsi “Jalan utama desa itu pasti selalu sepi pada malam hari” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pemasangan lampu jalan cenderung mengurangi kecelakaan pada malam hari di jalan itu”.",
      D: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Pemasangan lampu jalan cenderung mengurangi kecelakaan pada malam hari di jalan itu\" — adalah kesimpulan yang paling mungkin benar.",
      E: "Kata “semua” pada opsi “Semua kecelakaan pasti hilang jika jalan diberi lampu” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Pemasangan lampu jalan cenderung mengurangi kecelakaan pada malam hari di jalan itu”."
    },
    image: null,
    boss: null
  },
  {
    id: 71,
    code: "V9-19",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Sejak sebuah kantor menerapkan jam kerja fleksibel, jumlah karyawan yang datang terlambat menurun selama satu semester. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Semua kantor harus menerapkan jam kerja fleksibel",
      "Semua karyawan pasti tidak pernah terlambat lagi",
      "Jam kerja fleksibel cenderung mengurangi keterlambatan karyawan di kantor itu",
      "Jam kerja fleksibel adalah satu-satunya cara mengatasi keterlambatan",
      "Karyawan yang terlambat pasti dipecat dari kantor itu"
    ],
    k: "C",
    expOpts: {
      A: "Kata “semua” pada opsi “Semua kantor harus menerapkan jam kerja fleksibel” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Jam kerja fleksibel cenderung mengurangi keterlambatan karyawan di kantor itu”.",
      B: "Kata “semua” pada opsi “Semua karyawan pasti tidak pernah terlambat lagi” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Jam kerja fleksibel cenderung mengurangi keterlambatan karyawan di kantor itu”.",
      C: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Jam kerja fleksibel cenderung mengurangi keterlambatan karyawan di kantor itu\" — adalah kesimpulan yang paling mungkin benar.",
      D: "Kata “satu-satunya” pada opsi “Jam kerja fleksibel adalah satu-satunya cara mengatasi keterlambatan” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Jam kerja fleksibel cenderung mengurangi keterlambatan karyawan di kantor itu”.",
      E: "Kata “pasti” pada opsi “Karyawan yang terlambat pasti dipecat dari kantor itu” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Jam kerja fleksibel cenderung mengurangi keterlambatan karyawan di kantor itu”."
    },
    image: null,
    boss: null
  },
  {
    id: 72,
    code: "V9-20",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Setelah pengelola pasar melarang penggunaan kantong plastik sekali pakai, jumlah sampah plastik di sekitar pasar berkurang selama tiga bulan berturut-turut. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Larangan plastik adalah satu-satunya penyebab sampah berkurang",
      "Pasar itu pasti tidak lagi menghasilkan sampah apa pun",
      "Semua pasar harus melarang kantong plastik",
      "Larangan kantong plastik cenderung mengurangi sampah plastik di sekitar pasar itu",
      "Semua sampah di pasar pasti hilang jika plastik dilarang"
    ],
    k: "D",
    expOpts: {
      A: "Kata “satu-satunya” pada opsi “Larangan plastik adalah satu-satunya penyebab sampah berkurang” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Larangan kantong plastik cenderung mengurangi sampah plastik di sekitar pasar itu”.",
      B: "Kata “pasti” pada opsi “Pasar itu pasti tidak lagi menghasilkan sampah apa pun” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Larangan kantong plastik cenderung mengurangi sampah plastik di sekitar pasar itu”.",
      C: "Kata “semua” pada opsi “Semua pasar harus melarang kantong plastik” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Larangan kantong plastik cenderung mengurangi sampah plastik di sekitar pasar itu”.",
      D: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Larangan kantong plastik cenderung mengurangi sampah plastik di sekitar pasar itu\" — adalah kesimpulan yang paling mungkin benar.",
      E: "Kata “semua” pada opsi “Semua sampah di pasar pasti hilang jika plastik dilarang” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Larangan kantong plastik cenderung mengurangi sampah plastik di sekitar pasar itu”."
    },
    image: null,
    boss: null
  },
  {
    id: 73,
    code: "V9-21",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Jumlah pengunjung sebuah taman kota: Januari 80 orang per hari, Februari 95 orang per hari, Maret 110 orang per hari. Jika tren kenaikan yang sama berlanjut, prediksi pengunjung bulan April yang paling masuk akal adalah…",
    options: [
      "150 orang per hari",
      "140 orang per hari",
      "115 orang per hari",
      "130 orang per hari",
      "125 orang per hari"
    ],
    k: "E",
    expOpts: {
      A: "Pola +15 memberi 125, bukan 150.",
      B: "Pola +15 memberi 125, bukan 140.",
      C: "Pola +15 memberi 125, bukan 115.",
      D: "Pola +15 memberi 125, bukan 130.",
      E: "Data pada soal membentuk pola kenaikan tetap +15 (80, 95, 110), sehingga prediksi berikutnya adalah 110 + 15 = 125."
    },
    image: null,
    boss: null
  },
  {
    id: 74,
    code: "V9-22",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Produksi sebuah pabrik: bulan pertama 200 unit, bulan kedua 180 unit, bulan ketiga 160 unit. Jika tren penurunan yang sama berlanjut, prediksi produksi bulan keempat yang paling masuk akal adalah…",
    options: [
      "150 unit",
      "145 unit",
      "140 unit",
      "135 unit",
      "120 unit"
    ],
    k: "C",
    expOpts: {
      A: "Pola -20 memberi 140, bukan 150.",
      B: "Pola -20 memberi 140, bukan 145.",
      C: "Data pada soal membentuk pola kenaikan tetap -20 (200, 180, 160), sehingga prediksi berikutnya adalah 160 − 20 = 140.",
      D: "Pola -20 memberi 140, bukan 135.",
      E: "Pola -20 memberi 140, bukan 120."
    },
    image: null,
    boss: null
  },
  {
    id: 75,
    code: "V9-23",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Jumlah peserta sebuah kursus: minggu pertama 30 orang, minggu kedua 36 orang, minggu ketiga 42 orang. Jika tren kenaikan yang sama berlanjut, prediksi peserta minggu keempat yang paling masuk akal adalah…",
    options: [
      "46 orang",
      "54 orang",
      "50 orang",
      "48 orang",
      "44 orang"
    ],
    k: "D",
    expOpts: {
      A: "Pola +6 memberi 48, bukan 46.",
      B: "Pola +6 memberi 48, bukan 54.",
      C: "Pola +6 memberi 48, bukan 50.",
      D: "Data pada soal membentuk pola kenaikan tetap +6 (30, 36, 42), sehingga prediksi berikutnya adalah 42 + 6 = 48.",
      E: "Pola +6 memberi 48, bukan 44."
    },
    image: null,
    boss: null
  },
  {
    id: 76,
    code: "V9-24",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Penjualan tiket sebuah pertunjukan: hari pertama 150 lembar, hari kedua 165 lembar, hari ketiga 180 lembar. Jika tren kenaikan yang sama berlanjut, prediksi penjualan hari keempat yang paling masuk akal adalah…",
    options: [
      "180 lembar",
      "195 lembar",
      "185 lembar",
      "200 lembar",
      "190 lembar"
    ],
    k: "B",
    expOpts: {
      A: "Pola +15 memberi 195, bukan 180.",
      B: "Data pada soal membentuk pola kenaikan tetap +15 (150, 165, 180), sehingga prediksi berikutnya adalah 180 + 15 = 195.",
      C: "Pola +15 memberi 195, bukan 185.",
      D: "Pola +15 memberi 195, bukan 200.",
      E: "Pola +15 memberi 195, bukan 190."
    },
    image: null,
    boss: null
  },
  {
    id: 77,
    code: "V9-25",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Empat siswa yang rutin mengikuti kelompok diskusi mendapat nilai ulangan lebih baik daripada nilai mereka sebelumnya. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Mengikuti kelompok diskusi secara rutin cenderung berkaitan dengan nilai ulangan yang lebih baik",
      "Semua siswa yang ikut kelompok diskusi pasti mendapat nilai tertinggi",
      "Kelompok diskusi adalah satu-satunya penentu nilai ulangan",
      "Siswa yang tidak ikut kelompok diskusi pasti mendapat nilai jelek",
      "Nilai ulangan tidak ada hubungannya dengan kelompok diskusi"
    ],
    k: "A",
    expOpts: {
      A: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Mengikuti kelompok diskusi secara rutin cenderung berkaitan dengan nilai ulangan yang lebih baik\" — adalah kesimpulan yang paling mungkin benar.",
      B: "Kata “semua” pada opsi “Semua siswa yang ikut kelompok diskusi pasti mendapat nilai tertinggi” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Mengikuti kelompok diskusi secara rutin cenderung berkaitan dengan nilai ulangan yang lebih baik”.",
      C: "Kata “satu-satunya” pada opsi “Kelompok diskusi adalah satu-satunya penentu nilai ulangan” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Mengikuti kelompok diskusi secara rutin cenderung berkaitan dengan nilai ulangan yang lebih baik”.",
      D: "Kata “pasti” pada opsi “Siswa yang tidak ikut kelompok diskusi pasti mendapat nilai jelek” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Mengikuti kelompok diskusi secara rutin cenderung berkaitan dengan nilai ulangan yang lebih baik”.",
      E: "Bertentangan dengan pola pada fakta-fakta di atas, yang justru menunjukkan kecenderungan seperti pada jawaban benar."
    },
    image: null,
    boss: null
  },
  {
    id: 78,
    code: "V9-26",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Di tiga kantor yang menyediakan air minum gratis, karyawan lebih jarang membeli minuman kemasan selama satu bulan. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Menyediakan air minum gratis cenderung mengurangi pembelian minuman kemasan oleh karyawan",
      "Karyawan yang minum air gratis pasti tidak pernah sakit",
      "Semua kantor harus menyediakan air minum gratis",
      "Air minum gratis adalah satu-satunya alasan karyawan tidak membeli minuman kemasan",
      "Semua karyawan pasti berhenti membeli minuman kemasan"
    ],
    k: "A",
    expOpts: {
      A: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Menyediakan air minum gratis cenderung mengurangi pembelian minuman kemasan oleh karyawan\" — adalah kesimpulan yang paling mungkin benar.",
      B: "Kata “pasti” pada opsi “Karyawan yang minum air gratis pasti tidak pernah sakit” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Menyediakan air minum gratis cenderung mengurangi pembelian minuman kemasan oleh karyawan”.",
      C: "Kata “semua” pada opsi “Semua kantor harus menyediakan air minum gratis” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Menyediakan air minum gratis cenderung mengurangi pembelian minuman kemasan oleh karyawan”.",
      D: "Kata “satu-satunya” pada opsi “Air minum gratis adalah satu-satunya alasan karyawan tidak membeli minuman kemasan” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Menyediakan air minum gratis cenderung mengurangi pembelian minuman kemasan oleh karyawan”.",
      E: "Kata “semua” pada opsi “Semua karyawan pasti berhenti membeli minuman kemasan” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Menyediakan air minum gratis cenderung mengurangi pembelian minuman kemasan oleh karyawan”."
    },
    image: null,
    boss: null
  },
  {
    id: 79,
    code: "V9-27",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Enam lansia yang rutin berjalan pagi selama sebulan merasa tubuhnya lebih bugar daripada sebelumnya. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Semua lansia harus berjalan pagi setiap hari",
      "Lansia yang tidak berjalan pagi pasti tubuhnya lemah",
      "Berjalan pagi adalah satu-satunya cara menjaga kebugaran",
      "Berjalan pagi secara rutin cenderung membuat tubuh lebih bugar",
      "Semua lansia yang berjalan pagi pasti selalu bugar"
    ],
    k: "D",
    expOpts: {
      A: "Kata “semua” pada opsi “Semua lansia harus berjalan pagi setiap hari” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Berjalan pagi secara rutin cenderung membuat tubuh lebih bugar”.",
      B: "Kata “pasti” pada opsi “Lansia yang tidak berjalan pagi pasti tubuhnya lemah” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Berjalan pagi secara rutin cenderung membuat tubuh lebih bugar”.",
      C: "Kata “satu-satunya” pada opsi “Berjalan pagi adalah satu-satunya cara menjaga kebugaran” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Berjalan pagi secara rutin cenderung membuat tubuh lebih bugar”.",
      D: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Berjalan pagi secara rutin cenderung membuat tubuh lebih bugar\" — adalah kesimpulan yang paling mungkin benar.",
      E: "Kata “semua” pada opsi “Semua lansia yang berjalan pagi pasti selalu bugar” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Berjalan pagi secara rutin cenderung membuat tubuh lebih bugar”."
    },
    image: null,
    boss: null
  },
  {
    id: 80,
    code: "V9-28",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Lima toko yang mencantumkan harga dengan jelas di etalase dikunjungi lebih banyak pembeli daripada toko sejenis yang tidak mencantumkan harga. Kesimpulan yang paling mungkin benar adalah…",
    options: [
      "Mencantumkan harga dengan jelas cenderung menarik lebih banyak pembeli",
      "Toko yang tidak mencantumkan harga pasti tidak ada pembelinya",
      "Harga yang jelas adalah satu-satunya penentu ramainya toko",
      "Pembeli tidak pernah memperhatikan harga di etalase",
      "Semua toko yang mencantumkan harga pasti selalu ramai"
    ],
    k: "A",
    expOpts: {
      A: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Mencantumkan harga dengan jelas cenderung menarik lebih banyak pembeli\" — adalah kesimpulan yang paling mungkin benar.",
      B: "Kata “pasti” pada opsi “Toko yang tidak mencantumkan harga pasti tidak ada pembelinya” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Mencantumkan harga dengan jelas cenderung menarik lebih banyak pembeli”.",
      C: "Kata “satu-satunya” pada opsi “Harga yang jelas adalah satu-satunya penentu ramainya toko” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Mencantumkan harga dengan jelas cenderung menarik lebih banyak pembeli”.",
      D: "Kata “tidak pernah” pada opsi “Pembeli tidak pernah memperhatikan harga di etalase” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Mencantumkan harga dengan jelas cenderung menarik lebih banyak pembeli”.",
      E: "Kata “semua” pada opsi “Semua toko yang mencantumkan harga pasti selalu ramai” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Mencantumkan harga dengan jelas cenderung menarik lebih banyak pembeli”."
    },
    image: null,
    boss: null
  },
  {
    id: 81,
    code: "V10-01",
    cat: "Verbal",
    type: "Analitis",
    q: "Empat buku disusun di rak dari kiri ke kanan: Merah, Biru, Hijau, dan Kuning. Syaratnya: (1) Merah di ujung kiri. (2) Biru di ujung kanan. (3) Kuning tepat di sebelah kanan Hijau. (4) Hijau tidak di ujung kanan. Susunan yang memenuhi semua syarat adalah…",
    options: [
      "Merah – Hijau – Kuning – Biru",
      "Merah – Kuning – Hijau – Biru",
      "Hijau – Kuning – Merah – Biru",
      "Merah – Biru – Hijau – Kuning",
      "Kuning – Hijau – Merah – Biru"
    ],
    k: "A",
    expOpts: {
      A: "Urutan ini memenuhi semua syarat pada soal: Merah di ujung kiri; Biru di ujung kanan; Kuning tepat di sebelah kanan Hijau; Hijau tidak di ujung kanan.",
      B: "Melanggar syarat \"Kuning tepat di sebelah kanan Hijau\" — urutan ini tidak memenuhi syarat tersebut.",
      C: "Opsi “Hijau – Kuning – Merah – Biru” tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi syarat adalah “Merah – Hijau – Kuning – Biru”.",
      D: "Melanggar syarat \"Biru di ujung kanan\" — urutan ini tidak memenuhi syarat tersebut.",
      E: "Opsi “Kuning – Hijau – Merah – Biru” tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi syarat adalah “Merah – Hijau – Kuning – Biru”."
    },
    image: null,
    boss: null
  },
  {
    id: 82,
    code: "V10-02",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima karyawan piket Senin sampai Jumat: Agus, Beni, Citra, Dewi, dan Eko. Syaratnya: (1) Agus piket sebelum Beni. (2) Citra piket tepat setelah Dewi. (3) Eko piket hari Rabu. (4) Beni tidak piket hari Jumat. Urutan piket yang memenuhi semua syarat adalah…",
    options: [
      "Dewi – Citra – Eko – Agus – Beni",
      "Agus – Dewi – Citra – Eko – Beni",
      "Beni – Agus – Eko – Dewi – Citra",
      "Agus – Beni – Eko – Dewi – Citra",
      "Agus – Beni – Dewi – Citra – Eko"
    ],
    k: "D",
    expOpts: {
      A: "\"Dewi – Citra – Eko – Agus – Beni\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Agus – Beni – Eko – Dewi – Citra.",
      B: "\"Agus – Dewi – Citra – Eko – Beni\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Agus – Beni – Eko – Dewi – Citra.",
      C: "Melanggar syarat \"Agus piket sebelum Beni\" — urutan ini tidak memenuhi syarat tersebut.",
      D: "Berdasarkan syarat-syarat pada soal, Agus – Beni – Eko – Dewi – Citra adalah jawaban yang memenuhi seluruh ketentuan.",
      E: "\"Agus – Beni – Dewi – Citra – Eko\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Agus – Beni – Eko – Dewi – Citra."
    },
    image: null,
    boss: null
  },
  {
    id: 83,
    code: "V10-03",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima anak duduk berurutan: Lina, Maya, Nita, Putri, dan Rani. Syaratnya: (1) Rani di ujung kiri. (2) Nita di tengah (posisi 3). (3) Putri tidak duduk di ujung. (4) Maya tepat di sebelah kiri Lina. Urutan duduk yang memenuhi semua syarat adalah…",
    options: [
      "Rani – Putri – Nita – Lina – Maya",
      "Rani – Putri – Nita – Maya – Lina",
      "Rani – Lina – Nita – Maya – Putri",
      "Putri – Rani – Nita – Maya – Lina",
      "Rani – Maya – Nita – Lina – Putri"
    ],
    k: "B",
    expOpts: {
      A: "Melanggar syarat \"Maya tepat di sebelah kiri Lina\" — urutan ini tidak memenuhi syarat tersebut.",
      B: "Urutan ini memenuhi semua syarat pada soal: Rani di ujung kiri; Putri tidak duduk di ujung; Maya tepat di sebelah kiri Lina.",
      C: "Pada urutan “Rani – Lina – Nita – Maya – Putri”, Putri berada di ujung (posisi 5 dari 5), sehingga melanggar syarat “Putri tidak duduk di ujung”. Urutan yang memenuhi semua syarat adalah “Rani – Putri – Nita – Maya – Lina”.",
      D: "Melanggar syarat \"Rani di ujung kiri\" — urutan ini tidak memenuhi syarat tersebut.",
      E: "Pada urutan “Rani – Maya – Nita – Lina – Putri”, Putri berada di ujung (posisi 5 dari 5), sehingga melanggar syarat “Putri tidak duduk di ujung”. Urutan yang memenuhi semua syarat adalah “Rani – Putri – Nita – Maya – Lina”."
    },
    image: null,
    boss: null
  },
  {
    id: 84,
    code: "V10-04",
    cat: "Verbal",
    type: "Analitis",
    q: "Empat mata pelajaran dijadwalkan Senin sampai Kamis: Matematika, IPA, Bahasa, dan IPS. Syaratnya: (1) Matematika sebelum IPA. (2) Bahasa tepat setelah Matematika. (3) IPS hari Kamis. (4) IPA tidak hari Selasa. Jadwal yang memenuhi semua syarat adalah…",
    options: [
      "Bahasa – Matematika – IPA – IPS",
      "Matematika – IPA – Bahasa – IPS",
      "Matematika – Bahasa – IPS – IPA",
      "IPA – Matematika – Bahasa – IPS",
      "Matematika – Bahasa – IPA – IPS"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “Bahasa – Matematika – IPA – IPS” tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi syarat adalah “Matematika – Bahasa – IPA – IPS”.",
      B: "Opsi “Matematika – IPA – Bahasa – IPS” tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi syarat adalah “Matematika – Bahasa – IPA – IPS”.",
      C: "\"Matematika – Bahasa – IPS – IPA\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Matematika – Bahasa – IPA – IPS.",
      D: "Melanggar syarat \"Matematika sebelum IPA\" — urutan ini tidak memenuhi syarat tersebut.",
      E: "Berdasarkan syarat-syarat pada soal, Matematika – Bahasa – IPA – IPS adalah jawaban yang memenuhi seluruh ketentuan."
    },
    image: null,
    boss: null
  },
  {
    id: 85,
    code: "V10-05",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima peserta lomba mendapat peringkat 1 sampai 5 dari atas ke bawah: Fajar, Gilang, Hana, Indra, dan Jaka. Syaratnya: (1) Fajar di atas Gilang. (2) Hana tepat di bawah Indra. (3) Jaka peringkat 5. (4) Gilang tidak peringkat 4. Urutan peringkat yang memenuhi semua syarat adalah…",
    options: [
      "Indra – Hana – Fajar – Gilang – Jaka",
      "Fajar – Gilang – Indra – Hana – Jaka",
      "Fajar – Indra – Hana – Gilang – Jaka",
      "Indra – Fajar – Hana – Gilang – Jaka",
      "Gilang – Fajar – Indra – Hana – Jaka"
    ],
    k: "B",
    expOpts: {
      A: "\"Indra – Hana – Fajar – Gilang – Jaka\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar – Gilang – Indra – Hana – Jaka.",
      B: "Berdasarkan syarat-syarat pada soal, Fajar – Gilang – Indra – Hana – Jaka adalah jawaban yang memenuhi seluruh ketentuan.",
      C: "\"Fajar – Indra – Hana – Gilang – Jaka\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar – Gilang – Indra – Hana – Jaka.",
      D: "\"Indra – Fajar – Hana – Gilang – Jaka\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar – Gilang – Indra – Hana – Jaka.",
      E: "\"Gilang – Fajar – Indra – Hana – Jaka\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar – Gilang – Indra – Hana – Jaka."
    },
    image: null,
    boss: null
  },
  {
    id: 86,
    code: "V10-06",
    cat: "Verbal",
    type: "Analitis",
    q: "Enam siswa: Adi, Budi, Cici, Dedi, Eni, dan Fajar dibagi menjadi dua kelompok (Kelompok 1 dan Kelompok 2), masing-masing 3 orang. Syaratnya: (1) Adi dan Budi tidak satu kelompok. (2) Cici satu kelompok dengan Dedi. (3) Eni satu kelompok dengan Fajar. (4) Adi satu kelompok dengan Cici. Pembagian kelompok yang memenuhi semua syarat adalah…",
    options: [
      "Kelompok 1: Adi, Budi, Cici – Kelompok 2: Dedi, Eni, Fajar",
      "Kelompok 1: Adi, Cici, Dedi – Kelompok 2: Budi, Eni, Fajar",
      "Kelompok 1: Adi, Eni, Fajar – Kelompok 2: Budi, Cici, Dedi",
      "Kelompok 1: Budi, Cici, Dedi – Kelompok 2: Adi, Eni, Fajar",
      "Kelompok 1: Cici, Dedi, Eni – Kelompok 2: Adi, Budi, Fajar"
    ],
    k: "B",
    expOpts: {
      A: "\"Kelompok 1: Adi, Budi, Cici – Kelompok 2: Dedi, Eni, Fajar\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Kelompok 1: Adi, Cici, Dedi – Kelompok 2: Budi, Eni, Fajar.",
      B: "Berdasarkan syarat-syarat pada soal, Kelompok 1: Adi, Cici, Dedi – Kelompok 2: Budi, Eni, Fajar adalah jawaban yang memenuhi seluruh ketentuan.",
      C: "\"Kelompok 1: Adi, Eni, Fajar – Kelompok 2: Budi, Cici, Dedi\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Kelompok 1: Adi, Cici, Dedi – Kelompok 2: Budi, Eni, Fajar.",
      D: "\"Kelompok 1: Budi, Cici, Dedi – Kelompok 2: Adi, Eni, Fajar\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Kelompok 1: Adi, Cici, Dedi – Kelompok 2: Budi, Eni, Fajar.",
      E: "\"Kelompok 1: Cici, Dedi, Eni – Kelompok 2: Adi, Budi, Fajar\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Kelompok 1: Adi, Cici, Dedi – Kelompok 2: Budi, Eni, Fajar."
    },
    image: null,
    boss: null
  },
  {
    id: 87,
    code: "V10-07",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima buku: Sejarah, Matematika, Bahasa, IPA, dan IPS dimasukkan ke dua rak: Rak A (3 buku) dan Rak B (2 buku). Syaratnya: (1) Sejarah dan Matematika satu rak. (2) Bahasa tidak satu rak dengan IPA. (3) IPS di Rak B. (4) Bahasa di Rak A. Penempatan yang memenuhi semua syarat adalah…",
    options: [
      "Rak A: Sejarah, Matematika, IPA – Rak B: Bahasa, IPS",
      "Rak A: Sejarah, Matematika, Bahasa – Rak B: IPS, IPA",
      "Rak A: Sejarah, Bahasa, IPS – Rak B: Matematika, IPA",
      "Rak A: Matematika, Bahasa, IPA – Rak B: Sejarah, IPS",
      "Rak A: Sejarah, Matematika, IPS – Rak B: Bahasa, IPA"
    ],
    k: "B",
    expOpts: {
      A: "\"Rak A: Sejarah, Matematika, IPA – Rak B: Bahasa, IPS\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Rak A: Sejarah, Matematika, Bahasa – Rak B: IPS, IPA.",
      B: "Berdasarkan syarat-syarat pada soal, Rak A: Sejarah, Matematika, Bahasa – Rak B: IPS, IPA adalah jawaban yang memenuhi seluruh ketentuan.",
      C: "\"Rak A: Sejarah, Bahasa, IPS – Rak B: Matematika, IPA\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Rak A: Sejarah, Matematika, Bahasa – Rak B: IPS, IPA.",
      D: "\"Rak A: Matematika, Bahasa, IPA – Rak B: Sejarah, IPS\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Rak A: Sejarah, Matematika, Bahasa – Rak B: IPS, IPA.",
      E: "\"Rak A: Sejarah, Matematika, IPS – Rak B: Bahasa, IPA\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Rak A: Sejarah, Matematika, Bahasa – Rak B: IPS, IPA."
    },
    image: null,
    boss: null
  },
  {
    id: 88,
    code: "V10-08",
    cat: "Verbal",
    type: "Analitis",
    q: "Enam karyawan: Gita, Hadi, Intan, Joko, Kiki, dan Lina dibagi menjadi dua tim (Tim Pagi dan Tim Sore), masing-masing 3 orang. Syaratnya: (1) Gita dan Hadi tidak satu tim. (2) Intan satu tim dengan Hadi. (3) Kiki satu tim dengan Gita. Pembagian tim yang memenuhi semua syarat adalah…",
    options: [
      "Tim Pagi: Gita, Kiki, Hadi – Tim Sore: Intan, Joko, Lina",
      "Tim Pagi: Gita, Hadi, Lina – Tim Sore: Intan, Joko, Kiki",
      "Tim Pagi: Gita, Kiki, Lina – Tim Sore: Hadi, Intan, Joko",
      "Tim Pagi: Gita, Kiki, Intan – Tim Sore: Hadi, Joko, Lina",
      "Tim Pagi: Kiki, Lina, Joko – Tim Sore: Gita, Hadi, Intan"
    ],
    k: "C",
    expOpts: {
      A: "\"Tim Pagi: Gita, Kiki, Hadi – Tim Sore: Intan, Joko, Lina\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Tim Pagi: Gita, Kiki, Lina – Tim Sore: Hadi, Intan, Joko.",
      B: "\"Tim Pagi: Gita, Hadi, Lina – Tim Sore: Intan, Joko, Kiki\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Tim Pagi: Gita, Kiki, Lina – Tim Sore: Hadi, Intan, Joko.",
      C: "Berdasarkan syarat-syarat pada soal, Tim Pagi: Gita, Kiki, Lina – Tim Sore: Hadi, Intan, Joko adalah jawaban yang memenuhi seluruh ketentuan.",
      D: "\"Tim Pagi: Gita, Kiki, Intan – Tim Sore: Hadi, Joko, Lina\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Tim Pagi: Gita, Kiki, Lina – Tim Sore: Hadi, Intan, Joko.",
      E: "\"Tim Pagi: Kiki, Lina, Joko – Tim Sore: Gita, Hadi, Intan\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Tim Pagi: Gita, Kiki, Lina – Tim Sore: Hadi, Intan, Joko."
    },
    image: null,
    boss: null
  },
  {
    id: 89,
    code: "V10-09",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima anak duduk berurutan: Sari, Tono, Udin, Vera, dan Wawan. Syaratnya: (1) Sari di ujung kiri. (2) Sari duduk di sebelah Tono. (3) Vera tidak duduk di ujung. (4) Vera tepat di sebelah kiri Udin. (5) Udin duduk di antara Tono dan Wawan. (6) Wawan di ujung kanan. Urutan duduk yang memenuhi semua syarat adalah…",
    options: [
      "Tono – Sari – Udin – Vera – Wawan",
      "Vera – Sari – Tono – Udin – Wawan",
      "Sari – Tono – Udin – Vera – Wawan",
      "Tono – Vera – Udin – Sari – Wawan",
      "Sari – Tono – Vera – Udin – Wawan"
    ],
    k: "E",
    expOpts: {
      A: "Urutan “Tono – Sari – Udin – Vera – Wawan” tidak memenuhi syarat-syarat pada soal; urutan yang memenuhi semua syarat adalah “Sari – Tono – Vera – Udin – Wawan”.",
      B: "Pada urutan “Vera – Sari – Tono – Udin – Wawan”, Vera berada di ujung (posisi 1 dari 5), sehingga melanggar syarat “Vera tidak duduk di ujung”. Urutan yang memenuhi semua syarat adalah “Sari – Tono – Vera – Udin – Wawan”.",
      C: "Melanggar syarat \"Vera tepat di sebelah kiri Udin\" — urutan ini tidak memenuhi syarat tersebut.",
      D: "Pada urutan “Tono – Vera – Udin – Sari – Wawan”, Sari tidak duduk di sebelah Tono (posisinya 4, sedangkan Tono di posisi 1), sehingga melanggar syarat “Sari duduk di sebelah Tono”. Urutan yang memenuhi semua syarat adalah “Sari – Tono – Vera – Udin – Wawan”.",
      E: "Urutan ini memenuhi semua syarat pada soal: Sari di ujung kiri; Sari duduk di sebelah Tono; Vera tidak duduk di ujung; Vera tepat di sebelah kiri Udin; Udin duduk di antara Tono dan Wawan; Wawan di ujung kanan."
    },
    image: null,
    boss: null
  },
  {
    id: 90,
    code: "V10-10",
    cat: "Verbal",
    type: "Analitis",
    q: "Empat pelari: Dimas, Eko, Fajar, dan Gilang mendapat peringkat 1 sampai 4 (1 = tercepat). Syaratnya: (1) Dimas di atas Eko. (2) Fajar tepat di bawah Gilang. (3) Eko peringkat 4. (4) Gilang tidak peringkat 1. Urutan peringkat yang memenuhi semua syarat adalah…",
    options: [
      "Gilang – Fajar – Dimas – Eko",
      "Dimas – Fajar – Gilang – Eko",
      "Eko – Dimas – Gilang – Fajar",
      "Dimas – Gilang – Fajar – Eko",
      "Gilang – Dimas – Fajar – Eko"
    ],
    k: "D",
    expOpts: {
      A: "\"Gilang – Fajar – Dimas – Eko\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Dimas – Gilang – Fajar – Eko.",
      B: "\"Dimas – Fajar – Gilang – Eko\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Dimas – Gilang – Fajar – Eko.",
      C: "\"Eko – Dimas – Gilang – Fajar\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Dimas – Gilang – Fajar – Eko.",
      D: "Berdasarkan syarat-syarat pada soal, Dimas – Gilang – Fajar – Eko adalah jawaban yang memenuhi seluruh ketentuan.",
      E: "\"Gilang – Dimas – Fajar – Eko\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Dimas – Gilang – Fajar – Eko."
    },
    image: null,
    boss: null
  },
  {
    id: 91,
    code: "V10-11",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima orang duduk berurutan: Yoga, Zaki, Umar, Vina, dan Wulan. Syaratnya: (1) Yoga duduk di ujung kiri. (2) Vina duduk di posisi tengah (posisi 3). (3) Zaki tepat di sebelah kanan Yoga. (4) Umar duduk di antara Vina dan Wulan. (5) Wulan duduk di ujung kanan. Urutan duduk yang memenuhi semua syarat adalah…",
    options: [
      "Yoga – Zaki – Vina – Wulan – Umar",
      "Yoga – Zaki – Vina – Umar – Wulan",
      "Zaki – Yoga – Vina – Umar – Wulan",
      "Yoga – Vina – Zaki – Umar – Wulan",
      "Yoga – Zaki – Umar – Vina – Wulan"
    ],
    k: "B",
    expOpts: {
      A: "Pada urutan “Yoga – Zaki – Vina – Wulan – Umar”, Umar tidak berada di antara Vina dan Wulan (posisinya 5, sedangkan Vina di posisi 3 dan Wulan di posisi 4), sehingga melanggar syarat “Umar duduk di antara Vina dan Wulan”. Urutan yang memenuhi semua syarat adalah “Yoga – Zaki – Vina – Umar – Wulan”.",
      B: "Urutan ini memenuhi semua syarat pada soal: Yoga duduk di ujung kiri; Zaki tepat di sebelah kanan Yoga; Umar duduk di antara Vina dan Wulan; Wulan duduk di ujung kanan.",
      C: "Melanggar syarat \"Yoga duduk di ujung kiri\" — urutan ini tidak memenuhi syarat tersebut.",
      D: "Melanggar syarat \"Zaki tepat di sebelah kanan Yoga\" — urutan ini tidak memenuhi syarat tersebut.",
      E: "Pada urutan “Yoga – Zaki – Umar – Vina – Wulan”, Umar tidak berada di antara Vina dan Wulan (posisinya 3, sedangkan Vina di posisi 4 dan Wulan di posisi 5), sehingga melanggar syarat “Umar duduk di antara Vina dan Wulan”. Urutan yang memenuhi semua syarat adalah “Yoga – Zaki – Vina – Umar – Wulan”."
    },
    image: null,
    boss: null
  },
  {
    id: 92,
    code: "V10-12",
    cat: "Verbal",
    type: "Analitis",
    q: "Enam orang duduk berurutan: Kania, Luki, Nadia, Oki, Putra, dan Tania. Syaratnya: (1) Oki duduk di ujung kiri. (2) Tania duduk di ujung kanan. (3) Kania duduk di posisi 3. (4) Nadia tepat di sebelah kiri Kania. (5) Putra tepat di sebelah kanan Kania. (6) Luki duduk di antara Putra dan Tania. Urutan duduk yang memenuhi semua syarat adalah…",
    options: [
      "Oki – Nadia – Kania – Luki – Putra – Tania",
      "Nadia – Oki – Kania – Putra – Luki – Tania",
      "Oki – Nadia – Kania – Putra – Luki – Tania",
      "Oki – Putra – Kania – Nadia – Luki – Tania",
      "Oki – Nadia – Kania – Putra – Tania – Luki"
    ],
    k: "C",
    expOpts: {
      A: "Melanggar syarat \"Putra tepat di sebelah kanan Kania\" — urutan ini tidak memenuhi syarat tersebut.",
      B: "Melanggar syarat \"Oki duduk di ujung kiri\" — urutan ini tidak memenuhi syarat tersebut.",
      C: "Urutan ini memenuhi semua syarat pada soal: Oki duduk di ujung kiri; Tania duduk di ujung kanan; Kania duduk di posisi 3; Nadia tepat di sebelah kiri Kania; Putra tepat di sebelah kanan Kania; Luki duduk di antara Putra dan Tania.",
      D: "Melanggar syarat \"Nadia tepat di sebelah kiri Kania\" — urutan ini tidak memenuhi syarat tersebut.",
      E: "Melanggar syarat \"Tania duduk di ujung kanan\" — urutan ini tidak memenuhi syarat tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 93,
    code: "V10-13",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima karyawan piket Senin sampai Jumat: Hendra, Irfan, Kartika, Lestari, dan Mahmud. Syaratnya: (1) Mahmud piket hari Jumat. (2) Irfan piket tepat setelah Hendra. (3) Kartika piket sebelum Lestari. (4) Lestari tidak piket hari Selasa. (5) Hendra tidak piket hari Senin. Urutan piket yang memenuhi semua syarat adalah…",
    options: [
      "Hendra – Irfan – Kartika – Lestari – Mahmud",
      "Kartika – Lestari – Hendra – Irfan – Mahmud",
      "Kartika – Hendra – Irfan – Lestari – Mahmud",
      "Irfan – Hendra – Kartika – Lestari – Mahmud",
      "Kartika – Hendra – Lestari – Irfan – Mahmud"
    ],
    k: "C",
    expOpts: {
      A: "\"Hendra – Irfan – Kartika – Lestari – Mahmud\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Kartika – Hendra – Irfan – Lestari – Mahmud.",
      B: "\"Kartika – Lestari – Hendra – Irfan – Mahmud\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Kartika – Hendra – Irfan – Lestari – Mahmud.",
      C: "Berdasarkan syarat-syarat pada soal, Kartika – Hendra – Irfan – Lestari – Mahmud adalah jawaban yang memenuhi seluruh ketentuan.",
      D: "Pada urutan “Irfan – Hendra – Kartika – Lestari – Mahmud”, Irfan tidak piket tepat setelah Hendra (posisinya 1, sedangkan Hendra di posisi 2), sehingga melanggar syarat “Irfan piket tepat setelah Hendra”. Urutan yang memenuhi semua syarat adalah “Kartika – Hendra – Irfan – Lestari – Mahmud”.",
      E: "Pada urutan “Kartika – Hendra – Lestari – Irfan – Mahmud”, Irfan tidak piket tepat setelah Hendra (posisinya 4, sedangkan Hendra di posisi 2), sehingga melanggar syarat “Irfan piket tepat setelah Hendra”. Urutan yang memenuhi semua syarat adalah “Kartika – Hendra – Irfan – Lestari – Mahmud”."
    },
    image: null,
    boss: null
  },
  {
    id: 94,
    code: "V10-14",
    cat: "Verbal",
    type: "Analitis",
    q: "Empat mata pelajaran dijadwalkan Senin sampai Kamis: Fisika, Kimia, Biologi, dan Sejarah. Syaratnya: (1) Sejarah hari Kamis. (2) Fisika sebelum Kimia. (3) Biologi tepat setelah Fisika. (4) Kimia tidak hari Selasa. Jadwal yang memenuhi semua syarat adalah…",
    options: [
      "Fisika – Biologi – Kimia – Sejarah",
      "Fisika – Kimia – Biologi – Sejarah",
      "Biologi – Fisika – Kimia – Sejarah",
      "Kimia – Fisika – Biologi – Sejarah",
      "Fisika – Biologi – Sejarah – Kimia"
    ],
    k: "A",
    expOpts: {
      A: "Berdasarkan syarat-syarat pada soal, Fisika – Biologi – Kimia – Sejarah adalah jawaban yang memenuhi seluruh ketentuan.",
      B: "Opsi “Fisika – Kimia – Biologi – Sejarah” tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi syarat adalah “Fisika – Biologi – Kimia – Sejarah”.",
      C: "Opsi “Biologi – Fisika – Kimia – Sejarah” tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi syarat adalah “Fisika – Biologi – Kimia – Sejarah”.",
      D: "Melanggar syarat \"Fisika sebelum Kimia\" — urutan ini tidak memenuhi syarat tersebut.",
      E: "\"Fisika – Biologi – Sejarah – Kimia\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fisika – Biologi – Kimia – Sejarah."
    },
    image: null,
    boss: null
  },
  {
    id: 95,
    code: "V10-15",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima karyawan piket perpustakaan Senin sampai Jumat: Nando, Olga, Prasetyo, Ratna, dan Yuni. Syaratnya: (1) Ratna piket hari Rabu. (2) Olga piket tepat sebelum Prasetyo. (3) Nando piket setelah Yuni. (4) Yuni tidak piket hari Senin. (5) Prasetyo tidak piket hari Jumat. Urutan piket yang memenuhi semua syarat adalah…",
    options: [
      "Yuni – Nando – Ratna – Olga – Prasetyo",
      "Olga – Prasetyo – Ratna – Yuni – Nando",
      "Olga – Prasetyo – Ratna – Nando – Yuni",
      "Prasetyo – Olga – Ratna – Yuni – Nando",
      "Olga – Ratna – Prasetyo – Yuni – Nando"
    ],
    k: "B",
    expOpts: {
      A: "\"Yuni – Nando – Ratna – Olga – Prasetyo\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Olga – Prasetyo – Ratna – Yuni – Nando.",
      B: "Berdasarkan syarat-syarat pada soal, Olga – Prasetyo – Ratna – Yuni – Nando adalah jawaban yang memenuhi seluruh ketentuan.",
      C: "Melanggar syarat \"Nando piket setelah Yuni\" — urutan ini tidak memenuhi syarat tersebut.",
      D: "Pada urutan “Prasetyo – Olga – Ratna – Yuni – Nando”, Olga piket setelah Prasetyo, padahal harus sebelum Prasetyo, sehingga melanggar syarat “Olga piket tepat sebelum Prasetyo”. Urutan yang memenuhi semua syarat adalah “Olga – Prasetyo – Ratna – Yuni – Nando”.",
      E: "Pada urutan “Olga – Ratna – Prasetyo – Yuni – Nando”, Ratna berada di posisi 2 (hari Selasa), bukan hari Rabu, sehingga melanggar syarat “Ratna piket hari Rabu”. Urutan yang memenuhi semua syarat adalah “Olga – Prasetyo – Ratna – Yuni – Nando”."
    },
    image: null,
    boss: null
  },
  {
    id: 96,
    code: "V10-16",
    cat: "Verbal",
    type: "Analitis",
    q: "Enam siswa: Alya, Bagas, Citra, Eka, Farid, dan Indah dibagi menjadi dua kelompok (Kelompok 1 dan Kelompok 2), masing-masing 3 orang. Syaratnya: (1) Alya dan Bagas tidak satu kelompok. (2) Citra satu kelompok dengan Eka. (3) Farid satu kelompok dengan Indah. (4) Alya satu kelompok dengan Citra. Pembagian kelompok yang memenuhi semua syarat adalah…",
    options: [
      "Kelompok 1: Alya, Bagas, Citra – Kelompok 2: Eka, Farid, Indah",
      "Kelompok 1: Alya, Citra, Farid – Kelompok 2: Bagas, Eka, Indah",
      "Kelompok 1: Bagas, Citra, Eka – Kelompok 2: Alya, Farid, Indah",
      "Kelompok 1: Alya, Citra, Eka – Kelompok 2: Bagas, Farid, Indah",
      "Kelompok 1: Alya, Eka, Indah – Kelompok 2: Bagas, Citra, Farid"
    ],
    k: "D",
    expOpts: {
      A: "\"Kelompok 1: Alya, Bagas, Citra – Kelompok 2: Eka, Farid, Indah\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Kelompok 1: Alya, Citra, Eka – Kelompok 2: Bagas, Farid, Indah.",
      B: "\"Kelompok 1: Alya, Citra, Farid – Kelompok 2: Bagas, Eka, Indah\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Kelompok 1: Alya, Citra, Eka – Kelompok 2: Bagas, Farid, Indah.",
      C: "\"Kelompok 1: Bagas, Citra, Eka – Kelompok 2: Alya, Farid, Indah\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Kelompok 1: Alya, Citra, Eka – Kelompok 2: Bagas, Farid, Indah.",
      D: "Berdasarkan syarat-syarat pada soal, Kelompok 1: Alya, Citra, Eka – Kelompok 2: Bagas, Farid, Indah adalah jawaban yang memenuhi seluruh ketentuan.",
      E: "\"Kelompok 1: Alya, Eka, Indah – Kelompok 2: Bagas, Citra, Farid\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Kelompok 1: Alya, Citra, Eka – Kelompok 2: Bagas, Farid, Indah."
    },
    image: null,
    boss: null
  },
  {
    id: 97,
    code: "V10-17",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima alat tulis: Gunting, Lem, Penggaris, Pensil, dan Spidol dimasukkan ke dua laci: Laci A (3 alat) dan Laci B (2 alat). Syaratnya: (1) Gunting dan Lem satu laci. (2) Pensil tidak satu laci dengan Spidol. (3) Penggaris di Laci B. (4) Pensil di Laci A. Penempatan yang memenuhi semua syarat adalah…",
    options: [
      "Laci A: Gunting, Lem, Penggaris – Laci B: Pensil, Spidol",
      "Laci A: Gunting, Pensil, Spidol – Laci B: Lem, Penggaris",
      "Laci A: Gunting, Lem, Pensil – Laci B: Penggaris, Spidol",
      "Laci A: Lem, Pensil, Penggaris – Laci B: Gunting, Spidol",
      "Laci A: Gunting, Lem, Spidol – Laci B: Pensil, Penggaris"
    ],
    k: "C",
    expOpts: {
      A: "\"Laci A: Gunting, Lem, Penggaris – Laci B: Pensil, Spidol\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Laci A: Gunting, Lem, Pensil – Laci B: Penggaris, Spidol.",
      B: "\"Laci A: Gunting, Pensil, Spidol – Laci B: Lem, Penggaris\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Laci A: Gunting, Lem, Pensil – Laci B: Penggaris, Spidol.",
      C: "Berdasarkan syarat-syarat pada soal, Laci A: Gunting, Lem, Pensil – Laci B: Penggaris, Spidol adalah jawaban yang memenuhi seluruh ketentuan.",
      D: "\"Laci A: Lem, Pensil, Penggaris – Laci B: Gunting, Spidol\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Laci A: Gunting, Lem, Pensil – Laci B: Penggaris, Spidol.",
      E: "\"Laci A: Gunting, Lem, Spidol – Laci B: Pensil, Penggaris\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Laci A: Gunting, Lem, Pensil – Laci B: Penggaris, Spidol."
    },
    image: null,
    boss: null
  },
  {
    id: 98,
    code: "V10-18",
    cat: "Verbal",
    type: "Analitis",
    q: "Enam pegawai: Bambang, Ratih, Arif, Rizal, Tari, dan Nia dibagi menjadi dua regu (Regu 1 dan Regu 2), masing-masing 3 orang. Syaratnya: (1) Bambang dan Ratih tidak satu regu. (2) Arif satu regu dengan Rizal. (3) Tari satu regu dengan Bambang. (4) Nia satu regu dengan Bambang. Pembagian regu yang memenuhi semua syarat adalah…",
    options: [
      "Regu 1: Bambang, Ratih, Tari – Regu 2: Arif, Rizal, Nia",
      "Regu 1: Bambang, Tari, Arif – Regu 2: Ratih, Rizal, Nia",
      "Regu 1: Ratih, Arif, Rizal – Regu 2: Bambang, Tari, Nia",
      "Regu 1: Bambang, Tari, Rizal – Regu 2: Ratih, Arif, Nia",
      "Regu 1: Bambang, Nia, Arif – Regu 2: Ratih, Rizal, Tari"
    ],
    k: "C",
    expOpts: {
      A: "\"Regu 1: Bambang, Ratih, Tari – Regu 2: Arif, Rizal, Nia\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Regu 1: Ratih, Arif, Rizal – Regu 2: Bambang, Tari, Nia.",
      B: "\"Regu 1: Bambang, Tari, Arif – Regu 2: Ratih, Rizal, Nia\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Regu 1: Ratih, Arif, Rizal – Regu 2: Bambang, Tari, Nia.",
      C: "Berdasarkan syarat-syarat pada soal, Regu 1: Ratih, Arif, Rizal – Regu 2: Bambang, Tari, Nia adalah jawaban yang memenuhi seluruh ketentuan.",
      D: "\"Regu 1: Bambang, Tari, Rizal – Regu 2: Ratih, Arif, Nia\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Regu 1: Ratih, Arif, Rizal – Regu 2: Bambang, Tari, Nia.",
      E: "\"Regu 1: Bambang, Nia, Arif – Regu 2: Ratih, Rizal, Tari\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Regu 1: Ratih, Arif, Rizal – Regu 2: Bambang, Tari, Nia."
    },
    image: null,
    boss: null
  },
  {
    id: 99,
    code: "V10-19",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima peserta lomba menyanyi mendapat peringkat 1 sampai 5 (1 = terbaik): Anisa, Bella, Citra, Dina, dan Elsa. Syaratnya: (1) Anisa di atas Bella. (2) Citra tepat di bawah Dina. (3) Elsa peringkat 5. (4) Bella tidak peringkat 4. Urutan peringkat yang memenuhi semua syarat adalah…",
    options: [
      "Dina – Citra – Anisa – Bella – Elsa",
      "Anisa – Dina – Citra – Bella – Elsa",
      "Bella – Anisa – Dina – Citra – Elsa",
      "Anisa – Bella – Dina – Citra – Elsa",
      "Anisa – Bella – Citra – Dina – Elsa"
    ],
    k: "D",
    expOpts: {
      A: "\"Dina – Citra – Anisa – Bella – Elsa\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Anisa – Bella – Dina – Citra – Elsa.",
      B: "\"Anisa – Dina – Citra – Bella – Elsa\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Anisa – Bella – Dina – Citra – Elsa.",
      C: "\"Bella – Anisa – Dina – Citra – Elsa\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Anisa – Bella – Dina – Citra – Elsa.",
      D: "Berdasarkan syarat-syarat pada soal, Anisa – Bella – Dina – Citra – Elsa adalah jawaban yang memenuhi seluruh ketentuan.",
      E: "\"Anisa – Bella – Citra – Dina – Elsa\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Anisa – Bella – Dina – Citra – Elsa."
    },
    image: null,
    boss: null
  },
  {
    id: 100,
    code: "V10-20",
    cat: "Verbal",
    type: "Analitis",
    q: "Empat siswa mendapat peringkat 1 sampai 4 berdasarkan nilai ujian (1 = tertinggi): Pramudya, Qori, Rendra, dan Salsa. Syaratnya: (1) Pramudya di atas Qori. (2) Rendra tepat di bawah Salsa. (3) Qori peringkat 4. (4) Salsa tidak peringkat 1. Urutan peringkat yang memenuhi semua syarat adalah…",
    options: [
      "Salsa – Rendra – Pramudya – Qori",
      "Pramudya – Salsa – Rendra – Qori",
      "Pramudya – Rendra – Salsa – Qori",
      "Qori – Pramudya – Salsa – Rendra",
      "Pramudya – Salsa – Qori – Rendra"
    ],
    k: "B",
    expOpts: {
      A: "\"Salsa – Rendra – Pramudya – Qori\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Pramudya – Salsa – Rendra – Qori.",
      B: "Berdasarkan syarat-syarat pada soal, Pramudya – Salsa – Rendra – Qori adalah jawaban yang memenuhi seluruh ketentuan.",
      C: "\"Pramudya – Rendra – Salsa – Qori\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Pramudya – Salsa – Rendra – Qori.",
      D: "\"Qori – Pramudya – Salsa – Rendra\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Pramudya – Salsa – Rendra – Qori.",
      E: "\"Pramudya – Salsa – Qori – Rendra\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Pramudya – Salsa – Rendra – Qori."
    },
    image: null,
    boss: null
  },
  {
    id: 101,
    code: "V10-21",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima tim sepak bola mendapat peringkat 1 sampai 5 di klasemen (1 = teratas): Elang, Garuda, Harimau, Kancil, dan Macan. Syaratnya: (1) Garuda di atas Harimau. (2) Kancil tepat di bawah Elang. (3) Macan peringkat 5. (4) Harimau tidak peringkat 4. Urutan peringkat yang memenuhi semua syarat adalah…",
    options: [
      "Garuda – Harimau – Elang – Kancil – Macan",
      "Elang – Kancil – Garuda – Harimau – Macan",
      "Garuda – Elang – Kancil – Harimau – Macan",
      "Harimau – Garuda – Elang – Kancil – Macan",
      "Garuda – Harimau – Kancil – Elang – Macan"
    ],
    k: "A",
    expOpts: {
      A: "Berdasarkan syarat-syarat pada soal, Garuda – Harimau – Elang – Kancil – Macan adalah jawaban yang memenuhi seluruh ketentuan.",
      B: "\"Elang – Kancil – Garuda – Harimau – Macan\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Garuda – Harimau – Elang – Kancil – Macan.",
      C: "\"Garuda – Elang – Kancil – Harimau – Macan\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Garuda – Harimau – Elang – Kancil – Macan.",
      D: "\"Harimau – Garuda – Elang – Kancil – Macan\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Garuda – Harimau – Elang – Kancil – Macan.",
      E: "\"Garuda – Harimau – Kancil – Elang – Macan\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Garuda – Harimau – Elang – Kancil – Macan."
    },
    image: null,
    boss: null
  },
  {
    id: 102,
    code: "V10-22",
    cat: "Verbal",
    type: "Analitis",
    q: "Empat karyawan mendapat peringkat 1 sampai 4 berdasarkan kinerja (1 = terbaik): Ayu, Candra, Farah, dan Galih. Syaratnya: (1) Ayu di atas Candra. (2) Farah tepat di bawah Galih. (3) Candra peringkat 4. (4) Galih tidak peringkat 1. Urutan peringkat yang memenuhi semua syarat adalah…",
    options: [
      "Galih – Farah – Ayu – Candra",
      "Ayu – Farah – Galih – Candra",
      "Ayu – Galih – Farah – Candra",
      "Ayu – Galih – Candra – Farah",
      "Candra – Ayu – Galih – Farah"
    ],
    k: "C",
    expOpts: {
      A: "\"Galih – Farah – Ayu – Candra\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Ayu – Galih – Farah – Candra.",
      B: "\"Ayu – Farah – Galih – Candra\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Ayu – Galih – Farah – Candra.",
      C: "Berdasarkan syarat-syarat pada soal, Ayu – Galih – Farah – Candra adalah jawaban yang memenuhi seluruh ketentuan.",
      D: "\"Ayu – Galih – Candra – Farah\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Ayu – Galih – Farah – Candra.",
      E: "\"Candra – Ayu – Galih – Farah\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Ayu – Galih – Farah – Candra."
    },
    image: null,
    boss: null
  },
  {
    id: 109,
    code: "N1-01",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 2031² − 2030² adalah…",
    options: [
      "8122",
      "4061",
      "2031",
      "2030",
      "4062"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 4061; 8122 lebih besar 4061 dari hasil yang benar.",
      B: "Dihitung dari soal, hasilnya adalah 4061.",
      C: "Hasil yang benar adalah 4061; 2031 lebih kecil 2030 dari hasil yang benar.",
      D: "Hasil yang benar adalah 4061; 2030 lebih kecil 2031 dari hasil yang benar.",
      E: "Hasil yang benar adalah 4061; 4062 lebih besar 1 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 110,
    code: "N1-02",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 0,5 × 64 + ¼ × 36 adalah…",
    options: [
      "40",
      "38",
      "44",
      "41",
      "36"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 41; 40 lebih kecil 1 dari hasil yang benar.",
      B: "Hasil yang benar adalah 41; 38 lebih kecil 3 dari hasil yang benar.",
      C: "Hasil yang benar adalah 41; 44 lebih besar 3 dari hasil yang benar.",
      D: "Dihitung dari soal, hasilnya adalah 41.",
      E: "Hasil yang benar adalah 41; 36 lebih kecil 5 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 111,
    code: "N1-03",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Sebuah jaket seharga Rp180.000 diberi diskon 15%. Berapa harga jaket setelah diskon?",
    options: [
      "Rp156.000",
      "Rp147.000",
      "Rp153.000",
      "Rp162.000",
      "Rp150.000"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 153000; 156000 lebih besar 3000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 153000; 147000 lebih kecil 6000 dari hasil yang benar.",
      C: "Harga setelah diskon 15% adalah Rp180.000 − Rp27.000 = Rp153.000.",
      D: "Hasil yang benar adalah 153000; 162000 lebih besar 9000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 153000; 150000 lebih kecil 3000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 112,
    code: "N1-04",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari ⅜ × 96 + 0,125 × 64 adalah…",
    options: [
      "48",
      "42",
      "40",
      "46",
      "44"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 44; 48 lebih besar 4 dari hasil yang benar.",
      B: "Hasil yang benar adalah 44; 42 lebih kecil 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 44; 40 lebih kecil 4 dari hasil yang benar.",
      D: "Hasil yang benar adalah 44; 46 lebih besar 2 dari hasil yang benar.",
      E: "Dihitung dari soal, hasilnya adalah 44."
    },
    image: null,
    boss: null
  },
  {
    id: 113,
    code: "N1-05",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 75% dari 240 dikurangi 20% dari 150 adalah…",
    options: [
      "165",
      "140",
      "120",
      "150",
      "135"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 150; 165 lebih besar 15 dari hasil yang benar.",
      B: "Hasil yang benar adalah 150; 140 lebih kecil 10 dari hasil yang benar.",
      C: "Hasil yang benar adalah 150; 120 lebih kecil 30 dari hasil yang benar.",
      D: "Dihitung dari soal, hasil yang benar adalah 150.",
      E: "Hasil yang benar adalah 150; 135 lebih kecil 15 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 114,
    code: "N1-06",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 305² − 304² adalah…",
    options: [
      "304",
      "609",
      "1218",
      "305",
      "610"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 609; 304 lebih kecil 305 dari hasil yang benar.",
      B: "Dihitung dari soal, hasilnya adalah 609.",
      C: "Hasil yang benar adalah 609; 1218 lebih besar 609 dari hasil yang benar.",
      D: "Hasil yang benar adalah 609; 305 lebih kecil 304 dari hasil yang benar.",
      E: "Hasil yang benar adalah 609; 610 lebih besar 1 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 115,
    code: "N1-07",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Sepasang sepatu seharga Rp400.000 diberi diskon 25%. Berapa harga sepatu setelah diskon?",
    options: [
      "Rp350.000",
      "Rp375.000",
      "Rp320.000",
      "Rp280.000",
      "Rp300.000"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 300000; 350000 lebih besar 50000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 300000; 375000 lebih besar 75000 dari hasil yang benar.",
      C: "Hasil yang benar adalah 300000; 320000 lebih besar 20000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 300000; 280000 lebih kecil 20000 dari hasil yang benar.",
      E: "Harga setelah diskon 25% adalah Rp400.000 − Rp100.000 = Rp300.000."
    },
    image: null,
    boss: null
  },
  {
    id: 116,
    code: "N1-08",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 12 + 8 × 3 − 20 ÷ 4 adalah…",
    options: [
      "35",
      "25",
      "31",
      "40",
      "28"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 31; 35 lebih besar 4 dari hasil yang benar.",
      B: "Hasil yang benar adalah 31; 25 lebih kecil 6 dari hasil yang benar.",
      C: "Dihitung dari soal, hasilnya adalah 31.",
      D: "Hasil yang benar adalah 31; 40 lebih besar 9 dari hasil yang benar.",
      E: "Hasil yang benar adalah 31; 28 lebih kecil 3 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 117,
    code: "N1-09",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari (48 ÷ 6 + 5) × 3 adalah…",
    options: [
      "45",
      "33",
      "42",
      "36",
      "39"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 39; 45 lebih besar 6 dari hasil yang benar.",
      B: "Hasil yang benar adalah 39; 33 lebih kecil 6 dari hasil yang benar.",
      C: "Hasil yang benar adalah 39; 42 lebih besar 3 dari hasil yang benar.",
      D: "Hasil yang benar adalah 39; 36 lebih kecil 3 dari hasil yang benar.",
      E: "Dihitung dari soal, hasilnya adalah 39."
    },
    image: null,
    boss: null
  },
  {
    id: 118,
    code: "N1-10",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 7² + √144 adalah…",
    options: [
      "64",
      "58",
      "67",
      "61",
      "55"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 61; 64 lebih besar 3 dari hasil yang benar.",
      B: "Hasil yang benar adalah 61; 58 lebih kecil 3 dari hasil yang benar.",
      C: "Hasil yang benar adalah 61; 67 lebih besar 6 dari hasil yang benar.",
      D: "Dihitung dari soal, hasilnya adalah 61.",
      E: "Hasil yang benar adalah 61; 55 lebih kecil 6 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 119,
    code: "N1-11",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari √81 × 3² adalah…",
    options: [
      "90",
      "54",
      "81",
      "27",
      "72"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 81; 90 lebih besar 9 dari hasil yang benar.",
      B: "Hasil yang benar adalah 81; 54 lebih kecil 27 dari hasil yang benar.",
      C: "Dihitung dari soal, hasilnya adalah 81.",
      D: "Hasil yang benar adalah 81; 27 lebih kecil 54 dari hasil yang benar.",
      E: "Hasil yang benar adalah 81; 72 lebih kecil 9 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 120,
    code: "N1-12",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 5³ − 4² adalah…",
    options: [
      "104",
      "99",
      "121",
      "109",
      "114"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 109; 104 lebih kecil 5 dari hasil yang benar.",
      B: "Hasil yang benar adalah 109; 99 lebih kecil 10 dari hasil yang benar.",
      C: "Hasil yang benar adalah 109; 121 lebih besar 12 dari hasil yang benar.",
      D: "Dihitung dari soal, hasilnya adalah 109.",
      E: "Hasil yang benar adalah 109; 114 lebih besar 5 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 121,
    code: "N1-13",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 412² − 411² adalah…",
    options: [
      "823",
      "1646",
      "824",
      "411",
      "412"
    ],
    k: "A",
    expOpts: {
      A: "Dihitung dari soal, hasilnya adalah 823.",
      B: "Hasil yang benar adalah 823; 1646 lebih besar 823 dari hasil yang benar.",
      C: "Hasil yang benar adalah 823; 824 lebih besar 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 823; 411 lebih kecil 412 dari hasil yang benar.",
      E: "Hasil yang benar adalah 823; 412 lebih kecil 411 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 122,
    code: "N1-14",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari ⅝ × 112 + 0,2 × 45 adalah…",
    options: [
      "84",
      "81",
      "79",
      "76",
      "74"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 79; 84 lebih besar 5 dari hasil yang benar.",
      B: "Hasil yang benar adalah 79; 81 lebih besar 2 dari hasil yang benar.",
      C: "Dihitung dari soal, hasilnya adalah 79.",
      D: "Hasil yang benar adalah 79; 76 lebih kecil 3 dari hasil yang benar.",
      E: "Hasil yang benar adalah 79; 74 lebih kecil 5 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 123,
    code: "N1-15",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari ⅔ × 84 − ¼ × 72 adalah…",
    options: [
      "34",
      "36",
      "42",
      "38",
      "40"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 38; 34 lebih kecil 4 dari hasil yang benar.",
      B: "Hasil yang benar adalah 38; 36 lebih kecil 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 38; 42 lebih besar 4 dari hasil yang benar.",
      D: "Dihitung dari soal, hasilnya adalah 38.",
      E: "Hasil yang benar adalah 38; 40 lebih besar 2 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 124,
    code: "N1-16",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Sebuah tas seharga Rp320.000 diberi diskon 30%. Berapa harga tas setelah diskon?",
    options: [
      "Rp256.000",
      "Rp224.000",
      "Rp216.000",
      "Rp230.000",
      "Rp240.000"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 224000; 256000 lebih besar 32000 dari hasil yang benar.",
      B: "Harga setelah diskon 30% adalah Rp320.000 − Rp96.000 = Rp224.000.",
      C: "Hasil yang benar adalah 224000; 216000 lebih kecil 8000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 224000; 230000 lebih besar 6000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 224000; 240000 lebih besar 16000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 125,
    code: "N1-17",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 96 ÷ 8 × 5 − 14 + 6 adalah…",
    options: [
      "56",
      "46",
      "52",
      "50",
      "48"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 52; 56 lebih besar 4 dari hasil yang benar.",
      B: "Hasil yang benar adalah 52; 46 lebih kecil 6 dari hasil yang benar.",
      C: "Dihitung dari soal, hasilnya adalah 52.",
      D: "Hasil yang benar adalah 52; 50 lebih kecil 2 dari hasil yang benar.",
      E: "Hasil yang benar adalah 52; 48 lebih kecil 4 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 126,
    code: "N1-18",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 6³ + √169 − 8² adalah…",
    options: [
      "170",
      "175",
      "155",
      "160",
      "165"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 165; 170 lebih besar 5 dari hasil yang benar.",
      B: "Hasil yang benar adalah 165; 175 lebih besar 10 dari hasil yang benar.",
      C: "Hasil yang benar adalah 165; 155 lebih kecil 10 dari hasil yang benar.",
      D: "Hasil yang benar adalah 165; 160 lebih kecil 5 dari hasil yang benar.",
      E: "Dihitung dari soal, hasilnya adalah 165."
    },
    image: null,
    boss: null
  },
  {
    id: 127,
    code: "N1-19",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Jika 6x − 8 = 22, nilai x adalah…",
    options: [
      "6",
      "7",
      "4",
      "8",
      "5"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 5; 6 lebih besar 1 dari hasil yang benar.",
      B: "Hasil yang benar adalah 5; 7 lebih besar 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 5; 4 lebih kecil 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 5; 8 lebih besar 3 dari hasil yang benar.",
      E: "Dihitung dari soal, hasil yang benar adalah 5."
    },
    image: null,
    boss: null
  },
  {
    id: 128,
    code: "N1-20",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Jika 4x + 9 = 3x + 18, nilai x adalah…",
    options: [
      "9",
      "6",
      "7",
      "11",
      "8"
    ],
    k: "A",
    expOpts: {
      A: "Dihitung dari soal, hasil yang benar adalah 9.",
      B: "Hasil yang benar adalah 9; 6 lebih kecil 3 dari hasil yang benar.",
      C: "Hasil yang benar adalah 9; 7 lebih kecil 2 dari hasil yang benar.",
      D: "Hasil yang benar adalah 9; 11 lebih besar 2 dari hasil yang benar.",
      E: "Hasil yang benar adalah 9; 8 lebih kecil 1 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 129,
    code: "N1-21",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Diketahui x + y = 27 dan x − y = 9. Nilai 2x − y adalah…",
    options: [
      "36",
      "24",
      "27",
      "30",
      "25"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 27; 36 lebih besar 9 dari hasil yang benar.",
      B: "Hasil yang benar adalah 27; 24 lebih kecil 3 dari hasil yang benar.",
      C: "Dihitung dari soal, hasil yang benar adalah 27.",
      D: "Hasil yang benar adalah 27; 30 lebih besar 3 dari hasil yang benar.",
      E: "Hasil yang benar adalah 27; 25 lebih kecil 2 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 130,
    code: "N1-22",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Sebuah paket berisi 4 buku dan 3 pensil dijual seharga Rp46.000. Jika harga 1 pensil Rp2.000, berapa harga 1 buku?",
    options: [
      "Rp8.000",
      "Rp11.000",
      "Rp10.000",
      "Rp12.000",
      "Rp9.000"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 10000; 8000 lebih kecil 2000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 10000; 11000 lebih besar 1000 dari hasil yang benar.",
      C: "Dihitung dari soal, hasil yang benar adalah Rp10.000.",
      D: "Hasil yang benar adalah 10000; 12000 lebih besar 2000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 10000; 9000 lebih kecil 1000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 131,
    code: "N2-01",
    cat: "Numerik",
    type: "Deret angka tambah/kurang",
    q: "Perhatikan deret: 5, 9, 13, 17, 21, … Angka berikutnya adalah…",
    options: [
      "27",
      "23",
      "25",
      "26",
      "24"
    ],
    k: "C",
    expOpts: {
      A: "Pola selisih tetap 4 setiap langkah memberi 25, bukan 27 — nilai 27 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisih tetap 4 setiap langkah memberi 25, bukan 23 — nilai 23 pada posisi ke-1 tidak mengikuti pola.",
      C: "Polanya selisih tetap 4 setiap langkah (5, 9, 13, 17, 21), sehingga lanjutan deretnya adalah 25.",
      D: "Pola selisih tetap 4 setiap langkah memberi 25, bukan 26 — nilai 26 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola selisih tetap 4 setiap langkah memberi 25, bukan 24 — nilai 24 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 132,
    code: "N2-02",
    cat: "Numerik",
    type: "Deret angka tambah/kurang",
    q: "Perhatikan deret: 20, 17, 14, 11, … Angka berikutnya adalah…",
    options: [
      "7",
      "8",
      "6",
      "10",
      "9"
    ],
    k: "B",
    expOpts: {
      A: "Pola selisih tetap -3 setiap langkah memberi 8, bukan 7 — nilai 7 pada posisi ke-1 tidak mengikuti pola.",
      B: "Polanya selisih tetap -3 setiap langkah (20, 17, 14, 11), sehingga lanjutan deretnya adalah 8.",
      C: "Pola selisih tetap -3 setiap langkah memberi 8, bukan 6 — nilai 6 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola selisih tetap -3 setiap langkah memberi 8, bukan 10 — nilai 10 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola selisih tetap -3 setiap langkah memberi 8, bukan 9 — nilai 9 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 133,
    code: "N2-03",
    cat: "Numerik",
    type: "Deret angka tambah/kurang",
    q: "Perhatikan deret: 4, 9, 14, 19, 24, … Angka berikutnya adalah…",
    options: [
      "29",
      "30",
      "27",
      "31",
      "28"
    ],
    k: "A",
    expOpts: {
      A: "Polanya selisih tetap 5 setiap langkah (4, 9, 14, 19, 24), sehingga lanjutan deretnya adalah 29.",
      B: "Pola selisih tetap 5 setiap langkah memberi 29, bukan 30 — nilai 30 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola selisih tetap 5 setiap langkah memberi 29, bukan 27 — nilai 27 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola selisih tetap 5 setiap langkah memberi 29, bukan 31 — nilai 31 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola selisih tetap 5 setiap langkah memberi 29, bukan 28 — nilai 28 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 134,
    code: "N2-04",
    cat: "Numerik",
    type: "Deret angka tambah/kurang",
    q: "Perhatikan deret: 50, 45, 40, 35, … Angka berikutnya adalah…",
    options: [
      "28",
      "25",
      "32",
      "30",
      "33"
    ],
    k: "D",
    expOpts: {
      A: "Pola selisih tetap -5 setiap langkah memberi 30, bukan 28 — nilai 28 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisih tetap -5 setiap langkah memberi 30, bukan 25 — nilai 25 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola selisih tetap -5 setiap langkah memberi 30, bukan 32 — nilai 32 pada posisi ke-1 tidak mengikuti pola.",
      D: "Polanya selisih tetap -5 setiap langkah (50, 45, 40, 35), sehingga lanjutan deretnya adalah 30.",
      E: "Pola selisih tetap -5 setiap langkah memberi 30, bukan 33 — nilai 33 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 135,
    code: "N3-01",
    cat: "Numerik",
    type: "Deret angka kali/bagi",
    q: "Perhatikan deret: 2, 4, 8, 16, 32, … Angka berikutnya adalah…",
    options: [
      "48",
      "56",
      "60",
      "64",
      "72"
    ],
    k: "D",
    expOpts: {
      A: "Pola tiap suku dikali 2 memberi 64, bukan 48 — nilai 48 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola tiap suku dikali 2 memberi 64, bukan 56 — nilai 56 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola tiap suku dikali 2 memberi 64, bukan 60 — nilai 60 pada posisi ke-1 tidak mengikuti pola.",
      D: "Polanya tiap suku dikali 2, sehingga lanjutan deretnya adalah 64.",
      E: "Pola tiap suku dikali 2 memberi 64, bukan 72 — nilai 72 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 136,
    code: "N3-02",
    cat: "Numerik",
    type: "Deret angka kali/bagi",
    q: "Perhatikan deret: 3, 9, 27, 81, … Angka berikutnya adalah…",
    options: [
      "162",
      "243",
      "270",
      "324",
      "216"
    ],
    k: "B",
    expOpts: {
      A: "Pola tiap suku dikali 3 memberi 243, bukan 162 — nilai 162 pada posisi ke-1 tidak mengikuti pola.",
      B: "Polanya tiap suku dikali 3, sehingga lanjutan deretnya adalah 243.",
      C: "Pola tiap suku dikali 3 memberi 243, bukan 270 — nilai 270 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola tiap suku dikali 3 memberi 243, bukan 324 — nilai 324 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola tiap suku dikali 3 memberi 243, bukan 216 — nilai 216 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 137,
    code: "N3-03",
    cat: "Numerik",
    type: "Deret angka kali/bagi",
    q: "Perhatikan deret: 81, 27, 9, 3, … Angka berikutnya adalah…",
    options: [
      "1",
      "2",
      "4",
      "6",
      "0"
    ],
    k: "A",
    expOpts: {
      A: "Polanya tiap suku dikali 0,33, sehingga lanjutan deretnya adalah 1.",
      B: "Pola tiap suku dikali 0,33 memberi 1, bukan 2 — nilai 2 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola tiap suku dikali 0,33 memberi 1, bukan 4 — nilai 4 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola tiap suku dikali 0,33 memberi 1, bukan 6 — nilai 6 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola tiap suku dikali 0,33 memberi 1, bukan 0 — nilai 0 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 138,
    code: "N4-01",
    cat: "Numerik",
    type: "Deret angka bertingkat",
    q: "Perhatikan deret: 3, 6, 11, 18, 27, … Angka berikutnya adalah…",
    options: [
      "34",
      "40",
      "42",
      "38",
      "36"
    ],
    k: "D",
    expOpts: {
      A: "Pola selisihnya bertambah 2 setiap langkah memberi 38, bukan 34 — nilai 34 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisihnya bertambah 2 setiap langkah memberi 38, bukan 40 — nilai 40 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola selisihnya bertambah 2 setiap langkah memberi 38, bukan 42 — nilai 42 pada posisi ke-1 tidak mengikuti pola.",
      D: "Polanya selisihnya bertambah 2 setiap langkah (selisih: 3, 5, 7, 9), sehingga lanjutan deretnya adalah 38.",
      E: "Pola selisihnya bertambah 2 setiap langkah memberi 38, bukan 36 — nilai 36 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 139,
    code: "N5-01",
    cat: "Numerik",
    type: "Deret angka selang-seling/lompat pola",
    q: "Perhatikan deret: 1, 10, 3, 12, 5, 14, … Angka berikutnya adalah…",
    options: [
      "7",
      "6",
      "8",
      "9",
      "16"
    ],
    k: "A",
    expOpts: {
      A: "Polanya dua larik selang-seling: suku ganjil bertambah 2 (1, 3, 5), suku genap bertambah 2 (10, 12, 14), sehingga lanjutan deretnya adalah 7.",
      B: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 7, bukan 6 — nilai 6 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 7, bukan 8 — nilai 8 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 7, bukan 9 — nilai 9 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 7, bukan 16 — nilai 16 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 140,
    code: "N5-02",
    cat: "Numerik",
    type: "Deret angka selang-seling/lompat pola",
    q: "Perhatikan deret: 20, 5, 18, 7, 16, 9, … Angka berikutnya adalah…",
    options: [
      "11",
      "15",
      "13",
      "12",
      "14"
    ],
    k: "E",
    expOpts: {
      A: "Pola dua larik selang-seling: suku ganjil bertambah -2 memberi 14, bukan 11 — nilai 11 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola dua larik selang-seling: suku ganjil bertambah -2 memberi 14, bukan 15 — nilai 15 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola dua larik selang-seling: suku ganjil bertambah -2 memberi 14, bukan 13 — nilai 13 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola dua larik selang-seling: suku ganjil bertambah -2 memberi 14, bukan 12 — nilai 12 pada posisi ke-1 tidak mengikuti pola.",
      E: "Polanya dua larik selang-seling: suku ganjil bertambah -2 (20, 18, 16), suku genap bertambah 2 (5, 7, 9), sehingga lanjutan deretnya adalah 14."
    },
    image: null,
    boss: null
  },
  {
    id: 141,
    code: "N5-03",
    cat: "Numerik",
    type: "Deret angka selang-seling/lompat pola",
    q: "Perhatikan deret: 100, 90, 95, 85, 90, 80, … Angka berikutnya adalah…",
    options: [
      "95",
      "85",
      "90",
      "80",
      "75"
    ],
    k: "B",
    expOpts: {
      A: "Pola dua larik selang-seling: suku ganjil bertambah -5 memberi 85, bukan 95 — nilai 95 pada posisi ke-1 tidak mengikuti pola.",
      B: "Polanya dua larik selang-seling: suku ganjil bertambah -5 (100, 95, 90), suku genap bertambah -5 (90, 85, 80), sehingga lanjutan deretnya adalah 85.",
      C: "Pola dua larik selang-seling: suku ganjil bertambah -5 memberi 85, bukan 90 — nilai 90 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola dua larik selang-seling: suku ganjil bertambah -5 memberi 85, bukan 80 — nilai 80 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola dua larik selang-seling: suku ganjil bertambah -5 memberi 85, bukan 75 — nilai 75 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 142,
    code: "N6-01",
    cat: "Numerik",
    type: "Deret angka kuadrat",
    q: "Perhatikan deret: 1, 4, 9, 16, 25, 36, … Angka berikutnya adalah…",
    options: [
      "47",
      "49",
      "51",
      "45",
      "64"
    ],
    k: "B",
    expOpts: {
      A: "Pola selisihnya bertambah 2 setiap langkah memberi 49, bukan 47 — nilai 47 pada posisi ke-1 tidak mengikuti pola.",
      B: "Polanya selisihnya bertambah 2 setiap langkah (selisih: 3, 5, 7, 9, 11), sehingga lanjutan deretnya adalah 49.",
      C: "Pola selisihnya bertambah 2 setiap langkah memberi 49, bukan 51 — nilai 51 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola selisihnya bertambah 2 setiap langkah memberi 49, bukan 45 — nilai 45 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola selisihnya bertambah 2 setiap langkah memberi 49, bukan 64 — nilai 64 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 143,
    code: "N6-02",
    cat: "Numerik",
    type: "Deret angka kuadrat",
    q: "Perhatikan deret: 3, 8, 15, 24, 35, … Angka berikutnya adalah…",
    options: [
      "46",
      "52",
      "44",
      "48",
      "50"
    ],
    k: "D",
    expOpts: {
      A: "Pola selisihnya bertambah 2 setiap langkah memberi 48, bukan 46 — nilai 46 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisihnya bertambah 2 setiap langkah memberi 48, bukan 52 — nilai 52 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola selisihnya bertambah 2 setiap langkah memberi 48, bukan 44 — nilai 44 pada posisi ke-1 tidak mengikuti pola.",
      D: "Polanya selisihnya bertambah 2 setiap langkah (selisih: 5, 7, 9, 11), sehingga lanjutan deretnya adalah 48.",
      E: "Pola selisihnya bertambah 2 setiap langkah memberi 48, bukan 50 — nilai 50 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 144,
    code: "N6-03",
    cat: "Numerik",
    type: "Deret angka kuadrat",
    q: "Perhatikan deret: 1, 8, 27, 64, 125, … Angka berikutnya adalah… (pola pangkat tiga)",
    options: [
      "196",
      "200",
      "225",
      "180",
      "216"
    ],
    k: "E",
    expOpts: {
      A: "Pola pangkat tiga bilangan berurutan memberi 216, bukan 196 — nilai 196 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola pangkat tiga bilangan berurutan memberi 216, bukan 200 — nilai 200 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola pangkat tiga bilangan berurutan memberi 216, bukan 225 — nilai 225 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola pangkat tiga bilangan berurutan memberi 216, bukan 180 — nilai 180 pada posisi ke-1 tidak mengikuti pola.",
      E: "Polanya pangkat tiga bilangan berurutan (1³, 2³, 3³, 4³, 5³), sehingga lanjutan deretnya adalah 216."
    },
    image: null,
    boss: null
  },
  {
    id: 145,
    code: "N7-01",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Manakah yang paling besar?",
    options: [
      "Semuanya sama besar",
      "1/5 dari 250",
      "1/3 dari 180",
      "1/4 dari 200",
      "1/2 dari 100"
    ],
    k: "C",
    expOpts: {
      A: "Tidak semua nilai sama besar — nilai-nilainya berbeda (terbesar 60), jadi pernyataan \"semuanya sama besar\" salah.",
      B: "“1/5 dari 250” bernilai 50, lebih kecil dari nilai terbesar 60 pada “1/3 dari 180”, jadi bukan yang paling besar.",
      C: "Nilai-nilainya: 1/5 dari 250 = 50; 1/3 dari 180 = 60; 1/4 dari 200 = 50; 1/2 dari 100 = 50. Nilai terbesar adalah 60 (1/3 dari 180).",
      D: "“1/4 dari 200” bernilai 50, lebih kecil dari nilai terbesar 60 pada “1/3 dari 180”, jadi bukan yang paling besar.",
      E: "“1/2 dari 100” bernilai 50, lebih kecil dari nilai terbesar 60 pada “1/3 dari 180”, jadi bukan yang paling besar."
    },
    image: null,
    boss: null
  },
  {
    id: 146,
    code: "N7-02",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Manakah yang lebih besar dari keempat nilai berikut?",
    options: [
      "40% dari 150",
      "0,4 × 150",
      "Semuanya sama besar",
      "3/10 dari 200",
      "2/5 dari 150"
    ],
    k: "C",
    expOpts: {
      A: "“40% dari 150” bernilai 60 — sama besar dengan semua opsi lainnya, jadi tidak ada yang lebih besar; yang benar adalah “Semuanya sama besar”.",
      B: "“0,4 × 150” bernilai 60 — sama besar dengan semua opsi lainnya, jadi tidak ada yang lebih besar; yang benar adalah “Semuanya sama besar”.",
      C: "Semua nilai sama besar (60): 40% dari 150 = 60; 0,4 × 150 = 60; 3/10 dari 200 = 60; 2/5 dari 150 = 60.",
      D: "“3/10 dari 200” bernilai 60 — sama besar dengan semua opsi lainnya, jadi tidak ada yang lebih besar; yang benar adalah “Semuanya sama besar”.",
      E: "“2/5 dari 150” bernilai 60 — sama besar dengan semua opsi lainnya, jadi tidak ada yang lebih besar; yang benar adalah “Semuanya sama besar”."
    },
    image: null,
    boss: null
  },
  {
    id: 147,
    code: "N7-03",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Sebuah pekerjaan selesai dalam 15 hari oleh 10 pekerja. Jika dikerjakan 15 pekerja dengan kemampuan sama, pekerjaan selesai dalam … hari.",
    options: [
      "11",
      "8",
      "10",
      "12",
      "9"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 10; 11 lebih besar 1 dari hasil yang benar.",
      B: "Hasil yang benar adalah 10; 8 lebih kecil 2 dari hasil yang benar.",
      C: "Dihitung dari soal, hasil yang benar adalah 10.",
      D: "Hasil yang benar adalah 10; 12 lebih besar 2 dari hasil yang benar.",
      E: "Hasil yang benar adalah 10; 9 lebih kecil 1 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 148,
    code: "N7-04",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Manakah nilai yang paling besar?",
    options: [
      "Semuanya sama besar",
      "9 × 8",
      "12 × 6",
      "11 × 6",
      "15 × 5"
    ],
    k: "E",
    expOpts: {
      A: "Tidak semua nilai sama besar — nilai-nilainya berbeda (terbesar 75), jadi pernyataan \"semuanya sama besar\" salah.",
      B: "“9 × 8” bernilai 72, lebih kecil dari nilai terbesar 75 pada “15 × 5”, jadi bukan yang paling besar.",
      C: "“12 × 6” bernilai 72, lebih kecil dari nilai terbesar 75 pada “15 × 5”, jadi bukan yang paling besar.",
      D: "Nilainya 66, lebih kecil dari nilai terbesar 75.",
      E: "Nilai-nilainya: 9 × 8 = 72; 12 × 6 = 72; 11 × 6 = 66; 15 × 5 = 75. Nilai terbesar adalah 75 (15 × 5)."
    },
    image: null,
    boss: null
  },
  {
    id: 149,
    code: "N7-05",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Manakah yang paling kecil?",
    options: [
      "Semuanya sama besar",
      "1/5 dari 200",
      "1/3 dari 120",
      "1/6 dari 240",
      "1/4 dari 160"
    ],
    k: "A",
    expOpts: {
      A: "Semua nilai sama besar (40): 1/5 dari 200 = 40; 1/3 dari 120 = 40; 1/6 dari 240 = 40; 1/4 dari 160 = 40.",
      B: "“1/5 dari 200” bernilai 40 — sama besar dengan semua opsi lainnya, jadi tidak ada yang paling kecil; yang benar adalah “Semuanya sama besar”.",
      C: "“1/3 dari 120” bernilai 40 — sama besar dengan semua opsi lainnya, jadi tidak ada yang paling kecil; yang benar adalah “Semuanya sama besar”.",
      D: "“1/6 dari 240” bernilai 40 — sama besar dengan semua opsi lainnya, jadi tidak ada yang paling kecil; yang benar adalah “Semuanya sama besar”.",
      E: "“1/4 dari 160” bernilai 40 — sama besar dengan semua opsi lainnya, jadi tidak ada yang paling kecil; yang benar adalah “Semuanya sama besar”."
    },
    image: null,
    boss: null
  },
  {
    id: 150,
    code: "N7-06",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Kuantitas A: 3/4 dari 120. Kuantitas B: 2/3 dari 135. Manakah pernyataan yang benar?",
    options: [
      "A lebih besar daripada B",
      "A sama dengan B",
      "Tidak dapat ditentukan",
      "B lebih besar daripada A",
      "A dua kali B"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “A lebih besar daripada B” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”.",
      B: "Dibandingkan satu per satu, A sama dengan B adalah jawaban yang benar untuk soal ini.",
      C: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”.",
      D: "Opsi “B lebih besar daripada A” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”.",
      E: "Opsi “A dua kali B” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”."
    },
    image: null,
    boss: null
  },
  {
    id: 151,
    code: "N7-07",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Kuantitas A: 2/5 dari 250. Kuantitas B: 1/4 dari 360. Manakah pernyataan yang benar?",
    options: [
      "B dua kali A",
      "Tidak dapat ditentukan",
      "A sama dengan B",
      "A lebih besar daripada B",
      "B lebih besar daripada A"
    ],
    k: "D",
    expOpts: {
      A: "Opsi “B dua kali A” tidak sama dengan hasil hitung yang benar, yaitu “A lebih besar daripada B”.",
      B: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A lebih besar daripada B”.",
      C: "Opsi “A sama dengan B” tidak sama dengan hasil hitung yang benar, yaitu “A lebih besar daripada B”.",
      D: "Dibandingkan satu per satu, A lebih besar daripada B adalah jawaban yang benar untuk soal ini.",
      E: "Opsi “B lebih besar daripada A” tidak sama dengan hasil hitung yang benar, yaitu “A lebih besar daripada B”."
    },
    image: null,
    boss: null
  },
  {
    id: 152,
    code: "N7-08",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Manakah nilai yang paling besar di antara berikut ini?",
    options: [
      "7/10 dari 200",
      "3/4 dari 160",
      "5/6 dari 144",
      "Semuanya sama besar",
      "2/5 dari 300"
    ],
    k: "A",
    expOpts: {
      A: "Nilai-nilainya: 7/10 dari 200 = 140; 3/4 dari 160 = 120; 5/6 dari 144 = 120; 2/5 dari 300 = 120. Nilai terbesar adalah 140 (7/10 dari 200).",
      B: "“3/4 dari 160” bernilai 120, lebih kecil dari nilai terbesar 140 pada “7/10 dari 200”, jadi bukan yang paling besar.",
      C: "“5/6 dari 144” bernilai 120, lebih kecil dari nilai terbesar 140 pada “7/10 dari 200”, jadi bukan yang paling besar.",
      D: "Tidak semua nilai sama besar — nilai-nilainya berbeda (terbesar 140), jadi pernyataan \"semuanya sama besar\" salah.",
      E: "“2/5 dari 300” bernilai 120, lebih kecil dari nilai terbesar 140 pada “7/10 dari 200”, jadi bukan yang paling besar."
    },
    image: null,
    boss: null
  },
  {
    id: 153,
    code: "N7-09",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Manakah nilai yang paling kecil di antara berikut ini?",
    options: [
      "Semuanya sama besar",
      "2/3 dari 180",
      "5/8 dari 176",
      "3/5 dari 200",
      "4/7 dari 210"
    ],
    k: "C",
    expOpts: {
      A: "Tidak semua nilai sama besar — nilai-nilainya berbeda (terbesar 110), jadi pernyataan \"semuanya sama besar\" salah.",
      B: "“2/3 dari 180” bernilai 120, lebih besar dari nilai terkecil 110 pada “5/8 dari 176”, jadi bukan yang paling kecil.",
      C: "Nilai-nilainya: 2/3 dari 180 = 120; 5/8 dari 176 = 110; 3/5 dari 200 = 120; 4/7 dari 210 = 120. Nilai terkecil adalah 110 (5/8 dari 176).",
      D: "“3/5 dari 200” bernilai 120, lebih besar dari nilai terkecil 110 pada “5/8 dari 176”, jadi bukan yang paling kecil.",
      E: "“4/7 dari 210” bernilai 120, lebih besar dari nilai terkecil 110 pada “5/8 dari 176”, jadi bukan yang paling kecil."
    },
    image: null,
    boss: null
  },
  {
    id: 154,
    code: "N7-10",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Manakah yang paling besar dari keempat nilai berikut?",
    options: [
      "5/12 dari 120",
      "3/8 dari 128",
      "Semuanya sama besar",
      "2/9 dari 180",
      "1/6 dari 240"
    ],
    k: "A",
    expOpts: {
      A: "Nilai-nilainya: 5/12 dari 120 = 50; 3/8 dari 128 = 48; 2/9 dari 180 = 40; 1/6 dari 240 = 40. Nilai terbesar adalah 50 (5/12 dari 120).",
      B: "Nilainya 48, lebih kecil dari nilai terbesar 50.",
      C: "Tidak semua nilai sama besar — nilai-nilainya berbeda (terbesar 50), jadi pernyataan \"semuanya sama besar\" salah.",
      D: "“2/9 dari 180” bernilai 40, lebih kecil dari nilai terbesar 50 pada “5/12 dari 120”, jadi bukan yang paling besar.",
      E: "“1/6 dari 240” bernilai 40, lebih kecil dari nilai terbesar 50 pada “5/12 dari 120”, jadi bukan yang paling besar."
    },
    image: null,
    boss: null
  },
  {
    id: 155,
    code: "N7-11",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Berapakah 7/8 dari 224?",
    options: [
      "210",
      "189",
      "203",
      "196",
      "182"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 196; 210 lebih besar 14 dari hasil yang benar.",
      B: "Hasil yang benar adalah 196; 189 lebih kecil 7 dari hasil yang benar.",
      C: "Hasil yang benar adalah 196; 203 lebih besar 7 dari hasil yang benar.",
      D: "Dihitung dari soal, hasilnya adalah 196.",
      E: "Hasil yang benar adalah 196; 182 lebih kecil 14 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 156,
    code: "N7-12",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Sebuah pekerjaan selesai dalam 18 hari oleh 8 pekerja. Jika dikerjakan 12 pekerja dengan kemampuan sama, pekerjaan selesai dalam … hari.",
    options: [
      "11",
      "10",
      "12",
      "14",
      "13"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 12; 11 lebih kecil 1 dari hasil yang benar.",
      B: "Hasil yang benar adalah 12; 10 lebih kecil 2 dari hasil yang benar.",
      C: "Dihitung dari soal, hasil yang benar adalah 12.",
      D: "Hasil yang benar adalah 12; 14 lebih besar 2 dari hasil yang benar.",
      E: "Hasil yang benar adalah 12; 13 lebih besar 1 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 157,
    code: "N7-13",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Persediaan makanan cukup untuk 12 ekor sapi selama 20 hari. Jika sapinya menjadi 15 ekor, persediaan itu cukup selama … hari.",
    options: [
      "14",
      "18",
      "17",
      "15",
      "16"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 16; 14 lebih kecil 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 16; 18 lebih besar 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 16; 17 lebih besar 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 16; 15 lebih kecil 1 dari hasil yang benar.",
      E: "Dihitung dari soal, hasil yang benar adalah 16."
    },
    image: null,
    boss: null
  },
  {
    id: 158,
    code: "N7-14",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Sebuah pesanan diselesaikan 5 mesin dalam 24 jam. Jika dipakai 8 mesin dengan kemampuan sama, pesanan itu selesai dalam … jam.",
    options: [
      "16",
      "14",
      "13",
      "15",
      "12"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 15; 16 lebih besar 1 dari hasil yang benar.",
      B: "Hasil yang benar adalah 15; 14 lebih kecil 1 dari hasil yang benar.",
      C: "Hasil yang benar adalah 15; 13 lebih kecil 2 dari hasil yang benar.",
      D: "Dihitung dari soal, hasil yang benar adalah 15.",
      E: "Hasil yang benar adalah 15; 12 lebih kecil 3 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 159,
    code: "N7-15",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Sebuah tangki diisi oleh 4 pompa dalam 15 jam. Jika dipakai 6 pompa dengan kemampuan sama, tangki itu penuh dalam … jam.",
    options: [
      "8",
      "9",
      "12",
      "10",
      "11"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 10; 8 lebih kecil 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 10; 9 lebih kecil 1 dari hasil yang benar.",
      C: "Hasil yang benar adalah 10; 12 lebih besar 2 dari hasil yang benar.",
      D: "Dihitung dari soal, hasil yang benar adalah 10.",
      E: "Hasil yang benar adalah 10; 11 lebih besar 1 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 160,
    code: "N7-16",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Manakah hasil perkalian yang paling besar?",
    options: [
      "53 × 62",
      "Semuanya sama besar",
      "46 × 71",
      "38 × 87",
      "59 × 55"
    ],
    k: "D",
    expOpts: {
      A: "Nilainya 3286, lebih kecil dari nilai terbesar 3306.",
      B: "Tidak semua nilai sama besar — nilai-nilainya berbeda (terbesar 3306), jadi pernyataan \"semuanya sama besar\" salah.",
      C: "Nilainya 3266, lebih kecil dari nilai terbesar 3306.",
      D: "Nilai-nilainya: 53 × 62 = 3286; 46 × 71 = 3266; 38 × 87 = 3306; 59 × 55 = 3245. Nilai terbesar adalah 3306 (38 × 87).",
      E: "Nilainya 3245, lebih kecil dari nilai terbesar 3306."
    },
    image: null,
    boss: null
  },
  {
    id: 161,
    code: "N7-17",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Manakah nilai yang paling kecil?",
    options: [
      "Semuanya sama besar",
      "96 ÷ 6",
      "105 ÷ 7",
      "132 ÷ 11",
      "84 ÷ 4"
    ],
    k: "D",
    expOpts: {
      A: "Tidak semua nilai sama besar — nilai-nilainya berbeda (terbesar 12), jadi pernyataan \"semuanya sama besar\" salah.",
      B: "Nilainya 16, lebih besar dari nilai terkecil 12.",
      C: "Nilainya 15, lebih besar dari nilai terkecil 12.",
      D: "Nilai-nilainya: 96 ÷ 6 = 16; 105 ÷ 7 = 15; 132 ÷ 11 = 12; 84 ÷ 4 = 21. Nilai terkecil adalah 12 (132 ÷ 11).",
      E: "Nilainya 21, lebih besar dari nilai terkecil 12."
    },
    image: null,
    boss: null
  },
  {
    id: 162,
    code: "N7-18",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Manakah hasil perkalian yang paling kecil?",
    options: [
      "48 × 63",
      "Semuanya sama besar",
      "64 × 47",
      "71 × 43",
      "52 × 59"
    ],
    k: "C",
    expOpts: {
      A: "Nilainya 3024, lebih besar dari nilai terkecil 3008.",
      B: "Tidak semua nilai sama besar — nilai-nilainya berbeda (terbesar 3008), jadi pernyataan \"semuanya sama besar\" salah.",
      C: "Nilai-nilainya: 48 × 63 = 3024; 64 × 47 = 3008; 71 × 43 = 3053; 52 × 59 = 3068. Nilai terkecil adalah 3008 (64 × 47).",
      D: "Nilainya 3053, lebih besar dari nilai terkecil 3008.",
      E: "Nilainya 3068, lebih besar dari nilai terkecil 3008."
    },
    image: null,
    boss: null
  },
  {
    id: 163,
    code: "N7-19",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Kuantitas A: 5/6 dari 180. Kuantitas B: 3/4 dari 220. Manakah pernyataan yang benar?",
    options: [
      "B lebih besar daripada A",
      "A dua kali B",
      "A lebih besar daripada B",
      "Tidak dapat ditentukan",
      "A sama dengan B"
    ],
    k: "A",
    expOpts: {
      A: "Dibandingkan satu per satu, B lebih besar daripada A adalah jawaban yang benar untuk soal ini.",
      B: "Opsi “A dua kali B” tidak sama dengan hasil hitung yang benar, yaitu “B lebih besar daripada A”.",
      C: "Opsi “A lebih besar daripada B” tidak sama dengan hasil hitung yang benar, yaitu “B lebih besar daripada A”.",
      D: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “B lebih besar daripada A”.",
      E: "Opsi “A sama dengan B” tidak sama dengan hasil hitung yang benar, yaitu “B lebih besar daripada A”."
    },
    image: null,
    boss: null
  },
  {
    id: 164,
    code: "N7-20",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Kuantitas A: 35% dari 400. Kuantitas B: 2/7 dari 490. Manakah pernyataan yang benar?",
    options: [
      "A lebih besar daripada B",
      "B dua kali A",
      "B lebih besar daripada A",
      "Tidak dapat ditentukan",
      "A sama dengan B"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “A lebih besar daripada B” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”.",
      B: "Opsi “B dua kali A” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”.",
      C: "Opsi “B lebih besar daripada A” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”.",
      D: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”.",
      E: "Dibandingkan satu per satu, A sama dengan B adalah jawaban yang benar untuk soal ini."
    },
    image: null,
    boss: null
  },
  {
    id: 165,
    code: "N7-21",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Kuantitas A: 18². Kuantitas B: 15² + 99. Manakah pernyataan yang benar?",
    options: [
      "Tidak dapat ditentukan",
      "A sama dengan B",
      "A lebih besar daripada B",
      "A dua kali B",
      "B lebih besar daripada A"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”.",
      B: "Dibandingkan satu per satu, A sama dengan B adalah jawaban yang benar untuk soal ini.",
      C: "Opsi “A lebih besar daripada B” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”.",
      D: "Opsi “A dua kali B” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”.",
      E: "Opsi “B lebih besar daripada A” tidak sama dengan hasil hitung yang benar, yaitu “A sama dengan B”."
    },
    image: null,
    boss: null
  },
  {
    id: 166,
    code: "N7-22",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Kuantitas A: 7³. Kuantitas B: 18 × 19. Manakah pernyataan yang benar?",
    options: [
      "A lebih besar daripada B",
      "B dua kali A",
      "Tidak dapat ditentukan",
      "A sama dengan B",
      "B lebih besar daripada A"
    ],
    k: "A",
    expOpts: {
      A: "Dibandingkan satu per satu, A lebih besar daripada B adalah jawaban yang benar untuk soal ini.",
      B: "Opsi “B dua kali A” tidak sama dengan hasil hitung yang benar, yaitu “A lebih besar daripada B”.",
      C: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A lebih besar daripada B”.",
      D: "Opsi “A sama dengan B” tidak sama dengan hasil hitung yang benar, yaitu “A lebih besar daripada B”.",
      E: "Opsi “B lebih besar daripada A” tidak sama dengan hasil hitung yang benar, yaitu “A lebih besar daripada B”."
    },
    image: null,
    boss: null
  },
  {
    id: 167,
    code: "N8-01",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah mobil menempuh jarak 150 km dalam 3 jam. Berapa jarak yang ditempuh mobil itu dalam 4 jam dengan kecepatan yang sama?",
    options: [
      "220 km",
      "200 km",
      "190 km",
      "180 km",
      "210 km"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 200; 220 lebih besar 20 dari hasil yang benar.",
      B: "Kecepatan = 150 km : 3 jam = 50 km/jam; jarak dalam 4 jam = 50 × 4 = 200 km.",
      C: "Hasil yang benar adalah 200; 190 lebih kecil 10 dari hasil yang benar.",
      D: "Hasil yang benar adalah 200; 180 lebih kecil 20 dari hasil yang benar.",
      E: "Hasil yang benar adalah 200; 210 lebih besar 10 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 168,
    code: "N8-02",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Rina menabung Rp75.000 per minggu. Setelah 6 minggu, ia memakai 1/3 tabungannya untuk membeli tas. Berapa sisa tabungan Rina?",
    options: [
      "Rp300.000",
      "Rp275.000",
      "Rp350.000",
      "Rp325.000",
      "Rp250.000"
    ],
    k: "A",
    expOpts: {
      A: "Total tabungan = Rp75.000 × 6 = Rp450.000; dipakai 1/3 × Rp450.000 = Rp150.000; sisa = Rp450.000 − Rp150.000 = Rp300.000.",
      B: "Hasil yang benar adalah 300000; 275000 lebih kecil 25000 dari hasil yang benar.",
      C: "Hasil yang benar adalah 300000; 350000 lebih besar 50000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 300000; 325000 lebih besar 25000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 300000; 250000 lebih kecil 50000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 169,
    code: "N8-03",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Harga 5 kg beras adalah Rp60.000. Berapa harga 8 kg beras yang sama?",
    options: [
      "Rp100.000",
      "Rp88.000",
      "Rp96.000",
      "Rp104.000",
      "Rp92.000"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 96000; 100000 lebih besar 4000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 96000; 88000 lebih kecil 8000 dari hasil yang benar.",
      C: "Harga 1 kg = Rp60.000 : 5 = Rp12.000; harga 8 kg = Rp12.000 × 8 = Rp96.000.",
      D: "Hasil yang benar adalah 96000; 104000 lebih besar 8000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 96000; 92000 lebih kecil 4000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 170,
    code: "N8-04",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Umur ayah tiga kali umur anaknya. Jumlah umur mereka berdua adalah 48 tahun. Berapa umur ayah sekarang?",
    options: [
      "38 tahun",
      "32 tahun",
      "30 tahun",
      "36 tahun",
      "34 tahun"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 36; 38 lebih besar 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 36; 32 lebih kecil 4 dari hasil yang benar.",
      C: "Hasil yang benar adalah 36; 30 lebih kecil 6 dari hasil yang benar.",
      D: "Dihitung dari data pada soal, jawaban yang benar adalah 36 tahun.",
      E: "Hasil yang benar adalah 36; 34 lebih kecil 2 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 171,
    code: "N8-05",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Persediaan pakan cukup untuk 20 ekor ayam selama 15 hari. Jika ayamnya menjadi 25 ekor, persediaan itu cukup selama … hari.",
    options: [
      "14",
      "12",
      "10",
      "13",
      "11"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 12; 14 lebih besar 2 dari hasil yang benar.",
      B: "Dihitung dari data pada soal, jawaban yang benar adalah 12.",
      C: "Hasil yang benar adalah 12; 10 lebih kecil 2 dari hasil yang benar.",
      D: "Hasil yang benar adalah 12; 13 lebih besar 1 dari hasil yang benar.",
      E: "Hasil yang benar adalah 12; 11 lebih kecil 1 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 172,
    code: "N8-06",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah kereta menempuh jarak 360 km dalam 4 jam. Berapa jarak yang ditempuh kereta itu dalam 6 jam dengan kecepatan yang sama?",
    options: [
      "540 km",
      "560 km",
      "520 km",
      "480 km",
      "600 km"
    ],
    k: "A",
    expOpts: {
      A: "Kecepatan = 360 km : 4 jam = 90 km/jam; jarak dalam 6 jam = 90 × 6 = 540 km.",
      B: "Hasil yang benar adalah 540; 560 lebih besar 20 dari hasil yang benar.",
      C: "Hasil yang benar adalah 540; 520 lebih kecil 20 dari hasil yang benar.",
      D: "Hasil yang benar adalah 540; 480 lebih kecil 60 dari hasil yang benar.",
      E: "Hasil yang benar adalah 540; 600 lebih besar 60 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 173,
    code: "N8-07",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Budi menabung Rp40.000 per minggu. Setelah 10 minggu, ia memakai 1/4 tabungannya untuk membeli sepatu. Berapa sisa tabungan Budi?",
    options: [
      "Rp280.000",
      "Rp350.000",
      "Rp320.000",
      "Rp300.000",
      "Rp250.000"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 300000; 280000 lebih kecil 20000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 300000; 350000 lebih besar 50000 dari hasil yang benar.",
      C: "Hasil yang benar adalah 300000; 320000 lebih besar 20000 dari hasil yang benar.",
      D: "Total tabungan = Rp40.000 × 10 = Rp400.000; dipakai 1/4 × Rp400.000 = Rp100.000; sisa = Rp400.000 − Rp100.000 = Rp300.000.",
      E: "Hasil yang benar adalah 300000; 250000 lebih kecil 50000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 174,
    code: "N8-08",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Harga 3 liter bensin adalah Rp30.000. Berapa harga 7 liter bensin yang sama?",
    options: [
      "Rp75.000",
      "Rp60.000",
      "Rp70.000",
      "Rp80.000",
      "Rp65.000"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 70000; 75000 lebih besar 5000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 70000; 60000 lebih kecil 10000 dari hasil yang benar.",
      C: "Dihitung dari data pada soal, jawaban yang benar adalah Rp70.000.",
      D: "Hasil yang benar adalah 70000; 80000 lebih besar 10000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 70000; 65000 lebih kecil 5000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 175,
    code: "N8-09",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah proyek selesai dalam 10 hari oleh 12 pekerja. Jika dikerjakan 15 pekerja dengan kemampuan sama, proyek selesai dalam … hari.",
    options: [
      "10",
      "6",
      "9",
      "7",
      "8"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 8; 10 lebih besar 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 8; 6 lebih kecil 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 8; 9 lebih besar 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 8; 7 lebih kecil 1 dari hasil yang benar.",
      E: "Dihitung dari data pada soal, jawaban yang benar adalah 8."
    },
    image: null,
    boss: null
  },
  {
    id: 176,
    code: "N8-10",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Umur ibu empat kali umur anaknya. Selisih umur mereka adalah 27 tahun. Berapa umur ibu sekarang?",
    options: [
      "39 tahun",
      "33 tahun",
      "42 tahun",
      "36 tahun",
      "30 tahun"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 36; 39 lebih besar 3 dari hasil yang benar.",
      B: "Hasil yang benar adalah 36; 33 lebih kecil 3 dari hasil yang benar.",
      C: "Hasil yang benar adalah 36; 42 lebih besar 6 dari hasil yang benar.",
      D: "Dihitung dari data pada soal, jawaban yang benar adalah 36 tahun.",
      E: "Hasil yang benar adalah 36; 30 lebih kecil 6 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 177,
    code: "N8-11",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah bus menempuh jarak 210 km dalam 3 jam. Berapa jarak yang ditempuh bus itu dalam 7 jam dengan kecepatan yang sama?",
    options: [
      "510 km",
      "470 km",
      "480 km",
      "450 km",
      "490 km"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 490; 510 lebih besar 20 dari hasil yang benar.",
      B: "Hasil yang benar adalah 490; 470 lebih kecil 20 dari hasil yang benar.",
      C: "Hasil yang benar adalah 490; 480 lebih kecil 10 dari hasil yang benar.",
      D: "Hasil yang benar adalah 490; 450 lebih kecil 40 dari hasil yang benar.",
      E: "Kecepatan = 210 km : 3 jam = 70 km/jam; jarak dalam 7 jam = 70 × 7 = 490 km."
    },
    image: null,
    boss: null
  },
  {
    id: 178,
    code: "N8-12",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Seorang pengendara sepeda motor menempuh jarak 180 km dalam 2 jam. Berapa waktu yang dibutuhkan untuk menempuh jarak 450 km dengan kecepatan yang sama?",
    options: [
      "4,5 jam",
      "5 jam",
      "6 jam",
      "4 jam",
      "5,5 jam"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 5; 4,5 lebih kecil 0,5 dari hasil yang benar.",
      B: "Dihitung dari data pada soal, jawaban yang benar adalah 5 jam.",
      C: "Hasil yang benar adalah 5; 6 lebih besar 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 5; 4 lebih kecil 1 dari hasil yang benar.",
      E: "Hasil yang benar adalah 5; 5,5 lebih besar 0,5 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 179,
    code: "N8-13",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Dewi menabung Rp60.000 per minggu. Setelah 9 minggu, ia memakai 1/3 tabungannya untuk membeli buku. Berapa sisa tabungan Dewi?",
    options: [
      "Rp360.000",
      "Rp380.000",
      "Rp370.000",
      "Rp340.000",
      "Rp350.000"
    ],
    k: "A",
    expOpts: {
      A: "Total tabungan = Rp60.000 × 9 = Rp540.000; dipakai 1/3 × Rp540.000 = Rp180.000; sisa = Rp540.000 − Rp180.000 = Rp360.000.",
      B: "Hasil yang benar adalah 360000; 380000 lebih besar 20000 dari hasil yang benar.",
      C: "Hasil yang benar adalah 360000; 370000 lebih besar 10000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 360000; 340000 lebih kecil 20000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 360000; 350000 lebih kecil 10000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 180,
    code: "N8-14",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Fajar menabung Rp85.000 per minggu. Setelah 4 minggu, ia menambah tabungannya dengan Rp60.000 dari hadiah lomba, lalu memakai Rp100.000 untuk membeli tas. Berapa sisa tabungan Fajar?",
    options: [
      "Rp300.000",
      "Rp310.000",
      "Rp290.000",
      "Rp320.000",
      "Rp280.000"
    ],
    k: "A",
    expOpts: {
      A: "Dihitung dari data pada soal, jawaban yang benar adalah Rp300.000.",
      B: "Hasil yang benar adalah 300000; 310000 lebih besar 10000 dari hasil yang benar.",
      C: "Hasil yang benar adalah 300000; 290000 lebih kecil 10000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 300000; 320000 lebih besar 20000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 300000; 280000 lebih kecil 20000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 181,
    code: "N8-15",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Harga 4 kg gula adalah Rp68.000. Berapa harga 9 kg gula yang sama?",
    options: [
      "Rp144.000",
      "Rp153.000",
      "Rp162.000",
      "Rp158.000",
      "Rp149.000"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 153000; 144000 lebih kecil 9000 dari hasil yang benar.",
      B: "Harga 1 kg = Rp68.000 : 4 = Rp17.000; harga 9 kg = Rp17.000 × 9 = Rp153.000.",
      C: "Hasil yang benar adalah 153000; 162000 lebih besar 9000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 153000; 158000 lebih besar 5000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 153000; 149000 lebih kecil 4000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 182,
    code: "N8-16",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah pabrik menghasilkan 240 botol minuman dalam 6 jam. Berapa botol yang dihasilkan dalam 11 jam dengan kecepatan yang sama?",
    options: [
      "420 botol",
      "480 botol",
      "400 botol",
      "440 botol",
      "460 botol"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 440; 420 lebih kecil 20 dari hasil yang benar.",
      B: "Hasil yang benar adalah 440; 480 lebih besar 40 dari hasil yang benar.",
      C: "Hasil yang benar adalah 440; 400 lebih kecil 40 dari hasil yang benar.",
      D: "Dihitung dari data pada soal, jawaban yang benar adalah 440 botol.",
      E: "Hasil yang benar adalah 440; 460 lebih besar 20 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 183,
    code: "N8-17",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Persediaan beras cukup untuk 18 orang selama 12 hari. Jika orangnya menjadi 24 orang, persediaan itu cukup selama … hari.",
    options: [
      "11",
      "9",
      "7",
      "10",
      "8"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 9; 11 lebih besar 2 dari hasil yang benar.",
      B: "Total persediaan = 18 orang × 12 hari = 216 orang-hari; untuk 24 orang cukup selama 216 : 24 = 9 hari (berbalik nilai).",
      C: "Hasil yang benar adalah 9; 7 lebih kecil 2 dari hasil yang benar.",
      D: "Hasil yang benar adalah 9; 10 lebih besar 1 dari hasil yang benar.",
      E: "Hasil yang benar adalah 9; 8 lebih kecil 1 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 184,
    code: "N8-18",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah pekerjaan selesai dalam 20 hari oleh 9 pekerja. Jika dikerjakan 12 pekerja dengan kemampuan sama, pekerjaan selesai dalam … hari.",
    options: [
      "15",
      "17",
      "13",
      "16",
      "14"
    ],
    k: "A",
    expOpts: {
      A: "Total usaha = 20 hari × 9 pekerja = 180 hari-pekerja; dengan 12 pekerja selesai dalam 180 : 12 = 15 hari (berbalik nilai).",
      B: "Hasil yang benar adalah 15; 17 lebih besar 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 15; 13 lebih kecil 2 dari hasil yang benar.",
      D: "Hasil yang benar adalah 15; 16 lebih besar 1 dari hasil yang benar.",
      E: "Hasil yang benar adalah 15; 14 lebih kecil 1 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 185,
    code: "N8-19",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah kolam dikosongkan oleh 3 pompa dalam 8 jam. Jika dipakai 4 pompa dengan kemampuan sama, kolam itu kosong dalam … jam.",
    options: [
      "7 jam",
      "8 jam",
      "5 jam",
      "9 jam",
      "6 jam"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 6; 7 lebih besar 1 dari hasil yang benar.",
      B: "Hasil yang benar adalah 6; 8 lebih besar 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 6; 5 lebih kecil 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 6; 9 lebih besar 3 dari hasil yang benar.",
      E: "Dihitung dari data pada soal, jawaban yang benar adalah 6 jam."
    },
    image: null,
    boss: null
  },
  {
    id: 186,
    code: "N8-20",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Umur kakak dua kali umur adiknya. Jumlah umur mereka berdua adalah 45 tahun. Berapa umur kakak sekarang?",
    options: [
      "28 tahun",
      "34 tahun",
      "30 tahun",
      "36 tahun",
      "32 tahun"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 30; 28 lebih kecil 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 30; 34 lebih besar 4 dari hasil yang benar.",
      C: "Dihitung dari data pada soal, jawaban yang benar adalah 30 tahun.",
      D: "Hasil yang benar adalah 30; 36 lebih besar 6 dari hasil yang benar.",
      E: "Hasil yang benar adalah 30; 32 lebih besar 2 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 187,
    code: "N8-21",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Lima tahun yang lalu umur Budi 3 kali umur adiknya. Jika umur adik sekarang 11 tahun, berapa umur Budi sekarang?",
    options: [
      "23 tahun",
      "25 tahun",
      "21 tahun",
      "24 tahun",
      "22 tahun"
    ],
    k: "A",
    expOpts: {
      A: "Dihitung dari data pada soal, jawaban yang benar adalah 23 tahun.",
      B: "Hasil yang benar adalah 23; 25 lebih besar 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 23; 21 lebih kecil 2 dari hasil yang benar.",
      D: "Hasil yang benar adalah 23; 24 lebih besar 1 dari hasil yang benar.",
      E: "Hasil yang benar adalah 23; 22 lebih kecil 1 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 188,
    code: "N8-22",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Umur paman lima kali umur keponakannya. Selisih umur mereka adalah 32 tahun. Berapa umur keponakan sekarang?",
    options: [
      "6 tahun",
      "10 tahun",
      "12 tahun",
      "9 tahun",
      "8 tahun"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 8; 6 lebih kecil 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 8; 10 lebih besar 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 8; 12 lebih besar 4 dari hasil yang benar.",
      D: "Hasil yang benar adalah 8; 9 lebih besar 1 dari hasil yang benar.",
      E: "Dihitung dari data pada soal, jawaban yang benar adalah 8 tahun."
    },
    image: null,
    boss: null
  },
  {
    id: 195,
    code: "N10-01",
    cat: "Numerik",
    type: "Deret/pola dalam tabel",
    q: "Dalam sebuah tabel barisan aritmetika, suku ke-4 bernilai 29 dan suku ke-9 bernilai 64. Berapa nilai suku ke-13?",
    options: [
      "86",
      "92",
      "89",
      "95",
      "98"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 92; 86 lebih kecil 6 dari hasil yang benar.",
      B: "Barisan aritmetika: beda = (64 − 29) : (9 − 4) = 7; suku ke-13 = 64 + 4 × 7 = 92.",
      C: "Hasil yang benar adalah 92; 89 lebih kecil 3 dari hasil yang benar.",
      D: "Hasil yang benar adalah 92; 95 lebih besar 3 dari hasil yang benar.",
      E: "Hasil yang benar adalah 92; 98 lebih besar 6 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 196,
    code: "N10-02",
    cat: "Numerik",
    type: "Deret/pola dalam tabel",
    q: "Dalam sebuah tabel barisan aritmetika, suku ke-3 bernilai 41 dan suku ke-8 bernilai 76. Berapa nilai suku ke-12?",
    options: [
      "98",
      "100",
      "104",
      "102",
      "106"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 104; 98 lebih kecil 6 dari hasil yang benar.",
      B: "Hasil yang benar adalah 104; 100 lebih kecil 4 dari hasil yang benar.",
      C: "Barisan aritmetika: beda = (76 − 41) : (8 − 3) = 7; suku ke-12 = 76 + 4 × 7 = 104.",
      D: "Hasil yang benar adalah 104; 102 lebih kecil 2 dari hasil yang benar.",
      E: "Hasil yang benar adalah 104; 106 lebih besar 2 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 197,
    code: "N10-03",
    cat: "Numerik",
    type: "Deret/pola dalam tabel",
    q: "Dalam sebuah tabel barisan aritmetika, suku ke-5 bernilai 53 dan suku ke-11 bernilai 89. Berapa nilai suku ke-15?",
    options: [
      "107",
      "110",
      "115",
      "113",
      "117"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 113; 107 lebih kecil 6 dari hasil yang benar.",
      B: "Hasil yang benar adalah 113; 110 lebih kecil 3 dari hasil yang benar.",
      C: "Hasil yang benar adalah 113; 115 lebih besar 2 dari hasil yang benar.",
      D: "Barisan aritmetika: beda = (89 − 53) : (11 − 5) = 6; suku ke-15 = 89 + 4 × 6 = 113.",
      E: "Hasil yang benar adalah 113; 117 lebih besar 4 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 198,
    code: "N10-04",
    cat: "Numerik",
    type: "Deret/pola dalam tabel",
    q: "Perhatikan tabel berikut (kolom 1, kolom 2, kolom 3): Baris 1: 9 | 5 | 40. Baris 2: 7 | 4 | 24. Baris 3: 12 | 3 | 33. Baris 4: 8 | 6 | ? Berapa nilai yang tepat untuk tanda tanya?",
    options: [
      "40",
      "42",
      "44",
      "46",
      "48"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 42; 40 lebih kecil 2 dari hasil yang benar.",
      B: "Pada setiap baris, kolom ketiga = kolom pertama × kolom kedua lalu dikurangi kolom kedua: 9 × 5 = 40; maka baris target = 42.",
      C: "Hasil yang benar adalah 42; 44 lebih besar 2 dari hasil yang benar.",
      D: "Hasil yang benar adalah 42; 46 lebih besar 4 dari hasil yang benar.",
      E: "Hasil yang benar adalah 42; 48 lebih besar 6 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 199,
    code: "N10-05",
    cat: "Numerik",
    type: "Deret/pola dalam tabel",
    q: "Perhatikan matriks angka 3×3 berikut: Baris 1: 6 | 5 | 28. Baris 2: 7 | 4 | 26. Baris 3: 9 | 3 | ? Berapa nilai yang tepat untuk tanda tanya?",
    options: [
      "23",
      "24",
      "27",
      "26",
      "25"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 25; 23 lebih kecil 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 25; 24 lebih kecil 1 dari hasil yang benar.",
      C: "Hasil yang benar adalah 25; 27 lebih besar 2 dari hasil yang benar.",
      D: "Hasil yang benar adalah 25; 26 lebih besar 1 dari hasil yang benar.",
      E: "Pada setiap baris, kolom ketiga = kolom pertama × kolom kedua lalu dikurangi 2: 6 × 5 lalu dikurangi 2 = 28; maka baris target = 25."
    },
    image: null,
    boss: null
  },
  {
    id: 205,
    code: "N12-01",
    cat: "Numerik",
    type: "Soal cerita: optimasi kombinasi",
    q: "Panitia membutuhkan minimal 150 kotak snack dan kelebihan maksimal 10 kotak (total 150–160 kotak). Paket A berisi 20 kotak seharga Rp180.000, paket B berisi 30 kotak seharga Rp250.000, paket C berisi 50 kotak seharga Rp400.000 dan stok paket C maksimal 2 paket. Kombinasi mana yang memenuhi semua syarat dengan biaya paling murah?",
    options: [
      "2 paket C + 1 paket B + 1 paket A (Rp1.230.000)",
      "3 paket C (Rp1.200.000)",
      "1 paket C + 3 paket B + 1 paket A (Rp1.330.000)",
      "5 paket A + 2 paket B (Rp1.400.000)",
      "2 paket C + 3 paket A (Rp1.340.000)"
    ],
    k: "A",
    expOpts: {
      A: "Total 2×50 + 1×30 + 1×20 = 150 kotak — dalam rentang 150–160 kotak; biaya 2×RpRp400.000 + 1×RpRp250.000 + 1×RpRp180.000 = Rp1.230.000 adalah yang paling murah di antara kombinasi yang memenuhi semua syarat.",
      B: "Memakai 3 paket C, padahal stok paket C maksimal 2 paket.",
      C: "Memenuhi semua syarat (total 1×50 + 3×30 + 1×20 = 160 kotak), tetapi biayanya Rp1.330.000 — lebih mahal Rp100.000 dari jawaban benar (Rp1.230.000).",
      D: "Memenuhi semua syarat (total 5×20 + 2×30 = 160 kotak), tetapi biayanya Rp1.400.000 — lebih mahal Rp170.000 dari jawaban benar (Rp1.230.000).",
      E: "Memenuhi semua syarat (total 2×50 + 3×20 = 160 kotak), tetapi biayanya Rp1.340.000 — lebih mahal Rp110.000 dari jawaban benar (Rp1.230.000)."
    },
    image: null,
    boss: null
  },
  {
    id: 206,
    code: "N12-02",
    cat: "Numerik",
    type: "Soal cerita: optimasi kombinasi",
    q: "Sekolah membutuhkan minimal 200 buku tulis dengan kelebihan maksimal 20 buku (total 200–220 buku). Paket X berisi 25 buku Rp100.000, paket Y berisi 40 buku Rp150.000, paket Z berisi 60 buku Rp210.000; paket Z mendapat diskon 10% (menjadi Rp189.000 per paket) jika membeli 3 paket Z atau lebih. Kombinasi mana yang memenuhi semua syarat dengan biaya paling murah?",
    options: [
      "5 paket Y (Rp750.000)",
      "2 paket Z + 2 paket Y (Rp720.000)",
      "3 paket Z + 1 paket Y (Rp717.000)",
      "3 paket Z (Rp567.000)",
      "8 paket X (Rp800.000)"
    ],
    k: "C",
    expOpts: {
      A: "Memenuhi semua syarat (total 5×40 = 200 buku), tetapi biayanya Rp750.000 — lebih mahal Rp33.000 dari jawaban benar (Rp717.000).",
      B: "Memenuhi semua syarat (total 2×60 + 2×40 = 200 buku), tetapi biayanya Rp720.000 — lebih mahal Rp3.000 dari jawaban benar (Rp717.000).",
      C: "Total 3×60 + 1×40 = 220 buku — dalam rentang 200–220 buku; biaya 3×RpRp189.000 + 1×RpRp150.000 = Rp717.000 adalah yang paling murah di antara kombinasi yang memenuhi semua syarat.",
      D: "Total hanya 180 buku, kurang dari minimal 200 buku.",
      E: "Memenuhi semua syarat (total 8×25 = 200 buku), tetapi biayanya Rp800.000 — lebih mahal Rp83.000 dari jawaban benar (Rp717.000)."
    },
    image: null,
    boss: null
  },
  {
    id: 207,
    code: "N12-03",
    cat: "Numerik",
    type: "Soal cerita: optimasi kombinasi",
    q: "Sebuah acara membutuhkan minimal 90 porsi nasi kotak dengan kelebihan maksimal 10 porsi (total 90–100 porsi). Paket P berisi 15 porsi Rp450.000, paket Q berisi 20 porsi Rp560.000, paket R berisi 30 porsi Rp780.000; paket R maksimal 2 paket karena stok terbatas. Kombinasi mana yang memenuhi semua syarat dengan biaya paling murah?",
    options: [
      "6 paket P (Rp2.700.000)",
      "3 paket R (Rp2.340.000)",
      "2 paket R + 1 paket Q + 1 paket P (Rp2.570.000)",
      "2 paket R + 2 paket P (Rp2.460.000)",
      "1 paket R + 2 paket Q + 1 paket P (Rp2.350.000)"
    ],
    k: "D",
    expOpts: {
      A: "Memenuhi semua syarat (total 6×15 = 90 porsi), tetapi biayanya Rp2.700.000 — lebih mahal Rp240.000 dari jawaban benar (Rp2.460.000).",
      B: "Memakai 3 paket R, padahal stok paket R maksimal 2 paket.",
      C: "Memenuhi semua syarat (total 2×30 + 1×20 + 1×15 = 95 porsi), tetapi biayanya Rp2.570.000 — lebih mahal Rp110.000 dari jawaban benar (Rp2.460.000).",
      D: "Total 2×30 + 2×15 = 90 porsi — dalam rentang 90–100 porsi; biaya 2×RpRp780.000 + 2×RpRp450.000 = Rp2.460.000 adalah yang paling murah di antara kombinasi yang memenuhi semua syarat.",
      E: "Total hanya 85 porsi, kurang dari minimal 90 porsi."
    },
    image: null,
    boss: null
  },
  {
    id: 208,
    code: "N12-04",
    cat: "Numerik",
    type: "Soal cerita: optimasi kombinasi",
    q: "Toko membutuhkan minimal 160 goodie bag dengan kelebihan maksimal 15 buah (total 160–175 buah). Paket S berisi 20 buah Rp120.000, paket T berisi 35 buah Rp200.000, paket U berisi 50 buah Rp280.000; paket U mendapat diskon 5% (menjadi Rp266.000 per paket) jika membeli 3 paket U atau lebih. Kombinasi mana yang memenuhi semua syarat dengan biaya paling murah?",
    options: [
      "8 paket S (Rp960.000)",
      "4 paket T + 1 paket S (Rp920.000)",
      "3 paket U + 1 paket S (Rp918.000)",
      "2 paket U + 2 paket T (Rp960.000)",
      "3 paket U (Rp798.000)"
    ],
    k: "C",
    expOpts: {
      A: "Memenuhi semua syarat (total 8×20 = 160 buah), tetapi biayanya Rp960.000 — lebih mahal Rp42.000 dari jawaban benar (Rp918.000).",
      B: "Memenuhi semua syarat (total 4×35 + 1×20 = 160 buah), tetapi biayanya Rp920.000 — lebih mahal Rp2.000 dari jawaban benar (Rp918.000).",
      C: "Total 3×50 + 1×20 = 170 buah — dalam rentang 160–175 buah; biaya 3×RpRp266.000 + 1×RpRp120.000 = Rp918.000 adalah yang paling murah di antara kombinasi yang memenuhi semua syarat.",
      D: "Memenuhi semua syarat (total 2×50 + 2×35 = 170 buah), tetapi biayanya Rp960.000 — lebih mahal Rp42.000 dari jawaban benar (Rp918.000).",
      E: "Total hanya 150 buah, kurang dari minimal 160 buah."
    },
    image: null,
    boss: null
  },
  {
    id: 209,
    code: "N12-05",
    cat: "Numerik",
    type: "Soal cerita: optimasi kombinasi",
    q: "Panitia seminar membutuhkan minimal 250 seminar kit dengan kelebihan maksimal 20 kit (total 250–270 kit). Paket M berisi 30 kit Rp90.000, paket N berisi 50 kit Rp140.000, paket O berisi 80 kit Rp210.000; paket O maksimal 2 paket karena stok terbatas. Kombinasi mana yang memenuhi semua syarat dengan biaya paling murah?",
    options: [
      "5 paket N (Rp700.000)",
      "2 paket O + 1 paket N + 2 paket M (Rp740.000)",
      "3 paket O (Rp630.000)",
      "1 paket O + 3 paket N + 1 paket M (Rp720.000)",
      "4 paket N + 2 paket M (Rp740.000)"
    ],
    k: "A",
    expOpts: {
      A: "Total 5×50 = 250 kit — dalam rentang 250–270 kit; biaya 5×RpRp140.000 = Rp700.000 adalah yang paling murah di antara kombinasi yang memenuhi semua syarat.",
      B: "Memenuhi semua syarat (total 2×80 + 1×50 + 2×30 = 270 kit), tetapi biayanya Rp740.000 — lebih mahal Rp40.000 dari jawaban benar (Rp700.000).",
      C: "Total hanya 240 kit, kurang dari minimal 250 kit. Memakai 3 paket O, padahal stok paket O maksimal 2 paket.",
      D: "Memenuhi semua syarat (total 1×80 + 3×50 + 1×30 = 260 kit), tetapi biayanya Rp720.000 — lebih mahal Rp20.000 dari jawaban benar (Rp700.000).",
      E: "Memenuhi semua syarat (total 4×50 + 2×30 = 260 kit), tetapi biayanya Rp740.000 — lebih mahal Rp40.000 dari jawaban benar (Rp700.000)."
    },
    image: null,
    boss: null
  },
  {
    id: 210,
    code: "N13-01",
    cat: "Numerik",
    type: "Deret Fibonacci",
    q: "Perhatikan deret: 3, 5, 8, 13, 21, … Angka berikutnya adalah… (tiap suku = jumlah dua suku sebelumnya)",
    options: [
      "30",
      "32",
      "34",
      "33",
      "36"
    ],
    k: "C",
    expOpts: {
      A: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 34, bukan 30 — nilai 30 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 34, bukan 32 — nilai 32 pada posisi ke-1 tidak mengikuti pola.",
      C: "Polanya tiap suku adalah jumlah dua suku sebelumnya, sehingga lanjutan deretnya adalah 34.",
      D: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 34, bukan 33 — nilai 33 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 34, bukan 36 — nilai 36 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 211,
    code: "N13-02",
    cat: "Numerik",
    type: "Deret Fibonacci",
    q: "Perhatikan deret: 4, 7, 11, 18, 29, … Angka berikutnya adalah… (tiap suku = jumlah dua suku sebelumnya)",
    options: [
      "47",
      "45",
      "46",
      "44",
      "49"
    ],
    k: "A",
    expOpts: {
      A: "Polanya tiap suku adalah jumlah dua suku sebelumnya, sehingga lanjutan deretnya adalah 47.",
      B: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 47, bukan 45 — nilai 45 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 47, bukan 46 — nilai 46 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 47, bukan 44 — nilai 44 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 47, bukan 49 — nilai 49 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 212,
    code: "N13-03",
    cat: "Numerik",
    type: "Deret Fibonacci",
    q: "Perhatikan deret: 5, 9, 14, 23, 37, … Angka berikutnya adalah… (tiap suku = jumlah dua suku sebelumnya)",
    options: [
      "55",
      "58",
      "62",
      "60",
      "65"
    ],
    k: "D",
    expOpts: {
      A: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 60, bukan 55 — nilai 55 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 60, bukan 58 — nilai 58 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 60, bukan 62 — nilai 62 pada posisi ke-1 tidak mengikuti pola.",
      D: "Polanya tiap suku adalah jumlah dua suku sebelumnya, sehingga lanjutan deretnya adalah 60.",
      E: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 60, bukan 65 — nilai 65 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 216,
    code: "F1-01",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan pola pada gambar. Gambar manakah yang tepat sebagai lanjutan?",
    options: [
      "Segi empat dengan 4 garis di dalamnya",
      "Lingkaran dengan 5 garis di dalamnya",
      "Segitiga dengan 4 garis di dalamnya",
      "Lingkaran dengan 4 garis di dalamnya",
      "Lingkaran tanpa garis di dalamnya"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi Lingkaran, bukan Segi empat.",
      B: "Salah pada jumlah garisnya: pola gambar memberi 4, bukan 5.",
      C: "Salah pada bentuknya: pola gambar memberi Lingkaran, bukan Segitiga.",
      D: "Pola gambarnya: jumlah garis di dalam bangun bertambah 1 setiap gambar (1, 2, 3), maka gambar berikutnya berisi 4 garis — yaitu Lingkaran dengan 4 garis di dalamnya.",
      E: "Salah pada jumlah garisnya: pola gambar memberi 4; opsi \"Lingkaran tanpa garis di dalamnya\" tidak memiliki garis yang sesuai."
    },
    image: "figural-images/F1-01.svg",
    boss: null
  },
  {
    id: 217,
    code: "F1-02",
    cat: "Figural",
    type: "Serial",
    q: "Deret bangun pada gambar berikut berlanjut dengan bangun yang mana?",
    options: [
      "Segi lima",
      "Segi empat",
      "Lingkaran",
      "Segi enam",
      "Segitiga"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Segi lima.",
      B: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Segi empat.",
      C: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Lingkaran.",
      D: "Pola gambarnya: jumlah sisi bangun bertambah 1 setiap gambar (3, 4, 5), maka gambar berikutnya adalah Segi enam.",
      E: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Segitiga."
    },
    image: "figural-images/F1-02.svg",
    boss: null
  },
  {
    id: 218,
    code: "F1-03",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan rangkaian huruf pada gambar. Huruf apakah yang muncul berikutnya?",
    options: [
      "H",
      "E",
      "G",
      "I",
      "F"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “H” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “E”.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: E.",
      C: "Opsi “G” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “E”.",
      D: "Opsi “I” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “E”.",
      E: "Opsi “F” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “E”."
    },
    image: "figural-images/F1-03.svg",
    boss: null
  },
  {
    id: 219,
    code: "F1-04",
    cat: "Figural",
    type: "Serial",
    q: "Hitung banyak bintang pada gambar, lalu tentukan gambar berikutnya.",
    options: [
      "14 bintang",
      "10 bintang",
      "9 bintang",
      "12 bintang",
      "11 bintang"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 10, bukan 14.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 10 bintang.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 10, bukan 9.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 10, bukan 12.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 10, bukan 11."
    },
    image: "figural-images/F1-04.svg",
    boss: null
  },
  {
    id: 220,
    code: "F1-05",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan sisi kotak yang diarsir pada gambar. Sisi mana yang diarsir pada kotak berikutnya?",
    options: [
      "Kotak dengan semua sisi diarsir",
      "Kotak dengan sisi bawah diarsir",
      "Kotak dengan sisi atas diarsir",
      "Kotak dengan sisi kiri diarsir",
      "Kotak dengan sisi kanan diarsir"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi kiri; opsi ini tidak memenuhinya.",
      B: "Salah pada arahnya: pola gambar memberi kiri, bukan bawah.",
      C: "Salah pada arahnya: pola gambar memberi kiri, bukan atas.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: Kotak dengan sisi kiri diarsir.",
      E: "Salah pada arahnya: pola gambar memberi kiri, bukan kanan."
    },
    image: "figural-images/F1-05.svg",
    boss: null
  },
  {
    id: 221,
    code: "F1-06",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan pergantian bangun pada gambar. Bangun apa yang muncul berikutnya?",
    options: [
      "Lingkaran",
      "Segi empat",
      "Bintang",
      "Segitiga",
      "Segi lima"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Lingkaran.",
      B: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Segi empat.",
      C: "Salah pada bentuknya: pola gambar memberi Segitiga; opsi ini tidak memenuhinya.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: Segitiga.",
      E: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Segi lima."
    },
    image: "figural-images/F1-06.svg",
    boss: null
  },
  {
    id: 222,
    code: "F1-07",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan warna kotak pada gambar. Kotak seperti apa yang muncul berikutnya?",
    options: [
      "Kotak bergaris",
      "Kotak tanpa warna",
      "Kotak abu-abu",
      "Kotak putih",
      "Kotak hitam"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada warnanya: pola gambar memberi “hitam”, bukan “bergaris” — opsi “Kotak bergaris” tidak memenuhinya; yang benar adalah “Kotak hitam”.",
      B: "Salah pada warnanya: pola gambar memberi “hitam”, bukan “tanpa warna” — opsi “Kotak tanpa warna” tidak memenuhinya; yang benar adalah “Kotak hitam”.",
      C: "Salah pada warnanya: pola gambar memberi hitam, bukan abu-abu.",
      D: "Salah pada warnanya: pola gambar memberi hitam, bukan putih.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: Kotak hitam."
    },
    image: "figural-images/F1-07.svg",
    boss: null
  },
  {
    id: 223,
    code: "F1-08",
    cat: "Figural",
    type: "Serial",
    q: "Amati arah panah yang bergantian pada gambar. Panah berikutnya menghadap ke mana?",
    options: [
      "Panah menghadap ke kiri",
      "Panah menghadap ke bawah",
      "Panah menghadap ke kanan",
      "Panah menghadap diagonal",
      "Panah menghadap ke atas"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi atas, bukan kiri.",
      B: "Salah pada arahnya: pola gambar memberi atas, bukan bawah.",
      C: "Salah pada arahnya: pola gambar memberi atas, bukan kanan.",
      D: "Salah pada arahnya: pola gambar memberi atas, bukan diagonal.",
      E: "Pola gambarnya: panah berputar 180 derajat searah jarum jam setiap langkah (0°, 180°, 0°, 180°), maka gambar berikutnya: panah menunjuk ke atas — yaitu Panah menghadap ke atas."
    },
    image: "figural-images/F1-08.svg",
    boss: null
  },
  {
    id: 224,
    code: "F1-09",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan jumlah bulan sabit pada gambar. Berapa bulan sabit pada gambar berikutnya?",
    options: [
      "9 bintang",
      "8 bulan sabit",
      "11 bulan sabit",
      "9 bulan sabit",
      "10 bulan sabit"
    ],
    k: "D",
    expOpts: {
      A: "Opsi ini tidak mengikuti pola pada gambar; lanjutan yang benar adalah 9 bulan sabit.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 8.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 11.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: 9 bulan sabit.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 10."
    },
    image: "figural-images/F1-09.svg",
    boss: null
  },
  {
    id: 225,
    code: "F1-10",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan garis-garis di dalam persegi panjang pada gambar. Gambar manakah yang melanjutkan deret?",
    options: [
      "Persegi panjang dengan 7 garis vertikal di dalamnya",
      "Persegi panjang dengan 6 garis vertikal di dalamnya",
      "Lingkaran dengan 7 garis vertikal di dalamnya",
      "Persegi panjang dengan 9 garis vertikal di dalamnya",
      "Persegi panjang dengan 8 garis vertikal di dalamnya"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: jumlah garis di dalam bangun bertambah 2 setiap gambar (1, 3, 5), maka gambar berikutnya berisi 7 garis — yaitu Persegi panjang dengan 7 garis vertikal di dalamnya.",
      B: "Salah pada jumlah garisnya: pola gambar memberi 7, bukan 6.",
      C: "Salah pada bentuknya: pola gambar memberi Persegi, bukan Lingkaran.",
      D: "Salah pada jumlah garisnya: pola gambar memberi 7, bukan 9.",
      E: "Salah pada jumlah garisnya: pola gambar memberi 7, bukan 8."
    },
    image: "figural-images/F1-10.svg",
    boss: null
  },
  {
    id: 226,
    code: "F1-11",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan banyak titik di dalam lingkaran pada gambar. Lingkaran berikutnya berisi berapa titik?",
    options: [
      "Lingkaran dengan 12 titik di dalamnya",
      "Lingkaran dengan 11 titik di dalamnya",
      "Segitiga dengan 12 titik di dalamnya",
      "Lingkaran dengan 10 titik di dalamnya",
      "Lingkaran dengan 13 titik di dalamnya"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: jumlah titik bertambah 3 setiap gambar (3, 6, 9), maka gambar berikutnya berisi 12 titik — yaitu Lingkaran dengan 12 titik di dalamnya.",
      B: "Salah pada jumlah titiknya: pola gambar memberi 12, bukan 11.",
      C: "Salah pada bentuknya: pola gambar memberi Lingkaran, bukan Segitiga.",
      D: "Salah pada jumlah titiknya: pola gambar memberi 12, bukan 10.",
      E: "Salah pada jumlah titiknya: pola gambar memberi 12, bukan 13."
    },
    image: "figural-images/F1-11.svg",
    boss: null
  },
  {
    id: 227,
    code: "F1-12",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan posisi titik kecil di dalam lingkaran pada gambar. Di mana posisi titik pada lingkaran berikutnya?",
    options: [
      "Lingkaran dengan titik kecil di atas (posisi jam 12)",
      "Lingkaran dengan titik kecil di kiri (posisi jam 9)",
      "Lingkaran dengan titik kecil di tengah",
      "Lingkaran dengan titik kecil di kanan (posisi jam 3)",
      "Lingkaran dengan titik kecil di bawah (posisi jam 6)"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah titiknya: pola gambar memberi 9, bukan 12.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: Lingkaran dengan titik kecil di kiri (posisi jam 9).",
      C: "Salah pada jumlah titiknya: pola gambar memberi 9; opsi \"Lingkaran dengan titik kecil di tengah\" tidak memiliki titik yang sesuai.",
      D: "Salah pada jumlah titiknya: pola gambar memberi 9, bukan 3.",
      E: "Salah pada jumlah titiknya: pola gambar memberi 9, bukan 6."
    },
    image: "figural-images/F1-12.svg",
    boss: null
  },
  {
    id: 228,
    code: "F1-13",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan letak sudut siku segitiga pada gambar. Di mana letak sudut siku pada segitiga berikutnya?",
    options: [
      "Segitiga siku-siku dengan sudut siku di kanan bawah",
      "Segitiga sama sisi",
      "Segitiga siku-siku dengan sudut siku di kiri bawah",
      "Segitiga siku-siku dengan sudut siku di kanan atas",
      "Segitiga siku-siku dengan sudut siku di kiri atas"
    ],
    k: "C",
    expOpts: {
      A: "Opsi ini tidak mengikuti pola pada gambar; lanjutan yang benar adalah Segitiga siku-siku dengan sudut siku di kiri bawah.",
      B: "Salah pada arahnya: pola gambar memberi bawah; opsi ini tidak memenuhinya.",
      C: "Pola gambarnya: panah berputar 90 derajat searah jarum jam setiap langkah (0°, 90°, 180°), maka gambar berikutnya: panah menunjuk ke kiri — yaitu Segitiga siku-siku dengan sudut siku di kiri bawah.",
      D: "Salah pada arahnya: pola gambar memberi “kiri bawah”, bukan “kanan atas” — opsi “Segitiga siku-siku dengan sudut siku di kanan atas” tidak mengikuti pola; yang benar adalah “Segitiga siku-siku dengan sudut siku di kiri bawah”.",
      E: "Salah pada arahnya: pola gambar memberi “kiri bawah”, bukan “kiri atas” — opsi “Segitiga siku-siku dengan sudut siku di kiri atas” tidak mengikuti pola; yang benar adalah “Segitiga siku-siku dengan sudut siku di kiri bawah”."
    },
    image: "figural-images/F1-13.svg",
    boss: null
  },
  {
    id: 229,
    code: "F1-14",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan arah bulan sabit pada gambar. Ke arah mana bulan sabit berikutnya menghadap?",
    options: [
      "Bulan purnama",
      "Bulan sabit menghadap ke bawah",
      "Bulan sabit menghadap ke kiri",
      "Bulan sabit menghadap ke atas",
      "Bulan sabit menghadap ke kanan"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi kiri; opsi ini tidak memenuhinya.",
      B: "Salah pada arahnya: pola gambar memberi kiri, bukan bawah.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: Bulan sabit menghadap ke kiri.",
      D: "Salah pada arahnya: pola gambar memberi kiri, bukan atas.",
      E: "Salah pada arahnya: pola gambar memberi kiri, bukan kanan."
    },
    image: "figural-images/F1-14.svg",
    boss: null
  },
  {
    id: 230,
    code: "F1-15",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan kemiringan garis pada gambar. Garis seperti apa yang muncul berikutnya?",
    options: [
      "Garis miring dari kiri atas ke kanan bawah",
      "Garis mendatar",
      "Garis miring putus-putus dari kiri bawah ke kanan atas",
      "Garis tegak",
      "Garis miring dari kiri bawah ke kanan atas"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi “kanan atas”, bukan “kiri atas” — opsi “Garis miring dari kiri atas ke kanan bawah” tidak mengikuti pola; yang benar adalah “Garis miring dari kiri bawah ke kanan atas”.",
      B: "Salah pada arahnya: pola gambar memberi “kanan atas”, bukan “mendatar” — opsi “Garis mendatar” tidak mengikuti pola; yang benar adalah “Garis miring dari kiri bawah ke kanan atas”.",
      C: "Opsi “Garis miring putus-putus dari kiri bawah ke kanan atas” tidak mengikuti pola pada gambar; yang benar adalah “Garis miring dari kiri bawah ke kanan atas”.",
      D: "Salah pada arahnya: pola gambar memberi “kanan atas”, bukan “tegak” — opsi “Garis tegak” tidak mengikuti pola; yang benar adalah “Garis miring dari kiri bawah ke kanan atas”.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: Garis miring dari kiri bawah ke kanan atas."
    },
    image: "figural-images/F1-15.svg",
    boss: null
  },
  {
    id: 231,
    code: "F1-16",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan jumlah sisi bangun pada gambar. Bangun berikutnya memiliki berapa sisi?",
    options: [
      "Segi lima",
      "Lingkaran",
      "Segi empat",
      "Segi enam",
      "Segi tujuh"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: jumlah sisi bangun berkurang 1 setiap gambar (8, 7, 6), maka gambar berikutnya adalah Segi lima.",
      B: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Lingkaran.",
      C: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Segi empat.",
      D: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Segi enam.",
      E: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Segi tujuh."
    },
    image: "figural-images/F1-16.svg",
    boss: null
  },
  {
    id: 232,
    code: "F1-17",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan pertambahan sisi bangun pada gambar. Bangun manakah yang melanjutkan deret?",
    options: [
      "Lingkaran",
      "Segi tujuh",
      "Segi sembilan",
      "Segi sepuluh",
      "Segi delapan"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi Segi sembilan, bukan Lingkaran.",
      B: "Salah pada bentuknya: pola gambar memberi Segi sembilan, bukan Segi tujuh.",
      C: "Pola gambarnya: jumlah sisi bangun bertambah 2 setiap gambar (3, 5, 7), maka gambar berikutnya adalah Segi sembilan.",
      D: "Salah pada bentuknya: pola gambar memberi Segi sembilan, bukan Segi sepuluh.",
      E: "Salah pada bentuknya: pola gambar memberi Segi sembilan, bukan Segi delapan."
    },
    image: "figural-images/F1-17.svg",
    boss: null
  },
  {
    id: 233,
    code: "F1-18",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan sudut kotak yang terpotong pada gambar. Bangun manakah yang melanjutkan deret?",
    options: [
      "Segi tujuh",
      "Kotak tanpa sudut terpotong",
      "Segi delapan",
      "Segi lima",
      "Segi enam"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: jumlah sisi bangun bertambah 1 setiap gambar (4, 5, 6), maka gambar berikutnya adalah Segi tujuh.",
      B: "Salah pada bentuknya: pola gambar memberi Segi tujuh, bukan Kotak.",
      C: "Salah pada bentuknya: pola gambar memberi Segi tujuh, bukan Segi delapan.",
      D: "Salah pada bentuknya: pola gambar memberi Segi tujuh, bukan Segi lima.",
      E: "Salah pada bentuknya: pola gambar memberi Segi tujuh, bukan Segi enam."
    },
    image: "figural-images/F1-18.svg",
    boss: null
  },
  {
    id: 234,
    code: "F1-19",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan perubahan ukuran lingkaran pada gambar. Lingkaran berikutnya berukuran bagaimana?",
    options: [
      "Lingkaran berukuran sedang",
      "Lingkaran berukuran besar",
      "Lingkaran yang sama berukuran sangat besar",
      "Segitiga berukuran besar",
      "Lingkaran kecil"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “Lingkaran berukuran sedang” tidak mengikuti pola pada gambar; yang benar adalah “Lingkaran yang sama berukuran sangat besar”.",
      B: "Opsi “Lingkaran berukuran besar” tidak mengikuti pola pada gambar; yang benar adalah “Lingkaran yang sama berukuran sangat besar”.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: Lingkaran yang sama berukuran sangat besar.",
      D: "Salah pada bentuknya: pola gambar memberi Lingkaran, bukan Segitiga.",
      E: "Opsi “Lingkaran kecil” tidak mengikuti pola pada gambar; yang benar adalah “Lingkaran yang sama berukuran sangat besar”."
    },
    image: "figural-images/F1-19.svg",
    boss: null
  },
  {
    id: 235,
    code: "F1-20",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan jumlah ujung bintang pada gambar. Bintang berikutnya memiliki berapa ujung?",
    options: [
      "Bintang dengan 6 ujung",
      "Bintang dengan 8 ujung",
      "Bintang dengan 7 ujung",
      "Bintang dengan 5 ujung",
      "Bintang dengan 9 ujung"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 6.",
      B: "Pola gambarnya: jumlah ujung bintang bertambah 1 setiap gambar (5, 6, 7), maka gambar berikutnya memiliki 8 ujung — yaitu Bintang dengan 8 ujung.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 7.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 5.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 9."
    },
    image: "figural-images/F1-20.svg",
    boss: null
  },
  {
    id: 236,
    code: "F1-21",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan pergantian bangun dan warnanya pada gambar. Bangun apa yang muncul berikutnya?",
    options: [
      "Segi empat hitam",
      "Segitiga hitam",
      "Segitiga putih",
      "Lingkaran putih",
      "Lingkaran hitam"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi Lingkaran, bukan Segi empat.",
      B: "Opsi “Segitiga hitam” tidak mengikuti pola pada gambar; yang benar adalah “Lingkaran hitam”.",
      C: "Salah pada bentuknya: pola gambar memberi “hitam”, bukan “putih” — opsi “Segitiga putih” tidak memenuhinya; yang benar adalah “Lingkaran hitam”.",
      D: "Salah pada warnanya: pola gambar memberi hitam, bukan putih.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: Lingkaran hitam."
    },
    image: "figural-images/F1-21.svg",
    boss: null
  },
  {
    id: 237,
    code: "F1-22",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan jumlah bintang yang bergantian pada gambar. Berapa bintang pada gambar berikutnya?",
    options: [
      "3 bintang",
      "4 bintang",
      "1 bulan sabit",
      "1 bintang",
      "2 bintang"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 1, bukan 3.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 1, bukan 4.",
      C: "Opsi ini tidak mengikuti pola pada gambar; lanjutan yang benar adalah 1 bintang.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: 1 bintang.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 1, bukan 2."
    },
    image: "figural-images/F1-22.svg",
    boss: null
  },
  {
    id: 238,
    code: "F1-23",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan urutan bangun pada gambar. Bangun apa yang muncul pada gambar keenam?",
    options: [
      "Lingkaran",
      "Bintang",
      "Kotak",
      "Segitiga",
      "Segi empat"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: Lingkaran.",
      B: "Salah pada bentuknya: pola gambar memberi Lingkaran; opsi ini tidak memenuhinya.",
      C: "Salah pada bentuknya: pola gambar memberi Lingkaran, bukan Kotak.",
      D: "Salah pada bentuknya: pola gambar memberi Lingkaran, bukan Segitiga.",
      E: "Salah pada bentuknya: pola gambar memberi Lingkaran, bukan Segi empat."
    },
    image: "figural-images/F1-23.svg",
    boss: null
  },
  {
    id: 239,
    code: "F1-24",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan rangkaian huruf pada gambar berikut. Huruf apakah yang muncul berikutnya?",
    options: [
      "J",
      "H",
      "G",
      "I",
      "F"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “J” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “G”.",
      B: "Opsi “H” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “G”.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: G.",
      D: "Opsi “I” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “G”.",
      E: "Opsi “F” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “G”."
    },
    image: "figural-images/F1-24.svg",
    boss: null
  },
  {
    id: 240,
    code: "F1-25",
    cat: "Figural",
    type: "Serial",
    q: "Rangkaian huruf pada gambar melompat dua huruf setiap langkah. Huruf berikutnya adalah huruf apa?",
    options: [
      "H",
      "J",
      "K",
      "L",
      "I"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “H” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “I”.",
      B: "Opsi “J” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “I”.",
      C: "Opsi “K” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “I”.",
      D: "Opsi “L” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “I”.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: I."
    },
    image: "figural-images/F1-25.svg",
    boss: null
  },
  {
    id: 241,
    code: "F1-26",
    cat: "Figural",
    type: "Serial",
    q: "Huruf-huruf pada gambar bergerak mundur. Huruf apakah yang muncul setelahnya?",
    options: [
      "C",
      "Z",
      "F",
      "B",
      "A"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “C” tidak mengikuti pola pada gambar; yang benar adalah “A”.",
      B: "Opsi “Z” tidak mengikuti pola pada gambar; yang benar adalah “A”.",
      C: "Opsi “F” tidak mengikuti pola pada gambar; yang benar adalah “A”.",
      D: "Opsi “B” tidak mengikuti pola pada gambar; yang benar adalah “A”.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: A."
    },
    image: "figural-images/F1-26.svg",
    boss: null
  },
  {
    id: 242,
    code: "F1-27",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan lompatan huruf pada deret di gambar. Huruf apa yang melanjutkan deret ini?",
    options: [
      "N",
      "M",
      "O",
      "K",
      "L"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “N” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “M”.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: M.",
      C: "Opsi “O” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “M”.",
      D: "Opsi “K” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “M”.",
      E: "Opsi “L” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “M”."
    },
    image: "figural-images/F1-27.svg",
    boss: null
  },
  {
    id: 243,
    code: "F1-28",
    cat: "Figural",
    type: "Serial",
    q: "Rangkaian huruf pada gambar berjalan mundur dari akhir alfabet. Huruf berikutnya adalah huruf apa?",
    options: [
      "T",
      "W",
      "X",
      "U",
      "V"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “T” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “V”.",
      B: "Opsi “W” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “V”.",
      C: "Opsi “X” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “V”.",
      D: "Opsi “U” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “V”.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: V."
    },
    image: "figural-images/F1-28.svg",
    boss: null
  },
  {
    id: 244,
    code: "F2-01",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan analogi gambar berikut. Gambar manakah yang melengkapi analogi ini?",
    options: [
      "10 sisi",
      "7 sisi",
      "6 sisi",
      "5 sisi",
      "8 sisi"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada jumlah sisinya: pola gambar memberi 8, bukan 10.",
      B: "Salah pada jumlah sisinya: pola gambar memberi 8, bukan 7.",
      C: "Salah pada jumlah sisinya: pola gambar memberi 8, bukan 6.",
      D: "Salah pada jumlah sisinya: pola gambar memberi 8, bukan 5.",
      E: "Hubungan pada gambar: pasangan pertama: bangun 6 sisi berpasangan dengan angka 6, jadi pasangan kedua: bangun 8 sisi berpasangan dengan angka 8."
    },
    image: "figural-images/F2-01.svg",
    boss: null
  },
  {
    id: 245,
    code: "F2-02",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Dua bangun pada pasangan pertama memiliki jumlah sisi tertentu. Gambar manakah yang tepat untuk pasangan kedua?",
    options: [
      "8 sisi",
      "7 sisi",
      "10 sisi",
      "9 sisi",
      "6 sisi"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: 8 sisi.",
      B: "Salah pada jumlah sisinya: pola gambar memberi 8, bukan 7.",
      C: "Salah pada jumlah sisinya: pola gambar memberi 8, bukan 10.",
      D: "Salah pada jumlah sisinya: pola gambar memberi 8, bukan 9.",
      E: "Salah pada jumlah sisinya: pola gambar memberi 8, bukan 6."
    },
    image: "figural-images/F2-02.svg",
    boss: null
  },
  {
    id: 246,
    code: "F2-03",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Sebuah bangun dibelah menjadi dua bagian pada pasangan pertama. Gambar manakah yang melengkapi pasangan kedua?",
    options: [
      "4 lingkaran",
      "2 segitiga",
      "2 setengah lingkaran",
      "2 segi empat",
      "2 persegi"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah lingkarannya: pola gambar memberi 2, bukan 4.",
      B: "Salah pada bentuknya: pola gambar memberi lingkaran, bukan segitiga.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: 2 setengah lingkaran.",
      D: "Salah pada bentuknya: pola gambar memberi lingkaran, bukan segi empat.",
      E: "Salah pada bentuknya: pola gambar memberi lingkaran, bukan persegi."
    },
    image: "figural-images/F2-03.svg",
    boss: null
  },
  {
    id: 247,
    code: "F2-04",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan hubungan kedua gambar di atas. Gambar manakah yang berpasangan dengan gambar ketiga?",
    options: [
      "Segi sembilan",
      "Segi enam",
      "Segi lima",
      "Segi delapan",
      "Segi tujuh"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi Segi delapan, bukan Segi sembilan.",
      B: "Salah pada bentuknya: pola gambar memberi Segi delapan, bukan Segi enam.",
      C: "Salah pada bentuknya: pola gambar memberi Segi delapan, bukan Segi lima.",
      D: "Pola gambarnya: jumlah sisi bangun bertambah 3 setiap gambar (3, 6), maka gambar berikutnya adalah Segi delapan.",
      E: "Salah pada bentuknya: pola gambar memberi Segi delapan, bukan Segi tujuh."
    },
    image: "figural-images/F2-04.svg",
    boss: null
  },
  {
    id: 248,
    code: "F2-05",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Pasangan gambar pertama mengikuti suatu aturan tentang sudut. Gambar manakah yang tepat untuk pasangan kedua?",
    options: [
      "8 sudut",
      "5 sudut",
      "3 sudut",
      "6 sudut",
      "4 sudut"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 8.",
      B: "Hubungan pada gambar: pasangan pertama: bangun 3 sisi berpasangan dengan angka 3, jadi pasangan kedua: bangun 5 sisi berpasangan dengan angka 5.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 3.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 6.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 4."
    },
    image: "figural-images/F2-05.svg",
    boss: null
  },
  {
    id: 249,
    code: "F2-06",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Gambar pertama diputar menjadi gambar kedua. Gambar manakah yang melengkapi pasangan kedua?",
    options: [
      "Panah menghadap ke kiri",
      "Panah menghadap ke kanan",
      "Panah menghadap diagonal",
      "Panah menghadap ke bawah",
      "Panah menghadap ke atas"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi atas, bukan kiri.",
      B: "Salah pada arahnya: pola gambar memberi atas, bukan kanan.",
      C: "Salah pada arahnya: pola gambar memberi atas, bukan diagonal.",
      D: "Salah pada arahnya: pola gambar memberi atas, bukan bawah.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: Panah menghadap ke atas."
    },
    image: "figural-images/F2-06.svg",
    boss: null
  },
  {
    id: 250,
    code: "F2-07",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan letak titik pada gambar pertama dan kedua. Gambar manakah yang berpasangan dengan gambar ketiga?",
    options: [
      "Lingkaran dengan titik di kanan",
      "Lingkaran tanpa titik",
      "Lingkaran dengan titik di kiri",
      "Lingkaran dengan titik di atas",
      "Lingkaran dengan titik di bawah"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: Lingkaran dengan titik di kanan.",
      B: "Salah pada arahnya: pola gambar memberi kanan; opsi ini tidak memenuhinya.",
      C: "Salah pada arahnya: pola gambar memberi kanan, bukan kiri.",
      D: "Salah pada arahnya: pola gambar memberi kanan, bukan atas.",
      E: "Salah pada arahnya: pola gambar memberi kanan, bukan bawah."
    },
    image: "figural-images/F2-07.svg",
    boss: null
  },
  {
    id: 251,
    code: "F2-08",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Gambar pertama dicerminkan menjadi gambar kedua. Gambar manakah yang tepat untuk pasangan kedua?",
    options: [
      "Segitiga menghadap ke kiri",
      "Segitiga menghadap ke kanan",
      "Segitiga menghadap ke bawah",
      "Segitiga menghadap diagonal",
      "Segitiga menghadap ke atas"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: Segitiga menghadap ke kiri.",
      B: "Salah pada arahnya: pola gambar memberi kiri, bukan kanan.",
      C: "Salah pada arahnya: pola gambar memberi kiri, bukan bawah.",
      D: "Salah pada arahnya: pola gambar memberi kiri, bukan diagonal.",
      E: "Salah pada arahnya: pola gambar memberi kiri, bukan atas."
    },
    image: "figural-images/F2-08.svg",
    boss: null
  },
  {
    id: 252,
    code: "F2-09",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Pasangan pertama menunjukkan hasil pencerminan suatu bangun. Gambar manakah yang melengkapi pasangan kedua?",
    options: [
      "Bulan purnama",
      "Bulan sabit menghadap ke kanan",
      "Bulan sabit menghadap ke kiri",
      "Bulan sabit menghadap ke atas",
      "Bulan sabit menghadap ke bawah"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi kiri; opsi ini tidak memenuhinya.",
      B: "Salah pada arahnya: pola gambar memberi kiri, bukan kanan.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: Bulan sabit menghadap ke kiri.",
      D: "Salah pada arahnya: pola gambar memberi kiri, bukan atas.",
      E: "Salah pada arahnya: pola gambar memberi kiri, bukan bawah."
    },
    image: "figural-images/F2-09.svg",
    boss: null
  },
  {
    id: 253,
    code: "F2-10",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan jumlah sisi bangun pada pasangan pertama. Gambar manakah yang melengkapi pasangan kedua?",
    options: [
      "10 sisi",
      "8 sisi",
      "11 sisi",
      "9 sisi",
      "7 sisi"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada jumlah sisinya: pola gambar memberi 9, bukan 10.",
      B: "Salah pada jumlah sisinya: pola gambar memberi 9, bukan 8.",
      C: "Salah pada jumlah sisinya: pola gambar memberi 9, bukan 11.",
      D: "Hubungan pada gambar: pasangan pertama: bangun 7 sisi berpasangan dengan angka 7, jadi pasangan kedua: bangun 9 sisi berpasangan dengan angka 9.",
      E: "Salah pada jumlah sisinya: pola gambar memberi 9, bukan 7."
    },
    image: "figural-images/F2-10.svg",
    boss: null
  },
  {
    id: 254,
    code: "F2-11",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Gambar pertama berubah menjadi gambar kedua dengan menambah dua sisi. Gambar manakah yang berpasangan dengan gambar ketiga?",
    options: [
      "Segi lima",
      "Segi delapan",
      "Segi sepuluh",
      "Segi tujuh",
      "Segi sembilan"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi Segi delapan, bukan Segi lima.",
      B: "Pola gambarnya: jumlah sisi bangun bertambah 2 setiap gambar (5, 7), maka gambar berikutnya adalah Segi delapan.",
      C: "Salah pada bentuknya: pola gambar memberi Segi delapan, bukan Segi sepuluh.",
      D: "Salah pada bentuknya: pola gambar memberi Segi delapan, bukan Segi tujuh.",
      E: "Salah pada bentuknya: pola gambar memberi Segi delapan, bukan Segi sembilan."
    },
    image: "figural-images/F2-11.svg",
    boss: null
  },
  {
    id: 255,
    code: "F2-12",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Gambar pertama diputar setengah putaran menjadi gambar kedua. Gambar manakah yang tepat untuk pasangan kedua?",
    options: [
      "Panah menghadap ke kiri",
      "Panah menghadap ke kanan",
      "Panah menghadap diagonal",
      "Panah menghadap ke atas",
      "Panah menghadap ke bawah"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: jumlah sisi bangun berkurang 4 setiap gambar (7, 3), maka gambar berikutnya adalah Panah menghadap ke kiri.",
      B: "Salah pada arahnya: pola gambar memberi kiri, bukan kanan.",
      C: "Salah pada arahnya: pola gambar memberi kiri, bukan diagonal.",
      D: "Salah pada arahnya: pola gambar memberi kiri, bukan atas.",
      E: "Salah pada arahnya: pola gambar memberi kiri, bukan bawah."
    },
    image: "figural-images/F2-12.svg",
    boss: null
  },
  {
    id: 256,
    code: "F2-13",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan arah kaki huruf pada pasangan pertama. Gambar manakah yang melengkapi pasangan kedua?",
    options: [
      "Huruf T dengan kaki ke kiri",
      "Huruf L dengan kaki ke kanan",
      "Huruf T dengan kaki ke kanan",
      "Huruf T dengan kaki ke bawah",
      "Huruf T dengan kaki ke atas"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi kanan, bukan kiri.",
      B: "Opsi ini tidak mengikuti pola pada gambar; lanjutan yang benar adalah Huruf T dengan kaki ke kanan.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: Huruf T dengan kaki ke kanan.",
      D: "Salah pada arahnya: pola gambar memberi kanan, bukan bawah.",
      E: "Salah pada arahnya: pola gambar memberi kanan, bukan atas."
    },
    image: "figural-images/F2-13.svg",
    boss: null
  },
  {
    id: 257,
    code: "F2-14",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Bulan sabit pada pasangan pertama diputar searah jarum jam. Gambar manakah yang berpasangan dengan gambar ketiga?",
    options: [
      "Panah menghadap diagonal",
      "Panah menghadap ke bawah",
      "Panah menghadap ke kanan",
      "Panah menghadap ke kiri",
      "Panah menghadap ke atas"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi kiri, bukan diagonal.",
      B: "Salah pada arahnya: pola gambar memberi kiri, bukan bawah.",
      C: "Salah pada arahnya: pola gambar memberi kiri, bukan kanan.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: Panah menghadap ke kiri.",
      E: "Salah pada arahnya: pola gambar memberi kiri, bukan atas."
    },
    image: "figural-images/F2-14.svg",
    boss: null
  },
  {
    id: 258,
    code: "F2-15",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Titik di dalam bangun berpindah tempat pada pasangan pertama. Gambar manakah yang tepat untuk pasangan kedua?",
    options: [
      "Lingkaran dengan titik hitam di bawah",
      "Lingkaran dengan titik hitam di kiri",
      "Lingkaran tanpa titik",
      "Lingkaran dengan titik hitam di atas",
      "Lingkaran dengan titik hitam di kanan"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi atas, bukan bawah.",
      B: "Salah pada arahnya: pola gambar memberi atas, bukan kiri.",
      C: "Salah pada warnanya: pola gambar memberi hitam; opsi ini tidak memenuhinya.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: Lingkaran dengan titik hitam di atas.",
      E: "Salah pada arahnya: pola gambar memberi atas, bukan kanan."
    },
    image: "figural-images/F2-15.svg",
    boss: null
  },
  {
    id: 259,
    code: "F2-16",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Huruf pertama berubah menjadi huruf kedua karena dicerminkan. Huruf manakah yang melengkapi pasangan kedua?",
    options: [
      "Huruf q",
      "Huruf g",
      "Huruf p",
      "Huruf b",
      "Huruf d"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: Huruf q.",
      B: "“Huruf g” tidak mengikuti pola pada gambar; lanjutan yang benar adalah “Huruf q”.",
      C: "“Huruf p” tidak mengikuti pola pada gambar; lanjutan yang benar adalah “Huruf q”.",
      D: "“Huruf b” tidak mengikuti pola pada gambar; lanjutan yang benar adalah “Huruf q”.",
      E: "“Huruf d” tidak mengikuti pola pada gambar; lanjutan yang benar adalah “Huruf q”."
    },
    image: "figural-images/F2-16.svg",
    boss: null
  },
  {
    id: 260,
    code: "F2-17",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Segitiga pada pasangan pertama dicerminkan ke arah berlawanan. Gambar manakah yang melengkapi pasangan kedua?",
    options: [
      "Garis miring dua arah",
      "Garis miring dari kiri bawah ke kanan atas",
      "Garis tegak",
      "Garis mendatar",
      "Garis miring dari kiri atas ke kanan bawah"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “Garis miring dua arah” tidak mengikuti pola pada gambar; menurut pola pencerminan, yang benar adalah “Garis miring dari kiri atas ke kanan bawah”.",
      B: "Opsi ini tidak mengikuti pola pada gambar; lanjutan yang benar adalah Garis miring dari kiri atas ke kanan bawah.",
      C: "Salah pada arahnya: pola pencerminan memberi “kiri atas”, bukan “tegak” — opsi “Garis tegak” tidak mengikuti pola; yang benar adalah “Garis miring dari kiri atas ke kanan bawah”.",
      D: "Salah pada arahnya: pola pencerminan memberi “kiri atas”, bukan “mendatar” — opsi “Garis mendatar” tidak mengikuti pola; yang benar adalah “Garis miring dari kiri atas ke kanan bawah”.",
      E: "Pola gambarnya: jumlah garis di dalam bangun bertambah -1 setiap gambar (1, 0), maka gambar berikutnya berisi -1 garis — yaitu Garis miring dari kiri atas ke kanan bawah."
    },
    image: "figural-images/F2-17.svg",
    boss: null
  },
  {
    id: 261,
    code: "F2-18",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Bulan sabit pada pasangan pertama dibalik dari atas ke bawah. Gambar manakah yang berpasangan dengan gambar ketiga?",
    options: [
      "Segitiga menghadap ke kanan",
      "Bintang",
      "Segitiga menghadap ke atas",
      "Segitiga menghadap ke bawah",
      "Segitiga menghadap ke kiri"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi bawah, bukan kanan.",
      B: "Salah pada bentuknya: pola gambar memberi Segitiga; opsi ini tidak memenuhinya.",
      C: "Salah pada arahnya: pola gambar memberi bawah, bukan atas.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: Segitiga menghadap ke bawah.",
      E: "Salah pada arahnya: pola gambar memberi bawah, bukan kiri."
    },
    image: "figural-images/F2-18.svg",
    boss: null
  },
  {
    id: 262,
    code: "F2-19",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Panah diagonal pada pasangan pertama dicerminkan. Gambar manakah yang tepat untuk pasangan kedua?",
    options: [
      "Segitiga siku-siku dengan sudut siku di kanan bawah",
      "Segitiga siku-siku dengan sudut siku di kanan atas",
      "Segitiga siku-siku dengan sudut siku di kiri atas",
      "Segitiga sama sisi",
      "Segitiga siku-siku dengan sudut siku di kiri bawah"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada arahnya: pola pencerminan memberi “kanan atas”, bukan “kanan bawah” — opsi “Segitiga siku-siku dengan sudut siku di kanan bawah” tidak mengikuti pola; yang benar adalah “Segitiga siku-siku dengan sudut siku di kanan atas”.",
      B: "Pola gambarnya: jumlah sisi bangun bertambah 4 setiap gambar (3, 7), maka gambar berikutnya adalah Segitiga siku-siku dengan sudut siku di kanan atas.",
      C: "Opsi ini tidak mengikuti pola pada gambar; lanjutan yang benar adalah Segitiga siku-siku dengan sudut siku di kanan atas.",
      D: "Salah pada arahnya: pola gambar memberi atas; opsi ini tidak memenuhinya.",
      E: "Salah pada arahnya: pola pencerminan memberi “kanan atas”, bukan “kiri bawah” — opsi “Segitiga siku-siku dengan sudut siku di kiri bawah” tidak mengikuti pola; yang benar adalah “Segitiga siku-siku dengan sudut siku di kanan atas”."
    },
    image: "figural-images/F2-19.svg",
    boss: null
  },
  {
    id: 263,
    code: "F2-20",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Tiga bangun pada pasangan pertama memiliki jumlah sisi tertentu. Gambar manakah yang melengkapi pasangan kedua?",
    options: [
      "12 sisi",
      "15 sisi",
      "16 sisi",
      "20 sisi",
      "14 sisi"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah sisinya: pola gambar memberi 16, bukan 12.",
      B: "Salah pada jumlah sisinya: pola gambar memberi 16, bukan 15.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: 16 sisi.",
      D: "Salah pada jumlah sisinya: pola gambar memberi 16, bukan 20.",
      E: "Salah pada jumlah sisinya: pola gambar memberi 16, bukan 14."
    },
    image: "figural-images/F2-20.svg",
    boss: null
  },
  {
    id: 264,
    code: "F2-21",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Jumlah titik di dalam bangun berubah pada pasangan pertama. Gambar manakah yang berpasangan dengan gambar ketiga?",
    options: [
      "Segi empat dengan 6 titik di dalamnya",
      "Segi empat dengan 5 titik di dalamnya",
      "Segi empat dengan 3 titik di dalamnya",
      "Segi empat dengan 7 titik di dalamnya",
      "Segi empat dengan 4 titik di dalamnya"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: Segi empat dengan 6 titik di dalamnya.",
      B: "Salah pada jumlah titiknya: pola gambar memberi 6, bukan 5.",
      C: "Salah pada jumlah titiknya: pola gambar memberi 6, bukan 3.",
      D: "Salah pada jumlah titiknya: pola gambar memberi 6, bukan 7.",
      E: "Salah pada jumlah titiknya: pola gambar memberi 6, bukan 4."
    },
    image: "figural-images/F2-21.svg",
    boss: null
  },
  {
    id: 265,
    code: "F2-22",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Empat bangun pada pasangan pertama memiliki jumlah sisi tertentu. Gambar manakah yang tepat untuk pasangan kedua?",
    options: [
      "18 sisi",
      "17 sisi",
      "20 sisi",
      "16 sisi",
      "15 sisi"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: 18 sisi.",
      B: "Salah pada jumlah sisinya: pola gambar memberi 18, bukan 17.",
      C: "Salah pada jumlah sisinya: pola gambar memberi 18, bukan 20.",
      D: "Salah pada jumlah sisinya: pola gambar memberi 18, bukan 16.",
      E: "Salah pada jumlah sisinya: pola gambar memberi 18, bukan 15."
    },
    image: "figural-images/F2-22.svg",
    boss: null
  },
  {
    id: 266,
    code: "F2-23",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Jumlah bangun bertambah satu pada pasangan pertama. Gambar manakah yang melengkapi pasangan kedua?",
    options: [
      "4 segitiga",
      "7 segitiga",
      "5 segitiga",
      "3 segitiga",
      "6 segitiga"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 4.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 7.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: 5 segitiga.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 3.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 6."
    },
    image: "figural-images/F2-23.svg",
    boss: null
  },
  {
    id: 267,
    code: "F2-24",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Jumlah bintang di dalam bangun berubah pada pasangan pertama. Gambar manakah yang berpasangan dengan gambar ketiga?",
    options: [
      "Lingkaran dengan 7 bintang di dalamnya",
      "Lingkaran dengan 5 bintang di dalamnya",
      "Lingkaran dengan 4 bintang di dalamnya",
      "Lingkaran dengan 6 bintang di dalamnya",
      "Lingkaran dengan 3 bintang di dalamnya"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada jumlah lingkarannya: pola gambar memberi 6, bukan 7.",
      B: "Salah pada jumlah lingkarannya: pola gambar memberi 6, bukan 5.",
      C: "Salah pada jumlah lingkarannya: pola gambar memberi 6, bukan 4.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: Lingkaran dengan 6 bintang di dalamnya.",
      E: "Salah pada jumlah lingkarannya: pola gambar memberi 6, bukan 3."
    },
    image: "figural-images/F2-24.svg",
    boss: null
  },
  {
    id: 268,
    code: "F2-25",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Sebuah bangun dibelah menjadi dua bagian yang sama pada pasangan pertama. Gambar manakah yang tepat untuk pasangan kedua?",
    options: [
      "2 persegi panjang",
      "2 segitiga",
      "2 lingkaran",
      "2 segi lima",
      "4 segitiga"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi segitiga, bukan persegi.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 2 segitiga.",
      C: "Salah pada bentuknya: pola gambar memberi segitiga, bukan lingkaran.",
      D: "Salah pada bentuknya: pola gambar memberi segitiga, bukan segi lima.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 2, bukan 4."
    },
    image: "figural-images/F2-25.svg",
    boss: null
  },
  {
    id: 269,
    code: "F2-26",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan jumlah sudut bangun pada pasangan pertama. Gambar manakah yang melengkapi pasangan kedua?",
    options: [
      "8 sudut",
      "10 sudut",
      "9 sudut",
      "6 sudut",
      "7 sudut"
    ],
    k: "A",
    expOpts: {
      A: "Hubungan pada gambar: pasangan pertama: bangun 6 sisi berpasangan dengan angka 6, jadi pasangan kedua: bangun 8 sisi berpasangan dengan angka 8.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 10.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 9.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 6.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 7."
    },
    image: "figural-images/F2-26.svg",
    boss: null
  },
  {
    id: 270,
    code: "F2-27",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Sebuah bangun dibelah menjadi empat bagian pada pasangan pertama. Gambar manakah yang berpasangan dengan gambar ketiga?",
    options: [
      "2 segitiga",
      "4 lingkaran",
      "2 persegi panjang",
      "4 persegi",
      "4 segitiga"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “2 segitiga” tidak mengikuti pola pada gambar; yang benar adalah “4 segitiga”.",
      B: "Salah pada bentuknya: pola gambar memberi segitiga, bukan lingkaran.",
      C: "Opsi “2 persegi panjang” tidak mengikuti pola pada gambar; yang benar adalah “4 segitiga”.",
      D: "Salah pada bentuknya: pola gambar memberi segitiga, bukan persegi.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: 4 segitiga."
    },
    image: "figural-images/F2-27.svg",
    boss: null
  },
  {
    id: 271,
    code: "F2-28",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Sebuah bangun dipotong salah satu sudutnya pada pasangan pertama. Gambar manakah yang tepat untuk pasangan kedua?",
    options: [
      "Lingkaran",
      "Segi enam",
      "Segi lima",
      "Segitiga",
      "Segi empat"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Lingkaran.",
      B: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Segi enam.",
      C: "Pola gambarnya: jumlah sisi bangun bertambah 1 setiap gambar (3, 4), maka gambar berikutnya adalah Segi lima.",
      D: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Segitiga.",
      E: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Segi empat."
    },
    image: "figural-images/F2-28.svg",
    boss: null
  },
  {
    id: 272,
    code: "F4-01",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan pola pada matriks 3x3 berikut. Isi apakah yang melengkapi kotak kosong itu?",
    options: [
      "10 segitiga",
      "8 segitiga",
      "7 segitiga",
      "6 segitiga",
      "9 segitiga"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 10.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 8 segitiga.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 7.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 6.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 9."
    },
    image: "figural-images/F4-01.svg",
    boss: null
  },
  {
    id: 273,
    code: "F4-02",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Matriks pada gambar mengikuti suatu pola baris dan kolom. Gambar manakah yang mengisi tanda tanya?",
    options: [
      "9 kotak",
      "8 kotak",
      "12 kotak",
      "10 kotak",
      "7 kotak"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: 9 kotak.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 8.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 12.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 10.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 7."
    },
    image: "figural-images/F4-02.svg",
    boss: null
  },
  {
    id: 274,
    code: "F4-03",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Amati susunan gambar dalam matriks berikut. Kotak manakah yang seharusnya menempati tanda tanya?",
    options: [
      "6 bintang",
      "3 bintang",
      "5 bintang",
      "7 bintang",
      "4 bintang"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 6.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 3.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: 5 bintang.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 7.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 5, bukan 4."
    },
    image: "figural-images/F4-03.svg",
    boss: null
  },
  {
    id: 275,
    code: "F4-04",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan gambar matriks 3x3 ini. Pola apakah yang berlaku, dan isi apa yang melengkapi kotak bertanda tanya?",
    options: [
      "9 lingkaran",
      "6 lingkaran",
      "5 lingkaran",
      "8 lingkaran",
      "7 lingkaran"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada jumlah lingkarannya: pola gambar memberi 7, bukan 9.",
      B: "Salah pada jumlah lingkarannya: pola gambar memberi 7, bukan 6.",
      C: "Salah pada jumlah lingkarannya: pola gambar memberi 7, bukan 5.",
      D: "Salah pada jumlah lingkarannya: pola gambar memberi 7, bukan 8.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: 7 lingkaran."
    },
    image: "figural-images/F4-04.svg",
    boss: null
  },
  {
    id: 276,
    code: "F4-05",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Lihat matriks gambar di bawah ini. Gambar apa yang paling tepat untuk kotak yang kosong?",
    options: [
      "11 titik",
      "9 titik",
      "7 titik",
      "10 titik",
      "8 titik"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah titiknya: pola gambar memberi 9, bukan 11.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 9 titik.",
      C: "Salah pada jumlah titiknya: pola gambar memberi 9, bukan 7.",
      D: "Salah pada jumlah titiknya: pola gambar memberi 9, bukan 10.",
      E: "Salah pada jumlah titiknya: pola gambar memberi 9, bukan 8."
    },
    image: "figural-images/F4-05.svg",
    boss: null
  },
  {
    id: 277,
    code: "F4-06",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan pola gambar pada matriks berikut. Manakah gambar yang melengkapi kotak bertanda tanya?",
    options: [
      "Panah menghadap ke atas",
      "Panah menghadap ke bawah",
      "Panah menghadap diagonal",
      "Panah menghadap ke kanan",
      "Panah menghadap ke kiri"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: Panah menghadap ke atas.",
      B: "Salah pada arahnya: pola gambar memberi atas, bukan bawah.",
      C: "Salah pada arahnya: pola gambar memberi atas, bukan diagonal.",
      D: "Salah pada arahnya: pola gambar memberi atas, bukan kanan.",
      E: "Salah pada arahnya: pola gambar memberi atas, bukan kiri."
    },
    image: "figural-images/F4-06.svg",
    boss: null
  },
  {
    id: 278,
    code: "F4-07",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Amati matriks 3x3 berikut dengan saksama. Isi apakah yang cocok untuk kotak kosong di sudut kanan bawah?",
    options: [
      "Panah menghadap ke kiri",
      "Panah menghadap diagonal",
      "Panah menghadap ke bawah",
      "Panah menghadap ke atas",
      "Panah menghadap ke kanan"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: Panah menghadap ke kiri.",
      B: "Salah pada arahnya: pola gambar memberi kiri, bukan diagonal.",
      C: "Salah pada arahnya: pola gambar memberi kiri, bukan bawah.",
      D: "Salah pada arahnya: pola gambar memberi kiri, bukan atas.",
      E: "Salah pada arahnya: pola gambar memberi kiri, bukan kanan."
    },
    image: "figural-images/F4-07.svg",
    boss: null
  },
  {
    id: 279,
    code: "F4-08",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Gambar-gambar dalam matriks berikut tersusun menurut suatu aturan. Gambar manakah yang mengisi tanda tanya?",
    options: [
      "Panah menghadap ke kiri",
      "Panah menghadap ke atas",
      "Panah menghadap ke bawah",
      "Panah menghadap diagonal",
      "Panah menghadap ke kanan"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi bawah, bukan kiri.",
      B: "Salah pada arahnya: pola gambar memberi bawah, bukan atas.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: Panah menghadap ke bawah.",
      D: "Salah pada arahnya: pola gambar memberi bawah, bukan diagonal.",
      E: "Salah pada arahnya: pola gambar memberi bawah, bukan kanan."
    },
    image: "figural-images/F4-08.svg",
    boss: null
  },
  {
    id: 280,
    code: "F4-09",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan matriks berikut. Berdasarkan pola baris dan kolomnya, gambar apa yang melengkapi kotak kosong?",
    options: [
      "11 segitiga",
      "7 segitiga",
      "9 segitiga",
      "8 segitiga",
      "10 segitiga"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 11.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 7.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: 9 segitiga.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 8.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 10."
    },
    image: "figural-images/F4-09.svg",
    boss: null
  },
  {
    id: 281,
    code: "F4-10",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Cermati susunan gambar pada matriks 3x3 ini. Kotak bertanda tanya harus diisi gambar yang mana?",
    options: [
      "10 bintang",
      "9 bintang",
      "12 bintang",
      "8 bintang",
      "7 bintang"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 10.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 9 bintang.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 12.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 8.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 7."
    },
    image: "figural-images/F4-10.svg",
    boss: null
  },
  {
    id: 282,
    code: "F4-11",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan gambar-gambar dalam kotak matriks berikut. Gambar manakah yang tepat untuk melengkapi pola itu?",
    options: [
      "13 lingkaran",
      "11 lingkaran",
      "12 lingkaran",
      "9 lingkaran",
      "10 lingkaran"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 13.",
      B: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 11.",
      C: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 12.",
      D: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 9.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: 10 lingkaran."
    },
    image: "figural-images/F4-11.svg",
    boss: null
  },
  {
    id: 283,
    code: "F4-12",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Amati pola yang terbentuk pada matriks gambar berikut. Isi apakah yang melengkapi kotak bertanda tanya?",
    options: [
      "4 titik",
      "2 titik",
      "6 titik",
      "5 titik",
      "3 titik"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada jumlah titiknya: pola gambar memberi 3, bukan 4.",
      B: "Salah pada jumlah titiknya: pola gambar memberi 3, bukan 2.",
      C: "Salah pada jumlah titiknya: pola gambar memberi 3, bukan 6.",
      D: "Salah pada jumlah titiknya: pola gambar memberi 3, bukan 5.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: 3 titik."
    },
    image: "figural-images/F4-12.svg",
    boss: null
  },
  {
    id: 284,
    code: "F4-13",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan matriks 3x3 pada gambar. Gambar apa yang seharusnya berada pada kotak kosong?",
    options: [
      "9 kotak",
      "11 kotak",
      "8 kotak",
      "10 kotak",
      "7 kotak"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 9.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 11.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: 8 kotak.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 10.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 8, bukan 7."
    },
    image: "figural-images/F4-13.svg",
    boss: null
  },
  {
    id: 285,
    code: "F4-14",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Lihatlah matriks gambar berikut. Manakah gambar yang melengkapi kotak bertanda tanya sesuai polanya?",
    options: [
      "12 segitiga",
      "10 segitiga",
      "8 segitiga",
      "9 segitiga",
      "7 segitiga"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 12.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 10.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 8.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: 9 segitiga.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 9, bukan 7."
    },
    image: "figural-images/F4-14.svg",
    boss: null
  },
  {
    id: 286,
    code: "F4-15",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan susunan gambar dalam matriks ini. Kotak kosong di kanan bawah diisi oleh gambar yang mana?",
    options: [
      "10 titik",
      "11 titik",
      "14 titik",
      "13 titik",
      "12 titik"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada jumlah titiknya: pola gambar memberi 12, bukan 10.",
      B: "Salah pada jumlah titiknya: pola gambar memberi 12, bukan 11.",
      C: "Salah pada jumlah titiknya: pola gambar memberi 12, bukan 14.",
      D: "Salah pada jumlah titiknya: pola gambar memberi 12, bukan 13.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: 12 titik."
    },
    image: "figural-images/F4-15.svg",
    boss: null
  },
  {
    id: 287,
    code: "F4-16",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Amati matriks berikut. Berdasarkan aturan baris dan kolomnya, gambar manakah yang mengisi tanda tanya?",
    options: [
      "14 bintang",
      "18 bintang",
      "12 bintang",
      "15 bintang",
      "16 bintang"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 16, bukan 14.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 16, bukan 18.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 16, bukan 12.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 16, bukan 15.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: 16 bintang."
    },
    image: "figural-images/F4-16.svg",
    boss: null
  },
  {
    id: 288,
    code: "F4-17",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan pola pada gambar matriks 3x3 berikut. Gambar apa yang tepat untuk kotak yang masih kosong?",
    options: [
      "12 lingkaran",
      "8 lingkaran",
      "10 lingkaran",
      "11 lingkaran",
      "9 lingkaran"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 12.",
      B: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 8.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: 10 lingkaran.",
      D: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 11.",
      E: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 9."
    },
    image: "figural-images/F4-17.svg",
    boss: null
  },
  {
    id: 289,
    code: "F4-18",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Cermati gambar matriks berikut. Isi kotak bertanda tanya adalah gambar yang mana?",
    options: [
      "16 kotak",
      "14 kotak",
      "15 kotak",
      "13 kotak",
      "12 kotak"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 14, bukan 16.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 14 kotak.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 14, bukan 15.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 14, bukan 13.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 14, bukan 12."
    },
    image: "figural-images/F4-18.svg",
    boss: null
  },
  {
    id: 290,
    code: "F4-19",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan matriks gambar di bawah. Gambar manakah yang melengkapi pola pada kotak kosong itu?",
    options: [
      "13 segitiga",
      "14 segitiga",
      "10 segitiga",
      "11 segitiga",
      "12 segitiga"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 11, bukan 13.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 11, bukan 14.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 11, bukan 10.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: 11 segitiga.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 11, bukan 12."
    },
    image: "figural-images/F4-19.svg",
    boss: null
  },
  {
    id: 291,
    code: "F4-20",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Amati susunan pada matriks 3x3 berikut. Gambar apakah yang cocok untuk mengisi tanda tanya?",
    options: [
      "10 lingkaran",
      "11 lingkaran",
      "8 lingkaran",
      "12 lingkaran",
      "9 lingkaran"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: 10 lingkaran.",
      B: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 11.",
      C: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 8.",
      D: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 12.",
      E: "Salah pada jumlah lingkarannya: pola gambar memberi 10, bukan 9."
    },
    image: "figural-images/F4-20.svg",
    boss: null
  },
  {
    id: 292,
    code: "F4-21",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Lihat matriks pada gambar berikut. Berdasarkan polanya, gambar manakah yang menempati kotak kosong?",
    options: [
      "10 titik",
      "7 titik",
      "9 titik",
      "8 titik",
      "6 titik"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada jumlah titiknya: pola gambar memberi 8, bukan 10.",
      B: "Salah pada jumlah titiknya: pola gambar memberi 8, bukan 7.",
      C: "Salah pada jumlah titiknya: pola gambar memberi 8, bukan 9.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: 8 titik.",
      E: "Salah pada jumlah titiknya: pola gambar memberi 8, bukan 6."
    },
    image: "figural-images/F4-21.svg",
    boss: null
  },
  {
    id: 293,
    code: "F4-22",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan gambar matriks berikut ini. Kotak bertanda tanya diisi oleh gambar yang mana?",
    options: [
      "13 kotak",
      "14 kotak",
      "12 kotak",
      "11 kotak",
      "10 kotak"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 12, bukan 13.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 12, bukan 14.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: 12 kotak.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 12, bukan 11.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 12, bukan 10."
    },
    image: "figural-images/F4-22.svg",
    boss: null
  },
  {
    id: 294,
    code: "F4-23",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Amati pola gambar dalam matriks 3x3 di bawah. Isi apakah yang melengkapi kotak kosong tersebut?",
    options: [
      "Panah menghadap ke kanan",
      "Panah menghadap ke kiri",
      "Panah menghadap diagonal",
      "Panah menghadap ke atas",
      "Panah menghadap ke bawah"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi bawah, bukan kanan.",
      B: "Salah pada arahnya: pola gambar memberi bawah, bukan kiri.",
      C: "Salah pada arahnya: pola gambar memberi bawah, bukan diagonal.",
      D: "Salah pada arahnya: pola gambar memberi bawah, bukan atas.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: Panah menghadap ke bawah."
    },
    image: "figural-images/F4-23.svg",
    boss: null
  },
  {
    id: 295,
    code: "F4-24",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan matriks berikut dengan teliti. Gambar manakah yang tepat untuk kotak bertanda tanya?",
    options: [
      "Panah menghadap diagonal",
      "Panah menghadap ke bawah",
      "Panah menghadap ke kanan",
      "Panah menghadap ke kiri",
      "Panah menghadap ke atas"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi kanan, bukan diagonal.",
      B: "Salah pada arahnya: pola gambar memberi kanan, bukan bawah.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: Panah menghadap ke kanan.",
      D: "Salah pada arahnya: pola gambar memberi kanan, bukan kiri.",
      E: "Salah pada arahnya: pola gambar memberi kanan, bukan atas."
    },
    image: "figural-images/F4-24.svg",
    boss: null
  },
  {
    id: 296,
    code: "F4-25",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Cermati matriks gambar 3x3 berikut. Gambar apa yang melengkapi kotak kosong di sudut kanan bawah?",
    options: [
      "Panah menghadap ke atas",
      "Panah menghadap ke bawah",
      "Panah menghadap ke kanan",
      "Panah menghadap diagonal",
      "Panah menghadap ke kiri"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi bawah, bukan atas.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: Panah menghadap ke bawah.",
      C: "Salah pada arahnya: pola gambar memberi bawah, bukan kanan.",
      D: "Salah pada arahnya: pola gambar memberi bawah, bukan diagonal.",
      E: "Salah pada arahnya: pola gambar memberi bawah, bukan kiri."
    },
    image: "figural-images/F4-25.svg",
    boss: null
  },
  {
    id: 297,
    code: "F4-26",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan susunan gambar pada matriks berikut. Manakah gambar yang seharusnya mengisi tanda tanya?",
    options: [
      "Panah menghadap ke kiri atas",
      "Panah menghadap ke kiri",
      "Panah menghadap ke bawah",
      "Panah menghadap ke kiri bawah",
      "Panah menghadap ke kanan bawah"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi bawah, bukan atas.",
      B: "Salah pada arahnya: pola gambar memberi bawah, bukan kiri.",
      C: "Salah pada arahnya: pola baris dan kolom matriks memberi “kiri bawah”, bukan “bawah” — opsi “Panah menghadap ke bawah” tidak mengikuti pola; yang benar adalah “Panah menghadap ke kiri bawah”.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: Panah menghadap ke kiri bawah.",
      E: "Salah pada arahnya: pola baris dan kolom matriks memberi “kiri bawah”, bukan “kanan bawah” — opsi “Panah menghadap ke kanan bawah” tidak mengikuti pola; yang benar adalah “Panah menghadap ke kiri bawah”."
    },
    image: "figural-images/F4-26.svg",
    boss: null
  },
  {
    id: 298,
    code: "F4-27",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Amati gambar matriks di bawah ini. Kotak yang kosong harus diisi gambar yang mana?",
    options: [
      "Panah menghadap ke kiri",
      "Panah menghadap ke kanan",
      "Panah menghadap diagonal",
      "Panah menghadap ke atas",
      "Panah menghadap ke bawah"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi kanan, bukan kiri.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: Panah menghadap ke kanan.",
      C: "Salah pada arahnya: pola gambar memberi kanan, bukan diagonal.",
      D: "Salah pada arahnya: pola gambar memberi kanan, bukan atas.",
      E: "Salah pada arahnya: pola gambar memberi kanan, bukan bawah."
    },
    image: "figural-images/F4-27.svg",
    boss: null
  },
  {
    id: 299,
    code: "F4-28",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan pola yang ada pada matriks gambar berikut. Gambar manakah yang melengkapi kotak bertanda tanya?",
    options: [
      "Titik di tengah",
      "Titik di sudut kiri atas",
      "Titik di sudut kanan bawah",
      "Titik di sudut kanan atas",
      "Titik di sudut kiri bawah"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi atas; opsi ini tidak memenuhinya.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: Titik di sudut kiri atas.",
      C: "Salah pada arahnya: pola baris dan kolom matriks memberi “kiri atas”, bukan “kanan bawah” — opsi “Titik di sudut kanan bawah” tidak mengikuti pola; yang benar adalah “Titik di sudut kiri atas”.",
      D: "Opsi ini tidak mengikuti pola pada gambar; lanjutan yang benar adalah Titik di sudut kiri atas.",
      E: "Salah pada arahnya: pola baris dan kolom matriks memberi “kiri atas”, bukan “kiri bawah” — opsi “Titik di sudut kiri bawah” tidak mengikuti pola; yang benar adalah “Titik di sudut kiri atas”."
    },
    image: "figural-images/F4-28.svg",
    boss: null
  },
  {
    id: 300,
    code: "F4-29",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Lihatlah susunan gambar dalam matriks 3x3 berikut. Isi apakah yang tepat untuk kotak bertanda tanya?",
    options: [
      "Panah menghadap ke kanan bawah",
      "Panah menghadap ke kanan atas",
      "Panah menghadap ke kiri atas",
      "Panah menghadap ke kiri bawah",
      "Panah menghadap ke atas"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada arahnya: pola baris dan kolom matriks memberi “kiri atas”, bukan “kanan bawah” — opsi “Panah menghadap ke kanan bawah” tidak mengikuti pola; yang benar adalah “Panah menghadap ke kiri atas”.",
      B: "Salah pada arahnya: pola baris dan kolom matriks memberi “kiri atas”, bukan “kanan atas” — opsi “Panah menghadap ke kanan atas” tidak mengikuti pola; yang benar adalah “Panah menghadap ke kiri atas”.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: Panah menghadap ke kiri atas.",
      D: "Salah pada arahnya: pola baris dan kolom matriks memberi “kiri atas”, bukan “kiri bawah” — opsi “Panah menghadap ke kiri bawah” tidak mengikuti pola; yang benar adalah “Panah menghadap ke kiri atas”.",
      E: "Salah pada arahnya: pola baris dan kolom matriks memberi “kiri atas”, bukan “atas” — opsi “Panah menghadap ke atas” tidak mengikuti pola; yang benar adalah “Panah menghadap ke kiri atas”."
    },
    image: "figural-images/F4-29.svg",
    boss: null
  },
  {
    id: 301,
    code: "B2-01",
    cat: "Verbal",
    type: "Silogisme: Semua + Sebagian",
    q: "Premis 1: Semua insinyur adalah sarjana. Premis 2: Sebagian sarjana bekerja di BUMN. Premis 3: Semua pegawai BUMN mendapat tunjangan kinerja. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua insinyur mendapat tunjangan kinerja",
      "Sebagian sarjana mendapat tunjangan kinerja",
      "Semua pegawai BUMN adalah sarjana",
      "Sebagian insinyur bukan sarjana",
      "Semua insinyur bekerja di BUMN"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “Semua insinyur mendapat tunjangan kinerja” terlalu mutlak: premis hanya menjamin sebagian, bukan semua — kesimpulan “semua” itu tidak dapat dipastikan, sedangkan yang mengikuti premis adalah “Sebagian sarjana mendapat tunjangan kinerja”.",
      B: "Kesimpulan \"sebagian\" ini mengikuti premis karena premis menjamin adanya anggota kelompok pertama yang termasuk dalam kelompok yang dimaksud.",
      C: "Opsi “Semua pegawai BUMN adalah sarjana” tidak mengikuti premis: premis tidak menyatakan pegawai BUMN adalah sarjana; kesimpulan yang mengikuti premis adalah “Sebagian sarjana mendapat tunjangan kinerja”.",
      D: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Sebagian sarjana mendapat tunjangan kinerja\".",
      E: "Opsi “Semua insinyur bekerja di BUMN” tidak mengikuti premis: premis tidak menyatakan insinyur bekerja di BUMN; kesimpulan yang mengikuti premis adalah “Sebagian sarjana mendapat tunjangan kinerja”."
    },
    image: null,
    boss: 2
  },
  {
    id: 302,
    code: "B2-02",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Silogisme Hipotetis",
    q: "Jika hari hujan, jalanan menjadi basah. Jika jalanan basah, lalu lintas menjadi padat. Hari ini lalu lintas tidak padat. Kesimpulan yang paling tepat adalah…",
    options: [
      "Jalanan basah hari ini",
      "Jalanan tidak basah hari ini",
      "Lalu lintas padat hari ini",
      "Tidak ada kesimpulan yang dapat ditarik",
      "Hari ini hujan"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “Jalanan basah hari ini” tidak mengikuti premis: premis tidak menyatakan jalanan basah hari ini; kesimpulan yang mengikuti premis adalah “Jalanan tidak basah hari ini”.",
      B: "Dua premis \"jika-maka\" dapat dirangkai menjadi satu hubungan sebab-akibat dari awal sampai akhir (silogisme hipotetis).",
      C: "Opsi “Lalu lintas padat hari ini” tidak mengikuti premis: premis tidak menyatakan lalu lintas padat hari ini; kesimpulan yang mengikuti premis adalah “Jalanan tidak basah hari ini”.",
      D: "Premis tidak menyatakan peniadaan seperti ini; justru premis mendukung kesimpulan yang berlawanan arah dengannya.",
      E: "Opsi “Hari ini hujan” tidak mengikuti premis: premis tidak menyatakan hari ini hujan; kesimpulan yang mengikuti premis adalah “Jalanan tidak basah hari ini”."
    },
    image: null,
    boss: 2
  },
  {
    id: 305,
    code: "B2-05",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Seorang peneliti mengamati 60 pelanggan di sebuah kedai kopi selama sebulan. Sebanyak 48 pelanggan memesan kopi susu pada pagi hari. Kesimpulan yang paling didukung data tersebut adalah…",
    options: [
      "Semua pelanggan kedai kopi menyukai kopi susu",
      "Kopi susu adalah minuman pagi yang populer di kedai itu",
      "Kopi susu lebih sehat daripada kopi hitam",
      "Semua kedai kopi menjual kopi susu",
      "Pelanggan tidak pernah memesan minuman lain"
    ],
    k: "B",
    expOpts: {
      A: "Kata “semua” pada opsi “Semua pelanggan kedai kopi menyukai kopi susu” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kopi susu adalah minuman pagi yang populer di kedai itu”.",
      B: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      C: "Opsi ini hanya mengulang sebagian fakta atau membahas hal di luar pola umum yang ditunjukkan seluruh fakta pada soal, bukan generalisasi yang tepat.",
      D: "Kata “semua” pada opsi “Semua kedai kopi menjual kopi susu” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kopi susu adalah minuman pagi yang populer di kedai itu”.",
      E: "Kata “tidak pernah” pada opsi “Pelanggan tidak pernah memesan minuman lain” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kopi susu adalah minuman pagi yang populer di kedai itu”."
    },
    image: null,
    boss: 2
  },
  {
    id: 306,
    code: "B2-06",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Setiap kali harga tiket kereta naik, jumlah penumpang turun pada bulan berikutnya. Hal ini terjadi tiga kali berturut-turut dalam dua tahun terakhir. Kesimpulan yang paling masuk akal adalah…",
    options: [
      "Jumlah penumpang turun karena kereta sering rusak",
      "Kenaikan harga tiket kemungkinan memengaruhi jumlah penumpang",
      "Kenaikan harga tiket pasti satu-satunya penyebab turunnya penumpang",
      "Penumpang kereta tidak akan pernah kembali",
      "Harga tiket harus selalu diturunkan"
    ],
    k: "B",
    expOpts: {
      A: "Opsi ini hanya mengulang sebagian fakta atau membahas hal di luar pola umum yang ditunjukkan seluruh fakta pada soal, bukan generalisasi yang tepat.",
      B: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Kenaikan harga tiket kemungkinan memengaruhi jumlah penumpang\" — adalah kesimpulan yang paling mungkin benar.",
      C: "Kata “pasti” pada opsi “Kenaikan harga tiket pasti satu-satunya penyebab turunnya penumpang” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kenaikan harga tiket kemungkinan memengaruhi jumlah penumpang”.",
      D: "Bertentangan dengan pola pada fakta-fakta di atas, yang justru menunjukkan kecenderungan seperti pada jawaban benar.",
      E: "Kata “selalu” pada opsi “Harga tiket harus selalu diturunkan” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kenaikan harga tiket kemungkinan memengaruhi jumlah penumpang”."
    },
    image: null,
    boss: 2
  },
  {
    id: 307,
    code: "B2-07",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima siswa — Andi, Budi, Candra, Dedi, dan Eko — duduk sebaris dari kiri ke kanan. Andi duduk di ujung kiri. Dedi duduk di antara Andi dan Candra. Budi duduk tepat di sebelah kanan Candra. Siapa yang duduk di tengah?",
    options: [
      "Eko",
      "Andi",
      "Budi",
      "Candra",
      "Dedi"
    ],
    k: "D",
    expOpts: {
      A: "\"Eko\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Candra.",
      B: "\"Andi\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Candra.",
      C: "\"Budi\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Candra.",
      D: "Berdasarkan syarat-syarat pada soal, Candra adalah jawaban yang memenuhi seluruh ketentuan.",
      E: "\"Dedi\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Candra."
    },
    image: null,
    boss: 2
  },
  {
    id: 308,
    code: "B2-08",
    cat: "Verbal",
    type: "Analitis",
    q: "Empat mata pelajaran — Matematika, IPA, Bahasa Indonesia, dan IPS — dijadwalkan pada hari Senin sampai Kamis, satu pelajaran per hari. Matematika tidak pada hari Senin. IPA dijadwalkan sehari setelah Matematika. Bahasa Indonesia pada hari Kamis. Pada hari apa IPS dijadwalkan?",
    options: [
      "Senin",
      "Selasa",
      "Rabu",
      "Kamis",
      "Tidak dapat ditentukan"
    ],
    k: "A",
    expOpts: {
      A: "Berdasarkan syarat-syarat pada soal, Senin adalah jawaban yang memenuhi seluruh ketentuan.",
      B: "\"Selasa\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Senin.",
      C: "\"Rabu\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Senin.",
      D: "\"Kamis\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Senin.",
      E: "\"Tidak dapat ditentukan\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Senin."
    },
    image: null,
    boss: 2
  },
  {
    id: 311,
    code: "B2-11",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "47² − 43² = …",
    options: [
      "400",
      "320",
      "340",
      "360",
      "380"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 360; 400 lebih besar 40 dari hasil yang benar.",
      B: "Hasil yang benar adalah 360; 320 lebih kecil 40 dari hasil yang benar.",
      C: "Hasil yang benar adalah 360; 340 lebih kecil 20 dari hasil yang benar.",
      D: "Dihitung dari soal, hasilnya adalah 360.",
      E: "Hasil yang benar adalah 360; 380 lebih besar 20 dari hasil yang benar."
    },
    image: null,
    boss: 2
  },
  {
    id: 312,
    code: "B2-12",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Sebuah jaket seharga Rp480.000 dijual dengan diskon 25%, lalu mendapat potongan tambahan 10% dari harga setelah diskon. Harga akhir jaket adalah…",
    options: [
      "Rp336.000",
      "Rp360.000",
      "Rp300.000",
      "Rp312.000",
      "Rp324.000"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 324000; 336000 lebih besar 12000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 324000; 360000 lebih besar 36000 dari hasil yang benar.",
      C: "Hasil yang benar adalah 324000; 300000 lebih kecil 24000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 324000; 312000 lebih kecil 12000 dari hasil yang benar.",
      E: "Diskon dihitung bertahap, bukan dijumlah sekaligus: Rp480.000: diskon 25% → Rp360.000, diskon 10% → Rp324.000."
    },
    image: null,
    boss: 2
  },
  {
    id: 313,
    code: "B2-13",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "3/8 dari Rp2.400.000 ditambah 5/12 dari Rp1.800.000 adalah…",
    options: [
      "Rp1.700.000",
      "Rp1.750.000",
      "Rp1.500.000",
      "Rp1.600.000",
      "Rp1.650.000"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 1650000; 1700000 lebih besar 50000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 1650000; 1750000 lebih besar 100000 dari hasil yang benar.",
      C: "Hasil yang benar adalah 1650000; 1500000 lebih kecil 150000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 1650000; 1600000 lebih kecil 50000 dari hasil yang benar.",
      E: "Dihitung dari soal, hasil yang benar adalah Rp1.650.000."
    },
    image: null,
    boss: 2
  },
  {
    id: 314,
    code: "B2-14",
    cat: "Numerik",
    type: "Deret angka tambah/kurang",
    q: "Perhatikan deret: 12, 20, 29, 39, 50, … Angka berikutnya adalah…",
    options: [
      "64",
      "66",
      "58",
      "60",
      "62"
    ],
    k: "E",
    expOpts: {
      A: "Pola selisihnya bertambah 1 setiap langkah memberi 62, bukan 64 — nilai 64 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisihnya bertambah 1 setiap langkah memberi 62, bukan 66 — nilai 66 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola selisihnya bertambah 1 setiap langkah memberi 62, bukan 58 — nilai 58 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola selisihnya bertambah 1 setiap langkah memberi 62, bukan 60 — nilai 60 pada posisi ke-1 tidak mengikuti pola.",
      E: "Polanya selisihnya bertambah 1 setiap langkah (selisih: 8, 9, 10, 11), sehingga lanjutan deretnya adalah 62."
    },
    image: null,
    boss: 2
  },
  {
    id: 315,
    code: "B2-15",
    cat: "Numerik",
    type: "Deret angka kali/bagi",
    q: "Perhatikan deret: 3, 6, 18, 72, 360, … Angka berikutnya adalah…",
    options: [
      "2.520",
      "2.880",
      "1.440",
      "1.800",
      "2.160"
    ],
    k: "E",
    expOpts: {
      A: "Pola pengalinya bertambah 1 setiap langkah memberi 2160, bukan 2520 — nilai 2520 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola pengalinya bertambah 1 setiap langkah memberi 2160, bukan 2880 — nilai 2880 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola pengalinya bertambah 1 setiap langkah memberi 2160, bukan 1440 — nilai 1440 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola pengalinya bertambah 1 setiap langkah memberi 2160, bukan 1800 — nilai 1800 pada posisi ke-1 tidak mengikuti pola.",
      E: "Polanya pengalinya bertambah 1 setiap langkah (×2, ×3, ×4, ×5), sehingga lanjutan deretnya adalah 2160."
    },
    image: null,
    boss: 2
  },
  {
    id: 316,
    code: "B2-16",
    cat: "Numerik",
    type: "Deret angka selang-seling/lompat pola",
    q: "Perhatikan deret: 5, 12, 7, 14, 9, 16, 11, … Angka berikutnya adalah…",
    options: [
      "13",
      "15",
      "17",
      "18",
      "20"
    ],
    k: "D",
    expOpts: {
      A: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 18, bukan 13 — nilai 13 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 18, bukan 15 — nilai 15 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 18, bukan 17 — nilai 17 pada posisi ke-1 tidak mengikuti pola.",
      D: "Polanya dua larik selang-seling: suku ganjil bertambah 2 (5, 7, 9, 11), suku genap bertambah 2 (12, 14, 16), sehingga lanjutan deretnya adalah 18.",
      E: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 18, bukan 20 — nilai 20 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: 2
  },
  {
    id: 317,
    code: "B2-17",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "A = 35% dari 640; B = 28% dari 800. Hubungan A dan B adalah…",
    options: [
      "A = 2B",
      "Tidak dapat ditentukan",
      "A > B",
      "A < B",
      "A = B"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “A = 2B” tidak sama dengan hasil hitung yang benar, yaitu “A = B”.",
      B: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A = B”.",
      C: "Opsi “A > B” tidak sama dengan hasil hitung yang benar, yaitu “A = B”.",
      D: "Opsi “A < B” tidak sama dengan hasil hitung yang benar, yaitu “A = B”.",
      E: "Dihitung dari soal, hasil yang benar adalah A = B."
    },
    image: null,
    boss: 2
  },
  {
    id: 318,
    code: "B2-18",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "A = 18² − 16²; B = 8². Hubungan A dan B adalah…",
    options: [
      "A > B",
      "A < B",
      "A = B",
      "A = B + 8",
      "Tidak dapat ditentukan"
    ],
    k: "A",
    expOpts: {
      A: "Dihitung dari soal, hasil yang benar adalah A > B.",
      B: "Opsi “A < B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      C: "Opsi “A = B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      D: "Opsi “A = B + 8” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      E: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A > B”."
    },
    image: null,
    boss: 2
  },
  {
    id: 319,
    code: "B2-19",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah kereta menempuh jarak 270 km dalam 3 jam. Dengan kecepatan yang sama, jarak yang ditempuh dalam 5 jam adalah…",
    options: [
      "480 km",
      "540 km",
      "400 km",
      "420 km",
      "450 km"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 450; 480 lebih besar 30 dari hasil yang benar.",
      B: "Hasil yang benar adalah 450; 540 lebih besar 90 dari hasil yang benar.",
      C: "Hasil yang benar adalah 450; 400 lebih kecil 50 dari hasil yang benar.",
      D: "Hasil yang benar adalah 450; 420 lebih kecil 30 dari hasil yang benar.",
      E: "Kecepatan = 270 km : 3 jam = 90 km/jam; jarak dalam 5 jam = 90 × 5 = 450 km."
    },
    image: null,
    boss: 2
  },
  {
    id: 320,
    code: "B2-20",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Umur ayah 4 kali umur anaknya. Enam tahun lagi, umur ayah menjadi 3 kali umur anaknya. Umur anak sekarang adalah…",
    options: [
      "9 tahun",
      "10 tahun",
      "11 tahun",
      "12 tahun",
      "14 tahun"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 12; 9 lebih kecil 3 dari hasil yang benar.",
      B: "Hasil yang benar adalah 12; 10 lebih kecil 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 12; 11 lebih kecil 1 dari hasil yang benar.",
      D: "Dihitung dari data pada soal, jawaban yang benar adalah 12 tahun.",
      E: "Hasil yang benar adalah 12; 14 lebih besar 2 dari hasil yang benar."
    },
    image: null,
    boss: 2
  },
  {
    id: 321,
    code: "B2-21",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "12 pekerja dapat menyelesaikan sebuah proyek dalam 18 hari. Jika pekerja ditambah menjadi 18 orang, proyek selesai dalam…",
    options: [
      "10 hari",
      "11 hari",
      "12 hari",
      "14 hari",
      "15 hari"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 12; 10 lebih kecil 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 12; 11 lebih kecil 1 dari hasil yang benar.",
      C: "Dihitung dari data pada soal, jawaban yang benar adalah 12 hari.",
      D: "Hasil yang benar adalah 12; 14 lebih besar 2 dari hasil yang benar.",
      E: "Hasil yang benar adalah 12; 15 lebih besar 3 dari hasil yang benar."
    },
    image: null,
    boss: 2
  },
  {
    id: 323,
    code: "B2-23",
    cat: "Numerik",
    type: "Deret/pola dalam tabel",
    q: "Perhatikan tabel berikut. Baris 1: 4, 9, 14. Baris 2: 7, 12, 8. Baris 3: 10, 6, ?. Setiap baris berjumlah sama. Nilai ? adalah…",
    options: [
      "9",
      "10",
      "11",
      "12",
      "13"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 11; 9 lebih kecil 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 11; 10 lebih kecil 1 dari hasil yang benar.",
      C: "Setiap baris berjumlah sama: 27. Baris target baru berjumlah 16, sehingga nilai ? = 27 − 16 = 11.",
      D: "Hasil yang benar adalah 11; 12 lebih besar 1 dari hasil yang benar.",
      E: "Hasil yang benar adalah 11; 13 lebih besar 2 dari hasil yang benar."
    },
    image: null,
    boss: 2
  },
  {
    id: 324,
    code: "B3-01",
    cat: "Verbal",
    type: "Silogisme: Tidak ada + Semua",
    q: "Premis 1: Tidak ada siswa yang tidak belajar yang lulus ujian. Premis 2: Semua siswa kelas A belajar dengan giat. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua siswa yang lulus berasal dari kelas A",
      "Semua siswa kelas A lulus ujian",
      "Sebagian siswa kelas A lulus ujian",
      "Tidak dapat disimpulkan apakah siswa kelas A lulus ujian",
      "Tidak ada siswa kelas A yang belajar"
    ],
    k: "D",
    expOpts: {
      A: "Opsi “Semua siswa yang lulus berasal dari kelas A” terlalu jauh: premis tidak menjamin kesimpulan itu, karena hubungan yang dinyatakan tidak dapat dipastikan dari premis; yang tepat adalah “Tidak dapat disimpulkan apakah siswa kelas A lulus ujian”.",
      B: "Opsi “Semua siswa kelas A lulus ujian” terlalu jauh: premis tidak menjamin kesimpulan itu, karena hubungan yang dinyatakan tidak dapat dipastikan dari premis; yang tepat adalah “Tidak dapat disimpulkan apakah siswa kelas A lulus ujian”.",
      C: "Tidak dapat dipastikan: premis tidak menjamin adanya irisan seperti yang dinyatakan opsi ini.",
      D: "Tidak ada kesimpulan pasti yang dapat ditarik karena premis tidak memberi cukup informasi untuk memastikan kesimpulan tentang hal itu.",
      E: "Premis tidak menyatakan peniadaan ini, dan tidak ada informasi yang membenarkan kesimpulan \"tidak ada\" tersebut."
    },
    image: null,
    boss: 3
  },
  {
    id: 325,
    code: "B3-02",
    cat: "Verbal",
    type: "Silogisme: Disjungtif / Atau",
    q: "Jika Rani tidak pergi ke pasar, ia pergi ke perpustakaan atau ke kampus. Hari ini Rani tidak pergi ke pasar dan tidak pergi ke kampus. Ke mana Rani pergi?",
    options: [
      "Pasar",
      "Perpustakaan",
      "Kampus",
      "Rumah",
      "Tidak dapat ditentukan"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “Pasar” tidak mengikuti premis: premis tidak menyatakan pasar; kesimpulan yang mengikuti premis adalah “Perpustakaan”.",
      B: "Premis memberi dua kemungkinan (\"atau\") dan salah satunya dinyatakan tidak terjadi, sehingga kemungkinan yang satunya lagi yang pasti terjadi.",
      C: "Opsi “Kampus” tidak mengikuti premis: premis tidak menyatakan kampus; kesimpulan yang mengikuti premis adalah “Perpustakaan”.",
      D: "Premis tidak memberi informasi tentang \"rumah\"; kesimpulan yang pasti dari premis adalah \"Perpustakaan\".",
      E: "Premis tidak memberi informasi tentang \"ditentukan\"; kesimpulan yang pasti dari premis adalah \"Perpustakaan\"."
    },
    image: null,
    boss: 3
  },
  {
    id: 328,
    code: "B3-05",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Penjualan sebuah toko selama tiga bulan: Januari 120 unit, Februari 150 unit, Maret 180 unit. Kenaikan stabil 30 unit per bulan. Perkiraan penjualan April yang paling masuk akal adalah…",
    options: [
      "300 unit",
      "180 unit",
      "200 unit",
      "210 unit",
      "240 unit"
    ],
    k: "D",
    expOpts: {
      A: "Pola +30 memberi 210, bukan 300.",
      B: "Pola +30 memberi 210, bukan 180.",
      C: "Pola +30 memberi 210, bukan 200.",
      D: "Data pada soal membentuk pola kenaikan tetap +30 (120, 150, 180), sehingga prediksi berikutnya adalah 180 + 30 = 210.",
      E: "Pola +30 memberi 210, bukan 240."
    },
    image: null,
    boss: 3
  },
  {
    id: 329,
    code: "B3-06",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Dari wawancara dengan 15 pengunjung di satu mal di Jakarta, peneliti menyimpulkan bahwa semua warga Indonesia gemar berbelanja daring. Kelemahan utama kesimpulan ini adalah…",
    options: [
      "Mal tersebut ramai dikunjungi",
      "Belanja daring memang populer",
      "Wawancara memakan waktu lama",
      "Sampel terlalu kecil dan tidak mewakili seluruh Indonesia",
      "Peneliti tidak menanyakan usia pengunjung"
    ],
    k: "D",
    expOpts: {
      A: "Kesimpulan “Mal tersebut ramai dikunjungi” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Sampel terlalu kecil dan tidak mewakili seluruh Indonesia”.",
      B: "Kesimpulan “Belanja daring memang populer” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Sampel terlalu kecil dan tidak mewakili seluruh Indonesia”.",
      C: "Kesimpulan “Wawancara memakan waktu lama” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Sampel terlalu kecil dan tidak mewakili seluruh Indonesia”.",
      D: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      E: "Kesimpulan “Peneliti tidak menanyakan usia pengunjung” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Sampel terlalu kecil dan tidak mewakili seluruh Indonesia”."
    },
    image: null,
    boss: 3
  },
  {
    id: 330,
    code: "B3-07",
    cat: "Verbal",
    type: "Analitis",
    q: "Enam siswa — Fajar, Gita, Hadi, Intan, Joko, dan Kiki — piket pada hari Senin sampai Sabtu, satu orang per hari. Gita piket pada hari Rabu. Hadi piket sehari sebelum Gita. Fajar piket pada hari Senin. Intan piket sehari setelah Kiki. Joko piket pada hari Jumat. Siapa yang piket pada hari Sabtu?",
    options: [
      "Joko",
      "Kiki",
      "Fajar",
      "Hadi",
      "Intan"
    ],
    k: "E",
    expOpts: {
      A: "\"Joko\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Intan.",
      B: "\"Kiki\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Intan.",
      C: "\"Fajar\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Intan.",
      D: "\"Hadi\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Intan.",
      E: "Berdasarkan syarat-syarat pada soal, Intan adalah jawaban yang memenuhi seluruh ketentuan."
    },
    image: null,
    boss: 3
  },
  {
    id: 331,
    code: "B3-08",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima pelari — P, Q, R, S, T — finis berurutan tanpa seri. P finis sebelum Q. R finis tepat setelah P. S finis di antara Q dan T. T finis terakhir. Siapa yang finis ketiga?",
    options: [
      "P",
      "Q",
      "R",
      "S",
      "T"
    ],
    k: "B",
    expOpts: {
      A: "\"P\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Q.",
      B: "Berdasarkan syarat-syarat pada soal, Q adalah jawaban yang memenuhi seluruh ketentuan.",
      C: "\"R\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Q.",
      D: "\"S\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Q.",
      E: "\"T\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Q."
    },
    image: null,
    boss: 3
  },
  {
    id: 334,
    code: "B3-11",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "63² − 57² = …",
    options: [
      "780",
      "840",
      "600",
      "660",
      "720"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 720; 780 lebih besar 60 dari hasil yang benar.",
      B: "Hasil yang benar adalah 720; 840 lebih besar 120 dari hasil yang benar.",
      C: "Hasil yang benar adalah 720; 600 lebih kecil 120 dari hasil yang benar.",
      D: "Hasil yang benar adalah 720; 660 lebih kecil 60 dari hasil yang benar.",
      E: "Dihitung dari soal, hasilnya adalah 720."
    },
    image: null,
    boss: 3
  },
  {
    id: 335,
    code: "B3-12",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "15% dari Rp3.600.000 ditambah 25% dari Rp2.400.000 adalah…",
    options: [
      "Rp1.200.000",
      "Rp1.260.000",
      "Rp1.020.000",
      "Rp1.080.000",
      "Rp1.140.000"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 1140000; 1200000 lebih besar 60000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 1140000; 1260000 lebih besar 120000 dari hasil yang benar.",
      C: "Hasil yang benar adalah 1140000; 1020000 lebih kecil 120000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 1140000; 1080000 lebih kecil 60000 dari hasil yang benar.",
      E: "Dihitung dari soal, hasil yang benar adalah Rp1.140.000."
    },
    image: null,
    boss: 3
  },
  {
    id: 336,
    code: "B3-13",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Harga sebuah tas Rp250.000 naik 20%, kemudian turun 20%. Harga akhir tas adalah…",
    options: [
      "Rp230.000",
      "Rp240.000",
      "Rp250.000",
      "Rp260.000",
      "Rp270.000"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 240000; 230000 lebih kecil 10000 dari hasil yang benar.",
      B: "Dihitung dari soal, hasil yang benar adalah Rp240.000.",
      C: "Hasil yang benar adalah 240000; 250000 lebih besar 10000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 240000; 260000 lebih besar 20000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 240000; 270000 lebih besar 30000 dari hasil yang benar."
    },
    image: null,
    boss: 3
  },
  {
    id: 337,
    code: "B3-14",
    cat: "Numerik",
    type: "Deret angka bertingkat",
    q: "Perhatikan deret: 4, 9, 19, 34, 54, … Angka berikutnya adalah…",
    options: [
      "84",
      "89",
      "69",
      "74",
      "79"
    ],
    k: "E",
    expOpts: {
      A: "Pola selisihnya bertambah 5 setiap langkah memberi 79, bukan 84 — nilai 84 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisihnya bertambah 5 setiap langkah memberi 79, bukan 89 — nilai 89 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola selisihnya bertambah 5 setiap langkah memberi 79, bukan 69 — nilai 69 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola selisihnya bertambah 5 setiap langkah memberi 79, bukan 74 — nilai 74 pada posisi ke-1 tidak mengikuti pola.",
      E: "Polanya selisihnya bertambah 5 setiap langkah (selisih: 5, 10, 15, 20), sehingga lanjutan deretnya adalah 79."
    },
    image: null,
    boss: 3
  },
  {
    id: 338,
    code: "B3-15",
    cat: "Numerik",
    type: "Deret angka kali/bagi",
    q: "Perhatikan deret: 2, 6, 5, 15, 14, 42, 41, … Angka berikutnya adalah…",
    options: [
      "126",
      "164",
      "82",
      "120",
      "123"
    ],
    k: "E",
    expOpts: {
      A: "Pola operasi selang-seling: dikali 3 lalu dikurangi 1 memberi 123, bukan 126 — nilai 126 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola operasi selang-seling: dikali 3 lalu dikurangi 1 memberi 123, bukan 164 — nilai 164 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola operasi selang-seling: dikali 3 lalu dikurangi 1 memberi 123, bukan 82 — nilai 82 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola operasi selang-seling: dikali 3 lalu dikurangi 1 memberi 123, bukan 120 — nilai 120 pada posisi ke-1 tidak mengikuti pola.",
      E: "Polanya operasi selang-seling: dikali 3 lalu dikurangi 1, sehingga lanjutan deretnya adalah 123."
    },
    image: null,
    boss: 3
  },
  {
    id: 339,
    code: "B3-16",
    cat: "Numerik",
    type: "Deret angka kuadrat",
    q: "Perhatikan deret: 2, 5, 10, 17, 26, 37, … Angka berikutnya adalah…",
    options: [
      "45",
      "48",
      "50",
      "52",
      "65"
    ],
    k: "C",
    expOpts: {
      A: "Pola selisihnya bertambah 2 setiap langkah memberi 50, bukan 45 — nilai 45 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisihnya bertambah 2 setiap langkah memberi 50, bukan 48 — nilai 48 pada posisi ke-1 tidak mengikuti pola.",
      C: "Polanya selisihnya bertambah 2 setiap langkah (selisih: 3, 5, 7, 9, 11), sehingga lanjutan deretnya adalah 50.",
      D: "Pola selisihnya bertambah 2 setiap langkah memberi 50, bukan 52 — nilai 52 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola selisihnya bertambah 2 setiap langkah memberi 50, bukan 65 — nilai 65 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: 3
  },
  {
    id: 340,
    code: "B3-17",
    cat: "Numerik",
    type: "Deret Fibonacci",
    q: "Perhatikan deret: 4, 7, 11, 18, 29, 47, … Angka berikutnya adalah…",
    options: [
      "72",
      "74",
      "76",
      "78",
      "81"
    ],
    k: "C",
    expOpts: {
      A: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 76, bukan 72 — nilai 72 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 76, bukan 74 — nilai 74 pada posisi ke-1 tidak mengikuti pola.",
      C: "Polanya tiap suku adalah jumlah dua suku sebelumnya, sehingga lanjutan deretnya adalah 76.",
      D: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 76, bukan 78 — nilai 78 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola tiap suku adalah jumlah dua suku sebelumnya memberi 76, bukan 81 — nilai 81 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: 3
  },
  {
    id: 341,
    code: "B3-18",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "A = 7/8 × 640; B = 85% dari 640. Hubungan A dan B adalah…",
    options: [
      "A > B",
      "A < B",
      "A = B",
      "A = B + 8",
      "Tidak dapat ditentukan"
    ],
    k: "A",
    expOpts: {
      A: "Dihitung dari soal, hasil yang benar adalah A > B.",
      B: "Opsi “A < B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      C: "Opsi “A = B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      D: "Opsi “A = B + 8” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      E: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A > B”."
    },
    image: null,
    boss: 3
  },
  {
    id: 342,
    code: "B3-19",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "A = 125% dari 480; B = 150% dari 380. Hubungan A dan B adalah…",
    options: [
      "A > B",
      "A < B",
      "A = B",
      "A = B + 10",
      "Tidak dapat ditentukan"
    ],
    k: "A",
    expOpts: {
      A: "Dihitung dari soal, hasil yang benar adalah A > B.",
      B: "Opsi “A < B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      C: "Opsi “A = B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      D: "Opsi “A = B + 10” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      E: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A > B”."
    },
    image: null,
    boss: 3
  },
  {
    id: 343,
    code: "B3-20",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Dua mobil berangkat dari dua kota yang berjarak 360 km dan bergerak saling mendekat. Mobil pertama berkecepatan 60 km/jam, mobil kedua 90 km/jam. Keduanya bertemu setelah…",
    options: [
      "2 jam",
      "2 jam 15 menit",
      "2 jam 24 menit",
      "2 jam 30 menit",
      "3 jam"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 224; 2 lebih kecil 222 dari hasil yang benar.",
      B: "Hasil yang benar adalah 224; 215 lebih kecil 9 dari hasil yang benar.",
      C: "Dihitung dari data pada soal, jawaban yang benar adalah 2 jam 24 menit.",
      D: "Hasil yang benar adalah 224; 230 lebih besar 6 dari hasil yang benar.",
      E: "Hasil yang benar adalah 224; 3 lebih kecil 221 dari hasil yang benar."
    },
    image: null,
    boss: 3
  },
  {
    id: 344,
    code: "B3-21",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sinta menabung Rp2.400.000 dengan bunga sederhana 8% per tahun. Setelah 15 bulan, bunga yang diperoleh adalah…",
    options: [
      "Rp192.000",
      "Rp200.000",
      "Rp240.000",
      "Rp288.000",
      "Rp320.000"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 240000; 192000 lebih kecil 48000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 240000; 200000 lebih kecil 40000 dari hasil yang benar.",
      C: "Dihitung dari data pada soal, jawaban yang benar adalah Rp240.000.",
      D: "Hasil yang benar adalah 240000; 288000 lebih besar 48000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 240000; 320000 lebih besar 80000 dari hasil yang benar."
    },
    image: null,
    boss: 3
  },
  {
    id: 345,
    code: "B3-22",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Persediaan pakan cukup untuk 20 ekor ayam selama 30 hari. Jika ayam ditambah 10 ekor, persediaan cukup selama…",
    options: [
      "15 hari",
      "18 hari",
      "20 hari",
      "25 hari",
      "45 hari"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 20; 15 lebih kecil 5 dari hasil yang benar.",
      B: "Hasil yang benar adalah 20; 18 lebih kecil 2 dari hasil yang benar.",
      C: "Dihitung dari data pada soal, jawaban yang benar adalah 20 hari.",
      D: "Hasil yang benar adalah 20; 25 lebih besar 5 dari hasil yang benar.",
      E: "Hasil yang benar adalah 20; 45 lebih besar 25 dari hasil yang benar."
    },
    image: null,
    boss: 3
  },
  {
    id: 347,
    code: "B4-01",
    cat: "Verbal",
    type: "Silogisme: Semua + Semua",
    q: "Premis 1: Semua dosen adalah peneliti. Premis 2: Semua peneliti menulis jurnal. Premis 3: Sebagian penulis jurnal mendapat hibah penelitian. Kesimpulan yang paling tepat adalah…",
    options: [
      "Sebagian dosen mendapat hibah penelitian",
      "Semua peneliti mendapat hibah penelitian",
      "Tidak ada dosen yang menulis jurnal",
      "Semua dosen menulis jurnal",
      "Semua dosen mendapat hibah penelitian"
    ],
    k: "D",
    expOpts: {
      A: "Terlalu lemah: premis sebenarnya menjamin semua, bukan hanya sebagian, sehingga opsi ini bukan kesimpulan yang paling tepat.",
      B: "Opsi “Semua peneliti mendapat hibah penelitian” tidak mengikuti premis: premis tidak menyatakan peneliti mendapat hibah penelitian; kesimpulan yang mengikuti premis adalah “Semua dosen menulis jurnal”.",
      C: "Premis tidak menyatakan peniadaan seperti ini; justru premis mendukung kesimpulan yang berlawanan arah dengannya.",
      D: "Semua dosen adalah peneliti, dan semua peneliti juga termasuk kelompok berikutnya dalam premis, sehingga rantai \"semua\" ini berlaku penuh sampai ke kesimpulan.",
      E: "Opsi “Semua dosen mendapat hibah penelitian” tidak mengikuti premis: premis tidak menyatakan dosen mendapat hibah penelitian; kesimpulan yang mengikuti premis adalah “Semua dosen menulis jurnal”."
    },
    image: null,
    boss: 4
  },
  {
    id: 348,
    code: "B4-02",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Menegaskan Akibat (jebakan)",
    q: "Jika seseorang berolahraga teratur, tubuhnya bugar. Budi tubuhnya bugar. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua orang yang bugar berolahraga teratur",
      "Budi pasti sedang sakit",
      "Budi berolahraga teratur",
      "Budi tidak berolahraga teratur",
      "Tidak dapat disimpulkan apakah Budi berolahraga teratur"
    ],
    k: "E",
    expOpts: {
      A: "Terlalu kuat: premis tidak menjamin kesimpulan \"semua\" ini, karena bagian yang dibicarakan premis tidak tentu mencakup kelompok yang dimaksud.",
      B: "Ini jebakan \"menegaskan akibat\": akibat yang terjadi tidak membuktikan sebabnya, karena akibat yang sama bisa disebabkan hal lain.",
      C: "Opsi “Budi berolahraga teratur” adalah jebakan “menegaskan akibat”: premis “Jika …, maka …” hanya berlaku satu arah — terjadinya akibat tidak berarti sebabnya pasti terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah Budi berolahraga teratur”.",
      D: "Opsi “Budi tidak berolahraga teratur” adalah jebakan “menegaskan akibat”: premis “Jika …, maka …” hanya berlaku satu arah — terjadinya akibat tidak berarti sebabnya pasti terjadi; yang tepat adalah “Tidak dapat disimpulkan apakah Budi berolahraga teratur”.",
      E: "Tidak ada kesimpulan pasti yang dapat ditarik karena akibat yang terjadi tidak membuktikan sebabnya, karena akibat yang sama bisa disebabkan hal lain."
    },
    image: null,
    boss: 4
  },
  {
    id: 351,
    code: "B4-05",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Sebuah studi pada 500 karyawan di 10 perusahaan menemukan karyawan yang bekerja dari rumah 2 hari seminggu melaporkan kepuasan kerja lebih tinggi. Perusahaan X berencana menerapkan kebijakan itu dengan harapan kepuasan karyawannya naik. Asumsi yang PALING dibutuhkan agar harapan itu masuk akal adalah…",
    options: [
      "Bekerja dari rumah menghemat biaya transportasi",
      "Kepuasan kerja memengaruhi produktivitas",
      "Karyawan Perusahaan X memiliki jenis pekerjaan yang mirip dengan karyawan dalam studi",
      "Semua perusahaan sebaiknya menerapkan kebijakan ini",
      "Karyawan lebih suka bekerja dari rumah"
    ],
    k: "C",
    expOpts: {
      A: "Kesimpulan “Bekerja dari rumah menghemat biaya transportasi” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Karyawan Perusahaan X memiliki jenis pekerjaan yang mirip dengan karyawan dalam studi”.",
      B: "Kesimpulan “Kepuasan kerja memengaruhi produktivitas” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Karyawan Perusahaan X memiliki jenis pekerjaan yang mirip dengan karyawan dalam studi”.",
      C: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      D: "Terlalu mutlak: data pada soal hanya berasal dari beberapa contoh, sehingga tidak membuktikan kepastian untuk semua kasus seperti yang dinyatakan opsi ini.",
      E: "Kesimpulan “Karyawan lebih suka bekerja dari rumah” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Karyawan Perusahaan X memiliki jenis pekerjaan yang mirip dengan karyawan dalam studi”."
    },
    image: null,
    boss: 4
  },
  {
    id: 352,
    code: "B4-06",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Dari 200 pendaftar beasiswa, 40 diterima. Di antara yang diterima, 30 pernah mengikuti olimpiade. Seorang komentator menyimpulkan bahwa mengikuti olimpiade adalah syarat utama diterima beasiswa. Kelemahan utama kesimpulan ini adalah…",
    options: [
      "Tidak diketahui berapa banyak pendaftar yang mengikuti olimpiade tetapi tidak diterima",
      "Olimpiade sulit diikuti",
      "Beasiswa itu bergengsi",
      "Pendaftar yang diterima tentu berprestasi",
      "Komentator bukan panitia seleksi"
    ],
    k: "A",
    expOpts: {
      A: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      B: "Kesimpulan “Olimpiade sulit diikuti” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Tidak diketahui berapa banyak pendaftar yang mengikuti olimpiade tetapi tidak diterima”.",
      C: "Kesimpulan “Beasiswa itu bergengsi” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Tidak diketahui berapa banyak pendaftar yang mengikuti olimpiade tetapi tidak diterima”.",
      D: "Kesimpulan “Pendaftar yang diterima tentu berprestasi” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Tidak diketahui berapa banyak pendaftar yang mengikuti olimpiade tetapi tidak diterima”.",
      E: "Kesimpulan “Komentator bukan panitia seleksi” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Tidak diketahui berapa banyak pendaftar yang mengikuti olimpiade tetapi tidak diterima”."
    },
    image: null,
    boss: 4
  },
  {
    id: 353,
    code: "B4-07",
    cat: "Verbal",
    type: "Analitis",
    q: "Tujuh orang — A, B, C, D, E, F, G — antre di loket. A berada tepat di depan B. D berada tepat di belakang B. F berada tepat di belakang D. C berada di antara B dan E. E berada di belakang F tetapi di depan G. Siapa yang berada di urutan keempat?",
    options: [
      "A",
      "B",
      "D",
      "F",
      "G"
    ],
    k: "D",
    expOpts: {
      A: "\"A\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah F.",
      B: "\"B\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah F.",
      C: "\"D\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah F.",
      D: "Berdasarkan syarat-syarat pada soal, F adalah jawaban yang memenuhi seluruh ketentuan.",
      E: "\"G\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah F."
    },
    image: null,
    boss: 4
  },
  {
    id: 354,
    code: "B4-08",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima kegiatan — P, Q, R, S, T — dilakukan pada hari Senin sampai Jumat, satu per hari. P dilakukan sebelum Q. R dilakukan sehari setelah P. S dilakukan pada hari Rabu. T dilakukan setelah Q. Kegiatan apa yang dilakukan pada hari Kamis?",
    options: [
      "R",
      "S",
      "T",
      "P",
      "Q"
    ],
    k: "E",
    expOpts: {
      A: "\"R\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Q.",
      B: "\"S\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Q.",
      C: "\"T\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Q.",
      D: "\"P\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Q.",
      E: "Berdasarkan syarat-syarat pada soal, Q adalah jawaban yang memenuhi seluruh ketentuan."
    },
    image: null,
    boss: 4
  },
  {
    id: 357,
    code: "B4-11",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "125² − 115² + 25% dari 1.600 = …",
    options: [
      "2.600",
      "3.000",
      "2.800",
      "2.400",
      "3.200"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 2800; 2600 lebih kecil 200 dari hasil yang benar.",
      B: "Hasil yang benar adalah 2800; 3000 lebih besar 200 dari hasil yang benar.",
      C: "Dihitung langkah demi langkah dari soal, hasilnya adalah 2800.",
      D: "Hasil yang benar adalah 2800; 2400 lebih kecil 400 dari hasil yang benar.",
      E: "Hasil yang benar adalah 2800; 3200 lebih besar 400 dari hasil yang benar."
    },
    image: null,
    boss: 4
  },
  {
    id: 358,
    code: "B4-12",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "(5/8 × 2.400) − (3/4 × 800) + 12% dari 1.500 = …",
    options: [
      "1.020",
      "1.140",
      "1.080",
      "960",
      "1.200"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 1080; 1020 lebih kecil 60 dari hasil yang benar.",
      B: "Hasil yang benar adalah 1080; 1140 lebih besar 60 dari hasil yang benar.",
      C: "Dihitung langkah demi langkah dari soal, hasilnya adalah 1080.",
      D: "Hasil yang benar adalah 1080; 960 lebih kecil 120 dari hasil yang benar.",
      E: "Hasil yang benar adalah 1080; 1200 lebih besar 120 dari hasil yang benar."
    },
    image: null,
    boss: 4
  },
  {
    id: 359,
    code: "B4-13",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "27² + 36² − 15² = …",
    options: [
      "1.700",
      "1.900",
      "1.750",
      "1.800",
      "1.850"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 1800; 1700 lebih kecil 100 dari hasil yang benar.",
      B: "Hasil yang benar adalah 1800; 1900 lebih besar 100 dari hasil yang benar.",
      C: "Hasil yang benar adalah 1800; 1750 lebih kecil 50 dari hasil yang benar.",
      D: "Dihitung dari soal, hasilnya adalah 1800.",
      E: "Hasil yang benar adalah 1800; 1850 lebih besar 50 dari hasil yang benar."
    },
    image: null,
    boss: 4
  },
  {
    id: 360,
    code: "B4-14",
    cat: "Numerik",
    type: "Deret angka bertingkat",
    q: "Perhatikan deret: 3, 7, 16, 30, 49, … Angka berikutnya adalah…",
    options: [
      "63",
      "68",
      "73",
      "78",
      "83"
    ],
    k: "C",
    expOpts: {
      A: "Pola selisihnya bertambah 5 setiap langkah memberi 73, bukan 63 — nilai 63 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisihnya bertambah 5 setiap langkah memberi 73, bukan 68 — nilai 68 pada posisi ke-1 tidak mengikuti pola.",
      C: "Polanya selisihnya bertambah 5 setiap langkah (selisih: 4, 9, 14, 19), sehingga lanjutan deretnya adalah 73.",
      D: "Pola selisihnya bertambah 5 setiap langkah memberi 73, bukan 78 — nilai 78 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola selisihnya bertambah 5 setiap langkah memberi 73, bukan 83 — nilai 83 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: 4
  },
  {
    id: 361,
    code: "B4-15",
    cat: "Numerik",
    type: "Deret angka selang-seling/lompat pola",
    q: "Perhatikan deret: 2, 9, 4, 18, 8, 36, 16, … Angka berikutnya adalah…",
    options: [
      "64",
      "80",
      "32",
      "144",
      "72"
    ],
    k: "E",
    expOpts: {
      A: "Pola dua larik selang-seling: suku ganjil dikali 2, suku genap dikali 2 memberi 72, bukan 64 — nilai 64 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola dua larik selang-seling: suku ganjil dikali 2, suku genap dikali 2 memberi 72, bukan 80 — nilai 80 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola dua larik selang-seling: suku ganjil dikali 2, suku genap dikali 2 memberi 72, bukan 32 — nilai 32 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola dua larik selang-seling: suku ganjil dikali 2, suku genap dikali 2 memberi 72, bukan 144 — nilai 144 pada posisi ke-1 tidak mengikuti pola.",
      E: "Polanya dua larik selang-seling: suku ganjil dikali 2, suku genap dikali 2, sehingga lanjutan deretnya adalah 72."
    },
    image: null,
    boss: 4
  },
  {
    id: 363,
    code: "B4-17",
    cat: "Numerik",
    type: "Deret angka kuadrat",
    q: "Perhatikan deret: 2, 7, 16, 29, 46, 67, … Angka berikutnya adalah…",
    options: [
      "88",
      "96",
      "84",
      "100",
      "92"
    ],
    k: "E",
    expOpts: {
      A: "Pola selisihnya bertambah 4 setiap langkah memberi 92, bukan 88 — nilai 88 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisihnya bertambah 4 setiap langkah memberi 92, bukan 96 — nilai 96 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola selisihnya bertambah 4 setiap langkah memberi 92, bukan 84 — nilai 84 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola selisihnya bertambah 4 setiap langkah memberi 92, bukan 100 — nilai 100 pada posisi ke-1 tidak mengikuti pola.",
      E: "Polanya selisihnya bertambah 4 setiap langkah (selisih: 5, 9, 13, 17, 21), sehingga lanjutan deretnya adalah 92."
    },
    image: null,
    boss: 4
  },
  {
    id: 364,
    code: "B4-18",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "A = 60% dari 1.250; B = 45% dari 1.700. Hubungan A dan B adalah…",
    options: [
      "A = B",
      "A = B − 5",
      "Tidak dapat ditentukan",
      "A > B",
      "A < B"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “A = B” tidak sama dengan hasil hitung yang benar, yaitu “A < B”.",
      B: "Opsi “A = B − 5” tidak sama dengan hasil hitung yang benar, yaitu “A < B”.",
      C: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A < B”.",
      D: "Opsi “A > B” tidak sama dengan hasil hitung yang benar, yaitu “A < B”.",
      E: "Dihitung dari soal, hasil yang benar adalah A < B."
    },
    image: null,
    boss: 4
  },
  {
    id: 365,
    code: "B4-19",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "A = 23² + 17²; B = 29² − 5². Hubungan A dan B adalah…",
    options: [
      "A > B",
      "A < B",
      "A = B",
      "A = B + 5",
      "Tidak dapat ditentukan"
    ],
    k: "A",
    expOpts: {
      A: "Dihitung dari soal, hasil yang benar adalah A > B.",
      B: "Opsi “A < B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      C: "Opsi “A = B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      D: "Opsi “A = B + 5” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      E: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A > B”."
    },
    image: null,
    boss: 4
  },
  {
    id: 366,
    code: "B4-20",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Pekerja A menyelesaikan sebuah pekerjaan dalam 10 hari, pekerja B dalam 15 hari. Jika keduanya bekerja bersama, pekerjaan selesai dalam…",
    options: [
      "5 hari",
      "6 hari",
      "7 hari",
      "7,5 hari",
      "8 hari"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 6; 5 lebih kecil 1 dari hasil yang benar.",
      B: "Dihitung dari data pada soal, jawaban yang benar adalah 6 hari.",
      C: "Hasil yang benar adalah 6; 7 lebih besar 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 6; 7,5 lebih besar 1,5 dari hasil yang benar.",
      E: "Hasil yang benar adalah 6; 8 lebih besar 2 dari hasil yang benar."
    },
    image: null,
    boss: 4
  },
  {
    id: 367,
    code: "B4-21",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Umur Budi 3 kali umur adiknya. Empat tahun lagi, jumlah umur mereka berdua menjadi 36 tahun. Umur Budi sekarang adalah…",
    options: [
      "18 tahun",
      "19 tahun",
      "20 tahun",
      "21 tahun",
      "24 tahun"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 21; 18 lebih kecil 3 dari hasil yang benar.",
      B: "Hasil yang benar adalah 21; 19 lebih kecil 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 21; 20 lebih kecil 1 dari hasil yang benar.",
      D: "Dihitung dari data pada soal, jawaban yang benar adalah 21 tahun.",
      E: "Hasil yang benar adalah 21; 24 lebih besar 3 dari hasil yang benar."
    },
    image: null,
    boss: 4
  },
  {
    id: 368,
    code: "B4-22",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah kolam berkapasitas 2.400 liter sudah terisi 900 liter. Dua pompa dengan debit 120 liter/jam dan 180 liter/jam dinyalakan bersama. Berapa jam lagi kolam penuh?",
    options: [
      "4 jam",
      "5 jam",
      "6 jam",
      "7 jam",
      "8 jam"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 5; 4 lebih kecil 1 dari hasil yang benar.",
      B: "Dihitung dari data pada soal, jawaban yang benar adalah 5 jam.",
      C: "Hasil yang benar adalah 5; 6 lebih besar 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 5; 7 lebih besar 2 dari hasil yang benar.",
      E: "Hasil yang benar adalah 5; 8 lebih besar 3 dari hasil yang benar."
    },
    image: null,
    boss: 4
  },
  {
    id: 370,
    code: "B5-01",
    cat: "Verbal",
    type: "Silogisme: Semua + Sebagian",
    q: "Premis 1: Semua arsitek adalah perancang. Premis 2: Sebagian perancang bekerja di konsultan. Premis 3: Semua yang bekerja di konsultan mengikuti sertifikasi. Premis 4: Sebagian pemegang sertifikasi mendapat proyek besar. Kesimpulan yang paling tepat adalah…",
    options: [
      "Sebagian arsitek bekerja di konsultan",
      "Semua pemegang sertifikasi adalah perancang",
      "Semua arsitek mengikuti sertifikasi",
      "Sebagian perancang mengikuti sertifikasi",
      "Semua arsitek mendapat proyek besar"
    ],
    k: "D",
    expOpts: {
      A: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Sebagian perancang mengikuti sertifikasi\".",
      B: "Opsi “Semua pemegang sertifikasi adalah perancang” terlalu mutlak: premis hanya menjamin sebagian, bukan semua — kesimpulan “semua” itu tidak dapat dipastikan, sedangkan yang mengikuti premis adalah “Sebagian perancang mengikuti sertifikasi”.",
      C: "Opsi “Semua arsitek mengikuti sertifikasi” terlalu mutlak: premis hanya menjamin sebagian, bukan semua — kesimpulan “semua” itu tidak dapat dipastikan, sedangkan yang mengikuti premis adalah “Sebagian perancang mengikuti sertifikasi”.",
      D: "Kesimpulan \"sebagian\" ini mengikuti premis karena premis menjamin adanya anggota kelompok pertama yang termasuk dalam kelompok yang dimaksud.",
      E: "Opsi “Semua arsitek mendapat proyek besar” tidak mengikuti premis: premis tidak menyatakan arsitek mendapat proyek besar; kesimpulan yang mengikuti premis adalah “Sebagian perancang mengikuti sertifikasi”."
    },
    image: null,
    boss: 5
  },
  {
    id: 371,
    code: "B5-02",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Silogisme Hipotetis",
    q: "Jika seseorang menabung rutin, ia punya dana darurat. Jika ia punya dana darurat, ia tidak berutang saat darurat. Jika ia tidak berutang saat darurat, skor kreditnya baik. Jika skor kreditnya baik, ia mudah mendapat pinjaman. Doni sulit mendapat pinjaman. Kesimpulan yang paling tepat adalah…",
    options: [
      "Doni punya dana darurat",
      "Doni tidak berutang saat darurat",
      "Doni tidak menabung rutin",
      "Doni menabung rutin",
      "Skor kredit Doni baik"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “Doni punya dana darurat” tidak mengikuti premis: premis tidak menyatakan doni punya dana darurat; kesimpulan yang mengikuti premis adalah “Doni tidak menabung rutin”.",
      B: "Opsi “Doni tidak berutang saat darurat” tidak mengikuti premis: premis tidak menyatakan doni tidak berutang saat darurat; kesimpulan yang mengikuti premis adalah “Doni tidak menabung rutin”.",
      C: "Dua premis \"jika-maka\" dapat dirangkai menjadi satu hubungan sebab-akibat dari awal sampai akhir (silogisme hipotetis).",
      D: "Opsi “Doni menabung rutin” tidak mengikuti premis: premis tidak menyatakan doni menabung rutin; kesimpulan yang mengikuti premis adalah “Doni tidak menabung rutin”.",
      E: "Premis tidak memberi informasi tentang \"kredit\"; kesimpulan yang pasti dari premis adalah \"Doni tidak menabung rutin\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 374,
    code: "B5-05",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Sebuah perusahaan rintisan menguji aplikasi barunya pada 50 pengguna di Jakarta dan 48 di antaranya menyatakan puas. Perusahaan menyimpulkan aplikasi itu akan diterima oleh pasar Indonesia. Pernyataan manakah yang PALING melemahkan kesimpulan tersebut?",
    options: [
      "Aplikasi itu baru diluncurkan bulan lalu",
      "Sebagian pengguna kesulitan mengunduh aplikasi",
      "Perusahaan berencana menambah fitur baru",
      "Pengguna yang diuji adalah karyawan perusahaan itu sendiri",
      "Pengguna di Jakarta terbiasa memakai aplikasi sejenis"
    ],
    k: "D",
    expOpts: {
      A: "Kesimpulan “Aplikasi itu baru diluncurkan bulan lalu” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Pengguna yang diuji adalah karyawan perusahaan itu sendiri”.",
      B: "Kesimpulan “Sebagian pengguna kesulitan mengunduh aplikasi” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Pengguna yang diuji adalah karyawan perusahaan itu sendiri”.",
      C: "Kesimpulan “Perusahaan berencana menambah fitur baru” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Pengguna yang diuji adalah karyawan perusahaan itu sendiri”.",
      D: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      E: "Kesimpulan “Pengguna di Jakarta terbiasa memakai aplikasi sejenis” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Pengguna yang diuji adalah karyawan perusahaan itu sendiri”."
    },
    image: null,
    boss: 5
  },
  {
    id: 375,
    code: "B5-06",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Sebuah survei pada 300 pemilik mobil listrik menemukan mereka rata-rata menempuh jarak lebih jauh per hari daripada pemilik mobil bensin. Seorang analis menyimpulkan mobil listrik membuat orang lebih sering bepergian. Pernyataan manakah yang PALING melemahkan kesimpulan analis?",
    options: [
      "Mobil listrik lebih murah biaya operasionalnya",
      "Survei dilakukan di kota besar saja",
      "Sebagian pemilik mobil listrik juga memiliki mobil bensin",
      "Pemilik mobil listrik umumnya tinggal di pinggiran kota yang jauh dari pusat aktivitas",
      "Mobil listrik semakin populer"
    ],
    k: "D",
    expOpts: {
      A: "Kesimpulan “Mobil listrik lebih murah biaya operasionalnya” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Pemilik mobil listrik umumnya tinggal di pinggiran kota yang jauh dari pusat aktivitas”.",
      B: "Kesimpulan “Survei dilakukan di kota besar saja” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Pemilik mobil listrik umumnya tinggal di pinggiran kota yang jauh dari pusat aktivitas”.",
      C: "Kesimpulan “Sebagian pemilik mobil listrik juga memiliki mobil bensin” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Pemilik mobil listrik umumnya tinggal di pinggiran kota yang jauh dari pusat aktivitas”.",
      D: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      E: "Kesimpulan “Mobil listrik semakin populer” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Pemilik mobil listrik umumnya tinggal di pinggiran kota yang jauh dari pusat aktivitas”."
    },
    image: null,
    boss: 5
  },
  {
    id: 376,
    code: "B5-07",
    cat: "Verbal",
    type: "Analitis",
    q: "Delapan siswa dibagi ke dalam dua kelompok belajar, masing-masing 4 orang: Kelompok Merah dan Kelompok Biru. Adi dan Budi satu kelompok. Citra tidak satu kelompok dengan Dedi. Eka satu kelompok dengan Adi. Fajar satu kelompok dengan Citra. Gita tidak satu kelompok dengan Eka. Hani satu kelompok dengan Gita. Siapakah yang pasti satu kelompok dengan Dedi?",
    options: [
      "Adi",
      "Citra",
      "Fajar",
      "Gita",
      "Hani"
    ],
    k: "A",
    expOpts: {
      A: "Berdasarkan syarat-syarat pada soal, Adi adalah jawaban yang memenuhi seluruh ketentuan.",
      B: "\"Citra\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Adi.",
      C: "\"Fajar\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Adi.",
      D: "\"Gita\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Adi.",
      E: "\"Hani\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Adi."
    },
    image: null,
    boss: 5
  },
  {
    id: 377,
    code: "B5-08",
    cat: "Verbal",
    type: "Analitis",
    q: "Tujuh buku — A, B, C, D, E, F, G — disusun dalam satu rak dari kiri ke kanan. A tepat di sebelah kiri B. C berada di antara A dan D. E berada di sebelah kanan D tetapi di sebelah kiri F. G berada di ujung kanan rak. Buku apa yang berada di posisi keempat dari kiri?",
    options: [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    k: "D",
    expOpts: {
      A: "\"A\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah D.",
      B: "\"B\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah D.",
      C: "\"C\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah D.",
      D: "Berdasarkan syarat-syarat pada soal, D adalah jawaban yang memenuhi seluruh ketentuan.",
      E: "\"E\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah D."
    },
    image: null,
    boss: 5
  },
  {
    id: 380,
    code: "B5-11",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "(64² − 56²) + 25% dari (1.200 + 800) = …",
    options: [
      "1.360",
      "1.560",
      "1.260",
      "1.660",
      "1.460"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 1460; 1360 lebih kecil 100 dari hasil yang benar.",
      B: "Hasil yang benar adalah 1460; 1560 lebih besar 100 dari hasil yang benar.",
      C: "Hasil yang benar adalah 1460; 1260 lebih kecil 200 dari hasil yang benar.",
      D: "Hasil yang benar adalah 1460; 1660 lebih besar 200 dari hasil yang benar.",
      E: "Dihitung langkah demi langkah dari soal, hasilnya adalah 1460."
    },
    image: null,
    boss: 5
  },
  {
    id: 381,
    code: "B5-12",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "(0,6 × 3.450) − (5/8 × 1.600) + 15% dari 2.000 = …",
    options: [
      "1.270",
      "1.470",
      "1.170",
      "1.570",
      "1.370"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 1370; 1270 lebih kecil 100 dari hasil yang benar.",
      B: "Hasil yang benar adalah 1370; 1470 lebih besar 100 dari hasil yang benar.",
      C: "Hasil yang benar adalah 1370; 1170 lebih kecil 200 dari hasil yang benar.",
      D: "Hasil yang benar adalah 1370; 1570 lebih besar 200 dari hasil yang benar.",
      E: "Dihitung langkah demi langkah dari soal, hasilnya adalah 1370."
    },
    image: null,
    boss: 5
  },
  {
    id: 382,
    code: "B5-13",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "40% dari (720 − 15% dari 800) + 12² = …",
    options: [
      "344",
      "384",
      "424",
      "364",
      "404"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 384; 344 lebih kecil 40 dari hasil yang benar.",
      B: "Dihitung langkah demi langkah dari soal, hasilnya adalah 384.",
      C: "Hasil yang benar adalah 384; 424 lebih besar 40 dari hasil yang benar.",
      D: "Hasil yang benar adalah 384; 364 lebih kecil 20 dari hasil yang benar.",
      E: "Hasil yang benar adalah 384; 404 lebih besar 20 dari hasil yang benar."
    },
    image: null,
    boss: 5
  },
  {
    id: 383,
    code: "B5-14",
    cat: "Numerik",
    type: "Deret angka bertingkat",
    q: "Perhatikan deret: 7, 16, 35, 74, 153, … Angka berikutnya adalah…",
    options: [
      "316",
      "322",
      "306",
      "310",
      "312"
    ],
    k: "E",
    expOpts: {
      A: "Pola selisih tingkat keduanya berlipat 2 setiap langkah memberi 312, bukan 316 — nilai 316 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisih tingkat keduanya berlipat 2 setiap langkah memberi 312, bukan 322 — nilai 322 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola selisih tingkat keduanya berlipat 2 setiap langkah memberi 312, bukan 306 — nilai 306 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola selisih tingkat keduanya berlipat 2 setiap langkah memberi 312, bukan 310 — nilai 310 pada posisi ke-1 tidak mengikuti pola.",
      E: "Polanya selisih tingkat keduanya berlipat 2 setiap langkah (selisih: 9, 19, 39, 79), sehingga lanjutan deretnya adalah 312."
    },
    image: null,
    boss: 5
  },
  {
    id: 384,
    code: "B5-15",
    cat: "Numerik",
    type: "Deret angka kali/bagi",
    q: "Perhatikan deret: 3, 4, 6, 12, 12, 36, 24, … Angka berikutnya adalah…",
    options: [
      "72",
      "96",
      "108",
      "120",
      "144"
    ],
    k: "C",
    expOpts: {
      A: "Pola dua larik selang-seling: suku ganjil dikali 2, suku genap dikali 3 memberi 108, bukan 72 — nilai 72 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola dua larik selang-seling: suku ganjil dikali 2, suku genap dikali 3 memberi 108, bukan 96 — nilai 96 pada posisi ke-1 tidak mengikuti pola.",
      C: "Polanya dua larik selang-seling: suku ganjil dikali 2, suku genap dikali 3, sehingga lanjutan deretnya adalah 108.",
      D: "Pola dua larik selang-seling: suku ganjil dikali 2, suku genap dikali 3 memberi 108, bukan 120 — nilai 120 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola dua larik selang-seling: suku ganjil dikali 2, suku genap dikali 3 memberi 108, bukan 144 — nilai 144 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: 5
  },
  {
    id: 385,
    code: "B5-16",
    cat: "Numerik",
    type: "Deret angka kali/bagi",
    q: "Perhatikan deret: 2, 7, 13, 40, 79, 238, … Angka berikutnya adalah…",
    options: [
      "475",
      "473",
      "477",
      "469",
      "481"
    ],
    k: "A",
    expOpts: {
      A: "Polanya dua larik selang-seling: suku ganjil dikali 6 lalu ditambah 1, suku genap dikali 6 lalu dikurangi 2, sehingga lanjutan deretnya adalah 475.",
      B: "Pola dua larik selang-seling: suku ganjil dikali 6 lalu ditambah 1, suku genap dikali 6 lalu dikurangi 2 memberi 475, bukan 473 — nilai 473 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola dua larik selang-seling: suku ganjil dikali 6 lalu ditambah 1, suku genap dikali 6 lalu dikurangi 2 memberi 475, bukan 477 — nilai 477 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola dua larik selang-seling: suku ganjil dikali 6 lalu ditambah 1, suku genap dikali 6 lalu dikurangi 2 memberi 475, bukan 469 — nilai 469 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola dua larik selang-seling: suku ganjil dikali 6 lalu ditambah 1, suku genap dikali 6 lalu dikurangi 2 memberi 475, bukan 481 — nilai 481 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: 5
  },
  {
    id: 387,
    code: "B5-18",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "A = 31² + 23²; B = 39² − 11². Hubungan A dan B adalah…",
    options: [
      "A > B",
      "A < B",
      "A = B",
      "A = B + 100",
      "Tidak dapat ditentukan"
    ],
    k: "A",
    expOpts: {
      A: "Dihitung dari soal, hasil yang benar adalah A > B.",
      B: "Opsi “A < B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      C: "Opsi “A = B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      D: "Opsi “A = B + 100” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      E: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A > B”."
    },
    image: null,
    boss: 5
  },
  {
    id: 388,
    code: "B5-19",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "A = 7/12 × 2.400; B = 58% dari 2.500. Hubungan A dan B adalah…",
    options: [
      "A > B",
      "A < B",
      "A = B",
      "A = B − 25",
      "Tidak dapat ditentukan"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “A > B” tidak sama dengan hasil hitung yang benar, yaitu “A < B”.",
      B: "Dihitung dari soal, hasil yang benar adalah A < B.",
      C: "Opsi “A = B” tidak sama dengan hasil hitung yang benar, yaitu “A < B”.",
      D: "Opsi “A = B − 25” tidak sama dengan hasil hitung yang benar, yaitu “A < B”.",
      E: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A < B”."
    },
    image: null,
    boss: 5
  },
  {
    id: 389,
    code: "B5-20",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah sepeda motor seharga Rp3.600.000 dibeli dengan uang muka 25%. Sisanya dicicil 12 bulan dengan bunga 1% per bulan dari sisa harga. Besar cicilan per bulan adalah…",
    options: [
      "Rp225.000",
      "Rp240.000",
      "Rp252.000",
      "Rp270.000",
      "Rp300.000"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 252000; 225000 lebih kecil 27000 dari hasil yang benar.",
      B: "Hasil yang benar adalah 252000; 240000 lebih kecil 12000 dari hasil yang benar.",
      C: "Dihitung dari data pada soal, jawaban yang benar adalah Rp252.000.",
      D: "Hasil yang benar adalah 252000; 270000 lebih besar 18000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 252000; 300000 lebih besar 48000 dari hasil yang benar."
    },
    image: null,
    boss: 5
  },
  {
    id: 390,
    code: "B5-21",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Pekerja A menyelesaikan sebuah pekerjaan dalam 8 hari, pekerja B dalam 12 hari. Setelah bekerja bersama selama 3 hari, A berhenti dan B melanjutkan sendiri. Pekerjaan selesai setelah total…",
    options: [
      "6 hari",
      "6,5 hari",
      "7 hari",
      "7,5 hari",
      "8 hari"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 7,5; 6 lebih kecil 1,5 dari hasil yang benar.",
      B: "Hasil yang benar adalah 7,5; 6,5 lebih kecil 1 dari hasil yang benar.",
      C: "Hasil yang benar adalah 7,5; 7 lebih kecil 0,5 dari hasil yang benar.",
      D: "Dihitung dari data pada soal, jawaban yang benar adalah 7,5 hari.",
      E: "Hasil yang benar adalah 7,5; 8 lebih besar 0,5 dari hasil yang benar."
    },
    image: null,
    boss: 5
  },
  {
    id: 391,
    code: "B5-22",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Jarak kota P ke kota Q adalah 120 km. Andi pergi dengan kecepatan 60 km/jam dan pulang dengan kecepatan 40 km/jam. Kecepatan rata-rata perjalanan pulang-pergi adalah…",
    options: [
      "44 km/jam",
      "46 km/jam",
      "48 km/jam",
      "50 km/jam",
      "52 km/jam"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 48; 44 lebih kecil 4 dari hasil yang benar.",
      B: "Hasil yang benar adalah 48; 46 lebih kecil 2 dari hasil yang benar.",
      C: "Dihitung dari data pada soal, jawaban yang benar adalah 48 km/jam.",
      D: "Hasil yang benar adalah 48; 50 lebih besar 2 dari hasil yang benar.",
      E: "Hasil yang benar adalah 48; 52 lebih besar 4 dari hasil yang benar."
    },
    image: null,
    boss: 5
  },
  {
    id: 392,
    code: "B5-23",
    cat: "Numerik",
    type: "Soal cerita: optimasi kombinasi",
    q: "Sebuah toko menjual paket A seharga Rp60.000 (isi 3 buku dan 2 pensil) dan paket B seharga Rp45.000 (isi 2 buku dan 3 pensil). Seseorang membeli beberapa paket dan mendapat total 17 buku dan 13 pensil, lalu membayar Rp345.000. Berapa paket A yang dibeli?",
    options: [
      "3 paket",
      "4 paket",
      "5 paket",
      "6 paket",
      "7 paket"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 5; 3 lebih kecil 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 5; 4 lebih kecil 1 dari hasil yang benar.",
      C: "Dihitung dari data pada soal, jawaban yang benar adalah 5 paket.",
      D: "Hasil yang benar adalah 5; 6 lebih besar 1 dari hasil yang benar.",
      E: "Hasil yang benar adalah 5; 7 lebih besar 2 dari hasil yang benar."
    },
    image: null,
    boss: 5
  },
  {
    id: 393,
    code: "B2-24",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan lingkaran pada gambar berikut. Jumlah titik di dalam lingkaran bertambah dua setiap langkah. Lingkaran manakah yang melanjutkan deret ini?",
    options: [
      "Lingkaran dengan 8 titik di dalamnya",
      "Lingkaran dengan 7 titik di dalamnya",
      "Segi empat dengan 8 titik di dalamnya",
      "Lingkaran dengan 6 titik di dalamnya",
      "Lingkaran dengan 10 titik di dalamnya"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: jumlah titik bertambah 2 setiap gambar (2, 4, 6), maka gambar berikutnya berisi 8 titik — yaitu Lingkaran dengan 8 titik di dalamnya.",
      B: "Salah pada jumlah titiknya: pola gambar memberi 8, bukan 7.",
      C: "Salah pada bentuknya: pola gambar memberi Lingkaran, bukan Segi empat.",
      D: "Salah pada jumlah titiknya: pola gambar memberi 8, bukan 6.",
      E: "Salah pada jumlah titiknya: pola gambar memberi 8, bukan 10."
    },
    image: "figural-images/B2-24.svg",
    boss: 2
  },
  {
    id: 394,
    code: "B2-25",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan arah panah yang berputar pada gambar. Panah berikutnya menghadap ke mana?",
    options: [
      "Panah menghadap ke atas",
      "Panah menghadap ke kanan",
      "Panah menghadap ke bawah",
      "Panah menghadap ke kanan bawah",
      "Panah menghadap ke kiri"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi bawah, bukan atas.",
      B: "Salah pada arahnya: pola gambar memberi bawah, bukan kanan.",
      C: "Opsi ini tidak mengikuti pola pada gambar; lanjutan yang benar adalah Panah menghadap ke kanan bawah.",
      D: "Pola gambarnya: panah berputar 45 derajat searah jarum jam setiap langkah (0°, 45°, 90°), maka gambar berikutnya: panah menunjuk ke arah berikutnya — yaitu Panah menghadap ke kanan bawah.",
      E: "Salah pada arahnya: pola gambar memberi bawah, bukan kiri."
    },
    image: "figural-images/B2-25.svg",
    boss: 2
  },
  {
    id: 395,
    code: "B2-26",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Pada gambar, tiap bangun dipasangkan dengan jumlah sisinya. Bangun manakah yang melengkapi pasangan kedua?",
    options: [
      "5 sisi",
      "6 sisi",
      "7 sisi",
      "8 sisi",
      "9 sisi"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah sisinya: pola gambar memberi 7, bukan 5.",
      B: "Salah pada jumlah sisinya: pola gambar memberi 7, bukan 6.",
      C: "Hubungan pada gambar: pasangan pertama: bangun 5 sisi berpasangan dengan angka 5, jadi pasangan kedua: bangun 7 sisi berpasangan dengan angka 7.",
      D: "Salah pada jumlah sisinya: pola gambar memberi 7, bukan 8.",
      E: "Salah pada jumlah sisinya: pola gambar memberi 7, bukan 9."
    },
    image: "figural-images/B2-26.svg",
    boss: 2
  },
  {
    id: 396,
    code: "B2-27",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan gambar berikut. Jumlah garis di dalam bangun pada pasangan pertama menjadi dua kali lipat. Bangun manakah yang melengkapi pasangan kedua?",
    options: [
      "Segi empat dengan 3 garis di dalamnya",
      "Segi empat dengan 5 garis di dalamnya",
      "Segi empat dengan 6 garis di dalamnya",
      "Segi empat dengan 7 garis di dalamnya",
      "Lingkaran dengan 6 garis di dalamnya"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah garisnya: pola gambar memberi 6, bukan 3.",
      B: "Salah pada jumlah garisnya: pola gambar memberi 6, bukan 5.",
      C: "Pola gambarnya: jumlah garis di dalam bangun bertambah -1 setiap gambar (5, 4), maka gambar berikutnya berisi 3 garis — yaitu Segi empat dengan 6 garis di dalamnya.",
      D: "Salah pada jumlah garisnya: pola gambar memberi 6, bukan 7.",
      E: "Salah pada bentuknya: pola gambar memberi Segi empat, bukan Lingkaran."
    },
    image: "figural-images/B2-27.svg",
    boss: 2
  },
  {
    id: 398,
    code: "B2-29",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Cermati matriks gambar 3x3 berikut. Berapa bintang yang mengisi kotak kosong di sudut kanan bawah?",
    options: [
      "4 bintang",
      "5 bintang",
      "6 bintang",
      "7 bintang",
      "8 bintang"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 6, bukan 4.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 6, bukan 5.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: 6 bintang.",
      D: "Salah pada jumlah unsurnya: pola gambar memberi 6, bukan 7.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 6, bukan 8."
    },
    image: "figural-images/B2-29.svg",
    boss: 2
  },
  {
    id: 399,
    code: "B2-30",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan susunan gambar pada matriks berikut. Berapa lingkaran yang seharusnya mengisi tanda tanya?",
    options: [
      "6 lingkaran",
      "7 lingkaran",
      "8 lingkaran",
      "9 lingkaran",
      "10 lingkaran"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah lingkarannya: pola gambar memberi 7, bukan 6.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 7 lingkaran.",
      C: "Salah pada jumlah lingkarannya: pola gambar memberi 7, bukan 8.",
      D: "Salah pada jumlah lingkarannya: pola gambar memberi 7, bukan 9.",
      E: "Salah pada jumlah lingkarannya: pola gambar memberi 7, bukan 10."
    },
    image: "figural-images/B2-30.svg",
    boss: 2
  },
  {
    id: 400,
    code: "B3-24",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan titik di dalam kotak pada gambar. Di sudut mana titik berada pada kotak berikutnya?",
    options: [
      "Titik terletak di sudut kiri atas",
      "Titik terletak di sudut kanan atas",
      "Titik terletak di sudut kanan bawah",
      "Titik terletak di sudut kiri bawah",
      "Titik terletak di tengah kotak"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi “kiri bawah”, bukan “kiri atas” — opsi “Titik terletak di sudut kiri atas” tidak mengikuti pola; yang benar adalah “Titik terletak di sudut kiri bawah”.",
      B: "Salah pada arahnya: pola gambar memberi “kiri bawah”, bukan “kanan atas” — opsi “Titik terletak di sudut kanan atas” tidak mengikuti pola; yang benar adalah “Titik terletak di sudut kiri bawah”.",
      C: "Opsi ini tidak mengikuti pola pada gambar; lanjutan yang benar adalah Titik terletak di sudut kiri bawah.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: Titik terletak di sudut kiri bawah.",
      E: "Salah pada bentuknya: pola gambar memberi Titik, bukan kotak."
    },
    image: "figural-images/B3-24.svg",
    boss: 3
  },
  {
    id: 401,
    code: "B3-25",
    cat: "Figural",
    type: "Serial",
    q: "Amati deret bangun pada gambar. Bangun berikutnya dalam deret adalah…",
    options: [
      "Segi lima",
      "Segi enam",
      "Segi tujuh",
      "Segi delapan",
      "Lingkaran"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi Segi tujuh, bukan Segi lima.",
      B: "Salah pada bentuknya: pola gambar memberi Segi tujuh, bukan Segi enam.",
      C: "Pola gambarnya: jumlah sisi bangun bertambah 1 setiap gambar (4, 5, 6), maka gambar berikutnya adalah Segi tujuh.",
      D: "Salah pada bentuknya: pola gambar memberi Segi tujuh, bukan Segi delapan.",
      E: "Salah pada bentuknya: pola gambar memberi Segi tujuh, bukan Lingkaran."
    },
    image: "figural-images/B3-25.svg",
    boss: 3
  },
  {
    id: 402,
    code: "B3-26",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan gambar berikut. Pada pasangan pertama, jumlah sisi bertambah satu dan jumlah titik menjadi dua kali lipat. Bangun manakah yang melengkapi pasangan kedua?",
    options: [
      "Segi enam dengan 3 titik di dalamnya",
      "Segi enam dengan 6 titik di dalamnya",
      "Segi tujuh dengan 6 titik di dalamnya",
      "Segi lima dengan 6 titik di dalamnya",
      "Segi enam dengan 5 titik di dalamnya"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah titiknya: pola gambar memberi 6, bukan 3.",
      B: "Pola gambarnya: jumlah titik bertambah -1 setiap gambar (5, 4), maka gambar berikutnya berisi 3 titik — yaitu Segi enam dengan 6 titik di dalamnya.",
      C: "Opsi “Segi tujuh dengan 6 titik di dalamnya” tidak mengikuti pola pada gambar; yang benar adalah “Segi enam dengan 6 titik di dalamnya”.",
      D: "Opsi “Segi lima dengan 6 titik di dalamnya” tidak mengikuti pola pada gambar; yang benar adalah “Segi enam dengan 6 titik di dalamnya”.",
      E: "Salah pada jumlah titiknya: pola gambar memberi 6, bukan 5."
    },
    image: "figural-images/B3-26.svg",
    boss: 3
  },
  {
    id: 403,
    code: "B3-27",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan gambar berikut. Pada pasangan pertama, bangun diputar 180° dan warnanya dibalik (hitam menjadi putih). Bangun manakah yang melengkapi pasangan kedua?",
    options: [
      "Segi lima hitam menghadap ke atas",
      "Segi lima putih menghadap ke bawah",
      "Segi lima putih menghadap ke atas",
      "Segi enam putih menghadap ke bawah",
      "Segi lima hitam menghadap ke bawah"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada arahnya: pola putaran 180 derajat memberi “bawah”, bukan “atas” — opsi “Segi lima hitam menghadap ke atas” tidak mengikuti pola; yang benar adalah “Segi lima putih menghadap ke bawah”.",
      B: "Pola gambarnya: jumlah sisi bangun berkurang 2 setiap gambar (5, 3), maka gambar berikutnya adalah Segi lima putih menghadap ke bawah.",
      C: "Salah pada arahnya: pola gambar memberi bawah, bukan atas.",
      D: "Salah pada bentuknya: pola gambar memberi Segi lima, bukan Segi enam.",
      E: "Salah pada bentuknya: pola putaran 180 derajat memberi “putih”, bukan “hitam” — opsi “Segi lima hitam menghadap ke bawah” tidak memenuhinya; yang benar adalah “Segi lima putih menghadap ke bawah”."
    },
    image: "figural-images/B3-27.svg",
    boss: 3
  },
  {
    id: 405,
    code: "B3-29",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Cermati matriks panah 3x3 berikut. Ke arah mana panah pada kotak kosong di sudut kanan bawah menghadap?",
    options: [
      "Panah menunjuk ke atas",
      "Panah menunjuk ke kanan",
      "Panah menunjuk ke bawah",
      "Panah menunjuk ke kiri",
      "Panah menunjuk diagonal"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: panah berputar 90 derajat searah jarum jam setiap langkah (0°, 90°, 180°), maka gambar berikutnya: panah menunjuk ke kiri — yaitu Panah menunjuk ke atas.",
      B: "Salah pada arahnya: pola gambar memberi atas, bukan kanan.",
      C: "Salah pada arahnya: pola gambar memberi atas, bukan bawah.",
      D: "Salah pada arahnya: pola gambar memberi atas, bukan kiri.",
      E: "Salah pada arahnya: pola gambar memberi atas, bukan diagonal."
    },
    image: "figural-images/B3-29.svg",
    boss: 3
  },
  {
    id: 406,
    code: "B3-30",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan matriks gambar 3x3 berikut. Setiap baris dan kolom memuat satu lingkaran, satu segitiga, dan satu segi empat. Gambar apa yang melengkapi kotak kosong?",
    options: [
      "Segitiga",
      "Lingkaran",
      "Segi empat",
      "Segi enam",
      "Bintang"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: Segitiga.",
      B: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Lingkaran.",
      C: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Segi empat.",
      D: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Segi enam.",
      E: "Salah pada bentuknya: pola gambar memberi Segitiga; opsi ini tidak memenuhinya."
    },
    image: "figural-images/B3-30.svg",
    boss: 3
  },
  {
    id: 407,
    code: "B4-24",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan gambar berikut. Panah di dalam lingkaran berputar 90° searah jarum jam dan jumlah titik bertambah satu setiap langkah. Gambar manakah yang melanjutkan deret ini?",
    options: [
      "Panah ke kiri dengan 4 titik",
      "Panah ke atas dengan 4 titik",
      "Panah ke kiri dengan 3 titik",
      "Panah ke kanan dengan 4 titik",
      "Panah ke bawah dengan 4 titik"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: jumlah titik bertambah 1 setiap gambar (1, 2, 3), maka gambar berikutnya berisi 4 titik — yaitu Panah ke kiri dengan 4 titik.",
      B: "Salah pada arahnya: pola gambar memberi kiri, bukan atas.",
      C: "Salah pada jumlah titiknya: pola gambar memberi 4, bukan 3.",
      D: "Salah pada arahnya: pola gambar memberi kiri, bukan kanan.",
      E: "Salah pada arahnya: pola gambar memberi kiri, bukan bawah."
    },
    image: "figural-images/B4-24.svg",
    boss: 4
  },
  {
    id: 408,
    code: "B4-25",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan deret bangun pada gambar berikut. Jumlah sisi berkurang satu setiap langkah dan warnanya bergantian hitam-putih. Bangun manakah yang melanjutkan deret ini?",
    options: [
      "Segitiga hitam",
      "Segitiga putih",
      "Segi empat putih",
      "Segi lima putih",
      "Lingkaran putih"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada warnanya: pola gambar memberi putih, bukan hitam.",
      B: "Pola gambarnya: jumlah sisi bangun berkurang 1 setiap gambar (6, 5, 4), maka gambar berikutnya adalah Segitiga putih.",
      C: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Segi empat.",
      D: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Segi lima.",
      E: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Lingkaran."
    },
    image: "figural-images/B4-25.svg",
    boss: 4
  },
  {
    id: 409,
    code: "B4-26",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan gambar berikut. Pada pasangan pertama, bangun diputar 90° dan jumlah garis di dalamnya bertambah satu. Bangun manakah yang melengkapi pasangan kedua?",
    options: [
      "Segitiga dengan 2 garis di dalamnya",
      "Segitiga dengan 3 garis di dalamnya",
      "Segitiga dengan 4 garis di dalamnya",
      "Segi empat dengan 3 garis di dalamnya",
      "Lingkaran dengan 3 garis di dalamnya"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah garisnya: pola gambar memberi 3, bukan 2.",
      B: "Pola gambarnya: jumlah sisi bangun bertambah 1 setiap gambar (3, 4), maka gambar berikutnya adalah Segitiga dengan 3 garis di dalamnya.",
      C: "Salah pada jumlah garisnya: pola gambar memberi 3, bukan 4.",
      D: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Segi empat.",
      E: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Lingkaran."
    },
    image: "figural-images/B4-26.svg",
    boss: 4
  },
  {
    id: 410,
    code: "B4-27",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan gambar berikut. Pada pasangan pertama, bangun luar dan bangun dalam bertukar tempat. Bangun manakah yang melengkapi pasangan kedua?",
    options: [
      "Lingkaran di luar, segi empat di dalam",
      "Segi empat di luar, lingkaran di dalam",
      "Segitiga di luar, segi empat di dalam",
      "Lingkaran di luar, segitiga di dalam",
      "Segi empat di luar, segitiga di dalam"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: jumlah sisi bangun berkurang 1 setiap gambar (4, 3), maka gambar berikutnya adalah Lingkaran di luar, segi empat di dalam.",
      B: "Salah pada bentuknya: pola gambar memberi segi empat, bukan Segi empat.",
      C: "Salah pada bentuknya: pola gambar memberi segi empat, bukan Segitiga.",
      D: "Opsi “Lingkaran di luar, segitiga di dalam” tidak mengikuti pola pada gambar; yang benar adalah “Lingkaran di luar, segi empat di dalam”.",
      E: "Opsi “Segi empat di luar, segitiga di dalam” tidak mengikuti pola pada gambar; yang benar adalah “Lingkaran di luar, segi empat di dalam”."
    },
    image: "figural-images/B4-27.svg",
    boss: 4
  },
  {
    id: 412,
    code: "B4-29",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Cermati matriks gambar 3x3 berikut. Berapa lingkaran dan warna apa yang mengisi kotak kosong di sudut kanan bawah?",
    options: [
      "4 lingkaran hitam",
      "5 lingkaran hitam",
      "5 lingkaran putih",
      "6 lingkaran hitam",
      "3 lingkaran hitam"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah lingkarannya: pola gambar memberi 5, bukan 4.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 5 lingkaran hitam.",
      C: "Salah pada warnanya: pola gambar memberi hitam, bukan putih.",
      D: "Salah pada jumlah lingkarannya: pola gambar memberi 5, bukan 6.",
      E: "Salah pada jumlah lingkarannya: pola gambar memberi 5, bukan 3."
    },
    image: "figural-images/B4-29.svg",
    boss: 4
  },
  {
    id: 413,
    code: "B4-30",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan matriks gambar 3x3 berikut. Jumlah bangun tiap baris bertambah 1 dan tiap kolom berkurang 1. Gambar manakah yang melengkapi kotak kosong?",
    options: [
      "1 segitiga",
      "2 segitiga",
      "3 segitiga",
      "2 lingkaran",
      "2 segi empat"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 2, bukan 1.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 2 segitiga.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 2, bukan 3.",
      D: "Salah pada bentuknya: pola gambar memberi segitiga, bukan lingkaran.",
      E: "Salah pada bentuknya: pola gambar memberi segitiga, bukan segi empat."
    },
    image: "figural-images/B4-30.svg",
    boss: 4
  },
  {
    id: 414,
    code: "B5-24",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan deret bangun pada gambar berikut. Bangun berputar 45° setiap langkah dan jumlah titik bertambah satu. Bangun manakah yang melanjutkan deret ini?",
    options: [
      "Belah ketupat dengan 4 titik di dalamnya",
      "Segi empat dengan 4 titik di dalamnya",
      "Belah ketupat dengan 3 titik di dalamnya",
      "Segi empat dengan 3 titik di dalamnya",
      "Lingkaran dengan 4 titik di dalamnya"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: jumlah titik bertambah 1 setiap gambar (1, 2, 3), maka gambar berikutnya berisi 4 titik — yaitu Belah ketupat dengan 4 titik di dalamnya.",
      B: "Salah pada bentuknya: pola gambar memberi titik, bukan Segi empat.",
      C: "Opsi “Belah ketupat dengan 3 titik di dalamnya” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “Belah ketupat dengan 4 titik di dalamnya”.",
      D: "Opsi “Segi empat dengan 3 titik di dalamnya” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “Belah ketupat dengan 4 titik di dalamnya”.",
      E: "Salah pada bentuknya: pola gambar memberi titik, bukan Lingkaran."
    },
    image: "figural-images/B5-24.svg",
    boss: 5
  },
  {
    id: 415,
    code: "B5-25",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan deret bangun pada gambar berikut. Jumlah sisi dan jumlah titik di dalam bangun mengikuti pola tertentu. Bangun manakah yang melanjutkan deret ini?",
    options: [
      "Segi enam dengan 9 titik",
      "Segi enam dengan 16 titik",
      "Segi tujuh dengan 16 titik",
      "Segi enam dengan 12 titik",
      "Segi lima dengan 16 titik"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah titiknya: pola gambar memberi 16, bukan 9.",
      B: "Pola gambarnya: jumlah sisi bangun bertambah 1 setiap gambar (3, 4, 5), maka gambar berikutnya adalah Segi enam dengan 16 titik.",
      C: "Opsi “Segi tujuh dengan 16 titik” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “Segi enam dengan 16 titik”.",
      D: "Salah pada jumlah titiknya: pola gambar memberi 16, bukan 12.",
      E: "Opsi “Segi lima dengan 16 titik” tidak mengikuti pola pada gambar; menurut pola deret pada gambar, yang benar adalah “Segi enam dengan 16 titik”."
    },
    image: "figural-images/B5-25.svg",
    boss: 5
  },
  {
    id: 416,
    code: "B5-26",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan gambar berikut. Pada pasangan pertama, jumlah sisi bertambah dua, jumlah titik menjadi setengahnya, dan warnanya dibalik (putih menjadi hitam). Bangun manakah yang melengkapi pasangan kedua?",
    options: [
      "Segi lima hitam dengan 4 titik",
      "Segi lima hitam dengan 8 titik",
      "Segi enam hitam dengan 4 titik",
      "Segi lima putih dengan 4 titik",
      "Segi empat hitam dengan 4 titik"
    ],
    k: "A",
    expOpts: {
      A: "Pola gambarnya: jumlah titik bertambah -11 setiap gambar (14, 3), maka gambar berikutnya berisi -8 titik — yaitu Segi lima hitam dengan 4 titik.",
      B: "Salah pada jumlah titiknya: pola gambar memberi 4, bukan 8.",
      C: "Opsi ini tidak mengikuti pola pada gambar; lanjutan yang benar adalah Segi lima hitam dengan 4 titik.",
      D: "Salah pada warnanya: pola gambar memberi hitam, bukan putih.",
      E: "Salah pada bentuknya: pola gambar memberi titik, bukan Segi empat."
    },
    image: "figural-images/B5-26.svg",
    boss: 5
  },
  {
    id: 417,
    code: "B5-27",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan gambar berikut. Pada pasangan pertama, jumlah sisi bangun menjadi dua kali lipat, warnanya dibalik (putih menjadi hitam), dan bangun diputar 180°. Bangun manakah yang melengkapi pasangan kedua?",
    options: [
      "Segi delapan hitam menghadap ke atas",
      "Segi delapan hitam menghadap ke bawah",
      "Segi delapan putih menghadap ke bawah",
      "Segi enam hitam menghadap ke bawah",
      "Segi delapan hitam menghadap ke kiri"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada arahnya: pola gambar memberi bawah, bukan atas.",
      B: "Pola gambarnya: jumlah sisi bangun bertambah 2 setiap gambar (4, 6), maka gambar berikutnya adalah Segi delapan hitam menghadap ke bawah.",
      C: "Salah pada warnanya: pola gambar memberi hitam, bukan putih.",
      D: "Salah pada bentuknya: pola gambar memberi Segi delapan, bukan Segi enam.",
      E: "Salah pada arahnya: pola gambar memberi bawah, bukan kiri."
    },
    image: "figural-images/B5-27.svg",
    boss: 5
  },
  {
    id: 419,
    code: "B5-29",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan matriks 3x3 pada gambar. Gambar manakah yang tepat untuk kotak kosong di sudut kanan bawah?",
    options: [
      "5 segitiga",
      "6 segitiga",
      "6 lingkaran",
      "6 segi empat",
      "4 segitiga"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 6, bukan 5.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 6 segitiga.",
      C: "Salah pada bentuknya: pola gambar memberi segitiga, bukan lingkaran.",
      D: "Salah pada bentuknya: pola gambar memberi segitiga, bukan segi empat.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 6, bukan 4."
    },
    image: "figural-images/B5-29.svg",
    boss: 5
  },
  {
    id: 420,
    code: "B5-30",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan matriks panah 3x3 berikut. Jumlah panah dan arahnya mengikuti pola baris dan kolom. Gambar manakah yang melengkapi kotak kosong?",
    options: [
      "4 panah menghadap ke atas",
      "5 panah menghadap ke atas",
      "5 panah menghadap ke kiri",
      "4 panah menghadap ke kiri",
      "5 panah menghadap ke bawah"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “4 panah menghadap ke atas” tidak mengikuti pola pada gambar; menurut pola baris dan kolom matriks, yang benar adalah “5 panah menghadap ke atas”.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 5 panah menghadap ke atas.",
      C: "Salah pada arahnya: pola gambar memberi atas, bukan kiri.",
      D: "Salah pada arahnya: pola baris dan kolom matriks memberi “atas”, bukan “kiri” — opsi “4 panah menghadap ke kiri” tidak mengikuti pola; yang benar adalah “5 panah menghadap ke atas”.",
      E: "Salah pada arahnya: pola gambar memberi atas, bukan bawah."
    },
    image: "figural-images/B5-30.svg",
    boss: 5
  },
  {
    id: 421,
    code: "B1-01",
    cat: "Verbal",
    type: "Silogisme: Semua + Semua",
    q: "Premis 1: Semua persegi adalah segi empat. Premis 2: Semua segi empat memiliki empat sisi. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua persegi memiliki empat sisi",
      "Semua segi empat adalah persegi",
      "Sebagian persegi bukan segi empat",
      "Semua yang memiliki empat sisi adalah persegi",
      "Tidak dapat disimpulkan"
    ],
    k: "A",
    expOpts: {
      A: "Semua persegi adalah segi empat, dan semua segi empat juga termasuk kelompok berikutnya dalam premis, sehingga rantai \"semua\" ini berlaku penuh sampai ke kesimpulan.",
      B: "Opsi ini membalik premis: premis menyatakan semua persegi adalah segi empat, bukan sebaliknya.",
      C: "Terlalu lemah: premis sebenarnya menjamin semua, bukan hanya sebagian, sehingga opsi ini bukan kesimpulan yang paling tepat.",
      D: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Semua persegi memiliki empat sisi\".",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Semua persegi memiliki empat sisi\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: 1
  },
  {
    id: 422,
    code: "B1-02",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Silogisme Hipotetis",
    q: "Jika Rina rajin belajar, ia lulus ujian. Rina tidak lulus ujian. Kesimpulan yang paling tepat adalah…",
    options: [
      "Rina rajin belajar",
      "Rina tidak rajin belajar",
      "Rina lulus ujian",
      "Tidak dapat disimpulkan",
      "Rina tidak belajar sama sekali"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “Rina rajin belajar” bertentangan dengan modus tollens: “Rina rajin belajar” hanya syarat dalam premis (“Jika …, maka …”), sedangkan fakta pada soal menunjukkan akibatnya tidak terjadi — jadi syaratnya justru tidak terpenuhi; yang mengikuti premis adalah “Rina tidak rajin belajar”.",
      B: "Dua premis \"jika-maka\" dapat dirangkai menjadi satu hubungan sebab-akibat dari awal sampai akhir (silogisme hipotetis).",
      C: "Opsi “Rina lulus ujian” bertentangan dengan premis: premis menyatakan “Rina tidak lulus ujian”; kesimpulan yang mengikuti premis adalah “Rina tidak rajin belajar”.",
      D: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Rina tidak rajin belajar\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      E: "Premis tidak memberi informasi tentang \"sama, sekali\"; yang diketahui dari premis hanyalah fakta-fakta yang tertulis di soal."
    },
    image: null,
    boss: 1
  },
  {
    id: 425,
    code: "B1-05",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Seorang guru mengamati 40 siswa di kelasnya. Sebanyak 32 siswa mendapat nilai baik setelah belajar kelompok. Kesimpulan yang paling didukung data tersebut adalah…",
    options: [
      "Semua siswa di Indonesia mendapat nilai baik dengan belajar kelompok",
      "Belajar kelompok selalu menjamin nilai baik",
      "Siswa yang tidak belajar kelompok pasti mendapat nilai buruk",
      "Belajar kelompok lebih baik daripada semua metode belajar lain",
      "Belajar kelompok tampaknya membantu siswa di kelas itu mendapat nilai baik"
    ],
    k: "E",
    expOpts: {
      A: "Kata “semua” pada opsi “Semua siswa di Indonesia mendapat nilai baik dengan belajar kelompok” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Belajar kelompok tampaknya membantu siswa di kelas itu mendapat nilai baik”.",
      B: "Kata “selalu” pada opsi “Belajar kelompok selalu menjamin nilai baik” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Belajar kelompok tampaknya membantu siswa di kelas itu mendapat nilai baik”.",
      C: "Kata “pasti” pada opsi “Siswa yang tidak belajar kelompok pasti mendapat nilai buruk” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Belajar kelompok tampaknya membantu siswa di kelas itu mendapat nilai baik”.",
      D: "Kata “semua” pada opsi “Belajar kelompok lebih baik daripada semua metode belajar lain” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Belajar kelompok tampaknya membantu siswa di kelas itu mendapat nilai baik”.",
      E: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Belajar kelompok tampaknya membantu siswa di kelas itu mendapat nilai baik\" — adalah kesimpulan yang paling mungkin benar."
    },
    image: null,
    boss: 1
  },
  {
    id: 426,
    code: "B1-06",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Harga beras naik tiga kali dalam setahun, dan setiap kali pedagang menaikkan harga jualnya. Kesimpulan yang paling masuk akal adalah…",
    options: [
      "Kenaikan harga beras kemungkinan memengaruhi harga jual pedagang",
      "Harga beras pasti satu-satunya penyebab semua kenaikan harga",
      "Semua pedagang selalu menaikkan harga",
      "Harga beras tidak akan pernah turun",
      "Pedagang tidak pernah rugi"
    ],
    k: "A",
    expOpts: {
      A: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Kenaikan harga beras kemungkinan memengaruhi harga jual pedagang\" — adalah kesimpulan yang paling mungkin benar.",
      B: "Kata “pasti” pada opsi “Harga beras pasti satu-satunya penyebab semua kenaikan harga” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kenaikan harga beras kemungkinan memengaruhi harga jual pedagang”.",
      C: "Kata “semua” pada opsi “Semua pedagang selalu menaikkan harga” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kenaikan harga beras kemungkinan memengaruhi harga jual pedagang”.",
      D: "Bertentangan dengan pola pada fakta-fakta di atas, yang justru menunjukkan kecenderungan seperti pada jawaban benar.",
      E: "Kata “tidak pernah” pada opsi “Pedagang tidak pernah rugi” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Kenaikan harga beras kemungkinan memengaruhi harga jual pedagang”."
    },
    image: null,
    boss: 1
  },
  {
    id: 427,
    code: "B1-07",
    cat: "Verbal",
    type: "Analitis",
    q: "Empat anak — Ani, Budi, Citra, dan Doni — duduk sebaris dari kiri ke kanan. Ani duduk di ujung kiri. Doni duduk di ujung kanan. Budi duduk tepat di sebelah kanan Ani. Siapa yang duduk di urutan ketiga dari kiri?",
    options: [
      "Ani",
      "Citra",
      "Budi",
      "Doni",
      "Tidak dapat ditentukan"
    ],
    k: "B",
    expOpts: {
      A: "\"Ani\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Citra.",
      B: "Berdasarkan syarat-syarat pada soal, Citra adalah jawaban yang memenuhi seluruh ketentuan.",
      C: "\"Budi\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Citra.",
      D: "\"Doni\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Citra.",
      E: "\"Tidak dapat ditentukan\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Citra."
    },
    image: null,
    boss: 1
  },
  {
    id: 428,
    code: "B1-08",
    cat: "Verbal",
    type: "Analitis",
    q: "Tiga kegiatan — Olahraga, Membaca, dan Musik — dilakukan pada hari Senin, Selasa, dan Rabu, satu kegiatan per hari. Olahraga dilakukan pada hari Senin. Musik dilakukan sehari setelah Membaca. Pada hari apa Membaca dilakukan?",
    options: [
      "Senin",
      "Rabu",
      "Selasa",
      "Tidak dapat ditentukan",
      "Kamis"
    ],
    k: "C",
    expOpts: {
      A: "\"Senin\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Selasa.",
      B: "\"Rabu\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Selasa.",
      C: "Berdasarkan syarat-syarat pada soal, Selasa adalah jawaban yang memenuhi seluruh ketentuan.",
      D: "\"Tidak dapat ditentukan\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Selasa.",
      E: "\"Kamis\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Selasa."
    },
    image: null,
    boss: 1
  },
  {
    id: 431,
    code: "B1-11",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "25% dari 800 adalah…",
    options: [
      "200",
      "250",
      "150",
      "300",
      "100"
    ],
    k: "A",
    expOpts: {
      A: "Dihitung langkah demi langkah dari soal, hasilnya adalah 200.",
      B: "Hasil yang benar adalah 200; 250 lebih besar 50 dari hasil yang benar.",
      C: "Hasil yang benar adalah 200; 150 lebih kecil 50 dari hasil yang benar.",
      D: "Hasil yang benar adalah 200; 300 lebih besar 100 dari hasil yang benar.",
      E: "Hasil yang benar adalah 200; 100 lebih kecil 100 dari hasil yang benar."
    },
    image: null,
    boss: 1
  },
  {
    id: 432,
    code: "B1-12",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Sebuah buku seharga Rp50.000 dijual dengan diskon 20%. Harga buku setelah diskon adalah…",
    options: [
      "Rp45.000",
      "Rp40.000",
      "Rp35.000",
      "Rp30.000",
      "Rp25.000"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 40000; 45000 lebih besar 5000 dari hasil yang benar.",
      B: "Harga setelah diskon 20% adalah Rp50.000 − Rp10.000 = Rp40.000.",
      C: "Hasil yang benar adalah 40000; 35000 lebih kecil 5000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 40000; 30000 lebih kecil 10000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 40000; 25000 lebih kecil 15000 dari hasil yang benar."
    },
    image: null,
    boss: 1
  },
  {
    id: 433,
    code: "B1-13",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "1/4 dari 120 ditambah 1/3 dari 90 adalah…",
    options: [
      "50",
      "55",
      "60",
      "65",
      "70"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 60; 50 lebih kecil 10 dari hasil yang benar.",
      B: "Hasil yang benar adalah 60; 55 lebih kecil 5 dari hasil yang benar.",
      C: "Dihitung dari soal, hasil yang benar adalah 60.",
      D: "Hasil yang benar adalah 60; 65 lebih besar 5 dari hasil yang benar.",
      E: "Hasil yang benar adalah 60; 70 lebih besar 10 dari hasil yang benar."
    },
    image: null,
    boss: 1
  },
  {
    id: 434,
    code: "B1-14",
    cat: "Numerik",
    type: "Deret angka tambah/kurang",
    q: "Perhatikan deret: 7, 12, 17, 22, 27, … Angka berikutnya adalah…",
    options: [
      "29",
      "30",
      "31",
      "32",
      "33"
    ],
    k: "D",
    expOpts: {
      A: "Pola selisih tetap 5 setiap langkah memberi 32, bukan 29 — nilai 29 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola selisih tetap 5 setiap langkah memberi 32, bukan 30 — nilai 30 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola selisih tetap 5 setiap langkah memberi 32, bukan 31 — nilai 31 pada posisi ke-1 tidak mengikuti pola.",
      D: "Polanya selisih tetap 5 setiap langkah (7, 12, 17, 22, 27), sehingga lanjutan deretnya adalah 32.",
      E: "Pola selisih tetap 5 setiap langkah memberi 32, bukan 33 — nilai 33 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: 1
  },
  {
    id: 435,
    code: "B1-15",
    cat: "Numerik",
    type: "Deret angka kali/bagi",
    q: "Perhatikan deret: 2, 6, 18, 54, 162, … Angka berikutnya adalah…",
    options: [
      "324",
      "400",
      "450",
      "480",
      "486"
    ],
    k: "E",
    expOpts: {
      A: "Pola tiap suku dikali 3 memberi 486, bukan 324 — nilai 324 pada posisi ke-1 tidak mengikuti pola.",
      B: "Pola tiap suku dikali 3 memberi 486, bukan 400 — nilai 400 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola tiap suku dikali 3 memberi 486, bukan 450 — nilai 450 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola tiap suku dikali 3 memberi 486, bukan 480 — nilai 480 pada posisi ke-1 tidak mengikuti pola.",
      E: "Polanya tiap suku dikali 3, sehingga lanjutan deretnya adalah 486."
    },
    image: null,
    boss: 1
  },
  {
    id: 436,
    code: "B1-16",
    cat: "Numerik",
    type: "Deret angka selang-seling/lompat pola",
    q: "Perhatikan deret: 2, 9, 4, 11, 6, 13, 8, … Angka berikutnya adalah…",
    options: [
      "15",
      "10",
      "12",
      "14",
      "17"
    ],
    k: "A",
    expOpts: {
      A: "Polanya dua larik selang-seling: suku ganjil bertambah 2 (2, 4, 6, 8), suku genap bertambah 2 (9, 11, 13), sehingga lanjutan deretnya adalah 15.",
      B: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 15, bukan 10 — nilai 10 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 15, bukan 12 — nilai 12 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 15, bukan 14 — nilai 14 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola dua larik selang-seling: suku ganjil bertambah 2 memberi 15, bukan 17 — nilai 17 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: 1
  },
  {
    id: 437,
    code: "B1-17",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "A = 20% dari 500; B = 25% dari 400. Hubungan A dan B adalah…",
    options: [
      "A > B",
      "A = B",
      "A < B",
      "Tidak dapat ditentukan",
      "A = 2B"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “A > B” tidak sama dengan hasil hitung yang benar, yaitu “A = B”.",
      B: "Dihitung dari soal, hasil yang benar adalah A = B.",
      C: "Opsi “A < B” tidak sama dengan hasil hitung yang benar, yaitu “A = B”.",
      D: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A = B”.",
      E: "Opsi “A = 2B” tidak sama dengan hasil hitung yang benar, yaitu “A = B”."
    },
    image: null,
    boss: 1
  },
  {
    id: 438,
    code: "B1-18",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "A = 12²; B = 10² + 40. Hubungan A dan B adalah…",
    options: [
      "A < B",
      "A = B",
      "A > B",
      "Tidak dapat ditentukan",
      "A = B + 10"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “A < B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      B: "Opsi “A = B” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      C: "Dihitung dari soal, hasil yang benar adalah A > B.",
      D: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “A > B”.",
      E: "Opsi “A = B + 10” tidak sama dengan hasil hitung yang benar, yaitu “A > B”."
    },
    image: null,
    boss: 1
  },
  {
    id: 439,
    code: "B1-19",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Sebuah bus menempuh jarak 150 km dalam 3 jam. Dengan kecepatan yang sama, jarak yang ditempuh dalam 5 jam adalah…",
    options: [
      "200 km",
      "220 km",
      "230 km",
      "250 km",
      "270 km"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 250; 200 lebih kecil 50 dari hasil yang benar.",
      B: "Hasil yang benar adalah 250; 220 lebih kecil 30 dari hasil yang benar.",
      C: "Hasil yang benar adalah 250; 230 lebih kecil 20 dari hasil yang benar.",
      D: "Kecepatan = 150 km : 3 jam = 50 km/jam; jarak dalam 5 jam = 50 × 5 = 250 km.",
      E: "Hasil yang benar adalah 250; 270 lebih besar 20 dari hasil yang benar."
    },
    image: null,
    boss: 1
  },
  {
    id: 440,
    code: "B1-20",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Umur ayah 3 kali umur anaknya. Jumlah umur mereka 36 tahun. Umur anak adalah…",
    options: [
      "6 tahun",
      "7 tahun",
      "8 tahun",
      "10 tahun",
      "9 tahun"
    ],
    k: "E",
    expOpts: {
      A: "Hasil yang benar adalah 9; 6 lebih kecil 3 dari hasil yang benar.",
      B: "Hasil yang benar adalah 9; 7 lebih kecil 2 dari hasil yang benar.",
      C: "Hasil yang benar adalah 9; 8 lebih kecil 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 9; 10 lebih besar 1 dari hasil yang benar.",
      E: "Dihitung dari data pada soal, jawaban yang benar adalah 9 tahun."
    },
    image: null,
    boss: 1
  },
  {
    id: 441,
    code: "B1-21",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Harga 4 buku tulis adalah Rp20.000. Harga 7 buku tulis yang sama adalah…",
    options: [
      "Rp35.000",
      "Rp30.000",
      "Rp32.000",
      "Rp40.000",
      "Rp28.000"
    ],
    k: "A",
    expOpts: {
      A: "Dihitung dari data pada soal, jawaban yang benar adalah Rp35.000.",
      B: "Hasil yang benar adalah 35000; 30000 lebih kecil 5000 dari hasil yang benar.",
      C: "Hasil yang benar adalah 35000; 32000 lebih kecil 3000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 35000; 40000 lebih besar 5000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 35000; 28000 lebih kecil 7000 dari hasil yang benar."
    },
    image: null,
    boss: 1
  },
  {
    id: 443,
    code: "B1-23",
    cat: "Numerik",
    type: "Deret/pola dalam tabel",
    q: "Perhatikan tabel berikut. Baris 1: 3, 6, 9. Baris 2: 4, 7, 10. Baris 3: 5, 8, ?. Setiap baris bertambah 3 dari kolom ke kolom. Nilai ? adalah…",
    options: [
      "9",
      "10",
      "11",
      "12",
      "13"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 11; 9 lebih kecil 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 11; 10 lebih kecil 1 dari hasil yang benar.",
      C: "Setiap baris bertambah 3 dari kolom ke kolom (3, 6, 9 | 4, 7, 10), sehingga nilai ? = 11.",
      D: "Hasil yang benar adalah 11; 12 lebih besar 1 dari hasil yang benar.",
      E: "Hasil yang benar adalah 11; 13 lebih besar 2 dari hasil yang benar."
    },
    image: null,
    boss: 1
  },
  {
    id: 444,
    code: "B1-24",
    cat: "Figural",
    type: "Serial",
    q: "Amati deret lingkaran pada gambar berikut. Jumlah titik di dalam lingkaran bertambah satu setiap langkah. Lingkaran manakah yang melanjutkan deret ini?",
    options: [
      "Lingkaran dengan 2 titik di dalamnya",
      "Lingkaran dengan 3 titik di dalamnya",
      "Lingkaran dengan 5 titik di dalamnya",
      "Lingkaran dengan 4 titik di dalamnya",
      "Lingkaran dengan 6 titik di dalamnya"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada jumlah titiknya: pola gambar memberi 4, bukan 2.",
      B: "Salah pada jumlah titiknya: pola gambar memberi 4, bukan 3.",
      C: "Salah pada jumlah titiknya: pola gambar memberi 4, bukan 5.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: Lingkaran dengan 4 titik di dalamnya.",
      E: "Salah pada jumlah titiknya: pola gambar memberi 4, bukan 6."
    },
    image: "figural-images/B1-24.svg",
    boss: 1
  },
  {
    id: 445,
    code: "B1-25",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan deret bangun pada gambar berikut. Jumlah sisi bangun bertambah satu setiap langkah. Bangun manakah yang melanjutkan deret ini?",
    options: [
      "Segitiga",
      "Segi empat",
      "Segi lima",
      "Segi tujuh",
      "Segi enam"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Segitiga.",
      B: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Segi empat.",
      C: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Segi lima.",
      D: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Segi tujuh.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: Segi enam."
    },
    image: "figural-images/B1-25.svg",
    boss: 1
  },
  {
    id: 446,
    code: "B1-26",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan gambar berikut. Pada pasangan pertama, jumlah sisi bangun bertambah satu. Bangun manakah yang melengkapi pasangan kedua?",
    options: [
      "Segi enam",
      "Segi lima",
      "Segi tujuh",
      "Segi empat",
      "Lingkaran"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: Segi enam.",
      B: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Segi lima.",
      C: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Segi tujuh.",
      D: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Segi empat.",
      E: "Salah pada bentuknya: pola gambar memberi Segi enam, bukan Lingkaran."
    },
    image: "figural-images/B1-26.svg",
    boss: 1
  },
  {
    id: 447,
    code: "B1-27",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan gambar berikut. Pada pasangan pertama, warna bangun dibalik (putih menjadi hitam). Bangun manakah yang melengkapi pasangan kedua?",
    options: [
      "Segitiga putih",
      "Segitiga hitam",
      "Lingkaran hitam",
      "Segi empat hitam",
      "Segitiga putih dengan titik"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada bentuknya: pola gambar memberi “hitam”, bukan “putih” — opsi “Segitiga putih” tidak memenuhinya; yang benar adalah “Segitiga hitam”.",
      B: "Pola gambarnya: warna bangun bergantian setiap gambar (white, #16324f, white), maka gambar berikutnya adalah Segitiga hitam.",
      C: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Lingkaran.",
      D: "Salah pada bentuknya: pola gambar memberi Segitiga, bukan Segi empat.",
      E: "Salah pada bentuknya: pola gambar memberi “hitam”, bukan “putih” — opsi “Segitiga putih dengan titik” tidak memenuhinya; yang benar adalah “Segitiga hitam”."
    },
    image: "figural-images/B1-27.svg",
    boss: 1
  },
  {
    id: 449,
    code: "B1-29",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan matriks bintang 3x3 berikut. Jumlah bintang pada setiap baris selalu sama. Berapa bintang yang mengisi kotak kosong di sudut kanan bawah?",
    options: [
      "1 bintang",
      "3 bintang",
      "4 bintang",
      "2 bintang",
      "5 bintang"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada jumlah unsurnya: pola gambar memberi 2, bukan 1.",
      B: "Salah pada jumlah unsurnya: pola gambar memberi 2, bukan 3.",
      C: "Salah pada jumlah unsurnya: pola gambar memberi 2, bukan 4.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: 2 bintang.",
      E: "Salah pada jumlah unsurnya: pola gambar memberi 2, bukan 5."
    },
    image: "figural-images/B1-29.svg",
    boss: 1
  },
  {
    id: 450,
    code: "B1-30",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan matriks lingkaran 3x3 berikut. Setiap baris memuat 1, 2, dan 3 lingkaran. Berapa lingkaran yang mengisi kotak kosong di sudut kanan bawah?",
    options: [
      "1 lingkaran",
      "3 lingkaran",
      "4 lingkaran",
      "5 lingkaran",
      "2 lingkaran"
    ],
    k: "E",
    expOpts: {
      A: "Salah pada jumlah lingkarannya: pola gambar memberi 2, bukan 1.",
      B: "Salah pada jumlah lingkarannya: pola gambar memberi 2, bukan 3.",
      C: "Salah pada jumlah lingkarannya: pola gambar memberi 2, bukan 4.",
      D: "Salah pada jumlah lingkarannya: pola gambar memberi 2, bukan 5.",
      E: "Lanjutan yang tepat mengikuti pola pada gambar: 2 lingkaran."
    },
    image: "figural-images/B1-30.svg",
    boss: 1
  },
  {
    id: 451,
    code: "V10-23",
    cat: "Verbal",
    type: "Analitis",
    q: "Sebuah perusahaan bus antar kota melayani jalur satu arah antar stasiun P, Q, R, S, T, dan U. Jalur yang tersedia: (1) P ke Q dan P ke R. (2) Q ke R dan Q ke S. (3) R ke S dan R ke T. (4) S ke T dan S ke U. (5) T ke U. (6) Setiap rute dari P ke U tidak boleh melewati satu stasiun lebih dari satu kali. Banyak rute dari P ke U yang melewati tepat tiga stasiun lain adalah…",
    options: [
      "2 rute",
      "3 rute",
      "4 rute",
      "5 rute",
      "6 rute"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 4; 2 lebih kecil 2 dari hasil yang benar.",
      B: "Hasil yang benar adalah 4; 3 lebih kecil 1 dari hasil yang benar.",
      C: "Rute dari P ke U yang melewati tepat 3 stasiun lain ada 4: P → Q → R → S → U; P → Q → R → T → U; P → Q → S → T → U; P → R → S → T → U.",
      D: "Hasil yang benar adalah 4; 5 lebih besar 1 dari hasil yang benar.",
      E: "Hasil yang benar adalah 4; 6 lebih besar 2 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 452,
    code: "V10-24",
    cat: "Verbal",
    type: "Analitis",
    q: "Delapan anak — Andi, Budi, Citra, Dewi, Eko, Fajar, Gita, dan Hana — duduk melingkar menghadap ke tengah pada kursi bernomor 1 sampai 8 searah jarum jam. Syaratnya: (1) Andi duduk di kursi nomor 1. (2) Eko duduk berhadapan dengan Andi. (3) Budi duduk di kursi tepat setelah Andi searah jarum jam. (4) Citra duduk di antara Budi dan Dewi. (5) Fajar duduk tepat di sebelah Eko. (6) Hana duduk berhadapan dengan Dewi. (7) Gita duduk di antara Fajar dan Hana. Siapa yang duduk berhadapan dengan Budi?",
    options: [
      "Citra",
      "Dewi",
      "Eko",
      "Fajar",
      "Gita"
    ],
    k: "D",
    expOpts: {
      A: "\"Citra\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar.",
      B: "\"Dewi\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar.",
      C: "\"Eko\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar.",
      D: "Berdasarkan syarat-syarat pada soal, Fajar adalah jawaban yang memenuhi seluruh ketentuan.",
      E: "\"Gita\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar."
    },
    image: null,
    boss: null
  },
  {
    id: 453,
    code: "V10-25",
    cat: "Verbal",
    type: "Analitis",
    q: "Delapan orang — Budi, Citra, Dewi, Eko, Fajar, Gita, Hana, dan Indra — duduk mengelilingi meja persegi panjang: tiga kursi di sisi utara, tiga kursi di sisi selatan, satu kursi di ujung timur, dan satu kursi di ujung barat. Syaratnya: (1) Fajar duduk di ujung timur. (2) Gita duduk di sisi utara, tepat di tengah. (3) Budi berhadapan dengan Citra. (4) Dewi duduk di sebelah Hana. (5) Eko tidak duduk di sebelah Fajar. (6) Dewi tidak duduk di tengah sisi selatan. (7) Hana duduk di sisi selatan. (8) Indra duduk di ujung barat. (9) Budi duduk di sisi utara. Siapa yang duduk berhadapan dengan Gita?",
    options: [
      "Budi",
      "Citra",
      "Dewi",
      "Eko",
      "Hana"
    ],
    k: "E",
    expOpts: {
      A: "\"Budi\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Hana.",
      B: "\"Citra\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Hana.",
      C: "\"Dewi\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Hana.",
      D: "\"Eko\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Hana.",
      E: "Berdasarkan syarat-syarat pada soal, Hana adalah jawaban yang memenuhi seluruh ketentuan."
    },
    image: null,
    boss: null
  },
  {
    id: 454,
    code: "V10-26",
    cat: "Verbal",
    type: "Analitis",
    q: "Sebuah agen perjalanan menawarkan lima paket wisata. Paket A: Bali, naik pesawat, 3 hari, termasuk hotel, Rp2.500.000, berangkat Sabtu. Paket B: Yogyakarta, naik kereta, 2 hari, tanpa hotel, Rp1.200.000, berangkat Minggu. Paket C: Bandung, naik bus, 3 hari, termasuk hotel, Rp1.800.000, berangkat Sabtu. Paket D: Lombok, naik pesawat, 4 hari, termasuk hotel, Rp3.000.000, berangkat Sabtu. Paket E: Malang, naik kereta, 3 hari, termasuk hotel, Rp1.500.000, berangkat Sabtu. Rudi ingin paket dengan syarat: (1) tidak naik pesawat, (2) tepat 3 hari, (3) termasuk hotel, (4) harga di bawah Rp1.700.000, (5) berangkat hari Sabtu. Paket yang memenuhi semua syarat Rudi adalah…",
    options: [
      "Paket A — Bali",
      "Paket B — Yogyakarta",
      "Paket C — Bandung",
      "Paket D — Lombok",
      "Paket E — Malang"
    ],
    k: "E",
    expOpts: {
      A: "\"Paket A — Bali\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Paket E — Malang.",
      B: "\"Paket B — Yogyakarta\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Paket E — Malang.",
      C: "\"Paket C — Bandung\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Paket E — Malang.",
      D: "\"Paket D — Lombok\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Paket E — Malang.",
      E: "Berdasarkan syarat-syarat pada soal, Paket E — Malang adalah jawaban yang memenuhi seluruh ketentuan."
    },
    image: null,
    boss: null
  },
  {
    id: 455,
    code: "V10-27",
    cat: "Verbal",
    type: "Analitis",
    q: "Sebuah perusahaan bus antar kota melayani jalur satu arah antar stasiun P, Q, R, S, T, dan U. Jalur yang tersedia: (1) P ke Q dan P ke R. (2) Q ke R. (3) R ke S. (4) S ke T dan S ke U. (5) T ke U. (6) Jalur S ke T sedang ditutup untuk perbaikan sehingga tidak dapat dilewati. (7) Setiap rute dari P ke U tidak boleh melewati satu stasiun lebih dari satu kali. Stasiun mana saja yang dilewati oleh SEMUA rute dari P ke U?",
    options: [
      "Q saja",
      "R saja",
      "S saja",
      "T saja",
      "R dan S"
    ],
    k: "E",
    expOpts: {
      A: "\"Q saja\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah R dan S.",
      B: "\"R saja\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah R dan S.",
      C: "\"S saja\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah R dan S.",
      D: "\"T saja\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah R dan S.",
      E: "Berdasarkan syarat-syarat pada soal, R dan S adalah jawaban yang memenuhi seluruh ketentuan."
    },
    image: null,
    boss: null
  },
  {
    id: 456,
    code: "V10-28",
    cat: "Verbal",
    type: "Analitis",
    q: "Tujuh anak — Andi, Budi, Citra, Dewi, Eko, Fajar, dan Gita — duduk berurutan dari kiri ke kanan pada posisi 1 sampai 7. Syaratnya: (1) Andi duduk di ujung kiri. (2) Gita duduk di ujung kanan. (3) Budi duduk bersebelahan dengan Citra. (4) Dewi duduk di tengah (posisi 4). (5) Eko duduk di sebelah kanan Fajar. (6) Fajar duduk di sebelah Dewi. (7) Budi tidak duduk di posisi 2. Siapa yang duduk di posisi 5 dari kiri?",
    options: [
      "Budi",
      "Citra",
      "Eko",
      "Fajar",
      "Gita"
    ],
    k: "D",
    expOpts: {
      A: "\"Budi\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar.",
      B: "\"Citra\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar.",
      C: "\"Eko\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar.",
      D: "Berdasarkan syarat-syarat pada soal, Fajar adalah jawaban yang memenuhi seluruh ketentuan.",
      E: "\"Gita\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar."
    },
    image: null,
    boss: null
  },
  {
    id: 457,
    code: "N1-23",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Sebuah televisi seharga Rp640.000 diberi diskon 25%, lalu diskon 20% dari harga setelah diskon pertama, lalu diskon 10% lagi dari harga setelah diskon kedua. Setelah itu, harga tersebut dikenai pajak 10%. Berapa harga akhir televisi itu?",
    options: [
      "Rp316.800",
      "Rp345.600",
      "Rp380.160",
      "Rp422.400",
      "Rp288.000"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 380160; 316800 lebih kecil 63360 dari hasil yang benar.",
      B: "Hasil yang benar adalah 380160; 345600 lebih kecil 34560 dari hasil yang benar.",
      C: "Diskon dihitung bertahap, bukan dijumlah sekaligus: Rp640.000: diskon 25% → Rp480.000, diskon 20% → Rp384.000, diskon 10% → Rp345.600, pajak 10% → Rp380.160.",
      D: "Hasil yang benar adalah 380160; 422400 lebih besar 42240 dari hasil yang benar.",
      E: "Hasil yang benar adalah 380160; 288000 lebih kecil 92160 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 458,
    code: "N1-24",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 4.827² − 4.826 × 4.828 adalah…",
    options: [
      "0",
      "1",
      "2",
      "4.827",
      "9.653"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 1; 0 lebih kecil 1 dari hasil yang benar.",
      B: "Dihitung dari soal, hasilnya adalah 1.",
      C: "Hasil yang benar adalah 1; 2 lebih besar 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 1; 4827 lebih besar 4826 dari hasil yang benar.",
      E: "Hasil yang benar adalah 1; 9653 lebih besar 9652 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 459,
    code: "N1-25",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari (4 1/2 − 2 2/3) × 6/5 + 3/4 ÷ 1/8 adalah…",
    options: [
      "2,2",
      "7,3",
      "8,2",
      "9,4",
      "2,37"
    ],
    k: "C",
    expOpts: {
      A: "Hasil yang benar adalah 8,2; 2,2 lebih kecil 6 dari hasil yang benar.",
      B: "Hasil yang benar adalah 8,2; 7,3 lebih kecil 0,9 dari hasil yang benar.",
      C: "Dihitung dari soal, hasil yang benar adalah 8,2.",
      D: "Hasil yang benar adalah 8,2; 9,4 lebih besar 1,2 dari hasil yang benar.",
      E: "Hasil yang benar adalah 8,2; 2,37 lebih kecil 5,83 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 460,
    code: "N1-26",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Hasil dari 3.645 × 3.643 − 3.644² + 5 adalah…",
    options: [
      "3",
      "4",
      "5",
      "−1",
      "0"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 4; 3 lebih kecil 1 dari hasil yang benar.",
      B: "Dihitung dari soal, hasilnya adalah 4.",
      C: "Hasil yang benar adalah 4; 5 lebih besar 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 4; -1 lebih kecil 5 dari hasil yang benar.",
      E: "Hasil yang benar adalah 4; 0 lebih kecil 4 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 461,
    code: "N1-27",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Sebuah sepatu seharga Rp750.000 diberi diskon 30%, lalu diskon 20% dari harga setelah diskon pertama, lalu diskon 25% lagi dari harga setelah diskon kedua. Berapa harga sepatu setelah ketiga diskon itu?",
    options: [
      "Rp187.500",
      "Rp315.000",
      "Rp420.000",
      "Rp525.000",
      "Rp375.000"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 315000; 187500 lebih kecil 127500 dari hasil yang benar.",
      B: "Diskon dihitung bertahap, bukan dijumlah sekaligus: Rp750.000: diskon 30% → Rp525.000, diskon 20% → Rp420.000, diskon 25% → Rp315.000.",
      C: "Hasil yang benar adalah 315000; 420000 lebih besar 105000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 315000; 525000 lebih besar 210000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 315000; 375000 lebih besar 60000 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 462,
    code: "N2-05",
    cat: "Numerik",
    type: "Deret angka tambah/kurang",
    q: "Perhatikan deret: 2, 7, 1, 10, 0, 13, −1, 16, … Angka berikutnya adalah…",
    options: [
      "−2",
      "−1",
      "14",
      "18",
      "−4"
    ],
    k: "A",
    expOpts: {
      A: "Polanya dua larik selang-seling: suku ganjil bertambah -1 (2, 1, 0, -1), suku genap bertambah 3 (7, 10, 13, 16), sehingga lanjutan deretnya adalah -2.",
      B: "Pola dua larik selang-seling: suku ganjil bertambah -1 memberi -2, bukan -1 — nilai -1 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola dua larik selang-seling: suku ganjil bertambah -1 memberi -2, bukan 14 — nilai 14 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola dua larik selang-seling: suku ganjil bertambah -1 memberi -2, bukan 18 — nilai 18 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola dua larik selang-seling: suku ganjil bertambah -1 memberi -2, bukan -4 — nilai -4 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 463,
    code: "N3-04",
    cat: "Numerik",
    type: "Deret angka kali/bagi",
    q: "Perhatikan deret: 2, 6, 24, 120, 720, 5.040, 40.320, … Angka berikutnya adalah…",
    options: [
      "322.560",
      "362.880",
      "282.240",
      "362.088",
      "403.200"
    ],
    k: "B",
    expOpts: {
      A: "Pola pengalinya bertambah 1 setiap langkah memberi 362880, bukan 322560 — nilai 322560 pada posisi ke-1 tidak mengikuti pola.",
      B: "Polanya pengalinya bertambah 1 setiap langkah (×3, ×4, ×5, ×6, ×7, ×8), sehingga lanjutan deretnya adalah 362880.",
      C: "Pola pengalinya bertambah 1 setiap langkah memberi 362880, bukan 282240 — nilai 282240 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola pengalinya bertambah 1 setiap langkah memberi 362880, bukan 362088 — nilai 362088 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola pengalinya bertambah 1 setiap langkah memberi 362880, bukan 403200 — nilai 403200 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 464,
    code: "N5-04",
    cat: "Numerik",
    type: "Deret angka selang-seling/lompat pola",
    q: "Perhatikan deret: 5, 40, 11, 34, 23, 28, 47, 22, … Angka berikutnya adalah…",
    options: [
      "95",
      "16",
      "89",
      "94",
      "46"
    ],
    k: "A",
    expOpts: {
      A: "Polanya dua larik selang-seling: suku ganjil dikali 2 lalu ditambah 1, suku genap dikali 1 lalu dikurangi 6, sehingga lanjutan deretnya adalah 95.",
      B: "Pola dua larik selang-seling: suku ganjil dikali 2 lalu ditambah 1, suku genap dikali 1 lalu dikurangi 6 memberi 95, bukan 16 — nilai 16 pada posisi ke-1 tidak mengikuti pola.",
      C: "Pola dua larik selang-seling: suku ganjil dikali 2 lalu ditambah 1, suku genap dikali 1 lalu dikurangi 6 memberi 95, bukan 89 — nilai 89 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola dua larik selang-seling: suku ganjil dikali 2 lalu ditambah 1, suku genap dikali 1 lalu dikurangi 6 memberi 95, bukan 94 — nilai 94 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola dua larik selang-seling: suku ganjil dikali 2 lalu ditambah 1, suku genap dikali 1 lalu dikurangi 6 memberi 95, bukan 46 — nilai 46 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: null
  },
  {
    id: 465,
    code: "N7-23",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Diketahui p = 7 dan q = 11. Kuantitas P: 4p + 3q. Kuantitas Q: 5q + p. Manakah pernyataan yang benar?",
    options: [
      "P lebih besar daripada Q",
      "P sama dengan Q",
      "Q lebih besar daripada P",
      "Tidak dapat ditentukan",
      "P dua kali Q"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “P lebih besar daripada Q” tidak sama dengan hasil hitung yang benar, yaitu “Q lebih besar daripada P”.",
      B: "Opsi “P sama dengan Q” tidak sama dengan hasil hitung yang benar, yaitu “Q lebih besar daripada P”.",
      C: "Dibandingkan satu per satu, Q lebih besar daripada P adalah jawaban yang benar untuk soal ini.",
      D: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “Q lebih besar daripada P”.",
      E: "Opsi “P dua kali Q” tidak sama dengan hasil hitung yang benar, yaitu “Q lebih besar daripada P”."
    },
    image: null,
    boss: null
  },
  {
    id: 466,
    code: "N7-24",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Diketahui a = 24 dan b = 36. Kuantitas P: a/6 + b/4. Kuantitas Q: b/6 + a/4. Manakah pernyataan yang benar?",
    options: [
      "P lebih besar daripada Q",
      "P sama dengan Q",
      "Q lebih besar daripada P",
      "Tidak dapat ditentukan",
      "Q dua kali P"
    ],
    k: "A",
    expOpts: {
      A: "Dibandingkan satu per satu, P lebih besar daripada Q adalah jawaban yang benar untuk soal ini.",
      B: "Opsi “P sama dengan Q” tidak sama dengan hasil hitung yang benar, yaitu “P lebih besar daripada Q”.",
      C: "Opsi “Q lebih besar daripada P” tidak sama dengan hasil hitung yang benar, yaitu “P lebih besar daripada Q”.",
      D: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “P lebih besar daripada Q”.",
      E: "Opsi “Q dua kali P” tidak sama dengan hasil hitung yang benar, yaitu “P lebih besar daripada Q”."
    },
    image: null,
    boss: null
  },
  {
    id: 467,
    code: "N7-25",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Tabel berikut menunjukkan nilai rata-rata Matematika dan IPA empat kelas. Kelas A: Matematika 78, IPA 84. Kelas B: Matematika 82, IPA 79. Kelas C: Matematika 85, IPA 80. Kelas D: Matematika 76, IPA 88. Kelas mana yang rata-rata gabungan kedua mata pelajaran itu tertinggi?",
    options: [
      "Kelas A",
      "Kelas B",
      "Kelas C",
      "Kelas D",
      "Kelas A dan Kelas D sama"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “Kelas A” tidak sama dengan hasil hitung yang benar, yaitu “Kelas C”.",
      B: "Opsi “Kelas B” tidak sama dengan hasil hitung yang benar, yaitu “Kelas C”.",
      C: "Dihitung dari soal, hasil yang benar adalah Kelas C.",
      D: "Opsi “Kelas D” tidak sama dengan hasil hitung yang benar, yaitu “Kelas C”.",
      E: "Opsi “Kelas A dan Kelas D sama” tidak sama dengan hasil hitung yang benar, yaitu “Kelas C”."
    },
    image: null,
    boss: null
  },
  {
    id: 468,
    code: "N7-26",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Tabel berikut menunjukkan penjualan (unit) empat toko pada bulan Januari dan Maret. Toko P: Januari 240, Maret 360. Toko Q: Januari 310, Maret 410. Toko R: Januari 180, Maret 320. Toko S: Januari 290, Maret 400. Toko mana yang kenaikan penjualannya tertinggi?",
    options: [
      "Toko P",
      "Toko Q",
      "Toko R",
      "Toko S",
      "Toko P dan Toko Q sama"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “Toko P” tidak sama dengan hasil hitung yang benar, yaitu “Toko R”.",
      B: "Opsi “Toko Q” tidak sama dengan hasil hitung yang benar, yaitu “Toko R”.",
      C: "Dihitung dari soal, hasil yang benar adalah Toko R.",
      D: "Opsi “Toko S” tidak sama dengan hasil hitung yang benar, yaitu “Toko R”.",
      E: "Opsi “Toko P dan Toko Q sama” tidak sama dengan hasil hitung yang benar, yaitu “Toko R”."
    },
    image: null,
    boss: null
  },
  {
    id: 469,
    code: "N7-27",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Tabel berikut menunjukkan enam peserta seleksi dengan nilai tes, pengalaman kerja, dan usia. Andi: nilai 85, pengalaman 4 tahun, usia 28 tahun. Budi: nilai 92, pengalaman 2 tahun, usia 25 tahun. Citra: nilai 78, pengalaman 5 tahun, usia 27 tahun. Dewi: nilai 88, pengalaman 3 tahun, usia 32 tahun. Eko: nilai 81, pengalaman 6 tahun, usia 29 tahun. Fajar: nilai 95, pengalaman 1 tahun, usia 24 tahun. Syarat lolos: nilai minimal 80 DAN pengalaman minimal 3 tahun DAN usia maksimal 30 tahun. Berapa peserta yang memenuhi ketiga syarat itu?",
    options: [
      "1 peserta",
      "2 peserta",
      "3 peserta",
      "4 peserta",
      "5 peserta"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 2; 1 lebih kecil 1 dari hasil yang benar.",
      B: "Dihitung dari soal, hasil yang benar adalah 2 peserta.",
      C: "Hasil yang benar adalah 2; 3 lebih besar 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 2; 4 lebih besar 2 dari hasil yang benar.",
      E: "Hasil yang benar adalah 2; 5 lebih besar 3 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 470,
    code: "N7-28",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Sebuah proyek pembangunan 3 rumah selesai dalam 20 hari oleh 12 pekerja. Berapa hari yang dibutuhkan 8 pekerja dengan kemampuan sama untuk membangun 5 rumah?",
    options: [
      "30 hari",
      "40 hari",
      "45 hari",
      "50 hari",
      "90 hari"
    ],
    k: "D",
    expOpts: {
      A: "Hasil yang benar adalah 50; 30 lebih kecil 20 dari hasil yang benar.",
      B: "Hasil yang benar adalah 50; 40 lebih kecil 10 dari hasil yang benar.",
      C: "Hasil yang benar adalah 50; 45 lebih kecil 5 dari hasil yang benar.",
      D: "Dihitung dari soal, hasil yang benar adalah 50 hari.",
      E: "Hasil yang benar adalah 50; 90 lebih besar 40 dari hasil yang benar."
    },
    image: null,
    boss: null
  },
  {
    id: 471,
    code: "B1-03",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Silogisme Hipotetis",
    q: "Jika Rudi mengembalikan buku tepat waktu, ia tidak dikenai denda. Jika ia tidak dikenai denda, ia boleh meminjam buku lagi. Hari ini Rudi tidak boleh meminjam buku lagi. Kesimpulan yang paling tepat adalah…",
    options: [
      "Rudi mengembalikan buku tepat waktu",
      "Rudi tidak mengembalikan buku tepat waktu",
      "Rudi tidak dikenai denda",
      "Tidak dapat disimpulkan",
      "Rudi boleh meminjam buku lagi"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “Rudi mengembalikan buku tepat waktu” bertentangan dengan modus tollens: “Rudi mengembalikan buku tepat waktu” hanya syarat dalam premis (“Jika …, maka …”), sedangkan fakta pada soal menunjukkan akibatnya tidak terjadi — jadi syaratnya justru tidak terpenuhi; yang mengikuti premis adalah “Rudi tidak mengembalikan buku tepat waktu”.",
      B: "Dua premis \"jika-maka\" dapat dirangkai menjadi satu hubungan sebab-akibat dari awal sampai akhir (silogisme hipotetis).",
      C: "Opsi “Rudi tidak dikenai denda” tidak mengikuti premis: premis tidak menyatakan rudi tidak dikenai denda; kesimpulan yang mengikuti premis adalah “Rudi tidak mengembalikan buku tepat waktu”.",
      D: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Rudi tidak mengembalikan buku tepat waktu\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      E: "Opsi “Rudi boleh meminjam buku lagi” bertentangan dengan premis: premis menyatakan “Hari ini Rudi tidak boleh meminjam buku lagi”; kesimpulan yang mengikuti premis adalah “Rudi tidak mengembalikan buku tepat waktu”."
    },
    image: null,
    boss: 1
  },
  {
    id: 472,
    code: "B1-04",
    cat: "Verbal",
    type: "Silogisme: Semua + Sebagian",
    q: "Premis 1: Semua anggota klub catur adalah siswa berprestasi. Premis 2: Sebagian siswa berprestasi mengikuti olimpiade matematika. Premis 3: Sebagian peserta olimpiade matematika mendapat piagam penghargaan. Kesimpulan yang paling tepat adalah…",
    options: [
      "Sebagian anggota klub catur mengikuti olimpiade matematika",
      "Sebagian anggota klub catur mendapat piagam penghargaan",
      "Sebagian siswa berprestasi mendapat piagam penghargaan",
      "Semua peserta olimpiade matematika adalah siswa berprestasi",
      "Tidak dapat disimpulkan"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “Sebagian anggota klub catur mengikuti olimpiade matematika” terlalu jauh: premis tidak menjamin kesimpulan itu, karena hubungan yang dinyatakan tidak dapat dipastikan dari premis; yang tepat adalah “Tidak dapat disimpulkan”.",
      B: "Opsi “Sebagian anggota klub catur mendapat piagam penghargaan” terlalu jauh: premis tidak menjamin kesimpulan itu, karena hubungan yang dinyatakan tidak dapat dipastikan dari premis; yang tepat adalah “Tidak dapat disimpulkan”.",
      C: "Opsi “Sebagian siswa berprestasi mendapat piagam penghargaan” terlalu jauh: premis tidak menjamin kesimpulan itu, karena hubungan yang dinyatakan tidak dapat dipastikan dari premis; yang tepat adalah “Tidak dapat disimpulkan”.",
      D: "Terlalu kuat: premis tidak menjamin kesimpulan \"semua\" ini, karena bagian yang dibicarakan premis tidak tentu mencakup kelompok yang dimaksud.",
      E: "Tidak ada kesimpulan pasti yang dapat ditarik karena premis kedua hanya berlaku untuk sebagian kelompok kedua, dan tidak diketahui apakah bagian itu mencakup kelompok pertama."
    },
    image: null,
    boss: 1
  },
  {
    id: 473,
    code: "B1-09",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Sebuah restoran mencatat bahwa dari 200 pelanggan yang memesan menu baru, 160 orang kembali lagi dalam sebulan. Pemilik restoran menyimpulkan bahwa menu baru pasti membuat semua pelanggan kembali lagi. Kelemahan utama kesimpulan ini adalah…",
    options: [
      "Jumlah pelanggan yang dicatat terlalu sedikit untuk menarik kesimpulan apa pun",
      "Menu baru itu harganya terlalu mahal",
      "Sampel hanya mencakup pelanggan yang memesan menu baru, bukan seluruh pelanggan restoran",
      "Pencatatan hanya dilakukan selama satu bulan",
      "Tidak ada pelanggan yang mengeluh tentang menu baru"
    ],
    k: "C",
    expOpts: {
      A: "Kesimpulan “Jumlah pelanggan yang dicatat terlalu sedikit untuk menarik kesimpulan apa pun” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Sampel hanya mencakup pelanggan yang memesan menu baru, bukan seluruh pelanggan restoran”.",
      B: "Kesimpulan “Menu baru itu harganya terlalu mahal” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Sampel hanya mencakup pelanggan yang memesan menu baru, bukan seluruh pelanggan restoran”.",
      C: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      D: "Kata “hanya” pada opsi “Pencatatan hanya dilakukan selama satu bulan” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Sampel hanya mencakup pelanggan yang memesan menu baru, bukan seluruh pelanggan restoran”.",
      E: "Kesimpulan “Tidak ada pelanggan yang mengeluh tentang menu baru” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Sampel hanya mencakup pelanggan yang memesan menu baru, bukan seluruh pelanggan restoran”."
    },
    image: null,
    boss: 1
  },
  {
    id: 474,
    code: "B1-10",
    cat: "Verbal",
    type: "Analitis",
    q: "Lima kota — A, B, C, D, dan E — dihubungkan oleh jalan satu arah sebagai berikut: A → B, A → C, B → C, B → D, C → D, C → E, D → E. Berapa rute berbeda dari kota A ke kota E yang melewati kota C?",
    options: [
      "2 rute",
      "4 rute",
      "5 rute",
      "3 rute",
      "6 rute"
    ],
    k: "B",
    expOpts: {
      A: "Hasil yang benar adalah 4; 2 lebih kecil 2 dari hasil yang benar.",
      B: "Dihitung dari data pada soal, jawaban yang benar adalah 4.",
      C: "Hasil yang benar adalah 4; 5 lebih besar 1 dari hasil yang benar.",
      D: "Hasil yang benar adalah 4; 3 lebih kecil 1 dari hasil yang benar.",
      E: "Hasil yang benar adalah 4; 6 lebih besar 2 dari hasil yang benar."
    },
    image: null,
    boss: 1
  },
  {
    id: 475,
    code: "B1-22",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Diketahui x = 47 dan y = 53. P = x² + y²; Q = 2xy − 36. Hubungan P dan Q adalah…",
    options: [
      "P < Q",
      "P = Q",
      "P > Q",
      "P = 2Q",
      "Tidak dapat ditentukan"
    ],
    k: "C",
    expOpts: {
      A: "Bandingan “P < Q” keliru: dari perhitungan, hubungan yang benar adalah “P > Q”, bukan “P < Q”.",
      B: "Bandingan “P = Q” keliru: dari perhitungan, hubungan yang benar adalah “P > Q”, bukan “P = Q”.",
      C: "Dibandingkan satu per satu, P > Q adalah jawaban yang benar untuk soal ini.",
      D: "Bandingan “P = 2Q” keliru: dari perhitungan, hubungan yang benar adalah “P > Q”, bukan “P = 2Q”.",
      E: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “P > Q”."
    },
    image: null,
    boss: 1
  },
  {
    id: 476,
    code: "B2-03",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Silogisme Hipotetis",
    q: "Jika nilai IPK Sinta di atas 3,50, ia mendapat beasiswa prestasi. Jika ia mendapat beasiswa prestasi, ia dibebaskan dari biaya SPP semester ini. Semester ini nilai IPK Sinta 3,80. Kesimpulan yang paling tepat adalah…",
    options: [
      "Sinta tidak dibebaskan dari biaya SPP",
      "Sinta tidak mendapat beasiswa prestasi",
      "Tidak dapat disimpulkan",
      "Sinta dibebaskan dari biaya SPP semester ini",
      "Nilai IPK Sinta di bawah 3,50"
    ],
    k: "D",
    expOpts: {
      A: "Opsi “Sinta tidak dibebaskan dari biaya SPP” tidak mengikuti premis: premis tidak menyatakan sinta tidak dibebaskan dari biaya SPP; kesimpulan yang mengikuti premis adalah “Sinta dibebaskan dari biaya SPP semester ini”.",
      B: "Opsi “Sinta tidak mendapat beasiswa prestasi” tidak mengikuti premis: premis tidak menyatakan sinta tidak mendapat beasiswa prestasi; kesimpulan yang mengikuti premis adalah “Sinta dibebaskan dari biaya SPP semester ini”.",
      C: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Sinta dibebaskan dari biaya SPP semester ini\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      D: "Dua premis \"jika-maka\" dapat dirangkai menjadi satu hubungan sebab-akibat dari awal sampai akhir (silogisme hipotetis).",
      E: "Premis tidak memberi informasi tentang \"bawah\"; kesimpulan yang pasti dari premis adalah \"Sinta dibebaskan dari biaya SPP semester ini\"."
    },
    image: null,
    boss: 2
  },
  {
    id: 477,
    code: "B2-04",
    cat: "Verbal",
    type: "Silogisme: Tidak ada + Semua",
    q: "Premis 1: Tidak ada anggota koperasi yang menunggak iuran. Premis 2: Semua pengurus koperasi adalah anggota koperasi. Premis 3: Semua bendahara adalah pengurus koperasi. Kesimpulan yang paling tepat adalah…",
    options: [
      "Tidak ada bendahara yang menunggak iuran",
      "Sebagian bendahara menunggak iuran",
      "Semua pengurus koperasi menunggak iuran",
      "Tidak dapat disimpulkan",
      "Semua anggota koperasi adalah pengurus koperasi"
    ],
    k: "A",
    expOpts: {
      A: "Premis \"tidak ada\" berlaku untuk seluruh anggota kelompok itu, sehingga kesimpulan peniadaan ini mengikuti premis secara langsung.",
      B: "Opsi “Sebagian bendahara menunggak iuran” tidak mengikuti premis: premis tidak menyatakan bendahara menunggak iuran; kesimpulan yang mengikuti premis adalah “Tidak ada bendahara yang menunggak iuran”.",
      C: "Opsi “Semua pengurus koperasi menunggak iuran” tidak mengikuti premis: premis tidak menyatakan pengurus koperasi menunggak iuran; kesimpulan yang mengikuti premis adalah “Tidak ada bendahara yang menunggak iuran”.",
      D: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Tidak ada bendahara yang menunggak iuran\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      E: "Opsi ini membalik premis: premis menyatakan semua pengurus koperasi adalah anggota koperasi, bukan sebaliknya."
    },
    image: null,
    boss: 2
  },
  {
    id: 478,
    code: "B2-09",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Jumlah pengunjung sebuah perpustakaan tercatat sebagai berikut: Senin 80 orang, Selasa 95 orang, Rabu 110 orang, Kamis 125 orang — naik 15 orang setiap hari. Pustakawan memperkirakan jumlah pengunjung hari Jumat dan Sabtu dengan pola yang sama. Pernyataan yang paling tepat tentang perkiraan itu adalah…",
    options: [
      "Jumlah pengunjung hari Sabtu pasti 155 orang",
      "Kenaikan itu membuktikan bahwa hari dalam seminggu menyebabkan pengunjung bertambah",
      "Perkiraan untuk hari Jumat lebih dapat diandalkan daripada perkiraan untuk hari Sabtu karena lebih dekat dengan data yang diamati",
      "Perpustakaan itu pasti tutup pada hari Minggu",
      "Kenaikan 15 orang per hari berlaku untuk semua perpustakaan"
    ],
    k: "C",
    expOpts: {
      A: "Kata “pasti” pada opsi “Jumlah pengunjung hari Sabtu pasti 155 orang” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Perkiraan untuk hari Jumat lebih dapat diandalkan daripada perkiraan untuk hari Sabtu karena lebih dekat dengan data yang diamati”.",
      B: "Opsi ini hanya mengulang sebagian fakta atau membahas hal di luar pola umum yang ditunjukkan seluruh fakta pada soal, bukan generalisasi yang tepat.",
      C: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Perkiraan untuk hari Jumat lebih dapat diandalkan daripada perkiraan untuk hari Sabtu karena lebih dekat dengan data yang diamati\" — adalah kesimpulan yang paling mungkin benar.",
      D: "Kata “pasti” pada opsi “Perpustakaan itu pasti tutup pada hari Minggu” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Perkiraan untuk hari Jumat lebih dapat diandalkan daripada perkiraan untuk hari Sabtu karena lebih dekat dengan data yang diamati”.",
      E: "Kata “semua” pada opsi “Kenaikan 15 orang per hari berlaku untuk semua perpustakaan” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Perkiraan untuk hari Jumat lebih dapat diandalkan daripada perkiraan untuk hari Sabtu karena lebih dekat dengan data yang diamati”."
    },
    image: null,
    boss: 2
  },
  {
    id: 479,
    code: "B2-10",
    cat: "Verbal",
    type: "Analitis",
    q: "Delapan anak — A, B, C, D, E, F, G, dan H — duduk melingkar menghadap ke tengah. Diketahui: (1) A duduk berhadapan dengan E. (2) B duduk tepat di samping A. (3) F duduk berhadapan dengan B. (4) C duduk di antara B dan D. (5) G duduk berhadapan dengan C. (6) H duduk di antara G dan A. Siapa yang duduk berhadapan dengan D?",
    options: [
      "F",
      "G",
      "B",
      "H",
      "Tidak dapat ditentukan"
    ],
    k: "D",
    expOpts: {
      A: "\"F\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah H.",
      B: "\"G\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah H.",
      C: "\"B\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah H.",
      D: "Berdasarkan syarat-syarat pada soal, H adalah jawaban yang memenuhi seluruh ketentuan.",
      E: "\"Tidak dapat ditentukan\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah H."
    },
    image: null,
    boss: 2
  },
  {
    id: 480,
    code: "B2-22",
    cat: "Numerik",
    type: "Berhitung (selisih kuadrat, pecahan istimewa, persen/diskon)",
    q: "Sebuah televisi seharga Rp4.800.000 dijual dengan diskon 20%, lalu mendapat diskon tambahan 25% dari harga setelah diskon pertama, kemudian diskon lagi 10% dari harga setelah diskon kedua. Harga akhir televisi adalah…",
    options: [
      "Rp2.592.000",
      "Rp2.160.000",
      "Rp2.880.000",
      "Rp2.400.000",
      "Rp3.456.000"
    ],
    k: "A",
    expOpts: {
      A: "Diskon dihitung bertahap, bukan dijumlah sekaligus: Rp4.800.000: diskon 20% → Rp3.840.000, diskon 25% → Rp2.880.000, diskon 10% → Rp2.592.000.",
      B: "Hasil yang benar adalah 2592000; 2160000 lebih kecil 432000 dari hasil yang benar.",
      C: "Hasil yang benar adalah 2592000; 2880000 lebih besar 288000 dari hasil yang benar.",
      D: "Hasil yang benar adalah 2592000; 2400000 lebih kecil 192000 dari hasil yang benar.",
      E: "Hasil yang benar adalah 2592000; 3456000 lebih besar 864000 dari hasil yang benar."
    },
    image: null,
    boss: 2
  },
  {
    id: 481,
    code: "B3-03",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Silogisme Hipotetis",
    q: "Jika karyawan lulus pelatihan dasar, ia boleh mengikuti pelatihan lanjutan. Jika ia mengikuti pelatihan lanjutan, ia mendapat sertifikat keahlian. Jika ia mendapat sertifikat keahlian, ia dipromosikan. Tahun ini Budi tidak dipromosikan. Kesimpulan yang paling tepat adalah…",
    options: [
      "Budi tidak lulus pelatihan dasar",
      "Budi mendapat sertifikat keahlian",
      "Budi mengikuti pelatihan lanjutan",
      "Budi dipromosikan",
      "Tidak dapat disimpulkan"
    ],
    k: "A",
    expOpts: {
      A: "Dua premis \"jika-maka\" dapat dirangkai menjadi satu hubungan sebab-akibat dari awal sampai akhir (silogisme hipotetis).",
      B: "Opsi “Budi mendapat sertifikat keahlian” tidak mengikuti premis: premis tidak menyatakan budi mendapat sertifikat keahlian; kesimpulan yang mengikuti premis adalah “Budi tidak lulus pelatihan dasar”.",
      C: "Opsi “Budi mengikuti pelatihan lanjutan” tidak mengikuti premis: premis tidak menyatakan budi mengikuti pelatihan lanjutan; kesimpulan yang mengikuti premis adalah “Budi tidak lulus pelatihan dasar”.",
      D: "Opsi “Budi dipromosikan” bertentangan dengan premis: premis menyatakan “Tahun ini Budi tidak dipromosikan”; kesimpulan yang mengikuti premis adalah “Budi tidak lulus pelatihan dasar”.",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Budi tidak lulus pelatihan dasar\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: 3
  },
  {
    id: 482,
    code: "B3-04",
    cat: "Verbal",
    type: "Silogisme: Disjungtif / Atau",
    q: "Setiap siswa yang lulus harus memilih salah satu: beasiswa, magang, atau kerja. Tahun ini program magang ditutup sehingga tidak ada siswa yang memilih magang. Budi lulus tahun ini dan ia tidak memilih beasiswa. Pilihan Budi adalah…",
    options: [
      "Beasiswa",
      "Magang",
      "Kerja",
      "Tidak dapat ditentukan",
      "Beasiswa atau magang"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “Beasiswa” tidak mengikuti premis: premis tidak menyatakan beasiswa; kesimpulan yang mengikuti premis adalah “Kerja”.",
      B: "Opsi “Magang” tidak mengikuti premis: premis tidak menyatakan magang; kesimpulan yang mengikuti premis adalah “Kerja”.",
      C: "Premis memberi dua kemungkinan (\"atau\") dan salah satunya dinyatakan tidak terjadi, sehingga kemungkinan yang satunya lagi yang pasti terjadi.",
      D: "Premis tidak memberi informasi tentang \"ditentukan\"; kesimpulan yang pasti dari premis adalah \"Kerja\".",
      E: "Opsi “Beasiswa atau magang” tidak mengikuti premis: premis tidak menyatakan beasiswa atau magang; kesimpulan yang mengikuti premis adalah “Kerja”."
    },
    image: null,
    boss: 3
  },
  {
    id: 483,
    code: "B3-09",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Di 20 sekolah yang disurvei, sekolah yang perpustakaannya buka lebih lama cenderung memiliki nilai ujian lebih tinggi. Seorang pengamat menyimpulkan bahwa membuka perpustakaan lebih lama menyebabkan nilai ujian naik. Kelemahan utama kesimpulan ini adalah…",
    options: [
      "Data itu membuktikan perpustakaan yang buka lebih lama menyebabkan nilai naik",
      "Data hanya menunjukkan hubungan antara keduanya; bisa ada faktor lain, misalnya dana sekolah, yang memengaruhi keduanya",
      "Semua sekolah harus membuka perpustakaan selama 24 jam",
      "Nilai ujian sama sekali tidak berhubungan dengan perpustakaan",
      "Perpustakaan tidak berpengaruh apa pun terhadap nilai ujian"
    ],
    k: "B",
    expOpts: {
      A: "Kesimpulan “Data itu membuktikan perpustakaan yang buka lebih lama menyebabkan nilai naik” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Data hanya menunjukkan hubungan antara keduanya; bisa ada faktor lain, misalnya dana sekolah, yang memengaruhi keduanya”.",
      B: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      C: "Terlalu mutlak: data pada soal hanya berasal dari beberapa contoh, sehingga tidak membuktikan kepastian untuk semua kasus seperti yang dinyatakan opsi ini.",
      D: "Kesimpulan “Nilai ujian sama sekali tidak berhubungan dengan perpustakaan” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Data hanya menunjukkan hubungan antara keduanya; bisa ada faktor lain, misalnya dana sekolah, yang memengaruhi keduanya”.",
      E: "Kesimpulan “Perpustakaan tidak berpengaruh apa pun terhadap nilai ujian” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Data hanya menunjukkan hubungan antara keduanya; bisa ada faktor lain, misalnya dana sekolah, yang memengaruhi keduanya”."
    },
    image: null,
    boss: 3
  },
  {
    id: 484,
    code: "B3-10",
    cat: "Verbal",
    type: "Analitis",
    q: "Rudi ingin membeli satu dari lima laptop berikut. Syaratnya: (1) RAM 16 GB; (2) SSD 512 GB; (3) berat ringan; (4) jika layarnya 15,6 inci, harganya harus di bawah Rp12.000.000. Spesifikasinya: Laptop P: RAM 16 GB, SSD 512 GB, layar 15,6 inci, ringan, Rp13.000.000. Laptop Q: RAM 16 GB, SSD 256 GB, layar 14 inci, ringan, Rp9.000.000. Laptop R: RAM 8 GB, SSD 512 GB, layar 14 inci, ringan, Rp8.000.000. Laptop S: RAM 16 GB, SSD 512 GB, layar 15,6 inci, berat, Rp11.000.000. Laptop T: RAM 16 GB, SSD 512 GB, layar 14 inci, ringan, Rp10.000.000. Laptop mana yang memenuhi semua syarat Rudi?",
    options: [
      "Laptop P",
      "Laptop Q",
      "Laptop R",
      "Laptop S",
      "Laptop T"
    ],
    k: "E",
    expOpts: {
      A: "\"Laptop P\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Laptop T.",
      B: "\"Laptop Q\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Laptop T.",
      C: "\"Laptop R\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Laptop T.",
      D: "\"Laptop S\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Laptop T.",
      E: "Berdasarkan syarat-syarat pada soal, Laptop T adalah jawaban yang memenuhi seluruh ketentuan."
    },
    image: null,
    boss: 3
  },
  {
    id: 485,
    code: "B3-23",
    cat: "Numerik",
    type: "Soal cerita (kecepatan/jarak, tabungan, perbandingan senilai/berbalik nilai, umur)",
    q: "Dari 120 karyawan sebuah perusahaan, 70 orang mengikuti pelatihan A, 60 orang mengikuti pelatihan B, dan 50 orang mengikuti pelatihan C. Sebanyak 30 orang mengikuti pelatihan A dan B, 25 orang mengikuti pelatihan A dan C, 20 orang mengikuti pelatihan B dan C, dan 10 orang mengikuti ketiga pelatihan itu. Berapa karyawan yang tidak mengikuti pelatihan apa pun?",
    options: [
      "5 orang",
      "10 orang",
      "15 orang",
      "0 orang",
      "20 orang"
    ],
    k: "A",
    expOpts: {
      A: "Yang mengikuti setidaknya satu pelatihan = 70 + 60 + 50 − (30 + 25 + 20) + 10 = 115; yang tidak mengikuti apa pun = 120 − 115 = 5 orang.",
      B: "Hasil yang benar adalah 5; 10 lebih besar 5 dari hasil yang benar.",
      C: "Hasil yang benar adalah 5; 15 lebih besar 10 dari hasil yang benar.",
      D: "Hasil yang benar adalah 5; 0 lebih kecil 5 dari hasil yang benar.",
      E: "Hasil yang benar adalah 5; 20 lebih besar 15 dari hasil yang benar."
    },
    image: null,
    boss: 3
  },
  {
    id: 486,
    code: "B4-03",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Silogisme Hipotetis",
    q: "Jika mesin dirawat secara berkala, mesin jarang rusak. Jika mesin jarang rusak, biaya perawatan menjadi rendah. Bulan ini mesin di pabrik itu sering rusak. Kesimpulan yang paling tepat adalah…",
    options: [
      "Mesin dirawat secara berkala",
      "Biaya perawatan bulan ini rendah",
      "Mesin jarang rusak bulan ini",
      "Tidak dapat disimpulkan",
      "Mesin tidak dirawat secara berkala"
    ],
    k: "E",
    expOpts: {
      A: "Opsi “Mesin dirawat secara berkala” bertentangan dengan modus tollens: “Mesin dirawat secara berkala” hanya syarat dalam premis (“Jika …, maka …”), sedangkan fakta pada soal menunjukkan akibatnya tidak terjadi — jadi syaratnya justru tidak terpenuhi; yang mengikuti premis adalah “Mesin tidak dirawat secara berkala”.",
      B: "Opsi “Biaya perawatan bulan ini rendah” tidak mengikuti premis: premis tidak menyatakan biaya perawatan bulan ini rendah; kesimpulan yang mengikuti premis adalah “Mesin tidak dirawat secara berkala”.",
      C: "Opsi “Mesin jarang rusak bulan ini” tidak mengikuti premis: premis tidak menyatakan mesin jarang rusak bulan ini; kesimpulan yang mengikuti premis adalah “Mesin tidak dirawat secara berkala”.",
      D: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Mesin tidak dirawat secara berkala\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      E: "Dua premis \"jika-maka\" dapat dirangkai menjadi satu hubungan sebab-akibat dari awal sampai akhir (silogisme hipotetis)."
    },
    image: null,
    boss: 4
  },
  {
    id: 487,
    code: "B4-04",
    cat: "Verbal",
    type: "Silogisme: Sebagian + Semua",
    q: "Premis 1: Sebagian karyawan divisi Pemasaran mendapat bonus akhir tahun. Premis 2: Semua penerima bonus diundang ke jamuan penghargaan. Premis 3: Semua undangan jamuan penghargaan menerima plakat. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua karyawan divisi Pemasaran menerima plakat",
      "Semua penerima plakat adalah karyawan divisi Pemasaran",
      "Tidak ada karyawan divisi Pemasaran yang menerima plakat",
      "Sebagian karyawan divisi Pemasaran menerima plakat",
      "Tidak dapat disimpulkan"
    ],
    k: "D",
    expOpts: {
      A: "Opsi “Semua karyawan divisi Pemasaran menerima plakat” terlalu mutlak: premis hanya menjamin sebagian, bukan semua — kesimpulan “semua” itu tidak dapat dipastikan, sedangkan yang mengikuti premis adalah “Sebagian karyawan divisi Pemasaran menerima plakat”.",
      B: "Opsi “Semua penerima plakat adalah karyawan divisi Pemasaran” terlalu mutlak: premis hanya menjamin sebagian, bukan semua — kesimpulan “semua” itu tidak dapat dipastikan, sedangkan yang mengikuti premis adalah “Sebagian karyawan divisi Pemasaran menerima plakat”.",
      C: "Premis tidak menyatakan peniadaan seperti ini; justru premis mendukung kesimpulan yang berlawanan arah dengannya.",
      D: "Sebagian kelompok pertama termasuk kelompok kedua, dan semua anggota kelompok kedua memiliki sifat dalam premis, sehingga sebagian kelompok pertama itu pasti memiliki sifat tersebut.",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Sebagian karyawan divisi Pemasaran menerima plakat\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: 4
  },
  {
    id: 488,
    code: "B4-09",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Selama 10 tahun terakhir, setiap kali tim A bermain di kandang, tim A selalu menang — total 48 pertandingan kandang tanpa satu kekalahan pun. Seorang komentator berkata bahwa tim A tidak akan pernah kalah di kandang. Pernyataan yang paling tepat tentang klaim komentator itu adalah…",
    options: [
      "Tim A pasti menang di semua laga kandang berikutnya",
      "Rekor 48 kemenangan membuktikan tim A tidak mungkin kalah di kandang",
      "Tim A pasti kalah pada laga kandang berikutnya",
      "Data masa lalu mendukung harapan tim A menang, tetapi tidak menjamin kemenangan berikutnya",
      "Hasil 48 laga kandang itu tidak ada artinya sama sekali"
    ],
    k: "D",
    expOpts: {
      A: "Kata “pasti” pada opsi “Tim A pasti menang di semua laga kandang berikutnya” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Data masa lalu mendukung harapan tim A menang, tetapi tidak menjamin kemenangan berikutnya”.",
      B: "Kesimpulan “Rekor 48 kemenangan membuktikan tim A tidak mungkin kalah di kandang” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Data masa lalu mendukung harapan tim A menang, tetapi tidak menjamin kemenangan berikutnya”.",
      C: "Kata “pasti” pada opsi “Tim A pasti kalah pada laga kandang berikutnya” terlalu mutlak: data pada soal hanya berasal dari beberapa contoh dan tidak membuktikan kepastian itu untuk semua kasus; yang paling mungkin benar adalah “Data masa lalu mendukung harapan tim A menang, tetapi tidak menjamin kemenangan berikutnya”.",
      D: "Kesimpulan ini merangkum pola umum dari seluruh fakta yang diberikan pada soal, tanpa melebih-lebihkan apa yang ditunjukkan data.",
      E: "Kesimpulan “Hasil 48 laga kandang itu tidak ada artinya sama sekali” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Data masa lalu mendukung harapan tim A menang, tetapi tidak menjamin kemenangan berikutnya”."
    },
    image: null,
    boss: 4
  },
  {
    id: 489,
    code: "B4-10",
    cat: "Verbal",
    type: "Analitis",
    q: "Delapan orang duduk mengelilingi meja persegi panjang: empat orang di sisi utara (dari barat ke timur) dan empat orang di sisi selatan (dari barat ke timur), sehingga setiap orang berhadapan dengan satu orang di sisi seberang. Diketahui: (1) Rina duduk di ujung barat sisi utara. (2) Budi duduk di sisi utara, di antara Rina dan Sinta. (3) Eka berhadapan dengan Budi. (4) Dedi duduk di ujung barat sisi selatan. (5) Fajar duduk tepat di samping Eka. (6) Agus duduk di ujung timur sisi utara. (7) Hana berhadapan dengan Agus. Siapa yang duduk berhadapan dengan Sinta?",
    options: [
      "Dedi",
      "Eka",
      "Fajar",
      "Hana",
      "Tidak dapat ditentukan"
    ],
    k: "C",
    expOpts: {
      A: "\"Dedi\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar.",
      B: "\"Eka\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar.",
      C: "Berdasarkan syarat-syarat pada soal, Fajar adalah jawaban yang memenuhi seluruh ketentuan.",
      D: "\"Hana\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar.",
      E: "\"Tidak dapat ditentukan\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah Fajar."
    },
    image: null,
    boss: 4
  },
  {
    id: 490,
    code: "B4-16",
    cat: "Numerik",
    type: "Deret angka selang-seling/lompat pola",
    q: "Perhatikan deret: 3, 5, 9, 11, 27, 23, 81, 47, … Angka berikutnya adalah…",
    options: [
      "95",
      "243",
      "191",
      "162",
      "486"
    ],
    k: "B",
    expOpts: {
      A: "Pola dua larik selang-seling: suku ganjil dikali 3 lalu ditambah 0, suku genap dikali 2 lalu ditambah 1 memberi 243, bukan 95 — nilai 95 pada posisi ke-1 tidak mengikuti pola.",
      B: "Polanya dua larik selang-seling: suku ganjil dikali 3 lalu ditambah 0, suku genap dikali 2 lalu ditambah 1, sehingga lanjutan deretnya adalah 243.",
      C: "Pola dua larik selang-seling: suku ganjil dikali 3 lalu ditambah 0, suku genap dikali 2 lalu ditambah 1 memberi 243, bukan 191 — nilai 191 pada posisi ke-1 tidak mengikuti pola.",
      D: "Pola dua larik selang-seling: suku ganjil dikali 3 lalu ditambah 0, suku genap dikali 2 lalu ditambah 1 memberi 243, bukan 162 — nilai 162 pada posisi ke-1 tidak mengikuti pola.",
      E: "Pola dua larik selang-seling: suku ganjil dikali 3 lalu ditambah 0, suku genap dikali 2 lalu ditambah 1 memberi 243, bukan 486 — nilai 486 pada posisi ke-1 tidak mengikuti pola."
    },
    image: null,
    boss: 4
  },
  {
    id: 491,
    code: "B4-23",
    cat: "Numerik",
    type: "Perbandingan kuantitatif",
    q: "Perhatikan tabel kinerja enam karyawan berikut. Andi: nilai 85, masa kerja 6 tahun, gaji Rp7.500.000. Budi: nilai 78, masa kerja 8 tahun, gaji Rp8.000.000. Citra: nilai 92, masa kerja 4 tahun, gaji Rp6.500.000. Dedi: nilai 88, masa kerja 7 tahun, gaji Rp9.000.000. Eka: nilai 81, masa kerja 5 tahun, gaji Rp7.000.000. Fajar: nilai 75, masa kerja 9 tahun, gaji Rp8.500.000. P adalah banyak karyawan dengan nilai minimal 80 dan masa kerja minimal 5 tahun. Q adalah banyak karyawan dengan gaji minimal Rp8.000.000. Hubungan P dan Q adalah…",
    options: [
      "P > Q",
      "P < Q",
      "P = Q",
      "P = 2Q",
      "Tidak dapat ditentukan"
    ],
    k: "C",
    expOpts: {
      A: "Bandingan “P > Q” keliru: dari perhitungan, hubungan yang benar adalah “P = Q”, bukan “P > Q”.",
      B: "Bandingan “P < Q” keliru: dari perhitungan, hubungan yang benar adalah “P = Q”, bukan “P < Q”.",
      C: "Dihitung dari soal, hasil yang benar adalah P = Q.",
      D: "Bandingan “P = 2Q” keliru: dari perhitungan, hubungan yang benar adalah “P = Q”, bukan “P = 2Q”.",
      E: "Opsi “Tidak dapat ditentukan” tidak sama dengan hasil hitung yang benar, yaitu “P = Q”."
    },
    image: null,
    boss: 4
  },
  {
    id: 492,
    code: "B5-03",
    cat: "Verbal",
    type: "Silogisme: Jika–Maka — Silogisme Hipotetis",
    q: "Jika warga membayar pajak tepat waktu, kas desa bertambah. Jika kas desa bertambah, jalan desa diperbaiki. Jika jalan desa diperbaiki, akses ke pasar menjadi lancar. Tahun ini jalan desa tidak diperbaiki. Kesimpulan yang paling tepat adalah…",
    options: [
      "Kas desa bertambah tahun ini",
      "Akses ke pasar menjadi lancar",
      "Warga tidak membayar pajak tepat waktu",
      "Jalan desa diperbaiki tahun ini",
      "Tidak dapat disimpulkan"
    ],
    k: "C",
    expOpts: {
      A: "Opsi “Kas desa bertambah tahun ini” tidak mengikuti premis: premis tidak menyatakan kas desa bertambah tahun ini; kesimpulan yang mengikuti premis adalah “Warga tidak membayar pajak tepat waktu”.",
      B: "Opsi “Akses ke pasar menjadi lancar” tidak mengikuti premis: premis tidak menetapkan akses ke pasar menjadi lancar; kesimpulan yang mengikuti premis adalah “Warga tidak membayar pajak tepat waktu”.",
      C: "Dua premis \"jika-maka\" dapat dirangkai menjadi satu hubungan sebab-akibat dari awal sampai akhir (silogisme hipotetis).",
      D: "Opsi “Jalan desa diperbaiki tahun ini” tidak mengikuti premis: premis tidak menyatakan jalan desa diperbaiki tahun ini; kesimpulan yang mengikuti premis adalah “Warga tidak membayar pajak tepat waktu”.",
      E: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Warga tidak membayar pajak tepat waktu\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah."
    },
    image: null,
    boss: 5
  },
  {
    id: 493,
    code: "B5-04",
    cat: "Verbal",
    type: "Silogisme: Semua + Sebagian",
    q: "Premis 1: Semua mahasiswa kedokteran adalah mahasiswa. Premis 2: Sebagian mahasiswa kedokteran mengikuti program pertukaran pelajar. Kesimpulan yang paling tepat adalah…",
    options: [
      "Semua mahasiswa mengikuti program pertukaran pelajar",
      "Sebagian mahasiswa mengikuti program pertukaran pelajar",
      "Sebagian mahasiswa kedokteran bukan mahasiswa",
      "Tidak dapat disimpulkan",
      "Semua mahasiswa kedokteran mengikuti program pertukaran pelajar"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “Semua mahasiswa mengikuti program pertukaran pelajar” terlalu mutlak: premis hanya menjamin sebagian, bukan semua — kesimpulan “semua” itu tidak dapat dipastikan, sedangkan yang mengikuti premis adalah “Sebagian mahasiswa mengikuti program pertukaran pelajar”.",
      B: "Kesimpulan \"sebagian\" ini mengikuti premis karena premis menjamin adanya anggota kelompok pertama yang termasuk dalam kelompok yang dimaksud.",
      C: "Kesimpulan ini tidak mengikuti premis soal; kesimpulan yang mengikuti premis adalah \"Sebagian mahasiswa mengikuti program pertukaran pelajar\".",
      D: "Kesimpulan sebenarnya dapat ditarik dari premis — yaitu \"Sebagian mahasiswa mengikuti program pertukaran pelajar\" — jadi menyatakan \"tidak dapat disimpulkan\" adalah salah.",
      E: "Opsi “Semua mahasiswa kedokteran mengikuti program pertukaran pelajar” terlalu mutlak: premis hanya menjamin sebagian, bukan semua — kesimpulan “semua” itu tidak dapat dipastikan, sedangkan yang mengikuti premis adalah “Sebagian mahasiswa mengikuti program pertukaran pelajar”."
    },
    image: null,
    boss: 5
  },
  {
    id: 494,
    code: "B5-09",
    cat: "Verbal",
    type: "Penalaran induktif",
    q: "Dari 30 toko yang disurvei, 27 toko melaporkan penjualan naik setelah memasang papan nama baru, sedangkan 3 toko justru melaporkan penjualan turun. Pemilik waralaba menyimpulkan bahwa papan nama baru menaikkan penjualan di semua toko. Pernyataan yang paling tepat tentang kesimpulan itu adalah…",
    options: [
      "Semua toko pasti mengalami kenaikan penjualan",
      "Papan nama baru terbukti tidak berpengaruh terhadap penjualan",
      "Tiga toko yang turun membuktikan papan nama baru merugikan penjualan",
      "Data mendukung bahwa papan nama baru cenderung menaikkan penjualan, tetapi tidak untuk semua toko",
      "Survei terhadap 30 toko terlalu sedikit untuk menarik kesimpulan apa pun"
    ],
    k: "D",
    expOpts: {
      A: "Terlalu mutlak: data pada soal hanya berasal dari beberapa contoh, sehingga tidak membuktikan kepastian untuk semua kasus seperti yang dinyatakan opsi ini.",
      B: "Bertentangan dengan pola pada fakta-fakta di atas, yang justru menunjukkan kecenderungan seperti pada jawaban benar.",
      C: "Kesimpulan “Tiga toko yang turun membuktikan papan nama baru merugikan penjualan” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Data mendukung bahwa papan nama baru cenderung menaikkan penjualan, tetapi tidak untuk semua toko”.",
      D: "Fakta-fakta pada soal menunjukkan pola yang sama pada beberapa contoh, sehingga generalisasi yang hati-hati ini — \"Data mendukung bahwa papan nama baru cenderung menaikkan penjualan, tetapi tidak untuk semua toko\" — adalah kesimpulan yang paling mungkin benar.",
      E: "Kesimpulan “Survei terhadap 30 toko terlalu sedikit untuk menarik kesimpulan apa pun” melampaui data soal: contoh-contoh yang disebutkan tidak membuktikan klaim itu berlaku umum; yang paling mungkin benar adalah “Data mendukung bahwa papan nama baru cenderung menaikkan penjualan, tetapi tidak untuk semua toko”."
    },
    image: null,
    boss: 5
  },
  {
    id: 495,
    code: "B5-10",
    cat: "Verbal",
    type: "Analitis",
    q: "Enam peserta — P, Q, R, S, T, dan U — mengikuti lomba masak dan mendapat peringkat 1 sampai 6 tanpa seri. Diketahui: (1) P berperingkat lebih baik daripada Q. (2) R berperingkat tepat setelah P. (3) S berperingkat di antara Q dan T. (4) U berperingkat terakhir. (5) T berperingkat lebih baik daripada S. (6) R berperingkat lebih baik daripada T. Siapa yang berperingkat ketiga?",
    options: [
      "P",
      "Q",
      "R",
      "S",
      "T"
    ],
    k: "E",
    expOpts: {
      A: "\"P\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah T.",
      B: "\"Q\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah T.",
      C: "\"R\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah T.",
      D: "\"S\" tidak memenuhi syarat-syarat pada soal; jawaban yang memenuhi seluruh ketentuan adalah T.",
      E: "Berdasarkan syarat-syarat pada soal, T adalah jawaban yang memenuhi seluruh ketentuan."
    },
    image: null,
    boss: 5
  },
  {
    id: 496,
    code: "B5-17",
    cat: "Numerik",
    type: "Deret angka bertingkat",
    q: "Perhatikan deret: 1.250, 1.283, 1.352, 1.469, 1.646, … Angka berikutnya adalah…",
    options: [
      "1.895",
      "1.883",
      "1.859",
      "1.823",
      "1.907"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan deret 1250, 1283, 1352, 1469, 1646 yang tepat adalah 1.895, mengikuti pola yang berlaku pada deret tersebut.",
      B: "Nilai 1.883 tidak mengikuti pola deret pada soal; lanjutan yang benar adalah 1.895.",
      C: "Nilai 1.859 tidak mengikuti pola deret pada soal; lanjutan yang benar adalah 1.895.",
      D: "Nilai 1.823 tidak mengikuti pola deret pada soal; lanjutan yang benar adalah 1.895.",
      E: "Nilai 1.907 tidak mengikuti pola deret pada soal; lanjutan yang benar adalah 1.895."
    },
    image: null,
    boss: 5
  },
  {
    id: 497,
    code: "B1-28",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan pola pada gambar. Gambar manakah yang tepat sebagai lanjutan?",
    options: [
      "Segi enam dengan 5 titik di dalamnya",
      "Segi tujuh dengan 7 titik di dalamnya",
      "Segi enam dengan 7 titik di dalamnya",
      "Segi enam dengan 9 titik di dalamnya",
      "Segi lima dengan 7 titik di dalamnya"
    ],
    k: "C",
    expOpts: {
      A: "Salah pada jumlah titiknya: pola gambar memberi 7, bukan 5.",
      B: "Opsi “Segi tujuh dengan 7 titik di dalamnya” tidak mengikuti pola pada gambar; yang benar adalah “Segi enam dengan 7 titik di dalamnya”.",
      C: "Lanjutan yang tepat mengikuti pola pada gambar: Segi enam dengan 7 titik di dalamnya.",
      D: "Salah pada jumlah titiknya: pola gambar memberi 7, bukan 9.",
      E: "Opsi “Segi lima dengan 7 titik di dalamnya” tidak mengikuti pola pada gambar; yang benar adalah “Segi enam dengan 7 titik di dalamnya”."
    },
    image: "figural-images/B1-28.svg",
    boss: 1
  },
  {
    id: 498,
    code: "B2-28",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan analogi gambar berikut. Gambar manakah yang melengkapi analogi ini?",
    options: [
      "Segi enam putih dengan lingkaran kecil di dalamnya",
      "Segi enam hitam dengan lingkaran kecil di dalamnya",
      "Segi lima hitam dengan lingkaran kecil di dalamnya",
      "Segi enam hitam dengan segitiga kecil di dalamnya",
      "Segi tujuh hitam dengan lingkaran kecil di dalamnya"
    ],
    k: "B",
    expOpts: {
      A: "Salah pada warnanya: pola gambar memberi hitam, bukan putih.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: Segi enam hitam dengan lingkaran kecil di dalamnya.",
      C: "Opsi “Segi lima hitam dengan lingkaran kecil di dalamnya” tidak mengikuti pola pada gambar; yang benar adalah “Segi enam hitam dengan lingkaran kecil di dalamnya”.",
      D: "Salah pada bentuknya: pola gambar memberi lingkaran, bukan segitiga.",
      E: "Opsi “Segi tujuh hitam dengan lingkaran kecil di dalamnya” tidak mengikuti pola pada gambar; yang benar adalah “Segi enam hitam dengan lingkaran kecil di dalamnya”."
    },
    image: "figural-images/B2-28.svg",
    boss: 2
  },
  {
    id: 499,
    code: "B3-28",
    cat: "Figural",
    type: "Penalaran matriks",
    q: "Perhatikan pola pada matriks 3x3 berikut. Isi apakah yang melengkapi kotak kosong itu?",
    options: [
      "2 bintang di sudut kiri atas dan kanan atas",
      "2 bintang di sudut kiri atas dan kiri bawah",
      "2 bintang di sudut kanan atas dan kanan bawah",
      "2 bintang di sudut kiri bawah dan kanan bawah",
      "2 bintang di sudut kiri atas dan kanan bawah"
    ],
    k: "B",
    expOpts: {
      A: "Opsi “2 bintang di sudut kiri atas dan kanan atas” tidak mengikuti pola pada gambar; menurut pola baris dan kolom matriks, yang benar adalah “2 bintang di sudut kiri atas dan kiri bawah”.",
      B: "Lanjutan yang tepat mengikuti pola pada gambar: 2 bintang di sudut kiri atas dan kiri bawah.",
      C: "Salah pada arahnya: pola baris dan kolom matriks memberi “kiri atas”, bukan “kanan atas” — opsi “2 bintang di sudut kanan atas dan kanan bawah” tidak mengikuti pola; yang benar adalah “2 bintang di sudut kiri atas dan kiri bawah”.",
      D: "Salah pada arahnya: pola gambar memberi atas, bukan bawah.",
      E: "Opsi “2 bintang di sudut kiri atas dan kanan bawah” tidak mengikuti pola pada gambar; menurut pola baris dan kolom matriks, yang benar adalah “2 bintang di sudut kiri atas dan kiri bawah”."
    },
    image: "figural-images/B3-28.svg",
    boss: 3
  },
  {
    id: 500,
    code: "B4-28",
    cat: "Figural",
    type: "Serial",
    q: "Perhatikan pola pada gambar. Gambar manakah yang tepat sebagai lanjutan?",
    options: [
      "Segi enam dengan panah menghadap ke kiri",
      "Segi enam dengan panah menghadap ke kanan atas",
      "Segi lima dengan panah menghadap ke kiri",
      "Segi enam dengan panah menghadap ke bawah",
      "Segi enam dengan panah menghadap ke kanan"
    ],
    k: "A",
    expOpts: {
      A: "Lanjutan yang tepat mengikuti pola pada gambar: Segi enam dengan panah menghadap ke kiri.",
      B: "Salah pada arahnya: pola gambar memberi kiri, bukan atas.",
      C: "Opsi ini tidak mengikuti pola pada gambar; lanjutan yang benar adalah Segi enam dengan panah menghadap ke kiri.",
      D: "Salah pada arahnya: pola gambar memberi kiri, bukan bawah.",
      E: "Salah pada arahnya: pola gambar memberi kiri, bukan kanan."
    },
    image: "figural-images/B4-28.svg",
    boss: 4
  },
  {
    id: 501,
    code: "B5-28",
    cat: "Figural",
    type: "Analogi gambar",
    q: "Perhatikan analogi gambar berikut. Gambar manakah yang melengkapi analogi ini?",
    options: [
      "Segi enam hitam dengan 2 lingkaran kecil di dalamnya",
      "Segi enam putih dengan 3 lingkaran kecil di dalamnya",
      "Segi lima hitam dengan 3 lingkaran kecil di dalamnya",
      "Segi enam hitam dengan 3 lingkaran kecil di dalamnya",
      "Segi tujuh hitam dengan 3 lingkaran kecil di dalamnya"
    ],
    k: "D",
    expOpts: {
      A: "Salah pada jumlah lingkarannya: pola gambar memberi 3, bukan 2.",
      B: "Salah pada warnanya: pola gambar memberi hitam, bukan putih.",
      C: "Opsi “Segi lima hitam dengan 3 lingkaran kecil di dalamnya” tidak mengikuti pola pada gambar; yang benar adalah “Segi enam hitam dengan 3 lingkaran kecil di dalamnya”.",
      D: "Lanjutan yang tepat mengikuti pola pada gambar: Segi enam hitam dengan 3 lingkaran kecil di dalamnya.",
      E: "Opsi “Segi tujuh hitam dengan 3 lingkaran kecil di dalamnya” tidak mengikuti pola pada gambar; yang benar adalah “Segi enam hitam dengan 3 lingkaran kecil di dalamnya”."
    },
    image: "figural-images/B5-28.svg",
    boss: 5
  }
];
});
