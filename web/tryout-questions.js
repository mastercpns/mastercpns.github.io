// Data soal TRY OUT Nasional CPNS 2026 — 110 soal BARU (digabung 2026-11-30 dari
// tryout-nasional/twk-draft.js (30), tiu-draft.js (35), tkp-draft.js (45)).
// Urutan sesuai ujian asli: TWK 30 soal (nomor simulasi 1-30), TIU 35 soal
// (31-65), TKP 45 soal (66-110); waktu 100 menit.
// Penilaian: TWK/TIU benar x 5 (maks 150/175; PG 65/80); TKP jumlah skor
// opsi 1-5 (maks 225; PG 166); total maks 550. Soal figural TIU (10)
// memakai SVG di figural-images/ (TO-F01..TO-F10).
// FIELD id = NOMOR SIMULASI 1..110 (unik di seluruh set — jawaban sesi
// try out dikunci oleh id ini). Nomor asli per cakupan ada di secNo,
// cakupan ada di sec ('TWK'/'TIU'/'TKP').
// TKP memakai field "scores" DICT {"A":n,...} (BUKAN array) — sama seperti
// skd-questions.js; app.js membacanya q.scores[a].
// CATATAN: kunci jawaban ("k") dan skor tersimpan di data ini supaya
// penilaian bisa jalan sepenuhnya offline, tetapi TIDAK PERNAH ditampilkan
// di UI mana pun.
(function (root, factory) {
  var data = factory();
  if (typeof module !== 'undefined' && module.exports) { module.exports = data; }
  else { root.TRYOUT_QUESTIONS = data; }
})(typeof self !== 'undefined' ? self : this, function () {
  return [
  {
    "id": 1,
    "code": "TO-TWK-01",
    "sec": "TWK",
    "secNo": 1,
    "cat": "Nasionalisme",
    "type": "Nasionalisme budaya di era global",
    "q": "Sebuah kesenian tradisional dari sebuah daerah di Indonesia diklaim sebagai warisan budaya oleh negara lain dan dipromosikan secara luas di forum internasional. Pemerintah daerah, seniman, dan pegiat budaya di Indonesia menanggapinya. Langkah yang paling mencerminkan nasionalisme adalah…",
    "options": [
      "Mengklaim balik kesenian tradisional negara itu sebagai milik Indonesia",
      "Mendokumentasikan asal-usul dan bukti sejarah kesenian itu, mendaftarkannya melalui jalur resmi, dan memperjuangkannya lewat diplomasi budaya",
      "Memboikot seluruh produk budaya negara itu tanpa kecuali",
      "Membiarkan klaim itu karena kesenian pada akhirnya milik dunia",
      "Menyerang warganet negara itu dengan ujaran kebencian agar klaim itu dicabut"
    ],
    "k": "B",
    exp: "Nasionalisme diwujudkan dengan cara yang sah dan bermartabat: mendokumentasikan asal-usul dan bukti sejarah kesenian itu, mendaftarkannya lewat jalur resmi, dan memperjuangkannya melalui diplomasi budaya, bukan dengan klaim balasan, boikot, atau ujaran kebencian.",
    "image": null,
    "boss": null
  },
  {
    "id": 2,
    "code": "TO-TWK-02",
    "sec": "TWK",
    "secNo": 2,
    "cat": "Nasionalisme",
    "type": "Sejarah perjuangan bangsa",
    "q": "Dalam sidang BPUPKI, Soepomo mengusulkan dasar negara integralistik yang berakar pada semangat kekeluargaan. Gagasan itu menolak negara yang hanya melindungi kepentingan individu dan negara yang hanya berpihak pada satu golongan atau kelas. Seorang siswa menyimpulkan bahwa gagasan Soepomo berarti negara boleh memaksakan satu paham golongan atas seluruh rakyat. Kesimpulan itu keliru karena…",
    "options": [
      "Soepomo mengusulkan dasar negara yang bersumber dari ajaran agama tertentu",
      "Gagasan integralistik membenarkan negara dikuasai oleh golongan yang paling kuat",
      "Soepomo menolak semangat kekeluargaan sebagai dasar negara",
      "Gagasan integralistik justru menuntut negara menyatu dengan seluruh rakyatnya dan mengutamakan kepentingan bersama, bukan memaksakan paham satu golongan",
      "Soepomo mengusulkan agar negara tidak campur tangan dalam kehidupan rakyat"
    ],
    "k": "D",
    exp: "Gagasan integralistik Soepomo justru menuntut negara menyatu dengan seluruh rakyatnya dan mengutamakan kepentingan bersama berdasarkan semangat kekeluargaan, bukan memaksakan paham satu golongan atas seluruh rakyat.",
    "image": null,
    "boss": null
  },
  {
    "id": 3,
    "code": "TO-TWK-03",
    "sec": "TWK",
    "secNo": 3,
    "cat": "Nasionalisme",
    "type": "Nasionalisme ekonomi digital",
    "q": "Sebuah lokapasar daring asing menguasai sebagian besar penjualan di sebuah kota. Produk usaha mikro dan kecil setempat makin sulit bersaing karena kalah harga dan kalah jangkauan promosi. Pemerintah kota menyiapkan kebijakan untuk melindungi pelaku usaha setempat. Kebijakan yang paling mencerminkan nasionalisme tanpa menutup diri dari perdagangan dunia adalah…",
    "options": [
      "Memberi pelatihan digital dan insentif bagi usaha setempat serta menegakkan aturan persaingan usaha yang adil bagi semua pelaku",
      "Melarang seluruh lokapasar asing beroperasi di kota itu",
      "Membiarkan persaingan berjalan tanpa aturan apa pun",
      "Menaikkan pajak usaha mikro dan kecil setempat agar pendapatan daerah bertambah",
      "Mewajibkan warga hanya membeli produk dalam negeri dengan ancaman denda"
    ],
    "k": "A",
    exp: "Nasionalisme yang terbuka diwujudkan dengan memperkuat UMKM lewat pelatihan digital, insentif, dan penegakan persaingan usaha yang adil, sehingga pelaku usaha setempat mampu bersaing tanpa menutup diri dari perdagangan dunia.",
    "image": null,
    "boss": null
  },
  {
    "id": 4,
    "code": "TO-TWK-04",
    "sec": "TWK",
    "secNo": 4,
    "cat": "Nasionalisme",
    "type": "Nasionalisme di daerah perbatasan",
    "q": "Di sebuah desa perbatasan, warga sehari-hari lebih mudah memperoleh barang dan siaran dari negara tetangga daripada dari wilayah Indonesia sendiri, karena jalan dan jaringan ke kota terdekat di Indonesia masih sangat terbatas. Seorang guru di desa itu ingin menumbuhkan rasa kebangsaan pada murid-muridnya. Langkah yang paling tepat adalah…",
    "options": [
      "Melarang murid menggunakan barang apa pun dari negara tetangga",
      "Menghukum warga yang menonton siaran negara tetangga",
      "Memindahkan seluruh warga desa ke kota terdekat",
      "Membiarkan keadaan itu karena jarak memang tidak dapat diubah",
      "Memperjuangkan perbaikan akses jalan, jaringan, dan layanan dasar ke desa itu sambil menguatkan pendidikan kebangsaan di sekolah"
    ],
    "k": "E",
    exp: "Akar masalah di desa perbatasan adalah keterisolasian, sehingga langkah yang tepat adalah memperjuangkan perbaikan akses jalan, jaringan, dan layanan dasar ke desa itu sambil menguatkan pendidikan kebangsaan di sekolah.",
    "image": null,
    "boss": null
  },
  {
    "id": 5,
    "code": "TO-TWK-05",
    "sec": "TWK",
    "secNo": 5,
    "cat": "Nasionalisme",
    "type": "Sejarah perjuangan bangsa",
    "q": "Seorang siswa menyatakan bahwa Sumpah Pemuda 28 Oktober 1928 hanya berisi ikrar tentang bahasa persatuan, sehingga peringatan Hari Sumpah Pemuda cukup diisi dengan lomba pidato berbahasa Indonesia. Pernyataan itu tidak tepat karena…",
    "options": [
      "Sumpah Pemuda hanya berisi ikrar tentang tanah air dan tidak menyebut bahasa persatuan",
      "Sumpah Pemuda dirumuskan dalam sidang BPUPKI pada tahun 1945",
      "Sumpah Pemuda berisi tiga ikrar yang tidak terpisahkan: satu tanah air, satu bangsa, dan satu bahasa persatuan",
      "Sumpah Pemuda hanya berlaku bagi pemuda di Pulau Jawa",
      "Bahasa persatuan dalam Sumpah Pemuda adalah bahasa daerah masing-masing peserta kongres"
    ],
    "k": "C",
    exp: "Sumpah Pemuda berisi tiga ikrar yang tidak terpisahkan, yaitu satu tanah air, satu bangsa, dan satu bahasa persatuan, sehingga peringatannya tidak cukup hanya berisi lomba pidato berbahasa Indonesia.",
    "image": null,
    "boss": null
  },
  {
    "id": 6,
    "code": "TO-TWK-06",
    "sec": "TWK",
    "secNo": 6,
    "cat": "Nasionalisme",
    "type": "Nasionalisme di era digital",
    "q": "Tim sepak bola Indonesia memenangi pertandingan penting melawan tim negara lain. Sebagian suporter merayakannya dengan mengejek dan merendahkan bangsa lawan di media sosial, bahkan memakai ujaran yang merendahkan suku dan agama. Seorang suporter lain mengingatkan bahwa cara merayakan itu keliru. Sikap suporter yang mengingatkan itu paling mencerminkan…",
    "options": [
      "Cinta tanah air yang disertai sikap menghormati bangsa lain, karena bangga pada bangsa sendiri tidak berarti merendahkan bangsa lain",
      "Sikap yang tidak bangga pada kemenangan tim sendiri",
      "Keinginan membela tim lawan daripada tim sendiri",
      "Ketidakberanian bersaing secara terbuka dengan suporter negara lain",
      "Sikap yang merusak semangat juang para suporter"
    ],
    "k": "A",
    exp: "Sikap itu mencerminkan cinta tanah air yang disertai sikap menghormati bangsa lain, karena bangga pada bangsa sendiri tidak berarti boleh merendahkan bangsa lain.",
    "image": null,
    "boss": null
  },
  {
    "id": 7,
    "code": "TO-TWK-07",
    "sec": "TWK",
    "secNo": 7,
    "cat": "Integritas",
    "type": "Konflik kepentingan",
    "q": "Seorang pejabat menjadi ketua panitia pengadaan barang di instansinya. Salah satu perusahaan yang ikut lelang dimiliki oleh adik kandungnya, dan perusahaan itu memang menawarkan harga yang bersaing. Pejabat itu menyadari posisinya menimbulkan konflik kepentingan. Tindakan yang paling mencerminkan integritas adalah…",
    "options": [
      "Tetap memimpin panitia dan memilih perusahaan adiknya karena harganya bersaing",
      "Tetap memimpin panitia tetapi merahasiakan hubungan keluarga itu dari anggota lain",
      "Mengundurkan diri dari panitia dan melaporkan hubungan keluarga itu kepada atasan agar proses lelang dinilai secara objektif",
      "Meminta adiknya menaikkan harga penawaran agar tidak terlihat menguntungkan keluarga",
      "Menyerahkan keputusan kepada anggota panitia lain tanpa memberi tahu alasan sebenarnya"
    ],
    "k": "C",
    exp: "Integritas menuntut pejabat menghindari konflik kepentingan: ia harus mengundurkan diri dari panitia dan melaporkan hubungan keluarga itu kepada atasan agar proses lelang dinilai secara objektif.",
    "image": null,
    "boss": null
  },
  {
    "id": 8,
    "code": "TO-TWK-08",
    "sec": "TWK",
    "secNo": 8,
    "cat": "Integritas",
    "type": "Integritas dalam penelitian",
    "q": "Seorang peneliti menerima dana dari sebuah perusahaan untuk menguji keamanan produk perusahaan itu. Hasil pengujian menunjukkan adanya risiko pada produk tersebut, tetapi pihak perusahaan memintanya 'merapikan' laporan agar produk tetap dapat dipasarkan. Tindakan peneliti yang paling mencerminkan integritas adalah…",
    "options": [
      "Mengubah laporan sesuai permintaan perusahaan karena perusahaan membiayai penelitian itu",
      "Menyembunyikan hasil pengujian itu dari publik dan dari perusahaan",
      "Menerbitkan hasil yang sudah diubah, tetapi menyelipkan catatan kecil yang sulit ditemukan",
      "Berhenti meneliti tanpa memberi penjelasan apa pun kepada pihak mana pun",
      "Melaporkan hasil pengujian apa adanya, mendokumentasikan tekanan dari perusahaan, dan menyampaikannya melalui jalur resmi"
    ],
    "k": "E",
    exp: "Integritas peneliti adalah melaporkan hasil pengujian apa adanya, mendokumentasikan tekanan dari perusahaan, dan menyampaikannya melalui jalur resmi, bukan merapikan laporan demi kepentingan penyandang dana.",
    "image": null,
    "boss": null
  },
  {
    "id": 9,
    "code": "TO-TWK-09",
    "sec": "TWK",
    "secNo": 9,
    "cat": "Integritas",
    "type": "Konsistensi sikap-ucapan-tindakan",
    "q": "Seorang bendahara organisasi kemahasiswaan mendapati ketua organisasi memakai dana kegiatan untuk keperluan pribadi. Bendahara itu sudah menegur ketua secara pribadi, tetapi ketua tidak berubah dan justru mengancam akan mencopot bendahara dari jabatannya. Langkah bendahara yang paling mencerminkan integritas adalah…",
    "options": [
      "Membiarkan perbuatan itu karena jumlah dana yang dipakai masih kecil",
      "Melaporkan penyalahgunaan dana itu beserta buktinya kepada pembina organisasi melalui jalur resmi, meski ada risiko jabatannya dicopot",
      "Menyebarkan tuduhan itu ke media sosial tanpa bukti agar ketua segera ditekan",
      "Ikut memakai dana kegiatan itu agar tidak merasa dirugikan sendiri",
      "Mengundurkan diri diam-diam tanpa memberi tahu siapa pun tentang temuannya"
    ],
    "k": "B",
    exp: "Bendahara yang berintegritas melaporkan penyalahgunaan dana beserta buktinya kepada pembina organisasi melalui jalur resmi, meski ada risiko jabatannya dicopot, karena teguran pribadi sudah tidak mempan.",
    "image": null,
    "boss": null
  },
  {
    "id": 10,
    "code": "TO-TWK-10",
    "sec": "TWK",
    "secNo": 10,
    "cat": "Integritas",
    "type": "Integritas di era digital",
    "q": "Seorang mahasiswa mengerjakan tugas akhir dengan bantuan kecerdasan buatan: sebagian besar analisis dan penulisannya dihasilkan oleh aplikasi itu, lalu ia menyerahkan tugas tersebut sebagai karyanya sendiri tanpa keterangan apa pun. Dosen pembimbing menanyakan proses pengerjaannya. Sikap mahasiswa yang paling mencerminkan integritas adalah…",
    "options": [
      "Tetap mengaku seluruh tugas itu hasil pemikirannya sendiri",
      "Menghapus riwayat penggunaan aplikasi itu agar tidak terlacak",
      "Menyalahkan aplikasi itu karena memberikan jawaban yang terlalu lengkap",
      "Mengakui secara jujur bagian mana yang dibantu aplikasi, menjelaskan prosesnya, dan bersedia memperbaiki tugas sesuai ketentuan kampus",
      "Meminta teman sekelasnya mengaku bahwa mereka melakukan hal yang sama"
    ],
    "k": "D",
    exp: "Mahasiswa yang berintegritas mengakui secara jujur bagian mana yang dibantu aplikasi, menjelaskan proses pengerjaannya, dan bersedia memperbaiki tugas sesuai ketentuan kampus.",
    "image": null,
    "boss": null
  },
  {
    "id": 11,
    "code": "TO-TWK-11",
    "sec": "TWK",
    "secNo": 11,
    "cat": "Integritas",
    "type": "Kejujuran dalam jabatan",
    "q": "Seorang kepala dinas yang baru dilantik kerap memamerkan kendaraan mewah dan barang bermerek di media sosial. Gaya hidup itu jauh melampaui penghasilannya sebagai pejabat, dan warga mulai mempertanyakan sumber kekayaannya. Sikap kepala dinas yang paling mencerminkan integritas adalah…",
    "options": [
      "Menjalani gaya hidup sederhana sesuai penghasilan, melaporkan harta kekayaannya secara jujur, dan bersedia diaudit",
      "Menghapus seluruh unggahan media sosialnya agar tidak lagi dipersoalkan",
      "Menjelaskan bahwa barang-barang itu hadiah dari rekan bisnis tanpa bukti apa pun",
      "Melarang warga mempertanyakan kehidupan pribadi seorang pejabat",
      "Terus memamerkan gaya hidup itu sebagai bukti keberhasilan kariernya"
    ],
    "k": "A",
    exp: "Integritas pejabat ditunjukkan dengan menjalani gaya hidup sederhana sesuai penghasilan, melaporkan harta kekayaannya secara jujur, dan bersedia diaudit, bukan dengan menghapus unggahan atau mengarang alasan.",
    "image": null,
    "boss": null
  },
  {
    "id": 12,
    "code": "TO-TWK-12",
    "sec": "TWK",
    "secNo": 12,
    "cat": "Integritas",
    "type": "Konsistensi sikap-ucapan-tindakan",
    "q": "Seorang pegawai negeri menerima perintah lisan dari atasannya untuk mempercepat pencairan dana sebuah proyek dengan melewati prosedur pemeriksaan yang diwajibkan aturan. Atasan itu berjanji akan bertanggung jawab bila terjadi masalah. Sikap pegawai yang paling mencerminkan integritas adalah…",
    "options": [
      "Melaksanakan perintah itu karena atasan sudah berjanji bertanggung jawab",
      "Melaksanakan perintah itu secara diam-diam agar tidak ketahuan pemeriksa",
      "Menolak melaksanakan perintah yang melanggar aturan, meminta perintah itu diberikan secara tertulis, dan melaporkannya melalui jalur berjenjang bila atasan tetap memaksa",
      "Melaksanakan sebagian perintah itu agar terlihat patuh sekaligus aman",
      "Menyalahkan rekan kerja lain bila pencairan itu kelak dipermasalahkan"
    ],
    "k": "C",
    exp: "Pegawai yang berintegritas menolak melaksanakan perintah yang melanggar aturan, meminta perintah itu diberikan secara tertulis, dan melaporkannya melalui jalur berjenjang bila atasan tetap memaksa.",
    "image": null,
    "boss": null
  },
  {
    "id": 13,
    "code": "TO-TWK-13",
    "sec": "TWK",
    "secNo": 13,
    "cat": "Bela Negara",
    "type": "Bela negara non-militer (profesi)",
    "q": "Menjelang pemilihan umum, beredar luas sebuah kabar di media sosial yang menuduh salah satu pasangan calon melakukan kejahatan, padahal kabar itu belum terbukti dan sumbernya tidak jelas. Kabar itu berpotensi memecah belah warga. Seorang warga yang memahami bela negara sebaiknya…",
    "options": [
      "Segera menyebarkan kabar itu agar warga lain waspada",
      "Menambahkan tuduhan lain agar kabar itu makin meyakinkan",
      "Mengabaikan kabar itu dan membiarkan warga lain saling bertengkar",
      "Menyimpan kabar itu untuk dipakai menyerang pendukung pasangan calon tersebut",
      "Memeriksa kebenaran kabar itu pada sumber tepercaya, tidak ikut menyebarkannya, dan mengingatkan warga lain agar tidak mudah terprovokasi"
    ],
    "k": "E",
    exp: "Bela negara dalam menghadapi kabar bohong berarti memeriksa kebenarannya pada sumber tepercaya, tidak ikut menyebarkannya, dan mengingatkan warga lain agar tidak mudah terprovokasi.",
    "image": null,
    "boss": null
  },
  {
    "id": 14,
    "code": "TO-TWK-14",
    "sec": "TWK",
    "secNo": 14,
    "cat": "Bela Negara",
    "type": "Hak & kewajiban bela negara",
    "q": "Perhatikan tiga pernyataan tentang pembelaan negara menurut UUD 1945: (1) Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. (2) Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara. (3) Usaha pertahanan dan keamanan negara dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta, dengan TNI dan Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung. Pernyataan yang benar adalah…",
    "options": [
      "Hanya pernyataan (1) yang benar",
      "Pernyataan (1), (2), dan (3) semuanya benar",
      "Hanya pernyataan (2) dan (3) yang benar",
      "Hanya pernyataan (3) yang benar, karena pernyataan (1) dan (2) tertukar pasalnya",
      "Semua pernyataan salah, karena rakyat adalah kekuatan utama dan TNI/Polri hanya pendukung"
    ],
    "k": "B",
    exp: "Ketiga pernyataan itu benar menurut UUD 1945: Pasal 27 ayat (3) tentang pembelaan negara, Pasal 30 ayat (1) tentang pertahanan dan keamanan negara, serta Pasal 30 ayat (2) tentang sistem pertahanan dan keamanan rakyat semesta dengan TNI dan Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung.",
    "image": null,
    "boss": null
  },
  {
    "id": 15,
    "code": "TO-TWK-15",
    "sec": "TWK",
    "secNo": 15,
    "cat": "Bela Negara",
    "type": "Nilai dasar bela negara",
    "q": "Seorang operator radio komunitas di pulau terdepan bertugas menyiarkan informasi cuaca, harga kebutuhan pokok, dan lagu-lagu kebangsaan. Siaran dari negara tetangga jauh lebih kuat dan menawarkan bayaran bila ia mau menyiarkan konten negara itu. Ia menolak bayaran itu dan tetap menyiarkan konten dari dalam negeri meski peralatan siarnya sudah tua. Sikap operator itu paling mencerminkan nilai dasar bela negara berupa…",
    "options": [
      "Kemampuan awal bela negara dalam bidang teknologi persenjataan",
      "Kesetiaan kepada kepentingan ekonomi pribadi",
      "Keinginan memperoleh penghargaan dari pemerintah pusat",
      "Kecintaan kepada tanah air dan kerelaan berkorban untuk menjaga kehadiran negara di wilayah terdepan",
      "Ketidakmampuan bersaing dengan siaran negara tetangga"
    ],
    "k": "D",
    exp: "Sikap operator itu mencerminkan kecintaan kepada tanah air dan kerelaan berkorban untuk menjaga kehadiran negara di wilayah terdepan, karena ia menolak bayaran dan tetap menyiarkan konten dalam negeri meski peralatannya sudah tua.",
    "image": null,
    "boss": null
  },
  {
    "id": 16,
    "code": "TO-TWK-16",
    "sec": "TWK",
    "secNo": 16,
    "cat": "Bela Negara",
    "type": "Bela negara non-militer (profesi)",
    "q": "Harga pangan di sebuah kabupaten melonjak karena pasokan dari luar daerah tersendat. Seorang penyuluh pertanian mengajak petani setempat memperluas lumbung pangan desa dan menanam komoditas pangan yang beragam agar daerah itu tidak selalu bergantung pada pasokan luar. Upaya penyuluh itu paling tepat dipandang sebagai bela negara karena…",
    "options": [
      "Ketahanan pangan memperkuat kemampuan bangsa memenuhi kebutuhan dasarnya sendiri sehingga kedaulatan dan keselamatan bangsa lebih terjaga",
      "Menanam komoditas yang beragam pasti menghilangkan seluruh kebutuhan impor dalam satu musim tanam",
      "Lumbung pangan desa menggantikan seluruh tugas TNI dan Polri di daerah itu",
      "Kenaikan harga pangan hanya dapat diatasi dengan menutup akses pasokan dari luar daerah",
      "Penyuluh pertanian tidak perlu melibatkan warga dalam upaya ketahanan pangan"
    ],
    "k": "A",
    exp: "Ketahanan pangan adalah bela negara karena kemampuan bangsa memenuhi kebutuhan dasarnya sendiri memperkuat kedaulatan dan keselamatan bangsa, sehingga tidak selalu bergantung pada pasokan luar.",
    "image": null,
    "boss": null
  },
  {
    "id": 17,
    "code": "TO-TWK-17",
    "sec": "TWK",
    "secNo": 17,
    "cat": "Bela Negara",
    "type": "Hak & kewajiban bela negara",
    "q": "Seorang siswa berpendapat bahwa bela negara berarti setiap warga negara wajib menjadi tentara dan mengikuti wajib militer. Pendapat itu tidak tepat karena…",
    "options": [
      "Bela negara di Indonesia hanya berlaku bagi warga yang bekerja di instansi militer",
      "Undang-Undang Dasar melarang warga negara ikut serta dalam pembelaan negara",
      "Bela negara di Indonesia diwujudkan sesuai peran dan profesi masing-masing, dan keikutsertaan sebagai Komponen Cadangan pertahanan negara bersifat sukarela, bukan wajib militer",
      "Bela negara hanya diwujudkan melalui upacara bendera dan menyanyikan lagu kebangsaan",
      "Wajib militer sudah dihapus dari seluruh negara di dunia sehingga tidak mungkin diterapkan"
    ],
    "k": "C",
    exp: "Bela negara di Indonesia diwujudkan sesuai peran dan profesi masing-masing, dan keikutsertaan sebagai Komponen Cadangan pertahanan negara bersifat sukarela, bukan wajib militer bagi semua warga.",
    "image": null,
    "boss": null
  },
  {
    "id": 18,
    "code": "TO-TWK-18",
    "sec": "TWK",
    "secNo": 18,
    "cat": "Bela Negara",
    "type": "Nilai dasar bela negara",
    "q": "Warga sebuah rukun tetangga berhasil menangkap seorang pencuri yang tertangkap basah mencuri di rumah warga. Sebagian warga mengusulkan agar pencuri itu dihakimi beramai-ramai di tempat sebagai pelajaran. Ketua rukun tetangga menolak usulan itu. Keputusan ketua rukun tetangga paling mencerminkan bela negara karena…",
    "options": [
      "Pencuri itu pasti tidak bersalah sehingga harus segera dibebaskan",
      "Ketua rukun tetangga takut menghadapi warga yang mengusulkan penghakiman itu",
      "Menangkap pencuri adalah tugas warga, sedangkan mengadili adalah urusan warga juga",
      "Pencuri itu harus diusir dari kampung tanpa proses apa pun",
      "Keamanan lingkungan dijaga melalui peran serta warga yang tertib hukum: pelaku diamankan lalu diserahkan kepada aparat penegak hukum, bukan dihakimi sendiri"
    ],
    "k": "E",
    exp: "Keamanan lingkungan dijaga melalui peran serta warga yang tertib hukum: pelaku diamankan lalu diserahkan kepada aparat penegak hukum, bukan dihakimi sendiri beramai-ramai.",
    "image": null,
    "boss": null
  },
  {
    "id": 19,
    "code": "TO-TWK-19",
    "sec": "TWK",
    "secNo": 19,
    "cat": "Empat Konsensus Kebangsaan",
    "type": "Pancasila",
    "q": "Pemerintah sebuah kabupaten berencana melarang pembangunan rumah ibadah bagi umat beragama minoritas di wilayahnya dengan alasan mayoritas warga setempat tidak menyetujuinya. Seorang tokoh masyarakat menilai rencana itu bertentangan dengan Pancasila. Penilaian itu paling tepat didasarkan pada sila…",
    "options": [
      "Sila kedua, karena larangan itu menyangkut keadilan sosial bagi seluruh rakyat",
      "Sila pertama, karena sila Ketuhanan Yang Maha Esa menjamin kebebasan tiap penduduk memeluk agama dan beribadat menurut agama dan kepercayaannya",
      "Sila ketiga, karena larangan itu justru memperkuat persatuan bangsa",
      "Sila keempat, karena keputusan itu sudah diambil berdasarkan suara mayoritas",
      "Sila kelima, karena pembangunan rumah ibadah menyangkut pemerataan pembangunan"
    ],
    "k": "B",
    exp: "Penilaian itu didasarkan pada sila pertama, karena sila Ketuhanan Yang Maha Esa menjamin kebebasan tiap penduduk memeluk agama dan beribadat menurut agama dan kepercayaannya.",
    "image": null,
    "boss": null
  },
  {
    "id": 20,
    "code": "TO-TWK-20",
    "sec": "TWK",
    "secNo": 20,
    "cat": "Empat Konsensus Kebangsaan",
    "type": "Pancasila",
    "q": "Perhatikan empat cara mengambil keputusan dalam rapat warga berikut: (1) Ketua langsung mengadakan pemungutan suara tanpa memberi kesempatan berdiskusi. (2) Warga bermusyawarah hingga mencapai mufakat; bila mufakat tidak tercapai, barulah diputuskan melalui pemungutan suara dan hasilnya dijalankan bersama. (3) Keputusan diambil oleh ketua sendiri tanpa melibatkan warga. (4) Rapat dibubarkan setiap kali muncul perbedaan pendapat. Cara yang paling mencerminkan sila keempat Pancasila adalah…",
    "options": [
      "Cara (1), karena pemungutan suara adalah cara paling cepat",
      "Cara (3), karena ketua adalah pemimpin yang paling memahami warga",
      "Cara (4), karena perbedaan pendapat harus dihindari",
      "Cara (2), karena sila keempat mengutamakan musyawarah untuk mencapai mufakat, dan pemungutan suara hanya ditempuh bila mufakat tidak tercapai",
      "Cara (1) dan (3) sama-sama benar karena keduanya menghemat waktu rapat"
    ],
    "k": "D",
    exp: "Sila keempat mengutamakan musyawarah untuk mencapai mufakat, dan pemungutan suara hanya ditempuh bila mufakat tidak tercapai, lalu hasilnya dijalankan bersama.",
    "image": null,
    "boss": null
  },
  {
    "id": 21,
    "code": "TO-TWK-21",
    "sec": "TWK",
    "secNo": 21,
    "cat": "Empat Konsensus Kebangsaan",
    "type": "UUD 1945",
    "q": "Pasal 28I ayat (1) UUD 1945 menetapkan sejumlah hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun. Manakah di antara hak berikut yang TIDAK termasuk dalam daftar hak tersebut?",
    "options": [
      "Hak untuk memperoleh pekerjaan dan penghidupan yang layak bagi kemanusiaan",
      "Hak untuk hidup",
      "Hak untuk tidak disiksa",
      "Hak untuk beragama",
      "Hak untuk tidak dituntut atas dasar hukum yang berlaku surut"
    ],
    "k": "A",
    exp: "Hak untuk memperoleh pekerjaan dan penghidupan yang layak tidak termasuk daftar hak yang tidak dapat dikurangi dalam keadaan apa pun menurut Pasal 28I ayat (1); yang termasuk di antaranya adalah hak untuk hidup, hak untuk tidak disiksa, hak beragama, dan hak untuk tidak dituntut atas dasar hukum yang berlaku surut.",
    "image": null,
    "boss": null
  },
  {
    "id": 22,
    "code": "TO-TWK-22",
    "sec": "TWK",
    "secNo": 22,
    "cat": "Empat Konsensus Kebangsaan",
    "type": "UUD 1945",
    "q": "Majelis Permusyawaratan Rakyat terdiri atas 732 anggota. Sebuah usul perubahan UUD 1945 diajukan oleh 200 anggota MPR. Berdasarkan Pasal 37 UUD 1945, bagaimana kedudukan usul tersebut?",
    "options": [
      "Usul itu dapat langsung dibahas karena sudah diajukan lebih dari 100 anggota",
      "Usul itu dapat dibahas bila disetujui oleh pimpinan MPR saja",
      "Usul itu belum dapat dibahas karena pengajuan perubahan UUD mensyaratkan sekurang-kurangnya sepertiga dari jumlah anggota MPR, yaitu 244 anggota",
      "Usul itu otomatis disahkan karena tidak ada anggota lain yang menolak",
      "Usul itu harus diajukan ulang kepada Dewan Perwakilan Rakyat, bukan kepada MPR"
    ],
    "k": "C",
    exp: "Pengajuan perubahan UUD mensyaratkan sekurang-kurangnya sepertiga dari jumlah anggota MPR, yaitu 244 dari 732 anggota, sehingga usul yang diajukan 200 anggota belum dapat dibahas.",
    "image": null,
    "boss": null
  },
  {
    "id": 23,
    "code": "TO-TWK-23",
    "sec": "TWK",
    "secNo": 23,
    "cat": "Empat Konsensus Kebangsaan",
    "type": "NKRI",
    "q": "Sebuah kabupaten mengusulkan membentuk mata uang sendiri dan pasukan bersenjata daerah dengan alasan mempercepat pembangunan dan menjaga keamanan setempat. Usulan itu bertentangan dengan prinsip Negara Kesatuan Republik Indonesia karena…",
    "options": [
      "Daerah tidak boleh mengusulkan program pembangunan apa pun tanpa izin Presiden",
      "Kabupaten tidak berhak memiliki kepala daerah yang dipilih secara demokratis",
      "Seluruh urusan pemerintahan harus dilaksanakan oleh pemerintah pusat tanpa pembagian apa pun",
      "Pembangunan daerah hanya boleh dibiayai dari pendapatan asli daerah",
      "Moneter dan fiskal nasional serta pertahanan dan keamanan termasuk urusan pemerintahan absolut yang menjadi kewenangan pemerintah pusat, bukan daerah"
    ],
    "k": "E",
    exp: "Moneter dan fiskal nasional serta pertahanan dan keamanan termasuk urusan pemerintahan absolut yang menjadi kewenangan pemerintah pusat, bukan daerah, sehingga kabupaten tidak boleh membentuk mata uang dan pasukan bersenjata sendiri.",
    "image": null,
    "boss": null
  },
  {
    "id": 24,
    "code": "TO-TWK-24",
    "sec": "TWK",
    "secNo": 24,
    "cat": "Empat Konsensus Kebangsaan",
    "type": "Bhinneka Tunggal Ika",
    "q": "Sebuah sekolah di daerah yang dihuni berbagai suku memutuskan bahwa pada perayaan hari besar sekolah, seluruh siswa wajib menampilkan satu tarian daerah tertentu dan dilarang menampilkan tarian dari daerah asal mereka masing-masing, dengan alasan agar terlihat kompak. Kebijakan itu bertentangan dengan semboyan Bhinneka Tunggal Ika karena…",
    "options": [
      "Sekolah seharusnya melarang seluruh tarian daerah agar tidak ada yang merasa diistimewakan",
      "Persatuan dalam keberagaman berarti perbedaan budaya dihormati dan diberi ruang, bukan dihapus dengan menyeragamkan semua orang pada satu budaya",
      "Tarian daerah tertentu itu memang lebih pantas ditampilkan daripada tarian daerah lain",
      "Siswa dari suku minoritas seharusnya mengikuti seluruh kebiasaan suku mayoritas",
      "Perayaan sekolah seharusnya memisahkan siswa berdasarkan suku masing-masing"
    ],
    "k": "B",
    exp: "Persatuan dalam keberagaman berarti perbedaan budaya dihormati dan diberi ruang, bukan dihapus dengan menyeragamkan semua orang pada satu budaya.",
    "image": null,
    "boss": null
  },
  {
    "id": 25,
    "code": "TO-TWK-25",
    "sec": "TWK",
    "secNo": 25,
    "cat": "Bahasa Indonesia",
    "type": "Pemahaman bacaan",
    "q": "Bacalah paragraf berikut: 'Penggunaan kecerdasan buatan di sekolah menuntut aturan yang jelas agar teknologi benar-benar membantu belajar. Guru memanfaatkannya untuk menyusun variasi latihan soal, sedangkan siswa memakainya untuk mencari bahan referensi. Namun, ada pula siswa yang menyalin jawaban begitu saja tanpa memahami isinya. Oleh karena itu, sekolah perlu menetapkan aturan pemakaian kecerdasan buatan yang jelas supaya teknologi itu memperkuat, bukan menggantikan, proses belajar siswa.' Gagasan utama paragraf tersebut adalah…",
    "options": [
      "Guru memanfaatkan kecerdasan buatan untuk menyusun variasi latihan soal",
      "Siswa menyalin jawaban begitu saja tanpa memahami isinya",
      "Kecerdasan buatan akan menggantikan proses belajar siswa di sekolah",
      "Kecerdasan buatan di sekolah memerlukan aturan yang jelas agar teknologi itu membantu, bukan menggantikan, proses belajar",
      "Siswa memakai kecerdasan buatan untuk mencari bahan referensi"
    ],
    "k": "D",
    exp: "Gagasan utama paragraf itu adalah kecerdasan buatan di sekolah memerlukan aturan yang jelas agar teknologi itu membantu, bukan menggantikan, proses belajar siswa, sebagaimana ditegaskan pada kalimat pertama dan kalimat penutupnya.",
    "image": null,
    "boss": null
  },
  {
    "id": 26,
    "code": "TO-TWK-26",
    "sec": "TWK",
    "secNo": 26,
    "cat": "Bahasa Indonesia",
    "type": "Kata baku",
    "q": "Sebuah kalimat dikatakan baku bila seluruh katanya mengikuti kaidah bahasa Indonesia yang benar. Manakah kalimat berikut yang seluruh katanya sudah baku?",
    "options": [
      "Kualitas layanan puskesmas itu meningkat setelah petugas mengikuti pelatihan teknik komunikasi.",
      "Kwalitas layanan puskesmas itu meningkat setelah petugas mengikuti pelatihan teknik komunikasi.",
      "Kualitas layanan puskesmas itu meningkat setelah petugas mengikuti pelatihan tekhnik komunikasi.",
      "Kualitas layanan apotik itu meningkat setelah petugas mengikuti pelatihan teknik komunikasi.",
      "Kualitas layanan puskesmas itu meningkat setelah petugas mengikuti pelatihan teknik komunikasi dan praktek lapangan."
    ],
    "k": "A",
    exp: "Kalimat A sudah baku seluruhnya, karena memakai 'kualitas' (bukan 'kwalitas'), 'puskesmas', dan 'teknik' (bukan 'tekhnik'), sedangkan pilihan lain mengandung kata tidak baku seperti 'apotik' dan 'praktek'.",
    "image": null,
    "boss": null
  },
  {
    "id": 27,
    "code": "TO-TWK-27",
    "sec": "TWK",
    "secNo": 27,
    "cat": "Bahasa Indonesia",
    "type": "Ejaan",
    "q": "Pilihlah kalimat yang penulisan huruf kapitalnya sudah benar.",
    "options": [
      "kantor kementerian pendidikan dasar dan menengah berada di jalan jenderal sudirman, jakarta.",
      "Kantor Kementerian Pendidikan Dasar dan Menengah berada di jalan Jenderal Sudirman, Jakarta.",
      "Kantor Kementerian Pendidikan Dasar dan Menengah berada di Jalan Jenderal Sudirman, Jakarta.",
      "Kantor kementerian Pendidikan Dasar dan Menengah berada di Jalan Jenderal Sudirman, jakarta.",
      "Kantor Kementerian pendidikan dasar dan menengah berada di Jalan Jenderal sudirman, Jakarta."
    ],
    "k": "C",
    exp: "Penulisan huruf kapital yang benar adalah pada nama lembaga 'Kementerian Pendidikan Dasar dan Menengah', nama jalan 'Jalan Jenderal Sudirman', dan nama kota 'Jakarta'.",
    "image": null,
    "boss": null
  },
  {
    "id": 28,
    "code": "TO-TWK-28",
    "sec": "TWK",
    "secNo": 28,
    "cat": "Bahasa Indonesia",
    "type": "Pemahaman bacaan",
    "q": "Perhatikan dua peristiwa berikut: (1) Seorang warga menerima pesan berantai tentang bencana yang ternyata tidak pernah terjadi, lalu meneruskannya ke grup keluarga karena mengira pesan itu benar dan bermaksud memperingatkan kerabatnya. (2) Sebuah akun anonim dengan sengaja membuat dan menyebarkan kabar bohong tentang suatu daerah agar warga di sana saling curiga dan bertikai. Berdasarkan perbedaan keduanya, pernyataan yang paling tepat adalah…",
    "options": [
      "Peristiwa (1) dan (2) sama-sama disebut disinformasi karena keduanya menyebarkan kabar bohong",
      "Peristiwa (1) disebut disinformasi karena penyebarnya bermaksud baik",
      "Peristiwa (2) disebut misinformasi karena kabar itu dibuat oleh akun anonim",
      "Perbedaan keduanya terletak pada jumlah orang yang menerima pesan itu",
      "Peristiwa (1) merupakan misinformasi karena kabar bohong itu disebarkan tanpa niat menyesatkan, sedangkan peristiwa (2) merupakan disinformasi karena kabar bohong itu dibuat dan disebarkan dengan sengaja untuk menyesatkan"
    ],
    "k": "E",
    exp: "Peristiwa (1) merupakan misinformasi karena kabar bohong itu disebarkan tanpa niat menyesatkan, sedangkan peristiwa (2) merupakan disinformasi karena kabar bohong itu dibuat dan disebarkan dengan sengaja untuk menyesatkan.",
    "image": null,
    "boss": null
  },
  {
    "id": 29,
    "code": "TO-TWK-29",
    "sec": "TWK",
    "secNo": 29,
    "cat": "Bahasa Indonesia",
    "type": "Pemahaman bacaan",
    "q": "Bacalah bacaan berikut: 'Di Desa Suka Maju, warga memilah sampah rumah tangga dan menyetorkannya ke bank sampah desa. Hasil penjualan sampah yang terkumpul menambah penghasilan warga dan membuat lingkungan desa lebih bersih. Program itu sempat tersendat ketika harga jual sampah anjlok dan pengurus bank sampah berganti. Setelah pengurus baru menggandeng koperasi dan sekolah, setoran sampah warga kembali meningkat.' Simpulan yang paling tepat berdasarkan bacaan tersebut adalah…",
    "options": [
      "Semangat awal warga sudah cukup untuk menjamin keberhasilan bank sampah desa",
      "Keberlanjutan bank sampah desa bergantung pada pengelolaan yang konsisten dan dukungan berbagai pihak, bukan hanya pada semangat awal warga",
      "Harga jual sampah selalu naik sehingga bank sampah desa pasti menguntungkan",
      "Program bank sampah di Desa Suka Maju gagal total dan tidak layak dilanjutkan",
      "Keberhasilan bank sampah desa hanya ditentukan oleh pengurusnya saja"
    ],
    "k": "B",
    exp: "Keberlanjutan bank sampah desa bergantung pada pengelolaan yang konsisten dan dukungan berbagai pihak, bukan hanya pada semangat awal warga, terbukti dari program yang sempat tersendat lalu pulih setelah pengurus baru menggandeng koperasi dan sekolah.",
    "image": null,
    "boss": null
  },
  {
    "id": 30,
    "code": "TO-TWK-30",
    "sec": "TWK",
    "secNo": 30,
    "cat": "Bahasa Indonesia",
    "type": "Kalimat efektif",
    "q": "Di antara kalimat-kalimat berikut, yang kata hubungnya dipakai secara tepat adalah…",
    "options": [
      "Meskipun ia lelah, tetapi ia tetap mengikuti upacara bendera hingga selesai.",
      "Walaupun hari sudah malam, namun rapat warga tetap dilanjutkan.",
      "Karena hujan deras turun, sehingga upacara bendera ditunda.",
      "Ia berlatih setiap hari supaya dapat mewakili sekolah pada olimpiade sains.",
      "Supaya tubuhnya sehat, oleh karena itu ia berolahraga setiap pagi."
    ],
    "k": "D",
    exp: "Kata hubung 'supaya' pada kalimat D dipakai tepat untuk menyatakan tujuan, sedangkan pilihan lain memakai pasangan kata hubung yang bertabrakan, seperti 'meskipun — tetapi', 'walaupun — namun', 'karena — sehingga', dan 'supaya — oleh karena itu'.",
    "image": null,
    "boss": null
  },
  {
    "id": 31,
    "code": "TO-TIU-01",
    "sec": "TIU",
    "secNo": 1,
    "cat": "Verbal",
    "type": "Silogisme: Semua + Semua + Tidak ada",
    "q": "Premis 1: Semua kurator museum adalah ahli sejarah seni. Premis 2: Semua ahli sejarah seni menguasai katalogisasi koleksi. Premis 3: Tidak ada pengelola arsip digital yang menguasai katalogisasi koleksi. Kesimpulan yang paling tepat adalah…",
    "options": [
      "Semua kurator museum adalah pengelola arsip digital",
      "Sebagian ahli sejarah seni adalah pengelola arsip digital",
      "Semua pengelola arsip digital menguasai katalogisasi koleksi",
      "Tidak ada pengelola arsip digital yang menjadi kurator museum",
      "Tidak dapat disimpulkan apa pun tentang kurator museum dan pengelola arsip digital"
    ],
    "k": "D",
    exp: "Semua kurator adalah ahli sejarah seni dan semua ahli sejarah seni menguasai katalogisasi, sedangkan tidak ada pengelola arsip digital yang menguasai katalogisasi, sehingga tidak ada pengelola arsip digital yang menjadi kurator museum.",
    "image": null,
    "boss": null
  },
  {
    "id": 32,
    "code": "TO-TIU-02",
    "sec": "TIU",
    "secNo": 2,
    "cat": "Verbal",
    "type": "Silogisme: Jika–Maka — Modus Tollens (3 premis)",
    "q": "Jika sebuah dokumen dinyatakan rahasia, maka dokumen itu disimpan di brankas. Jika sebuah dokumen disimpan di brankas, maka dokumen itu hanya boleh dibuka oleh pejabat berwenang. Dokumen X ternyata dapat dibuka oleh siapa saja. Kesimpulan yang paling tepat adalah…",
    "options": [
      "Dokumen X dinyatakan rahasia",
      "Dokumen X tidak dinyatakan rahasia",
      "Dokumen X disimpan di brankas",
      "Tidak dapat disimpulkan apa pun tentang Dokumen X",
      "Semua dokumen yang dapat dibuka oleh siapa saja dinyatakan rahasia"
    ],
    "k": "B",
    exp: "Dengan modus tollens berantai, dokumen rahasia disimpan di brankas dan dokumen di brankas hanya boleh dibuka pejabat berwenang; karena Dokumen X dapat dibuka siapa saja, maka X tidak disimpan di brankas dan tidak dinyatakan rahasia.",
    "image": null,
    "boss": null
  },
  {
    "id": 33,
    "code": "TO-TIU-03",
    "sec": "TIU",
    "secNo": 3,
    "cat": "Verbal",
    "type": "Silogisme: Semua + Sebagian + Semua",
    "q": "Premis 1: Semua teknisi laboratorium adalah staf medis. Premis 2: Sebagian staf medis bertugas di klinik pratama. Premis 3: Semua yang bertugas di klinik pratama mengikuti pelatihan gawat darurat. Kesimpulan yang paling tepat adalah…",
    "options": [
      "Sebagian teknisi laboratorium bertugas di klinik pratama",
      "Semua teknisi laboratorium mengikuti pelatihan gawat darurat",
      "Sebagian staf medis mengikuti pelatihan gawat darurat",
      "Semua staf medis bertugas di klinik pratama",
      "Tidak dapat disimpulkan apa pun tentang staf medis"
    ],
    "k": "C",
    exp: "Sebagian staf medis bertugas di klinik pratama dan semua yang bertugas di klinik pratama mengikuti pelatihan gawat darurat, sehingga dapat disimpulkan sebagian staf medis mengikuti pelatihan; soal teknisi tidak dapat disimpulkan karena teknisi belum tentu termasuk dalam sebagian staf medis itu.",
    "image": null,
    "boss": null
  },
  {
    "id": 34,
    "code": "TO-TIU-04",
    "sec": "TIU",
    "secNo": 4,
    "cat": "Verbal",
    "type": "Silogisme: Tidak ada + Semua + Semua",
    "q": "Premis 1: Tidak ada anggota tim SAR yang takut ketinggian. Premis 2: Semua anggota tim SAR menjalani latihan panjat tebing. Premis 3: Semua yang menjalani latihan panjat tebing membawa peralatan pengaman pribadi. Kesimpulan yang paling tepat adalah…",
    "options": [
      "Tidak ada orang yang menjalani latihan panjat tebing yang takut ketinggian",
      "Sebagian anggota tim SAR takut ketinggian",
      "Semua yang membawa peralatan pengaman pribadi adalah anggota tim SAR",
      "Semua anggota tim SAR membawa peralatan pengaman pribadi",
      "Tidak dapat disimpulkan apa pun tentang anggota tim SAR"
    ],
    "k": "D",
    exp: "Semua anggota tim SAR menjalani latihan panjat tebing dan semua yang menjalani latihan itu membawa peralatan pengaman pribadi, sehingga semua anggota tim SAR membawa peralatan pengaman pribadi.",
    "image": null,
    "boss": null
  },
  {
    "id": 35,
    "code": "TO-TIU-05",
    "sec": "TIU",
    "secNo": 5,
    "cat": "Verbal",
    "type": "Silogisme: Jika–Maka + Semua — Modus Tollens (3 premis)",
    "q": "Premis 1: Jika seorang pegawai lulus uji kompetensi, maka ia berhak mengikuti seleksi jabatan. Premis 2: Semua pegawai yang berhak mengikuti seleksi jabatan telah menyerahkan berkas lengkap. Premis 3: Rina tidak menyerahkan berkas lengkap. Kesimpulan yang paling tepat adalah…",
    "options": [
      "Rina berhak mengikuti seleksi jabatan",
      "Semua pegawai yang lulus uji kompetensi tidak menyerahkan berkas lengkap",
      "Rina telah menyerahkan berkas lengkap",
      "Tidak dapat disimpulkan apa pun tentang Rina",
      "Rina tidak lulus uji kompetensi"
    ],
    "k": "E",
    exp: "Dengan modus tollens berantai, lulus uji kompetensi berarti berhak mengikuti seleksi jabatan dan yang berhak berarti telah menyerahkan berkas lengkap; karena Rina tidak menyerahkan berkas lengkap, maka ia tidak berhak mengikuti seleksi dan tidak lulus uji kompetensi.",
    "image": null,
    "boss": null
  },
  {
    "id": 36,
    "code": "TO-TIU-06",
    "sec": "TIU",
    "secNo": 6,
    "cat": "Verbal",
    "type": "Analitis",
    "q": "Enam buku — Matematika, Fisika, Kimia, Biologi, Sejarah, dan Geografi — disusun berjajar di sebuah rak dari kiri ke kanan. Syaratnya: (1) Buku Fisika terletak tepat di sebelah kanan buku Matematika. (2) Buku Kimia tidak terletak di ujung kiri maupun ujung kanan rak. (3) Buku Biologi terletak di sebelah kiri buku Sejarah. (4) Buku Geografi terletak di posisi genap dari kiri. Susunan buku berikut yang memenuhi semua syarat adalah…",
    "options": [
      "Matematika, Fisika, Kimia, Geografi, Biologi, Sejarah",
      "Fisika, Matematika, Kimia, Geografi, Biologi, Sejarah",
      "Matematika, Kimia, Fisika, Geografi, Biologi, Sejarah",
      "Matematika, Fisika, Geografi, Kimia, Sejarah, Biologi",
      "Kimia, Matematika, Fisika, Geografi, Biologi, Sejarah"
    ],
    "k": "A",
    exp: "Susunan A memenuhi semua syarat: Fisika tepat di kanan Matematika, Kimia di posisi 3 (bukan di ujung), Biologi di kiri Sejarah, dan Geografi di posisi genap ke-4.",
    "image": null,
    "boss": null
  },
  {
    "id": 37,
    "code": "TO-TIU-07",
    "sec": "TIU",
    "secNo": 7,
    "cat": "Verbal",
    "type": "Analitis",
    "q": "Tujuh relawan — Rudi, Sari, Tono, Udin, Vina, Wati, dan Yanto — mendaftar untuk Posko A yang membutuhkan empat orang. Penugasannya diatur oleh ketentuan berikut: (1) Sari dan Tono tidak boleh ditugaskan bersama. (2) Jika Rudi ditugaskan, Vina tidak ditugaskan. (3) Wati ditugaskan hanya jika Yanto ditugaskan. (4) Udin wajib ditugaskan. Susunan anggota Posko A berikut yang memenuhi semua ketentuan adalah…",
    "options": [
      "Sari, Tono, Udin, Vina",
      "Rudi, Sari, Udin, Vina",
      "Rudi, Udin, Wati, Yanto",
      "Tono, Udin, Wati, Vina",
      "Rudi, Tono, Udin, Wati"
    ],
    "k": "C",
    exp: "Susunan Rudi, Udin, Wati, dan Yanto memenuhi semua ketentuan: Udin wajib ditugaskan, Rudi ditugaskan tanpa Vina, Wati ditugaskan bersama Yanto, serta Sari dan Tono tidak ditugaskan bersama.",
    "image": null,
    "boss": null
  },
  {
    "id": 38,
    "code": "TO-TIU-08",
    "sec": "TIU",
    "secNo": 8,
    "cat": "Verbal",
    "type": "Analitis",
    "q": "Delapan orang — Rina, Sinta, Tono, Udin, Vina, Wawan, Xenia, dan Yoga — duduk melingkar menghadap ke tengah. Diketahui: (1) Rina berhadapan dengan Tono. (2) Sinta duduk di antara Rina dan Udin. (3) Vina duduk tepat di sebelah Tono. (4) Wawan berhadapan dengan Xenia. Siapakah yang duduk berhadapan dengan Yoga?",
    "options": [
      "Vina",
      "Udin",
      "Wawan",
      "Xenia",
      "Sinta"
    ],
    "k": "B",
    exp: "Dari pasangan berhadapan Rina–Tono dan Wawan–Xenia serta posisi Sinta di antara Rina dan Udin, pasangan berhadapan yang tersisa untuk Yoga adalah Udin.",
    "image": null,
    "boss": null
  },
  {
    "id": 39,
    "code": "TO-TIU-09",
    "sec": "TIU",
    "secNo": 9,
    "cat": "Verbal",
    "type": "Penalaran induktif",
    "q": "Perhatikan fakta berikut. (1) Di empat kota yang disurvei, toko kelontong yang memperpanjang jam buka hingga pukul 22.00 mencatat omzet bulanan lebih tinggi daripada toko sejenis yang tutup pukul 18.00. (2) Sebuah toko yang tutup pukul 18.00 lalu memperpanjang jam bukanya mencatat kenaikan omzet dalam tiga bulan berikutnya. (3) Tidak ada toko yang memperpanjang jam buka lalu omzetnya menurun. Kesimpulan yang paling mungkin benar adalah…",
    "options": [
      "Pembeli hanya mau berbelanja di toko yang buka hingga pukul 22.00",
      "Memperpanjang jam buka cenderung meningkatkan omzet toko kelontong",
      "Semua toko yang tutup pukul 18.00 pasti merugi",
      "Jam buka toko sama sekali tidak memengaruhi omzet",
      "Jam buka adalah satu-satunya faktor yang menentukan omzet toko"
    ],
    "k": "B",
    exp: "Data menunjukkan toko yang memperpanjang jam buka secara konsisten mencatat omzet lebih tinggi, termasuk toko yang omzetnya naik setelah memperpanjang jam buka, sehingga kesimpulan yang tepat adalah memperpanjang jam buka cenderung meningkatkan omzet.",
    "image": null,
    "boss": null
  },
  {
    "id": 40,
    "code": "TO-TIU-10",
    "sec": "TIU",
    "secNo": 10,
    "cat": "Verbal",
    "type": "Penalaran induktif",
    "q": "Selama dua tahun terakhir, di enam desa yang membuka perpustakaan desa, minat baca anak-anak meningkat dan nilai ujian sekolah dasar naik rata-rata 12%. Di desa-desa pembanding yang tidak membuka perpustakaan, nilai ujian relatif tidak berubah. Kesimpulan yang paling mungkin benar adalah…",
    "options": [
      "Membuka perpustakaan desa pasti menaikkan nilai ujian di semua desa",
      "Perpustakaan desa tidak berpengaruh pada minat baca anak",
      "Nilai ujian hanya ditentukan oleh perpustakaan desa",
      "Membuka perpustakaan desa cenderung meningkatkan minat baca dan prestasi belajar anak",
      "Semua desa tanpa perpustakaan pasti memiliki nilai ujian yang rendah"
    ],
    "k": "D",
    exp: "Desa yang membuka perpustakaan mencatat minat baca meningkat dan nilai ujian naik rata-rata 12%, sementara desa pembanding relatif tidak berubah, sehingga membuka perpustakaan cenderung meningkatkan minat baca dan prestasi belajar anak.",
    "image": null,
    "boss": null
  },
  {
    "id": 41,
    "code": "TO-TIU-11",
    "sec": "TIU",
    "secNo": 11,
    "cat": "Verbal",
    "type": "Penalaran induktif",
    "q": "Perhatikan fakta berikut. (1) Koperasi A lolos audit setelah menerapkan pembukuan digital dan menyampaikan laporan tepat waktu selama dua tahun. (2) Koperasi B lolos audit setelah menerapkan pembukuan digital dan menyampaikan laporan tepat waktu selama dua tahun. (3) Koperasi C lolos audit setelah menerapkan pembukuan digital dan menyampaikan laporan tepat waktu selama dua tahun. Koperasi D kini menerapkan pembukuan digital dan menyampaikan laporan tepat waktu. Perkiraan yang paling berpeluang benar tentang Koperasi D adalah…",
    "options": [
      "Koperasi D berpeluang besar lolos audit",
      "Koperasi D pasti lolos audit",
      "Koperasi D pasti gagal dalam audit",
      "Pembukuan digital tidak berpengaruh pada hasil audit",
      "Semua koperasi yang menyampaikan laporan tepat waktu pasti lolos audit"
    ],
    "k": "A",
    exp: "Tiga koperasi dengan pola yang sama, yaitu pembukuan digital dan laporan tepat waktu selama dua tahun, semuanya lolos audit, sehingga Koperasi D berpeluang besar lolos audit, meskipun tidak dapat dipastikan.",
    "image": null,
    "boss": null
  },
  {
    "id": 42,
    "code": "TO-TIU-12",
    "sec": "TIU",
    "secNo": 12,
    "cat": "Verbal",
    "type": "Penalaran induktif",
    "q": "Perhatikan rangkaian fakta berikut. (1) Dinas yang menyusun program berdasarkan hasil survei kebutuhan warga mencatat programnya tepat sasaran. (2) Dinas yang menyusun program tanpa survei kebutuhan warga mencatat banyak programnya tidak dimanfaatkan warga. (3) Dinas yang mengulang survei setiap tahun mampu menyesuaikan programnya saat kebutuhan warga berubah. Prinsip umum yang paling tepat dirumuskan dari fakta-fakta tersebut adalah…",
    "options": [
      "Semua program pemerintah pasti tepat sasaran",
      "Survei kebutuhan warga tidak diperlukan dalam penyusunan program",
      "Program yang tepat sasaran hanya ditentukan oleh besarnya anggaran",
      "Kebutuhan warga tidak pernah berubah dari tahun ke tahun",
      "Penyusunan program berdasarkan data survei kebutuhan warga cenderung membuat program lebih tepat sasaran"
    ],
    "k": "E",
    exp: "Prinsip umum dari ketiga fakta itu adalah penyusunan program berdasarkan data survei kebutuhan warga cenderung membuat program lebih tepat sasaran.",
    "image": null,
    "boss": null
  },
  {
    "id": 43,
    "code": "TO-TIU-13",
    "sec": "TIU",
    "secNo": 13,
    "cat": "Numerik",
    "type": "Berhitung (persen, pecahan, dan pangkat)",
    "q": "Berapakah hasil dari 22,5% × 4.800 + 5/8 × 1.920 − 23²?",
    "options": [
      "1.741",
      "1.761",
      "1.651",
      "1.851",
      "1.751"
    ],
    "k": "E",
    exp: "Hitungannya: 22,5% × 4.800 = 1.080; 5/8 × 1.920 = 1.200; 23² = 529; sehingga 1.080 + 1.200 − 529 = 1.751.",
    "image": null,
    "boss": null
  },
  {
    "id": 44,
    "code": "TO-TIU-14",
    "sec": "TIU",
    "secNo": 14,
    "cat": "Numerik",
    "type": "Berhitung (akar, pecahan, dan persen)",
    "q": "Tentukan nilai dari √2.025 + 3/5 × 2.750 − 12,5% × 1.360.",
    "options": [
      "1.515",
      "1.535",
      "1.525",
      "1.425",
      "1.625"
    ],
    "k": "C",
    exp: "Hitungannya: √2.025 = 45; 3/5 × 2.750 = 1.650; 12,5% × 1.360 = 170; sehingga 45 + 1.650 − 170 = 1.525.",
    "image": null,
    "boss": null
  },
  {
    "id": 45,
    "code": "TO-TIU-15",
    "sec": "TIU",
    "secNo": 15,
    "cat": "Numerik",
    "type": "Berhitung (pangkat)",
    "q": "Berapakah hasil perhitungan 2⁹ − 3⁴ × 5 + (7² − 13) ÷ 4?",
    "options": [
      "106",
      "116",
      "126",
      "96",
      "136"
    ],
    "k": "B",
    exp: "Hitungannya: 2⁹ = 512; 3⁴ × 5 = 405; (7² − 13) ÷ 4 = 9; sehingga 512 − 405 + 9 = 116.",
    "image": null,
    "boss": null
  },
  {
    "id": 46,
    "code": "TO-TIU-16",
    "sec": "TIU",
    "secNo": 16,
    "cat": "Numerik",
    "type": "Berhitung (diskon berturut-turut)",
    "q": "Sebuah jaket dijual dengan harga Rp840.000. Toko itu memberikan diskon 30%, lalu memberikan diskon tambahan 20% dari harga setelah diskon pertama. Harga akhir jaket tersebut adalah…",
    "options": [
      "Rp420.000",
      "Rp504.000",
      "Rp588.000",
      "Rp470.400",
      "Rp336.000"
    ],
    "k": "D",
    exp: "Diskon dihitung berurutan: Rp840.000 × 70% = Rp588.000 setelah diskon pertama, lalu × 80% = Rp470.400 setelah diskon tambahan 20%.",
    "image": null,
    "boss": null
  },
  {
    "id": 47,
    "code": "TO-TIU-17",
    "sec": "TIU",
    "secNo": 17,
    "cat": "Numerik",
    "type": "Deret angka kali-kurang bertingkat",
    "q": "Lengkapi deret bilangan berikut: 4, 11, 32, 95, 284, … Bilangan berikutnya adalah…",
    "options": [
      "845",
      "857",
      "851",
      "839",
      "863"
    ],
    "k": "C",
    exp: "Polanya dikali 3 lalu dikurangi 1: 4 → 11 → 32 → 95 → 284, sehingga bilangan berikutnya adalah 284 × 3 − 1 = 851.",
    "image": null,
    "boss": null
  },
  {
    "id": 48,
    "code": "TO-TIU-18",
    "sec": "TIU",
    "secNo": 18,
    "cat": "Numerik",
    "type": "Deret angka selang-seling",
    "q": "Deret bilangan di bawah ini mengikuti pola tertentu: 9, 10, 21, 22, 45, 46, … Bilangan manakah yang tepat menggantikan tanda tanya?",
    "options": [
      "89",
      "91",
      "95",
      "97",
      "93"
    ],
    "k": "E",
    exp: "Polanya bergantian tambah 1 lalu dikali 2 tambah 1: 9 → 10 → 21 → 22 → 45 → 46, sehingga bilangan berikutnya adalah 46 × 2 + 1 = 93.",
    "image": null,
    "boss": null
  },
  {
    "id": 49,
    "code": "TO-TIU-19",
    "sec": "TIU",
    "secNo": 19,
    "cat": "Numerik",
    "type": "Deret angka kali-tambah bertingkat",
    "q": "Tentukan suku berikutnya dari deret bilangan: 2, 7, 24, 77, 238, …",
    "options": [
      "723",
      "717",
      "729",
      "711",
      "735"
    ],
    "k": "A",
    exp: "Polanya dikali 3 lalu ditambah bilangan ganjil berurutan 1, 3, 5, 7: 2 → 7 → 24 → 77 → 238, sehingga suku berikutnya adalah 238 × 3 + 9 = 723.",
    "image": null,
    "boss": null
  },
  {
    "id": 50,
    "code": "TO-TIU-20",
    "sec": "TIU",
    "secNo": 20,
    "cat": "Numerik",
    "type": "Perbandingan kuantitatif",
    "q": "Jika P = 28% dari 3.500 dan Q = 35% dari 2.800, bagaimana hubungan antara P dan Q?",
    "options": [
      "Nilai P lebih besar dari nilai Q",
      "Nilai P lebih kecil dari nilai Q",
      "Nilai P dua kali nilai Q",
      "Hubungan antara P dan Q tidak dapat ditentukan",
      "Nilai P sama dengan nilai Q"
    ],
    "k": "E",
    exp: "P = 28% × 3.500 = 980 dan Q = 35% × 2.800 = 980, sehingga nilai P sama dengan nilai Q.",
    "image": null,
    "boss": null
  },
  {
    "id": 51,
    "code": "TO-TIU-21",
    "sec": "TIU",
    "secNo": 21,
    "cat": "Numerik",
    "type": "Perbandingan kuantitatif",
    "q": "Bandingkan ketiga nilai berikut: P = 5/6 × 1.440, Q = 7/8 × 1.280, dan R = 0,75 × 1.600. Pernyataan manakah yang benar?",
    "options": [
      "P lebih besar dari Q dan R",
      "P sama dengan R dan lebih besar dari Q",
      "P lebih kecil dari Q dan R",
      "P sama dengan Q tetapi lebih kecil dari R",
      "P, Q, dan R ketiganya sama besar"
    ],
    "k": "B",
    exp: "P = 5/6 × 1.440 = 1.200; Q = 7/8 × 1.280 = 1.120; R = 0,75 × 1.600 = 1.200; sehingga P sama dengan R dan lebih besar dari Q.",
    "image": null,
    "boss": null
  },
  {
    "id": 52,
    "code": "TO-TIU-22",
    "sec": "TIU",
    "secNo": 22,
    "cat": "Numerik",
    "type": "Perbandingan kuantitatif",
    "q": "Hitung P sebagai banyaknya kelipatan 6 di antara 30 dan 90, dan Q sebagai banyaknya kelipatan 8 di antara 30 dan 90. Pernyataan mana yang tepat mengenai P dan Q?",
    "options": [
      "P lebih besar dari Q",
      "P sama dengan Q",
      "P lebih kecil dari Q",
      "P = 2 × Q",
      "Q = 2 × P"
    ],
    "k": "A",
    exp: "Kelipatan 6 di antara 30 dan 90 ada 9 bilangan (36 sampai 84), sedangkan kelipatan 8 ada 8 bilangan (32 sampai 88), sehingga P lebih besar dari Q.",
    "image": null,
    "boss": null
  },
  {
    "id": 53,
    "code": "TO-TIU-23",
    "sec": "TIU",
    "secNo": 23,
    "cat": "Numerik",
    "type": "Soal cerita: pekerja dan waktu",
    "q": "Sebuah proyek dapat diselesaikan oleh 18 pekerja dalam 24 hari. Setelah bekerja selama 8 hari, 6 pekerja dipindahkan ke proyek lain dan sisanya melanjutkan pekerjaan dengan kecepatan yang sama. Berapa total waktu yang diperlukan untuk menyelesaikan proyek tersebut?",
    "options": [
      "28 hari",
      "30 hari",
      "32 hari",
      "36 hari",
      "40 hari"
    ],
    "k": "C",
    exp: "Total pekerjaan 18 × 24 = 432 hari-pekerja; setelah 8 hari terselesaikan 144, sisanya 288 dikerjakan 12 orang selama 24 hari, sehingga total waktunya 8 + 24 = 32 hari.",
    "image": null,
    "boss": null
  },
  {
    "id": 54,
    "code": "TO-TIU-24",
    "sec": "TIU",
    "secNo": 24,
    "cat": "Numerik",
    "type": "Soal cerita: himpunan (diagram Venn)",
    "q": "Dari 120 karyawan sebuah perusahaan, 72 karyawan mengikuti pelatihan A, 58 karyawan mengikuti pelatihan B, dan 26 karyawan mengikuti kedua pelatihan tersebut. Berapa karyawan yang tidak mengikuti pelatihan A maupun pelatihan B?",
    "options": [
      "16 orang",
      "14 orang",
      "18 orang",
      "12 orang",
      "20 orang"
    ],
    "k": "A",
    exp: "Yang mengikuti A atau B sebanyak 72 + 58 − 26 = 104 orang, sehingga yang tidak mengikuti keduanya adalah 120 − 104 = 16 orang.",
    "image": null,
    "boss": null
  },
  {
    "id": 55,
    "code": "TO-TIU-25",
    "sec": "TIU",
    "secNo": 25,
    "cat": "Numerik",
    "type": "Soal cerita: berpapasan",
    "q": "Kota P dan kota Q berjarak 330 km. Sebuah mobil berangkat dari kota P menuju kota Q pukul 07.00 dengan kecepatan 60 km/jam. Sebuah mobil lain berangkat dari kota Q menuju kota P pukul 08.00 dengan kecepatan 75 km/jam. Pukul berapa kedua mobil tersebut berpapasan?",
    "options": [
      "09.00",
      "09.30",
      "10.30",
      "10.00",
      "11.00"
    ],
    "k": "D",
    exp: "Pukul 08.00 mobil pertama sudah menempuh 60 km sehingga jarak tersisa 270 km; dengan kecepatan gabungan 135 km/jam keduanya berpapasan setelah 2 jam, yaitu pukul 10.00.",
    "image": null,
    "boss": null
  },
  {
    "id": 56,
    "code": "TO-TIU-26",
    "sec": "TIU",
    "secNo": 26,
    "cat": "Figural",
    "type": "Serial",
    "q": "Perhatikan urutan bangun berikut. Setiap bangun berikutnya memiliki satu sisi lebih banyak dan satu garis tambahan di dalamnya. Bangun apa yang muncul selanjutnya?",
    "options": [
      "Segi enam dengan 4 garis di dalamnya",
      "Segi enam dengan 3 garis di dalamnya",
      "Segi lima dengan 4 garis di dalamnya",
      "Segi tujuh dengan 4 garis di dalamnya",
      "Segi enam dengan 5 garis di dalamnya"
    ],
    "k": "A",
    exp: "Setiap bangun berikutnya memiliki satu sisi lebih banyak dan satu garis tambahan di dalamnya (segitiga 1 garis, segiempat 2 garis, segilima 3 garis), sehingga berikutnya adalah segi enam dengan 4 garis di dalamnya.",
    "image": "figural-images/TO-F01.svg",
    "boss": null
  },
  {
    "id": 57,
    "code": "TO-TIU-27",
    "sec": "TIU",
    "secNo": 27,
    "cat": "Figural",
    "type": "Serial",
    "q": "Perhatikan urutan lingkaran berikut. Jarumnya bergerak 45 derajat searah jarum jam pada setiap langkah, sedangkan titik-titik kecil di bagian bawah bertambah satu demi satu. Lingkaran apa yang muncul selanjutnya?",
    "options": [
      "Lingkaran dengan jarum ke kanan dan 4 titik",
      "Lingkaran dengan jarum ke kanan bawah dan 4 titik",
      "Lingkaran dengan jarum ke kanan bawah dan 3 titik",
      "Lingkaran dengan jarum ke bawah dan 4 titik",
      "Lingkaran dengan jarum ke kiri bawah dan 4 titik"
    ],
    "k": "B",
    exp: "Jarum bergerak 45 derajat searah jarum jam pada setiap langkah (atas, kanan atas, kanan) dan titik kecil bertambah satu, sehingga berikutnya jarum ke kanan bawah dengan 4 titik.",
    "image": "figural-images/TO-F02.svg",
    "boss": null
  },
  {
    "id": 58,
    "code": "TO-TIU-28",
    "sec": "TIU",
    "secNo": 28,
    "cat": "Figural",
    "type": "Serial",
    "q": "Perhatikan urutan segitiga berikut. Segitiganya berputar 60 derajat searah jarum jam pada setiap langkah, dan titik hitam pada salah satu sudut ikut berpindah mengikuti putaran itu. Segitiga apa yang muncul selanjutnya?",
    "options": [
      "Segitiga dengan titik hitam di atas",
      "Segitiga dengan titik hitam di kanan atas",
      "Segitiga dengan titik hitam di kanan bawah",
      "Segitiga dengan titik hitam di bawah",
      "Segitiga dengan titik hitam di kiri bawah"
    ],
    "k": "D",
    exp: "Segitiga berputar 60 derajat searah jarum jam pada setiap langkah dan titik hitam ikut berpindah mengikuti putaran sudutnya, sehingga pada langkah berikutnya titik hitam berada di bawah.",
    "image": "figural-images/TO-F03.svg",
    "boss": null
  },
  {
    "id": 59,
    "code": "TO-TIU-29",
    "sec": "TIU",
    "secNo": 29,
    "cat": "Figural",
    "type": "Analogi gambar",
    "q": "Dua bangun pertama saling berhubungan dengan cara tertentu. Bangun ketiga harus diubah dengan cara yang sama. Bangun apa yang tepat untuk kotak bertanda tanya?",
    "options": [
      "Segitiga berisi 2 titik",
      "Segitiga berisi 3 titik",
      "Segi empat berisi 4 titik",
      "Segitiga tanpa titik",
      "Segitiga berisi 4 titik"
    ],
    "k": "E",
    exp: "Aturannya sisi bangun berkurang satu dan titik bertambah dua: segi enam berisi 1 titik menjadi segi lima berisi 3 titik, sehingga segi empat berisi 2 titik menjadi segitiga berisi 4 titik.",
    "image": "figural-images/TO-F04.svg",
    "boss": null
  },
  {
    "id": 60,
    "code": "TO-TIU-30",
    "sec": "TIU",
    "secNo": 30,
    "cat": "Figural",
    "type": "Analogi gambar",
    "q": "Pada gambar, bangun kedua merupakan hasil perubahan bangun pertama. Perubahan yang sama diterapkan pada bangun ketiga. Bangun apa yang mengisi kotak bertanda tanya?",
    "options": [
      "Segitiga ke kanan hitam",
      "Segitiga ke kiri putih",
      "Segitiga ke kiri hitam",
      "Segitiga ke atas hitam",
      "Segitiga ke bawah hitam"
    ],
    "k": "C",
    exp: "Perubahannya adalah bangun diputar 180 derajat dan dihitamkan: panah ke atas putih menjadi panah ke bawah hitam, sehingga segitiga ke kanan putih menjadi segitiga ke kiri hitam.",
    "image": "figural-images/TO-F05.svg",
    "boss": null
  },
  {
    "id": 61,
    "code": "TO-TIU-31",
    "sec": "TIU",
    "secNo": 31,
    "cat": "Figural",
    "type": "Analogi gambar",
    "q": "Pada gambar, bangun kedua diperoleh dari bangun pertama melalui suatu perubahan. Bangun manakah yang diperoleh dari bangun ketiga melalui perubahan yang sama?",
    "options": [
      "Segi lima hitam berisi 3 titik",
      "Segi lima putih berisi 3 titik",
      "Segi lima hitam berisi 2 titik",
      "Segi enam hitam berisi 3 titik",
      "Segi empat hitam berisi 3 titik"
    ],
    "k": "A",
    exp: "Perubahannya adalah sisi bertambah satu, titik berkurang satu, dan warna menjadi hitam: segi lima putih berisi 3 titik menjadi segi enam hitam berisi 2 titik, sehingga segi empat putih berisi 4 titik menjadi segi lima hitam berisi 3 titik.",
    "image": "figural-images/TO-F06.svg",
    "boss": null
  },
  {
    "id": 62,
    "code": "TO-TIU-32",
    "sec": "TIU",
    "secNo": 32,
    "cat": "Figural",
    "type": "Analogi gambar",
    "q": "Lihat cara bangun pertama menjadi bangun kedua pada gambar. Gunakan cara yang sama untuk mengubah bangun ketiga. Bangun apa yang harus ada di kotak kosong itu?",
    "options": [
      "Segitiga dengan titik di kiri bawah",
      "Segitiga dengan titik di kanan bawah",
      "Segitiga dengan titik di kanan atas",
      "Segitiga dengan titik di kiri atas",
      "Segitiga tanpa titik"
    ],
    "k": "B",
    exp: "Titik berpindah ke sudut yang berhadapan secara horizontal (dicerminkan kiri-kanan): pada persegi titik di kiri atas berpindah ke kanan atas, sehingga pada segitiga titik di kiri bawah berpindah ke kanan bawah.",
    "image": "figural-images/TO-F07.svg",
    "boss": null
  },
  {
    "id": 63,
    "code": "TO-TIU-33",
    "sec": "TIU",
    "secNo": 33,
    "cat": "Figural",
    "type": "Penalaran matriks",
    "q": "Dalam matriks 3 × 3 berikut, bentuk bangun dan banyaknya titik di dalamnya mengikuti aturan yang sama pada setiap baris dan kolom. Bangun apa yang melengkapi kotak bertanda tanya?",
    "options": [
      "Lingkaran berisi 1 titik",
      "Segitiga berisi 2 titik",
      "Persegi berisi 1 titik",
      "Segitiga berisi 1 titik",
      "Lingkaran berisi 3 titik"
    ],
    "k": "D",
    exp: "Setiap baris dan kolom memuat lingkaran, segitiga, dan persegi masing-masing sekali serta 1, 2, dan 3 titik masing-masing sekali; baris ketiga sudah punya persegi 2 titik dan lingkaran 3 titik, sehingga yang melengkapinya adalah segitiga berisi 1 titik.",
    "image": "figural-images/TO-F08.svg",
    "boss": null
  },
  {
    "id": 64,
    "code": "TO-TIU-34",
    "sec": "TIU",
    "secNo": 34,
    "cat": "Figural",
    "type": "Penalaran matriks",
    "q": "Perhatikan susunan 3 × 3 pada gambar. Dalam setiap barisnya, bangun yang sama pada dua kotak pertama saling menghilangkan dan menyisakan dua bangun yang berbeda pada kotak ketiga. Kombinasi bangun apa yang melengkapi kotak bertanda tanya?",
    "options": [
      "Lingkaran dan segitiga",
      "Segitiga dan persegi",
      "Lingkaran dan persegi",
      "Persegi dan persegi",
      "Segitiga dan segitiga"
    ],
    "k": "C",
    exp: "Dalam setiap baris, bangun yang sama pada dua kotak pertama saling menghilangkan dan menyisakan dua bangun yang berbeda pada kotak ketiga; pada baris ketiga segitiga yang sama hilang, sehingga tersisa lingkaran dan persegi.",
    "image": "figural-images/TO-F09.svg",
    "boss": null
  },
  {
    "id": 65,
    "code": "TO-TIU-35",
    "sec": "TIU",
    "secNo": 35,
    "cat": "Figural",
    "type": "Penalaran matriks",
    "q": "Matriks 3 × 3 berikut mengikuti pola yang teratur pada setiap barisnya. Bangun apa yang tepat untuk kotak kosong di sudut kanan bawah?",
    "options": [
      "Lingkaran berisi 4 titik",
      "Lingkaran berisi 5 titik",
      "Persegi berisi 6 titik",
      "Segitiga berisi 6 titik",
      "Lingkaran berisi 6 titik"
    ],
    "k": "E",
    exp: "Pada setiap baris jumlah titik bertambah satu: segitiga 2, 3, 4 titik dan persegi 3, 4, 5 titik, sehingga lingkaran pada baris ketiga adalah 4, 5, dan 6 titik.",
    "image": "figural-images/TO-F10.svg",
    "boss": null
  },
  {
    "id": 66,
    "code": "TO-TKP-01",
    "sec": "TKP",
    "secNo": 1,
    "cat": "Pelayanan Publik",
    "type": "Layanan inklusif bagi warga disabilitas sensorik",
    "q": "Seorang warga tuna rungu datang sendirian mengurus perubahan data KK. Ia berkomunikasi dengan bahasa isyarat dan tulisan singkat di ponselnya, tetapi tidak ada petugas di loket yang memahami bahasa isyarat, dan ia tampak makin gelisah karena antrean di belakangnya mulai ramai. Ia menulis bahwa ia sudah dua kali pulang tanpa hasil karena petugas sebelumnya menyuruhnya datang bersama pendamping. Sikap Anda adalah…",
    "options": [
      "Melayaninya dengan sabar memakai tulisan dan isyarat sederhana, memastikan setiap langkah ia pahami, menyelesaikan urusannya hari itu juga, lalu mengusulkan ke atasan agar kantor menyediakan layanan pendamping atau petugas terlatih bahasa isyarat.",
      "Memintanya pulang dan kembali esok bersama pendamping yang bisa berbahasa isyarat, karena loket memang tidak menyediakan juru bahasa.",
      "Memintanya menunggu di kursi sampai ada petugas lain yang kebetulan bisa berbahasa isyarat, tanpa kepastian waktu.",
      "Menuliskan penjelasan singkat lalu menyuruhnya mengisi formulir sendiri dan kembali ke antrean seperti warga lain.",
      "Memanggil warga lain yang sedang antre dan memintanya menjadi penerjemah dadakan bagi warga tersebut."
    ],
    "k": "A",
    exp: "Melayani warga tuna rungu dengan sabar memakai tulisan dan isyarat sederhana, menyelesaikan urusannya hari itu juga, lalu mengusulkan layanan pendamping atau petugas terlatih bahasa isyarat adalah yang terbaik karena pelayanan publik harus inklusif dan tidak boleh menolak warga disabilitas hanya karena keterbatasan komunikasi.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 5,
      "B": 2,
      "C": 3,
      "D": 4,
      "E": 1
    }
  },
  {
    "id": 67,
    "code": "TO-TKP-02",
    "sec": "TKP",
    "secNo": 2,
    "cat": "Pelayanan Publik",
    "type": "Korban bencana kehilangan seluruh dokumen",
    "q": "Seorang warga korban banjir bandang datang mengurus KTP dan KK baru. Seluruh dokumennya — KTP, KK, akta kelahiran, bahkan ijazah — hanyut dan tidak ada satu pun salinan. Ia butuh dokumen itu segera karena bantuan relokasi dan rekening bantuan bencana mensyaratkan identitas resmi, sementara prosedur normal mensyaratkan dokumen pendukung yang justru sudah hilang. Sikap Anda adalah…",
    "options": [
      "Memintanya mengurus surat kehilangan ke polisi dan kembali setelah semua dokumen pendukung lengkap seperti prosedur normal.",
      "Menerbitkan KTP pengganti tanpa verifikasi apa pun agar ia cepat mendapat bantuan.",
      "Menyuruhnya menunggu sampai ada pendataan korban bencana oleh instansi lain, karena itu bukan urusan loket.",
      "Menjelaskan prosedur darurat bagi korban bencana, membantunya membuat surat keterangan kehilangan dan surat keterangan dari kepala desa, memverifikasi identitasnya melalui data kependudukan yang tersimpan di sistem, memproses dokumen pengganti secepat aturan darurat memungkinkan, dan mencatatnya agar bantuan relokasinya tidak tertunda.",
      "Memproses dokumennya tetapi memintanya antre seperti warga biasa tanpa penjelasan mengenai jalur darurat."
    ],
    "k": "D",
    exp: "Menjelaskan prosedur darurat, membantu membuat surat keterangan kehilangan dan dari kepala desa, memverifikasi identitas lewat data di sistem, lalu memproses dokumen pengganti secepat aturan darurat memungkinkan adalah yang terbaik karena menolong korban bencana tanpa mengabaikan verifikasi identitas.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 3,
      "B": 2,
      "C": 1,
      "D": 5,
      "E": 4
    }
  },
  {
    "id": 68,
    "code": "TO-TKP-03",
    "sec": "TKP",
    "secNo": 3,
    "cat": "Pelayanan Publik",
    "type": "Layanan jemput bola vs tuntutan warga kota",
    "q": "Kantor Anda hanya punya satu tim layanan keliling untuk minggu ini. Tim itu dijadwalkan ke desa terpencil yang warganya sudah tiga bulan tidak terlayani karena jalan rusak, tetapi pada saat yang sama sekelompok warga kota menuntut tim itu dialihkan ke kelurahan mereka yang antreannya sedang panjang, dengan alasan jumlah warga kota jauh lebih banyak dan mereka membayar pajak lebih besar. Sikap Anda adalah…",
    "options": [
      "Tetap memberangkatkan tim ke desa terpencil sesuai jadwal karena mereka paling sulit mengakses layanan, sambil menjelaskan alasan itu secara terbuka kepada warga kota dan menambah jam loket di kelurahan kota sebagai pengganti.",
      "Mengalihkan tim ke kelurahan kota karena jumlah warga yang terlayani akan lebih banyak.",
      "Membatalkan keduanya dan meminta warga menunggu sampai ada tim tambahan, agar tidak ada yang merasa dianakemaskan.",
      "Meminta warga kota dan warga desa bermusyawarah sendiri menentukan siapa yang didahulukan.",
      "Memberangkatkan tim ke desa terpencil tanpa memberi penjelasan apa pun kepada warga kota yang protes."
    ],
    "k": "A",
    exp: "Tetap memberangkatkan tim ke desa terpencil yang paling sulit mengakses layanan, sambil menjelaskan alasan itu secara terbuka kepada warga kota dan menambah jam loket sebagai pengganti, adalah yang terbaik karena pelayanan publik harus berpihak pada kelompok yang paling membutuhkan akses, bukan yang paling banyak atau paling berdaya.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 5,
      "B": 3,
      "C": 2,
      "D": 1,
      "E": 4
    }
  },
  {
    "id": 69,
    "code": "TO-TKP-04",
    "sec": "TKP",
    "secNo": 4,
    "cat": "Pelayanan Publik",
    "type": "Warga menolak layanan digital",
    "q": "Kantor Anda mewajibkan pendaftaran antrean lewat aplikasi. Seorang petani lanjut usia dari desa datang tanpa ponsel pintar dan tanpa pendamping, lalu menolak ketika diarahkan memakai aplikasi, karena ia takut salah pencet dan datanya disalahgunakan. Ia berkata lebih percaya dilayani tatap muka seperti dulu, sementara petugas di belakangnya mendesak agar ia tidak menghambat antrean. Sikap Anda adalah…",
    "options": [
      "Memaksanya memakai aplikasi dengan cara meminjamkan ponsel petugas dan mengisikannya tanpa menjelaskan apa yang diisi.",
      "Menyuruhnya pulang dan meminta anaknya yang bisa memakai ponsel untuk mendaftarkannya.",
      "Melayaninya secara tatap muka hari itu, menjelaskan dengan bahasa sederhana apa itu aplikasi dan jaminan keamanan datanya, membantunya mendaftar dengan pendampingan langkah demi langkah, dan mengusulkan agar loket tatap muka tetap tersedia bagi warga yang belum bisa memakai layanan digital.",
      "Melayaninya tatap muka tanpa penjelasan apa pun, lalu membiarkan ia tetap tidak memahami aplikasi untuk kunjungan berikutnya.",
      "Memintanya menunggu di akhir antrean sampai semua warga yang memakai aplikasi selesai dilayani."
    ],
    "k": "C",
    exp: "Melayani petani lanjut usia secara tatap muka hari itu, menjelaskan aplikasi dengan bahasa sederhana dan mendampinginya mendaftar langkah demi langkah, serta mengusulkan loket tatap muka tetap tersedia, adalah yang terbaik karena layanan digital tidak boleh menghalangi warga yang belum mampu memakai teknologi.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 3,
      "C": 5,
      "D": 4,
      "E": 1
    }
  },
  {
    "id": 70,
    "code": "TO-TKP-05",
    "sec": "TKP",
    "secNo": 5,
    "cat": "Pelayanan Publik",
    "type": "Pengaduan viral di media sosial",
    "q": "Sebuah video yang menuduh loket Anda memungut biaya liar viral di media sosial. Setelah Anda periksa, sebagian tuduhan itu benar — ada warga yang diminta membayar \"biaya percepatan\" oleh oknum — tetapi sebagian lain salah: biaya resmi yang disebut dalam video sebenarnya adalah tarif resmi yang sudah ditetapkan. Warga mulai berdatangan menuntut penjelasan dan beberapa mengancam melapor ke media. Sikap Anda adalah…",
    "options": [
      "Mengabaikan video itu dengan harapan viralnya reda sendiri dalam beberapa hari.",
      "Menyampaikan klarifikasi terbuka yang jujur: mengakui adanya pungutan oleh oknum, menjelaskan mana bagian video yang sesuai tarif resmi, menyampaikan langkah penindakan terhadap oknum dan perbaikan pengawasan, serta membuka kanal pengaduan agar warga yang dirugikan bisa melapor dan mendapat pengembalian.",
      "Membantah seluruh isi video di media sosial dan menyebut pembuat video penyebar fitnah.",
      "Meminta pembuat video menghapus videonya dan berjanji menindak oknum secara diam-diam tanpa pengumuman.",
      "Menjelaskan tarif resmi saja tanpa menyinggung pungutan oleh oknum, agar citra kantor tidak rusak."
    ],
    "k": "B",
    exp: "Menyampaikan klarifikasi terbuka yang jujur — mengakui pungutan oknum, menjelaskan tarif resmi yang benar, menindak oknum dan membuka kanal pengaduan — adalah yang terbaik karena kepercayaan publik hanya pulih lewat kejujuran dan perbaikan nyata, bukan bantahan atau menutup-nutupi.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 1,
      "B": 5,
      "C": 2,
      "D": 3,
      "E": 4
    }
  },
  {
    "id": 71,
    "code": "TO-TKP-06",
    "sec": "TKP",
    "secNo": 6,
    "cat": "Pelayanan Publik",
    "type": "Dua kelompok prioritas berebut satu layanan",
    "q": "Di loket hanya tersisa satu petugas dan satu kursi prioritas yang kosong. Pada saat bersamaan datang seorang ibu hamil tua yang tampak kelelahan dan seorang bapak lanjut usia pengguna kursi roda yang datang sendirian tanpa pendamping. Keduanya sama-sama berhak atas layanan prioritas, dan keduanya sama-sama mendesak karena harus mengejar kendaraan umum terakhir ke desa mereka. Sikap Anda adalah…",
    "options": [
      "Melayani ibu hamil itu lebih dulu karena ia tampak lebih lemah, tanpa menjelaskan kepada bapak lanjut usia itu.",
      "Meminta keduanya berunding sendiri menentukan siapa yang didahulukan.",
      "Menyuruh keduanya mengambil nomor baru dan menunggu giliran biasa seperti warga lain.",
      "Melayani bapak lanjut usia itu lebih dulu karena kursi rodanya lebih sulit dipindahkan, tanpa menjelaskan kepada ibu hamil itu.",
      "Menyambut keduanya dengan tenang, menjelaskan bahwa keduanya sama-sama prioritas, melayani yang satu di loket sambil menyiapkan berkas yang lain agar tidak ada waktu terbuang, memastikan keduanya selesai sebelum kendaraan terakhir berangkat, dan mengusulkan penambahan petugas prioritas."
    ],
    "k": "E",
    exp: "Menyambut keduanya dengan tenang, melayani yang satu sambil menyiapkan berkas yang lain agar keduanya selesai sebelum kendaraan terakhir, lalu mengusulkan penambahan petugas prioritas, adalah yang terbaik karena kedua warga sama-sama berhak atas layanan prioritas dan tidak boleh ada yang dikorbankan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 3,
      "B": 1,
      "C": 2,
      "D": 4,
      "E": 5
    }
  },
  {
    "id": 72,
    "code": "TO-TKP-07",
    "sec": "TKP",
    "secNo": 7,
    "cat": "Pelayanan Publik",
    "type": "Layanan di luar jam bagi warga sakit kronis",
    "q": "Seorang warga penderita sakit kronis yang tidak bisa meninggalkan tempat tidur meminta agar dokumen kependudukannya diurus di rumahnya, karena keluarganya bekerja semua dan tidak ada yang bisa mengantarnya ke kantor. Aturan kantor tidak mengatur layanan kunjungan rumah, dan rekan Anda berpendapat permintaan itu akan menjadi preseden sehingga semua warga akan meminta diantar ke rumah. Sikap Anda adalah…",
    "options": [
      "Menolak mentah-mentah karena aturan tidak mengatur layanan kunjungan rumah.",
      "Mengajukan permintaan itu ke atasan sebagai kasus kemanusiaan dengan usulan prosedur kunjungan yang tercatat dan berpasangan dua petugas, sambil menjelaskan kepada keluarga bahwa kunjungan hanya untuk kondisi yang benar-benar tidak bisa datang ke kantor, lalu melaksanakannya setelah disetujui.",
      "Datang sendiri ke rumahnya di luar jam kerja tanpa sepengetahuan atasan dan tanpa pencatatan.",
      "Meminta keluarganya mengambil cuti kerja untuk mengantarnya ke kantor, karena itu urusan keluarga.",
      "Menunda-nunda jawaban sampai keluarganya menyerah dan mengurusnya sendiri."
    ],
    "k": "B",
    exp: "Mengajukan kunjungan rumah sebagai kasus kemanusiaan ke atasan dengan prosedur tercatat dan dua petugas, sambil menjelaskan kunjungan hanya untuk yang benar-benar tidak bisa datang, adalah yang terbaik karena menolong warga sakit kronis tanpa melanggar aturan atau membuka preseden layanan sembarangan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 5,
      "C": 3,
      "D": 1,
      "E": 4
    }
  },
  {
    "id": 73,
    "code": "TO-TKP-08",
    "sec": "TKP",
    "secNo": 8,
    "cat": "Pelayanan Publik",
    "type": "Warga meminta data pribadi warga lain",
    "q": "Seorang warga datang meminta alamat lengkap dan nomor telepon tetangganya yang sedang bersengketa tanah dengannya, dengan alasan ia perlu mengirim somasi. Ia mendesak dan berkata sebagai warga ia berhak atas data itu karena datanya tersimpan di kantor pemerintah, bahkan ia menawarkan akan merahasiakannya. Di sisi lain, tetangganya itu pernah meminta agar datanya tidak disebarluaskan karena merasa terancam. Sikap Anda adalah…",
    "options": [
      "Memberikan data itu karena ia berjanji akan merahasiakannya.",
      "Memberikan sebagian data saja, yaitu alamat kelurahan tanpa nomor telepon, sebagai jalan tengah.",
      "Menolak memberikan data pribadi itu dengan penjelasan yang sopan tentang kewajiban menjaga kerahasiaan data warga, lalu mengarahkan warga tersebut ke jalur resmi penyelesaian sengketa — mediasi di kelurahan atau pengadilan — yang memang berwenang meminta data bila diperlukan.",
      "Meminta tetangganya datang ke kantor untuk memberikan izin langsung, tanpa menjelaskan jalur resmi lainnya.",
      "Menyuruh warga itu mencari sendiri alamat tetangganya lewat media sosial."
    ],
    "k": "C",
    exp: "Menolak memberikan alamat dan nomor telepon tetangga dengan penjelasan sopan tentang kewajiban menjaga kerahasiaan data warga, lalu mengarahkannya ke mediasi atau pengadilan, adalah yang terbaik karena data pribadi warga dilindungi dan sengketa harus diselesaikan lewat jalur resmi yang berwenang.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 1,
      "B": 3,
      "C": 5,
      "D": 4,
      "E": 2
    }
  },
  {
    "id": 74,
    "code": "TO-TKP-09",
    "sec": "TKP",
    "secNo": 9,
    "cat": "Jejaring Kerja",
    "type": "Membangun jejaring dengan instansi yang pernah bermusuhan",
    "q": "Anda ditugaskan membangun kerja sama dengan sebuah instansi yang tahun lalu pernah menolak mentah-mentah permohonan kerja sama dari kantor Anda dan bahkan menyebut kantor Anda tidak kompeten di forum resmi. Atasan Anda menekankan kerja sama itu kini mendesak karena ada program bersama dari pemerintah pusat, tetapi beberapa rekan Anda menyarankan agar Anda membalas dengan sikap dingin yang sama. Sikap Anda adalah…",
    "options": [
      "Membalas sikap dingin mereka agar kantor Anda tidak terlihat lemah.",
      "Datang dengan sikap terbuka dan profesional, mengakui riwayat yang kurang baik tanpa menyalahkan, menjelaskan manfaat bersama dari program pusat itu secara konkret, mengusulkan langkah kecil yang mudah disepakati dulu, dan menjaga komunikasi berkala agar kepercayaan terbangun kembali.",
      "Meminta atasan Anda yang menghubungi mereka, karena Anda tidak mau menanggung penolakan lagi.",
      "Menjalin kerja sama itu hanya lewat surat resmi tanpa pernah bertemu, agar tidak perlu berhadapan langsung.",
      "Menerima kerja sama itu tetapi menyisipkan syarat-syarat yang memberatkan mereka sebagai balasan atas penolakan dulu."
    ],
    "k": "B",
    exp: "Datang dengan sikap terbuka dan profesional, mengakui riwayat yang kurang baik tanpa menyalahkan, menjelaskan manfaat bersama program pusat, dan mengusulkan langkah kecil yang mudah disepakati adalah yang terbaik karena jejaring kerja dibangun dengan kepercayaan dan kepentingan bersama, bukan dengan membalas sikap dingin.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 5,
      "C": 3,
      "D": 4,
      "E": 1
    }
  },
  {
    "id": 75,
    "code": "TO-TKP-10",
    "sec": "TKP",
    "secNo": 10,
    "cat": "Jejaring Kerja",
    "type": "Rekan lintas unit menahan data",
    "q": "Anda harus menyusun laporan gabungan yang tenggatnya besok pagi, tetapi data kunci hanya dimiliki unit lain. Penanggung jawab data di unit itu menahan datanya karena khawatir data itu akan menunjukkan kinerja unitnya buruk, dan ia hanya mau menyerahkan ringkasan yang sudah ia rapikan sendiri. Tanpa data asli, laporan Anda akan menyesatkan pimpinan. Sikap Anda adalah…",
    "options": [
      "Menerima ringkasan itu apa adanya agar laporan selesai tepat waktu.",
      "Mengancam akan melaporkan penanggung jawab itu ke pimpinan bila ia tidak menyerahkan datanya.",
      "Menyusun laporan tanpa data itu dan membiarkan bagian yang kosong begitu saja.",
      "Mencari data itu dari sumber tidak resmi, misalnya dari rekan lain yang membocorkannya diam-diam.",
      "Menemui penanggung jawab itu secara langsung, menjelaskan bahwa laporan itu untuk perbaikan bersama bukan untuk menyalahkan, menyepakati cara penyajian data yang jujur namun adil, dan bila ia tetap menolak, menyampaikan kendala itu secara resmi ke pimpinan dengan bukti permintaan yang sudah dilakukan."
    ],
    "k": "E",
    exp: "Menemui penanggung jawab data secara langsung, menjelaskan laporan itu untuk perbaikan bersama bukan untuk menyalahkan, menyepakati penyajian data yang jujur namun adil, dan bila tetap menolak menyampaikan kendala resmi ke pimpinan adalah yang terbaik karena laporan harus berdasarkan data asli agar tidak menyesatkan pimpinan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 3,
      "B": 2,
      "C": 1,
      "D": 4,
      "E": 5
    }
  },
  {
    "id": 76,
    "code": "TO-TKP-11",
    "sec": "TKP",
    "secNo": 11,
    "cat": "Jejaring Kerja",
    "type": "Senior meminta bantuan dengan cara merendahkan",
    "q": "Seorang senior yang keahliannya sangat Anda butuhkan untuk menyelesaikan tugas lintas unit bersedia membantu, tetapi ia melakukannya dengan nada merendahkan — menyebut Anda lamban dan tidak paham lapangan — di depan rekan-rekan lain. Anda butuh bantuannya minggu ini, tetapi Anda juga tidak ingin pola itu berlanjut. Sikap Anda adalah…",
    "options": [
      "Menerima perlakuan itu diam-diam karena keahliannya memang Anda butuhkan.",
      "Membalas dengan nada yang sama kerasnya di depan rekan-rekan agar ia jera.",
      "Menolak bantuannya dan mengerjakan tugas itu sendiri walau hasilnya jauh dari standar.",
      "Melaporkan sikapnya ke atasan sebelum tugas selesai, sehingga bantuan itu batal dan tugas Anda terbengkalai.",
      "Menerima bantuannya untuk tugas yang mendesak ini, lalu setelah tugas selesai, berbicara dengannya secara pribadi dan tenang bahwa Anda menghargai ilmunya tetapi cara penyampaiannya membuat Anda sulit belajar, dan mengusulkan cara kerja sama yang lebih saling menghormati ke depan."
    ],
    "k": "E",
    exp: "Menerima bantuan senior untuk tugas mendesak ini, lalu setelah selesai berbicara dengannya secara pribadi bahwa cara penyampaiannya menyulitkan Anda belajar dan mengusulkan kerja sama yang lebih saling menghormati, adalah yang terbaik karena tugas tetap selesai tanpa membiarkan pola merendahkan berlanjut.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 3,
      "B": 1,
      "C": 2,
      "D": 4,
      "E": 5
    }
  },
  {
    "id": 77,
    "code": "TO-TKP-12",
    "sec": "TKP",
    "secNo": 12,
    "cat": "Jejaring Kerja",
    "type": "Kerja sama dengan LSM yang kritis terhadap instansi",
    "q": "Sebuah lembaga swadaya masyarakat yang selama ini lantang mengkritik pelayanan kantor Anda mengajak bekerja sama dalam program pendampingan warga miskin. Kerja sama itu bisa sangat membantu warga, tetapi sebagian rekan Anda curiga LSM itu hanya ingin mencari panggung, dan pimpinan khawatir kritik mereka akan makin tajam setelah mereka melihat data internal. Sikap Anda adalah…",
    "options": [
      "Menolak kerja sama itu karena LSM itu selama ini mengkritik kantor Anda.",
      "Menyambut kerja sama itu dengan kesepakatan tertulis yang jelas — tujuan bersama untuk warga, pembagian peran, dan batas data yang boleh dibagikan — serta menjaga komunikasi terbuka, sehingga kritik yang ada justru menjadi masukan perbaikan dan kepercayaan kedua belah pihak terbangun.",
      "Menerima kerja sama itu tanpa batasan apa pun, termasuk membuka seluruh data internal kepada mereka.",
      "Menerima kerja sama itu tetapi hanya sebagai formalitas, tanpa pernah melibatkan mereka dalam kegiatan nyata.",
      "Meminta LSM itu berhenti mengkritik kantor Anda dulu sebagai syarat kerja sama."
    ],
    "k": "B",
    exp: "Menyambut kerja sama dengan LSM lewat kesepakatan tertulis yang jelas tentang tujuan, pembagian peran, dan batas data yang boleh dibagikan adalah yang terbaik karena kritik LSM bisa menjadi masukan perbaikan, sementara batasan yang jelas melindungi data internal dan menjaga kepercayaan kedua belah pihak.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 5,
      "C": 3,
      "D": 1,
      "E": 4
    }
  },
  {
    "id": 78,
    "code": "TO-TKP-13",
    "sec": "TKP",
    "secNo": 13,
    "cat": "Jejaring Kerja",
    "type": "Atasan unit lain meminta prioritas di luar jalur",
    "q": "Kepala unit lain — yang bukan atasan langsung Anda — menghubungi Anda secara pribadi dan meminta agar berkas unitnya didahulukan dari antrean resmi, dengan alasan ia pernah membantu unit Anda tahun lalu. Atasan langsung Anda sendiri sudah menetapkan urutan prioritas yang berbeda, dan mendahulukan berkas itu akan menunda berkas warga yang sudah menunggu lama. Sikap Anda adalah…",
    "options": [
      "Langsung mendahulukannya sebagai balasan atas bantuan tahun lalu.",
      "Menolak dengan kasar dan menyebut permintaannya tidak pantas.",
      "Mendahulukannya diam-diam tanpa memberi tahu atasan Anda.",
      "Menjelaskan dengan sopan bahwa urutan prioritas ditetapkan atasan langsung Anda dan berkas warga sudah menunggu lama, menawarkan untuk menyampaikan permintaannya itu melalui jalur resmi ke atasan Anda, dan tetap menjaga hubungan baik dengannya.",
      "Membiarkan permintaannya menggantung tanpa jawaban apa pun."
    ],
    "k": "D",
    exp: "Menjelaskan dengan sopan bahwa urutan prioritas ditetapkan atasan langsung dan berkas warga sudah menunggu lama, lalu menawarkan menyampaikan permintaannya lewat jalur resmi, adalah yang terbaik karena menjaga profesionalisme dan antrean yang adil tanpa merusak hubungan dengan kepala unit lain.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 3,
      "B": 1,
      "C": 2,
      "D": 5,
      "E": 4
    }
  },
  {
    "id": 79,
    "code": "TO-TKP-14",
    "sec": "TKP",
    "secNo": 14,
    "cat": "Jejaring Kerja",
    "type": "Rekan baru kesulitan berjejaring karena perbedaan bahasa",
    "q": "Seorang rekan baru pindahan dari daerah lain fasih dalam pekerjaannya, tetapi ia kesulitan berjejaring karena logat dan pilihan katanya sering disalahartikan rekan-rekan, sehingga ia mulai menarik diri dan hanya bekerja sendirian. Tugas-tugas tim yang membutuhkan koordinasi dengannya mulai terhambat. Sikap Anda adalah…",
    "options": [
      "Membiarkannya, karena kemampuan beradaptasi adalah tanggung jawabnya sendiri.",
      "Menegurnya agar ia mengubah cara bicaranya supaya sama seperti rekan lain.",
      "Secara aktif mendekatinya, mengajaknya berbincang santai untuk memahami maksudnya, menjembatani komunikasinya dengan rekan lain saat terjadi salah paham, dan mengajaknya terlibat dalam tugas tim kecil dulu agar kepercayaan dirinya terbangun.",
      "Mengerjakan sendiri bagian tugas yang membutuhkan koordinasi dengannya agar tim tidak terhambat.",
      "Memintanya mengikuti kursus bahasa formal sebelum boleh bergabung dalam tugas tim."
    ],
    "k": "C",
    exp: "Secara aktif mendekati rekan baru, mengajaknya berbincang santai untuk memahami maksudnya, menjembatani komunikasinya dengan rekan lain, dan melibatkannya dalam tugas tim kecil dulu adalah yang terbaik karena jejaring kerja yang baik dibangun dengan memahami perbedaan, bukan membiarkan rekan menarik diri.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 1,
      "C": 5,
      "D": 4,
      "E": 3
    }
  },
  {
    "id": 80,
    "code": "TO-TKP-15",
    "sec": "TKP",
    "secNo": 15,
    "cat": "Jejaring Kerja",
    "type": "Masuk ke unit dengan klik yang tertutup",
    "q": "Anda dipindahkan ke sebuah unit yang anggotanya sudah bertahun-tahun bekerja bersama dan membentuk kelompok yang sangat tertutup: informasi penting hanya dibagikan di grup percakapan mereka, keputusan diambil saat makan siang bersama, dan pendatang baru seperti Anda jarang diajak bicara. Tugas Anda membutuhkan informasi yang hanya beredar di lingkaran itu. Sikap Anda adalah…",
    "options": [
      "Mengeluh ke atasan dan meminta kelompok itu dibubarkan.",
      "Bekerja sendirian tanpa informasi itu dan membiarkan hasil kerja Anda seadanya.",
      "Mendekati anggota kelompok itu satu per satu secara sopan dan tulus, menunjukkan kesediaan membantu pekerjaan mereka, menanyakan hal-hal yang belum Anda pahami dengan rendah hati, dan secara bertahap membangun kepercayaan sampai Anda dilibatkan dalam arus informasi tim.",
      "Menyusup ke grup percakapan mereka tanpa izin untuk membaca informasinya.",
      "Membentuk kelompok tandingan sendiri bersama pendatang baru lainnya."
    ],
    "k": "C",
    exp: "Mendekati anggota kelompok tertutup satu per satu secara sopan, menunjukkan kesediaan membantu, dan bertanya dengan rendah hati sampai kepercayaan terbangun adalah yang terbaik karena masuk ke jejaring yang sudah terbentuk membutuhkan kesabaran dan ketulusan, bukan keluhan atau penyusupan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 3,
      "B": 2,
      "C": 5,
      "D": 1,
      "E": 4
    }
  },
  {
    "id": 81,
    "code": "TO-TKP-16",
    "sec": "TKP",
    "secNo": 16,
    "cat": "Jejaring Kerja",
    "type": "Mitra eksternal dengan konflik kepentingan halus",
    "q": "Sebuah perusahaan menawarkan kerja sama pelatihan gratis bagi pegawai kantor Anda, lengkap dengan narasumber dan tempat. Namun di tengah pembicaraan Anda menyadari perusahaan itu sedang mengikuti tender pengadaan di kantor Anda, dan pelatihan itu bisa ditafsirkan sebagai upaya mendekati panitia tender. Menolak mentah-mentah akan menghilangkan manfaat pelatihan, menerimanya begitu saja berisiko merusak netralitas. Sikap Anda adalah…",
    "options": [
      "Menerima pelatihan itu karena gratis dan bermanfaat, tanpa memedulikan tender yang sedang berjalan.",
      "Menangguhkan keputusan, menyampaikan secara terbuka adanya potensi konflik kepentingan karena tender sedang berjalan, mengusulkan agar pelatihan itu ditunda sampai tender selesai atau dialihkan ke penyedia lain yang tidak terlibat tender, dan mencatat pertimbangan itu secara resmi.",
      "Menolaknya secara diam-diam tanpa penjelasan agar perusahaan itu tidak tersinggung.",
      "Menerima pelatihan itu tetapi merahasiakannya dari panitia tender.",
      "Menerima pelatihan itu dengan syarat perusahaan tersebut mengundurkan diri dari tender."
    ],
    "k": "B",
    exp: "Menangguhkan keputusan, menyampaikan secara terbuka adanya potensi konflik kepentingan karena perusahaan itu sedang mengikuti tender, dan mengusulkan pelatihan ditunda atau dialihkan ke penyedia lain adalah yang terbaik karena menjaga netralitas pengadaan lebih penting daripada manfaat pelatihan gratis.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 5,
      "C": 3,
      "D": 1,
      "E": 4
    }
  },
  {
    "id": 82,
    "code": "TO-TKP-17",
    "sec": "TKP",
    "secNo": 17,
    "cat": "Sosial Budaya",
    "type": "Hari pantang adat berbenturan dengan tenggat layanan",
    "q": "Di daerah penempatan Anda, masyarakat memegang hari pantang adat — pada hari itu warga tidak boleh mengurus surat atau bepergian jauh — yang tahun ini jatuh tepat pada hari terakhir pengumpulan berkas bantuan sosial. Banyak warga yang baru mengetahui tenggat itu dan panik, sementara sebagian tokoh adat bersikeras hari pantang tidak boleh dilanggar, dan sebagian warga lain justru meminta pengecualian. Sikap Anda adalah…",
    "options": [
      "Memaksakan loket tetap buka penuh pada hari pantang itu dan mengabaikan adat setempat.",
      "Menghormati hari pantang itu, berkoordinasi dengan tokoh adat dan pimpinan untuk memperpanjang tenggat pengumpulan bagi warga yang terdampak, mengumumkan perpanjangan itu jauh-jauh hari lewat pengumuman desa, dan tetap membuka layanan darurat terbatas bagi kasus yang benar-benar tidak bisa ditunda.",
      "Menutup loket pada hari itu tanpa pemberitahuan dan membiarkan warga yang terlambat kehilangan bantuan.",
      "Meminta warga melanggar hari pantang itu secara diam-diam di malam hari agar tidak ketahuan tokoh adat.",
      "Memindahkan tenggat itu tanpa berkoordinasi dengan siapa pun dan tanpa mengumumkan alasannya."
    ],
    "k": "B",
    exp: "Menghormati hari pantang adat, berkoordinasi dengan tokoh adat dan pimpinan untuk memperpanjang tenggat, mengumumkannya jauh-jauh hari, dan tetap membuka layanan darurat terbatas adalah yang terbaik karena menghormati budaya setempat sekaligus memastikan warga tidak kehilangan hak atas bantuan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 5,
      "C": 1,
      "D": 3,
      "E": 4
    }
  },
  {
    "id": 83,
    "code": "TO-TKP-18",
    "sec": "TKP",
    "secNo": 18,
    "cat": "Sosial Budaya",
    "type": "Pendatang dan warga asli berebut fasilitas umum",
    "q": "Sebuah balai warga yang baru direnovasi dengan dana pemerintah menjadi rebutan: warga asli mengklaim balai itu milik leluhur mereka sehingga merekalah yang berhak mengatur jadwalnya, sedangkan warga pendatang yang sudah puluhan tahun tinggal di sana merasa mereka juga berhak memakainya karena ikut membayar pajak dan ikut merawatnya. Ketegangan mulai muncul di pertemuan warga. Sikap Anda sebagai perangkat kelurahan yang hadir adalah…",
    "options": [
      "Menyerahkan balai itu sepenuhnya kepada warga asli karena merekalah pemilik sejarahnya.",
      "Memfasilitasi musyawarah dengan menegaskan balai itu fasilitas umum milik bersama, mengajak kedua kelompok menyusun jadwal pakai yang adil dan bergiliran, serta membentuk pengurus bersama dari kedua kelompok agar tidak ada yang merasa disingkirkan.",
      "Membiarkan kedua kelompok berebut sendiri sampai salah satu mengalah.",
      "Menutup balai itu untuk sementara waktu tanpa batas agar tidak ada yang memakainya.",
      "Memberikan balai itu kepada kelompok yang datang lebih dulu dalam pertemuan tersebut."
    ],
    "k": "B",
    exp: "Memfasilitasi musyawarah dengan menegaskan balai warga adalah fasilitas umum milik bersama, menyusun jadwal pakai yang adil dan bergiliran, serta membentuk pengurus bersama dari kedua kelompok adalah yang terbaik karena menyelesaikan perebutan fasilitas lewat keadilan dan keterlibatan semua pihak.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 3,
      "B": 5,
      "C": 1,
      "D": 2,
      "E": 4
    }
  },
  {
    "id": 84,
    "code": "TO-TKP-19",
    "sec": "TKP",
    "secNo": 19,
    "cat": "Sosial Budaya",
    "type": "Gotong royong yang ditolak sebagian warga",
    "q": "Warga sepakat bergotong royong memperbaiki jalan desa yang rusak parah, dengan iuran tenaga dan dana dari setiap keluarga. Namun tiga keluarga menolak ikut dengan alasan mereka jarang melewati jalan itu karena bekerja di kota, dan mereka merasa iuran itu tidak adil. Keluarga lain mulai marah dan mengancam akan mengucilkan ketiga keluarga itu dari kegiatan desa. Sikap Anda sebagai perangkat desa adalah…",
    "options": [
      "Mendukung pengucilan itu agar ketiga keluarga itu jera dan mau ikut.",
      "Membebaskan ketiga keluarga itu dari segala iuran tanpa diskusi, agar tidak ada konflik.",
      "Memaksa ketiga keluarga itu membayar iuran penuh dengan ancaman denda desa.",
      "Membatalkan gotong royong itu karena tidak semua warga sepakat.",
      "Menemui ketiga keluarga itu secara pribadi untuk mendengarkan keberatan mereka, menjelaskan bahwa jalan itu juga dipakai anak-anak mereka saat pulang dan ambulans saat darurat, menawarkan bentuk kontribusi lain yang sesuai kemampuan mereka, lalu menyampaikan hasilnya dalam musyawarah agar warga lain memahami dan tidak ada yang dikucilkan."
    ],
    "k": "E",
    exp: "Menemui tiga keluarga penolak secara pribadi untuk mendengarkan keberatan mereka, menjelaskan manfaat jalan itu bagi anak-anak dan ambulans, dan menawarkan bentuk kontribusi lain sesuai kemampuan adalah yang terbaik karena gotong royong harus dibangun lewat pengertian, bukan paksaan atau pengucilan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 1,
      "B": 3,
      "C": 2,
      "D": 4,
      "E": 5
    }
  },
  {
    "id": 85,
    "code": "TO-TKP-20",
    "sec": "TKP",
    "secNo": 20,
    "cat": "Sosial Budaya",
    "type": "Salah paham antargenerasi di tim pelayanan",
    "q": "Di tim Anda, pegawai senior terbiasa menyelesaikan masalah warga dengan musyawarah tatap muka yang lama, sementara pegawai muda ingin semua diselesaikan cepat lewat pesan singkat dan formulir daring. Keduanya saling menganggap cara yang lain ketinggalan zaman atau tidak sopan, dan warga mulai merasakan pelayanan menjadi tidak konsisten — kadang sangat lama, kadang terasa dingin dan terburu-buru. Sikap Anda sebagai anggota tim adalah…",
    "options": [
      "Mengusulkan pembagian yang saling melengkapi: urusan yang butuh penjelasan dan empati diselesaikan tatap muka seperti cara senior, sedangkan urusan rutin yang sederhana dipercepat lewat kanal digital seperti cara pegawai muda, lalu menyepakati standar itu bersama agar warga mendapat pelayanan yang konsisten.",
      "Memihak cara pegawai muda karena zaman sudah berubah dan kecepatan adalah segalanya.",
      "Memihak cara pegawai senior karena musyawarah adalah budaya yang tidak boleh ditinggalkan.",
      "Membiarkan masing-masing bekerja dengan caranya sendiri tanpa standar bersama.",
      "Meminta pimpinan melarang salah satu cara itu dipakai di kantor."
    ],
    "k": "A",
    exp: "Mengusulkan pembagian yang saling melengkapi — urusan yang butuh penjelasan dan empati diselesaikan tatap muka seperti cara senior, urusan rutin dipercepat lewat kanal digital seperti cara pegawai muda — lalu menyepakati standar bersama adalah yang terbaik karena menggabungkan kelebihan kedua generasi membuat pelayanan konsisten bagi warga.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 5,
      "B": 2,
      "C": 3,
      "D": 4,
      "E": 1
    }
  },
  {
    "id": 86,
    "code": "TO-TKP-21",
    "sec": "TKP",
    "secNo": 21,
    "cat": "Sosial Budaya",
    "type": "Tradisi setempat vs efisiensi kerja atasan baru",
    "q": "Atasan baru Anda ingin menghapus tradisi makan bersama setiap Jumat siang di kantor karena dianggap membuang waktu kerja. Padahal tradisi itu selama ini menjadi satu-satunya momen pegawai dari berbagai latar belakang daerah saling mengenal, berbagi kabar keluarga, dan menyelesaikan kesalahpahaman kecil sebelum membesar. Beberapa pegawai sudah menyampaikan keberatan, tetapi atasan bersikeras pada efisiensi. Sikap Anda adalah…",
    "options": [
      "Mendukung atasan sepenuhnya dan mengajak rekan lain berhenti mengadakan makan bersama itu.",
      "Mengadakan makan bersama itu secara sembunyi-sembunyi di luar kantor agar atasan tidak tahu.",
      "Mengabaikan perintah atasan dan tetap mengadakan tradisi itu seperti biasa.",
      "Meminta rekan-rekan menandatangani petisi menolak kebijakan atasan itu.",
      "Mengajukan usulan secara sopan kepada atasan: tradisi itu dipersingkat dan dijadwalkan dengan jelas agar tidak mengganggu jam layanan, sambil menjelaskan manfaatnya bagi kekompakan tim lintas budaya yang sulit diukur dari jam kerja semata, dan meminta atasan menilai dari hasil kerja tim selama sebulan ke depan."
    ],
    "k": "E",
    exp: "Mengajukan usulan sopan kepada atasan agar tradisi makan bersama dipersingkat dan dijadwalkan jelas, sambil menjelaskan manfaatnya bagi kekompakan tim lintas budaya, adalah yang terbaik karena tradisi yang mempererat tim bisa dipertahankan tanpa mengorbankan jam layanan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 3,
      "B": 2,
      "C": 1,
      "D": 4,
      "E": 5
    }
  },
  {
    "id": 87,
    "code": "TO-TKP-22",
    "sec": "TKP",
    "secNo": 22,
    "cat": "Sosial Budaya",
    "type": "Kegiatan keagamaan di fasilitas umum saat jam layanan",
    "q": "Sekelompok warga meminta izin memakai aula kantor untuk pengajian rutin setiap Rabu pagi, tepat pada jam layanan tersibuk. Kelompok warga lain yang berbeda keyakinan keberatan karena aula itu fasilitas umum dan mereka khawatir nantinya kelompok lain sulit mendapat izin yang sama. Keduanya sama-sama warga yang berhak atas fasilitas umum. Sikap Anda adalah…",
    "options": [
      "Memberikan izin itu karena kelompok pertama yang meminta lebih dulu.",
      "Menolak semua kegiatan keagamaan di aula kantor agar tidak ada yang tersinggung.",
      "Memberikan izin itu secara diam-diam tanpa memberi tahu kelompok yang keberatan.",
      "Meminta kedua kelompok menyelesaikan sendiri di luar kantor tanpa keterlibatan Anda.",
      "Menjelaskan bahwa aula adalah fasilitas umum yang terbuka bagi semua kelompok secara adil, menawarkan jadwal di luar jam layanan tersibuk dengan aturan pakai yang sama bagi semua kelompok, dan mencatat kesepakatan itu secara tertulis agar tidak ada kelompok yang merasa diistimewakan atau disingkirkan."
    ],
    "k": "E",
    exp: "Menjelaskan aula adalah fasilitas umum yang terbuka bagi semua kelompok secara adil, menawarkan jadwal di luar jam layanan tersibuk dengan aturan pakai yang sama, dan mencatat kesepakatan secara tertulis adalah yang terbaik karena fasilitas umum harus bisa dipakai semua keyakinan tanpa ada yang diistimewakan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 3,
      "B": 2,
      "C": 1,
      "D": 4,
      "E": 5
    }
  },
  {
    "id": 88,
    "code": "TO-TKP-23",
    "sec": "TKP",
    "secNo": 23,
    "cat": "Sosial Budaya",
    "type": "Pendatang muda dan norma setempat",
    "q": "Sekelompok anak muda pendatang yang baru bekerja di daerah Anda sering berkumpul hingga larut malam di depan rumah kontrakan mereka sambil memutar musik keras. Warga setempat menganggap kebiasaan itu melanggar norma kesopanan desa dan mulai membicarakannya dengan nada kesal, sementara anak-anak muda itu merasa tidak ada aturan tertulis yang mereka langgar dan menganggap warga terlalu ikut campur. Sikap Anda sebagai perangkat kelurahan yang diminta menengahi adalah…",
    "options": [
      "Memihak warga setempat dan mengusir anak-anak muda itu dari kontrakan mereka.",
      "Memihak anak-anak muda itu dan meminta warga berhenti ikut campur karena tidak ada aturan tertulis.",
      "Membuat aturan tertulis yang melarang semua kegiatan berkumpul setelah pukul delapan malam bagi semua warga.",
      "Mempertemukan kedua belah pihak dalam suasana santai, menjelaskan norma setempat dengan cara yang tidak menghakimi, mendengarkan alasan anak-anak muda itu, lalu menyepakati batas waktu berkumpul dan volume suara yang disetujui bersama, dengan kesepakatan bahwa warga akan menegur secara baik-baik bila dilanggar.",
      "Membiarkan ketegangan itu berlarut sampai salah satu pihak pindah sendiri."
    ],
    "k": "D",
    exp: "Mempertemukan kedua belah pihak dalam suasana santai, menjelaskan norma setempat tanpa menghakimi, mendengarkan alasan anak muda pendatang, lalu menyepakati batas waktu dan volume suara bersama adalah yang terbaik karena mediasi yang saling memahami lebih efektif daripada memihak salah satu pihak atau membuat larangan sepihak.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 1,
      "B": 2,
      "C": 4,
      "D": 5,
      "E": 3
    }
  },
  {
    "id": 89,
    "code": "TO-TKP-24",
    "sec": "TKP",
    "secNo": 24,
    "cat": "Adaptasi TIK",
    "type": "Warga lanjut usia dan antrean daring wajib",
    "q": "Kantor Anda baru saja mewajibkan semua pendaftaran lewat aplikasi, tanpa loket manual sama sekali. Seorang nenek berusia 78 tahun datang dengan surat rujukan rumah sakit yang harus diurus hari itu juga, tetapi ia tidak punya ponsel pintar dan anaknya sedang merantau. Petugas keamanan menyarankannya pulang saja dan meminta tolong tetangga. Sikap Anda adalah…",
    "options": [
      "Membantunya mendaftar lewat perangkat kantor dengan pendampingan, menjelaskan setiap langkah dengan bahasa sederhana, menyelesaikan urusannya hari itu, dan mengusulkan ke pimpinan agar loket bantuan manual tetap tersedia bagi warga lanjut usia dan warga tanpa gawai.",
      "Menyuruhnya pulang dan meminta tolong tetangga yang punya ponsel pintar.",
      "Mendaftarkannya lewat aplikasi memakai akun petugas tanpa menjelaskan apa pun kepadanya.",
      "Menolak melayaninya karena aturan sudah jelas: semua pendaftaran lewat aplikasi.",
      "Mendaftarkannya tetapi memintanya menandatangani persetujuan tanpa ia pahami isinya."
    ],
    "k": "A",
    exp: "Membantu nenek berusia 78 tahun mendaftar lewat perangkat kantor dengan pendampingan dan penjelasan sederhana, menyelesaikan urusannya hari itu, serta mengusulkan loket bantuan manual tetap tersedia adalah yang terbaik karena teknologi harus membantu warga lanjut usia, bukan menjadi penghalang layanan yang mendesak.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 5,
      "B": 3,
      "C": 4,
      "D": 1,
      "E": 2
    }
  },
  {
    "id": 90,
    "code": "TO-TKP-25",
    "sec": "TKP",
    "secNo": 25,
    "cat": "Adaptasi TIK",
    "type": "Data warga disebar di grup percakapan pribadi",
    "q": "Anda menemukan rekan satu tim membagikan foto KTP seorang warga ke grup percakapan pribadi pegawai untuk meminta bantuan membaca tulisan yang buram. Foto itu kini sudah diteruskan ke luar grup oleh seseorang yang tidak Anda kenal, dan warga itu belum tahu datanya tersebar. Rekan Anda berkata itu hal biasa dan meminta Anda tidak membesar-besarkan. Sikap Anda adalah…",
    "options": [
      "Mendiamkannya karena rekan Anda sudah meminta dan foto itu sudah telanjur tersebar.",
      "Langsung melaporkan rekan Anda ke pimpinan tanpa berbicara dengannya terlebih dahulu.",
      "Menegur rekan Anda secara pribadi agar tidak mengulangi, meminta semua anggota grup menghapus foto itu, memberitahu warga yang bersangkutan dengan jujur tentang apa yang terjadi, dan mengusulkan aturan tertulis bahwa dokumen warga hanya boleh dibagikan lewat kanal resmi yang aman.",
      "Meminta rekan Anda menghapus foto itu dari ponselnya saja, tanpa memberi tahu warga atau anggota grup lain.",
      "Menyebarkan foto itu juga ke grup lain untuk meminta bantuan membaca tulisan yang buram."
    ],
    "k": "C",
    exp: "Menegur rekan secara pribadi, meminta semua anggota grup menghapus foto KTP warga itu, memberitahu warga yang bersangkutan dengan jujur, dan mengusulkan aturan tertulis soal dokumen warga adalah yang terbaik karena kebocoran data pribadi harus dihentikan, korban diberitahu, dan dicegah terulang lewat aturan yang jelas.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 1,
      "B": 4,
      "C": 5,
      "D": 3,
      "E": 2
    }
  },
  {
    "id": 91,
    "code": "TO-TKP-26",
    "sec": "TKP",
    "secNo": 26,
    "cat": "Adaptasi TIK",
    "type": "Hoaks layanan viral di grup warga",
    "q": "Di grup percakapan warga beredar pesan berantai yang menyatakan kantor Anda memungut biaya jutaan rupiah untuk mengurus KTP, lengkap dengan tangkapan layar yang ternyata hasil suntingan. Pesan itu sudah diteruskan ratusan kali, warga mulai takut datang ke kantor, dan beberapa warga menuduh petugas di media sosial. Atasan Anda meminta Anda menangani hal ini. Sikap Anda adalah…",
    "options": [
      "Menyusun klarifikasi resmi yang tenang dan berbasis bukti — tarif resmi, tangkapan layar asli, dan alur layanan yang benar — menyebarkannya lewat kanal resmi kantor dan grup warga, membuka layanan tanya jawab bagi warga yang ragu, dan melaporkan akun penyebar hoaks itu melalui jalur resmi.",
      "Membalas pesan itu dengan makian dan menuduh penyebar pertama sebagai penipu.",
      "Mengabaikannya karena warga yang cerdas pasti tahu itu hoaks.",
      "Meminta warga menghapus pesan itu tanpa memberikan klarifikasi apa pun.",
      "Mengumumkan bahwa semua layanan KTP digratiskan untuk sementara agar warga kembali percaya."
    ],
    "k": "A",
    exp: "Menyusun klarifikasi resmi yang tenang dan berbasis bukti — tarif resmi, tangkapan layar asli, dan alur layanan yang benar — lalu menyebarkannya lewat kanal resmi dan membuka layanan tanya jawab adalah yang terbaik karena hoaks hanya bisa dilawan dengan fakta yang mudah dicek warga.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 5,
      "B": 1,
      "C": 2,
      "D": 3,
      "E": 4
    }
  },
  {
    "id": 92,
    "code": "TO-TKP-27",
    "sec": "TKP",
    "secNo": 27,
    "cat": "Adaptasi TIK",
    "type": "Chatbot layanan memberi jawaban salah",
    "q": "Kantor Anda meluncurkan chatbot layanan yang menjawab pertanyaan warga secara otomatis. Seorang warga mengikuti jawaban chatbot itu — yang ternyata keliru tentang syarat dokumen — sehingga ia datang jauh-jauh dengan berkas yang salah dan urusannya tertunda. Warga itu marah dan menuntut pertanggungjawaban, sementara pengembang chatbot berkata kesalahan itu di luar kendali petugas loket. Sikap Anda adalah…",
    "options": [
      "Menyalahkan warga itu karena terlalu percaya pada mesin dan tidak memeriksa ke petugas manusia.",
      "Meminta warga itu menunggu sampai chatbot diperbaiki, tanpa membantu urusannya hari itu.",
      "Menonaktifkan chatbot itu secara sepihak tanpa persetujuan atasan.",
      "Meminta maaf, membantu warga itu melengkapi berkas yang benar hari itu juga agar tidak perlu pulang-pergi lagi, mencatat kesalahan chatbot itu, dan melaporkannya ke tim pengembang beserta usulan perbaikan jawaban agar kesalahan yang sama tidak terulang pada warga lain.",
      "Memberi warga itu jawaban yang benar tetapi menyuruhnya pulang dan kembali besok dengan berkas lengkap."
    ],
    "k": "D",
    exp: "Meminta maaf, membantu warga melengkapi berkas yang benar hari itu juga, mencatat kesalahan chatbot, dan melaporkannya ke tim pengembang beserta usulan perbaikan adalah yang terbaik karena warga tidak boleh menanggung akibat kesalahan sistem, dan kesalahan itu harus diperbaiki agar tidak terulang.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 1,
      "B": 2,
      "C": 3,
      "D": 5,
      "E": 4
    }
  },
  {
    "id": 93,
    "code": "TO-TKP-28",
    "sec": "TKP",
    "secNo": 28,
    "cat": "Adaptasi TIK",
    "type": "Rekan senior menolak aplikasi baru",
    "q": "Kantor mewajibkan penggunaan aplikasi baru untuk pencatatan layanan, tetapi seorang rekan senior menolak memakainya karena merasa cara lama dengan buku tulis lebih bisa dipercaya. Akibatnya, semua pencatatan bagiannya menumpuk ke Anda, dan data layanan menjadi tidak sinkron. Rekan itu berkata ia akan pensiun dua tahun lagi sehingga tidak perlu belajar sistem baru. Sikap Anda adalah…",
    "options": [
      "Menawarkan pendampingan singkat yang menghormati pengalamannya — menunjukkan bahwa aplikasi itu hanya memindahkan cara lamanya ke bentuk digital, mendampinginya mengisi beberapa entri pertama sampai ia percaya diri, dan menyepakati pembagian tugas sementara selama masa belajarnya.",
      "Mengerjakan semua pencatatannya diam-diam agar tidak ada konflik, walau beban Anda makin berat.",
      "Melaporkan penolakannya ke atasan dan meminta ia diberi sanksi.",
      "Membiarkan datanya tidak tercatat dan membiarkan laporan menjadi tidak sinkron.",
      "Mengejeknya di depan rekan lain agar ia malu dan mau belajar."
    ],
    "k": "A",
    exp: "Menawarkan pendampingan singkat yang menghormati pengalaman rekan senior — menunjukkan aplikasi itu hanya memindahkan cara lamanya ke bentuk digital dan mendampinginya mengisi entri pertama sampai percaya diri — adalah yang terbaik karena adaptasi teknologi berhasil lewat pendampingan yang menghargai, bukan paksaan atau ejekan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 5,
      "B": 3,
      "C": 4,
      "D": 1,
      "E": 2
    }
  },
  {
    "id": 94,
    "code": "TO-TKP-29",
    "sec": "TKP",
    "secNo": 29,
    "cat": "Adaptasi TIK",
    "type": "Kata sandi bersama dan kebocoran data",
    "q": "Demi kepraktisan, seluruh tim Anda memakai satu kata sandi bersama untuk masuk ke sistem layanan, dan kata sandi itu juga diketahui mantan pegawai yang sudah pindah. Suatu pagi Anda menemukan ada perubahan data warga yang tidak jelas siapa pelakunya, dan tidak ada jejak pengguna karena semua orang memakai akun yang sama. Sikap Anda adalah…",
    "options": [
      "Mengganti kata sandi bersama itu dengan kata sandi baru yang juga dibagikan ke seluruh tim.",
      "Mengusulkan ke atasan agar setiap pegawai memakai akun dan kata sandi masing-masing dengan pencatatan jejak pengguna, menonaktifkan akses mantan pegawai, menelusuri perubahan data yang mencurigakan itu bersama tim keamanan sistem, dan memberitahu warga yang datanya terdampak bila diperlukan.",
      "Membiarkannya karena selama ini tidak pernah ada masalah besar.",
      "Menuduh mantan pegawai itu sebagai pelaku tanpa bukti dan menyebarkan tuduhan itu.",
      "Meminta seluruh tim mencatat setiap pemakaian sistem dalam buku log harian agar ada jejak pengguna, sambil menunggu keputusan atasan tentang akun masing-masing."
    ],
    "k": "B",
    exp: "Mengusulkan setiap pegawai memakai akun dan kata sandi masing-masing dengan pencatatan jejak pengguna, menonaktifkan akses mantan pegawai, dan menelusuri perubahan data mencurigakan bersama tim keamanan sistem adalah yang terbaik karena keamanan data membutuhkan akuntabilitas tiap pengguna, bukan kata sandi bersama yang menghilangkan jejak.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 3,
      "B": 5,
      "C": 1,
      "D": 2,
      "E": 4
    }
  },
  {
    "id": 95,
    "code": "TO-TKP-30",
    "sec": "TKP",
    "secNo": 30,
    "cat": "Adaptasi TIK",
    "type": "Warga menghubungi lewat akun pribadi di luar jam kerja",
    "q": "Seorang warga yang Anda layani minggu lalu kini mengirim pesan ke akun media sosial pribadi Anda hampir setiap malam, meminta agar berkasnya dipercepat dan menanyakan hal-hal yang sebenarnya bisa ditanyakan lewat kanal resmi kantor. Anda merasa terganggu, tetapi Anda juga khawatir bila tidak membalas, warga itu akan menilai pelayanan kantor buruk. Sikap Anda adalah…",
    "options": [
      "Membalas semua pesannya setiap malam agar ia puas, walau mengganggu waktu pribadi Anda.",
      "Memblokir akunnya tanpa penjelasan apa pun.",
      "Mempercepat berkasnya lewat pesan pribadi agar ia berhenti menghubungi Anda.",
      "Membalas sekali dengan sopan: menjelaskan bahwa urusan layanan sebaiknya lewat kanal resmi kantor agar tercatat dan bisa ditangani siapa pun, memberikan nomor kanal resmi dan jam layanannya, lalu tidak lagi membalas urusan dinas lewat akun pribadi sambil tetap melayani urusannya dengan baik lewat jalur resmi.",
      "Mengabaikan semua pesannya tanpa penjelasan dan berharap ia berhenti sendiri."
    ],
    "k": "D",
    exp: "Membalas sekali dengan sopan bahwa urusan layanan sebaiknya lewat kanal resmi kantor agar tercatat dan bisa ditangani siapa pun, lalu memberikan nomor kanal resmi dan jam layanannya, adalah yang terbaik karena menjaga batas profesional antara akun pribadi dan tugas dinas tanpa mengabaikan warga.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 4,
      "B": 2,
      "C": 1,
      "D": 5,
      "E": 3
    }
  },
  {
    "id": 96,
    "code": "TO-TKP-31",
    "sec": "TKP",
    "secNo": 31,
    "cat": "Adaptasi TIK",
    "type": "Menjangkau warga di daerah tanpa sinyal",
    "q": "Anda ditugaskan mensosialisasikan layanan daring baru ke desa-desa di wilayah Anda, tetapi sebagian besar desa itu tidak memiliki sinyal internet yang stabil dan banyak warganya tidak punya gawai. Atasan Anda tetap meminta sosialisasi itu selesai bulan ini dengan indikator jumlah warga yang mendaftar lewat aplikasi. Sikap Anda adalah…",
    "options": [
      "Melaporkan bahwa sosialisasi itu mustahil dan membatalkan tugas tanpa alternatif.",
      "Memalsukan data pendaftaran agar indikator tercapai.",
      "Memaksa warga membeli gawai dan paket data agar bisa mendaftar.",
      "Menyusun sosialisasi hibrida: memakai radio komunitas dan pertemuan desa untuk menjelaskan layanan itu, membawa perangkat dan jaringan portabel saat kunjungan agar warga bisa mencoba mendaftar langsung dengan pendampingan, dan melaporkan secara jujur kepada atasan bahwa indikator pendaftaran perlu disesuaikan dengan kondisi sinyal di lapangan.",
      "Hanya mensosialisasikan ke desa yang sudah ada sinyalnya dan mengabaikan desa tanpa sinyal."
    ],
    "k": "D",
    exp: "Menyusun sosialisasi hibrida lewat radio komunitas dan pertemuan desa, membawa perangkat dan jaringan portabel agar warga bisa mencoba mendaftar dengan pendampingan, serta melaporkan secara jujur bahwa indikator perlu disesuaikan dengan kondisi sinyal adalah yang terbaik karena layanan digital harus menjangkau desa tanpa sinyal tanpa memalsukan data.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 1,
      "C": 3,
      "D": 5,
      "E": 4
    }
  },
  {
    "id": 97,
    "code": "TO-TKP-32",
    "sec": "TKP",
    "secNo": 32,
    "cat": "Profesionalisme",
    "type": "Atasan memerintahkan percepatan berkas meragukan",
    "q": "Atasan Anda memerintahkan Anda mempercepat penerbitan sebuah izin usaha, padahal Anda menemukan satu dokumen pendukungnya tampak dipalsukan — stempelnya berbeda dari stempel asli yang biasa Anda lihat. Atasan berkata ia sudah mengenal pemilik usaha itu dan menjamin tidak ada masalah, serta tenggat penerbitan itu sudah dijanjikan ke pimpinan yang lebih tinggi. Sikap Anda adalah…",
    "options": [
      "Menyampaikan temuan itu secara tertulis dan sopan kepada atasan beserta bukti perbandingan stempelnya, meminta verifikasi ke instansi penerbit dokumen itu sebelum izin diterbitkan, dan bila atasan tetap memaksa, menyampaikan keberatan resmi melalui jalur yang berlaku.",
      "Mempercepat izin itu seperti perintah atasan, karena tanggung jawab ada pada atasan yang memerintah.",
      "Menolak perintah itu secara terbuka di depan rekan-rekan dan menuduh atasan terlibat pemalsuan.",
      "Menunda penerbitan itu tanpa penjelasan dan membiarkan tenggat lewat begitu saja.",
      "Menyampaikan temuan itu secara lisan kepada atasan dan menunggu perintah lanjutannya, tanpa menyertakan bukti tertulis."
    ],
    "k": "A",
    exp: "Menyampaikan temuan dokumen yang tampak dipalsukan secara tertulis dan sopan kepada atasan beserta bukti perbandingan stempel, meminta verifikasi ke instansi penerbit sebelum izin diterbitkan, adalah yang terbaik karena profesionalisme berarti menolak menerbitkan izin yang meragukan meski diperintah atasan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 5,
      "B": 3,
      "C": 2,
      "D": 1,
      "E": 4
    }
  },
  {
    "id": 98,
    "code": "TO-TKP-33",
    "sec": "TKP",
    "secNo": 33,
    "cat": "Profesionalisme",
    "type": "Rekan menyalahgunakan jam kerja, Anda diminta menutupi",
    "q": "Seorang rekan dekat Anda berulang kali meninggalkan kantor berjam-jam pada jam kerja untuk urusan pribadi, dan ia meminta Anda menutupi kehadirannya bila atasan menanyakan. Anda tahu beban tugasnya selama ini diam-diam dikerjakan rekan lain, dan atasan mulai curiga karena target tim tidak tercapai. Sikap Anda adalah…",
    "options": [
      "Menutupi kehadirannya seperti yang ia minta, karena ia rekan dekat Anda.",
      "Mengingatkan rekan itu secara pribadi bahwa kebiasaannya membebani tim dan merugikan target bersama, memintanya memperbaiki sendiri dalam waktu yang disepakati, dan menjelaskan bahwa bila tidak berubah, Anda tidak bisa lagi menutupinya dan akan menyampaikan keadaan sebenarnya bila atasan bertanya.",
      "Langsung melaporkannya ke atasan tanpa berbicara dengannya terlebih dahulu.",
      "Mengerjakan tugas-tugasnya diam-diam agar target tim tetap tercapai.",
      "Menyebarkan kebiasaannya itu ke rekan-rekan lain agar ia malu dan berhenti."
    ],
    "k": "B",
    exp: "Mengingatkan rekan secara pribadi bahwa kebiasaannya membebani tim, memintanya memperbaiki sendiri dalam waktu yang disepakati, dan menjelaskan Anda tidak bisa lagi menutupinya bila atasan bertanya adalah yang terbaik karena loyalitas kepada rekan tidak boleh menutupi pelanggaran yang merugikan tim.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 5,
      "C": 4,
      "D": 3,
      "E": 1
    }
  },
  {
    "id": 99,
    "code": "TO-TKP-34",
    "sec": "TKP",
    "secNo": 34,
    "cat": "Profesionalisme",
    "type": "Dua atasan, dua tenggat yang bertabrakan",
    "q": "Pada hari yang sama, dua atasan dari bidang berbeda sama-sama memberi Anda tugas mendesak dengan tenggat sore ini, dan keduanya sama-sama mengklaim tugasnya paling prioritas. Anda hanya sanggup menyelesaikan satu dengan baik sebelum tenggat, sementara menyelesaikan keduanya asal-asalan akan merugikan warga yang dilayani. Sikap Anda adalah…",
    "options": [
      "Menyelesaikan keduanya asal-asalan agar keduanya merasa dilayani.",
      "Memilih tugas dari atasan yang pangkatnya lebih tinggi tanpa memberi tahu atasan yang lain.",
      "Mengerjakan tugas yang paling mudah dulu dan menunda yang sulit tanpa memberi tahu siapa pun.",
      "Mengerjakan tugas yang tenggat eksternalnya paling mengikat, lalu segera memberi tahu atasan yang satunya bahwa tugasnya akan selesai menyusul dengan waktu yang jelas.",
      "Menghubungi kedua atasan itu, menjelaskan secara jujur benturan tenggat dan kapasitas Anda, mengusulkan urutan pengerjaan berdasarkan dampaknya bagi warga dan tenggat eksternal yang mengikat, meminta kesepakatan mereka, lalu melaksanakan sesuai kesepakatan itu dan memberi kabar berkala."
    ],
    "k": "E",
    exp: "Menghubungi kedua atasan, menjelaskan secara jujur benturan tenggat dan kapasitas Anda, mengusulkan urutan pengerjaan berdasarkan dampak bagi warga, lalu melaksanakan sesuai kesepakatan adalah yang terbaik karena konflik prioritas harus diselesaikan lewat komunikasi terbuka dengan kedua pemberi tugas, bukan dikerjakan asal-asalan atau diam-diam.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 3,
      "C": 1,
      "D": 4,
      "E": 5
    }
  },
  {
    "id": 100,
    "code": "TO-TKP-35",
    "sec": "TKP",
    "secNo": 35,
    "cat": "Profesionalisme",
    "type": "Kesalahan sendiri dalam dokumen resmi yang sudah terbit",
    "q": "Anda menyadari ada kesalahan ketik pada nomor identitas dalam sebuah surat resmi yang sudah terbit dan sudah diterima warga — kesalahan itu berasal dari Anda sendiri saat menyalin data. Warga itu belum menyadari kesalahan itu, dan memperbaikinya berarti Anda harus mengakui kesalahan Anda di depan atasan serta menerbitkan surat pengganti. Sikap Anda adalah…",
    "options": [
      "Membiarkannya, karena warga itu belum menyadari dan mungkin tidak akan pernah bermasalah.",
      "Memperbaiki data itu diam-diam di arsip tanpa memberi tahu atasan atau warga, agar surat yang sudah terbit tidak perlu diganti.",
      "Segera memberi tahu atasan tentang kesalahan itu, menghubungi warga yang bersangkutan dengan penjelasan yang jujur, menerbitkan surat pengganti yang benar secepatnya, dan mencatat kesalahan itu sebagai bahan perbaikan agar tidak terulang.",
      "Menyalahkan rekan yang memeriksa berkas itu sebelum terbit.",
      "Menghubungi warga yang bersangkutan dan menerbitkan surat pengganti yang benar, tetapi tanpa memberi tahu atasan tentang kesalahan itu."
    ],
    "k": "C",
    exp: "Segera memberi tahu atasan tentang kesalahan ketik Anda, menghubungi warga dengan penjelasan jujur, dan menerbitkan surat pengganti yang benar secepatnya adalah yang terbaik karena mengakui dan memperbaiki kesalahan sendiri melindungi warga dari masalah di kemudian hari.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 3,
      "C": 5,
      "D": 1,
      "E": 4
    }
  },
  {
    "id": 101,
    "code": "TO-TKP-36",
    "sec": "TKP",
    "secNo": 36,
    "cat": "Profesionalisme",
    "type": "Pelatihan penting bentrok dengan tugas yang hanya Anda bisa",
    "q": "Anda mendapat kesempatan mengikuti pelatihan sertifikasi yang sangat penting bagi pengembangan kompetensi Anda, tetapi jadwalnya bentrok dengan tugas mendesak yang hanya Anda yang mampu menyelesaikannya karena Anda satu-satunya yang memahami sistem lama kantor itu. Atasan menyerahkan keputusan kepada Anda. Sikap Anda adalah…",
    "options": [
      "Mengajukan solusi kepada atasan: Anda mengikuti pelatihan itu sambil menyiapkan panduan tertulis dan pendampingan singkat bagi rekan yang akan menggantikan Anda selama pelatihan, serta tetap dapat dihubungi untuk hal yang benar-benar mendesak, sehingga kompetensi Anda bertambah tanpa tugas terbengkalai.",
      "Mengambil pelatihan itu dan membiarkan tugas mendesak itu terbengkalai.",
      "Menolak pelatihan itu tanpa mencoba mencari jalan lain, karena tugas kantor lebih penting.",
      "Mengikuti pelatihan itu tetapi merahasiakannya dari atasan agar tugas itu dialihkan tanpa sepengetahuan Anda.",
      "Mengikuti sebagian materi pelatihan secara daring di luar jam kerja sambil tetap menyelesaikan tugas mendesak itu, walau pemahaman Anda atas pelatihan menjadi tidak penuh."
    ],
    "k": "A",
    exp: "Mengajukan solusi kepada atasan — mengikuti pelatihan sambil menyiapkan panduan tertulis dan pendampingan singkat bagi rekan pengganti, serta tetap dapat dihubungi untuk hal mendesak — adalah yang terbaik karena pengembangan kompetensi dan tugas kantor sama-sama bisa berjalan bila dipersiapkan dengan baik.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 5,
      "B": 2,
      "C": 3,
      "D": 1,
      "E": 4
    }
  },
  {
    "id": 102,
    "code": "TO-TKP-37",
    "sec": "TKP",
    "secNo": 37,
    "cat": "Profesionalisme",
    "type": "Keluarga meminta informasi internal rekrutmen",
    "q": "Seorang anggota keluarga dekat Anda meminta Anda membocorkan jadwal dan materi seleksi rekrutmen pegawai di instansi Anda sebelum diumumkan, dengan alasan ia sudah belajar keras dan hanya butuh sedikit keunggulan. Ia berkata tidak ada yang akan tahu, dan hubungan keluarga Anda bisa renggang bila Anda menolak. Sikap Anda adalah…",
    "options": [
      "Memberikan bocoran itu karena ia keluarga dekat dan sudah belajar keras.",
      "Memberikan sebagian bocoran saja, yaitu jadwalnya, agar hubungan keluarga tetap baik.",
      "Memarahinya dan memutuskan hubungan dengannya karena meminta hal yang tidak pantas.",
      "Menolak dengan tegas tetapi tetap hangat: menjelaskan bahwa seleksi harus adil bagi semua peserta dan membocorkan materi adalah pelanggaran jabatan, lalu membantunya dengan cara yang sah — berbagi materi belajar umum, latihan soal dari sumber terbuka, dan informasi resmi yang sudah diumumkan.",
      "Menyuruhnya bertanya langsung ke panitia seleksi dan berharap panitia yang menolaknya."
    ],
    "k": "D",
    exp: "Menolak dengan tegas tetapi tetap hangat, menjelaskan seleksi harus adil dan membocorkan materi adalah pelanggaran jabatan, lalu membantunya lewat materi belajar umum dan informasi resmi adalah yang terbaik karena integritas rekrutmen tidak boleh dikorbankan demi hubungan keluarga.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 1,
      "B": 2,
      "C": 3,
      "D": 5,
      "E": 4
    }
  },
  {
    "id": 103,
    "code": "TO-TKP-38",
    "sec": "TKP",
    "secNo": 38,
    "cat": "Profesionalisme",
    "type": "Vendor menawarkan uang transport untuk percepatan",
    "q": "Seorang vendor yang sedang mengurus verifikasi pengadaan menawarkan Anda \"uang transport\" agar verifikasi dokumennya dipercepat. Ia berkata semua vendor melakukannya dan uang itu tidak besar, hanya tanda terima kasih. Verifikasi itu sebenarnya memang sudah hampir selesai dan akan selesai besok tanpa percepatan apa pun. Sikap Anda adalah…",
    "options": [
      "Menerima uang itu karena verifikasi itu memang akan selesai besok dan tidak ada yang dirugikan.",
      "Menerima uang itu tetapi tetap memproses verifikasi sesuai antrean agar tidak terlihat istimewa.",
      "Menolak uang itu dengan sopan dan tegas, menjelaskan bahwa verifikasi berjalan sesuai prosedur dan akan selesai besok, lalu mencatat tawaran itu dan melaporkannya kepada atasan sesuai ketentuan tentang gratifikasi.",
      "Menolak uang itu tetapi tidak mencatat atau melaporkannya ke siapa pun.",
      "Meminta vendor itu memberikan uang itu kepada rekan Anda saja agar Anda tidak terlibat langsung."
    ],
    "k": "C",
    exp: "Menolak uang transport dari vendor dengan sopan dan tegas, menjelaskan verifikasi berjalan sesuai prosedur dan akan selesai besok, lalu mencatat tawaran itu dan melaporkannya ke atasan sesuai ketentuan gratifikasi adalah yang terbaik karena gratifikasi sekecil apa pun merusak netralitas pengadaan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 3,
      "C": 5,
      "D": 4,
      "E": 1
    }
  },
  {
    "id": 104,
    "code": "TO-TKP-39",
    "sec": "TKP",
    "secNo": 39,
    "cat": "Anti Radikalisme",
    "type": "Konten radikal halus di grup kantor",
    "q": "Di grup percakapan kantor, seorang rekan mulai sering membagikan meme dan kutipan yang secara halus merendahkan kelompok agama lain dan mempertanyakan kesetiaan mereka pada negara. Belum ada ajakan kekerasan yang terang-terangan, tetapi beberapa pegawai muda mulai ikut membagikan dan suasana grup menjadi tegang. Rekan itu berkata ia hanya bercanda. Sikap Anda adalah…",
    "options": [
      "Membiarkannya karena ia hanya bercanda dan belum ada ajakan kekerasan.",
      "Langsung melaporkannya ke pimpinan dan meminta ia dipecat.",
      "Menegurnya secara pribadi dan tenang, menjelaskan bahwa konten itu merendahkan kelompok lain dan bertentangan dengan nilai persatuan, memintanya berhenti membagikannya, dan bila ia tetap melanjutkan, menyampaikan hal itu ke atasan beserta bukti tangkapan layarnya.",
      "Membalas dengan meme yang merendahkan kelompoknya agar ia merasakan hal yang sama.",
      "Keluar dari grup itu secara diam-diam agar Anda tidak terlibat."
    ],
    "k": "C",
    exp: "Menegur rekan secara pribadi dan tenang, menjelaskan konten itu merendahkan kelompok lain dan bertentangan dengan nilai persatuan, memintanya berhenti membagikannya, dan bila tetap melanjutkan melaporkannya ke atasan beserta bukti adalah yang terbaik karena konten intoleran harus dihentikan sejak dini sebelum menular ke pegawai lain.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 4,
      "C": 5,
      "D": 1,
      "E": 3
    }
  },
  {
    "id": 105,
    "code": "TO-TKP-40",
    "sec": "TKP",
    "secNo": 40,
    "cat": "Anti Radikalisme",
    "type": "Warga meminta fasilitasi kegiatan anti-Pancasila",
    "q": "Sekelompok warga meminta Anda — sebagai perangkat kelurahan — memfasilitasi izin dan tempat untuk sebuah kegiatan yang menurut selebaran dan pembicara yang mereka undang mengusung paham yang menolak Pancasila sebagai dasar negara. Mereka berdalih kegiatan itu hanya diskusi dan dilindungi kebebasan berpendapat, serta mengancam akan menuduh Anda anti-demokrasi bila menolak. Sikap Anda adalah…",
    "options": [
      "Memberikan izin itu karena kebebasan berpendapat dilindungi dan Anda tidak mau dituduh anti-demokrasi.",
      "Memberikan izin itu tetapi meminta mereka tidak menyebut Pancasila dalam kegiatan itu.",
      "Menunda jawaban tanpa batas waktu agar mereka pergi sendiri.",
      "Menolak memfasilitasi kegiatan itu dengan penjelasan yang tegas dan sopan bahwa Pancasila adalah dasar negara yang tidak bisa ditolak, mendokumentasikan selebaran dan rencana kegiatan itu, dan melaporkannya kepada pimpinan serta pihak berwenang sesuai prosedur.",
      "Menyuruh mereka mengurus izin ke instansi lain tanpa penjelasan."
    ],
    "k": "D",
    exp: "Menolak memfasilitasi kegiatan yang menolak Pancasila dengan penjelasan tegas dan sopan, mendokumentasikan selebaran dan rencana kegiatan, lalu melaporkannya kepada pimpinan dan pihak berwenang adalah yang terbaik karena kebebasan berpendapat tidak mencakup kegiatan yang menolak dasar negara.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 3,
      "C": 1,
      "D": 5,
      "E": 4
    }
  },
  {
    "id": 106,
    "code": "TO-TKP-41",
    "sec": "TKP",
    "secNo": 41,
    "cat": "Anti Radikalisme",
    "type": "Keluarga diajak kelompok kajian tertutup",
    "q": "Adik Anda yang baru lulus sekolah mulai mengikuti sebuah kelompok kajian tertutup yang menjanjikan beasiswa dan pekerjaan. Belakangan Anda mendapati materi kajiannya mengajarkan bahwa hukum negara tidak berlaku bagi anggotanya dan bahwa kelompok lain yang berbeda keyakinan adalah musuh. Adik Anda sangat mengagumi pembina kelompok itu dan menolak mendengarkan kritik dari keluarga. Sikap Anda adalah…",
    "options": [
      "Membiarkannya karena ia sudah dewasa dan berhak memilih kelompoknya sendiri.",
      "Memaksanya keluar dari kelompok itu dengan mengancam memutus hubungan keluarga.",
      "Melaporkan kelompok itu ke pihak berwenang tanpa berbicara dulu dengan adik Anda.",
      "Mengajaknya bicara dengan tenang dan penuh empati, mendengarkan apa yang ia cari di kelompok itu — kepastian masa depan dan rasa diterima — menunjukkan dengan bukti isi materi yang bertentangan dengan hukum dan Pancasila, menawarkan alternatif yang sah seperti beasiswa resmi dan komunitas positif, dan bila ia tetap bertahan, melibatkan orang tua serta pihak berwenang bila ada indikasi pelanggaran hukum.",
      "Mengikuti kelompok itu juga agar Anda bisa mengawasinya dari dalam."
    ],
    "k": "D",
    exp: "Mengajak adik bicara dengan tenang dan penuh empati, mendengarkan apa yang ia cari di kelompok itu, menunjukkan bukti materi yang bertentangan dengan hukum dan Pancasila, serta menawarkan alternatif sah seperti beasiswa resmi adalah yang terbaik karena membimbing keluarga keluar dari paham menyimpang membutuhkan pengertian, bukan paksaan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 1,
      "C": 4,
      "D": 5,
      "E": 3
    }
  },
  {
    "id": 107,
    "code": "TO-TKP-42",
    "sec": "TKP",
    "secNo": 42,
    "cat": "Anti Radikalisme",
    "type": "Ujaran kebencian antar kelompok agama di lingkungan kerja",
    "q": "Di lingkungan kerja Anda, dua kelompok pegawai yang berbeda keyakinan mulai saling menyindir di media sosial dengan ujaran yang merendahkan keyakinan masing-masing. Perselisihan itu sudah merembet ke pekerjaan — mereka menolak bekerja dalam satu tim — dan warga yang dilayani mulai merasakan pelayanan menjadi lambat. Pimpinan meminta Anda membantu meredakan situasi ini. Sikap Anda adalah…",
    "options": [
      "Memihak kelompok yang menurut Anda benar dan meminta kelompok lain meminta maaf.",
      "Meminta keduanya menghapus unggahan mereka tanpa membahas akar masalahnya.",
      "Mempertemukan perwakilan kedua kelompok dalam mediasi yang difasilitasi secara netral, menegaskan bahwa perbedaan keyakinan tidak boleh mengganggu pelayanan publik dan kerja sama tim, menyepakati aturan perilaku bersama di tempat kerja, dan melaporkan pola ujaran kebencian itu kepada pimpinan untuk pembinaan lebih lanjut.",
      "Memisahkan kedua kelompok itu ke unit yang berbeda secara permanen agar tidak bertemu lagi.",
      "Membiarkan mereka menyelesaikan sendiri karena itu urusan pribadi, bukan urusan pekerjaan."
    ],
    "k": "C",
    exp: "Mempertemukan perwakilan kedua kelompok dalam mediasi yang difasilitasi secara netral, menegaskan perbedaan keyakinan tidak boleh mengganggu pelayanan publik, dan menyepakati aturan perilaku bersama adalah yang terbaik karena konflik antar kelompok keyakinan di tempat kerja harus diselesaikan lewat dialog yang adil, bukan dengan memihak.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 1,
      "B": 3,
      "C": 5,
      "D": 4,
      "E": 2
    }
  },
  {
    "id": 108,
    "code": "TO-TKP-43",
    "sec": "TKP",
    "secNo": 43,
    "cat": "Anti Radikalisme",
    "type": "Perekrutan lewat gim daring",
    "q": "Anda mengetahui seorang remaja di lingkungan Anda — anak dari rekan kerja Anda — mulai berubah setelah bergabung dengan komunitas gim daring: ia sering menyebut bahwa negara ini harus diganti dengan sistem lain, ia mengagumi tokoh yang menyebarkan paham itu, dan ia mengajak teman-temannya bergabung. Orang tuanya belum menyadari perubahan itu dan menganggap gim hanyalah hiburan. Sikap Anda adalah…",
    "options": [
      "Membiarkannya karena itu hanya permainan dan remaja memang suka memberontak.",
      "Langsung melaporkannya ke pihak berwenang tanpa memberi tahu orang tuanya.",
      "Melarang remaja itu bermain gim sama sekali dan menyita perangkatnya.",
      "Mengajak remaja itu berdebat di media sosial untuk membuktikan pahamnya salah.",
      "Berbicara dengan orang tuanya secara pribadi dan hati-hati, menyampaikan perubahan perilaku yang Anda amati beserta buktinya, mengusulkan agar orang tua lebih terlibat dalam kegiatan daring anaknya dan mengarahkan anak itu ke komunitas gim yang positif, serta mengingatkan bahwa bila ada ajakan kekerasan, hal itu harus dilaporkan ke pihak berwenang."
    ],
    "k": "E",
    exp: "Berbicara dengan orang tua remaja itu secara pribadi dan hati-hati, menyampaikan perubahan perilaku yang Anda amati beserta buktinya, dan mengusulkan orang tua lebih terlibat dalam kegiatan daring anaknya adalah yang terbaik karena perekrutan paham radikal lewat gim harus dicegah sedini mungkin dengan melibatkan keluarga.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 2,
      "B": 4,
      "C": 1,
      "D": 3,
      "E": 5
    }
  },
  {
    "id": 109,
    "code": "TO-TKP-44",
    "sec": "TKP",
    "secNo": 44,
    "cat": "Anti Radikalisme",
    "type": "Tokoh masyarakat berpengaruh menyebarkan paham intoleran",
    "q": "Seorang tokoh masyarakat yang sangat berpengaruh di desa Anda — dan selama ini membantu banyak program pemerintah — mulai menyampaikan dalam ceramahnya bahwa kelompok minoritas tertentu tidak pantas tinggal di desa itu. Ucapannya didengar banyak warga dan mulai memengaruhi sikap mereka terhadap tetangga minoritas tersebut. Anda adalah perangkat desa yang dihormati, tetapi menegur tokoh itu berisiko merusak kerja sama program-program desa. Sikap Anda adalah…",
    "options": [
      "Menemui tokoh itu secara pribadi dengan hormat, menyampaikan dampak ucapannya terhadap kerukunan warga dan program desa, mengingatkan bahwa Pancasila menjamin setiap warga hidup berdampingan, mengusulkan agar ia menyampaikan pesan persatuan dalam ceramah berikutnya, dan bila ia tetap melanjutkan, melaporkan hal itu kepada pimpinan dan pihak berwenang sesuai prosedur.",
      "Mendiamkannya karena jasa-jasanya bagi desa jauh lebih besar daripada ucapannya.",
      "Menyerang tokoh itu di depan umum dan menuduhnya sebagai penyebar paham radikal.",
      "Meminta warga minoritas itu pindah sementara sampai situasi mereda.",
      "Membuat pernyataan tandingan di media sosial tanpa menyebut nama tokoh itu."
    ],
    "k": "A",
    exp: "Menemui tokoh masyarakat itu secara pribadi dengan hormat, menyampaikan dampak ucapannya terhadap kerukunan warga, mengingatkan Pancasila menjamin setiap warga hidup berdampingan, dan mengusulkan ia menyampaikan pesan persatuan dalam ceramah berikutnya adalah yang terbaik karena menegur tokoh berpengaruh secara pribadi menjaga hubungan kerja sama sekaligus menghentikan penyebaran paham intoleran.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 5,
      "B": 2,
      "C": 1,
      "D": 3,
      "E": 4
    }
  },
  {
    "id": 110,
    "code": "TO-TKP-45",
    "sec": "TKP",
    "secNo": 45,
    "cat": "Anti Radikalisme",
    "type": "Rekan menolak bekerja sama karena perbedaan keyakinan",
    "q": "Seorang rekan kerja menolak ditugaskan dalam satu tim dengan rekan lain yang berbeda keyakinan dengannya, dengan alasan keyakinannya melarang bekerja sama dengan orang seperti itu. Penolakan itu menghambat tugas tim yang tenggatnya sudah dekat, dan rekan yang ditolak merasa direndahkan. Rekan yang menolak itu berkata ia tidak membenci siapa pun, hanya menjalankan keyakinannya. Sikap Anda sebagai anggota tim adalah…",
    "options": [
      "Menerima penolakan itu dan mengatur ulang tim agar ia tidak perlu bekerja dengan rekan tersebut.",
      "Memaksa mereka bekerja bersama tanpa membahas apa pun, agar tugas selesai.",
      "Meminta rekan yang ditolak itu yang mengalah dan pindah tim.",
      "Melaporkan rekan yang menolak itu ke pihak berwenang sebagai penyebar paham radikal tanpa pembicaraan apa pun.",
      "Berbicara dengan rekan yang menolak itu secara pribadi dan tenang: menjelaskan bahwa bekerja sama dalam tugas negara tidak berarti menyetujui keyakinan orang lain, bahwa penolakan atas dasar keyakinan merugikan tim dan melanggar nilai persatuan, mengajaknya tetap menjalankan tugas bersama dengan pembagian peran yang jelas, dan bila ia tetap menolak, menyampaikan hal itu kepada atasan untuk pembinaan."
    ],
    "k": "E",
    exp: "Berbicara dengan rekan yang menolak itu secara pribadi dan tenang, menjelaskan bekerja sama dalam tugas negara tidak berarti menyetujui keyakinan orang lain, dan mengajaknya tetap menjalankan tugas bersama dengan pembagian peran yang jelas adalah yang terbaik karena penolakan bekerja sama atas dasar perbedaan keyakinan merugikan tim dan melanggar nilai persatuan.",
    "image": null,
    "boss": null,
    "scores": {
      "A": 3,
      "B": 4,
      "C": 2,
      "D": 1,
      "E": 5
    }
  }
];
});
