// Data soal TWK CPNS 2026 — 300 soal (bank final: 5 level x 30 + 5 bos x 30 soal baru).
// TWK dinilai jawaban benar x 5 (salah/kosong = 0); passing grade 65.
// Bos TWK lulus hanya dengan nilai SEMPURNA 150 (30x5). TWK tanpa gambar
// (image selalu null).
// CATATAN: kunci jawaban ("k") tersimpan di data ini supaya penilaian bisa
// jalan sepenuhnya offline, tetapi TIDAK PERNAH ditampilkan di UI mana pun.
(function (root, factory) {
  var data = factory();
  if (typeof module !== 'undefined' && module.exports) { module.exports = data; }
  else { root.TWK_QUESTIONS = data; }
})(typeof self !== 'undefined' ? self : this, function () {
  return [
  {
    id: 1,
    code: "NAS-01",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang dokter muda mendapat tawaran bekerja di rumah sakit swasta besar di ibu kota dengan gaji tiga kali lipat. Ia menolak tawaran itu dan memilih membuka klinik di kampung halamannya di pedalaman yang kekurangan tenaga medis. Sikap dokter tersebut paling mencerminkan…",
    options: [
      "Kesediaan mengabdi untuk kepentingan bangsa di atas keuntungan pribadi",
      "Ketidakmampuan bersaing di rumah sakit besar",
      "Keinginan menghindari persaingan kerja di kota",
      "Sikap yang merugikan pengembangan kariernya",
      "Ketergantungan pada bantuan pemerintah daerah"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — kesediaan mengabdi untuk kepentingan bangsa di atas keuntungan pribadi — merupakan wujud nasionalisme yang ditanyakan soal.",
      B: "Salah, karena menafsirkan pengorbanan dan pengabdian sebagai kelemahan, padahal sikap itu lahir dari kesadaran berbangsa.",
      C: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh.",
      D: "Salah, karena menilai pengabdian dari sisi kerugian pribadi, padahal nasionalisme mendahulukan kepentingan bangsa di atas keuntungan pribadi.",
      E: "Salah, karena ketergantungan, bukan kemandirian mengabdi kepada bangsa."
    },
    image: null,
    boss: null
  },
  {
    id: 2,
    code: "NAS-02",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang atlet bulu tangkis Indonesia ditawari pindah kewarganegaraan oleh negara lain dengan iming-iming fasilitas latihan kelas dunia dan bonus besar. Ia menolak tawaran tersebut dan tetap membela Indonesia di berbagai kejuaraan internasional. Sikap atlet tersebut mencerminkan…",
    options: [
      "Keengganan mencoba tantangan baru di luar negeri",
      "Menjaga nama baik dan kehormatan bangsa di mata dunia",
      "Ketidakpercayaan pada kemampuan federasi luar negeri",
      "Sikap yang merugikan masa depan kariernya",
      "Keinginan memperoleh popularitas di dalam negeri"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena menafsirkan pengorbanan dan pengabdian sebagai kelemahan, padahal sikap itu lahir dari kesadaran berbangsa.",
      B: "Benar, karena seorang atlet bulu tangkis Indonesia ditawari pindah kewarganegaraan oleh negara lain dengan iming-iming fasilitas latihan kelas dunia dan bonus besar. Ia menolak tawaran tersebut dan tetap membela Indonesia di berbagai kejuaraan internasional. Sikap atlet tersebut mencerminkan menjaga nama baik dan kehormatan bangsa di mata dunia.",
      C: "Salah, karena jawaban yang benar adalah \"Menjaga nama baik dan kehormatan bangsa di mata dunia\"; opsi ini menyatakan \"Ketidakpercayaan pada kemampuan federasi luar negeri\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena menilai pengabdian dari sisi kerugian pribadi, padahal nasionalisme mendahulukan kepentingan bangsa di atas keuntungan pribadi.",
      E: "Salah, karena motif popularitas, padahal pengabdian yang ditanyakan soal dilakukan demi bangsa, bukan demi sorotan."
    },
    image: null,
    boss: null
  },
  {
    id: 3,
    code: "NAS-03",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Saat mengikuti aksi unjuk rasa, sekelompok pemuda mengajak Budi membakar bendera Merah Putih sebagai bentuk protes. Budi menolak ajakan itu dan memilih menyampaikan aspirasinya secara tertib tanpa merusak simbol negara. Sikap Budi menunjukkan…",
    options: [
      "Ketidakberanian menyampaikan pendapat di muka umum",
      "Sikap yang tidak peduli pada tuntutan massa",
      "Penghargaan terhadap simbol negara sebagai wujud cinta tanah air",
      "Keinginan menghindari keributan dengan aparat",
      "Sikap yang tunduk pada tekanan kelompok mayoritas"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena menafsirkan penghormatan pada simbol negara sebagai ketidakberanian berpendapat, padahal sikap itu adalah wujud cinta tanah air.",
      B: "Salah, karena \"Sikap yang tidak peduli pada tuntutan massa\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Penghargaan terhadap simbol negara sebagai wujud cinta tanah air\".",
      C: "Benar, karena sikap tersebut — penghargaan terhadap simbol negara sebagai wujud cinta tanah air — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      D: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh.",
      E: "Salah, karena \"Sikap yang tunduk pada tekanan kelompok mayoritas\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Penghargaan terhadap simbol negara sebagai wujud cinta tanah air\"."
    },
    image: null,
    boss: null
  },
  {
    id: 4,
    code: "NAS-04",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Sebuah perusahaan asing menawarkan kerja sama pengelolaan tambang di daerah Rudi dengan keuntungan besar bagi perusahaan, tetapi sebagian besar keuntungan dibawa ke luar negeri dan kerusakan lingkungan ditanggung masyarakat setempat. Sebagai kepala desa, sikap Rudi yang paling mencerminkan nasionalisme adalah…",
    options: [
      "Menerima kerja sama itu karena menambah pendapatan desa",
      "Menyerahkan keputusan sepenuhnya kepada perusahaan asing",
      "Meminta perusahaan menaikkan gajinya sebagai kepala desa",
      "Menolak kerja sama yang merugikan kepentingan bangsa dan lingkungan",
      "Membiarkan perusahaan beroperasi tanpa pengawasan"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena menerima kerja sama yang merugikan bangsa demi pendapatan berarti mendahulukan keuntungan materi di atas kepentingan bangsa.",
      B: "Salah, karena menyerahkan keputusan sepenuhnya kepada perusahaan asing berarti mengabaikan kedaulatan dan kepentingan bangsa.",
      C: "Salah, karena jawaban yang benar adalah \"Menolak kerja sama yang merugikan kepentingan bangsa dan lingkungan\"; opsi ini menyatakan \"Meminta perusahaan menaikkan gajinya sebagai kepala desa\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — menolak kerja sama yang merugikan kepentingan bangsa dan lingkungan — merupakan wujud nasionalisme yang ditanyakan soal.",
      E: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur."
    },
    image: null,
    boss: null
  },
  {
    id: 5,
    code: "NAS-05",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Sebuah instansi pemerintah mengganti seragam pegawainya. Sebagian pegawai mengusulkan seragam berbahan kain impor yang lebih murah, sementara sebagian lain mengusulkan kain batik produksi perajin lokal. Sikap yang paling mencerminkan nasionalisme adalah…",
    options: [
      "Memilih kain impor karena harganya lebih murah",
      "Memilih kain yang warnanya paling mencolok",
      "Menunda penggantian seragam sampai ada anggaran lebih",
      "Memilih seragam dari bahan yang paling mudah dicuci",
      "Menggunakan batik produksi perajin lokal untuk mendukung produk dalam negeri"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menggunakan batik produksi perajin lokal untuk mendukung produk dalam negeri\"; opsi ini menyatakan \"Memilih kain impor karena harganya lebih murah\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Menggunakan batik produksi perajin lokal untuk mendukung produk dalam negeri\"; opsi ini menyatakan \"Memilih kain yang warnanya paling mencolok\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Menggunakan batik produksi perajin lokal untuk mendukung produk dalam negeri\"; opsi ini menyatakan \"Menunda penggantian seragam sampai ada anggaran lebih\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menggunakan batik produksi perajin lokal untuk mendukung produk dalam negeri\"; opsi ini menyatakan \"Memilih seragam dari bahan yang paling mudah dicuci\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap tersebut — menggunakan batik produksi perajin lokal untuk mendukung produk dalam negeri — merupakan wujud nasionalisme yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 6,
    code: "NAS-06",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Setiap hari Senin, seorang guru mengajak para siswanya menyanyikan lagu Indonesia Raya dengan khidmat sebelum pelajaran dimulai, lalu menjelaskan makna liriknya secara singkat. Kebiasaan guru tersebut bertujuan menanamkan…",
    options: [
      "Kewajiban administratif yang harus dipenuhi sekolah",
      "Kedisiplinan siswa agar tidak terlambat masuk kelas",
      "Rasa cinta tanah air dan kebanggaan sebagai bangsa Indonesia",
      "Kemampuan bernyanyi para siswa di depan umum",
      "Tradisi sekolah yang diwariskan turun-temurun"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Rasa cinta tanah air dan kebanggaan sebagai bangsa Indonesia\"; opsi ini menyatakan \"Kewajiban administratif yang harus dipenuhi sekolah\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Rasa cinta tanah air dan kebanggaan sebagai bangsa Indonesia\"; opsi ini menyatakan \"Kedisiplinan siswa agar tidak terlambat masuk kelas\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — rasa cinta tanah air dan kebanggaan sebagai bangsa indonesia — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      D: "Salah, karena jawaban yang benar adalah \"Rasa cinta tanah air dan kebanggaan sebagai bangsa Indonesia\"; opsi ini menyatakan \"Kemampuan bernyanyi para siswa di depan umum\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Rasa cinta tanah air dan kebanggaan sebagai bangsa Indonesia\"; opsi ini menyatakan \"Tradisi sekolah yang diwariskan turun-temurun\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 7,
    code: "NAS-07",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang pengusaha muda mewarisi sebidang tanah di pusat kota. Investor asing menawar tanah itu dengan harga sangat tinggi untuk dibangun pusat perbelanjaan. Pengusaha itu menolak menjualnya dan memilih mengelola tanah tersebut sebagai sentra kerajinan dan kuliner khas daerah. Tindakan pengusaha tersebut mencerminkan…",
    options: [
      "Ketidakmampuan menghitung peluang bisnis yang menguntungkan",
      "Ketergantungan pada bantuan pemerintah daerah",
      "Keengganan bekerja sama dengan pihak asing",
      "Sikap yang merugikan pembangunan kota",
      "Komitmen menjaga aset bangsa dan mengembangkan ekonomi kerakyatan"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Komitmen menjaga aset bangsa dan mengembangkan ekonomi kerakyatan\"; opsi ini menyatakan \"Ketidakmampuan menghitung peluang bisnis yang menguntungkan\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena ketergantungan, bukan kemandirian mengabdi kepada bangsa.",
      C: "Salah, karena jawaban yang benar adalah \"Komitmen menjaga aset bangsa dan mengembangkan ekonomi kerakyatan\"; opsi ini menyatakan \"Keengganan bekerja sama dengan pihak asing\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Komitmen menjaga aset bangsa dan mengembangkan ekonomi kerakyatan\"; opsi ini menyatakan \"Sikap yang merugikan pembangunan kota\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)."
    },
    image: null,
    boss: null
  },
  {
    id: 8,
    code: "NAS-08",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang mahasiswa Indonesia yang kuliah di luar negeri aktif memperkenalkan rendang, batik, dan tari tradisional dalam festival budaya kampusnya, hingga banyak mahasiswa asing tertarik mempelajari budaya Indonesia. Tindakan mahasiswa tersebut merupakan bentuk nasionalisme karena…",
    options: [
      "Menjaga dan memperkenalkan identitas budaya bangsa kepada dunia",
      "Mencari perhatian dari mahasiswa asing di kampusnya",
      "Membuktikan bahwa budaya Indonesia lebih unggul dari budaya lain",
      "Mengisi waktu luang selama kuliah di luar negeri",
      "Mengikuti kewajiban kegiatan kampus yang berlaku"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — menjaga dan memperkenalkan identitas budaya bangsa kepada dunia — merupakan wujud nasionalisme yang ditanyakan soal.",
      B: "Salah, karena motif popularitas, padahal pengabdian yang ditanyakan soal dilakukan demi bangsa, bukan demi sorotan.",
      C: "Salah, karena jawaban yang benar adalah \"Menjaga dan memperkenalkan identitas budaya bangsa kepada dunia\"; opsi ini menyatakan \"Membuktikan bahwa budaya Indonesia lebih unggul dari budaya lain\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena motif sekunder yang tidak ada hubungannya dengan pengabdian kepada bangsa.",
      E: "Salah, karena jawaban yang benar adalah \"Menjaga dan memperkenalkan identitas budaya bangsa kepada dunia\"; opsi ini menyatakan \"Mengikuti kewajiban kegiatan kampus yang berlaku\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 9,
    code: "NAS-09",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang nelayan di perbatasan melihat kapal asing menangkap ikan di perairan Indonesia secara ilegal. Ia tidak ikut menjual hasil tangkapannya kepada kapal itu, melainkan segera melaporkan kejadian tersebut kepada aparat yang berwenang. Sikap nelayan itu menunjukkan…",
    options: [
      "Ketidakpedulian terhadap peluang penghasilan tambahan",
      "Keengganan berdagang dengan pihak asing",
      "Ketidaktahuan tentang harga ikan di pasaran",
      "Kesadaran menjaga kedaulatan wilayah dan kekayaan laut bangsa",
      "Keinginan memperoleh imbalan dari aparat"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Kesadaran menjaga kedaulatan wilayah dan kekayaan laut bangsa\"; opsi ini menyatakan \"Ketidakpedulian terhadap peluang penghasilan tambahan\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Kesadaran menjaga kedaulatan wilayah dan kekayaan laut bangsa\"; opsi ini menyatakan \"Keengganan berdagang dengan pihak asing\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Kesadaran menjaga kedaulatan wilayah dan kekayaan laut bangsa\"; opsi ini menyatakan \"Ketidaktahuan tentang harga ikan di pasaran\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — kesadaran menjaga kedaulatan wilayah dan kekayaan laut bangsa — merupakan wujud nasionalisme yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Kesadaran menjaga kedaulatan wilayah dan kekayaan laut bangsa\"; opsi ini menyatakan \"Keinginan memperoleh imbalan dari aparat\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 10,
    code: "NAS-10",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang guru di daerah terpencil membuat perpustakaan keliling dengan sepeda motor, mengunjungi desa-desa untuk meminjamkan buku kepada anak-anak yang tidak memiliki akses ke perpustakaan. Tindakan guru tersebut paling mencerminkan…",
    options: [
      "Keinginan memperoleh penghargaan sebagai guru teladan",
      "Pengabdian untuk mencerdaskan kehidupan bangsa hingga ke pelosok negeri",
      "Ketidakpuasan terhadap fasilitas sekolah tempatnya mengajar",
      "Upaya mengisi waktu luang di luar jam mengajar",
      "Sikap yang mengabaikan tugas pokoknya sebagai guru"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Pengabdian untuk mencerdaskan kehidupan bangsa hingga ke pelosok negeri\"; opsi ini menyatakan \"Keinginan memperoleh penghargaan sebagai guru teladan\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — pengabdian untuk mencerdaskan kehidupan bangsa hingga ke pelosok negeri — merupakan wujud nasionalisme yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Pengabdian untuk mencerdaskan kehidupan bangsa hingga ke pelosok negeri\"; opsi ini menyatakan \"Ketidakpuasan terhadap fasilitas sekolah tempatnya mengajar\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena motif sekunder yang tidak ada hubungannya dengan pengabdian kepada bangsa.",
      E: "Salah, karena mengabaikan masalah tanpa peduli dampaknya bukan sikap bela negara; berita harus diperiksa kebenarannya dan tidak disebarkan bila belum terverifikasi."
    },
    image: null,
    boss: null
  },
  {
    id: 11,
    code: "NAS-11",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang ASN mendapat tawaran tugas belajar ke luar negeri dengan fasilitas lengkap, tetapi ia harus menunda program pengentasan kemiskinan yang sedang ia pimpin di daerahnya. Ia memutuskan menunda tawaran itu sampai program di daerahnya selesai dan berjalan mandiri. Sikap ASN tersebut mencerminkan…",
    options: [
      "Ketidakmampuan memanfaatkan kesempatan belajar ke luar negeri",
      "Mendahulukan kepentingan bangsa dan masyarakat yang dilayaninya",
      "Ketergantungan pada program yang ia pimpin sendiri",
      "Sikap yang merugikan pengembangan kariernya",
      "Keengganan meninggalkan daerah tempatnya bertugas"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Mendahulukan kepentingan bangsa dan masyarakat yang dilayaninya\"; opsi ini menyatakan \"Ketidakmampuan memanfaatkan kesempatan belajar ke luar negeri\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — mendahulukan kepentingan bangsa dan masyarakat yang dilayaninya — merupakan wujud nasionalisme yang ditanyakan soal.",
      C: "Salah, karena ketergantungan, bukan kemandirian mengabdi kepada bangsa.",
      D: "Salah, karena menilai pengabdian dari sisi kerugian pribadi, padahal nasionalisme mendahulukan kepentingan bangsa di atas keuntungan pribadi.",
      E: "Salah, karena jawaban yang benar adalah \"Mendahulukan kepentingan bangsa dan masyarakat yang dilayaninya\"; opsi ini menyatakan \"Keengganan meninggalkan daerah tempatnya bertugas\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 12,
    code: "NAS-12",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Di media sosial, seorang pemuda melihat video yang menghina lambang negara dan mengajak pengikutnya menyebarkannya. Pemuda itu menolak menyebarkannya, melaporkan akun tersebut, dan mengunggah konten yang menjelaskan makna lambang negara. Sikap pemuda itu menunjukkan…",
    options: [
      "Keinginan menjadi terkenal di media sosial",
      "Ketidakpedulian terhadap kebebasan berpendapat orang lain",
      "Sikap yang takut berhadapan dengan pemilik akun",
      "Menjaga kehormatan simbol negara dan persatuan bangsa di ruang digital",
      "Upaya mencari dukungan dari pengikut media sosialnya"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menjaga kehormatan simbol negara dan persatuan bangsa di ruang digital\"; opsi ini menyatakan \"Keinginan menjadi terkenal di media sosial\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Menjaga kehormatan simbol negara dan persatuan bangsa di ruang digital\"; opsi ini menyatakan \"Ketidakpedulian terhadap kebebasan berpendapat orang lain\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Menjaga kehormatan simbol negara dan persatuan bangsa di ruang digital\"; opsi ini menyatakan \"Sikap yang takut berhadapan dengan pemilik akun\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      E: "Salah, karena jawaban yang benar adalah \"Menjaga kehormatan simbol negara dan persatuan bangsa di ruang digital\"; opsi ini menyatakan \"Upaya mencari dukungan dari pengikut media sosialnya\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 13,
    code: "NAS-13",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Organisasi Budi Utomo yang menjadi tonggak kebangkitan nasional didirikan pada…",
    options: [
      "17 Agustus 1945",
      "1 Juni 1945",
      "28 Oktober 1928",
      "2 Mei 1908",
      "20 Mei 1908"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"17 Agustus 1945\" adalah tanggal Proklamasi Kemerdekaan Indonesia, bukan tanggal berdirinya Budi Utomo; Budi Utomo didirikan pada 20 Mei 1908.",
      B: "Salah, karena \"1 Juni 1945\" adalah tanggal lahirnya Pancasila (pidato Soekarno di BPUPKI), bukan tanggal berdirinya Budi Utomo; Budi Utomo didirikan pada 20 Mei 1908.",
      C: "Salah, karena tahun 1928 adalah tahun sumpah pemuda diikrarkan (28 oktober 1928), bukan tahun peristiwa yang ditanyakan soal.",
      D: "Salah, karena jawaban yang benar adalah \"20 Mei 1908\"; opsi ini menyatakan \"2 Mei 1908\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena Budi Utomo didirikan (20 Mei 1908)."
    },
    image: null,
    boss: null
  },
  {
    id: 14,
    code: "NAS-14",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Kongres Pemuda I yang menjadi cikal bakal lahirnya Sumpah Pemuda dilaksanakan pada tahun…",
    options: [
      "1926",
      "1928",
      "1938",
      "1945",
      "1908"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena Kongres Pemuda I dilaksanakan dan Nahdlatul Ulama berdiri.",
      B: "Salah, karena tahun 1928 adalah tahun sumpah pemuda diikrarkan (28 oktober 1928), bukan tahun peristiwa yang ditanyakan soal.",
      C: "Salah, karena peristiwa yang ditanyakan terjadi pada tahun 1926, bukan tahun 1938.",
      D: "Salah, karena tahun 1945 adalah tahun proklamasi kemerdekaan (17 agustus 1945) dan uud 1945 disahkan ppki (18 agustus 1945), bukan tahun peristiwa yang ditanyakan soal.",
      E: "Salah, karena tahun 1908 adalah tahun budi utomo didirikan (20 mei 1908), bukan tahun peristiwa yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 15,
    code: "NAS-15",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Sidang BPUPKI yang merumuskan dasar negara diketuai oleh…",
    options: [
      "Ir. Soekarno",
      "Drs. Mohammad Hatta",
      "Radjiman Wedyodiningrat",
      "Mr. Soepomo",
      "Mohammad Yamin"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena Soekarno adalah proklamator dan Presiden pertama RI serta penggagas Pancasila pada 1 Juni 1945, bukan jawaban yang ditanyakan soal.",
      B: "Salah, karena Hatta adalah proklamator dan Wakil Presiden pertama RI, bukan jawaban yang ditanyakan soal.",
      C: "Benar, karena sidang BPUPKI yang merumuskan dasar negara diketuai oleh radjiman Wedyodiningrat.",
      D: "Salah, karena Soepomo adalah ketua Panitia Kecil perumus UUD 1945 dan penggagas konsep negara integralistik, bukan jawaban yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Radjiman Wedyodiningrat\"; opsi ini menyatakan \"Mohammad Yamin\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 16,
    code: "NAS-16",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "PPKI mengesahkan Undang-Undang Dasar 1945 sebagai konstitusi negara pada tanggal…",
    options: [
      "17 Agustus 1945",
      "1 Juni 1945",
      "22 Juni 1945",
      "27 Desember 1949",
      "18 Agustus 1945"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"18 Agustus 1945\"; opsi ini menyatakan \"17 Agustus 1945\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"18 Agustus 1945\"; opsi ini menyatakan \"1 Juni 1945\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"18 Agustus 1945\"; opsi ini menyatakan \"22 Juni 1945\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena tahun 1949 adalah tahun pengakuan kedaulatan ri oleh belanda (27 desember 1949) dan perjanjian roem-roijen, bukan tahun peristiwa yang ditanyakan soal.",
      E: "Benar, karena Proklamasi Kemerdekaan (17 Agustus 1945) dan UUD 1945 disahkan PPKI (18 Agustus 1945)."
    },
    image: null,
    boss: null
  },
  {
    id: 17,
    code: "NAS-17",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Naskah teks Proklamasi Kemerdekaan Indonesia diketik oleh…",
    options: [
      "Sayuti Melik",
      "Ahmad Soebardjo",
      "Soekarni",
      "B. M. Diah",
      "Sukarni"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena naskah teks Proklamasi Kemerdekaan Indonesia diketik oleh sayuti Melik.",
      B: "Salah, karena \"Ahmad Soebardjo\" tidak sesuai dengan fakta yang ditanyakan soal; naskah teks Proklamasi Kemerdekaan Indonesia diketik oleh Sayuti Melik.",
      C: "Salah, karena \"Soekarni\" tidak sesuai dengan fakta yang ditanyakan soal; naskah teks Proklamasi Kemerdekaan Indonesia diketik oleh Sayuti Melik.",
      D: "Salah, karena \"B. M. Diah\" tidak sesuai dengan fakta yang ditanyakan soal; naskah teks Proklamasi Kemerdekaan Indonesia diketik oleh Sayuti Melik.",
      E: "Salah, karena \"Sukarni\" tidak sesuai dengan fakta yang ditanyakan soal; naskah teks Proklamasi Kemerdekaan Indonesia diketik oleh Sayuti Melik."
    },
    image: null,
    boss: null
  },
  {
    id: 18,
    code: "NAS-18",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Bendera Merah Putih yang dikibarkan saat Proklamasi Kemerdekaan 17 Agustus 1945 dijahit oleh…",
    options: [
      "R. A. Kartini",
      "Dewi Sartika",
      "Cut Nyak Dien",
      "Fatmawati",
      "Maria Walanda Maramis"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena Kartini adalah pelopor emansipasi wanita dan penulis \"Habis Gelap Terbitlah Terang\", bukan jawaban yang ditanyakan soal.",
      B: "Salah, karena Dewi Sartika adalah pelopor pendidikan bagi kaum wanita di Jawa Barat, bukan jawaban yang ditanyakan soal.",
      C: "Salah, karena Cut Nyak Dien adalah pahlawan Perang Aceh melawan Belanda, bukan jawaban yang ditanyakan soal.",
      D: "Benar, karena bendera Merah Putih yang dikibarkan saat Proklamasi Kemerdekaan 17 Agustus 1945 dijahit oleh Fatmawati.",
      E: "Salah, karena jawaban yang benar adalah \"Fatmawati\"; opsi ini menyatakan \"Maria Walanda Maramis\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 19,
    code: "NAS-19",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Pertempuran besar melawan tentara Sekutu yang diperingati sebagai Hari Pahlawan setiap 10 November terjadi di kota…",
    options: [
      "Jakarta",
      "Bandung",
      "Surabaya",
      "Yogyakarta",
      "Semarang"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Jakarta\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Surabaya\".",
      B: "Salah, karena \"Bandung\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Surabaya\".",
      C: "Benar, karena pertempuran besar melawan tentara Sekutu yang diperingati sebagai Hari Pahlawan setiap 10 November terjadi di kota Surabaya.",
      D: "Salah, karena \"Yogyakarta\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Surabaya\".",
      E: "Salah, karena \"Semarang\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Surabaya\"."
    },
    image: null,
    boss: null
  },
  {
    id: 20,
    code: "NAS-20",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Hari Pendidikan Nasional diperingati setiap tanggal 2 Mei, bertepatan dengan hari lahir tokoh pendidikan…",
    options: [
      "R. A. Kartini",
      "Ki Hadjar Dewantara",
      "Dewi Sartika",
      "Mohammad Hatta",
      "Ahmad Dahlan"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena Kartini adalah pelopor emansipasi wanita dan penulis \"Habis Gelap Terbitlah Terang\", bukan jawaban yang ditanyakan soal.",
      B: "Benar, karena hari Pendidikan Nasional diperingati setiap tanggal 2 Mei, bertepatan dengan hari lahir tokoh pendidikan ki Hadjar Dewantara.",
      C: "Salah, karena Dewi Sartika adalah pelopor pendidikan bagi kaum wanita di Jawa Barat, bukan jawaban yang ditanyakan soal.",
      D: "Salah, karena Hatta adalah proklamator dan Wakil Presiden pertama RI, bukan jawaban yang ditanyakan soal.",
      E: "Salah, karena Ahmad Dahlan adalah pendiri Muhammadiyah (1912), bukan jawaban yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 21,
    code: "NAS-21",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Kongres Bahasa Indonesia pertama yang menegaskan kedudukan bahasa Indonesia sebagai bahasa persatuan dilaksanakan pada tahun 1938 di kota…",
    options: [
      "Jakarta",
      "Bandung",
      "Yogyakarta",
      "Solo",
      "Semarang"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Jakarta\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Solo\".",
      B: "Salah, karena \"Bandung\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Solo\".",
      C: "Salah, karena \"Yogyakarta\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Solo\".",
      D: "Benar, karena kongres Bahasa Indonesia pertama yang menegaskan kedudukan bahasa Indonesia sebagai bahasa persatuan dilaksanakan pada tahun 1938 di kota Solo.",
      E: "Salah, karena \"Semarang\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Solo\"."
    },
    image: null,
    boss: null
  },
  {
    id: 22,
    code: "NAS-22",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Pengakuan kedaulatan Indonesia oleh Belanda pada 27 Desember 1949 merupakan hasil dari perundingan…",
    options: [
      "Perjanjian Linggarjati",
      "Perjanjian Renville",
      "Konferensi Meja Bundar",
      "Perjanjian Roem-Royen",
      "Konferensi Asia Afrika"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena Perundingan Linggarjati (November 1946) yang menghasilkan pengakuan de facto RI atas Jawa, Sumatra, dan Madura, bukan perundingan yang ditanyakan soal.",
      B: "Salah, karena Perjanjian Renville (Januari 1948) yang menetapkan garis Van Mook dan wilayah RI menyempit, bukan perundingan yang ditanyakan soal.",
      C: "Benar, karena pengakuan kedaulatan Indonesia oleh Belanda pada 27 Desember 1949 merupakan hasil dari perundingan konferensi Meja Bundar.",
      D: "Salah, karena Perjanjian Roem-Roijen (Mei 1949) tentang gencatan senjata dan kembalinya pemerintah RI ke Yogyakarta, bukan perundingan yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Konferensi Meja Bundar\"; opsi ini menyatakan \"Konferensi Asia Afrika\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 23,
    code: "NAS-23",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Seorang pelajar membuat aplikasi kamus digital bahasa daerahnya agar bahasa itu tidak punah dan dapat dipelajari generasi muda. Tindakan pelajar tersebut merupakan bentuk nasionalisme di era digital karena…",
    options: [
      "Menghasilkan uang dari aplikasi yang dibuatnya",
      "Melestarikan kekayaan budaya bangsa melalui teknologi",
      "Membuktikan kemampuan membuat aplikasi modern",
      "Mengikuti tren aplikasi bahasa yang sedang populer",
      "Menambah jumlah unduhan di toko aplikasi"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena motif keuntungan materi pribadi, padahal bela negara yang ditanyakan dilakukan demi kepentingan bangsa.",
      B: "Benar, karena seorang pelajar membuat aplikasi kamus digital bahasa daerahnya agar bahasa itu tidak punah dan dapat dipelajari generasi muda. Tindakan pelajar tersebut merupakan bentuk nasionalisme di era digital karena melestarikan kekayaan budaya bangsa melalui teknologi.",
      C: "Salah, karena sekadar membuktikan kemampuan diri, bukan pengabdian demi kepentingan bangsa.",
      D: "Salah, karena sekadar mengikuti tren, bukan pengabdian yang sadar demi bangsa.",
      E: "Salah, karena motif sekunder yang tidak ada hubungannya dengan pengabdian kepada bangsa."
    },
    image: null,
    boss: null
  },
  {
    id: 24,
    code: "NAS-24",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Seorang animator muda membuat film animasi pendek yang mengangkat kisah pahlawan dari daerahnya, lalu mengunggahnya ke platform video dan ditonton jutaan orang. Tindakan tersebut mencerminkan nasionalisme karena…",
    options: [
      "Mencari keuntungan dari jumlah penonton video",
      "Mengikuti tren film animasi yang sedang digemari",
      "Membuktikan kemampuan animasi anak bangsa",
      "Mengisi waktu luang dengan membuat hiburan",
      "Menyebarkan nilai kepahlawanan dan identitas bangsa melalui media digital"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena motif keuntungan materi pribadi, padahal bela negara yang ditanyakan dilakukan demi kepentingan bangsa.",
      B: "Salah, karena sekadar mengikuti tren, bukan pengabdian yang sadar demi bangsa.",
      C: "Salah, karena sekadar membuktikan kemampuan diri, bukan pengabdian demi kepentingan bangsa.",
      D: "Salah, karena motif sekunder yang tidak ada hubungannya dengan pengabdian kepada bangsa.",
      E: "Benar, karena sikap tersebut — menyebarkan nilai kepahlawanan dan identitas bangsa melalui media digital — merupakan wujud nasionalisme yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 25,
    code: "NAS-25",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Di grup percakapan, beredar pesan berantai yang menyudutkan salah satu suku bangsa dengan informasi yang belum jelas kebenarannya. Sikap yang paling mencerminkan nasionalisme adalah…",
    options: [
      "Menyebarkan pesan itu agar semua orang waspada",
      "Mengabaikan pesan itu karena bukan urusannya",
      "Membalas pesan itu dengan ujaran yang sama kerasnya",
      "Menertawakan isi pesan itu bersama teman",
      "Tidak menyebarkannya dan mengingatkan anggota grup untuk memeriksa kebenarannya"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena rantai adalah simbol sila ke-2 Pancasila (Kemanusiaan yang Adil dan Beradab).",
      B: "Salah, karena mengabaikan masalah tanpa peduli dampaknya bukan sikap bela negara; berita harus diperiksa kebenarannya dan tidak disebarkan bila belum terverifikasi.",
      C: "Salah, karena membalas kabar bohong dengan ujaran yang sama kerasnya justru memperkeruh keadaan, bukan menghentikan kabar bohong.",
      D: "Salah, karena jawaban yang benar adalah \"Menyebarkan pesan itu agar semua orang waspada\"; opsi ini menyatakan \"Menertawakan isi pesan itu bersama teman\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Menyebarkan pesan itu agar semua orang waspada\"; opsi ini menyatakan \"Tidak menyebarkannya dan mengingatkan anggota grup untuk memeriksa kebenarannya\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 26,
    code: "NAS-26",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Seorang ASN membuat kanal video edukasi berbahasa Indonesia yang menjelaskan Pancasila dan sejarah bangsa dengan cara yang ringan untuk anak muda. Kegiatan ASN tersebut merupakan bentuk nasionalisme karena…",
    options: [
      "Menanamkan nilai kebangsaan kepada generasi muda melalui media yang mereka sukai",
      "Menambah jumlah pengikut kanal videonya",
      "Mengisi waktu luang di luar jam kerja",
      "Mendapatkan penghasilan tambahan dari platform video",
      "Mengikuti tren pembuatan video edukasi"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menambah jumlah pengikut kanal videonya\"; opsi ini menyatakan \"Menanamkan nilai kebangsaan kepada generasi muda melalui media yang mereka sukai\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena seorang ASN membuat kanal video edukasi berbahasa Indonesia yang menjelaskan Pancasila dan sejarah bangsa dengan cara yang ringan untuk anak muda. Kegiatan ASN tersebut merupakan bentuk nasionalisme karena menambah jumlah pengikut kanal videonya.",
      C: "Salah, karena motif sekunder yang tidak ada hubungannya dengan pengabdian kepada bangsa.",
      D: "Salah, karena jawaban yang benar adalah \"Menambah jumlah pengikut kanal videonya\"; opsi ini menyatakan \"Mendapatkan penghasilan tambahan dari platform video\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena sekadar mengikuti tren, bukan pengabdian yang sadar demi bangsa."
    },
    image: null,
    boss: null
  },
  {
    id: 27,
    code: "NAS-27",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Seorang pelajar mengikuti lomba esai daring bertema 'Indonesia Emas 2045' dan menulis tentang pentingnya menjaga persatuan di tengah keberagaman. Keikutsertaan pelajar tersebut mencerminkan…",
    options: [
      "Keinginan memenangkan hadiah lomba semata",
      "Upaya mengisi portofolio untuk keperluan sekolah",
      "Ketertarikan pada hadiah yang ditawarkan panitia",
      "Kewajiban mengikuti lomba yang diadakan sekolah",
      "Kesadaran berbangsa dan kepedulian terhadap masa depan bangsa"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Kesadaran berbangsa dan kepedulian terhadap masa depan bangsa\"; opsi ini menyatakan \"Keinginan memenangkan hadiah lomba semata\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Kesadaran berbangsa dan kepedulian terhadap masa depan bangsa\"; opsi ini menyatakan \"Upaya mengisi portofolio untuk keperluan sekolah\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Kesadaran berbangsa dan kepedulian terhadap masa depan bangsa\"; opsi ini menyatakan \"Ketertarikan pada hadiah yang ditawarkan panitia\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Kesadaran berbangsa dan kepedulian terhadap masa depan bangsa\"; opsi ini menyatakan \"Kewajiban mengikuti lomba yang diadakan sekolah\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap tersebut — kesadaran berbangsa dan kepedulian terhadap masa depan bangsa — merupakan wujud nasionalisme yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 28,
    code: "NAS-28",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Sebuah komunitas pengembang gim lokal membuat permainan berbasis cerita rakyat Nusantara dengan tokoh-tokoh pewayangan. Karya tersebut merupakan bentuk nasionalisme di era digital karena…",
    options: [
      "Menghasilkan keuntungan dari penjualan gim",
      "Mengikuti tren gim bertema mitologi dunia",
      "Mengangkat dan melestarikan cerita rakyat sebagai identitas bangsa",
      "Membuktikan kemampuan teknis pengembang gim lokal",
      "Menarik perhatian pemain gim dari luar negeri"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Mengangkat dan melestarikan cerita rakyat sebagai identitas bangsa\"; opsi ini menyatakan \"Menghasilkan keuntungan dari penjualan gim\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena sekadar mengikuti tren, bukan pengabdian yang sadar demi bangsa.",
      C: "Benar, karena sikap tersebut — mengangkat dan melestarikan cerita rakyat sebagai identitas bangsa — merupakan wujud nasionalisme yang ditanyakan soal.",
      D: "Salah, karena sekadar membuktikan kemampuan diri, bukan pengabdian demi kepentingan bangsa.",
      E: "Salah, karena jawaban yang benar adalah \"Mengangkat dan melestarikan cerita rakyat sebagai identitas bangsa\"; opsi ini menyatakan \"Menarik perhatian pemain gim dari luar negeri\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 29,
    code: "NAS-29",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Seorang ibu rumah tangga menjual kain tenun hasil karya perajin desanya melalui lokapasar daring hingga dibeli pembeli dari mancanegara. Kegiatan tersebut mencerminkan nasionalisme karena…",
    options: [
      "Memperkenalkan dan mengangkat produk budaya bangsa ke pasar dunia",
      "Mendapatkan keuntungan dari selisih harga jual",
      "Mengikuti tren berjualan daring yang sedang marak",
      "Membuktikan bahwa tenun desa lebih murah dari produk pabrik",
      "Mengisi waktu luang dengan berjualan daring"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — memperkenalkan dan mengangkat produk budaya bangsa ke pasar dunia — merupakan wujud nasionalisme yang ditanyakan soal.",
      B: "Salah, karena jawaban yang benar adalah \"Memperkenalkan dan mengangkat produk budaya bangsa ke pasar dunia\"; opsi ini menyatakan \"Mendapatkan keuntungan dari selisih harga jual\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena sekadar mengikuti tren, bukan pengabdian yang sadar demi bangsa.",
      D: "Salah, karena jawaban yang benar adalah \"Memperkenalkan dan mengangkat produk budaya bangsa ke pasar dunia\"; opsi ini menyatakan \"Membuktikan bahwa tenun desa lebih murah dari produk pabrik\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena motif sekunder yang tidak ada hubungannya dengan pengabdian kepada bangsa."
    },
    image: null,
    boss: null
  },
  {
    id: 30,
    code: "NAS-30",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Sejumlah mahasiswa membuat tagar kampanye di media sosial yang mengajak masyarakat membeli produk UMKM lokal. Kampanye tersebut merupakan bentuk nasionalisme di era digital karena…",
    options: [
      "Meningkatkan jumlah pengikut akun media sosial mereka",
      "Mengikuti tren tagar yang sedang viral",
      "Mencari dukungan sponsor untuk kegiatan kampus",
      "Mendukung kemandirian ekonomi bangsa melalui produk dalam negeri",
      "Membuktikan kemampuan mahasiswa dalam bermedia sosial"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Mendukung kemandirian ekonomi bangsa melalui produk dalam negeri\"; opsi ini menyatakan \"Meningkatkan jumlah pengikut akun media sosial mereka\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena sekadar mengikuti tren, bukan pengabdian yang sadar demi bangsa.",
      C: "Salah, karena jawaban yang benar adalah \"Mendukung kemandirian ekonomi bangsa melalui produk dalam negeri\"; opsi ini menyatakan \"Mencari dukungan sponsor untuk kegiatan kampus\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — mendukung kemandirian ekonomi bangsa melalui produk dalam negeri — merupakan wujud nasionalisme yang ditanyakan soal.",
      E: "Salah, karena sekadar membuktikan kemampuan diri, bukan pengabdian demi kepentingan bangsa."
    },
    image: null,
    boss: null
  },
  {
    id: 31,
    code: "INT-01",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang kontraktor memberikan voucher menginap di hotel mewah kepada pejabat pengawas proyek sebagai 'tanda persahabatan'. Sikap pejabat tersebut yang paling mencerminkan integritas adalah…",
    options: [
      "Menolak pemberian itu karena berkaitan dengan jabatannya",
      "Menerima karena nilainya tidak terlalu besar",
      "Menerima lalu menggunakannya setelah proyek selesai",
      "Menerima dan membagikannya kepada staf proyek",
      "Meminta kontraktor menggantinya dengan uang tunai"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena seorang kontraktor memberikan voucher menginap di hotel mewah kepada pejabat pengawas proyek sebagai 'tanda persahabatan'. Sikap pejabat tersebut yang paling mencerminkan integritas adalah menolak pemberian itu karena berkaitan dengan jabatannya.",
      B: "Salah, karena menerima imbalan dengan alasan nilainya kecil, padahal besar-kecilnya nilai tidak mengubah sifat gratifikasi yang berkaitan dengan jabatan.",
      C: "Salah, karena menerima imbalan lalu menundanya, padahal pemberian yang berkaitan dengan jabatan harus ditolak sejak awal.",
      D: "Salah, karena jawaban yang benar adalah \"Menolak pemberian itu karena berkaitan dengan jabatannya\"; opsi ini menyatakan \"Menerima dan membagikannya kepada staf proyek\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Menolak pemberian itu karena berkaitan dengan jabatannya\"; opsi ini menyatakan \"Meminta kontraktor menggantinya dengan uang tunai\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 32,
    code: "INT-02",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang warga memberikan bingkisan buah-buahan kepada petugas puskesmas setelah berobat sebagai ucapan terima kasih. Sikap petugas yang paling tepat adalah…",
    options: [
      "Menerima karena bingkisan itu dari hasil kebun warga",
      "Menolak dengan sopan dan menjelaskan bahwa pelayanan kesehatan tidak memerlukan imbalan",
      "Menerima lalu membagikannya kepada pasien lain",
      "Menerima karena nilainya kecil dan tidak memengaruhi keputusan",
      "Meminta warga memberikannya kepada kepala puskesmas"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena menerima imbalan yang berkaitan dengan jabatan, padahal gratifikasi sekecil apa pun dilarang.",
      B: "Benar, karena sikap tersebut — menolak dengan sopan dan menjelaskan bahwa pelayanan kesehatan tidak memerlukan imbalan — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena menerima imbalan lalu menundanya, padahal pemberian yang berkaitan dengan jabatan harus ditolak sejak awal.",
      D: "Salah, karena menerima imbalan dengan alasan nilainya kecil, padahal besar-kecilnya nilai tidak mengubah sifat gratifikasi yang berkaitan dengan jabatan.",
      E: "Salah, karena jawaban yang benar adalah \"Menolak dengan sopan dan menjelaskan bahwa pelayanan kesehatan tidak memerlukan imbalan\"; opsi ini menyatakan \"Meminta warga memberikannya kepada kepala puskesmas\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 33,
    code: "INT-03",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang vendor memberikan diskon khusus 50 persen hanya kepada ASN bagian pengadaan, sementara pembeli lain tidak mendapatkannya. Sikap ASN tersebut yang paling berintegritas adalah…",
    options: [
      "Menerima diskon itu karena menghemat anggaran negara",
      "Menerima diskon itu lalu melaporkannya sebagai penghematan",
      "Menolak diskon khusus itu karena merupakan gratifikasi terselubung",
      "Menerima diskon itu asalkan tidak diketahui atasan",
      "Meminta vendor memberikan diskon yang sama kepada semua orang"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menolak diskon khusus itu karena merupakan gratifikasi terselubung\"; opsi ini menyatakan \"Menerima diskon itu karena menghemat anggaran negara\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Menolak diskon khusus itu karena merupakan gratifikasi terselubung\"; opsi ini menyatakan \"Menerima diskon itu lalu melaporkannya sebagai penghematan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — menolak diskon khusus itu karena merupakan gratifikasi terselubung — merupakan wujud integritas yang ditanyakan soal.",
      D: "Salah, karena jawaban yang benar adalah \"Menolak diskon khusus itu karena merupakan gratifikasi terselubung\"; opsi ini menyatakan \"Menerima diskon itu asalkan tidak diketahui atasan\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena meminta bagian keuntungan dari pelanggaran justru ikut terlibat dalam pelanggaran itu."
    },
    image: null,
    boss: null
  },
  {
    id: 34,
    code: "INT-04",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang pengusaha yang sedang mengajukan izin usaha menawarkan beasiswa penuh untuk anak pejabat yang memproses izinnya. Sikap pejabat tersebut yang paling tepat adalah…",
    options: [
      "Menerima karena beasiswa itu untuk anaknya, bukan untuk dirinya",
      "Menerima karena pengusaha itu memberikannya dengan tulus",
      "Menerima lalu melaporkan beasiswa itu ke atasan",
      "Menolak tawaran itu karena berkaitan dengan jabatannya dan berpotensi memengaruhi keputusan",
      "Meminta pengusaha memberikan beasiswa itu kepada anak pegawai lain"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Menerima karena beasiswa itu untuk anaknya, bukan untuk dirinya\" berarti menerima imbalan yang berkaitan dengan jabatan; pemberian untuk keluarga pejabat tetap merupakan gratifikasi yang berkaitan dengan jabatan, dan sikap yang benar adalah \"Menolak tawaran itu karena berkaitan dengan jabatannya dan berpotensi memengaruhi keputusan\".",
      B: "Salah, karena \"Menerima karena pengusaha itu memberikannya dengan tulus\" berarti menerima imbalan yang berkaitan dengan jabatan; ketulusan pemberi tidak mengubah sifat gratifikasi yang berkaitan dengan jabatan, dan sikap yang benar adalah \"Menolak tawaran itu karena berkaitan dengan jabatannya dan berpotensi memengaruhi keputusan\".",
      C: "Salah, karena menerima imbalan lalu menundanya, padahal pemberian yang berkaitan dengan jabatan harus ditolak sejak awal.",
      D: "Benar, karena sikap tersebut — menolak tawaran itu karena berkaitan dengan jabatannya dan berpotensi memengaruhi keputusan — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Menolak tawaran itu karena berkaitan dengan jabatannya dan berpotensi memengaruhi keputusan\"; opsi ini menyatakan \"Meminta pengusaha memberikan beasiswa itu kepada anak pegawai lain\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 35,
    code: "INT-05",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Saat acara perpisahan, sebuah perusahaan rekanan memberikan jam tangan mahal kepada pejabat yang selama ini mengurus kerja sama dengan perusahaan tersebut. Sikap pejabat yang paling mencerminkan integritas adalah…",
    options: [
      "Menerima karena itu hadiah perpisahan, bukan suap",
      "Menerima lalu menyumbangkannya ke panti asuhan",
      "Menerima karena kerja sama sudah berakhir",
      "Menerima asalkan harganya di bawah batas tertentu",
      "Menolak hadiah itu karena berkaitan dengan jabatannya"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena menerima imbalan yang berkaitan dengan jabatan, padahal gratifikasi sekecil apa pun dilarang.",
      B: "Salah, karena menerima imbalan lalu menundanya, padahal pemberian yang berkaitan dengan jabatan harus ditolak sejak awal.",
      C: "Salah, karena menerima imbalan dengan alasan nilainya kecil, padahal besar-kecilnya nilai tidak mengubah sifat gratifikasi yang berkaitan dengan jabatan.",
      D: "Salah, karena jawaban yang benar adalah \"Menolak hadiah itu karena berkaitan dengan jabatannya\"; opsi ini menyatakan \"Menerima asalkan harganya di bawah batas tertentu\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena saat acara perpisahan, sebuah perusahaan rekanan memberikan jam tangan mahal kepada pejabat yang selama ini mengurus kerja sama dengan perusahaan tersebut. Sikap pejabat yang paling mencerminkan integritas adalah menolak hadiah itu karena berkaitan dengan jabatannya."
    },
    image: null,
    boss: null
  },
  {
    id: 36,
    code: "INT-06",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang ASN menerima bingkisan dari pihak yang dilayaninya dan merasa tidak mungkin menolaknya karena pemberi bersikeras. Menurut ketentuan gratifikasi, bingkisan tersebut wajib dilaporkan kepada…",
    options: [
      "Atasan langsungnya saja",
      "Kepala daerah setempat",
      "Komisi Pemberantasan Korupsi (KPK)",
      "Kementerian Keuangan",
      "Badan Pemeriksa Keuangan"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Komisi Pemberantasan Korupsi (KPK)\"; opsi ini menyatakan \"Atasan langsungnya saja\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Komisi Pemberantasan Korupsi (KPK)\"; opsi ini menyatakan \"Kepala daerah setempat\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena seorang ASN menerima bingkisan dari pihak yang dilayaninya dan merasa tidak mungkin menolaknya karena pemberi bersikeras. Menurut ketentuan gratifikasi, bingkisan tersebut wajib dilaporkan kepada komisi Pemberantasan Korupsi (KPK).",
      D: "Salah, karena jawaban yang benar adalah \"Komisi Pemberantasan Korupsi (KPK)\"; opsi ini menyatakan \"Kementerian Keuangan\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Komisi Pemberantasan Korupsi (KPK)\"; opsi ini menyatakan \"Badan Pemeriksa Keuangan\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 37,
    code: "INT-07",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang ASN yang sedang mengaudit sebuah perusahaan diundang makan malam mewah oleh perusahaan itu di restoran bintang lima. Sikap ASN tersebut yang paling berintegritas adalah…",
    options: [
      "Menerima undangan itu karena hanya makan malam biasa",
      "Menerima undangan itu lalu membayar makanannya sendiri",
      "Menerima undangan itu asalkan tidak membahas audit",
      "Menerima undangan itu setelah audit selesai",
      "Menolak undangan itu karena dapat memengaruhi independensi audit"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menolak undangan itu karena dapat memengaruhi independensi audit\"; opsi ini menyatakan \"Menerima undangan itu karena hanya makan malam biasa\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Menolak undangan itu karena dapat memengaruhi independensi audit\"; opsi ini menyatakan \"Menerima undangan itu lalu membayar makanannya sendiri\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Menolak undangan itu karena dapat memengaruhi independensi audit\"; opsi ini menyatakan \"Menerima undangan itu asalkan tidak membahas audit\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menolak undangan itu karena dapat memengaruhi independensi audit\"; opsi ini menyatakan \"Menerima undangan itu setelah audit selesai\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena bintang adalah simbol sila ke-1 Pancasila (Ketuhanan Yang Maha Esa)."
    },
    image: null,
    boss: null
  },
  {
    id: 38,
    code: "INT-08",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang ASN menerima hadiah dari pemohon setelah layanan yang diminta pemohon itu selesai diproses. ASN itu berpendapat hadiah tersebut bukan gratifikasi karena layanannya sudah selesai. Pendapat yang benar adalah…",
    options: [
      "Pemberian setelah layanan selesai bukan gratifikasi sehingga boleh diterima",
      "Pemberian yang berkaitan dengan jabatan tetap merupakan gratifikasi walau layanan sudah selesai",
      "Pemberian itu boleh diterima asalkan nilainya kecil",
      "Pemberian itu boleh diterima jika diberikan secara terang-terangan",
      "Pemberian itu boleh diterima jika pemohon memberikannya dengan ikhlas"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — pemberian setelah layanan selesai bukan gratifikasi sehingga boleh diterima — merupakan wujud integritas yang ditanyakan soal.",
      B: "Salah, karena jawaban yang benar adalah \"Pemberian setelah layanan selesai bukan gratifikasi sehingga boleh diterima\"; opsi ini menyatakan \"Pemberian yang berkaitan dengan jabatan tetap merupakan gratifikasi walau layanan sudah selesai\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Pemberian setelah layanan selesai bukan gratifikasi sehingga boleh diterima\"; opsi ini menyatakan \"Pemberian itu boleh diterima asalkan nilainya kecil\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Pemberian setelah layanan selesai bukan gratifikasi sehingga boleh diterima\"; opsi ini menyatakan \"Pemberian itu boleh diterima jika diberikan secara terang-terangan\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Pemberian setelah layanan selesai bukan gratifikasi sehingga boleh diterima\"; opsi ini menyatakan \"Pemberian itu boleh diterima jika pemohon memberikannya dengan ikhlas\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 39,
    code: "INT-09",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang penyelenggara acara memberikan tiket konser gratis kepada ASN yang mengurus izin keramaian acara tersebut. Sikap ASN yang paling tepat adalah…",
    options: [
      "Menerima tiket itu karena hanya hiburan, bukan uang",
      "Menerima tiket itu lalu mengajak keluarganya menonton",
      "Menerima tiket itu setelah izin diterbitkan",
      "Menolak tiket itu karena berkaitan dengan jabatan yang sedang dijalankannya",
      "Menerima tiket itu asalkan tidak diketahui rekan kerja"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena menerima imbalan yang berkaitan dengan jabatan, padahal gratifikasi sekecil apa pun dilarang.",
      B: "Salah, karena jawaban yang benar adalah \"Menolak tiket itu karena berkaitan dengan jabatan yang sedang dijalankannya\"; opsi ini menyatakan \"Menerima tiket itu lalu mengajak keluarganya menonton\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Menolak tiket itu karena berkaitan dengan jabatan yang sedang dijalankannya\"; opsi ini menyatakan \"Menerima tiket itu setelah izin diterbitkan\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — menolak tiket itu karena berkaitan dengan jabatan yang sedang dijalankannya — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Menolak tiket itu karena berkaitan dengan jabatan yang sedang dijalankannya\"; opsi ini menyatakan \"Menerima tiket itu asalkan tidak diketahui rekan kerja\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 40,
    code: "INT-10",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang ASN di bagian penerimaan siswa baru menerima amplop dari orang tua calon siswa agar anaknya diterima di sekolah negeri favorit. Sikap ASN yang paling mencerminkan integritas adalah…",
    options: [
      "Menerima amplop itu karena seleksi belum dimulai",
      "Menolak amplop itu dan tetap menjalankan seleksi secara objektif",
      "Menerima amplop itu lalu membagikannya kepada panitia",
      "Menerima amplop itu asalkan anak tersebut memenuhi syarat",
      "Meminta orang tua itu memberikan amplopnya kepada kepala sekolah"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menolak amplop itu dan tetap menjalankan seleksi secara objektif\"; opsi ini menyatakan \"Menerima amplop itu karena seleksi belum dimulai\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — menolak amplop itu dan tetap menjalankan seleksi secara objektif — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Menolak amplop itu dan tetap menjalankan seleksi secara objektif\"; opsi ini menyatakan \"Menerima amplop itu lalu membagikannya kepada panitia\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menolak amplop itu dan tetap menjalankan seleksi secara objektif\"; opsi ini menyatakan \"Menerima amplop itu asalkan anak tersebut memenuhi syarat\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Menolak amplop itu dan tetap menjalankan seleksi secara objektif\"; opsi ini menyatakan \"Meminta orang tua itu memberikan amplopnya kepada kepala sekolah\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 41,
    code: "INT-11",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang karyawan perusahaan swasta memberikan hadiah kepada ASN yang sedang mengurus sertifikat tanah perusahaan itu. Sikap ASN yang paling berintegritas adalah…",
    options: [
      "Menerima hadiah itu karena perusahaan itu swasta, bukan pemerintah",
      "Menolak hadiah itu dan menjelaskan bahwa pengurusan sertifikat tidak memerlukan imbalan",
      "Menerima hadiah itu lalu mempercepat pengurusan sertifikatnya",
      "Menerima hadiah itu asalkan nilainya di bawah satu juta rupiah",
      "Meminta karyawan itu memberikan hadiahnya kepada atasannya"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menolak hadiah itu dan menjelaskan bahwa pengurusan sertifikat tidak memerlukan imbalan\"; opsi ini menyatakan \"Menerima hadiah itu karena perusahaan itu swasta, bukan pemerintah\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — menolak hadiah itu dan menjelaskan bahwa pengurusan sertifikat tidak memerlukan imbalan — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Menolak hadiah itu dan menjelaskan bahwa pengurusan sertifikat tidak memerlukan imbalan\"; opsi ini menyatakan \"Menerima hadiah itu lalu mempercepat pengurusan sertifikatnya\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menolak hadiah itu dan menjelaskan bahwa pengurusan sertifikat tidak memerlukan imbalan\"; opsi ini menyatakan \"Menerima hadiah itu asalkan nilainya di bawah satu juta rupiah\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Menolak hadiah itu dan menjelaskan bahwa pengurusan sertifikat tidak memerlukan imbalan\"; opsi ini menyatakan \"Meminta karyawan itu memberikan hadiahnya kepada atasannya\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 42,
    code: "INT-12",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Selama proyek pembangunan berjalan, sebuah perusahaan rekanan menyediakan kendaraan dinas untuk digunakan pejabat pengawas proyek secara pribadi. Sikap pejabat yang paling tepat adalah…",
    options: [
      "Menggunakan kendaraan itu karena menunjang pengawasan proyek",
      "Menggunakan kendaraan itu hanya pada akhir pekan",
      "Menggunakan kendaraan itu lalu mengembalikannya setelah proyek selesai",
      "Menolak fasilitas itu karena merupakan gratifikasi yang berkaitan dengan jabatan",
      "Menggunakan kendaraan itu asalkan bahan bakarnya dibayar sendiri"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menolak fasilitas itu karena merupakan gratifikasi yang berkaitan dengan jabatan\"; opsi ini menyatakan \"Menggunakan kendaraan itu karena menunjang pengawasan proyek\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Menolak fasilitas itu karena merupakan gratifikasi yang berkaitan dengan jabatan\"; opsi ini menyatakan \"Menggunakan kendaraan itu hanya pada akhir pekan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Menolak fasilitas itu karena merupakan gratifikasi yang berkaitan dengan jabatan\"; opsi ini menyatakan \"Menggunakan kendaraan itu lalu mengembalikannya setelah proyek selesai\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — menolak fasilitas itu karena merupakan gratifikasi yang berkaitan dengan jabatan — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Menolak fasilitas itu karena merupakan gratifikasi yang berkaitan dengan jabatan\"; opsi ini menyatakan \"Menggunakan kendaraan itu asalkan bahan bakarnya dibayar sendiri\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 43,
    code: "INT-13",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN rajin datang tepat waktu dan bekerja sungguh-sungguh saat ada inspeksi dari atasan, tetapi sering datang terlambat dan bermalas-malasan saat tidak ada yang mengawasi. Sikap ASN tersebut menunjukkan…",
    options: [
      "Kedisiplinan yang tinggi dalam bekerja",
      "Kemampuan menyesuaikan diri dengan situasi",
      "Kecerdasan dalam membaca suasana kantor",
      "Sikap profesional yang patut dicontoh",
      "Tidak adanya konsistensi antara sikap dan tindakan, sehingga bukan integritas"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena kedisiplinan yang hanya muncul saat diawasi bukanlah integritas, karena integritas menuntut konsistensi sikap dan tindakan baik diawasi maupun tidak.",
      B: "Salah, karena menyesuaikan diri dengan situasi bukanlah integritas, karena integritas menuntut sikap yang konsisten baik diawasi maupun tidak.",
      C: "Salah, karena pandai membaca suasana bukanlah integritas, karena integritas menuntut sikap yang konsisten baik diawasi maupun tidak.",
      D: "Salah, karena bersikap baik hanya saat diawasi bukanlah profesionalisme yang berintegritas, karena integritas menuntut konsistensi sikap dan tindakan.",
      E: "Benar, karena sikap tersebut — tidak adanya konsistensi antara sikap dan tindakan, sehingga bukan integritas — merupakan wujud integritas yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 44,
    code: "INT-14",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN selalu menolak pungutan liar, baik saat atasannya berada di kantor maupun saat atasannya sedang dinas ke luar kota. Sikap ASN tersebut menunjukkan…",
    options: [
      "Integritas, yaitu keselarasan sikap dan tindakan tanpa tergantung diawasi atau tidak",
      "Ketidakmampuan ASN itu bergaul dengan rekan kerjanya",
      "Sikap kaku yang menyulitkan pelayanan",
      "Keinginan ASN itu mencari perhatian atasan",
      "Sikap yang hanya menguntungkan dirinya sendiri"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — integritas, yaitu keselarasan sikap dan tindakan tanpa tergantung diawasi atau tidak — merupakan wujud integritas yang ditanyakan soal.",
      B: "Salah, karena menafsirkan ketegasan menolak pungutan liar sebagai kelemahan bergaul, padahal itu wujud integritas.",
      C: "Salah, karena menafsirkan ketegasan menolak pungutan liar sebagai kekakuan, padahal itu wujud integritas.",
      D: "Salah, karena motif popularitas, padahal pengabdian yang ditanyakan soal dilakukan demi bangsa, bukan demi sorotan.",
      E: "Salah, karena menafsirkan penolakan pungutan liar sebagai kepentingan diri, padahal itu wujud integritas yang konsisten."
    },
    image: null,
    boss: null
  },
  {
    id: 45,
    code: "INT-15",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang pejabat sering berpidato tentang pentingnya pemberantasan korupsi di depan umum, tetapi diam-diam menerima suap dari pengusaha yang mengurus proyek di instansinya. Sikap pejabat tersebut menunjukkan…",
    options: [
      "Kemampuan berpidato yang baik di depan umum",
      "Kecerdasan dalam menjaga citra di mata publik",
      "Tidak adanya keselarasan antara perkataan dan perbuatan",
      "Sikap yang realistis dalam dunia birokrasi",
      "Kepatuhan pada aturan yang berlaku di instansinya"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Tidak adanya keselarasan antara perkataan dan perbuatan\"; opsi ini menyatakan \"Kemampuan berpidato yang baik di depan umum\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Tidak adanya keselarasan antara perkataan dan perbuatan\"; opsi ini menyatakan \"Kecerdasan dalam menjaga citra di mata publik\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena seorang pejabat sering berpidato tentang pentingnya pemberantasan korupsi di depan umum, tetapi diam-diam menerima suap dari pengusaha yang mengurus proyek di instansinya. Sikap pejabat tersebut menunjukkan tidak adanya keselarasan antara perkataan dan perbuatan.",
      D: "Salah, karena jawaban yang benar adalah \"Tidak adanya keselarasan antara perkataan dan perbuatan\"; opsi ini menyatakan \"Sikap yang realistis dalam dunia birokrasi\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Tidak adanya keselarasan antara perkataan dan perbuatan\"; opsi ini menyatakan \"Kepatuhan pada aturan yang berlaku di instansinya\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 46,
    code: "INT-16",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang bendahara selalu membuat laporan keuangan secara jujur dan teliti, meskipun tidak ada yang memeriksa laporannya. Sikap bendahara tersebut mencerminkan nilai…",
    options: [
      "Nasionalisme",
      "Profesionalisme semata",
      "Kedisiplinan waktu",
      "Patriotisme",
      "Integritas"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Integritas\"; opsi ini menyatakan \"Nasionalisme\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Integritas\"; opsi ini menyatakan \"Profesionalisme semata\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Integritas\"; opsi ini menyatakan \"Kedisiplinan waktu\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Integritas\"; opsi ini menyatakan \"Patriotisme\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena seorang bendahara selalu membuat laporan keuangan secara jujur dan teliti, meskipun tidak ada yang memeriksa laporannya. Sikap bendahara tersebut mencerminkan nilai Integritas."
    },
    image: null,
    boss: null
  },
  {
    id: 47,
    code: "INT-17",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang guru diminta teman dekatnya membocorkan soal ujian yang akan diujikan esok hari. Guru itu menolak permintaan tersebut meskipun temannya itu sudah lama dikenalnya. Sikap guru tersebut menunjukkan…",
    options: [
      "Konsistensi memegang kejujuran tanpa memandang siapa yang meminta",
      "Ketidakpedulian guru itu pada pertemanan",
      "Sikap guru itu yang terlalu kaku dalam bergaul",
      "Keinginan guru itu menjaga rahasia soal demi promosi jabatan",
      "Ketidakmampuan guru itu membantu teman dekatnya"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — konsistensi memegang kejujuran tanpa memandang siapa yang meminta — merupakan wujud integritas yang ditanyakan soal.",
      B: "Salah, karena jawaban yang benar adalah \"Konsistensi memegang kejujuran tanpa memandang siapa yang meminta\"; opsi ini menyatakan \"Ketidakpedulian guru itu pada pertemanan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Konsistensi memegang kejujuran tanpa memandang siapa yang meminta\"; opsi ini menyatakan \"Sikap guru itu yang terlalu kaku dalam bergaul\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Konsistensi memegang kejujuran tanpa memandang siapa yang meminta\"; opsi ini menyatakan \"Keinginan guru itu menjaga rahasia soal demi promosi jabatan\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Konsistensi memegang kejujuran tanpa memandang siapa yang meminta\"; opsi ini menyatakan \"Ketidakmampuan guru itu membantu teman dekatnya\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 48,
    code: "INT-18",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN berjanji kepada warga akan menyelesaikan pengaduan dalam waktu tiga hari. Ia tetap menepati janji itu meskipun atasannya memintanya menunda dan tidak ada warga yang menagihnya. Sikap ASN tersebut mencerminkan…",
    options: [
      "Kepatuhan mutlak pada perintah atasan",
      "Ketidakmampuan ASN itu mengatur prioritas kerja",
      "Sikap yang mengabaikan arahan pimpinan",
      "Integritas, yaitu menepati ucapan dengan tindakan",
      "Keinginan ASN itu mencari popularitas di mata warga"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Integritas, yaitu menepati ucapan dengan tindakan\"; opsi ini menyatakan \"Kepatuhan mutlak pada perintah atasan\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Integritas, yaitu menepati ucapan dengan tindakan\"; opsi ini menyatakan \"Ketidakmampuan ASN itu mengatur prioritas kerja\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena mengabaikan masalah tanpa peduli dampaknya bukan sikap bela negara; berita harus diperiksa kebenarannya dan tidak disebarkan bila belum terverifikasi.",
      D: "Benar, karena seorang ASN berjanji kepada warga akan menyelesaikan pengaduan dalam waktu tiga hari. Ia tetap menepati janji itu meskipun atasannya memintanya menunda dan tidak ada warga yang menagihnya. Sikap ASN tersebut mencerminkan integritas, yaitu menepati ucapan dengan tindakan.",
      E: "Salah, karena motif popularitas, padahal pengabdian yang ditanyakan soal dilakukan demi bangsa, bukan demi sorotan."
    },
    image: null,
    boss: null
  },
  {
    id: 49,
    code: "INT-19",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang pegawai melayani warga dengan ramah dan sabar, baik saat kantor sedang ramai maupun saat sedang sepi. Sikap pegawai tersebut menunjukkan…",
    options: [
      "Kemampuan pegawai itu mengatur emosi sesaat",
      "Konsistensi sikap dalam melayani tanpa tergantung situasi",
      "Keinginan pegawai itu dipuji oleh warga",
      "Kepatuhan pegawai itu pada aturan jam kerja",
      "Sikap pegawai itu yang berlebihan dalam melayani"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Keinginan pegawai itu dipuji oleh warga\"; opsi ini menyatakan \"Kemampuan pegawai itu mengatur emosi sesaat\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Keinginan pegawai itu dipuji oleh warga\"; opsi ini menyatakan \"Konsistensi sikap dalam melayani tanpa tergantung situasi\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena seorang pegawai melayani warga dengan ramah dan sabar, baik saat kantor sedang ramai maupun saat sedang sepi. Sikap pegawai tersebut menunjukkan keinginan pegawai itu dipuji oleh warga.",
      D: "Salah, karena jawaban yang benar adalah \"Keinginan pegawai itu dipuji oleh warga\"; opsi ini menyatakan \"Kepatuhan pegawai itu pada aturan jam kerja\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Keinginan pegawai itu dipuji oleh warga\"; opsi ini menyatakan \"Sikap pegawai itu yang berlebihan dalam melayani\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 50,
    code: "INT-20",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang pejabat hidup sederhana sesuai dengan penghasilannya, meskipun ia berwenang mengelola anggaran besar. Gaya hidup pejabat tersebut menunjukkan…",
    options: [
      "Ketidakmampuan pejabat itu menikmati hasil kerjanya",
      "Keselarasan antara ucapan anti korupsi dan tindakan nyata dalam kehidupan sehari-hari",
      "Sikap pejabat itu yang tidak peduli pada penampilan",
      "Keinginan pejabat itu menarik simpati masyarakat",
      "Ketidaktahuan pejabat itu tentang gaya hidup modern"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Keselarasan antara ucapan anti korupsi dan tindakan nyata dalam kehidupan sehari-hari\"; opsi ini menyatakan \"Ketidakmampuan pejabat itu menikmati hasil kerjanya\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — keselarasan antara ucapan anti korupsi dan tindakan nyata dalam kehidupan sehari-hari — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Keselarasan antara ucapan anti korupsi dan tindakan nyata dalam kehidupan sehari-hari\"; opsi ini menyatakan \"Sikap pejabat itu yang tidak peduli pada penampilan\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Keselarasan antara ucapan anti korupsi dan tindakan nyata dalam kehidupan sehari-hari\"; opsi ini menyatakan \"Keinginan pejabat itu menarik simpati masyarakat\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Keselarasan antara ucapan anti korupsi dan tindakan nyata dalam kehidupan sehari-hari\"; opsi ini menyatakan \"Ketidaktahuan pejabat itu tentang gaya hidup modern\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 51,
    code: "INT-21",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN diminta rekan kerjanya menandatangani dokumen yang isinya tidak sesuai dengan kenyataan. ASN itu menolak meskipun rekan tersebut menekannya dan berjanji tidak akan ada yang tahu. Sikap ASN tersebut mencerminkan…",
    options: [
      "Ketidakmampuan ASN itu bekerja sama dalam tim",
      "Sikap ASN itu yang mempersulit pekerjaan rekan",
      "Keinginan ASN itu menjaga jarak dari rekan kerjanya",
      "Integritas, yaitu berpegang pada kebenaran walau ditekan dan tanpa pengawasan",
      "Sikap ASN itu yang takut pada sanksi atasan"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Integritas, yaitu berpegang pada kebenaran walau ditekan dan tanpa pengawasan\"; opsi ini menyatakan \"Ketidakmampuan ASN itu bekerja sama dalam tim\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Integritas, yaitu berpegang pada kebenaran walau ditekan dan tanpa pengawasan\"; opsi ini menyatakan \"Sikap ASN itu yang mempersulit pekerjaan rekan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Integritas, yaitu berpegang pada kebenaran walau ditekan dan tanpa pengawasan\"; opsi ini menyatakan \"Keinginan ASN itu menjaga jarak dari rekan kerjanya\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — integritas, yaitu berpegang pada kebenaran walau ditekan dan tanpa pengawasan — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Integritas, yaitu berpegang pada kebenaran walau ditekan dan tanpa pengawasan\"; opsi ini menyatakan \"Sikap ASN itu yang takut pada sanksi atasan\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 52,
    code: "INT-22",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang bendahara menemukan kesalahan pengetikan angka dalam laporan anggaran yang sudah disusun. Sikap yang paling mencerminkan kejujuran dalam jabatan adalah…",
    options: [
      "Membiarkan kesalahan itu karena jumlahnya kecil",
      "Menyembunyikan kesalahan itu agar tidak ditegur atasan",
      "Memperbaiki kesalahan itu sesuai prosedur dan melaporkannya kepada atasan",
      "Meminta rekan bendahara menanggung kesalahan itu",
      "Menghapus laporan itu dan membuat laporan baru tanpa jejak"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Membiarkan kesalahan itu karena jumlahnya kecil\" berarti membiarkan kesalahan, bukan mengakui dan memperbaikinya sesuai prosedur; sikap yang benar adalah \"Memperbaiki kesalahan itu sesuai prosedur dan melaporkannya kepada atasan\".",
      B: "Salah, karena \"Menyembunyikan kesalahan itu agar tidak ditegur atasan\" berarti menyembunyikan kesalahan, bukan mengakui dan memperbaikinya sesuai prosedur; sikap yang benar adalah \"Memperbaiki kesalahan itu sesuai prosedur dan melaporkannya kepada atasan\".",
      C: "Benar, karena sikap tersebut — memperbaiki kesalahan itu sesuai prosedur dan melaporkannya kepada atasan — merupakan wujud integritas yang ditanyakan soal.",
      D: "Salah, karena melempar tanggung jawab kepada orang lain, padahal kejujuran menuntut kesalahan diakui sendiri.",
      E: "Salah, karena \"Menghapus laporan itu dan membuat laporan baru tanpa jejak\" berarti menghilangkan jejak kesalahan, bukan memperbaikinya sesuai prosedur; sikap yang benar adalah \"Memperbaiki kesalahan itu sesuai prosedur dan melaporkannya kepada atasan\"."
    },
    image: null,
    boss: null
  },
  {
    id: 53,
    code: "INT-23",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang ASN mengetahui rekan kerjanya menggunakan ijazah palsu untuk naik pangkat. Sikap ASN yang paling berintegritas adalah…",
    options: [
      "Membiarkannya karena bukan urusannya",
      "Menggunakan informasi itu untuk menekan rekan tersebut",
      "Melaporkan temuan itu melalui jalur yang berlaku di instansinya",
      "Menasihati rekan itu secara diam-diam tanpa melapor",
      "Menyebarkan informasi itu kepada seluruh pegawai"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena membiarkan rekan memakai ijazah palsu berarti menutupi pelanggaran; kejujuran menuntut pelanggaran diakui dan ditindaklanjuti sesuai prosedur.",
      B: "Salah, karena menggunakan informasi ijazah palsu untuk menekan rekan adalah pemerasan — memanfaatkan pelanggaran orang lain untuk kepentingan sendiri, bukan sikap berintegritas; temuan pelanggaran harus dilaporkan melalui jalur yang berlaku.",
      C: "Benar, karena melaporkan temuan ijazah palsu melalui jalur yang berlaku di instansi adalah sikap berintegritas: pelanggaran ditindaklanjuti secara resmi, bukan didiamkan, ditekan, atau disebarluaskan.",
      D: "Salah, karena menasihati secara diam-diam tanpa melapor tidak menyelesaikan pelanggaran; temuan harus dilaporkan melalui jalur yang berlaku.",
      E: "Salah, karena menyebarkan informasi tanpa jalur resmi, padahal temuan pelanggaran harus dilaporkan melalui mekanisme yang berlaku."
    },
    image: null,
    boss: null
  },
  {
    id: 54,
    code: "INT-24",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang panitia seleksi pegawai ditawari bocoran soal oleh pihak tertentu agar peserta tertentu diloloskan. Sikap panitia yang paling mencerminkan kejujuran dalam jabatan adalah…",
    options: [
      "Menerima bocoran itu lalu membagikannya kepada semua peserta",
      "Menerima bocoran itu asalkan tidak diketahui peserta lain",
      "Menerima bocoran itu lalu menggunakannya sebagian saja",
      "Menerima bocoran itu untuk dipelajari sendiri",
      "Menolak bocoran itu dan menjaga kerahasiaan serta objektivitas seleksi"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menolak bocoran itu dan menjaga kerahasiaan serta objektivitas seleksi\"; opsi ini menyatakan \"Menerima bocoran itu lalu membagikannya kepada semua peserta\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Menolak bocoran itu dan menjaga kerahasiaan serta objektivitas seleksi\"; opsi ini menyatakan \"Menerima bocoran itu asalkan tidak diketahui peserta lain\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Menolak bocoran itu dan menjaga kerahasiaan serta objektivitas seleksi\"; opsi ini menyatakan \"Menerima bocoran itu lalu menggunakannya sebagian saja\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menolak bocoran itu dan menjaga kerahasiaan serta objektivitas seleksi\"; opsi ini menyatakan \"Menerima bocoran itu untuk dipelajari sendiri\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap tersebut — menolak bocoran itu dan menjaga kerahasiaan serta objektivitas seleksi — merupakan wujud integritas yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 55,
    code: "INT-25",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang pejabat mengisi Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) dengan mencantumkan seluruh asetnya secara lengkap dan benar, termasuk aset yang diperoleh sebelum menjabat. Sikap pejabat tersebut mencerminkan…",
    options: [
      "Kejujuran dan tanggung jawab dalam jabatan publik",
      "Keinginan pejabat itu dipuji oleh pemeriksa",
      "Kewajiban administratif yang memberatkan pejabat",
      "Sikap pejabat itu yang tidak memahami aturan LHKPN",
      "Upaya pejabat itu menghindari pemeriksaan lebih lanjut"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena seorang pejabat mengisi Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) dengan mencantumkan seluruh asetnya secara lengkap dan benar, termasuk aset yang diperoleh sebelum menjabat. Sikap pejabat tersebut mencerminkan kejujuran dan tanggung jawab dalam jabatan publik.",
      B: "Salah, karena jawaban yang benar adalah \"Kejujuran dan tanggung jawab dalam jabatan publik\"; opsi ini menyatakan \"Keinginan pejabat itu dipuji oleh pemeriksa\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Kejujuran dan tanggung jawab dalam jabatan publik\"; opsi ini menyatakan \"Kewajiban administratif yang memberatkan pejabat\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Kejujuran dan tanggung jawab dalam jabatan publik\"; opsi ini menyatakan \"Sikap pejabat itu yang tidak memahami aturan LHKPN\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh."
    },
    image: null,
    boss: null
  },
  {
    id: 56,
    code: "INT-26",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Menjelang audit tahunan, atasan meminta seorang ASN memasukkan nota perjalanan dinas fiktif ke dalam berkas pertanggungjawaban agar serapan anggaran terlihat optimal. Sikap ASN yang paling mencerminkan integritas adalah…",
    options: [
      "Memenuhi permintaan atasan demi kekompakan tim",
      "Menolak dan menyusun laporan sesuai transaksi yang benar-benar terjadi",
      "Memasukkan sebagian nota fiktif saja agar tidak ketahuan",
      "Mengundurkan diri dari kepanitiaan tanpa memberi alasan",
      "Meminta atasan membuat sendiri berkas tersebut"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menolak dan menyusun laporan sesuai transaksi yang benar-benar terjadi\"; opsi ini menyatakan \"Memenuhi permintaan atasan demi kekompakan tim\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — menolak dan menyusun laporan sesuai transaksi yang benar-benar terjadi — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Menolak dan menyusun laporan sesuai transaksi yang benar-benar terjadi\"; opsi ini menyatakan \"Memasukkan sebagian nota fiktif saja agar tidak ketahuan\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menolak dan menyusun laporan sesuai transaksi yang benar-benar terjadi\"; opsi ini menyatakan \"Mengundurkan diri dari kepanitiaan tanpa memberi alasan\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Menolak dan menyusun laporan sesuai transaksi yang benar-benar terjadi\"; opsi ini menyatakan \"Meminta atasan membuat sendiri berkas tersebut\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 57,
    code: "INT-27",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang pegawai menyadari telah salah menginput data penerima bantuan sehingga ada warga yang tidak menerima haknya. Sikap pegawai yang paling berintegritas adalah…",
    options: [
      "Membiarkan kesalahan itu karena sudah terlanjur",
      "Menyalahkan sistem aplikasi yang digunakan",
      "Meminta warga itu menunggu sampai periode berikutnya",
      "Menyembunyikan kesalahan itu agar tidak ditegur",
      "Mengakui kesalahan, memperbaiki data, dan memastikan warga menerima haknya"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Membiarkan kesalahan itu karena sudah terlanjur\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengakui kesalahan, memperbaiki data, dan memastikan warga menerima haknya\".",
      B: "Salah, karena jawaban yang benar adalah \"Mengakui kesalahan, memperbaiki data, dan memastikan warga menerima haknya\"; opsi ini menyatakan \"Menyalahkan sistem aplikasi yang digunakan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Mengakui kesalahan, memperbaiki data, dan memastikan warga menerima haknya\"; opsi ini menyatakan \"Meminta warga itu menunggu sampai periode berikutnya\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena \"Menyembunyikan kesalahan itu agar tidak ditegur\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengakui kesalahan, memperbaiki data, dan memastikan warga menerima haknya\".",
      E: "Benar, karena sikap tersebut — mengakui kesalahan, memperbaiki data, dan memastikan warga menerima haknya — merupakan wujud integritas yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 58,
    code: "INT-28",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang ASN selalu mengisi daftar hadir sesuai dengan waktu kedatangannya yang sebenarnya, meskipun tidak ada petugas yang memeriksa daftar hadir itu. Sikap ASN tersebut menunjukkan…",
    options: [
      "Ketidakpedulian ASN itu pada aturan kehadiran",
      "Kejujuran dalam hal kecil sebagai wujud integritas",
      "Sikap ASN itu yang terlalu kaku pada aturan",
      "Keinginan ASN itu memperoleh penilaian kinerja yang baik",
      "Ketidaktahuan ASN itu bahwa daftar hadir tidak diperiksa"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Sikap ASN itu yang terlalu kaku pada aturan\"; opsi ini menyatakan \"Ketidakpedulian ASN itu pada aturan kehadiran\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Sikap ASN itu yang terlalu kaku pada aturan\"; opsi ini menyatakan \"Kejujuran dalam hal kecil sebagai wujud integritas\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena seorang ASN selalu mengisi daftar hadir sesuai dengan waktu kedatangannya yang sebenarnya, meskipun tidak ada petugas yang memeriksa daftar hadir itu. Sikap ASN tersebut menunjukkan sikap ASN itu yang terlalu kaku pada aturan.",
      D: "Salah, karena jawaban yang benar adalah \"Sikap ASN itu yang terlalu kaku pada aturan\"; opsi ini menyatakan \"Keinginan ASN itu memperoleh penilaian kinerja yang baik\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Sikap ASN itu yang terlalu kaku pada aturan\"; opsi ini menyatakan \"Ketidaktahuan ASN itu bahwa daftar hadir tidak diperiksa\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 59,
    code: "INT-29",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang pejabat menemukan data penerima bantuan sosial yang dimanipulasi agar keluarganya mendapat bagian lebih besar. Sikap pejabat yang paling mencerminkan kejujuran dalam jabatan adalah…",
    options: [
      "Membiarkan manipulasi itu karena dilakukan oleh keluarganya",
      "Menolak memanipulasi data dan memastikan bantuan disalurkan sesuai ketentuan",
      "Meminta keluarganya mengembalikan sebagian bantuan itu",
      "Menyembunyikan manipulasi itu dari pemeriksa",
      "Memindahkan data itu ke daerah lain agar tidak ketahuan"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena membiarkan manipulasi data bantuan sosial hanya karena dilakukan oleh keluarga adalah pembiaran kecurangan dan nepotisme, bukan kejujuran; bantuan harus disalurkan sesuai ketentuan.",
      B: "Benar, karena menolak memanipulasi data dan memastikan bantuan disalurkan sesuai ketentuan adalah sikap jujur dalam jabatan, tanpa memandang siapa pelakunya.",
      C: "Salah, karena meminta bagian keuntungan dari pelanggaran justru ikut terlibat dalam pelanggaran itu.",
      D: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur.",
      E: "Salah, karena memindahkan data itu ke daerah lain agar tidak ketahuan adalah menutupi kecurangan, bukan kejujuran."
    },
    image: null,
    boss: null
  },
  {
    id: 60,
    code: "INT-30",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Dalam pengadaan barang kantor, seorang ASN menolak tawaran pemasok yang menaikkan harga barang (mark-up) dengan imbalan sebagian keuntungan untuk dirinya. Sikap ASN tersebut mencerminkan…",
    options: [
      "Ketidakmampuan ASN itu bernegosiasi dengan pemasok",
      "Keinginan ASN itu mencari pemasok yang lebih murah",
      "Sikap ASN itu yang mempersulit proses pengadaan",
      "Kejujuran dalam jabatan dan penolakan terhadap penyalahgunaan wewenang",
      "Ketidaktahuan ASN itu tentang harga pasar barang tersebut"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Kejujuran dalam jabatan dan penolakan terhadap penyalahgunaan wewenang\"; opsi ini menyatakan \"Ketidakmampuan ASN itu bernegosiasi dengan pemasok\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Kejujuran dalam jabatan dan penolakan terhadap penyalahgunaan wewenang\"; opsi ini menyatakan \"Keinginan ASN itu mencari pemasok yang lebih murah\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Kejujuran dalam jabatan dan penolakan terhadap penyalahgunaan wewenang\"; opsi ini menyatakan \"Sikap ASN itu yang mempersulit proses pengadaan\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — kejujuran dalam jabatan dan penolakan terhadap penyalahgunaan wewenang — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Kejujuran dalam jabatan dan penolakan terhadap penyalahgunaan wewenang\"; opsi ini menyatakan \"Ketidaktahuan ASN itu tentang harga pasar barang tersebut\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 61,
    code: "BEL-01",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Berikut ini yang termasuk nilai dasar bela negara menurut UU Nomor 23 Tahun 2019 adalah…",
    options: [
      "Sadar berbangsa dan bernegara",
      "Setia kepada golongan sendiri di atas kepentingan negara",
      "Mengutamakan kepentingan pribadi dalam setiap keputusan",
      "Menolak segala bentuk perubahan dalam masyarakat",
      "Mementingkan kelompok suku di atas persatuan bangsa"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena berikut ini yang termasuk nilai dasar bela negara menurut UU Nomor 23 Tahun 2019 adalah sadar berbangsa dan bernegara.",
      B: "Salah, karena kesetiaan pada golongan di atas negara, padahal bela negara menuntut kesetiaan pada Pancasila dan kepentingan bangsa.",
      C: "Salah, karena \"Mengutamakan kepentingan pribadi dalam setiap keputusan\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Sadar berbangsa dan bernegara\".",
      D: "Salah, karena menolak perubahan, padahal nilai dasar bela negara menuntut kesadaran berbangsa yang dinamis, bukan sikap statis.",
      E: "Salah, karena \"Mementingkan kelompok suku di atas persatuan bangsa\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Sadar berbangsa dan bernegara\"."
    },
    image: null,
    boss: null
  },
  {
    id: 62,
    code: "BEL-02",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang siswa mengikuti upacara bendera setiap hari Senin dengan khidmat, menyanyikan lagu Indonesia Raya dengan sungguh-sungguh, dan menghormati bendera Merah Putih. Sikap siswa tersebut merupakan wujud nilai dasar bela negara, yaitu…",
    options: [
      "Kemampuan awal bela negara",
      "Cinta tanah air",
      "Rela berkorban untuk bangsa dan negara",
      "Sadar berbangsa dan bernegara",
      "Setia pada Pancasila sebagai ideologi negara"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\".",
      B: "Benar, karena sikap tersebut — cinta tanah air — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      C: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\".",
      D: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\".",
      E: "Salah, karena \"Setia pada Pancasila sebagai ideologi negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\"."
    },
    image: null,
    boss: null
  },
  {
    id: 63,
    code: "BEL-03",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Ketika terjadi banjir besar di daerah lain, seorang pemuda meninggalkan pekerjaannya selama seminggu untuk menjadi relawan evakuasi dan penyaluran bantuan. Sikap pemuda tersebut mencerminkan nilai dasar bela negara, yaitu…",
    options: [
      "Kemampuan awal bela negara",
      "Sadar berbangsa dan bernegara",
      "Rela berkorban untuk bangsa dan negara",
      "Cinta tanah air",
      "Setia pada Pancasila sebagai ideologi negara"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\".",
      B: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\".",
      C: "Benar, karena sikap tersebut — rela berkorban untuk bangsa dan negara — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      D: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\".",
      E: "Salah, karena \"Setia pada Pancasila sebagai ideologi negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\"."
    },
    image: null,
    boss: null
  },
  {
    id: 64,
    code: "BEL-04",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang warga negara selalu menaati peraturan lalu lintas, membayar pajak tepat waktu, dan tidak menyebarkan berita yang belum jelas kebenarannya. Sikap warga tersebut merupakan wujud nilai dasar bela negara, yaitu…",
    options: [
      "Kemampuan awal bela negara",
      "Rela berkorban untuk bangsa dan negara",
      "Setia pada Pancasila sebagai ideologi negara",
      "Sadar berbangsa dan bernegara",
      "Cinta tanah air"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\".",
      B: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\".",
      C: "Salah, karena \"Setia pada Pancasila sebagai ideologi negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\".",
      D: "Benar, karena seorang warga negara selalu menaati peraturan lalu lintas, membayar pajak tepat waktu, dan tidak menyebarkan berita yang belum jelas kebenarannya. Sikap warga tersebut merupakan wujud nilai dasar bela negara, yaitu sadar berbangsa dan bernegara.",
      E: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\"."
    },
    image: null,
    boss: null
  },
  {
    id: 65,
    code: "BEL-05",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang pelajar menolak ajakan temannya untuk mengikuti kelompok yang menyebarkan paham yang menolak Pancasila sebagai dasar negara. Sikap pelajar tersebut mencerminkan nilai dasar bela negara, yaitu…",
    options: [
      "Kemampuan awal bela negara",
      "Cinta tanah air",
      "Sadar berbangsa dan bernegara",
      "Rela berkorban untuk bangsa dan negara",
      "Setia pada Pancasila sebagai ideologi negara"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      B: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      C: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      D: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      E: "Benar, karena seorang pelajar menolak ajakan temannya untuk mengikuti kelompok yang menyebarkan paham yang menolak Pancasila sebagai dasar negara. Sikap pelajar tersebut mencerminkan nilai dasar bela negara, yaitu setia pada Pancasila sebagai ideologi negara."
    },
    image: null,
    boss: null
  },
  {
    id: 66,
    code: "BEL-06",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang mahasiswa mengikuti pendidikan kewarganegaraan dan pelatihan dasar kemiliteran yang diselenggarakan kampusnya dengan sungguh-sungguh. Kegiatan mahasiswa tersebut merupakan wujud nilai dasar bela negara, yaitu…",
    options: [
      "Cinta tanah air",
      "Sadar berbangsa dan bernegara",
      "Kemampuan awal bela negara",
      "Rela berkorban untuk bangsa dan negara",
      "Setia pada Pancasila sebagai ideologi negara"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"kemampuan awal bela negara\".",
      B: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"kemampuan awal bela negara\".",
      C: "Benar, karena seorang mahasiswa mengikuti pendidikan kewarganegaraan dan pelatihan dasar kemiliteran yang diselenggarakan kampusnya dengan sungguh-sungguh. Kegiatan mahasiswa tersebut merupakan wujud nilai dasar bela negara, yaitu kemampuan awal bela negara.",
      D: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"kemampuan awal bela negara\".",
      E: "Salah, karena \"Setia pada Pancasila sebagai ideologi negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"kemampuan awal bela negara\"."
    },
    image: null,
    boss: null
  },
  {
    id: 67,
    code: "BEL-07",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Berikut ini sikap yang TIDAK mencerminkan nilai dasar bela negara adalah…",
    options: [
      "Mengikuti upacara bendera dengan khidmat",
      "Membayar pajak tepat waktu",
      "Menjaga kerukunan antarwarga yang berbeda suku",
      "Mempelajari sejarah perjuangan bangsa",
      "Menyebarkan ujaran kebencian terhadap kelompok lain"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menyebarkan ujaran kebencian terhadap kelompok lain\"; opsi ini menyatakan \"Mengikuti upacara bendera dengan khidmat\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Menyebarkan ujaran kebencian terhadap kelompok lain\"; opsi ini menyatakan \"Membayar pajak tepat waktu\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Menyebarkan ujaran kebencian terhadap kelompok lain\"; opsi ini menyatakan \"Menjaga kerukunan antarwarga yang berbeda suku\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menyebarkan ujaran kebencian terhadap kelompok lain\"; opsi ini menyatakan \"Mempelajari sejarah perjuangan bangsa\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena berikut ini sikap yang TIDAK mencerminkan nilai dasar bela negara adalah menyebarkan ujaran kebencian terhadap kelompok lain."
    },
    image: null,
    boss: null
  },
  {
    id: 68,
    code: "BEL-08",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Jumlah nilai dasar bela negara menurut UU Nomor 23 Tahun 2019 adalah…",
    options: [
      "Lima",
      "Tiga",
      "Empat",
      "Dua",
      "Enam"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena jumlah nilai dasar bela negara menurut UU Nomor 23 Tahun 2019 adalah Lima.",
      B: "Salah, karena \"Tiga\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Lima\".",
      C: "Salah, karena \"Empat\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Lima\".",
      D: "Salah, karena \"Dua\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Lima\".",
      E: "Salah, karena \"Enam\" adalah penulisan yang salah; bentuk baku yang benar adalah \"Lima\"."
    },
    image: null,
    boss: null
  },
  {
    id: 69,
    code: "BEL-09",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang ASN rela mengorbankan waktu libur dan sebagian penghasilannya untuk membantu korban bencana alam di daerah lain. Nilai dasar bela negara yang diwujudkan ASN tersebut adalah…",
    options: [
      "Sadar berbangsa dan bernegara",
      "Cinta tanah air",
      "Setia pada Pancasila sebagai ideologi negara",
      "Rela berkorban untuk bangsa dan negara",
      "Kemampuan awal bela negara"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\".",
      B: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\".",
      C: "Salah, karena \"Setia pada Pancasila sebagai ideologi negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\".",
      D: "Benar, karena sikap tersebut — rela berkorban untuk bangsa dan negara — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      E: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\"."
    },
    image: null,
    boss: null
  },
  {
    id: 70,
    code: "BEL-10",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Berikut ini sikap yang bertentangan dengan nilai dasar bela negara 'cinta tanah air' adalah…",
    options: [
      "Mengikuti upacara bendera dengan khidmat",
      "Merusak fasilitas umum dan mencoret-coret monumen perjuangan",
      "Mempelajari sejarah perjuangan bangsa",
      "Menggunakan produk dalam negeri",
      "Menjaga kebersihan lingkungan tempat tinggal"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Merusak fasilitas umum dan mencoret-coret monumen perjuangan\"; opsi ini menyatakan \"Mengikuti upacara bendera dengan khidmat\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — merusak fasilitas umum dan mencoret-coret monumen perjuangan — merupakan wujud bela negara yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Merusak fasilitas umum dan mencoret-coret monumen perjuangan\"; opsi ini menyatakan \"Mempelajari sejarah perjuangan bangsa\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Merusak fasilitas umum dan mencoret-coret monumen perjuangan\"; opsi ini menyatakan \"Menggunakan produk dalam negeri\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Merusak fasilitas umum dan mencoret-coret monumen perjuangan\"; opsi ini menyatakan \"Menjaga kebersihan lingkungan tempat tinggal\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 71,
    code: "BEL-11",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Nilai dasar bela negara 'sadar berbangsa dan bernegara' berarti…",
    options: [
      "Menyadari kedudukan sebagai bagian dari bangsa Indonesia dengan hak dan kewajiban sebagai warga negara",
      "Menghafal seluruh pasal dalam UUD 1945",
      "Menolak segala pengaruh budaya asing",
      "Mengutamakan kepentingan keluarga di atas kepentingan bangsa",
      "Menjalankan tugas kemiliteran setiap saat"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menghafal seluruh pasal dalam UUD 1945\"; opsi ini menyatakan \"Menyadari kedudukan sebagai bagian dari bangsa Indonesia dengan hak dan kewajiban sebagai warga negara\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena nilai dasar bela negara 'sadar berbangsa dan bernegara' berarti menghafal seluruh pasal dalam UUD 1945.",
      C: "Salah, karena jawaban yang benar adalah \"Menghafal seluruh pasal dalam UUD 1945\"; opsi ini menyatakan \"Menolak segala pengaruh budaya asing\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menghafal seluruh pasal dalam UUD 1945\"; opsi ini menyatakan \"Mengutamakan kepentingan keluarga di atas kepentingan bangsa\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Menghafal seluruh pasal dalam UUD 1945\"; opsi ini menyatakan \"Menjalankan tugas kemiliteran setiap saat\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 72,
    code: "BEL-12",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang warga negara mempelajari Pancasila dan mengamalkannya dalam kehidupan sehari-hari, seperti bermusyawarah dalam mengambil keputusan bersama. Nilai dasar bela negara yang diwujudkan warga tersebut adalah…",
    options: [
      "Kemampuan awal bela negara",
      "Cinta tanah air",
      "Sadar berbangsa dan bernegara",
      "Setia pada Pancasila sebagai ideologi negara",
      "Rela berkorban untuk bangsa dan negara"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      B: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      C: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      D: "Benar, karena seorang warga negara mempelajari Pancasila dan mengamalkannya dalam kehidupan sehari-hari, seperti bermusyawarah dalam mengambil keputusan bersama. Nilai dasar bela negara yang diwujudkan warga tersebut adalah setia pada Pancasila sebagai ideologi negara.",
      E: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\"."
    },
    image: null,
    boss: null
  },
  {
    id: 73,
    code: "BEL-13",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Seorang warga negara berpendapat bahwa ikut serta dalam upaya pembelaan negara hanya tugas tentara dan polisi, bukan tugas warga biasa. Pandangan tersebut keliru karena UUD 1945 menegaskan bahwa upaya pembelaan negara merupakan…",
    options: [
      "Tugas khusus bagi mereka yang bekerja di bidang pertahanan",
      "Kewajiban pemerintah pusat semata",
      "Tugas sukarela yang boleh dipilih warga negara",
      "Urusan internal angkatan bersenjata",
      "Hak dan kewajiban setiap warga negara"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Hak dan kewajiban setiap warga negara\"; opsi ini menyatakan \"Tugas khusus bagi mereka yang bekerja di bidang pertahanan\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Hak dan kewajiban setiap warga negara\"; opsi ini menyatakan \"Kewajiban pemerintah pusat semata\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena anggapan bela negara bersifat sukarela, padahal Pasal 27 ayat (3) dan Pasal 30 UUD 1945 menegaskan pembelaan negara adalah hak dan kewajiban setiap warga negara.",
      D: "Salah, karena jawaban yang benar adalah \"Hak dan kewajiban setiap warga negara\"; opsi ini menyatakan \"Urusan internal angkatan bersenjata\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena seorang warga negara berpendapat bahwa ikut serta dalam upaya pembelaan negara hanya tugas tentara dan polisi, bukan tugas warga biasa. Pandangan tersebut keliru karena UUD 1945 menegaskan bahwa upaya pembelaan negara merupakan hak dan kewajiban setiap warga negara."
    },
    image: null,
    boss: null
  },
  {
    id: 74,
    code: "BEL-14",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Perbedaan pengaturan antara 'pembelaan negara' dan 'pertahanan dan keamanan negara' dalam UUD 1945 adalah…",
    options: [
      "Pembelaan negara diatur Pasal 27 ayat (3), sedangkan pertahanan dan keamanan negara diatur Pasal 30 ayat (1)",
      "Keduanya diatur dalam Pasal 27 ayat (3)",
      "Keduanya diatur dalam Pasal 30 ayat (1)",
      "Pembelaan negara diatur Pasal 30 ayat (1), sedangkan pertahanan dan keamanan negara diatur Pasal 27 ayat (3)",
      "Keduanya diatur dalam Pasal 29"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena pembelaan negara diatur Pasal 27 ayat (3), sedangkan pertahanan dan keamanan negara diatur Pasal 30 ayat (1).",
      B: "Salah, karena jawaban yang benar adalah \"Pembelaan negara diatur Pasal 27 ayat (3), sedangkan pertahanan dan keamanan negara diatur Pasal 30 ayat (1)\"; opsi ini menyatakan \"Keduanya diatur dalam Pasal 27 ayat (3)\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena \"Keduanya diatur dalam Pasal 30 ayat (1)\" tidak sesuai dengan fakta yang ditanyakan soal; pembelaan negara diatur Pasal 27 ayat (3), sedangkan pertahanan dan keamanan negara diatur Pasal 30 ayat (1).",
      D: "Salah, karena \"Pembelaan negara diatur Pasal 30 ayat (1), sedangkan pertahanan dan keamanan negara diatur Pasal 27 ayat (3)\" tidak sesuai dengan fakta yang ditanyakan soal; pembelaan negara diatur Pasal 27 ayat (3), sedangkan pertahanan dan keamanan negara diatur Pasal 30 ayat (1).",
      E: "Salah, karena Pasal 29 UUD 1945 mengatur hal lain, bukan ketentuan yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 75,
    code: "BEL-15",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Menurut UU Nomor 23 Tahun 2019, upaya bela negara diselenggarakan melalui komponen-komponen berikut, KECUALI…",
    options: [
      "Pendidikan kewarganegaraan",
      "Pelatihan dasar kemiliteran",
      "Pengabdian sesuai dengan profesi",
      "Pengabdian sebagai prajurit Tentara Nasional Indonesia",
      "Pengabdian sebagai anggota partai politik"
    ],
    k: "C",
    expOpts: {
      A: "Pernyataan ini benar dan termasuk dalam hal yang ditanyakan soal, sehingga bukan pengecualian yang dicari: pendidikan kewarganegaraan.",
      B: "Pernyataan ini benar dan termasuk dalam hal yang ditanyakan soal, sehingga bukan pengecualian yang dicari: pelatihan dasar kemiliteran.",
      C: "Benar, karena menurut UU Nomor 23 Tahun 2019, upaya bela negara diselenggarakan melalui komponen-komponen berikut, KECUALI pengabdian sesuai dengan profesi.",
      D: "Pernyataan ini benar dan termasuk dalam hal yang ditanyakan soal, sehingga bukan pengecualian yang dicari: pengabdian sebagai prajurit Tentara Nasional Indonesia.",
      E: "Pernyataan ini benar dan termasuk dalam hal yang ditanyakan soal, sehingga bukan pengecualian yang dicari: pengabdian sebagai anggota partai politik."
    },
    image: null,
    boss: null
  },
  {
    id: 76,
    code: "BEL-16",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Pengabdian sebagai prajurit Tentara Nasional Indonesia secara sukarela atau wajib merupakan salah satu bentuk…",
    options: [
      "Pelayanan publik",
      "Kegiatan sosial kemasyarakatan",
      "Pekerjaan sampingan bagi warga negara",
      "Tugas pemerintah daerah",
      "Bela negara"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Bela negara\"; opsi ini menyatakan \"Pelayanan publik\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Bela negara\"; opsi ini menyatakan \"Kegiatan sosial kemasyarakatan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Bela negara\"; opsi ini menyatakan \"Pekerjaan sampingan bagi warga negara\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Bela negara\"; opsi ini menyatakan \"Tugas pemerintah daerah\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena pengabdian sebagai prajurit Tentara Nasional Indonesia secara sukarela atau wajib merupakan salah satu bentuk bela negara."
    },
    image: null,
    boss: null
  },
  {
    id: 77,
    code: "BEL-17",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Kewajiban bela negara bagi warga negara didasarkan pada UUD 1945 Pasal 27 ayat (3) dan Pasal 30 ayat (1). Pernyataan yang benar tentang kedua pasal tersebut adalah…",
    options: [
      "Keduanya mengatur hak sekaligus kewajiban warga negara",
      "Keduanya hanya mengatur hak warga negara",
      "Keduanya hanya mengatur kewajiban warga negara",
      "Pasal 27 ayat (3) mengatur hak, sedangkan Pasal 30 ayat (1) mengatur kewajiban",
      "Keduanya mengatur tugas Tentara Nasional Indonesia"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena kewajiban bela negara bagi warga negara didasarkan pada UUD 1945 Pasal 27 ayat (3) dan Pasal 30 ayat (1). Pernyataan yang benar tentang kedua pasal tersebut adalah keduanya mengatur hak sekaligus kewajiban warga negara.",
      B: "Salah, karena jawaban yang benar adalah \"Keduanya mengatur hak sekaligus kewajiban warga negara\"; opsi ini menyatakan \"Keduanya hanya mengatur hak warga negara\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Keduanya mengatur hak sekaligus kewajiban warga negara\"; opsi ini menyatakan \"Keduanya hanya mengatur kewajiban warga negara\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Keduanya mengatur hak sekaligus kewajiban warga negara\"; opsi ini menyatakan \"Pasal 27 ayat (3) mengatur hak, sedangkan Pasal 30 ayat (1) mengatur kewajiban\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Keduanya mengatur hak sekaligus kewajiban warga negara\"; opsi ini menyatakan \"Keduanya mengatur tugas Tentara Nasional Indonesia\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 78,
    code: "BEL-18",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Bela negara sebagai hak dan kewajiban setiap warga negara memiliki dasar hukum tertinggi pada…",
    options: [
      "Ketetapan Majelis Permusyawaratan Rakyat",
      "Peraturan Presiden",
      "Undang-Undang Nomor 23 Tahun 2019 saja",
      "Undang-Undang Dasar 1945",
      "Peraturan daerah"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Undang-Undang Dasar 1945\"; opsi ini menyatakan \"Ketetapan Majelis Permusyawaratan Rakyat\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Undang-Undang Dasar 1945\"; opsi ini menyatakan \"Peraturan Presiden\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Undang-Undang Dasar 1945\"; opsi ini menyatakan \"Undang-Undang Nomor 23 Tahun 2019 saja\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena bela negara sebagai hak dan kewajiban setiap warga negara memiliki dasar hukum tertinggi pada undang-Undang Dasar 1945.",
      E: "Salah, karena jawaban yang benar adalah \"Undang-Undang Dasar 1945\"; opsi ini menyatakan \"Peraturan daerah\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 79,
    code: "BEL-19",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Warga negara berhak memperoleh pembinaan kesadaran bela negara, salah satunya melalui…",
    options: [
      "Pelatihan kerja di perusahaan swasta",
      "Kursus bahasa asing",
      "Pendidikan kewarganegaraan",
      "Pelatihan keterampilan berwirausaha",
      "Pendidikan kesenian tradisional"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Pendidikan kewarganegaraan\"; opsi ini menyatakan \"Pelatihan kerja di perusahaan swasta\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Pendidikan kewarganegaraan\"; opsi ini menyatakan \"Kursus bahasa asing\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena warga negara berhak memperoleh pembinaan kesadaran bela negara, salah satunya melalui pendidikan kewarganegaraan.",
      D: "Salah, karena jawaban yang benar adalah \"Pendidikan kewarganegaraan\"; opsi ini menyatakan \"Pelatihan keterampilan berwirausaha\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Pendidikan kewarganegaraan\"; opsi ini menyatakan \"Pendidikan kesenian tradisional\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 80,
    code: "BEL-20",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Seorang siswa mengikuti kegiatan pramuka dan pendidikan kewarganegaraan di sekolahnya dengan sungguh-sungguh. Kegiatan tersebut termasuk upaya bela negara karena…",
    options: [
      "Mengisi waktu luang siswa di luar jam pelajaran",
      "Menanamkan nilai dasar bela negara sejak dini melalui pendidikan",
      "Melatih siswa agar siap menjadi anggota militer",
      "Menggantikan mata pelajaran lain yang kurang penting",
      "Memberikan nilai tambah pada rapor siswa"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena motif sekunder yang tidak ada hubungannya dengan pengabdian kepada bangsa.",
      B: "Benar, karena sikap tersebut — menanamkan nilai dasar bela negara sejak dini melalui pendidikan — merupakan wujud bela negara yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Menanamkan nilai dasar bela negara sejak dini melalui pendidikan\"; opsi ini menyatakan \"Melatih siswa agar siap menjadi anggota militer\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menanamkan nilai dasar bela negara sejak dini melalui pendidikan\"; opsi ini menyatakan \"Menggantikan mata pelajaran lain yang kurang penting\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Menanamkan nilai dasar bela negara sejak dini melalui pendidikan\"; opsi ini menyatakan \"Memberikan nilai tambah pada rapor siswa\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 81,
    code: "BEL-21",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Ancaman terhadap kedaulatan negara dapat datang dalam berbagai bentuk. Pernyataan yang paling tepat tentang ancaman terhadap kedaulatan negara adalah…",
    options: [
      "Ancaman hanya berasal dari serangan militer negara lain",
      "Ancaman hanya berupa bencana alam yang merusak wilayah",
      "Ancaman hanya berupa krisis ekonomi global",
      "Ancaman dapat berupa ancaman militer maupun nonmiliter, termasuk paham yang bertentangan dengan Pancasila",
      "Ancaman hanya berasal dari dalam negeri"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Ancaman dapat berupa ancaman militer maupun nonmiliter, termasuk paham yang bertentangan dengan Pancasila\"; opsi ini menyatakan \"Ancaman hanya berasal dari serangan militer negara lain\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Ancaman dapat berupa ancaman militer maupun nonmiliter, termasuk paham yang bertentangan dengan Pancasila\"; opsi ini menyatakan \"Ancaman hanya berupa bencana alam yang merusak wilayah\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Ancaman dapat berupa ancaman militer maupun nonmiliter, termasuk paham yang bertentangan dengan Pancasila\"; opsi ini menyatakan \"Ancaman hanya berupa krisis ekonomi global\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — ancaman dapat berupa ancaman militer maupun nonmiliter, termasuk paham yang bertentangan dengan Pancasila — merupakan wujud bela negara yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Ancaman dapat berupa ancaman militer maupun nonmiliter, termasuk paham yang bertentangan dengan Pancasila\"; opsi ini menyatakan \"Ancaman hanya berasal dari dalam negeri\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 82,
    code: "BEL-22",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang guru memilih mengajar di daerah tertinggal, terdepan, dan terluar meskipun fasilitasnya terbatas dan jauh dari keluarga. Tindakan guru tersebut termasuk bela negara karena…",
    options: [
      "Guru itu tidak memiliki pilihan tempat mengajar lain",
      "Guru itu ingin memperoleh tunjangan daerah terpencil",
      "Mengabdikan profesinya untuk mencerdaskan kehidupan bangsa hingga ke pelosok negeri",
      "Guru itu ingin terkenal sebagai guru teladan",
      "Guru itu menghindari persaingan mengajar di kota"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena menafsirkan pengabdian sebagai keterpaksaan, padahal sikap itu dipilih secara sadar demi bangsa.",
      B: "Salah, karena jawaban yang benar adalah \"Mengabdikan profesinya untuk mencerdaskan kehidupan bangsa hingga ke pelosok negeri\"; opsi ini menyatakan \"Guru itu ingin memperoleh tunjangan daerah terpencil\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — mengabdikan profesinya untuk mencerdaskan kehidupan bangsa hingga ke pelosok negeri — merupakan wujud bela negara yang ditanyakan soal.",
      D: "Salah, karena motif popularitas, padahal pengabdian yang ditanyakan soal dilakukan demi bangsa, bukan demi sorotan.",
      E: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh."
    },
    image: null,
    boss: null
  },
  {
    id: 83,
    code: "BEL-23",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang petani mengembangkan varietas padi unggul sehingga produksi pangan nasional meningkat dan Indonesia tidak lagi bergantung pada impor beras. Tindakan petani tersebut merupakan bentuk bela negara karena…",
    options: [
      "Meningkatkan penghasilannya sendiri sebagai petani",
      "Memperkuat ketahanan pangan sebagai bagian dari kedaulatan bangsa",
      "Membuktikan kemampuan petani Indonesia di bidang pertanian",
      "Mengurangi jumlah impor beras dari negara lain",
      "Mendapatkan bantuan bibit dari pemerintah"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena motif keuntungan materi pribadi, padahal bela negara yang ditanyakan dilakukan demi kepentingan bangsa.",
      B: "Benar, karena sikap tersebut — memperkuat ketahanan pangan sebagai bagian dari kedaulatan bangsa — merupakan wujud bela negara yang ditanyakan soal.",
      C: "Salah, karena sekadar membuktikan kemampuan diri, bukan pengabdian demi kepentingan bangsa.",
      D: "Salah, karena jawaban yang benar adalah \"Memperkuat ketahanan pangan sebagai bagian dari kedaulatan bangsa\"; opsi ini menyatakan \"Mengurangi jumlah impor beras dari negara lain\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Memperkuat ketahanan pangan sebagai bagian dari kedaulatan bangsa\"; opsi ini menyatakan \"Mendapatkan bantuan bibit dari pemerintah\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 84,
    code: "BEL-24",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang seniman mengangkat cerita rakyat dan kesenian tradisional daerahnya ke panggung internasional sehingga budaya Indonesia semakin dikenal dunia. Tindakan seniman tersebut termasuk bela negara karena…",
    options: [
      "Menghasilkan keuntungan dari pertunjukan di luar negeri",
      "Membuktikan bahwa kesenian Indonesia lebih baik dari kesenian asing",
      "Mengisi waktu luang dengan berkesenian",
      "Mendapatkan undangan tampil dari panitia luar negeri",
      "Menjaga dan memperkenalkan identitas budaya bangsa kepada dunia"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menjaga dan memperkenalkan identitas budaya bangsa kepada dunia\"; opsi ini menyatakan \"Menghasilkan keuntungan dari pertunjukan di luar negeri\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Menjaga dan memperkenalkan identitas budaya bangsa kepada dunia\"; opsi ini menyatakan \"Membuktikan bahwa kesenian Indonesia lebih baik dari kesenian asing\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena motif sekunder yang tidak ada hubungannya dengan pengabdian kepada bangsa.",
      D: "Salah, karena jawaban yang benar adalah \"Menjaga dan memperkenalkan identitas budaya bangsa kepada dunia\"; opsi ini menyatakan \"Mendapatkan undangan tampil dari panitia luar negeri\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap tersebut — menjaga dan memperkenalkan identitas budaya bangsa kepada dunia — merupakan wujud bela negara yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 85,
    code: "BEL-25",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang pelajar Indonesia meraih medali emas olimpiade sains internasional dan mengibarkan bendera Merah Putih di podium juara. Prestasi pelajar tersebut merupakan bentuk bela negara karena…",
    options: [
      "Mengharumkan nama bangsa di kancah internasional melalui prestasi",
      "Mendapatkan beasiswa untuk melanjutkan pendidikan",
      "Membuktikan bahwa pelajar Indonesia lebih pintar dari pelajar negara lain",
      "Mengisi liburan sekolah dengan mengikuti lomba",
      "Mendapatkan hadiah uang dari penyelenggara lomba"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — mengharumkan nama bangsa di kancah internasional melalui prestasi — merupakan wujud bela negara yang ditanyakan soal.",
      B: "Salah, karena jawaban yang benar adalah \"Mengharumkan nama bangsa di kancah internasional melalui prestasi\"; opsi ini menyatakan \"Mendapatkan beasiswa untuk melanjutkan pendidikan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Mengharumkan nama bangsa di kancah internasional melalui prestasi\"; opsi ini menyatakan \"Membuktikan bahwa pelajar Indonesia lebih pintar dari pelajar negara lain\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Mengharumkan nama bangsa di kancah internasional melalui prestasi\"; opsi ini menyatakan \"Mengisi liburan sekolah dengan mengikuti lomba\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Mengharumkan nama bangsa di kancah internasional melalui prestasi\"; opsi ini menyatakan \"Mendapatkan hadiah uang dari penyelenggara lomba\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 86,
    code: "BEL-26",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang relawan mendirikan dapur umum dan posko kesehatan bagi korban gempa di daerah yang sulit dijangkau, meskipun ia harus menempuh perjalanan jauh dan berbahaya. Tindakan relawan tersebut mencerminkan nilai bela negara, yaitu…",
    options: [
      "Kemampuan awal bela negara",
      "Rela berkorban untuk bangsa dan negara",
      "Sadar berbangsa dan bernegara",
      "Setia pada Pancasila sebagai ideologi negara",
      "Cinta tanah air"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Rela berkorban untuk bangsa dan negara\"; opsi ini menyatakan \"Kemampuan awal bela negara\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — rela berkorban untuk bangsa dan negara — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      C: "Salah, karena jawaban yang benar adalah \"Rela berkorban untuk bangsa dan negara\"; opsi ini menyatakan \"Sadar berbangsa dan bernegara\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Rela berkorban untuk bangsa dan negara\"; opsi ini menyatakan \"Setia pada Pancasila sebagai ideologi negara\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Rela berkorban untuk bangsa dan negara\"; opsi ini menyatakan \"Cinta tanah air\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 87,
    code: "BEL-27",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang pengusaha membayar pajak tepat waktu, tidak melakukan penggelapan pajak, dan membuka lapangan kerja bagi masyarakat sekitar. Sikap pengusaha tersebut merupakan bentuk bela negara karena…",
    options: [
      "Menambah keuntungan perusahaannya sendiri",
      "Membuktikan bahwa perusahaannya taat aturan",
      "Menghindari sanksi dari petugas pajak",
      "Menarik simpati masyarakat sekitar",
      "Berkontribusi pada pembangunan dan kesejahteraan bangsa melalui profesinya"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Berkontribusi pada pembangunan dan kesejahteraan bangsa melalui profesinya\"; opsi ini menyatakan \"Menambah keuntungan perusahaannya sendiri\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Berkontribusi pada pembangunan dan kesejahteraan bangsa melalui profesinya\"; opsi ini menyatakan \"Membuktikan bahwa perusahaannya taat aturan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh.",
      D: "Salah, karena jawaban yang benar adalah \"Berkontribusi pada pembangunan dan kesejahteraan bangsa melalui profesinya\"; opsi ini menyatakan \"Menarik simpati masyarakat sekitar\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap tersebut — berkontribusi pada pembangunan dan kesejahteraan bangsa melalui profesinya — merupakan wujud bela negara yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 88,
    code: "BEL-28",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang dokter mengembangkan obat herbal murah dari tanaman lokal sehingga masyarakat miskin dapat berobat dengan biaya terjangkau. Tindakan dokter tersebut termasuk bela negara karena…",
    options: [
      "Meningkatkan reputasinya sebagai dokter peneliti",
      "Mendapatkan dana penelitian dari pemerintah",
      "Mengabdikan keahlian profesinya untuk kepentingan kesehatan bangsa",
      "Membuktikan bahwa obat herbal lebih baik dari obat modern",
      "Mengurangi ketergantungan pada obat impor yang mahal"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Mengabdikan keahlian profesinya untuk kepentingan kesehatan bangsa\"; opsi ini menyatakan \"Meningkatkan reputasinya sebagai dokter peneliti\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Mengabdikan keahlian profesinya untuk kepentingan kesehatan bangsa\"; opsi ini menyatakan \"Mendapatkan dana penelitian dari pemerintah\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — mengabdikan keahlian profesinya untuk kepentingan kesehatan bangsa — merupakan wujud bela negara yang ditanyakan soal.",
      D: "Salah, karena jawaban yang benar adalah \"Mengabdikan keahlian profesinya untuk kepentingan kesehatan bangsa\"; opsi ini menyatakan \"Membuktikan bahwa obat herbal lebih baik dari obat modern\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena ketergantungan, bukan kemandirian mengabdi kepada bangsa."
    },
    image: null,
    boss: null
  },
  {
    id: 89,
    code: "BEL-29",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang jurnalis dengan gigih memberitakan kebenaran dan membantah berita bohong yang dapat memecah belah persatuan bangsa, meskipun ia mendapat ancaman dari pihak yang dirugikan. Tindakan jurnalis tersebut merupakan bentuk bela negara karena…",
    options: [
      "Menjaga persatuan bangsa melalui pemberitaan yang benar dan bertanggung jawab",
      "Mencari popularitas sebagai jurnalis pemberani",
      "Mengisi halaman berita dengan isu yang menarik",
      "Membuktikan keberaniannya menghadapi ancaman",
      "Mendapatkan penghargaan jurnalistik atas liputannya"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      B: "Salah, karena motif popularitas, padahal pengabdian yang ditanyakan soal dilakukan demi bangsa, bukan demi sorotan.",
      C: "Salah, karena jawaban yang benar adalah \"Menjaga persatuan bangsa melalui pemberitaan yang benar dan bertanggung jawab\"; opsi ini menyatakan \"Mengisi halaman berita dengan isu yang menarik\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menjaga persatuan bangsa melalui pemberitaan yang benar dan bertanggung jawab\"; opsi ini menyatakan \"Membuktikan keberaniannya menghadapi ancaman\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Menjaga persatuan bangsa melalui pemberitaan yang benar dan bertanggung jawab\"; opsi ini menyatakan \"Mendapatkan penghargaan jurnalistik atas liputannya\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 90,
    code: "BEL-30",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang insinyur muda mengembangkan sistem irigasi sederhana berbiaya murah untuk petani di daerah kering sehingga hasil panen meningkat dan petani tidak lagi kekurangan air. Tindakan insinyur tersebut merupakan bentuk bela negara karena…",
    options: [
      "Meningkatkan reputasinya sebagai insinyur muda",
      "Mendapatkan proyek irigasi dari pemerintah daerah",
      "Membuktikan bahwa teknologi sederhana lebih baik dari teknologi mahal",
      "Mengabdikan keahlian profesinya untuk kesejahteraan dan ketahanan pangan bangsa",
      "Mengurangi biaya pembangunan irigasi di daerah tersebut"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Mengabdikan keahlian profesinya untuk kesejahteraan dan ketahanan pangan bangsa\"; opsi ini menyatakan \"Meningkatkan reputasinya sebagai insinyur muda\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Mengabdikan keahlian profesinya untuk kesejahteraan dan ketahanan pangan bangsa\"; opsi ini menyatakan \"Mendapatkan proyek irigasi dari pemerintah daerah\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Mengabdikan keahlian profesinya untuk kesejahteraan dan ketahanan pangan bangsa\"; opsi ini menyatakan \"Membuktikan bahwa teknologi sederhana lebih baik dari teknologi mahal\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — mengabdikan keahlian profesinya untuk kesejahteraan dan ketahanan pangan bangsa — merupakan wujud bela negara yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Mengabdikan keahlian profesinya untuk kesejahteraan dan ketahanan pangan bangsa\"; opsi ini menyatakan \"Mengurangi biaya pembangunan irigasi di daerah tersebut\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 91,
    code: "KON-01",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Suatu peraturan daerah ternyata bertentangan dengan nilai-nilai Pancasila. Berdasarkan kedudukan Pancasila sebagai sumber segala sumber hukum negara, peraturan daerah tersebut…",
    options: [
      "Tidak boleh berlaku karena bertentangan dengan Pancasila",
      "Tetap berlaku karena dibuat oleh pemerintah daerah",
      "Berlaku sampai diganti peraturan yang lebih tinggi",
      "Hanya berlaku di daerah itu saja",
      "Berlaku jika disetujui oleh DPRD setempat"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena suatu peraturan daerah ternyata bertentangan dengan nilai-nilai Pancasila. Berdasarkan kedudukan Pancasila sebagai sumber segala sumber hukum negara, peraturan daerah tersebut tidak boleh berlaku karena bertentangan dengan Pancasila.",
      B: "Salah, karena peraturan daerah yang bertentangan dengan Pancasila tidak boleh berlaku, karena Pancasila adalah sumber segala sumber hukum negara; siapa pembuatnya tidak mengubah kedudukan itu.",
      C: "Salah, karena peraturan yang bertentangan dengan Pancasila tidak boleh berlaku sejak awal, bukan menunggu diganti peraturan lain.",
      D: "Salah, karena pertentangan dengan Pancasila membatalkan berlakunya peraturan itu di mana pun, bukan membatasinya ke daerah itu saja.",
      E: "Salah, karena persetujuan DPRD tidak membuat peraturan yang bertentangan dengan Pancasila menjadi berlaku."
    },
    image: null,
    boss: null
  },
  {
    id: 92,
    code: "KON-02",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Seorang warga negara menghormati teman yang berbeda agama, tidak memaksakan keyakinannya kepada orang lain, dan mempersilakan tetangganya beribadah dengan tenang. Sikap warga tersebut merupakan pengamalan Pancasila sila…",
    options: [
      "Kedua",
      "Pertama",
      "Ketiga",
      "Keempat",
      "Kelima"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena ini sila ke-2 (Kemanusiaan yang Adil dan Beradab), bukan sila ke-1 (Ketuhanan Yang Maha Esa) yang ditanyakan soal.",
      B: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-1 (Ketuhanan Yang Maha Esa).",
      C: "Salah, karena ini sila ke-3 (Persatuan Indonesia), bukan sila ke-1 (Ketuhanan Yang Maha Esa) yang ditanyakan soal.",
      D: "Salah, karena ini sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan), bukan sila ke-1 (Ketuhanan Yang Maha Esa) yang ditanyakan soal.",
      E: "Salah, karena ini sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia), bukan sila ke-1 (Ketuhanan Yang Maha Esa) yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 93,
    code: "KON-03",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Ketika terjadi bencana alam, sekelompok relawan dari berbagai daerah membantu korban tanpa membedakan suku, agama, dan latar belakang korban. Sikap relawan tersebut merupakan pengamalan Pancasila sila…",
    options: [
      "Pertama",
      "Keempat",
      "Kedua",
      "Kelima",
      "Ketiga"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena ini sila ke-1 (Ketuhanan Yang Maha Esa), bukan sila ke-2 (Kemanusiaan yang Adil dan Beradab) yang ditanyakan soal.",
      B: "Salah, karena ini sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan), bukan sila ke-2 (Kemanusiaan yang Adil dan Beradab) yang ditanyakan soal.",
      C: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-2 (Kemanusiaan yang Adil dan Beradab).",
      D: "Salah, karena ini sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia), bukan sila ke-2 (Kemanusiaan yang Adil dan Beradab) yang ditanyakan soal.",
      E: "Salah, karena ini sila ke-3 (Persatuan Indonesia), bukan sila ke-2 (Kemanusiaan yang Adil dan Beradab) yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 94,
    code: "KON-04",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Warga sebuah desa bergotong royong membangun balai desa dan membersihkan lingkungan secara bersama-sama tanpa membedakan status sosial. Kegiatan warga tersebut merupakan pengamalan Pancasila sila…",
    options: [
      "Pertama",
      "Kedua",
      "Kelima",
      "Ketiga",
      "Keempat"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena ini sila ke-1 (Ketuhanan Yang Maha Esa), bukan sila ke-3 (Persatuan Indonesia) yang ditanyakan soal.",
      B: "Salah, karena ini sila ke-2 (Kemanusiaan yang Adil dan Beradab), bukan sila ke-3 (Persatuan Indonesia) yang ditanyakan soal.",
      C: "Salah, karena ini sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia), bukan sila ke-3 (Persatuan Indonesia) yang ditanyakan soal.",
      D: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      E: "Salah, karena ini sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan), bukan sila ke-3 (Persatuan Indonesia) yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 95,
    code: "KON-05",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Dalam rapat rukun tetangga, warga yang berbeda pendapat bermusyawarah dengan tenang sampai mencapai mufakat tanpa ada pihak yang dipaksakan. Sikap warga tersebut merupakan pengamalan Pancasila sila…",
    options: [
      "Pertama",
      "Kedua",
      "Ketiga",
      "Kelima",
      "Keempat"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena ini sila ke-1 (Ketuhanan Yang Maha Esa), bukan sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) yang ditanyakan soal.",
      B: "Salah, karena ini sila ke-2 (Kemanusiaan yang Adil dan Beradab), bukan sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) yang ditanyakan soal.",
      C: "Salah, karena ini sila ke-3 (Persatuan Indonesia), bukan sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) yang ditanyakan soal.",
      D: "Salah, karena ini sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia), bukan sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) yang ditanyakan soal.",
      E: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)."
    },
    image: null,
    boss: null
  },
  {
    id: 96,
    code: "KON-06",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Pemerintah daerah membagikan bantuan sosial secara adil kepada warga yang berhak, mendahulukan keluarga miskin dan penyandang disabilitas, tanpa membedakan latar belakang penerimanya. Kebijakan tersebut merupakan pengamalan Pancasila sila…",
    options: [
      "Pertama",
      "Kedua",
      "Kelima",
      "Ketiga",
      "Keempat"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena ini sila ke-1 (Ketuhanan Yang Maha Esa), bukan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang ditanyakan soal.",
      B: "Salah, karena ini sila ke-2 (Kemanusiaan yang Adil dan Beradab), bukan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang ditanyakan soal.",
      C: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia).",
      D: "Salah, karena ini sila ke-3 (Persatuan Indonesia), bukan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang ditanyakan soal.",
      E: "Salah, karena ini sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan), bukan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 97,
    code: "KON-07",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Pancasila disebut sebagai pandangan hidup bangsa (way of life) karena…",
    options: [
      "Hanya berlaku pada masa perjuangan kemerdekaan",
      "Menjadi pedoman dalam kehidupan berbangsa dan bernegara sehari-hari",
      "Hanya dipelajari di sekolah dan perguruan tinggi",
      "Berfungsi sebagai lagu kebangsaan negara",
      "Hanya mengatur hubungan antarlembaga negara"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena Pancasila sebagai pandangan hidup berlaku sepanjang masa, bukan hanya pada masa perjuangan kemerdekaan.",
      B: "Benar, karena Pancasila disebut pandangan hidup bangsa (way of life) sebab menjadi pedoman dalam kehidupan berbangsa dan bernegara sehari-hari.",
      C: "Salah, karena Pancasila sebagai pandangan hidup diamalkan dalam kehidupan sehari-hari, bukan hanya dipelajari di sekolah dan perguruan tinggi.",
      D: "Salah, karena lagu kebangsaan negara adalah Indonesia Raya; Pancasila sebagai pandangan hidup berarti menjadi pedoman hidup berbangsa dan bernegara.",
      E: "Salah, karena mengatur hubungan antarlembaga negara adalah fungsi konstitusi dan lembaga negara, bukan pengertian Pancasila sebagai pandangan hidup bangsa."
    },
    image: null,
    boss: null
  },
  {
    id: 98,
    code: "KON-08",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Pernyataan yang benar tentang Pancasila sebagai ideologi terbuka adalah…",
    options: [
      "Nilai-nilai dasarnya tetap, tetapi penjabarannya dapat berkembang sesuai perkembangan zaman",
      "Nilai-nilai dasarnya dapat diubah kapan pun sesuai kebutuhan",
      "Pancasila hanya berlaku untuk masa lalu dan tidak relevan lagi",
      "Pancasila tertutup dari segala pengaruh perkembangan zaman",
      "Pancasila dapat diganti dengan ideologi lain yang lebih modern"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — nilai-nilai dasarnya tetap, tetapi penjabarannya dapat berkembang sesuai perkembangan zaman — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      B: "Salah, karena jawaban yang benar adalah \"Nilai-nilai dasarnya tetap, tetapi penjabarannya dapat berkembang sesuai perkembangan zaman\"; opsi ini menyatakan \"Nilai-nilai dasarnya dapat diubah kapan pun sesuai kebutuhan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Nilai-nilai dasarnya tetap, tetapi penjabarannya dapat berkembang sesuai perkembangan zaman\"; opsi ini menyatakan \"Pancasila hanya berlaku untuk masa lalu dan tidak relevan lagi\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Nilai-nilai dasarnya tetap, tetapi penjabarannya dapat berkembang sesuai perkembangan zaman\"; opsi ini menyatakan \"Pancasila tertutup dari segala pengaruh perkembangan zaman\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Nilai-nilai dasarnya tetap, tetapi penjabarannya dapat berkembang sesuai perkembangan zaman\"; opsi ini menyatakan \"Pancasila dapat diganti dengan ideologi lain yang lebih modern\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 99,
    code: "KON-09",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Salah satu butir pengamalan Pancasila sila kedua (Kemanusiaan yang Adil dan Beradab) adalah…",
    options: [
      "Mengutamakan kepentingan kelompok sendiri",
      "Memaksakan kehendak kepada orang lain",
      "Menghormati hak orang lain dan tidak berlaku semena-mena",
      "Menolak membantu orang yang berbeda suku",
      "Mengabaikan penderitaan orang lain"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena mendahulukan kepentingan pribadi atau kelompok di atas kepentingan bangsa dan negara.",
      B: "Salah, karena memaksakan kehendak kepada orang lain bertentangan dengan sila kedua yang menuntut penghargaan terhadap hak dan martabat orang lain.",
      C: "Benar, karena menghormati hak orang lain dan tidak berlaku semena-mena adalah butir pengamalan sila kedua, Kemanusiaan yang Adil dan Beradab.",
      D: "Salah, karena menolak membantu orang yang berbeda suku justru bertentangan dengan sila kedua; kemanusiaan yang adil dan beradab menuntut tolong-menolong tanpa membedakan suku.",
      E: "Salah, karena mengabaikan penderitaan orang lain bertentangan dengan sila kedua yang menuntut kepedulian terhadap sesama manusia."
    },
    image: null,
    boss: null
  },
  {
    id: 100,
    code: "KON-10",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Undang-Undang Dasar 1945 telah mengalami amandemen sebanyak…",
    options: [
      "Dua kali, yaitu pada tahun 1999 dan 2000",
      "Empat kali, yaitu pada tahun 1999, 2000, 2001, dan 2002",
      "Tiga kali, yaitu pada tahun 1999, 2000, dan 2001",
      "Satu kali, yaitu pada tahun 2002",
      "Lima kali, yaitu pada tahun 1999 sampai 2003"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena UUD 1945 diamandemen empat kali (1999, 2000, 2001, dan 2002), bukan dua kali, yaitu pada tahun 1999 dan 2000.",
      B: "Benar, karena UUD 1945 telah diamandemen empat kali, yaitu pada tahun 1999, 2000, 2001, dan 2002.",
      C: "Salah, karena UUD 1945 diamandemen empat kali (1999, 2000, 2001, dan 2002), bukan tiga kali, yaitu pada tahun 1999, 2000, dan 2001.",
      D: "Salah, karena tahun 2002 adalah tahun amandemen keempat uud 1945, bukan tahun peristiwa yang ditanyakan soal.",
      E: "Salah, karena UUD 1945 diamandemen empat kali (1999, 2000, 2001, dan 2002), bukan lima kali, yaitu pada tahun 1999 sampai 2003."
    },
    image: null,
    boss: null
  },
  {
    id: 101,
    code: "KON-11",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Ketentuan 'Negara Indonesia adalah negara hukum' tercantum dalam UUD 1945…",
    options: [
      "Pasal 1 ayat (1)",
      "Pasal 1 ayat (3)",
      "Pasal 1 ayat (2)",
      "Pasal 2",
      "Pasal 3"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena Pasal 1 ayat (1) UUD 1945 mengatur Negara Indonesia adalah negara kesatuan yang berbentuk republik, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 1 ayat (3).",
      B: "Benar, karena Pasal 1 ayat (3) UUD 1945 mengatur bahwa Negara Indonesia adalah negara hukum.",
      C: "Salah, karena Pasal 1 ayat (2) UUD 1945 mengatur kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 1 ayat (3).",
      D: "Salah, karena Pasal 2 UUD 1945 mengatur MPR terdiri atas anggota DPR dan DPD yang dipilih melalui pemilu, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 1 ayat (3).",
      E: "Salah, karena Pasal 3 UUD 1945 mengatur MPR berwenang mengubah dan menetapkan UUD serta melantik Presiden dan Wakil Presiden, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 1 ayat (3)."
    },
    image: null,
    boss: null
  },
  {
    id: 102,
    code: "KON-12",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Ketentuan tentang persamaan kedudukan setiap warga negara di dalam hukum dan pemerintahan tercantum dalam UUD 1945…",
    options: [
      "Pasal 27 ayat (2)",
      "Pasal 27 ayat (3)",
      "Pasal 28",
      "Pasal 27 ayat (1)",
      "Pasal 29"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena Pasal 27 ayat (2) UUD 1945 mengatur hak warga negara atas pekerjaan dan penghidupan yang layak bagi kemanusiaan, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 27 ayat (1).",
      B: "Salah, karena Pasal 27 ayat (3) UUD 1945 mengatur setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 27 ayat (1).",
      C: "Salah, karena Pasal 28 UUD 1945 mengatur kemerdekaan berserikat dan berkumpul serta mengeluarkan pikiran lisan dan tulisan, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 27 ayat (1).",
      D: "Benar, karena Pasal 27 ayat (1) UUD 1945 mengatur bahwa segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan.",
      E: "Salah, karena Pasal 29 UUD 1945 mengatur hal lain, bukan ketentuan yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 103,
    code: "KON-13",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Jaminan kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan beribadat menurut agamanya diatur dalam UUD 1945…",
    options: [
      "Pasal 27",
      "Pasal 28",
      "Pasal 30",
      "Pasal 31",
      "Pasal 29"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena Pasal 27 UUD 1945 mengatur hal lain, bukan ketentuan yang ditanyakan soal.",
      B: "Salah, karena Pasal 28 UUD 1945 mengatur kemerdekaan berserikat dan berkumpul serta mengeluarkan pikiran lisan dan tulisan, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 29.",
      C: "Salah, karena Pasal 30 UUD 1945 mengatur hal lain, bukan ketentuan yang ditanyakan soal.",
      D: "Salah, karena Pasal 31 UUD 1945 mengatur hak warga negara atas pendidikan dan kewajiban pemerintah membiayai pendidikan dasar, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 29.",
      E: "Benar, karena jaminan kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan beribadat menurut agamanya diatur dalam UUD 1945 pasal 29."
    },
    image: null,
    boss: null
  },
  {
    id: 104,
    code: "KON-14",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Hak setiap warga negara untuk mendapat pendidikan tercantum dalam UUD 1945…",
    options: [
      "Pasal 31",
      "Pasal 32",
      "Pasal 33",
      "Pasal 34",
      "Pasal 35"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena Pasal 31 UUD 1945 mengatur bahwa hak warga negara atas pendidikan dan kewajiban pemerintah membiayai pendidikan dasar.",
      B: "Salah, karena Pasal 32 UUD 1945 mengatur pemajuan kebudayaan nasional Indonesia, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 31.",
      C: "Salah, karena Pasal 33 UUD 1945 mengatur hal lain, bukan ketentuan yang ditanyakan soal.",
      D: "Salah, karena Pasal 34 UUD 1945 mengatur pemeliharaan fakir miskin dan anak-anak terlantar oleh negara, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 31.",
      E: "Salah, karena Pasal 35 UUD 1945 mengatur bendera negara Indonesia ialah Sang Merah Putih, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 31."
    },
    image: null,
    boss: null
  },
  {
    id: 105,
    code: "KON-15",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Ketentuan bahwa fakir miskin dan anak-anak terlantar dipelihara oleh negara tercantum dalam UUD 1945…",
    options: [
      "Pasal 31",
      "Pasal 32",
      "Pasal 34",
      "Pasal 33",
      "Pasal 35"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena Pasal 31 UUD 1945 mengatur hak warga negara atas pendidikan dan kewajiban pemerintah membiayai pendidikan dasar, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 34.",
      B: "Salah, karena Pasal 32 UUD 1945 mengatur pemajuan kebudayaan nasional Indonesia, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 34.",
      C: "Benar, karena Pasal 34 UUD 1945 mengatur bahwa pemeliharaan fakir miskin dan anak-anak terlantar oleh negara.",
      D: "Salah, karena Pasal 33 UUD 1945 mengatur hal lain, bukan ketentuan yang ditanyakan soal.",
      E: "Salah, karena Pasal 35 UUD 1945 mengatur bendera negara Indonesia ialah Sang Merah Putih, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 34."
    },
    image: null,
    boss: null
  },
  {
    id: 106,
    code: "KON-16",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Ketentuan tentang bendera negara Sang Merah Putih tercantum dalam UUD 1945…",
    options: [
      "Pasal 36",
      "Pasal 36A",
      "Pasal 36B",
      "Pasal 36C",
      "Pasal 35"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena Pasal 36 UUD 1945 mengatur bahasa negara ialah Bahasa Indonesia, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 35.",
      B: "Salah, karena Pasal 36A UUD 1945 mengatur lambang negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 35.",
      C: "Salah, karena Pasal 36B UUD 1945 mengatur lagu kebangsaan ialah Indonesia Raya, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 35.",
      D: "Salah, karena Pasal 36C UUD 1945 mengatur hal lain, bukan ketentuan yang ditanyakan soal.",
      E: "Benar, karena Pasal 35 UUD 1945 mengatur bahwa bendera negara Indonesia ialah Sang Merah Putih."
    },
    image: null,
    boss: null
  },
  {
    id: 107,
    code: "KON-17",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Ketentuan tentang lagu kebangsaan Indonesia Raya tercantum dalam UUD 1945…",
    options: [
      "Pasal 36B",
      "Pasal 36A",
      "Pasal 36",
      "Pasal 35",
      "Pasal 36C"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena Pasal 36B UUD 1945 mengatur bahwa lagu kebangsaan ialah Indonesia Raya.",
      B: "Salah, karena Pasal 36A UUD 1945 mengatur lambang negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 36B.",
      C: "Salah, karena Pasal 36 UUD 1945 mengatur bahasa negara ialah Bahasa Indonesia, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 36B.",
      D: "Salah, karena Pasal 35 UUD 1945 mengatur bendera negara Indonesia ialah Sang Merah Putih, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 36B.",
      E: "Salah, karena Pasal 36C UUD 1945 mengatur hal lain, bukan ketentuan yang ditanyakan soal."
    },
    image: null,
    boss: null
  },
  {
    id: 108,
    code: "KON-18",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Ketentuan bahwa hal-hal lebih lanjut mengenai bendera, bahasa, lambang negara, dan lagu kebangsaan diatur dengan undang-undang tercantum dalam UUD 1945…",
    options: [
      "Pasal 35",
      "Pasal 36",
      "Pasal 36A",
      "Pasal 36C",
      "Pasal 36B"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena Pasal 35 UUD 1945 mengatur bendera negara Indonesia ialah Sang Merah Putih, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 36C.",
      B: "Salah, karena Pasal 36 UUD 1945 mengatur bahasa negara ialah Bahasa Indonesia, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 36C.",
      C: "Salah, karena Pasal 36A UUD 1945 mengatur lambang negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 36C.",
      D: "Benar, karena ketentuan bahwa hal-hal lebih lanjut mengenai bendera, bahasa, lambang negara, dan lagu kebangsaan diatur dengan undang-undang tercantum dalam UUD 1945 pasal 36C.",
      E: "Salah, karena Pasal 36B UUD 1945 mengatur lagu kebangsaan ialah Indonesia Raya, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 36C."
    },
    image: null,
    boss: null
  },
  {
    id: 109,
    code: "KON-19",
    cat: "Empat Konsensus Kebangsaan",
    type: "NKRI",
    q: "Ketentuan bahwa Negara Kesatuan Republik Indonesia adalah negara kepulauan yang berciri Nusantara tercantum dalam UUD 1945…",
    options: [
      "Pasal 1 ayat (1)",
      "Pasal 1 ayat (2)",
      "Pasal 25A",
      "Pasal 18",
      "Pasal 22"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena Pasal 1 ayat (1) UUD 1945 mengatur Negara Indonesia adalah negara kesatuan yang berbentuk republik, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 25A.",
      B: "Salah, karena Pasal 1 ayat (2) UUD 1945 mengatur kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 25A.",
      C: "Benar, karena Pasal 25A UUD 1945 mengatur bahwa Negara Kesatuan Republik Indonesia adalah negara kepulauan yang berciri Nusantara.",
      D: "Salah, karena Pasal 18 UUD 1945 mengatur pemerintahan daerah dan otonomi daerah, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 25A.",
      E: "Salah, karena Pasal 22 UUD 1945 mengatur Peraturan Pemerintah Pengganti Undang-Undang (Perppu), sedangkan ketentuan yang ditanyakan diatur dalam Pasal 25A."
    },
    image: null,
    boss: null
  },
  {
    id: 110,
    code: "KON-20",
    cat: "Empat Konsensus Kebangsaan",
    type: "NKRI",
    q: "Seorang warga negara berpendapat bahwa Indonesia sebaiknya menjadi negara federal agar setiap daerah dapat mengatur dirinya sendiri sepenuhnya. Pendapat tersebut bertentangan dengan UUD 1945 karena Indonesia adalah…",
    options: [
      "Negara kerajaan yang dipimpin raja",
      "Negara kesatuan yang berbentuk republik, bukan negara federal",
      "Negara serikat yang terdiri dari negara-negara bagian",
      "Negara konfederasi yang longgar",
      "Negara teokrasi yang dipimpin pemuka agama"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Negara kesatuan yang berbentuk republik, bukan negara federal\"; opsi ini menyatakan \"Negara kerajaan yang dipimpin raja\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — negara kesatuan yang berbentuk republik, bukan negara federal — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Negara kesatuan yang berbentuk republik, bukan negara federal\"; opsi ini menyatakan \"Negara serikat yang terdiri dari negara-negara bagian\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Negara kesatuan yang berbentuk republik, bukan negara federal\"; opsi ini menyatakan \"Negara konfederasi yang longgar\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Negara kesatuan yang berbentuk republik, bukan negara federal\"; opsi ini menyatakan \"Negara teokrasi yang dipimpin pemuka agama\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 111,
    code: "KON-21",
    cat: "Empat Konsensus Kebangsaan",
    type: "NKRI",
    q: "Pemerintah daerah diberi kewenangan mengatur urusan rumah tangganya sendiri melalui otonomi daerah. Pernyataan yang benar tentang otonomi daerah dalam NKRI adalah…",
    options: [
      "Otonomi daerah mengubah Indonesia menjadi negara federal",
      "Otonomi daerah menghapus kekuasaan pemerintah pusat",
      "Otonomi daerah memberikan kemerdekaan penuh kepada setiap daerah",
      "Otonomi daerah tetap berada dalam bingkai Negara Kesatuan Republik Indonesia",
      "Otonomi daerah hanya berlaku untuk daerah yang berbatasan dengan negara lain"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Otonomi daerah tetap berada dalam bingkai Negara Kesatuan Republik Indonesia\"; opsi ini menyatakan \"Otonomi daerah mengubah Indonesia menjadi negara federal\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Otonomi daerah tetap berada dalam bingkai Negara Kesatuan Republik Indonesia\"; opsi ini menyatakan \"Otonomi daerah menghapus kekuasaan pemerintah pusat\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Otonomi daerah tetap berada dalam bingkai Negara Kesatuan Republik Indonesia\"; opsi ini menyatakan \"Otonomi daerah memberikan kemerdekaan penuh kepada setiap daerah\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — otonomi daerah tetap berada dalam bingkai Negara Kesatuan Republik Indonesia — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Otonomi daerah tetap berada dalam bingkai Negara Kesatuan Republik Indonesia\"; opsi ini menyatakan \"Otonomi daerah hanya berlaku untuk daerah yang berbatasan dengan negara lain\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 112,
    code: "KON-22",
    cat: "Empat Konsensus Kebangsaan",
    type: "NKRI",
    q: "Ketentuan 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar' tercantum dalam UUD 1945…",
    options: [
      "Pasal 1 ayat (1)",
      "Pasal 1 ayat (3)",
      "Pasal 1 ayat (2)",
      "Pasal 2",
      "Pasal 7"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena Pasal 1 ayat (1) UUD 1945 mengatur Negara Indonesia adalah negara kesatuan yang berbentuk republik, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 1 ayat (2).",
      B: "Salah, karena Pasal 1 ayat (3) UUD 1945 mengatur Negara Indonesia adalah negara hukum, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 1 ayat (2).",
      C: "Benar, karena Pasal 1 ayat (2) UUD 1945 mengatur bahwa kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD.",
      D: "Salah, karena Pasal 2 UUD 1945 mengatur MPR terdiri atas anggota DPR dan DPD yang dipilih melalui pemilu, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 1 ayat (2).",
      E: "Salah, karena Pasal 7 UUD 1945 mengatur masa jabatan Presiden dan Wakil Presiden lima tahun dan dapat dipilih kembali untuk satu kali masa jabatan, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 1 ayat (2)."
    },
    image: null,
    boss: null
  },
  {
    id: 113,
    code: "KON-23",
    cat: "Empat Konsensus Kebangsaan",
    type: "NKRI",
    q: "Seorang warga negara menolak ajakan kelompok yang ingin memisahkan diri dari Indonesia dan membentuk negara sendiri. Sikap warga tersebut mencerminkan komitmen menjaga…",
    options: [
      "Kepentingan kelompoknya sendiri",
      "Keutuhan Negara Kesatuan Republik Indonesia",
      "Kebebasan berpendapat tanpa batas",
      "Kekuasaan pemerintah daerah",
      "Tradisi daerah tempat tinggalnya"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Keutuhan Negara Kesatuan Republik Indonesia\"; opsi ini menyatakan \"Kepentingan kelompoknya sendiri\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena seorang warga negara menolak ajakan kelompok yang ingin memisahkan diri dari Indonesia dan membentuk negara sendiri. Sikap warga tersebut mencerminkan komitmen menjaga keutuhan Negara Kesatuan Republik Indonesia.",
      C: "Salah, karena jawaban yang benar adalah \"Keutuhan Negara Kesatuan Republik Indonesia\"; opsi ini menyatakan \"Kebebasan berpendapat tanpa batas\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Keutuhan Negara Kesatuan Republik Indonesia\"; opsi ini menyatakan \"Kekuasaan pemerintah daerah\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Keutuhan Negara Kesatuan Republik Indonesia\"; opsi ini menyatakan \"Tradisi daerah tempat tinggalnya\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 114,
    code: "KON-24",
    cat: "Empat Konsensus Kebangsaan",
    type: "NKRI",
    q: "Bentuk negara Indonesia menurut UUD 1945 Pasal 1 ayat (1) adalah…",
    options: [
      "Negara federal",
      "Negara serikat",
      "Kerajaan",
      "Republik serikat",
      "Negara Kesatuan yang berbentuk Republik"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Negara Kesatuan yang berbentuk Republik\"; opsi ini menyatakan \"Negara federal\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Negara Kesatuan yang berbentuk Republik\"; opsi ini menyatakan \"Negara serikat\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Negara Kesatuan yang berbentuk Republik\"; opsi ini menyatakan \"Kerajaan\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Negara Kesatuan yang berbentuk Republik\"; opsi ini menyatakan \"Republik serikat\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena bentuk negara Indonesia menurut UUD 1945 Pasal 1 ayat (1) adalah negara Kesatuan yang berbentuk Republik."
    },
    image: null,
    boss: null
  },
  {
    id: 115,
    code: "KON-25",
    cat: "Empat Konsensus Kebangsaan",
    type: "Bhinneka Tunggal Ika",
    q: "Semboyan negara Bhinneka Tunggal Ika memiliki arti…",
    options: [
      "Berbeda-beda tetapi tetap satu",
      "Satu bangsa satu bahasa",
      "Persatuan di atas segalanya",
      "Keberagaman adalah kekuatan",
      "Satu nusa satu bangsa"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena semboyan negara Bhinneka Tunggal Ika memiliki arti berbeda-beda tetapi tetap satu.",
      B: "Salah, karena \"Satu bangsa satu bahasa\" tidak sesuai dengan fakta yang ditanyakan soal; semboyan negara Bhinneka Tunggal Ika memiliki arti berbeda-beda tetapi tetap satu.",
      C: "Salah, karena jawaban yang benar adalah \"Berbeda-beda tetapi tetap satu\"; opsi ini menyatakan \"Persatuan di atas segalanya\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Berbeda-beda tetapi tetap satu\"; opsi ini menyatakan \"Keberagaman adalah kekuatan\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena \"Satu nusa satu bangsa\" tidak sesuai dengan fakta yang ditanyakan soal; semboyan negara Bhinneka Tunggal Ika memiliki arti berbeda-beda tetapi tetap satu."
    },
    image: null,
    boss: null
  },
  {
    id: 116,
    code: "KON-26",
    cat: "Empat Konsensus Kebangsaan",
    type: "Bhinneka Tunggal Ika",
    q: "Sebuah desa yang penduduknya terdiri dari berbagai suku dan agama mengadakan kerja bakti bersama membangun jembatan desa tanpa membedakan latar belakang warganya. Sikap warga desa tersebut mencerminkan semangat…",
    options: [
      "Persaingan antar kelompok masyarakat",
      "Bhinneka Tunggal Ika, yaitu persatuan dalam keberagaman",
      "Kepentingan kelompok mayoritas di desa itu",
      "Tradisi desa yang diwariskan turun-temurun",
      "Kewajiban warga desa kepada kepala desa"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu persatuan dalam keberagaman\"; opsi ini menyatakan \"Persaingan antar kelompok masyarakat\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      C: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu persatuan dalam keberagaman\"; opsi ini menyatakan \"Kepentingan kelompok mayoritas di desa itu\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu persatuan dalam keberagaman\"; opsi ini menyatakan \"Tradisi desa yang diwariskan turun-temurun\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu persatuan dalam keberagaman\"; opsi ini menyatakan \"Kewajiban warga desa kepada kepala desa\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 117,
    code: "KON-27",
    cat: "Empat Konsensus Kebangsaan",
    type: "Bhinneka Tunggal Ika",
    q: "Dalam masyarakat yang beragam suku dan agama, sikap berikut ini sesuai dengan semangat Bhinneka Tunggal Ika, KECUALI…",
    options: [
      "Menghormati perayaan hari besar agama lain",
      "Membantu tetangga yang berbeda suku dan agama",
      "Mengikuti kerja bakti bersama warga dari berbagai latar belakang",
      "Menghargai perbedaan pendapat dalam musyawarah",
      "Memaksakan keyakinan sendiri kepada orang lain"
    ],
    k: "E",
    expOpts: {
      A: "Pernyataan ini benar dan termasuk dalam hal yang ditanyakan soal, sehingga bukan pengecualian yang dicari: menghormati perayaan hari besar agama lain.",
      B: "Pernyataan ini benar dan termasuk dalam hal yang ditanyakan soal, sehingga bukan pengecualian yang dicari: membantu tetangga yang berbeda suku dan agama.",
      C: "Pernyataan ini benar dan termasuk dalam hal yang ditanyakan soal, sehingga bukan pengecualian yang dicari: mengikuti kerja bakti bersama warga dari berbagai latar belakang.",
      D: "Pernyataan ini benar dan termasuk dalam hal yang ditanyakan soal, sehingga bukan pengecualian yang dicari: menghargai perbedaan pendapat dalam musyawarah.",
      E: "Benar, karena dalam masyarakat yang beragam suku dan agama, sikap berikut ini sesuai dengan semangat Bhinneka Tunggal Ika, KECUALI memaksakan keyakinan sendiri kepada orang lain."
    },
    image: null,
    boss: null
  },
  {
    id: 118,
    code: "KON-28",
    cat: "Empat Konsensus Kebangsaan",
    type: "Bhinneka Tunggal Ika",
    q: "Sebuah sekolah yang siswanya berasal dari berbagai daerah di Indonesia mengadakan pentas seni yang menampilkan tarian, lagu, dan pakaian adat dari seluruh daerah. Kegiatan sekolah tersebut merupakan wujud…",
    options: [
      "Persaingan budaya antar daerah",
      "Upaya mencari daerah yang budayanya paling unggul",
      "Persatuan dalam keberagaman sesuai semangat Bhinneka Tunggal Ika",
      "Kewajiban sekolah dalam kurikulum kesenian",
      "Hiburan bagi orang tua siswa"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Persatuan dalam keberagaman sesuai semangat Bhinneka Tunggal Ika\"; opsi ini menyatakan \"Persaingan budaya antar daerah\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Persatuan dalam keberagaman sesuai semangat Bhinneka Tunggal Ika\"; opsi ini menyatakan \"Upaya mencari daerah yang budayanya paling unggul\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      D: "Salah, karena jawaban yang benar adalah \"Persatuan dalam keberagaman sesuai semangat Bhinneka Tunggal Ika\"; opsi ini menyatakan \"Kewajiban sekolah dalam kurikulum kesenian\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Persatuan dalam keberagaman sesuai semangat Bhinneka Tunggal Ika\"; opsi ini menyatakan \"Hiburan bagi orang tua siswa\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 119,
    code: "KON-29",
    cat: "Empat Konsensus Kebangsaan",
    type: "Bhinneka Tunggal Ika",
    q: "Pemerintah memberikan pelayanan publik yang sama kepada seluruh warga negara tanpa membedakan suku, agama, ras, dan golongan. Kebijakan tersebut merupakan penerapan semboyan…",
    options: [
      "Bhinneka Tunggal Ika, yaitu berbeda-beda tetapi tetap satu",
      "Pancasila sila pertama",
      "Gotong royong dalam masyarakat",
      "Musyawarah untuk mufakat",
      "Keadilan sosial semata"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena pemerintah memberikan pelayanan publik yang sama kepada seluruh warga negara tanpa membedakan suku, agama, ras, dan golongan. Kebijakan tersebut merupakan penerapan semboyan bhinneka Tunggal Ika, yaitu berbeda-beda tetapi tetap satu.",
      B: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu berbeda-beda tetapi tetap satu\"; opsi ini menyatakan \"Pancasila sila pertama\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu berbeda-beda tetapi tetap satu\"; opsi ini menyatakan \"Gotong royong dalam masyarakat\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu berbeda-beda tetapi tetap satu\"; opsi ini menyatakan \"Musyawarah untuk mufakat\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu berbeda-beda tetapi tetap satu\"; opsi ini menyatakan \"Keadilan sosial semata\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 120,
    code: "KON-30",
    cat: "Empat Konsensus Kebangsaan",
    type: "Bhinneka Tunggal Ika",
    q: "Semboyan Bhinneka Tunggal Ika berasal dari kitab Sutasoma pada masa kerajaan…",
    options: [
      "Sriwijaya",
      "Mataram Kuno",
      "Singasari",
      "Majapahit",
      "Demak"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Majapahit\"; opsi ini menyatakan \"Sriwijaya\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Majapahit\"; opsi ini menyatakan \"Mataram Kuno\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Majapahit\"; opsi ini menyatakan \"Singasari\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena semboyan Bhinneka Tunggal Ika berasal dari kitab Sutasoma pada masa kerajaan Majapahit.",
      E: "Salah, karena jawaban yang benar adalah \"Majapahit\"; opsi ini menyatakan \"Demak\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 121,
    code: "BIN-01",
    cat: "Bahasa Indonesia",
    type: "Kata baku (homofon)",
    q: "Pegawai yang terbukti membocorkan data rahasia negara dikenai … berat sesuai dengan peraturan yang berlaku.",
    options: [
      "sangsi",
      "sanksi",
      "sangksi",
      "sankshi",
      "sanksyi"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"sangsi\" berarti ragu-ragu; bentuk baku untuk hukuman adalah \"sanksi\".",
      B: "Benar, karena pegawai yang terbukti membocorkan data rahasia negara dikenai sanksi berat sesuai dengan peraturan yang berlaku.",
      C: "Salah, karena \"sangksi\" adalah penulisan yang salah; bentuk baku yang benar adalah \"sanksi\".",
      D: "Salah, karena \"sankshi\" adalah penulisan yang salah; bentuk baku yang benar adalah \"sanksi\".",
      E: "Salah, karena \"sanksyi\" adalah penulisan yang salah; bentuk baku yang benar adalah \"sanksi\"."
    },
    image: null,
    boss: null
  },
  {
    id: 122,
    code: "BIN-02",
    cat: "Bahasa Indonesia",
    type: "Kata baku",
    q: "Petugas apotek menarik semua obat yang sudah … karena tidak lagi aman dikonsumsi.",
    options: [
      "kadaluarsa",
      "kadaluwarsa",
      "kedaluarsa",
      "kadarluarsa",
      "kedaluwarsa"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"kadaluarsa\" bukan bentuk baku; bentuk bakunya adalah \"kedaluwarsa\".",
      B: "Salah, karena \"kadaluwarsa\" bukan bentuk baku; bentuk bakunya adalah \"kedaluwarsa\".",
      C: "Salah, karena \"kedaluarsa\" bukan bentuk baku; bentuk bakunya adalah \"kedaluwarsa\".",
      D: "Salah, karena \"kadarluarsa\" bukan bentuk baku; bentuk bakunya adalah \"kedaluwarsa\".",
      E: "Benar, karena petugas apotek menarik semua obat yang sudah kedaluwarsa karena tidak lagi aman dikonsumsi."
    },
    image: null,
    boss: null
  },
  {
    id: 123,
    code: "BIN-03",
    cat: "Bahasa Indonesia",
    type: "Imbuhan me-",
    q: "Kenaikan harga bahan pokok secara langsung … daya beli masyarakat berpenghasilan rendah.",
    options: [
      "memengaruhi",
      "mempengaruhi",
      "memengarui",
      "mempengaruhui",
      "memengaruhui"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena kenaikan harga bahan pokok secara langsung memengaruhi daya beli masyarakat berpenghasilan rendah.",
      B: "Salah, karena \"mempengaruhi\" adalah penulisan yang salah; bentuk baku yang benar adalah \"memengaruhi\".",
      C: "Salah, karena \"memengarui\" adalah penulisan yang salah; bentuk baku yang benar adalah \"memengaruhi\".",
      D: "Salah, karena \"mempengaruhui\" adalah penulisan yang salah; bentuk baku yang benar adalah \"memengaruhi\".",
      E: "Salah, karena \"memengaruhui\" adalah penulisan yang salah; bentuk baku yang benar adalah \"memengaruhi\"."
    },
    image: null,
    boss: null
  },
  {
    id: 124,
    code: "BIN-04",
    cat: "Bahasa Indonesia",
    type: "Kata serapan",
    q: "Setelah memeriksa hasil laboratorium, dokter menegakkan … terhadap penyakit yang diderita pasien.",
    options: [
      "diagnosa",
      "diaghnosa",
      "diagnoza",
      "diagnosis",
      "diagnosys"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"diagnosa\" adalah penulisan yang salah; bentuk baku yang benar adalah \"diagnosis\".",
      B: "Salah, karena \"diaghnosa\" adalah penulisan yang salah; bentuk baku yang benar adalah \"diagnosis\".",
      C: "Salah, karena \"diagnoza\" adalah penulisan yang salah; bentuk baku yang benar adalah \"diagnosis\".",
      D: "Benar, karena setelah memeriksa hasil laboratorium, dokter menegakkan diagnosis terhadap penyakit yang diderita pasien.",
      E: "Salah, karena \"diagnosys\" adalah penulisan yang salah; bentuk baku yang benar adalah \"diagnosis\"."
    },
    image: null,
    boss: null
  },
  {
    id: 125,
    code: "BIN-05",
    cat: "Bahasa Indonesia",
    type: "Kata serapan",
    q: "Dalam struktur organisasi kementerian, jabatan menteri berada pada … tertinggi.",
    options: [
      "hierarki",
      "hirarki",
      "hierarkhi",
      "hirarkhi",
      "hierarky"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena dalam struktur organisasi kementerian, jabatan menteri berada pada hierarki tertinggi.",
      B: "Salah, karena \"hirarki\" adalah penulisan yang salah; bentuk baku yang benar adalah \"hierarki\".",
      C: "Salah, karena \"hierarkhi\" adalah penulisan yang salah; bentuk baku yang benar adalah \"hierarki\".",
      D: "Salah, karena \"hirarkhi\" adalah penulisan yang salah; bentuk baku yang benar adalah \"hierarki\".",
      E: "Salah, karena \"hierarky\" adalah penulisan yang salah; bentuk baku yang benar adalah \"hierarki\"."
    },
    image: null,
    boss: null
  },
  {
    id: 126,
    code: "BIN-06",
    cat: "Bahasa Indonesia",
    type: "Kata serapan",
    q: "Permasalahan kemiskinan di perkotaan merupakan persoalan yang sangat … dan membutuhkan penanganan lintas sektor.",
    options: [
      "komplek",
      "kompleqs",
      "kompleks",
      "komplekks",
      "komplekx"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"komplek\" adalah penulisan yang salah; bentuk baku yang benar adalah \"kompleks\".",
      B: "Salah, karena \"kompleqs\" adalah penulisan yang salah; bentuk baku yang benar adalah \"kompleks\".",
      C: "Benar, karena permasalahan kemiskinan di perkotaan merupakan persoalan yang sangat kompleks dan membutuhkan penanganan lintas sektor.",
      D: "Salah, karena \"komplekks\" adalah penulisan yang salah; bentuk baku yang benar adalah \"kompleks\".",
      E: "Salah, karena \"komplekx\" adalah penulisan yang salah; bentuk baku yang benar adalah \"kompleks\"."
    },
    image: null,
    boss: null
  },
  {
    id: 127,
    code: "BIN-07",
    cat: "Bahasa Indonesia",
    type: "Kata baku",
    q: "Para … dari berbagai perguruan tinggi berkumpul untuk merumuskan rekomendasi kebijakan pendidikan.",
    options: [
      "cendikiawan",
      "cendekiyawan",
      "cendekiawam",
      "cendekiawan",
      "cendikiawam"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"cendikiawan\" bukan bentuk baku; bentuk bakunya adalah \"cendekiawan\".",
      B: "Salah, karena \"cendekiyawan\" adalah penulisan yang salah; bentuk baku yang benar adalah \"cendekiawan\".",
      C: "Salah, karena \"cendekiawam\" adalah penulisan yang salah; bentuk baku yang benar adalah \"cendekiawan\".",
      D: "Benar, karena para cendekiawan dari berbagai perguruan tinggi berkumpul untuk merumuskan rekomendasi kebijakan pendidikan.",
      E: "Salah, karena \"cendikiawam\" adalah penulisan yang salah; bentuk baku yang benar adalah \"cendekiawan\"."
    },
    image: null,
    boss: null
  },
  {
    id: 128,
    code: "BIN-08",
    cat: "Bahasa Indonesia",
    type: "Kata serapan",
    q: "Setiap keputusan yang diambil membawa … yang tidak dapat dihindari.",
    options: [
      "konsekwensi",
      "konsekuensi",
      "konsekuensy",
      "konskwensi",
      "konsekuwensi"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"konsekwensi\" adalah penulisan yang salah; bentuk baku yang benar adalah \"konsekuensi\".",
      B: "Benar, karena setiap keputusan yang diambil membawa konsekuensi yang tidak dapat dihindari.",
      C: "Salah, karena \"konsekuensy\" adalah penulisan yang salah; bentuk baku yang benar adalah \"konsekuensi\".",
      D: "Salah, karena \"konskwensi\" adalah penulisan yang salah; bentuk baku yang benar adalah \"konsekuensi\".",
      E: "Salah, karena \"konsekuwensi\" adalah penulisan yang salah; bentuk baku yang benar adalah \"konsekuensi\"."
    },
    image: null,
    boss: null
  },
  {
    id: 129,
    code: "BIN-09",
    cat: "Bahasa Indonesia",
    type: "Kata baku",
    q: "Sejak kecil ia berlatih dengan tekun sehingga kini sangat … memainkan biola.",
    options: [
      "terampil",
      "trampil",
      "terapil",
      "terampill",
      "therampil"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sejak kecil ia berlatih dengan tekun sehingga kini sangat terampil memainkan biola.",
      B: "Salah, karena \"trampil\" adalah penulisan yang salah; bentuk baku yang benar adalah \"terampil\".",
      C: "Salah, karena \"terapil\" adalah penulisan yang salah; bentuk baku yang benar adalah \"terampil\".",
      D: "Salah, karena \"terampill\" adalah penulisan yang salah; bentuk baku yang benar adalah \"terampil\".",
      E: "Salah, karena \"therampil\" adalah penulisan yang salah; bentuk baku yang benar adalah \"terampil\"."
    },
    image: null,
    boss: null
  },
  {
    id: 130,
    code: "BIN-10",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Penulisan kata 'di' yang benar terdapat pada kalimat…",
    options: [
      "Mereka pergi kesekolah setiap pagi.",
      "Anak-anak belajar di perpustakaan.",
      "Ia tinggal dirumah pamannya.",
      "Buku itu dibeli dipasar.",
      "Mereka bertemu dikantin sekolah."
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Anak-anak belajar di perpustakaan.\"; opsi ini menyatakan \"Mereka pergi kesekolah setiap pagi.\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena penulisan kata 'di' yang benar terdapat pada kalimat anak-anak belajar di perpustakaan.",
      C: "Salah, karena kata depan \"di\" pada kalimat \"Ia tinggal dirumah pamannya.\" ditulis serangkai (\"dirumah\"); kata depan \"di\" harus ditulis terpisah dari kata yang mengikutinya, yaitu \"di rumah\".",
      D: "Salah, karena kata depan \"di\" pada kalimat \"Buku itu dibeli dipasar.\" ditulis serangkai (\"dipasar\"); kata depan \"di\" harus ditulis terpisah dari kata yang mengikutinya, yaitu \"di pasar\".",
      E: "Salah, karena kata depan \"di\" pada kalimat \"Mereka bertemu dikantin sekolah.\" ditulis serangkai (\"dikantin\"); kata depan \"di\" harus ditulis terpisah dari kata yang mengikutinya, yaitu \"di kantin\"."
    },
    image: null,
    boss: null
  },
  {
    id: 131,
    code: "BIN-11",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Penulisan nama geografi yang benar adalah…",
    options: [
      "gunung semeru",
      "Danau Toba",
      "sungai musi",
      "pulau jawa",
      "laut jawa"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"gunung semeru\" ditulis seluruhnya dengan huruf kecil; nama geografi harus ditulis dengan huruf kapital pada awal setiap kata, misalnya \"Gunung Semeru\".",
      B: "Benar, karena penulisan nama geografi yang benar adalah danau Toba.",
      C: "Salah, karena \"sungai musi\" ditulis seluruhnya dengan huruf kecil; nama geografi harus ditulis dengan huruf kapital pada awal setiap kata, misalnya \"Sungai Musi\".",
      D: "Salah, karena \"pulau jawa\" ditulis seluruhnya dengan huruf kecil; nama geografi harus ditulis dengan huruf kapital pada awal setiap kata, misalnya \"Pulau Jawa\".",
      E: "Salah, karena \"laut jawa\" ditulis seluruhnya dengan huruf kecil; nama geografi harus ditulis dengan huruf kapital pada awal setiap kata, misalnya \"Laut Jawa\"."
    },
    image: null,
    boss: null
  },
  {
    id: 132,
    code: "BIN-12",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Penulisan kata 'ke' yang benar terdapat pada kalimat…",
    options: [
      "Ia berjalan kekantor setiap pagi.",
      "Kami pergi kerumah paman.",
      "Mereka berlari kelapangan.",
      "Mereka pergi ke rumah nenek.",
      "Ia pulang kerumahnya."
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena kata depan \"ke\" pada kalimat \"Ia berjalan kekantor setiap pagi.\" ditulis serangkai (\"kekantor\"); kata depan \"ke\" harus ditulis terpisah dari kata yang mengikutinya, yaitu \"ke kantor\".",
      B: "Salah, karena kata depan \"ke\" pada kalimat \"Kami pergi kerumah paman.\" ditulis serangkai (\"kerumah\"); kata depan \"ke\" harus ditulis terpisah dari kata yang mengikutinya, yaitu \"ke rumah\".",
      C: "Salah, karena kata depan \"ke\" pada kalimat \"Mereka berlari kelapangan.\" ditulis serangkai (\"kelapangan\"); kata depan \"ke\" harus ditulis terpisah dari kata yang mengikutinya, yaitu \"ke lapangan\".",
      D: "Benar, karena penulisan kata 'ke' yang benar terdapat pada kalimat mereka pergi ke rumah nenek.",
      E: "Salah, karena kata depan \"ke\" pada kalimat \"Ia pulang kerumahnya.\" ditulis serangkai (\"kerumahnya\"); kata depan \"ke\" harus ditulis terpisah dari kata yang mengikutinya, yaitu \"ke rumahnya\"."
    },
    image: null,
    boss: null
  },
  {
    id: 133,
    code: "BIN-13",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Penulisan kata tanya 'di mana' yang benar terdapat pada kalimat…",
    options: [
      "Dimana kamu tinggal?",
      "Saya tinggal dirumah.",
      "Buku itu ada dimeja.",
      "Ia bekerja dikantor.",
      "Di mana kamu tinggal?"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Di mana kamu tinggal?\"; opsi ini menyatakan \"Dimana kamu tinggal?\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Di mana kamu tinggal?\"; opsi ini menyatakan \"Saya tinggal dirumah.\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Di mana kamu tinggal?\"; opsi ini menyatakan \"Buku itu ada dimeja.\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Di mana kamu tinggal?\"; opsi ini menyatakan \"Ia bekerja dikantor.\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena penulisan kata tanya 'di mana' yang benar terdapat pada kalimat di mana kamu tinggal."
    },
    image: null,
    boss: null
  },
  {
    id: 134,
    code: "BIN-14",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Penulisan nama orang dan jabatannya yang benar terdapat pada kalimat…",
    options: [
      "Presiden Joko Widodo berkunjung ke Papua.",
      "presiden joko widodo berkunjung ke Papua.",
      "Presiden joko widodo berkunjung ke Papua.",
      "presiden Joko Widodo berkunjung ke papua.",
      "Presiden Joko widodo berkunjung ke Papua."
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena penulisan nama orang dan jabatannya yang benar terdapat pada kalimat presiden Joko Widodo berkunjung ke Papua.",
      B: "Salah, karena jawaban yang benar adalah \"Presiden Joko Widodo berkunjung ke Papua.\"; opsi ini menyatakan \"presiden joko widodo berkunjung ke Papua.\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Presiden Joko Widodo berkunjung ke Papua.\"; opsi ini menyatakan \"Presiden joko widodo berkunjung ke Papua.\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Presiden Joko Widodo berkunjung ke Papua.\"; opsi ini menyatakan \"presiden Joko Widodo berkunjung ke papua.\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Presiden Joko Widodo berkunjung ke Papua.\"; opsi ini menyatakan \"Presiden Joko widodo berkunjung ke Papua.\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 135,
    code: "BIN-15",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Penulisan kata ganti tak tentu yang benar terdapat pada kalimat…",
    options: [
      "Apapun yang terjadi, kita harus bersatu.",
      "Siapapun boleh mengikuti lomba ini.",
      "Bagaimanapun caranya, tugas itu harus selesai.",
      "Kapanpun kamu datang, pintu selalu terbuka.",
      "Di manapun kamu berada, ingatlah tanah air."
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Bagaimanapun caranya, tugas itu harus selesai.\"; opsi ini menyatakan \"Apapun yang terjadi, kita harus bersatu.\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Bagaimanapun caranya, tugas itu harus selesai.\"; opsi ini menyatakan \"Siapapun boleh mengikuti lomba ini.\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena penulisan kata ganti tak tentu yang benar terdapat pada kalimat bagaimanapun caranya, tugas itu harus selesai.",
      D: "Salah, karena jawaban yang benar adalah \"Bagaimanapun caranya, tugas itu harus selesai.\"; opsi ini menyatakan \"Kapanpun kamu datang, pintu selalu terbuka.\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Bagaimanapun caranya, tugas itu harus selesai.\"; opsi ini menyatakan \"Di manapun kamu berada, ingatlah tanah air.\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 136,
    code: "BIN-16",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Penulisan kata 'di samping' yang benar terdapat pada kalimat…",
    options: [
      "Disamping rumahnya ada taman kecil.",
      "Rumah itu terletak disamping sungai.",
      "Ia duduk disamping jendela.",
      "Taman itu berada disamping sekolah.",
      "Di samping rumahnya ada taman kecil."
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Di samping rumahnya ada taman kecil.\"; opsi ini menyatakan \"Disamping rumahnya ada taman kecil.\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Di samping rumahnya ada taman kecil.\"; opsi ini menyatakan \"Rumah itu terletak disamping sungai.\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Di samping rumahnya ada taman kecil.\"; opsi ini menyatakan \"Ia duduk disamping jendela.\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Di samping rumahnya ada taman kecil.\"; opsi ini menyatakan \"Taman itu berada disamping sekolah.\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena penulisan kata 'di samping' yang benar terdapat pada kalimat di samping rumahnya ada taman kecil."
    },
    image: null,
    boss: null
  },
  {
    id: 137,
    code: "BIN-17",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Penulisan kata 'di atas' yang benar terdapat pada kalimat…",
    options: [
      "Buku itu terletak di atas meja.",
      "Buku itu terletak diatas meja.",
      "Kucing itu tidur diatas kasur.",
      "Lampu itu tergantung diatas pintu.",
      "Tas itu disimpan diatas lemari."
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena penulisan kata 'di atas' yang benar terdapat pada kalimat buku itu terletak di atas meja.",
      B: "Salah, karena jawaban yang benar adalah \"Buku itu terletak di atas meja.\"; opsi ini menyatakan \"Buku itu terletak diatas meja.\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Buku itu terletak di atas meja.\"; opsi ini menyatakan \"Kucing itu tidur diatas kasur.\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Buku itu terletak di atas meja.\"; opsi ini menyatakan \"Lampu itu tergantung diatas pintu.\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Buku itu terletak di atas meja.\"; opsi ini menyatakan \"Tas itu disimpan diatas lemari.\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 138,
    code: "BIN-18",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Warga Desa Sukamaju menghadapi masalah kekurangan air bersih pada musim kemarau. Kepala desa mengajak seluruh warga bermusyawarah untuk mencari jalan keluar. Setelah berdiskusi panjang, warga sepakat membangun sumur bersama dan mengatur jadwal penggunaan air secara bergiliran.' Ide pokok bacaan di atas adalah…",
    options: [
      "Kekurangan air bersih di Desa Sukamaju",
      "Kepala desa mengajak warga bermusyawarah",
      "Pembangunan sumur bersama di desa",
      "Musyawarah warga Desa Sukamaju dalam mengatasi kekurangan air bersih",
      "Jadwal penggunaan air secara bergiliran"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Kekurangan air bersih di Desa Sukamaju\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Musyawarah warga Desa Sukamaju dalam mengatasi kekurangan air bersih\".",
      B: "Salah, karena \"Kepala desa mengajak warga bermusyawarah\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Musyawarah warga Desa Sukamaju dalam mengatasi kekurangan air bersih\".",
      C: "Salah, karena \"Pembangunan sumur bersama di desa\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Musyawarah warga Desa Sukamaju dalam mengatasi kekurangan air bersih\".",
      D: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan).",
      E: "Salah, karena \"Jadwal penggunaan air secara bergiliran\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Musyawarah warga Desa Sukamaju dalam mengatasi kekurangan air bersih\"."
    },
    image: null,
    boss: null
  },
  {
    id: 139,
    code: "BIN-19",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Bahasa daerah di Indonesia berjumlah ratusan dan menjadi kekayaan budaya bangsa. Sayangnya, banyak bahasa daerah terancam punah karena generasi muda jarang menggunakannya. Pemerintah dan masyarakat perlu bekerja sama mendokumentasikan dan mengajarkan bahasa daerah agar tetap hidup.' Simpulan bacaan di atas adalah…",
    options: [
      "Bahasa daerah sudah punah di Indonesia",
      "Generasi muda tidak peduli pada budaya bangsa",
      "Bahasa daerah sebagai kekayaan budaya perlu dilestarikan bersama agar tidak punah",
      "Pemerintah melarang penggunaan bahasa daerah",
      "Bahasa daerah hanya digunakan oleh generasi tua"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Bahasa daerah sudah punah di Indonesia\" tidak sesuai dengan isi bacaan dan bukan simpulan bacaan; yang tepat adalah \"Bahasa daerah sebagai kekayaan budaya perlu dilestarikan bersama agar tidak punah\".",
      B: "Salah, karena \"Generasi muda tidak peduli pada budaya bangsa\" tidak sesuai dengan isi bacaan dan bukan simpulan bacaan; yang tepat adalah \"Bahasa daerah sebagai kekayaan budaya perlu dilestarikan bersama agar tidak punah\".",
      C: "Benar, karena sikap tersebut — bahasa daerah sebagai kekayaan budaya perlu dilestarikan bersama agar tidak punah — merupakan wujud nilai yang ditanyakan soal.",
      D: "Salah, karena \"Pemerintah melarang penggunaan bahasa daerah\" tidak sesuai dengan isi bacaan dan bukan simpulan bacaan; yang tepat adalah \"Bahasa daerah sebagai kekayaan budaya perlu dilestarikan bersama agar tidak punah\".",
      E: "Salah, karena \"Bahasa daerah hanya digunakan oleh generasi tua\" tidak sesuai dengan isi bacaan dan bukan simpulan bacaan; yang tepat adalah \"Bahasa daerah sebagai kekayaan budaya perlu dilestarikan bersama agar tidak punah\"."
    },
    image: null,
    boss: null
  },
  {
    id: 140,
    code: "BIN-20",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Di sebuah sekolah dasar di daerah perbatasan, upacara bendera setiap hari Senin selalu dilaksanakan dengan khidmat meskipun lapangan sekolahnya sederhana. Para siswa berdiri tegak, menyanyikan lagu Indonesia Raya dengan lantang, dan menghormati bendera Merah Putih yang berkibar.' Ide pokok bacaan di atas adalah…",
    options: [
      "Keadaan lapangan sekolah di daerah perbatasan",
      "Upacara bendera yang khidmat menanamkan cinta tanah air di sekolah perbatasan",
      "Para siswa yang berdiri tegak saat upacara",
      "Lagu Indonesia Raya yang dinyanyikan dengan lantang",
      "Bendera Merah Putih yang berkibar di sekolah"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Keadaan lapangan sekolah di daerah perbatasan\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Upacara bendera yang khidmat menanamkan cinta tanah air di sekolah perbatasan\".",
      B: "Benar, karena sikap tersebut — upacara bendera yang khidmat menanamkan cinta tanah air di sekolah perbatasan — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      C: "Salah, karena \"Para siswa yang berdiri tegak saat upacara\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Upacara bendera yang khidmat menanamkan cinta tanah air di sekolah perbatasan\".",
      D: "Salah, karena \"Lagu Indonesia Raya yang dinyanyikan dengan lantang\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Upacara bendera yang khidmat menanamkan cinta tanah air di sekolah perbatasan\".",
      E: "Salah, karena \"Bendera Merah Putih yang berkibar di sekolah\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Upacara bendera yang khidmat menanamkan cinta tanah air di sekolah perbatasan\"."
    },
    image: null,
    boss: null
  },
  {
    id: 141,
    code: "BIN-21",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Koperasi didirikan atas asas kekeluargaan dengan tujuan menyejahterakan anggotanya. Setiap anggota memiliki hak suara yang sama dalam rapat anggota, berapa pun besar simpanannya. Keuntungan koperasi dibagikan secara adil sesuai dengan jasa masing-masing anggota.' Judul yang paling tepat untuk bacaan di atas adalah…",
    options: [
      "Sejarah Koperasi di Indonesia",
      "Keuntungan Koperasi yang Besar",
      "Koperasi dan Bank Perkreditan",
      "Koperasi: Usaha Bersama atas Asas Kekeluargaan",
      "Cara Mendirikan Koperasi Baru"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Sejarah Koperasi di Indonesia\" tidak sesuai dengan isi bacaan dan bukan judul yang paling tepat untuk bacaan; yang tepat adalah \"Koperasi: Usaha Bersama atas Asas Kekeluargaan\".",
      B: "Salah, karena \"Keuntungan Koperasi yang Besar\" tidak sesuai dengan isi bacaan dan bukan judul yang paling tepat untuk bacaan; yang tepat adalah \"Koperasi: Usaha Bersama atas Asas Kekeluargaan\".",
      C: "Salah, karena \"Koperasi dan Bank Perkreditan\" tidak sesuai dengan isi bacaan dan bukan judul yang paling tepat untuk bacaan; yang tepat adalah \"Koperasi: Usaha Bersama atas Asas Kekeluargaan\".",
      D: "Benar, karena bacaan: 'Koperasi didirikan atas asas kekeluargaan dengan tujuan menyejahterakan anggotanya. Setiap anggota memiliki hak suara yang sama dalam rapat anggota, berapa pun besar simpanannya. Keuntungan koperasi dibagikan secara adil sesuai dengan jasa masing-masing anggota.' Judul yang paling tepat untuk bacaan di atas adalah koperasi: Usaha Bersama atas Asas Kekeluargaan.",
      E: "Salah, karena \"Cara Mendirikan Koperasi Baru\" tidak sesuai dengan isi bacaan dan bukan judul yang paling tepat untuk bacaan; yang tepat adalah \"Koperasi: Usaha Bersama atas Asas Kekeluargaan\"."
    },
    image: null,
    boss: null
  },
  {
    id: 142,
    code: "BIN-22",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Pada usia 16 tahun, seorang pemuda dari Surabaya memimpin perlawanan rakyat melawan tentara asing yang ingin kembali berkuasa. Meskipun usianya masih sangat muda, keberaniannya membakar semangat juang rakyat di seluruh kota. Ia gugur dalam pertempuran itu dan dikenang sebagai pahlawan.' Simpulan bacaan di atas adalah…",
    options: [
      "Pemuda itu gugur karena usianya masih muda",
      "Keberanian seorang pemuda membangkitkan semangat perjuangan rakyat",
      "Tentara asing berhasil kembali berkuasa di Surabaya",
      "Perlawanan rakyat di Surabaya tidak terorganisasi",
      "Pemuda itu memimpin perlawanan karena tidak ada pemimpin lain"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Pemuda itu gugur karena usianya masih muda\" bukan simpulan bacaan: pemuda itu gugur dalam pertempuran setelah memimpin perlawanan rakyat, bukan karena usianya yang masih muda.",
      B: "Benar, karena bacaan menyatakan keberanian pemuda itu \"membakar semangat juang rakyat di seluruh kota\" — simpulannya, keberanian seorang pemuda membangkitkan semangat perjuangan rakyat.",
      C: "Salah, karena bacaan tidak menyatakan tentara asing berhasil kembali berkuasa; sebaliknya, bacaan menceritakan perlawanan rakyat yang dipimpin pemuda itu dan membakar semangat juang rakyat di seluruh kota.",
      D: "Salah, karena \"Perlawanan rakyat di Surabaya tidak terorganisasi\" bukan simpulan bacaan: bacaan menceritakan perlawanan rakyat yang dipimpin seorang pemuda dan membakar semangat juang rakyat di seluruh kota.",
      E: "Salah, karena \"Pemuda itu memimpin perlawanan karena tidak ada pemimpin lain\" bukan simpulan bacaan: bacaan tidak menyatakan alasan pemuda itu memimpin perlawanan."
    },
    image: null,
    boss: null
  },
  {
    id: 143,
    code: "BIN-23",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Pancasila menjadi dasar dalam penyelenggaraan kehidupan berbangsa dan bernegara. Seluruh peraturan perundang-undangan harus bersumber dan tidak boleh bertentangan dengan nilai-nilai Pancasila. Karena itu, setiap kebijakan negara harus dijiwai oleh kelima sila Pancasila.' Ide pokok bacaan di atas adalah…",
    options: [
      "Peraturan perundang-undangan di Indonesia",
      "Pancasila sebagai dasar negara dan sumber segala sumber hukum",
      "Kebijakan negara yang harus dijiwai Pancasila",
      "Kelima sila Pancasila dalam kehidupan sehari-hari",
      "Sejarah perumusan Pancasila"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Peraturan perundang-undangan di Indonesia\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Pancasila sebagai dasar negara dan sumber segala sumber hukum\".",
      B: "Benar, karena sikap tersebut — pancasila sebagai dasar negara dan sumber segala sumber hukum — merupakan wujud nilai yang ditanyakan soal.",
      C: "Salah, karena \"Kebijakan negara yang harus dijiwai Pancasila\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Pancasila sebagai dasar negara dan sumber segala sumber hukum\".",
      D: "Salah, karena \"Kelima sila Pancasila dalam kehidupan sehari-hari\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Pancasila sebagai dasar negara dan sumber segala sumber hukum\".",
      E: "Salah, karena \"Sejarah perumusan Pancasila\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Pancasila sebagai dasar negara dan sumber segala sumber hukum\"."
    },
    image: null,
    boss: null
  },
  {
    id: 144,
    code: "BIN-24",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Sungai di desa itu dahulu jernih dan menjadi sumber air bagi warga. Seiring waktu, sampah menumpuk di tepi sungai dan airnya menjadi keruh. Warga kemudian bersepakat membersihkan sungai setiap minggu dan melarang pembuangan sampah ke sungai.' Judul yang paling tepat untuk bacaan di atas adalah…",
    options: [
      "Sungai yang Keruh di Desa",
      "Sejarah Sungai di Desa Itu",
      "Air Bersih untuk Warga Desa",
      "Sampah yang Menumpuk di Sungai",
      "Warga Bersatu Menyelamatkan Sungai Desanya"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Sungai yang Keruh di Desa\" tidak sesuai dengan isi bacaan dan bukan judul yang paling tepat untuk bacaan; yang tepat adalah \"Warga Bersatu Menyelamatkan Sungai Desanya\".",
      B: "Salah, karena \"Sejarah Sungai di Desa Itu\" tidak sesuai dengan isi bacaan dan bukan judul yang paling tepat untuk bacaan; yang tepat adalah \"Warga Bersatu Menyelamatkan Sungai Desanya\".",
      C: "Salah, karena \"Air Bersih untuk Warga Desa\" tidak sesuai dengan isi bacaan dan bukan judul yang paling tepat untuk bacaan; yang tepat adalah \"Warga Bersatu Menyelamatkan Sungai Desanya\".",
      D: "Salah, karena \"Sampah yang Menumpuk di Sungai\" tidak sesuai dengan isi bacaan dan bukan judul yang paling tepat untuk bacaan; yang tepat adalah \"Warga Bersatu Menyelamatkan Sungai Desanya\".",
      E: "Benar, karena sikap tersebut — warga bersatu menyelamatkan sungai desanya — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia)."
    },
    image: null,
    boss: null
  },
  {
    id: 145,
    code: "BIN-25",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Bahasa Indonesia digunakan sebagai bahasa pengantar di sekolah, bahasa dalam rapat resmi pemerintahan, dan bahasa dalam media massa nasional. Dengan satu bahasa persatuan, warga dari berbagai suku bangsa dapat saling memahami dan bekerja sama membangun negeri.' Simpulan bacaan di atas adalah…",
    options: [
      "Bahasa Indonesia mempersatukan seluruh suku bangsa di Indonesia",
      "Bahasa Indonesia hanya digunakan di sekolah",
      "Media massa nasional menggunakan bahasa daerah",
      "Rapat resmi pemerintahan menggunakan banyak bahasa",
      "Suku bangsa di Indonesia sulit saling memahami"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — bahasa Indonesia mempersatukan seluruh suku bangsa di Indonesia — merupakan wujud nilai yang ditanyakan soal.",
      B: "Salah, karena \"Bahasa Indonesia hanya digunakan di sekolah\" tidak sesuai dengan isi bacaan dan bukan simpulan bacaan; yang tepat adalah \"Bahasa Indonesia mempersatukan seluruh suku bangsa di Indonesia\".",
      C: "Salah, karena \"Media massa nasional menggunakan bahasa daerah\" tidak sesuai dengan isi bacaan dan bukan simpulan bacaan; yang tepat adalah \"Bahasa Indonesia mempersatukan seluruh suku bangsa di Indonesia\".",
      D: "Salah, karena \"Rapat resmi pemerintahan menggunakan banyak bahasa\" tidak sesuai dengan isi bacaan dan bukan simpulan bacaan; yang tepat adalah \"Bahasa Indonesia mempersatukan seluruh suku bangsa di Indonesia\".",
      E: "Salah, karena \"Suku bangsa di Indonesia sulit saling memahami\" tidak sesuai dengan isi bacaan dan bukan simpulan bacaan; yang tepat adalah \"Bahasa Indonesia mempersatukan seluruh suku bangsa di Indonesia\"."
    },
    image: null,
    boss: null
  },
  {
    id: 146,
    code: "BIN-26",
    cat: "Bahasa Indonesia",
    type: "Kedudukan bahasa negara",
    q: "Bahasa Indonesia berfungsi sebagai bahasa pengantar dalam dunia pendidikan, dari sekolah dasar hingga perguruan tinggi. Fungsi tersebut menunjukkan kedudukan bahasa Indonesia sebagai…",
    options: [
      "Bahasa daerah",
      "Bahasa nasional",
      "Bahasa asing",
      "Bahasa ibu",
      "Bahasa serapan"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena bahasa daerah adalah bahasa yang dipakai di daerah tertentu, bukan bahasa resmi yang dipakai dalam pidato kenegaraan; dalam pidato resmi kenegaraan Presiden memakai bahasa Indonesia sebagai bahasa negara.",
      B: "Benar, karena bahasa Indonesia berfungsi sebagai bahasa pengantar dalam dunia pendidikan, dari sekolah dasar hingga perguruan tinggi. Fungsi tersebut menunjukkan kedudukan bahasa Indonesia sebagai bahasa nasional.",
      C: "Salah, karena bahasa asing adalah bahasa dari negara lain, bukan bahasa resmi negara Indonesia; dalam pidato resmi kenegaraan Presiden memakai bahasa Indonesia sebagai bahasa negara.",
      D: "Salah, karena jawaban yang benar adalah \"Bahasa nasional\"; opsi ini menyatakan \"Bahasa ibu\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Bahasa nasional\"; opsi ini menyatakan \"Bahasa serapan\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 147,
    code: "BIN-27",
    cat: "Bahasa Indonesia",
    type: "Kedudukan bahasa negara",
    q: "Negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional. Ketentuan tersebut tercantum dalam UUD 1945…",
    options: [
      "Pasal 31",
      "Pasal 33",
      "Pasal 34",
      "Pasal 35",
      "Pasal 32 ayat (2)"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena Pasal 31 UUD 1945 mengatur hak warga negara atas pendidikan dan kewajiban pemerintah membiayai pendidikan dasar, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 32 ayat (2).",
      B: "Salah, karena Pasal 33 UUD 1945 mengatur hal lain, bukan ketentuan yang ditanyakan soal.",
      C: "Salah, karena Pasal 34 UUD 1945 mengatur pemeliharaan fakir miskin dan anak-anak terlantar oleh negara, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 32 ayat (2).",
      D: "Salah, karena Pasal 35 UUD 1945 mengatur bendera negara Indonesia ialah Sang Merah Putih, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 32 ayat (2).",
      E: "Benar, karena ketentuan tersebut tercantum dalam Pasal 32 ayat (2) UUD 1945."
    },
    image: null,
    boss: null
  },
  {
    id: 148,
    code: "BIN-28",
    cat: "Bahasa Indonesia",
    type: "Kedudukan bahasa negara",
    q: "Undang-Undang Nomor 24 Tahun 2009 mengatur tentang…",
    options: [
      "Sistem Pendidikan Nasional",
      "Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara",
      "Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan",
      "Pembentukan Peraturan Perundang-undangan",
      "Hak Asasi Manusia"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan\"; opsi ini menyatakan \"Sistem Pendidikan Nasional\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan\"; opsi ini menyatakan \"Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena undang-Undang Nomor 24 Tahun 2009 mengatur tentang bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan.",
      D: "Salah, karena jawaban yang benar adalah \"Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan\"; opsi ini menyatakan \"Pembentukan Peraturan Perundang-undangan\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan\"; opsi ini menyatakan \"Hak Asasi Manusia\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 149,
    code: "BIN-29",
    cat: "Bahasa Indonesia",
    type: "Kedudukan bahasa negara",
    q: "Dalam pidato resmi kenegaraan, Presiden menggunakan bahasa Indonesia. Hal ini sesuai dengan kedudukan bahasa Indonesia sebagai…",
    options: [
      "Bahasa negara",
      "Bahasa daerah",
      "Bahasa pergaulan",
      "Bahasa asing",
      "Bahasa sastra"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena dalam pidato resmi kenegaraan, Presiden menggunakan bahasa Indonesia. Hal ini sesuai dengan kedudukan bahasa Indonesia sebagai bahasa negara.",
      B: "Salah, karena bahasa daerah adalah bahasa yang dipakai di daerah tertentu, bukan bahasa resmi yang dipakai dalam pidato kenegaraan; dalam pidato resmi kenegaraan Presiden memakai bahasa Indonesia sebagai bahasa negara.",
      C: "Salah, karena bahasa pergaulan dipakai dalam percakapan sehari-hari, bukan bahasa resmi kenegaraan; dalam pidato resmi kenegaraan Presiden memakai bahasa Indonesia sebagai bahasa negara.",
      D: "Salah, karena bahasa asing adalah bahasa dari negara lain, bukan bahasa resmi negara Indonesia; dalam pidato resmi kenegaraan Presiden memakai bahasa Indonesia sebagai bahasa negara.",
      E: "Salah, karena bahasa sastra adalah ragam bahasa dalam karya sastra, bukan kedudukan bahasa resmi negara; dalam pidato resmi kenegaraan Presiden memakai bahasa Indonesia sebagai bahasa negara."
    },
    image: null,
    boss: null
  },
  {
    id: 150,
    code: "BIN-30",
    cat: "Bahasa Indonesia",
    type: "Kedudukan bahasa negara",
    q: "Bahasa Indonesia sebagai bahasa persatuan berarti bahasa Indonesia digunakan sebagai…",
    options: [
      "Bahasa sehari-hari di setiap daerah",
      "Pengganti seluruh bahasa daerah",
      "Bahasa yang hanya digunakan di ibu kota",
      "Alat pemersatu seluruh suku bangsa di Indonesia",
      "Bahasa yang wajib menggantikan bahasa ibu"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Alat pemersatu seluruh suku bangsa di Indonesia\"; opsi ini menyatakan \"Bahasa sehari-hari di setiap daerah\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Alat pemersatu seluruh suku bangsa di Indonesia\"; opsi ini menyatakan \"Pengganti seluruh bahasa daerah\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Alat pemersatu seluruh suku bangsa di Indonesia\"; opsi ini menyatakan \"Bahasa yang hanya digunakan di ibu kota\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena bahasa Indonesia sebagai bahasa persatuan berarti bahasa Indonesia digunakan sebagai alat pemersatu seluruh suku bangsa di Indonesia.",
      E: "Salah, karena jawaban yang benar adalah \"Alat pemersatu seluruh suku bangsa di Indonesia\"; opsi ini menyatakan \"Bahasa yang wajib menggantikan bahasa ibu\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: null
  },
  {
    id: 151,
    code: "WB1-01",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Pada 1928 para pemuda dari berbagai organisasi berikrar satu tanah air, satu bangsa, dan satu bahasa persatuan. Ikrar tersebut kemudian dikenal sebagai Sumpah Pemuda. Jika dibandingkan dengan berdirinya Budi Utomo pada 1908, makna terpenting Sumpah Pemuda bagi perjalanan bangsa adalah…",
    options: [
      "Menegaskan persatuan seluruh pemuda Indonesia melampaui batas kedaerahan",
      "Mendirikan organisasi pemuda pertama di Indonesia",
      "Menetapkan bahasa Belanda sebagai bahasa pengantar",
      "Membubarkan seluruh organisasi kedaerahan",
      "Memproklamasikan kemerdekaan Indonesia"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      B: "Salah, karena jawaban yang benar adalah \"Menegaskan persatuan seluruh pemuda Indonesia melampaui batas kedaerahan\"; opsi ini menyatakan \"Mendirikan organisasi pemuda pertama di Indonesia\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Menegaskan persatuan seluruh pemuda Indonesia melampaui batas kedaerahan\"; opsi ini menyatakan \"Menetapkan bahasa Belanda sebagai bahasa pengantar\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menegaskan persatuan seluruh pemuda Indonesia melampaui batas kedaerahan\"; opsi ini menyatakan \"Membubarkan seluruh organisasi kedaerahan\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Menegaskan persatuan seluruh pemuda Indonesia melampaui batas kedaerahan\"; opsi ini menyatakan \"Memproklamasikan kemerdekaan Indonesia\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 1
  },
  {
    id: 152,
    code: "WB1-02",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Proklamasi Kemerdekaan 17 Agustus 1945 dibacakan Soekarno didampingi Hatta di Jalan Pegangsaan Timur Nomor 56. Seorang siswa bertanya mengapa proklamasi tidak dibacakan di Lapangan Ikada seperti rencana semula. Penjelasan yang paling tepat adalah…",
    options: [
      "Karena Lapangan Ikada belum selesai dibangun pada saat itu",
      "Karena Lapangan Ikada dijaga ketat tentara Jepang sehingga lokasi dipindah demi keamanan",
      "Karena rumah Soekarno lebih dekat dengan stasiun kereta",
      "Karena PPKI memutuskan proklamasi dibacakan di rumah pribadi",
      "Karena Lapangan Ikada hanya boleh dipakai untuk upacara militer"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Karena Lapangan Ikada dijaga ketat tentara Jepang sehingga lokasi dipindah demi keamanan\"; opsi ini menyatakan \"Karena Lapangan Ikada belum selesai dibangun pada saat itu\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — karena Lapangan Ikada dijaga ketat tentara Jepang sehingga lokasi dipindah demi keamanan — merupakan wujud nasionalisme yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Karena Lapangan Ikada dijaga ketat tentara Jepang sehingga lokasi dipindah demi keamanan\"; opsi ini menyatakan \"Karena rumah Soekarno lebih dekat dengan stasiun kereta\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Karena Lapangan Ikada dijaga ketat tentara Jepang sehingga lokasi dipindah demi keamanan\"; opsi ini menyatakan \"Karena PPKI memutuskan proklamasi dibacakan di rumah pribadi\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Karena Lapangan Ikada dijaga ketat tentara Jepang sehingga lokasi dipindah demi keamanan\"; opsi ini menyatakan \"Karena Lapangan Ikada hanya boleh dipakai untuk upacara militer\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 1
  },
  {
    id: 153,
    code: "WB1-03",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang warga negara selalu membeli produk buatan dalam negeri ketika ada pilihan yang kualitasnya sebanding dengan produk impor, meski harganya sedikit lebih mahal. Seorang temannya berkata sikap itu pemborosan. Penilaian yang tepat adalah…",
    options: [
      "Pemborosan karena produk lokal lebih mahal",
      "Ketidakmampuan membedakan kualitas produk",
      "Cinta tanah air dan dukungan pada perekonomian bangsa, meski harganya sedikit lebih mahal",
      "Sikap yang merugikan perdagangan internasional",
      "Keinginan mengikuti tren belanja lokal"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Cinta tanah air dan dukungan pada perekonomian bangsa, meski harganya sedikit lebih mahal\"; opsi ini menyatakan \"Pemborosan karena produk lokal lebih mahal\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Cinta tanah air dan dukungan pada perekonomian bangsa, meski harganya sedikit lebih mahal\"; opsi ini menyatakan \"Ketidakmampuan membedakan kualitas produk\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — cinta tanah air dan dukungan pada perekonomian bangsa, meski harganya sedikit lebih mahal — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      D: "Salah, karena jawaban yang benar adalah \"Cinta tanah air dan dukungan pada perekonomian bangsa, meski harganya sedikit lebih mahal\"; opsi ini menyatakan \"Sikap yang merugikan perdagangan internasional\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena sekadar mengikuti tren, bukan pengabdian yang sadar demi bangsa."
    },
    image: null,
    boss: 1
  },
  {
    id: 154,
    code: "WB1-04",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Dalam sidang BPUPKI, tiga tokoh mengemukakan rumusan dasar negara: Mohammad Yamin, Soepomo, dan Soekarno. Rumusan yang akhirnya menjadi dasar penyusunan Pancasila dan disampaikan pada 1 Juni 1945 adalah rumusan dari…",
    options: [
      "Mohammad Yamin",
      "Soepomo",
      "Radjiman Wedyodiningrat",
      "Soekarno",
      "Mohammad Hatta"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Soekarno\"; opsi ini menyatakan \"Mohammad Yamin\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena Soepomo adalah ketua Panitia Kecil perumus UUD 1945 dan penggagas konsep negara integralistik, bukan tokoh yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Soekarno\"; opsi ini menyatakan \"Radjiman Wedyodiningrat\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena Soekarno adalah proklamator dan Presiden pertama RI serta penggagas Pancasila pada 1 Juni 1945.",
      E: "Salah, karena Hatta adalah proklamator dan Wakil Presiden pertama RI, bukan tokoh yang ditanyakan soal."
    },
    image: null,
    boss: 1
  },
  {
    id: 155,
    code: "WB1-05",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang warga negara membayar pajak tepat waktu dan tidak berusaha menghindar dari kewajiban perpajakannya, meski ia tahu sebagian tetangganya tidak membayar pajak dan tidak pernah ditegur. Sikap warga tersebut merupakan wujud…",
    options: [
      "Kepatuhan pada aturan demi menghindari sanksi",
      "Keinginan memperoleh pengembalian pajak",
      "Ketidakmampuan mengelola keuangan pribadi",
      "Sikap yang merugikan dirinya sendiri",
      "Nasionalisme, yaitu berkontribusi pada pembangunan bangsa meski tetangganya tidak membayar pajak"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh.",
      B: "Salah, karena jawaban yang benar adalah \"Nasionalisme, yaitu berkontribusi pada pembangunan bangsa meski tetangganya tidak membayar pajak\"; opsi ini menyatakan \"Keinginan memperoleh pengembalian pajak\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Nasionalisme, yaitu berkontribusi pada pembangunan bangsa meski tetangganya tidak membayar pajak\"; opsi ini menyatakan \"Ketidakmampuan mengelola keuangan pribadi\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Nasionalisme, yaitu berkontribusi pada pembangunan bangsa meski tetangganya tidak membayar pajak\"; opsi ini menyatakan \"Sikap yang merugikan dirinya sendiri\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap tersebut — nasionalisme, yaitu berkontribusi pada pembangunan bangsa meski tetangganya tidak membayar pajak — merupakan wujud nasionalisme yang ditanyakan soal."
    },
    image: null,
    boss: 1
  },
  {
    id: 156,
    code: "WB1-06",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Sikap yang mencerminkan cinta tanah air di lingkungan sekolah adalah…",
    options: [
      "Membolos saat upacara bendera berlangsung",
      "Mengotori dinding sekolah dengan coretan",
      "Mengikuti upacara bendera dengan khidmat dan menghormati simbol negara",
      "Menolak menyanyikan lagu kebangsaan",
      "Mengabaikan peringatan hari besar nasional"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Mengikuti upacara bendera dengan khidmat dan menghormati simbol negara\"; opsi ini menyatakan \"Membolos saat upacara bendera berlangsung\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Mengikuti upacara bendera dengan khidmat dan menghormati simbol negara\"; opsi ini menyatakan \"Mengotori dinding sekolah dengan coretan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — mengikuti upacara bendera dengan khidmat dan menghormati simbol negara — merupakan wujud nasionalisme yang ditanyakan soal.",
      D: "Salah, karena jawaban yang benar adalah \"Mengikuti upacara bendera dengan khidmat dan menghormati simbol negara\"; opsi ini menyatakan \"Menolak menyanyikan lagu kebangsaan\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena mengabaikan masalah tanpa peduli dampaknya bukan sikap bela negara; berita harus diperiksa kebenarannya dan tidak disebarkan bila belum terverifikasi."
    },
    image: null,
    boss: 1
  },
  {
    id: 157,
    code: "WB1-07",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang ASN di bagian perizinan ditawari bingkisan oleh pemohon yang izinnya sedang diproses. Sikap ASN yang paling berintegritas adalah…",
    options: [
      "Menerima bingkisan itu karena nilainya kecil",
      "Menerima bingkisan itu lalu membagikannya",
      "Menerima bingkisan itu setelah izin diterbitkan",
      "Menerima bingkisan itu asalkan tidak diketahui orang lain",
      "Menolak bingkisan itu karena berkaitan dengan jabatannya"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Menerima bingkisan itu karena nilainya kecil\" berarti menerima imbalan yang berkaitan dengan jabatan; besar-kecilnya nilai tidak mengubah sifat gratifikasi, dan sikap yang benar adalah \"Menolak bingkisan itu karena berkaitan dengan jabatannya\".",
      B: "Salah, karena \"Menerima bingkisan itu lalu membagikannya\" berarti menerima imbalan yang berkaitan dengan jabatan; membagikannya kepada orang lain tidak menghapus sifat gratifikasi, dan sikap yang benar adalah \"Menolak bingkisan itu karena berkaitan dengan jabatannya\".",
      C: "Salah, karena \"Menerima bingkisan itu setelah izin diterbitkan\" berarti menerima imbalan yang berkaitan dengan jabatan; pemberian tetap berkaitan dengan jabatan meski diterima setelah urusannya selesai, dan sikap yang benar adalah \"Menolak bingkisan itu karena berkaitan dengan jabatannya\".",
      D: "Salah, karena \"Menerima bingkisan itu asalkan tidak diketahui orang lain\" berarti menerima imbalan yang berkaitan dengan jabatan; gratifikasi tetap dilarang meski tidak ada yang mengetahui, dan sikap yang benar adalah \"Menolak bingkisan itu karena berkaitan dengan jabatannya\".",
      E: "Benar, karena seorang ASN di bagian perizinan ditawari bingkisan oleh pemohon yang izinnya sedang diproses. Sikap ASN yang paling berintegritas adalah menolak bingkisan itu karena berkaitan dengan jabatannya."
    },
    image: null,
    boss: 1
  },
  {
    id: 158,
    code: "WB1-08",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang ASN menerima parsel dari rekanan pada hari raya. Ia ragu apakah parsel itu gratifikasi. Menurut ketentuan, parsel tersebut tergolong gratifikasi yang wajib dilaporkan apabila…",
    options: [
      "Parsel itu berkaitan dengan jabatannya dan dapat memengaruhi objektivitasnya",
      "Parsel itu diberikan pada hari raya keagamaan",
      "Parsel itu berisi makanan dan bukan uang tunai",
      "Parsel itu diberikan secara terbuka di depan rekan kerja",
      "Parsel itu nilainya di bawah satu juta rupiah"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — parsel itu berkaitan dengan jabatannya dan dapat memengaruhi objektivitasnya — merupakan wujud integritas yang ditanyakan soal.",
      B: "Salah, karena jawaban yang benar adalah \"Parsel itu berkaitan dengan jabatannya dan dapat memengaruhi objektivitasnya\"; opsi ini menyatakan \"Parsel itu diberikan pada hari raya keagamaan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Parsel itu berkaitan dengan jabatannya dan dapat memengaruhi objektivitasnya\"; opsi ini menyatakan \"Parsel itu berisi makanan dan bukan uang tunai\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Parsel itu berkaitan dengan jabatannya dan dapat memengaruhi objektivitasnya\"; opsi ini menyatakan \"Parsel itu diberikan secara terbuka di depan rekan kerja\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Parsel itu berkaitan dengan jabatannya dan dapat memengaruhi objektivitasnya\"; opsi ini menyatakan \"Parsel itu nilainya di bawah satu juta rupiah\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 1
  },
  {
    id: 159,
    code: "WB1-09",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN selalu menolak pungutan liar saat atasannya ada di kantor. Suatu hari atasannya sedang dinas ke luar kota dan seorang warga menawarkan uang agar berkasnya didahulukan. ASN itu menolak dan mencatat tawaran itu dalam laporan harian. Dua minggu kemudian warga yang sama menawarkan lagi dengan jumlah lebih besar dan ASN itu tetap menolak. Penilaian yang paling tepat terhadap ASN tersebut adalah…",
    options: [
      "ASN itu disiplin karena takut atasannya mengetahui tawaran itu",
      "ASN itu profesional karena menolak tawaran yang merugikan warga",
      "ASN itu tidak konsisten karena baru mencatat tawaran kedua dalam laporannya",
      "ASN itu berintegritas karena keselarasan sikap dan tindakannya terjaga, baik saat diawasi maupun tidak, dan penolakannya berulang pada tawaran yang lebih besar",
      "ASN itu tidak dapat dinilai karena tawaran kedua tidak dilaporkan ke KPK"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena sikap yang didasari rasa takut ketahuan bukanlah integritas; integritas adalah konsistensi sikap dan tindakan baik diawasi maupun tidak.",
      B: "Salah, karena \"ASN itu profesional karena menolak tawaran yang merugikan warga\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena \"ASN itu tidak konsisten karena baru mencatat tawaran kedua dalam laporannya\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal.",
      D: "Benar, karena sikap tersebut — ASN itu berintegritas karena keselarasan sikap dan tindakannya terjaga, baik saat diawasi maupun tidak, dan penolakannya berulang pada tawaran yang lebih besar — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena \"ASN itu tidak dapat dinilai karena tawaran kedua tidak dilaporkan ke KPK\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal."
    },
    image: null,
    boss: 1
  },
  {
    id: 160,
    code: "WB1-10",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang pegawai menemukan kesalahan pengetikan pada jumlah anggaran dalam laporan yang sudah ditandatangani atasannya dan diserahkan ke bagian keuangan. Ia khawatir bila melapor, atasannya akan ditegur. Tindakan yang paling mencerminkan kejujuran dalam jabatan adalah…",
    options: [
      "Membiarkan kesalahan itu karena laporan sudah ditandatangani",
      "Melaporkan kesalahan itu dan memperbaikinya sesuai prosedur, meski laporan sudah ditandatangani dan berisiko membuat atasannya ditegur",
      "Memperbaiki angka itu diam-diam tanpa memberi tahu siapa pun",
      "Menyalahkan bagian keuangan yang menerima laporan itu",
      "Menunggu sampai ada pemeriksaan berkala yang menemukan kesalahan itu"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur.",
      B: "Benar, karena sikap tersebut — melaporkan kesalahan itu dan memperbaikinya sesuai prosedur, meski laporan sudah ditandatangani dan berisiko membuat atasannya ditegur — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena \"Memperbaiki angka itu diam-diam tanpa memberi tahu siapa pun\" berarti memperbaiki tanpa melapor, bukan kejujuran yang dituntut prosedur; sikap yang benar adalah \"Melaporkan kesalahan itu dan memperbaikinya sesuai prosedur, meski laporan sudah ditandatangani dan berisiko membuat atasannya…\".",
      D: "Salah, karena \"Menyalahkan bagian keuangan yang menerima laporan itu\" berarti melempar tanggung jawab kepada orang lain, bukan mengakui kesalahan sendiri; sikap yang benar adalah \"Melaporkan kesalahan itu dan memperbaikinya sesuai prosedur, meski laporan sudah ditandatangani dan berisiko membuat atasannya…\".",
      E: "Salah, karena \"Menunggu sampai ada pemeriksaan berkala yang menemukan kesalahan itu\" berarti menunggu orang lain menemukan kesalahan, bukan mengakui dan memperbaikinya; sikap yang benar adalah \"Melaporkan kesalahan itu dan memperbaikinya sesuai prosedur, meski laporan sudah ditandatangani dan berisiko membuat atasannya…\"."
    },
    image: null,
    boss: 1
  },
  {
    id: 161,
    code: "WB1-11",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang ASN menerima bingkisan dari pihak yang dilayaninya melalui adiknya, karena pemberi bersikeras dan ASN tidak mungkin menolak saat itu. Menurut ketentuan, langkah yang harus dilakukan ASN setelah menerima bingkisan itu adalah…",
    options: [
      "Mengembalikan bingkisan itu melalui adiknya keesokan harinya",
      "Melaporkan penerimaan itu kepada KPK paling lambat 30 hari kerja sejak diterima, karena perantara keluarga tidak mengubah hakikat gratifikasi",
      "Menyimpan bingkisan itu dan melaporkannya dalam laporan tahunan",
      "Membagikan bingkisan itu kepada rekan kerja agar tidak dinikmati sendiri",
      "Meminta atasan memutuskan apakah bingkisan itu boleh disimpan"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Mengembalikan bingkisan itu melalui adiknya keesokan harinya\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal.",
      B: "Benar, karena sikap tersebut — melaporkan penerimaan itu kepada KPK paling lambat 30 hari kerja sejak diterima, karena perantara keluarga tidak mengubah hakikat gratifikasi — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena \"Menyimpan bingkisan itu dan melaporkannya dalam laporan tahunan\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal.",
      D: "Salah, karena \"Membagikan bingkisan itu kepada rekan kerja agar tidak dinikmati sendiri\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena \"Meminta atasan memutuskan apakah bingkisan itu boleh disimpan\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal."
    },
    image: null,
    boss: 1
  },
  {
    id: 162,
    code: "WB1-12",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Integritas adalah kemampuan memahami dan menerapkan nilai-nilai yang tercermin dalam…",
    options: [
      "Kepatuhan pada perintah atasan semata",
      "Kemampuan bekerja cepat dan efisien",
      "Pengetahuan tentang aturan kepegawaian",
      "Keselarasan antara pikiran, perkataan, sikap, dan tindakan",
      "Kedisiplinan dalam mengikuti jam kerja"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Keselarasan antara pikiran, perkataan, sikap, dan tindakan\"; opsi ini menyatakan \"Kepatuhan pada perintah atasan semata\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Keselarasan antara pikiran, perkataan, sikap, dan tindakan\"; opsi ini menyatakan \"Kemampuan bekerja cepat dan efisien\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Keselarasan antara pikiran, perkataan, sikap, dan tindakan\"; opsi ini menyatakan \"Pengetahuan tentang aturan kepegawaian\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena integritas adalah kemampuan memahami dan menerapkan nilai-nilai yang tercermin dalam keselarasan antara pikiran, perkataan, sikap, dan tindakan.",
      E: "Salah, karena jawaban yang benar adalah \"Keselarasan antara pikiran, perkataan, sikap, dan tindakan\"; opsi ini menyatakan \"Kedisiplinan dalam mengikuti jam kerja\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 1
  },
  {
    id: 163,
    code: "WB1-13",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Dalam sebuah kerja bakti, seorang warga menolak ikut serta dengan alasan menjaga lingkungan bukan tugasnya. Warga lain mengingatkannya bahwa menjaga lingkungan adalah bagian dari bela negara. Nilai dasar bela negara yang paling tepat untuk menjelaskan hal itu adalah…",
    options: [
      "Kemampuan awal bela negara",
      "Rela berkorban untuk bangsa dan negara",
      "Setia pada Pancasila sebagai ideologi negara",
      "Sadar berbangsa dan bernegara",
      "Cinta tanah air"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\".",
      B: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\".",
      C: "Salah, karena \"Setia pada Pancasila sebagai ideologi negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\".",
      D: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\".",
      E: "Benar, karena sikap tersebut — cinta tanah air — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia)."
    },
    image: null,
    boss: 1
  },
  {
    id: 164,
    code: "WB1-14",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Dalam sebuah diskusi, seorang warga negara mengatakan bahwa bela negara hanya kewajiban tentara dan polisi. Seorang ASN menjelaskan bahwa UUD 1945 mengatur hak dan kewajiban bela negara bagi setiap warga negara dalam pasal…",
    options: [
      "Pasal 27 ayat (3)",
      "Pasal 29",
      "Pasal 31",
      "Pasal 35",
      "Pasal 36"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena Pasal 27 ayat (3) UUD 1945 mengatur bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.",
      B: "Salah, karena Pasal 29 UUD 1945 mengatur hal lain, bukan ketentuan yang ditanyakan soal.",
      C: "Salah, karena Pasal 31 UUD 1945 mengatur hak warga negara atas pendidikan dan kewajiban pemerintah membiayai pendidikan dasar, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 27 ayat (3).",
      D: "Salah, karena Pasal 35 UUD 1945 mengatur bendera negara Indonesia ialah Sang Merah Putih, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 27 ayat (3).",
      E: "Salah, karena Pasal 36 UUD 1945 mengatur bahasa negara ialah Bahasa Indonesia, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 27 ayat (3)."
    },
    image: null,
    boss: 1
  },
  {
    id: 165,
    code: "WB1-15",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang bidan memilih bertugas di desa terpencil yang tidak memiliki tenaga kesehatan, meskipun gajinya lebih kecil daripada di kota. Tindakan bidan tersebut termasuk bela negara karena…",
    options: [
      "Bidan itu tidak memiliki pilihan tempat bertugas lain",
      "Bidan itu ingin memperoleh tunjangan daerah terpencil",
      "Mengabdikan profesinya untuk kesehatan bangsa hingga ke pelosok negeri",
      "Bidan itu ingin terkenal sebagai bidan teladan",
      "Bidan itu menghindari persaingan kerja di kota"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena menafsirkan pengabdian sebagai keterpaksaan, padahal sikap itu dipilih secara sadar demi bangsa.",
      B: "Salah, karena jawaban yang benar adalah \"Mengabdikan profesinya untuk kesehatan bangsa hingga ke pelosok negeri\"; opsi ini menyatakan \"Bidan itu ingin memperoleh tunjangan daerah terpencil\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — mengabdikan profesinya untuk kesehatan bangsa hingga ke pelosok negeri — merupakan wujud bela negara yang ditanyakan soal.",
      D: "Salah, karena motif popularitas, padahal pengabdian yang ditanyakan soal dilakukan demi bangsa, bukan demi sorotan.",
      E: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh."
    },
    image: null,
    boss: 1
  },
  {
    id: 166,
    code: "WB1-16",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang warga negara menjaga kebersihan lingkungan, tidak membuang sampah sembarangan, dan merawat fasilitas umum di lingkungannya. Sikap warga tersebut merupakan wujud nilai dasar bela negara, yaitu…",
    options: [
      "Kemampuan awal bela negara",
      "Sadar berbangsa dan bernegara",
      "Setia pada Pancasila sebagai ideologi negara",
      "Rela berkorban untuk bangsa dan negara",
      "Cinta tanah air"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\".",
      B: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\".",
      C: "Salah, karena \"Setia pada Pancasila sebagai ideologi negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\".",
      D: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"cinta tanah air\".",
      E: "Benar, karena sikap tersebut — cinta tanah air — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia)."
    },
    image: null,
    boss: 1
  },
  {
    id: 167,
    code: "WB1-17",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang pemuda merelakan tabungannya untuk membangun perpustakaan kecil di desanya agar anak-anak dapat membaca buku. Sikap pemuda tersebut mencerminkan nilai dasar bela negara, yaitu…",
    options: [
      "Rela berkorban untuk bangsa dan negara",
      "Kemampuan awal bela negara",
      "Sadar berbangsa dan bernegara",
      "Setia pada Pancasila sebagai ideologi negara",
      "Cinta tanah air"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — rela berkorban untuk bangsa dan negara — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      B: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\".",
      C: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\".",
      D: "Salah, karena \"Setia pada Pancasila sebagai ideologi negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\".",
      E: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"rela berkorban untuk bangsa dan negara\"."
    },
    image: null,
    boss: 1
  },
  {
    id: 168,
    code: "WB1-18",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang pelajar diajak temannya bergabung dalam kelompok belajar yang ternyata menyebarkan ajakan mengganti Pancasila. Pelajar itu menolak, lalu mengajak teman-temannya mempelajari Pancasila bersama dan melaporkan kelompok itu kepada guru. Sikap pelajar tersebut mencerminkan nilai dasar bela negara, yaitu…",
    options: [
      "Kemampuan awal bela negara",
      "Cinta tanah air",
      "Sadar berbangsa dan bernegara",
      "Setia pada Pancasila sebagai ideologi negara",
      "Rela berkorban untuk bangsa dan negara"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      B: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      C: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      D: "Benar, karena seorang pelajar diajak temannya bergabung dalam kelompok belajar yang ternyata menyebarkan ajakan mengganti Pancasila. Pelajar itu menolak, lalu mengajak teman-temannya mempelajari Pancasila bersama dan melaporkan kelompok itu kepada guru. Sikap pelajar tersebut mencerminkan nilai dasar bela negara, yaitu setia pada Pancasila sebagai ideologi negara.",
      E: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\"."
    },
    image: null,
    boss: 1
  },
  {
    id: 169,
    code: "WB1-19",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Di sebuah desa, sebagian warga keberatan tetangga baru yang berbeda agama memakai balai desa untuk beribadah. Seorang warga membela hak tetangga itu dengan menjelaskan bahwa kebebasan beragama dijamin, lalu mengusulkan jadwal pemakaian balai yang adil bagi semua kelompok. Sikap warga itu merupakan pengamalan Pancasila sila…",
    options: [
      "Kedua",
      "Keempat",
      "Pertama",
      "Kelima",
      "Ketiga"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena ini sila ke-2 (Kemanusiaan yang Adil dan Beradab), bukan sila ke-1 (Ketuhanan Yang Maha Esa) yang ditanyakan soal.",
      B: "Salah, karena ini sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan), bukan sila ke-1 (Ketuhanan Yang Maha Esa) yang ditanyakan soal.",
      C: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-1 (Ketuhanan Yang Maha Esa).",
      D: "Salah, karena ini sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia), bukan sila ke-1 (Ketuhanan Yang Maha Esa) yang ditanyakan soal.",
      E: "Salah, karena ini sila ke-3 (Persatuan Indonesia), bukan sila ke-1 (Ketuhanan Yang Maha Esa) yang ditanyakan soal."
    },
    image: null,
    boss: 1
  },
  {
    id: 170,
    code: "WB1-20",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Pemerintah daerah menyusun program bantuan bagi warga miskin dengan dua prinsip: bantuan diberikan berdasarkan kebutuhan, bukan kedekatan dengan pejabat, dan besarnya bantuan disesuaikan dengan tingkat kesulitan ekonomi tiap keluarga. Program itu paling mencerminkan pengamalan Pancasila sila…",
    options: [
      "Pertama",
      "Kelima",
      "Ketiga",
      "Keempat",
      "Kedua"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena ini sila ke-1 (Ketuhanan Yang Maha Esa), bukan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang ditanyakan soal.",
      B: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia).",
      C: "Salah, karena ini sila ke-3 (Persatuan Indonesia), bukan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang ditanyakan soal.",
      D: "Salah, karena ini sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan), bukan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang ditanyakan soal.",
      E: "Salah, karena ini sila ke-2 (Kemanusiaan yang Adil dan Beradab), bukan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang ditanyakan soal."
    },
    image: null,
    boss: 1
  },
  {
    id: 171,
    code: "WB1-21",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "UUD 1945 mengatur identitas negara dalam Pasal 35 (bendera), Pasal 36 (bahasa), Pasal 36A (lambang negara), dan Pasal 36B (lagu kebangsaan). Seorang siswa hafal urutan itu, tetapi tertukar antara lambang negara dan lagu kebangsaan. Cara yang tepat untuk membedakan keduanya adalah…",
    options: [
      "Lambang negara diatur sebelum bahasa negara",
      "Lagu kebangsaan diatur dalam Pasal 35",
      "Bendera dan lagu kebangsaan diatur dalam pasal yang sama",
      "Lambang negara diatur Pasal 36A, sedangkan lagu kebangsaan diatur Pasal 36B",
      "Bahasa negara diatur Pasal 36B"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena urutan dalam UUD 1945 adalah bendera (Pasal 35), bahasa (Pasal 36), lambang (Pasal 36A), lalu lagu (Pasal 36B); lambang diatur setelah bahasa, bukan sebelumnya.",
      B: "Salah, karena lagu diatur dalam Pasal 36B UUD 1945, bukan Pasal 35.",
      C: "Salah, karena bendera diatur Pasal 35 sedangkan lagu diatur Pasal 36B — pasal yang berbeda.",
      D: "Benar, karena lambang negara diatur Pasal 36A, sedangkan lagu kebangsaan diatur Pasal 36B.",
      E: "Salah, karena Pasal 36B UUD 1945 mengatur lagu kebangsaan ialah Indonesia Raya, bukan ketentuan yang ditanyakan soal."
    },
    image: null,
    boss: 1
  },
  {
    id: 172,
    code: "WB1-22",
    cat: "Empat Konsensus Kebangsaan",
    type: "NKRI",
    q: "Sebuah daerah mengusulkan menjadi negara bagian dengan undang-undang dasar sendiri, tetapi tetap berada dalam wilayah Indonesia. Usulan tersebut bertentangan dengan NKRI karena…",
    options: [
      "Daerah tidak boleh memiliki peraturan daerah",
      "Setiap daerah harus memakai bahasa daerahnya sendiri",
      "Pemerintah pusat tidak boleh campur tangan di daerah",
      "Otonomi daerah berarti daerah boleh memisahkan diri",
      "NKRI tidak mengenal negara bagian; daerah hanya memiliki otonomi dalam satu kesatuan wilayah"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"NKRI tidak mengenal negara bagian; daerah hanya memiliki otonomi dalam satu kesatuan wilayah\"; opsi ini menyatakan \"Daerah tidak boleh memiliki peraturan daerah\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"NKRI tidak mengenal negara bagian; daerah hanya memiliki otonomi dalam satu kesatuan wilayah\"; opsi ini menyatakan \"Setiap daerah harus memakai bahasa daerahnya sendiri\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"NKRI tidak mengenal negara bagian; daerah hanya memiliki otonomi dalam satu kesatuan wilayah\"; opsi ini menyatakan \"Pemerintah pusat tidak boleh campur tangan di daerah\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"NKRI tidak mengenal negara bagian; daerah hanya memiliki otonomi dalam satu kesatuan wilayah\"; opsi ini menyatakan \"Otonomi daerah berarti daerah boleh memisahkan diri\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap tersebut — NKRI tidak mengenal negara bagian; daerah hanya memiliki otonomi dalam satu kesatuan wilayah — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal."
    },
    image: null,
    boss: 1
  },
  {
    id: 173,
    code: "WB1-23",
    cat: "Empat Konsensus Kebangsaan",
    type: "Bhinneka Tunggal Ika",
    q: "Negarakertagama adalah karya Mpu Prapanca, sedangkan kitab Sutasoma yang menjadi sumber semboyan Bhinneka Tunggal Ika adalah karya…",
    options: [
      "Mpu Prapanca",
      "Mpu Tantular",
      "Empu Kanwa",
      "Mpu Sedah",
      "Mpu Panuluh"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena Mpu Prapanca adalah pengarang Kitab Negarakertagama, bukan Kitab Sutasoma; semboyan Bhinneka Tunggal Ika berasal dari Kitab Sutasoma karya Mpu Tantular.",
      B: "Benar, karena negarakertagama adalah karya Mpu Prapanca, sedangkan kitab Sutasoma yang menjadi sumber semboyan Bhinneka Tunggal Ika adalah karya mpu Tantular.",
      C: "Salah, karena jawaban yang benar adalah \"Mpu Tantular\"; opsi ini menyatakan \"Empu Kanwa\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Mpu Tantular\"; opsi ini menyatakan \"Mpu Sedah\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Mpu Tantular\"; opsi ini menyatakan \"Mpu Panuluh\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 1
  },
  {
    id: 174,
    code: "WB1-24",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Menjaga persatuan dan kesatuan bangsa serta tidak menyebarkan berita bohong yang dapat memecah belah merupakan pengamalan Pancasila sila…",
    options: [
      "Pertama",
      "Kedua",
      "Keempat",
      "Kelima",
      "Ketiga"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena ini sila ke-1 (Ketuhanan Yang Maha Esa), bukan sila ke-3 (Persatuan Indonesia) yang ditanyakan soal.",
      B: "Salah, karena ini sila ke-2 (Kemanusiaan yang Adil dan Beradab), bukan sila ke-3 (Persatuan Indonesia) yang ditanyakan soal.",
      C: "Salah, karena ini sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan), bukan sila ke-3 (Persatuan Indonesia) yang ditanyakan soal.",
      D: "Salah, karena ini sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia), bukan sila ke-3 (Persatuan Indonesia) yang ditanyakan soal.",
      E: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia)."
    },
    image: null,
    boss: 1
  },
  {
    id: 175,
    code: "WB1-25",
    cat: "Bahasa Indonesia",
    type: "Kata baku",
    q: "Perhatikan kalimat: 'Kegiatan ini membutuhkan kerjasama yang baik antar semua fihak yang terlibat.' Kata yang penulisannya belum baku dalam kalimat tersebut adalah…",
    options: [
      "kerjasama dan fihak, seharusnya 'kerja sama' dan 'pihak'",
      "membutuhkan, seharusnya 'memerlukan'",
      "kegiatan, seharusnya 'aktivitas'",
      "antar, seharusnya 'antara'",
      "terlibat, seharusnya 'dilibatkan'"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena perhatikan kalimat: 'Kegiatan ini membutuhkan kerjasama yang baik antar semua fihak yang terlibat.' Kata yang penulisannya belum baku dalam kalimat tersebut adalah kerjasama dan fihak, seharusnya 'kerja sama' dan 'pihak'.",
      B: "Salah, karena jawaban yang benar adalah \"kerjasama dan fihak, seharusnya 'kerja sama' dan 'pihak'\"; opsi ini menyatakan \"membutuhkan, seharusnya 'memerlukan'\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"kerjasama dan fihak, seharusnya 'kerja sama' dan 'pihak'\"; opsi ini menyatakan \"kegiatan, seharusnya 'aktivitas'\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"kerjasama dan fihak, seharusnya 'kerja sama' dan 'pihak'\"; opsi ini menyatakan \"antar, seharusnya 'antara'\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"kerjasama dan fihak, seharusnya 'kerja sama' dan 'pihak'\"; opsi ini menyatakan \"terlibat, seharusnya 'dilibatkan'\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 1
  },
  {
    id: 176,
    code: "WB1-26",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Perhatikan kalimat: 'Anak-anak bermain dihalaman sekolah sambil menunggu jemputan.' Kesalahan ejaan pada kalimat tersebut terletak pada…",
    options: [
      "Penulisan 'Anak-anak' seharusnya 'Anak anak'",
      "Penulisan 'dihalaman' seharusnya 'di halaman'",
      "Penulisan 'bermain' seharusnya 'ber-main'",
      "Penulisan 'sambil' seharusnya 'sambil,' dengan koma",
      "Penulisan 'jemputan' seharusnya 'penjemputan'"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Penulisan 'dihalaman' seharusnya 'di halaman'\"; opsi ini menyatakan \"Penulisan 'Anak-anak' seharusnya 'Anak anak'\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena perhatikan kalimat: 'Anak-anak bermain dihalaman sekolah sambil menunggu jemputan.' Kesalahan ejaan pada kalimat tersebut terletak pada penulisan 'dihalaman' seharusnya 'di halaman'.",
      C: "Salah, karena jawaban yang benar adalah \"Penulisan 'dihalaman' seharusnya 'di halaman'\"; opsi ini menyatakan \"Penulisan 'bermain' seharusnya 'ber-main'\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Penulisan 'dihalaman' seharusnya 'di halaman'\"; opsi ini menyatakan \"Penulisan 'sambil' seharusnya 'sambil,' dengan koma\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Penulisan 'dihalaman' seharusnya 'di halaman'\"; opsi ini menyatakan \"Penulisan 'jemputan' seharusnya 'penjemputan'\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 1
  },
  {
    id: 177,
    code: "WB1-27",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Penulisan nama hari yang benar adalah…",
    options: [
      "hari senin",
      "Hari Senin",
      "hari Senin",
      "Hari senin",
      "HARI SENIN"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"hari senin\" menulis \"senin\" dengan huruf kecil; nama hari harus ditulis dengan huruf kapital: \"hari Senin\".",
      B: "Salah, karena kata \"hari\" bukan nama diri sehingga ditulis dengan huruf kecil; yang ditulis kapital hanya nama harinya, seperti pada \"hari Senin\".",
      C: "Benar, karena penulisan nama hari yang benar adalah hari Senin.",
      D: "Salah, karena \"Hari senin\" menulis \"Hari\" dengan huruf kapital dan \"senin\" dengan huruf kecil; penulisan yang benar adalah \"hari Senin\" — hanya nama harinya yang ditulis dengan huruf kapital.",
      E: "Salah, karena nama hari tidak ditulis dengan huruf kapital semua."
    },
    image: null,
    boss: 1
  },
  {
    id: 178,
    code: "WB1-28",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Di sebuah desa di lereng gunung, warga sepakat melarang penebangan pohon di hutan lindung. Mereka menggantinya dengan menanam kopi di lahan kebun dan membuat peraturan desa tentang sanksi bagi pelanggar. Dalam lima tahun, mata air desa yang sempat mengering kembali mengalir dan hasil kopi warga meningkat.' Pernyataan yang paling sesuai dengan isi bacaan adalah…",
    options: [
      "Warga desa melarang semua kegiatan pertanian di lereng gunung",
      "Hasil kopi meningkat karena warga menebang pohon hutan lindung",
      "Kesepakatan warga menjaga hutan lindung memulihkan mata air dan meningkatkan hasil kopi",
      "Peraturan desa dibuat setelah mata air desa mengering selamanya",
      "Warga desa menanam kopi di dalam kawasan hutan lindung"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Warga desa melarang semua kegiatan pertanian di lereng gunung\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kesepakatan warga menjaga hutan lindung memulihkan mata air dan meningkatkan hasil kopi\".",
      B: "Salah, karena \"Hasil kopi meningkat karena warga menebang pohon hutan lindung\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kesepakatan warga menjaga hutan lindung memulihkan mata air dan meningkatkan hasil kopi\".",
      C: "Benar, karena sikap tersebut — kesepakatan warga menjaga hutan lindung memulihkan mata air dan meningkatkan hasil kopi — merupakan wujud nilai yang ditanyakan soal.",
      D: "Salah, karena \"Peraturan desa dibuat setelah mata air desa mengering selamanya\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kesepakatan warga menjaga hutan lindung memulihkan mata air dan meningkatkan hasil kopi\".",
      E: "Salah, karena \"Warga desa menanam kopi di dalam kawasan hutan lindung\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kesepakatan warga menjaga hutan lindung memulihkan mata air dan meningkatkan hasil kopi\"."
    },
    image: null,
    boss: 1
  },
  {
    id: 179,
    code: "WB1-29",
    cat: "Bahasa Indonesia",
    type: "Kedudukan bahasa negara",
    q: "Bahasa Indonesia sebagai bahasa negara diatur dalam UUD 1945 Pasal 36, sedangkan aturan lebih lanjutnya terdapat dalam…",
    options: [
      "Undang-Undang Nomor 24 Tahun 2009",
      "Undang-Undang Nomor 20 Tahun 2003",
      "Undang-Undang Nomor 23 Tahun 2019",
      "Undang-Undang Nomor 12 Tahun 2011",
      "Undang-Undang Nomor 39 Tahun 1999"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena bahasa Indonesia sebagai bahasa negara diatur dalam UUD 1945 Pasal 36, sedangkan aturan lebih lanjutnya terdapat dalam undang-Undang Nomor 24 Tahun 2009.",
      B: "Salah, karena jawaban yang benar adalah \"Undang-Undang Nomor 24 Tahun 2009\"; opsi ini menyatakan \"Undang-Undang Nomor 20 Tahun 2003\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Undang-Undang Nomor 24 Tahun 2009\"; opsi ini menyatakan \"Undang-Undang Nomor 23 Tahun 2019\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Undang-Undang Nomor 24 Tahun 2009\"; opsi ini menyatakan \"Undang-Undang Nomor 12 Tahun 2011\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Undang-Undang Nomor 24 Tahun 2009\"; opsi ini menyatakan \"Undang-Undang Nomor 39 Tahun 1999\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 1
  },
  {
    id: 180,
    code: "WB1-30",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Perhatikan kalimat: 'Pemandangan itu sangat indah sekali.' Kalimat yang paling efektif sebagai perbaikan kalimat tersebut adalah…",
    options: [
      "Pemandangan itu sangat indah sekali.",
      "Pemandangan itu indah sangat sekali.",
      "Pemandangan itu sangat sekali indah.",
      "Pemandangan itu sangat indah.",
      "Pemandangan itu indah sekali sekali."
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Pemandangan itu sangat indah.\"; opsi ini menyatakan \"Pemandangan itu sangat indah sekali.\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Pemandangan itu sangat indah.\"; opsi ini menyatakan \"Pemandangan itu indah sangat sekali.\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Pemandangan itu sangat indah.\"; opsi ini menyatakan \"Pemandangan itu sangat sekali indah.\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena perhatikan kalimat: 'Pemandangan itu sangat indah sekali.' Kalimat yang paling efektif sebagai perbaikan kalimat tersebut adalah pemandangan itu sangat indah.",
      E: "Salah, karena jawaban yang benar adalah \"Pemandangan itu sangat indah.\"; opsi ini menyatakan \"Pemandangan itu indah sekali sekali.\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 1
  },
  {
    id: 181,
    code: "WB2-01",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang ASN ditugaskan ke daerah terpencil selama dua tahun. Ia mengajukan keberatan karena anaknya sedang menghadapi ujian akhir, tetapi bersedia ditempatkan di sana setelah ujian selesai dan meminta agar penugasannya diatur bertahap. Atasan menolak pengaturan bertahap itu karena kebutuhan layanan mendesak. Sikap yang paling mencerminkan nasionalisme bagi ASN itu adalah…",
    options: [
      "Menerima penugasan itu dan melayani di daerah terpencil, karena pengabdian kepada bangsa berarti bersedia melayani di seluruh wilayah NKRI meski ada pengorbanan pribadi",
      "Menolak penugasan itu karena keluarga lebih utama daripada tugas negara",
      "Menerima penugasan itu tetapi meminta dipindahkan setelah satu bulan",
      "Menunda penugasan itu tanpa memberi tahu atasan sampai ujian anaknya selesai",
      "Menerima penugasan itu hanya bila diberi tunjangan tambahan"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — menerima penugasan itu dan melayani di daerah terpencil, karena pengabdian kepada bangsa berarti bersedia melayani di seluruh wilayah NKRI meski ada pengorbanan pribadi — merupakan wujud nasionalisme yang ditanyakan soal.",
      B: "Salah, karena \"Menolak penugasan itu karena keluarga lebih utama daripada tugas negara\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menerima penugasan itu dan melayani di daerah terpencil, karena pengabdian kepada bangsa berarti bersedia melayani di seluruh wilayah NKRI meski ada…\".",
      C: "Salah, karena \"Menerima penugasan itu tetapi meminta dipindahkan setelah satu bulan\" berarti menerima imbalan yang berkaitan dengan jabatan; pemberian tetap berkaitan dengan jabatan meski diterima setelah urusannya selesai, dan sikap yang benar adalah \"Menerima penugasan itu dan melayani di daerah terpencil, karena pengabdian kepada bangsa berarti bersedia melayani di seluruh…\".",
      D: "Salah, karena \"Menunda penugasan itu tanpa memberi tahu atasan sampai ujian anaknya selesai\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menerima penugasan itu dan melayani di daerah terpencil, karena pengabdian kepada bangsa berarti bersedia melayani di seluruh wilayah NKRI meski ada…\".",
      E: "Salah, karena \"Menerima penugasan itu hanya bila diberi tunjangan tambahan\" berarti menerima imbalan yang berkaitan dengan jabatan; gratifikasi sekecil apa pun dilarang, dan sikap yang benar adalah \"Menerima penugasan itu dan melayani di daerah terpencil, karena pengabdian kepada bangsa berarti bersedia melayani di seluruh…\"."
    },
    image: null,
    boss: 2
  },
  {
    id: 182,
    code: "WB2-02",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Seorang siswa menulis esai: 'Bendera yang dikibarkan saat Proklamasi dijahit oleh R. A. Kartini, sedangkan naskah Proklamasi diketik oleh Sayuti Melik.' Guru membetulkan esai itu. Pernyataan guru yang benar adalah…",
    options: [
      "Bendera dijahit oleh R. A. Kartini dan naskah diketik oleh Ahmad Soebardjo",
      "Bendera dijahit oleh Fatmawati dan naskah diketik oleh Sayuti Melik",
      "Bendera dijahit oleh Dewi Sartika dan naskah diketik oleh Soekarni",
      "Bendera dijahit oleh Fatmawati dan naskah diketik oleh B. M. Diah",
      "Bendera dijahit oleh Cut Nyak Dien dan naskah diketik oleh Sayuti Melik"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena Kartini adalah pelopor emansipasi wanita dan penulis \"Habis Gelap Terbitlah Terang\", bukan jawaban yang ditanyakan soal.",
      B: "Benar, karena sikap tersebut — bendera dijahit oleh Fatmawati dan naskah diketik oleh Sayuti Melik — merupakan wujud nasionalisme yang ditanyakan soal.",
      C: "Salah, karena Dewi Sartika adalah pelopor pendidikan bagi kaum wanita di Jawa Barat, bukan jawaban yang ditanyakan soal.",
      D: "Salah, karena jawaban yang benar adalah \"Bendera dijahit oleh Fatmawati dan naskah diketik oleh Sayuti Melik\"; opsi ini menyatakan \"Bendera dijahit oleh Fatmawati dan naskah diketik oleh B. M. Diah\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena Cut Nyak Dien adalah pahlawan Perang Aceh melawan Belanda, bukan jawaban yang ditanyakan soal."
    },
    image: null,
    boss: 2
  },
  {
    id: 183,
    code: "WB2-03",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Seorang pelajar membuat video berbahasa daerah yang viral. Dua tanggapan muncul: sebagian memuji karena melestarikan bahasa daerah, sebagian mengejek karena bahasa daerah dianggap kuno. Pelajar itu mempertimbangkan dua balasan: membuat seri video edukasi, atau membalas ejekan dengan video balasan yang sama kerasnya agar penonton yang mengejek jera. Tindakan lanjutan pelajar itu paling mencerminkan nasionalisme karena…",
    options: [
      "Membalas ejekan dengan video balasan yang sama kerasnya agar penonton yang mengejek jera",
      "Pelajar itu membuktikan bahasa daerah lebih unggul dari bahasa asing",
      "Memperkenalkan dan menjaga bahasa serta budaya daerah di ruang digital sekaligus membalas ejekan dengan edukasi, bukan kebencian",
      "Pelajar itu mengikuti tren video berbahasa daerah",
      "Pelajar itu mencari popularitas dari perdebatan yang terjadi"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Membalas ejekan dengan video balasan yang sama kerasnya agar penonton yang mengejek jera\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Memperkenalkan dan menjaga bahasa serta budaya daerah di ruang digital sekaligus membalas ejekan dengan edukasi, bukan kebencian\".",
      B: "Salah, karena \"Pelajar itu membuktikan bahasa daerah lebih unggul dari bahasa asing\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Memperkenalkan dan menjaga bahasa serta budaya daerah di ruang digital sekaligus membalas ejekan dengan edukasi, bukan kebencian\".",
      C: "Benar, karena sikap tersebut — memperkenalkan dan menjaga bahasa serta budaya daerah di ruang digital sekaligus membalas ejekan dengan edukasi, bukan kebencian — merupakan wujud nasionalisme yang ditanyakan soal.",
      D: "Salah, karena sekadar mengikuti tren, bukan pengabdian yang sadar demi bangsa.",
      E: "Salah, karena motif popularitas, padahal pengabdian yang ditanyakan soal dilakukan demi bangsa, bukan demi sorotan."
    },
    image: null,
    boss: 2
  },
  {
    id: 184,
    code: "WB2-04",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Dana desa sebesar Rp500 juta tersedia. Kepala desa mengusulkan membangun gapura megah, sedangkan warga mengusulkan memperbaiki jalan rusak dan saluran air yang sudah dua tahun tidak berfungsi. Jika musyawarah memutuskan sesuai kepentingan warga, keputusan itu mencerminkan…",
    options: [
      "Kepentingan pencitraan kepala desa",
      "Pemborosan anggaran desa",
      "Pengabaian terhadap keindahan desa",
      "Nasionalisme, yaitu mendahulukan kepentingan dan kesejahteraan warga di atas pencitraan",
      "Sikap yang merugikan pembangunan desa"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Nasionalisme, yaitu mendahulukan kepentingan dan kesejahteraan warga di atas pencitraan\"; opsi ini menyatakan \"Kepentingan pencitraan kepala desa\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Nasionalisme, yaitu mendahulukan kepentingan dan kesejahteraan warga di atas pencitraan\"; opsi ini menyatakan \"Pemborosan anggaran desa\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Nasionalisme, yaitu mendahulukan kepentingan dan kesejahteraan warga di atas pencitraan\"; opsi ini menyatakan \"Pengabaian terhadap keindahan desa\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — nasionalisme, yaitu mendahulukan kepentingan dan kesejahteraan warga di atas pencitraan — merupakan wujud nasionalisme yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Nasionalisme, yaitu mendahulukan kepentingan dan kesejahteraan warga di atas pencitraan\"; opsi ini menyatakan \"Sikap yang merugikan pembangunan desa\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 185,
    code: "WB2-05",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Kongres Pemuda II dipimpin Soegondo Djojopoespito dan menghasilkan Sumpah Pemuda. Seorang siswa mengaitkannya dengan Kongres Pemuda I tahun 1926 yang dipimpin Tabrani. Pernyataan yang benar tentang kedua kongres itu adalah…",
    options: [
      "Kongres Pemuda I dipimpin Soegondo dan menghasilkan Sumpah Pemuda",
      "Kongres Pemuda I dipimpin Tabrani dan belum menghasilkan ikrar persatuan",
      "Kongres Pemuda II dipimpin Tabrani dan membahas bahasa persatuan",
      "Kongres Pemuda I dipimpin Mohammad Yamin dan menghasilkan Sumpah Pemuda",
      "Kongres Pemuda II dipimpin Soegondo dan menghasilkan Sumpah Pemuda, sedangkan Kongres Pemuda I dipimpin Tabrani dan belum menghasilkan ikrar persatuan"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Kongres Pemuda I dipimpin Soegondo dan menghasilkan Sumpah Pemuda\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kongres Pemuda II dipimpin Soegondo dan menghasilkan Sumpah Pemuda, sedangkan Kongres Pemuda I dipimpin Tabrani dan belum menghasilkan ikrar persatuan\".",
      B: "Salah, karena \"Kongres Pemuda I dipimpin Tabrani dan belum menghasilkan ikrar persatuan\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kongres Pemuda II dipimpin Soegondo dan menghasilkan Sumpah Pemuda, sedangkan Kongres Pemuda I dipimpin Tabrani dan belum menghasilkan ikrar persatuan\".",
      C: "Salah, karena \"Kongres Pemuda II dipimpin Tabrani dan membahas bahasa persatuan\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kongres Pemuda II dipimpin Soegondo dan menghasilkan Sumpah Pemuda, sedangkan Kongres Pemuda I dipimpin Tabrani dan belum menghasilkan ikrar persatuan\".",
      D: "Salah, karena \"Kongres Pemuda I dipimpin Mohammad Yamin dan menghasilkan Sumpah Pemuda\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kongres Pemuda II dipimpin Soegondo dan menghasilkan Sumpah Pemuda, sedangkan Kongres Pemuda I dipimpin Tabrani dan belum menghasilkan ikrar persatuan\".",
      E: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia)."
    },
    image: null,
    boss: 2
  },
  {
    id: 186,
    code: "WB2-06",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Sebuah perusahaan asing menawarkan gaji besar kepada seorang penari tradisional dengan syarat ia tidak boleh lagi menampilkan tarian daerahnya. Penari itu menolak dan memilih tampil di festival budaya daerah dengan bayaran kecil. Penolakan itu mencerminkan…",
    options: [
      "Ketidakmampuan penari itu bersaing di perusahaan asing",
      "Sikap penari itu yang merugikan kariernya",
      "Nasionalisme, yaitu menjaga identitas dan kehormatan budaya bangsa di atas keuntungan pribadi",
      "Keinginan penari itu menghindari pekerjaan tetap",
      "Ketidaktahuan penari itu tentang kontrak kerja"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Nasionalisme, yaitu menjaga identitas dan kehormatan budaya bangsa di atas keuntungan pribadi\"; opsi ini menyatakan \"Ketidakmampuan penari itu bersaing di perusahaan asing\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena menilai pengabdian dari sisi kerugian pribadi, padahal nasionalisme mendahulukan kepentingan bangsa di atas keuntungan pribadi.",
      C: "Benar, karena sikap tersebut — nasionalisme, yaitu menjaga identitas dan kehormatan budaya bangsa di atas keuntungan pribadi — merupakan wujud nasionalisme yang ditanyakan soal.",
      D: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh.",
      E: "Salah, karena jawaban yang benar adalah \"Nasionalisme, yaitu menjaga identitas dan kehormatan budaya bangsa di atas keuntungan pribadi\"; opsi ini menyatakan \"Ketidaktahuan penari itu tentang kontrak kerja\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 187,
    code: "WB2-07",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang ASN di bagian kepegawaian menerima hadiah berupa paket wisata dari perusahaan pelatihan yang sedang mengajukan kerja sama pelatihan pegawai. Sikap ASN yang paling tepat adalah…",
    options: [
      "Menerima karena itu hadiah dari perusahaan swasta",
      "Menerima lalu membagikannya kepada rekan kerja",
      "Menerima karena kerja sama belum ditandatangani",
      "Menerima asalkan tidak diketahui atasan",
      "Menolak hadiah itu karena berkaitan dengan jabatannya"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Menerima karena itu hadiah dari perusahaan swasta\" berarti menerima imbalan yang berkaitan dengan jabatan; asal pemberi dari perusahaan swasta tidak mengubah sifat gratifikasi, dan sikap yang benar adalah \"Menolak hadiah itu karena berkaitan dengan jabatannya\".",
      B: "Salah, karena menerima imbalan lalu menundanya, padahal pemberian yang berkaitan dengan jabatan harus ditolak sejak awal.",
      C: "Salah, karena \"Menerima karena kerja sama belum ditandatangani\" berarti menerima imbalan yang berkaitan dengan jabatan; gratifikasi tetap dilarang meski kerja sama belum ditandatangani, dan sikap yang benar adalah \"Menolak hadiah itu karena berkaitan dengan jabatannya\".",
      D: "Salah, karena jawaban yang benar adalah \"Menolak hadiah itu karena berkaitan dengan jabatannya\"; opsi ini menyatakan \"Menerima asalkan tidak diketahui atasan\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena seorang ASN di bagian kepegawaian menerima hadiah berupa paket wisata dari perusahaan pelatihan yang sedang mengajukan kerja sama pelatihan pegawai. Sikap ASN yang paling tepat adalah menolak hadiah itu karena berkaitan dengan jabatannya."
    },
    image: null,
    boss: 2
  },
  {
    id: 188,
    code: "WB2-08",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang pejabat ditawari cara menyembunyikan sebagian asetnya dari laporan harta kekayaan dengan alasan aset itu milik keluarganya. Sikap pejabat yang paling mencerminkan kejujuran dalam jabatan adalah…",
    options: [
      "Melaporkan seluruh asetnya secara lengkap dan benar sesuai ketentuan LHKPN, termasuk aset atas nama keluarga yang ia kuasai",
      "Menyembunyikan aset itu karena atas nama keluarga, bukan atas namanya",
      "Melaporkan sebagian asetnya saja agar laporan terlihat wajar",
      "Menunda pelaporan sampai aset itu dijual",
      "Meminta keluarganya menyimpan aset itu agar tidak tercatat"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — melaporkan seluruh asetnya secara lengkap dan benar sesuai ketentuan LHKPN, termasuk aset atas nama keluarga yang ia kuasai — merupakan wujud integritas yang ditanyakan soal.",
      B: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur.",
      C: "Salah, karena \"Melaporkan sebagian asetnya saja agar laporan terlihat wajar\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Melaporkan seluruh asetnya secara lengkap dan benar sesuai ketentuan LHKPN, termasuk aset atas nama keluarga yang ia kuasai\".",
      D: "Salah, karena \"Menunda pelaporan sampai aset itu dijual\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Melaporkan seluruh asetnya secara lengkap dan benar sesuai ketentuan LHKPN, termasuk aset atas nama keluarga yang ia kuasai\".",
      E: "Salah, karena \"Meminta keluarganya menyimpan aset itu agar tidak tercatat\" berarti menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur; sikap yang benar adalah \"Melaporkan seluruh asetnya secara lengkap dan benar sesuai ketentuan LHKPN, termasuk aset atas nama keluarga yang ia kuasai\"."
    },
    image: null,
    boss: 2
  },
  {
    id: 189,
    code: "WB2-09",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN dikenal ramah saat atasannya mengawasi, tetapi kasar saat tidak ada yang melihat. Suatu hari kamera pengawas rusak selama seminggu dan ASN itu tetap melayani dengan kasar. Dua minggu kemudian kamera diperbaiki dan ia kembali ramah. Penilaian yang paling tepat terhadap ASN tersebut adalah…",
    options: [
      "ASN itu berintegritas karena bersikap baik saat diawasi",
      "ASN itu disiplin karena mengikuti aturan saat ada pengawasan",
      "ASN itu profesional karena menyesuaikan sikap dengan situasi",
      "ASN itu tidak berintegritas karena sikap baiknya hanya muncul saat diawasi, bukan dari keselarasan sikap dan tindakan",
      "ASN itu tidak dapat dinilai karena kamera sempat rusak"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"ASN itu tidak berintegritas karena sikap baiknya hanya muncul saat diawasi, bukan dari keselarasan sikap dan tindakan\"; opsi ini menyatakan \"ASN itu berintegritas karena bersikap baik saat diawasi\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"ASN itu tidak berintegritas karena sikap baiknya hanya muncul saat diawasi, bukan dari keselarasan sikap dan tindakan\"; opsi ini menyatakan \"ASN itu disiplin karena mengikuti aturan saat ada pengawasan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"ASN itu tidak berintegritas karena sikap baiknya hanya muncul saat diawasi, bukan dari keselarasan sikap dan tindakan\"; opsi ini menyatakan \"ASN itu profesional karena menyesuaikan sikap dengan situasi\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — ASN itu tidak berintegritas karena sikap baiknya hanya muncul saat diawasi, bukan dari keselarasan sikap dan tindakan — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"ASN itu tidak berintegritas karena sikap baiknya hanya muncul saat diawasi, bukan dari keselarasan sikap dan tindakan\"; opsi ini menyatakan \"ASN itu tidak dapat dinilai karena kamera sempat rusak\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 190,
    code: "WB2-10",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN mencatat perjalanan dinas sesuai kenyataan. Suatu ketika ia salah mencatat tanggal dan baru menyadarinya sebulan kemudian saat tidak ada yang memeriksa. Tindakan yang paling mencerminkan integritas adalah…",
    options: [
      "Membiarkan kesalahan itu karena sudah lama berlalu",
      "Memperbaiki catatan itu dan melaporkan perbaikannya kepada bendahara",
      "Menghapus catatan perjalanan dinas bulan itu",
      "Meminta rekan mengubah catatan itu diam-diam",
      "Menunggu sampai ada yang menemukan kesalahan itu"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur.",
      B: "Benar, karena sikap tersebut — memperbaiki catatan itu dan melaporkan perbaikannya kepada bendahara — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Memperbaiki catatan itu dan melaporkan perbaikannya kepada bendahara\"; opsi ini menyatakan \"Menghapus catatan perjalanan dinas bulan itu\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Memperbaiki catatan itu dan melaporkan perbaikannya kepada bendahara\"; opsi ini menyatakan \"Meminta rekan mengubah catatan itu diam-diam\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Memperbaiki catatan itu dan melaporkan perbaikannya kepada bendahara\"; opsi ini menyatakan \"Menunggu sampai ada yang menemukan kesalahan itu\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 191,
    code: "WB2-11",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang ASN menemukan rekan kerjanya memalsukan tanda tangan atasan pada surat tugas. Sikap ASN yang paling berintegritas adalah…",
    options: [
      "Membiarkan pemalsuan itu karena bukan urusannya",
      "Melaporkan pemalsuan itu melalui prosedur yang berlaku",
      "Meminta rekan itu membagi keuntungan darinya",
      "Menasihati rekan itu secara diam-diam tanpa melapor",
      "Menyebarkan kabar itu kepada seluruh pegawai"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur.",
      B: "Benar, karena seorang ASN menemukan rekan kerjanya memalsukan tanda tangan atasan pada surat tugas. Sikap ASN yang paling berintegritas adalah melaporkan pemalsuan itu melalui prosedur yang berlaku.",
      C: "Salah, karena meminta bagian keuntungan dari pelanggaran justru ikut terlibat dalam pelanggaran itu.",
      D: "Salah, karena menasihati secara diam-diam tanpa melapor tidak menyelesaikan pelanggaran; temuan harus dilaporkan melalui jalur yang berlaku.",
      E: "Salah, karena jawaban yang benar adalah \"Melaporkan pemalsuan itu melalui prosedur yang berlaku\"; opsi ini menyatakan \"Menyebarkan kabar itu kepada seluruh pegawai\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 192,
    code: "WB2-12",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN diminta atasannya memanipulasi data kehadiran pegawai agar terlihat baik saat penilaian. ASN itu menolak meskipun yang memintanya adalah atasan langsungnya. Sikap ASN tersebut mencerminkan…",
    options: [
      "Kepatuhan mutlak pada perintah atasan",
      "Ketidakmampuan mengatur prioritas kerja",
      "Sikap yang mengabaikan arahan pimpinan",
      "Integritas, yaitu berpegang pada kebenaran walau diperintah atasan",
      "Keinginan mencari popularitas di mata pegawai"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Integritas, yaitu berpegang pada kebenaran walau diperintah atasan\"; opsi ini menyatakan \"Kepatuhan mutlak pada perintah atasan\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Integritas, yaitu berpegang pada kebenaran walau diperintah atasan\"; opsi ini menyatakan \"Ketidakmampuan mengatur prioritas kerja\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena mengabaikan masalah tanpa peduli dampaknya bukan sikap bela negara; berita harus diperiksa kebenarannya dan tidak disebarkan bila belum terverifikasi.",
      D: "Benar, karena sikap tersebut — integritas, yaitu berpegang pada kebenaran walau diperintah atasan — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena motif popularitas, padahal pengabdian yang ditanyakan soal dilakukan demi bangsa, bukan demi sorotan."
    },
    image: null,
    boss: 2
  },
  {
    id: 193,
    code: "WB2-13",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Dua kegiatan: (1) pendidikan kewarganegaraan, (2) pelatihan dasar kemiliteran. Seorang siswa menyimpulkan keduanya membentuk 'kemampuan awal bela negara', sedangkan temannya berpendapat keduanya membentuk 'sadar berbangsa dan bernegara'. Kesimpulan yang benar adalah…",
    options: [
      "Keduanya membentuk sadar berbangsa dan bernegara",
      "Keduanya membentuk cinta tanah air",
      "Keduanya membentuk setia pada Pancasila",
      "Keduanya membentuk rela berkorban",
      "Keduanya membentuk kemampuan awal bela negara, karena keduanya adalah bekal dasar sebelum pengabdian bela negara yang nyata"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Keduanya membentuk sadar berbangsa dan bernegara\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Keduanya membentuk kemampuan awal bela negara, karena keduanya adalah bekal dasar sebelum pengabdian bela negara yang nyata\".",
      B: "Salah, karena \"Keduanya membentuk cinta tanah air\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Keduanya membentuk kemampuan awal bela negara, karena keduanya adalah bekal dasar sebelum pengabdian bela negara yang nyata\".",
      C: "Salah, karena \"Keduanya membentuk setia pada Pancasila\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Keduanya membentuk kemampuan awal bela negara, karena keduanya adalah bekal dasar sebelum pengabdian bela negara yang nyata\".",
      D: "Salah, karena \"Keduanya membentuk rela berkorban\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Keduanya membentuk kemampuan awal bela negara, karena keduanya adalah bekal dasar sebelum pengabdian bela negara yang nyata\".",
      E: "Benar, karena sikap tersebut — keduanya membentuk kemampuan awal bela negara, karena keduanya adalah bekal dasar sebelum pengabdian bela negara yang nyata — merupakan wujud bela negara yang ditanyakan soal."
    },
    image: null,
    boss: 2
  },
  {
    id: 194,
    code: "WB2-14",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Salah satu komponen bela negara menurut UU Nomor 23 Tahun 2019 adalah pengabdian sebagai prajurit Tentara Nasional Indonesia. Pengabdian tersebut dapat dilakukan secara…",
    options: [
      "Sukarela atau wajib",
      "Wajib bagi seluruh warga negara",
      "Sukarela bagi yang berminat menjadi pegawai",
      "Wajib bagi lulusan sekolah militer",
      "Sukarela bagi warga negara asing"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena salah satu komponen bela negara menurut UU Nomor 23 Tahun 2019 adalah pengabdian sebagai prajurit Tentara Nasional Indonesia. Pengabdian tersebut dapat dilakukan secara sukarela atau wajib.",
      B: "Salah, karena jawaban yang benar adalah \"Sukarela atau wajib\"; opsi ini menyatakan \"Wajib bagi seluruh warga negara\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Sukarela atau wajib\"; opsi ini menyatakan \"Sukarela bagi yang berminat menjadi pegawai\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Sukarela atau wajib\"; opsi ini menyatakan \"Wajib bagi lulusan sekolah militer\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Sukarela atau wajib\"; opsi ini menyatakan \"Sukarela bagi warga negara asing\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 195,
    code: "WB2-15",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang arsitek merancang rumah tahan gempa murah, tetapi warga menolak karena menganggap rumah itu jelek dan tidak sesuai tradisi setempat, dan meminta arsitek memakai bahan lama yang tidak tahan gempa. Arsitek itu kemudian merancang ulang dengan memadukan konstruksi tahan gempa dan bentuk rumah tradisional, lalu melatih tukang setempat membangunnya. Tindakan arsitek itu merupakan bela negara karena…",
    options: [
      "Arsitek itu akhirnya mengikuti keinginan warga tanpa syarat",
      "Arsitek itu membuktikan kemampuannya merancang rumah mewah",
      "Mengabdikan keahlian profesinya untuk keselamatan bangsa sekaligus melestarikan identitas budaya setempat, tanpa mengorbankan keamanan demi tradisi",
      "Arsitek itu mendapatkan proyek dari pemerintah daerah",
      "Arsitek itu menghindari kritik dari warga"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Arsitek itu akhirnya mengikuti keinginan warga tanpa syarat\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengabdikan keahlian profesinya untuk keselamatan bangsa sekaligus melestarikan identitas budaya setempat, tanpa mengorbankan keamanan demi tradisi\".",
      B: "Salah, karena sekadar membuktikan kemampuan diri, bukan pengabdian demi kepentingan bangsa.",
      C: "Benar, karena sikap tersebut — mengabdikan keahlian profesinya untuk keselamatan bangsa sekaligus melestarikan identitas budaya setempat, tanpa mengorbankan keamanan demi tradisi — merupakan wujud bela negara yang ditanyakan soal.",
      D: "Salah, karena \"Arsitek itu mendapatkan proyek dari pemerintah daerah\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengabdikan keahlian profesinya untuk keselamatan bangsa sekaligus melestarikan identitas budaya setempat, tanpa mengorbankan keamanan demi tradisi\".",
      E: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh."
    },
    image: null,
    boss: 2
  },
  {
    id: 196,
    code: "WB2-16",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang warga negara bekerja di perusahaan yang pemiliknya aktif menyebarkan paham yang bertentangan dengan Pancasila dan meminta karyawan menyebarkannya. Warga itu menolak, lalu mengundurkan diri dan melaporkan perusahaan itu kepada pihak berwenang, meski ia belum mendapat pekerjaan baru. Sikap warga itu mencerminkan nilai dasar bela negara, yaitu…",
    options: [
      "Kemampuan awal bela negara",
      "Cinta tanah air",
      "Sadar berbangsa dan bernegara",
      "Rela berkorban untuk bangsa dan negara",
      "Setia pada Pancasila sebagai ideologi negara"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      B: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      C: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      D: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      E: "Benar, karena seorang warga negara bekerja di perusahaan yang pemiliknya aktif menyebarkan paham yang bertentangan dengan Pancasila dan meminta karyawan menyebarkannya. Warga itu menolak, lalu mengundurkan diri dan melaporkan perusahaan itu kepada pihak berwenang, meski ia belum mendapat pekerjaan baru. Sikap warga itu mencerminkan nilai dasar bela negara, yaitu setia pada Pancasila sebagai ideologi negara."
    },
    image: null,
    boss: 2
  },
  {
    id: 197,
    code: "WB2-17",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Ancaman terhadap kedaulatan negara dapat berupa ancaman militer maupun nonmiliter. Contoh ancaman nonmiliter yang menyerang ideologi dan persatuan bangsa adalah…",
    options: [
      "Penyebaran paham yang bertentangan dengan Pancasila",
      "Serangan tentara asing ke wilayah perbatasan",
      "Persaingan harga pasar antar pedagang di daerah",
      "Perbedaan pendapat dalam musyawarah warga",
      "Perubahan musim yang memengaruhi hasil panen"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena ancaman terhadap kedaulatan negara dapat berupa ancaman militer maupun nonmiliter. Contoh ancaman nonmiliter yang menyerang ideologi dan persatuan bangsa adalah penyebaran paham yang bertentangan dengan Pancasila.",
      B: "Salah, karena jawaban yang benar adalah \"Penyebaran paham yang bertentangan dengan Pancasila\"; opsi ini menyatakan \"Serangan tentara asing ke wilayah perbatasan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Penyebaran paham yang bertentangan dengan Pancasila\"; opsi ini menyatakan \"Persaingan harga pasar antar pedagang di daerah\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Penyebaran paham yang bertentangan dengan Pancasila\"; opsi ini menyatakan \"Perbedaan pendapat dalam musyawarah warga\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Penyebaran paham yang bertentangan dengan Pancasila\"; opsi ini menyatakan \"Perubahan musim yang memengaruhi hasil panen\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 198,
    code: "WB2-18",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang pengrajin batik dihadapkan pada dua pilihan: menjual motif batiknya ke pabrik tekstil asing yang akan memproduksinya massal tanpa nama daerahnya, atau mengajarkannya kepada anak muda desa dengan penghasilan lebih kecil. Pilihan kedua merupakan bela negara karena…",
    options: [
      "Pengrajin itu tidak mampu bernegosiasi dengan pabrik asing",
      "Pengrajin itu mencari penghasilan tambahan dari mengajar",
      "Pengrajin itu ingin terkenal di desanya",
      "Melestarikan budaya bangsa dan mewariskannya kepada generasi muda",
      "Pengrajin itu menghindari persaingan dengan pabrik asing"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Pengrajin itu tidak mampu bernegosiasi dengan pabrik asing\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Melestarikan budaya bangsa dan mewariskannya kepada generasi muda\".",
      B: "Salah, karena \"Pengrajin itu mencari penghasilan tambahan dari mengajar\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Melestarikan budaya bangsa dan mewariskannya kepada generasi muda\".",
      C: "Salah, karena motif popularitas, padahal pengabdian yang ditanyakan soal dilakukan demi bangsa, bukan demi sorotan.",
      D: "Benar, karena sikap tersebut — melestarikan budaya bangsa dan mewariskannya kepada generasi muda — merupakan wujud bela negara yang ditanyakan soal.",
      E: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh."
    },
    image: null,
    boss: 2
  },
  {
    id: 199,
    code: "WB2-19",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Dalam musyawarah warga, sebagian warga mengusulkan pemungutan suara karena perdebatan sudah lama, tetapi sebagian lain meminta musyawarah dilanjutkan sampai mufakat. Ketua RT mengingatkan bahwa musyawarah dipimpin oleh hikmat kebijaksanaan, lalu melanjutkan diskusi sampai semua pihak menyepakati keputusan. Sikap warga itu merupakan pengamalan Pancasila sila…",
    options: [
      "Pertama",
      "Kedua",
      "Keempat",
      "Kelima",
      "Ketiga"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena ini sila ke-1 (Ketuhanan Yang Maha Esa), bukan sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) yang ditanyakan soal.",
      B: "Salah, karena ini sila ke-2 (Kemanusiaan yang Adil dan Beradab), bukan sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) yang ditanyakan soal.",
      C: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan).",
      D: "Salah, karena ini sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia), bukan sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) yang ditanyakan soal.",
      E: "Salah, karena ini sila ke-3 (Persatuan Indonesia), bukan sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) yang ditanyakan soal."
    },
    image: null,
    boss: 2
  },
  {
    id: 200,
    code: "WB2-20",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Pasal 27 ayat (2) UUD 1945 mengatur hak atas pekerjaan dan penghidupan yang layak. Seorang siswa mengaitkannya dengan Pasal 28D ayat (2) yang mengatur hak bekerja serta imbalan yang adil. Perbedaan penerapan keduanya dalam sebuah kasus adalah…",
    options: [
      "Pasal 27 ayat (2) hanya berlaku bagi PNS, Pasal 28D ayat (2) berlaku bagi pekerja swasta",
      "Pasal 27 ayat (2) menegaskan hak dasar atas pekerjaan dan penghidupan yang layak, sedangkan Pasal 28D ayat (2) menegaskan hak atas imbalan dan perlakuan yang adil dalam hubungan kerja",
      "Pasal 27 ayat (2) mengatur upah minimum, Pasal 28D ayat (2) mengatur jam kerja",
      "Keduanya mengatur hal yang sama sehingga dapat dipakai bergantian",
      "Pasal 27 ayat (2) sudah tidak berlaku setelah amandemen"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Pasal 27 ayat (2) hanya berlaku bagi PNS, Pasal 28D ayat (2) berlaku bagi pekerja swasta\" tidak sesuai dengan fakta yang ditanyakan soal; pasal 27 ayat (2) menegaskan hak dasar atas pekerjaan dan penghidupan yang layak, sedangkan Pasal 28D ayat (2) menegaskan hak atas imbalan dan perlakuan yang adil dalam hubungan kerja.",
      B: "Benar, karena pasal 27 ayat (2) menegaskan hak dasar atas pekerjaan dan penghidupan yang layak, sedangkan Pasal 28D ayat (2) menegaskan hak atas imbalan dan perlakuan yang adil dalam hubungan kerja.",
      C: "Salah, karena \"Pasal 27 ayat (2) mengatur upah minimum, Pasal 28D ayat (2) mengatur jam kerja\" tidak sesuai dengan fakta yang ditanyakan soal; pasal 27 ayat (2) menegaskan hak dasar atas pekerjaan dan penghidupan yang layak, sedangkan Pasal 28D ayat (2) menegaskan hak atas imbalan dan perlakuan yang adil dalam hubungan kerja.",
      D: "Salah, karena \"Keduanya mengatur hal yang sama sehingga dapat dipakai bergantian\" tidak sesuai dengan fakta yang ditanyakan soal; pasal 27 ayat (2) menegaskan hak dasar atas pekerjaan dan penghidupan yang layak, sedangkan Pasal 28D ayat (2) menegaskan hak atas imbalan dan perlakuan yang adil dalam hubungan kerja.",
      E: "Salah, karena \"Pasal 27 ayat (2) sudah tidak berlaku setelah amandemen\" tidak sesuai dengan fakta yang ditanyakan soal; pasal 27 ayat (2) menegaskan hak dasar atas pekerjaan dan penghidupan yang layak, sedangkan Pasal 28D ayat (2) menegaskan hak atas imbalan dan perlakuan yang adil dalam hubungan kerja."
    },
    image: null,
    boss: 2
  },
  {
    id: 201,
    code: "WB2-21",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Seorang siswa bertanya mengapa Pancasila disebut ideologi terbuka. Penjelasan yang benar adalah…",
    options: [
      "Nilai-nilai dasarnya dapat diubah kapan pun",
      "Pancasila hanya berlaku untuk masa lalu",
      "Pancasila tertutup dari segala pengaruh zaman",
      "Nilai dasarnya tetap, tetapi penjabarannya berkembang sesuai perkembangan zaman",
      "Pancasila dapat diganti dengan ideologi lain"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Nilai dasarnya tetap, tetapi penjabarannya berkembang sesuai perkembangan zaman\"; opsi ini menyatakan \"Nilai-nilai dasarnya dapat diubah kapan pun\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Nilai dasarnya tetap, tetapi penjabarannya berkembang sesuai perkembangan zaman\"; opsi ini menyatakan \"Pancasila hanya berlaku untuk masa lalu\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Nilai dasarnya tetap, tetapi penjabarannya berkembang sesuai perkembangan zaman\"; opsi ini menyatakan \"Pancasila tertutup dari segala pengaruh zaman\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — nilai dasarnya tetap, tetapi penjabarannya berkembang sesuai perkembangan zaman — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Nilai dasarnya tetap, tetapi penjabarannya berkembang sesuai perkembangan zaman\"; opsi ini menyatakan \"Pancasila dapat diganti dengan ideologi lain\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 202,
    code: "WB2-22",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Presiden memegang jabatan lima tahun dan dapat dipilih kembali hanya untuk satu kali masa jabatan. Ketentuan ini membedakan UUD 1945 hasil amandemen dengan UUD 1945 sebelum amandemen, karena sebelumnya…",
    options: [
      "Presiden dipilih oleh MPR tanpa batas masa jabatan yang tegas",
      "Presiden menjabat seumur hidup",
      "Sebelum amandemen, masa jabatan presiden tidak dibatasi hanya dua periode",
      "Sebelum amandemen, presiden dipilih langsung oleh rakyat",
      "Sebelum amandemen, tidak ada jabatan wakil presiden"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Sebelum amandemen, masa jabatan presiden tidak dibatasi hanya dua periode\"; opsi ini menyatakan \"Presiden dipilih oleh MPR tanpa batas masa jabatan yang tegas\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Sebelum amandemen, masa jabatan presiden tidak dibatasi hanya dua periode\"; opsi ini menyatakan \"Presiden menjabat seumur hidup\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — sebelum amandemen, masa jabatan presiden tidak dibatasi hanya dua periode — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      D: "Salah, karena jawaban yang benar adalah \"Sebelum amandemen, masa jabatan presiden tidak dibatasi hanya dua periode\"; opsi ini menyatakan \"Sebelum amandemen, presiden dipilih langsung oleh rakyat\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Sebelum amandemen, masa jabatan presiden tidak dibatasi hanya dua periode\"; opsi ini menyatakan \"Sebelum amandemen, tidak ada jabatan wakil presiden\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 203,
    code: "WB2-23",
    cat: "Empat Konsensus Kebangsaan",
    type: "NKRI",
    q: "Seorang siswa bertanya: jika Indonesia negara kesatuan, mengapa daerah boleh membuat peraturan daerah? Penjelasan yang benar adalah…",
    options: [
      "Karena setiap daerah sebenarnya adalah negara bagian",
      "Karena otonomi daerah memberi kewenangan mengatur urusan rumah tangganya dalam satu kesatuan NKRI",
      "Karena pemerintah pusat tidak berwenang atas daerah",
      "Karena peraturan daerah kedudukannya di atas undang-undang",
      "Karena daerah boleh membuat aturan tanpa mengikuti peraturan pusat"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Karena otonomi daerah memberi kewenangan mengatur urusan rumah tangganya dalam satu kesatuan NKRI\"; opsi ini menyatakan \"Karena setiap daerah sebenarnya adalah negara bagian\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — karena otonomi daerah memberi kewenangan mengatur urusan rumah tangganya dalam satu kesatuan NKRI — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Karena otonomi daerah memberi kewenangan mengatur urusan rumah tangganya dalam satu kesatuan NKRI\"; opsi ini menyatakan \"Karena pemerintah pusat tidak berwenang atas daerah\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Karena otonomi daerah memberi kewenangan mengatur urusan rumah tangganya dalam satu kesatuan NKRI\"; opsi ini menyatakan \"Karena peraturan daerah kedudukannya di atas undang-undang\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Karena otonomi daerah memberi kewenangan mengatur urusan rumah tangganya dalam satu kesatuan NKRI\"; opsi ini menyatakan \"Karena daerah boleh membuat aturan tanpa mengikuti peraturan pusat\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 204,
    code: "WB2-24",
    cat: "Empat Konsensus Kebangsaan",
    type: "Bhinneka Tunggal Ika",
    q: "Sebuah sekolah memiliki siswa dari berbagai suku dan agama. Saat perayaan hari besar keagamaan salah satu kelompok, siswa dari kelompok lain ikut membantu menyiapkan acara tanpa diminta, lalu sekolah menetapkan kegiatan gotong royong lintas kelompok itu menjadi agenda tahunan. Kegiatan itu paling mencerminkan semangat…",
    options: [
      "Persaingan budaya antar daerah",
      "Pencarian daerah yang budayanya paling unggul",
      "Kewajiban sekolah dalam kurikulum kesenian",
      "Hiburan bagi orang tua siswa",
      "Bhinneka Tunggal Ika, yaitu persatuan dalam keberagaman yang diwujudkan lewat kerja sama lintas kelompok"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu persatuan dalam keberagaman yang diwujudkan lewat kerja sama lintas kelompok\"; opsi ini menyatakan \"Persaingan budaya antar daerah\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu persatuan dalam keberagaman yang diwujudkan lewat kerja sama lintas kelompok\"; opsi ini menyatakan \"Pencarian daerah yang budayanya paling unggul\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu persatuan dalam keberagaman yang diwujudkan lewat kerja sama lintas kelompok\"; opsi ini menyatakan \"Kewajiban sekolah dalam kurikulum kesenian\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Bhinneka Tunggal Ika, yaitu persatuan dalam keberagaman yang diwujudkan lewat kerja sama lintas kelompok\"; opsi ini menyatakan \"Hiburan bagi orang tua siswa\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia)."
    },
    image: null,
    boss: 2
  },
  {
    id: 205,
    code: "WB2-25",
    cat: "Bahasa Indonesia",
    type: "Kata baku",
    q: "Perhatikan paragraf: 'Kegiatan ini membutuhkan analisa yang mendalam tentang frekwensi kehadiran dan kwalitas pelayanan, karena hasilnya akan menjadi acuan dalam mengambil keputusan.' Kata-kata yang belum baku dalam paragraf tersebut adalah…",
    options: [
      "analisa, frekwensi, dan kwalitas — seharusnya 'analisis, frekuensi, dan kualitas'",
      "membutuhkan dan mendalam — seharusnya 'memerlukan dan dalam'",
      "kegiatan dan hasilnya — seharusnya 'aktivitas dan buahnya'",
      "acuan dan keputusan — seharusnya 'patokan dan ketetapan'",
      "karena dan akan — seharusnya 'sebab dan hendak'"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena \"analisis\" adalah bentuk baku sesuai KBBI.",
      B: "Salah, karena jawaban yang benar adalah \"analisa, frekwensi, dan kwalitas — seharusnya 'analisis, frekuensi, dan kualitas'\"; opsi ini menyatakan \"membutuhkan dan mendalam — seharusnya 'memerlukan dan dalam'\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"analisa, frekwensi, dan kwalitas — seharusnya 'analisis, frekuensi, dan kualitas'\"; opsi ini menyatakan \"kegiatan dan hasilnya — seharusnya 'aktivitas dan buahnya'\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"analisa, frekwensi, dan kwalitas — seharusnya 'analisis, frekuensi, dan kualitas'\"; opsi ini menyatakan \"acuan dan keputusan — seharusnya 'patokan dan ketetapan'\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"analisa, frekwensi, dan kwalitas — seharusnya 'analisis, frekuensi, dan kualitas'\"; opsi ini menyatakan \"karena dan akan — seharusnya 'sebab dan hendak'\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 206,
    code: "WB2-26",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Penulisan kata 'di' sebagai awalan yang benar terdapat pada kalimat…",
    options: [
      "Buku itu di baca oleh Rina.",
      "Buku itu dibaca oleh Rina.",
      "Surat di tulis dengan rapi.",
      "Pintu di kunci dari dalam.",
      "Tugas di kerjakan bersama."
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Buku itu dibaca oleh Rina.\"; opsi ini menyatakan \"Buku itu di baca oleh Rina.\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena penulisan kata 'di' sebagai awalan yang benar terdapat pada kalimat buku itu dibaca oleh Rina.",
      C: "Salah, karena jawaban yang benar adalah \"Buku itu dibaca oleh Rina.\"; opsi ini menyatakan \"Surat di tulis dengan rapi.\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Buku itu dibaca oleh Rina.\"; opsi ini menyatakan \"Pintu di kunci dari dalam.\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Buku itu dibaca oleh Rina.\"; opsi ini menyatakan \"Tugas di kerjakan bersama.\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 207,
    code: "WB2-27",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Para pemuda di desa itu mendirikan perpustakaan keliling yang berkeliling dari dusun ke dusun dengan sepeda motor. Buku-buku yang dibawa meliputi cerita rakyat, buku pelajaran, dan majalah anak. Anak-anak desa yang sebelumnya jarang membaca kini menantikan kedatangan perpustakaan itu setiap minggu.' Ide pokok bacaan di atas adalah…",
    options: [
      "Sepeda motor yang digunakan perpustakaan keliling",
      "Buku-buku yang dibawa perpustakaan keliling",
      "Anak-anak desa yang jarang membaca",
      "Majalah anak dalam perpustakaan keliling",
      "Perpustakaan keliling pemuda desa yang menumbuhkan minat baca anak-anak"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Sepeda motor yang digunakan perpustakaan keliling\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Perpustakaan keliling pemuda desa yang menumbuhkan minat baca anak-anak\".",
      B: "Salah, karena \"Buku-buku yang dibawa perpustakaan keliling\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Perpustakaan keliling pemuda desa yang menumbuhkan minat baca anak-anak\".",
      C: "Salah, karena \"Anak-anak desa yang jarang membaca\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Perpustakaan keliling pemuda desa yang menumbuhkan minat baca anak-anak\".",
      D: "Salah, karena \"Majalah anak dalam perpustakaan keliling\" tidak sesuai dengan isi bacaan dan bukan ide pokok bacaan; yang tepat adalah \"Perpustakaan keliling pemuda desa yang menumbuhkan minat baca anak-anak\".",
      E: "Benar, karena sikap tersebut — perpustakaan keliling pemuda desa yang menumbuhkan minat baca anak-anak — merupakan wujud nilai yang ditanyakan soal."
    },
    image: null,
    boss: 2
  },
  {
    id: 208,
    code: "WB2-28",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Perhatikan kalimat: 'Wisatawan mengunjungi danau toba, gunung semeru, dan pulau Bali dalam satu perjalanan.' Penulisan nama tempat yang sudah benar dalam kalimat tersebut adalah…",
    options: [
      "danau toba",
      "gunung semeru",
      "pulau Bali",
      "Tidak ada yang benar",
      "Semua sudah benar"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"pulau Bali\"; opsi ini menyatakan \"danau toba\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"pulau Bali\"; opsi ini menyatakan \"gunung semeru\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena perhatikan kalimat: 'Wisatawan mengunjungi danau toba, gunung semeru, dan pulau Bali dalam satu perjalanan.' Penulisan nama tempat yang sudah benar dalam kalimat tersebut adalah pulau Bali.",
      D: "Salah, karena jawaban yang benar adalah \"pulau Bali\"; opsi ini menyatakan \"Tidak ada yang benar\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"pulau Bali\"; opsi ini menyatakan \"Semua sudah benar\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 209,
    code: "WB2-29",
    cat: "Bahasa Indonesia",
    type: "Kedudukan bahasa negara",
    q: "Seorang wartawan menulis berita dalam bahasa daerah untuk koran lokal, tetapi menulis laporan resmi instansi dalam bahasa Indonesia. Perbedaan penggunaan itu menunjukkan…",
    options: [
      "Bahasa Indonesia berkedudukan sebagai bahasa negara yang wajib dipakai dalam urusan resmi kenegaraan, sedangkan bahasa daerah dipakai dalam pergaulan setempat",
      "Bahasa daerah tidak boleh dipakai dalam media apa pun",
      "Bahasa Indonesia hanya boleh dipakai dalam sidang resmi",
      "Koran lokal wajib memakai bahasa Indonesia",
      "Laporan resmi boleh memakai bahasa apa saja"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — bahasa Indonesia berkedudukan sebagai bahasa negara yang wajib dipakai dalam urusan resmi kenegaraan, sedangkan bahasa daerah dipakai dalam pergaulan setempat — merupakan wujud nilai yang ditanyakan soal.",
      B: "Salah, karena \"Bahasa daerah tidak boleh dipakai dalam media apa pun\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Bahasa Indonesia berkedudukan sebagai bahasa negara yang wajib dipakai dalam urusan resmi kenegaraan, sedangkan bahasa daerah dipakai dalam pergaulan…\".",
      C: "Salah, karena \"Bahasa Indonesia hanya boleh dipakai dalam sidang resmi\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Bahasa Indonesia berkedudukan sebagai bahasa negara yang wajib dipakai dalam urusan resmi kenegaraan, sedangkan bahasa daerah dipakai dalam pergaulan…\".",
      D: "Salah, karena \"Koran lokal wajib memakai bahasa Indonesia\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Bahasa Indonesia berkedudukan sebagai bahasa negara yang wajib dipakai dalam urusan resmi kenegaraan, sedangkan bahasa daerah dipakai dalam pergaulan…\".",
      E: "Salah, karena \"Laporan resmi boleh memakai bahasa apa saja\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Bahasa Indonesia berkedudukan sebagai bahasa negara yang wajib dipakai dalam urusan resmi kenegaraan, sedangkan bahasa daerah dipakai dalam pergaulan…\"."
    },
    image: null,
    boss: 2
  },
  {
    id: 210,
    code: "WB2-30",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Kalimat yang paling efektif adalah…",
    options: [
      "Agar supaya cepat selesai, kita harus bekerja sama.",
      "Demi untuk kepentingan bersama, kita harus bersatu.",
      "Adalah merupakan tugas kita menjaga persatuan.",
      "Kita harus bekerja sama agar cepat selesai.",
      "Seperti misalnya gotong royong, kerja sama itu penting."
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Kita harus bekerja sama agar cepat selesai.\"; opsi ini menyatakan \"Agar supaya cepat selesai, kita harus bekerja sama.\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Kita harus bekerja sama agar cepat selesai.\"; opsi ini menyatakan \"Demi untuk kepentingan bersama, kita harus bersatu.\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Kita harus bekerja sama agar cepat selesai.\"; opsi ini menyatakan \"Adalah merupakan tugas kita menjaga persatuan.\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena kalimat yang paling efektif adalah kita harus bekerja sama agar cepat selesai.",
      E: "Salah, karena jawaban yang benar adalah \"Kita harus bekerja sama agar cepat selesai.\"; opsi ini menyatakan \"Seperti misalnya gotong royong, kerja sama itu penting.\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 2
  },
  {
    id: 211,
    code: "WB3-01",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Sebuah perusahaan asing menawarkan investasi besar untuk membangun pabrik di desa, tetapi mensyaratkan desa menyerahkan pengelolaan sumber airnya selama 30 tahun. Sebagian warga mendukung karena lapangan kerja, sebagian menolak karena air adalah kebutuhan pokok warga. Sebagai kepala desa, sikap yang paling mencerminkan nasionalisme adalah…",
    options: [
      "Menerima investasi itu demi lapangan kerja bagi warga",
      "Menolak penyerahan pengelolaan sumber air karena menyangkut hajat hidup warga, sambil membuka negosiasi investasi tanpa syarat itu",
      "Menyerahkan keputusan kepada perusahaan asing",
      "Meminta perusahaan menaikkan imbalan untuk dirinya",
      "Membiarkan perusahaan beroperasi tanpa pengawasan"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Menerima investasi itu demi lapangan kerja bagi warga\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak penyerahan pengelolaan sumber air karena menyangkut hajat hidup warga, sambil membuka negosiasi investasi tanpa syarat itu\".",
      B: "Benar, karena sikap tersebut — menolak penyerahan pengelolaan sumber air karena menyangkut hajat hidup warga, sambil membuka negosiasi investasi tanpa syarat itu — merupakan wujud nasionalisme yang ditanyakan soal.",
      C: "Salah, karena menyerahkan keputusan sepenuhnya kepada perusahaan asing berarti mengabaikan kedaulatan dan kepentingan bangsa.",
      D: "Salah, karena \"Meminta perusahaan menaikkan imbalan untuk dirinya\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak penyerahan pengelolaan sumber air karena menyangkut hajat hidup warga, sambil membuka negosiasi investasi tanpa syarat itu\".",
      E: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur."
    },
    image: null,
    boss: 3
  },
  {
    id: 212,
    code: "WB3-02",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Seorang siswa menyusun garis waktu perjuangan: 1908 Budi Utomo, 1926 Kongres Pemuda I, 1928 Kongres Pemuda II, 1945 Proklamasi. Ia menyimpulkan bahwa persatuan pemuda dari berbagai daerah menjadi satu bangsa ditandai oleh Kongres Pemuda I karena dihadiri banyak organisasi. Kesimpulan itu keliru karena…",
    options: [
      "Kongres Pemuda I dipimpin Soegondo dan menghasilkan Sumpah Pemuda",
      "Budi Utomo sudah mempersatukan seluruh pemuda Indonesia",
      "Kongres Pemuda I hanya dihadiri organisasi dari satu daerah",
      "Proklamasi 1945 yang mempersatukan pemuda dari berbagai daerah",
      "Kongres Pemuda I belum menghasilkan ikrar persatuan; ikrar satu tanah air, satu bangsa, dan satu bahasa baru lahir pada Sumpah Pemuda 1928"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Kongres Pemuda I dipimpin Soegondo dan menghasilkan Sumpah Pemuda\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      B: "Salah, karena \"Budi Utomo sudah mempersatukan seluruh pemuda Indonesia\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      C: "Salah, karena \"Kongres Pemuda I hanya dihadiri organisasi dari satu daerah\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      D: "Salah, karena \"Proklamasi 1945 yang mempersatukan pemuda dari berbagai daerah\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      E: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia)."
    },
    image: null,
    boss: 3
  },
  {
    id: 213,
    code: "WB3-03",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Di media sosial beredar kabar bohong yang mengadu domba dua suku. Seorang pelajar memeriksa kebenarannya ke sumber resmi dan mendapati kabar itu bohong. Dua pilihan muncul: mengunggah klarifikasi dengan bukti, atau melaporkan akun penyebar ke pengelola platform. Langkah yang paling mencerminkan nasionalisme di era digital adalah…",
    options: [
      "Mengunggah klarifikasi disertai bukti dari sumber resmi dan melaporkan akun penyebar, agar kabar bohong berhenti dan persatuan terjaga",
      "Melaporkan akun penyebar saja tanpa klarifikasi, agar tidak menambah keributan",
      "Mengunggah klarifikasi saja tanpa melapor, karena pelaporan butuh waktu lama",
      "Mengunggah klarifikasi tanpa bukti agar cepat tersebar",
      "Membalas kabar itu dengan ujaran yang sama kerasnya"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      B: "Salah, karena \"Melaporkan akun penyebar saja tanpa klarifikasi, agar tidak menambah keributan\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengunggah klarifikasi disertai bukti dari sumber resmi dan melaporkan akun penyebar, agar kabar bohong berhenti dan persatuan terjaga\".",
      C: "Salah, karena \"Mengunggah klarifikasi saja tanpa melapor, karena pelaporan butuh waktu lama\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengunggah klarifikasi disertai bukti dari sumber resmi dan melaporkan akun penyebar, agar kabar bohong berhenti dan persatuan terjaga\".",
      D: "Salah, karena klarifikasi tanpa bukti tidak dapat menghentikan kabar bohong; bukti dari sumber resmi diperlukan.",
      E: "Salah, karena membalas kabar bohong dengan ujaran yang sama kerasnya justru memperkeruh keadaan, bukan menghentikan kabar bohong."
    },
    image: null,
    boss: 3
  },
  {
    id: 214,
    code: "WB3-04",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang pelajar diajak tawuran antarsekolah dengan alasan membela nama daerahnya. Ia menolak, tetapi teman-temannya menuduhnya pengecut dan tidak cinta daerah. Pelajar itu kemudian mengajak teman-temannya berdialog dan mengusulkan pertandingan olahraga persahabatan antarsekolah. Sikap pelajar itu menunjukkan nasionalisme karena…",
    options: [
      "Pelajar itu takut menghadapi lawan dalam tawuran",
      "Pelajar itu tunduk pada tekanan guru",
      "Pelajar itu menghindar dari masalah antarsekolah",
      "Menjaga persatuan dan menyelesaikan perbedaan dengan cara damai, bukan kekerasan atas nama daerah",
      "Pelajar itu lebih menyukai olahraga daripada berdebat"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Menjaga persatuan dan menyelesaikan perbedaan dengan cara damai, bukan kekerasan atas nama daerah\"; opsi ini menyatakan \"Pelajar itu takut menghadapi lawan dalam tawuran\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena menafsirkan penghormatan pada simbol negara sebagai sikap tunduk atau tidak peduli, padahal sikap itu adalah wujud cinta tanah air.",
      C: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh.",
      D: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      E: "Salah, karena jawaban yang benar adalah \"Menjaga persatuan dan menyelesaikan perbedaan dengan cara damai, bukan kekerasan atas nama daerah\"; opsi ini menyatakan \"Pelajar itu lebih menyukai olahraga daripada berdebat\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 3
  },
  {
    id: 215,
    code: "WB3-05",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Piagam Jakarta yang disusun pada 22 Juni 1945 memuat rumusan dasar negara. Hal yang membedakan Piagam Jakarta dengan rumusan Pancasila yang sah adalah…",
    options: [
      "Piagam Jakarta disusun oleh PPKI, sedangkan Pancasila disusun oleh BPUPKI",
      "Piagam Jakarta tidak memuat sila Ketuhanan",
      "Piagam Jakarta memuat tujuh kata tentang kewajiban menjalankan syariat Islam bagi pemeluknya yang kemudian dihapus",
      "Piagam Jakarta disahkan pada 17 Agustus 1945",
      "Piagam Jakarta hanya memuat empat sila"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Piagam Jakarta memuat tujuh kata tentang kewajiban menjalankan syariat Islam bagi pemeluknya yang kemudian dihapus\"; opsi ini menyatakan \"Piagam Jakarta disusun oleh PPKI, sedangkan Pancasila disusun oleh BPUPKI\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Piagam Jakarta memuat tujuh kata tentang kewajiban menjalankan syariat Islam bagi pemeluknya yang kemudian dihapus\"; opsi ini menyatakan \"Piagam Jakarta tidak memuat sila Ketuhanan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — piagam Jakarta memuat tujuh kata tentang kewajiban menjalankan syariat Islam bagi pemeluknya yang kemudian dihapus — merupakan wujud nasionalisme yang ditanyakan soal.",
      D: "Salah, karena jawaban yang benar adalah \"Piagam Jakarta memuat tujuh kata tentang kewajiban menjalankan syariat Islam bagi pemeluknya yang kemudian dihapus\"; opsi ini menyatakan \"Piagam Jakarta disahkan pada 17 Agustus 1945\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Piagam Jakarta memuat tujuh kata tentang kewajiban menjalankan syariat Islam bagi pemeluknya yang kemudian dihapus\"; opsi ini menyatakan \"Piagam Jakarta hanya memuat empat sila\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 3
  },
  {
    id: 216,
    code: "WB3-06",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Seorang konten kreator asing mengklaim batik sebagai budaya negaranya. Dua reaksi muncul di media sosial Indonesia: sebagian membalas dengan ujaran kebencian, sebagian mengunggah bukti sejarah batik dan mengajak dunia mengenal batik Indonesia. Reaksi kedua lebih mencerminkan nasionalisme karena…",
    options: [
      "Reaksi kedua membuktikan budaya Indonesia lebih unggul",
      "Reaksi kedua menuntut kreator asing menghapus videonya",
      "Membela budaya bangsa dengan bukti dan edukasi, bukan dengan kebencian yang justru merusak citra bangsa",
      "Reaksi kedua mengabaikan klaim kreator asing",
      "Reaksi kedua mencari dukungan dari penonton asing"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Membela budaya bangsa dengan bukti dan edukasi, bukan dengan kebencian yang justru merusak citra bangsa\"; opsi ini menyatakan \"Reaksi kedua membuktikan budaya Indonesia lebih unggul\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Membela budaya bangsa dengan bukti dan edukasi, bukan dengan kebencian yang justru merusak citra bangsa\"; opsi ini menyatakan \"Reaksi kedua menuntut kreator asing menghapus videonya\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — membela budaya bangsa dengan bukti dan edukasi, bukan dengan kebencian yang justru merusak citra bangsa — merupakan wujud nasionalisme yang ditanyakan soal.",
      D: "Salah, karena mengabaikan masalah tanpa peduli dampaknya bukan sikap bela negara; berita harus diperiksa kebenarannya dan tidak disebarkan bila belum terverifikasi.",
      E: "Salah, karena jawaban yang benar adalah \"Membela budaya bangsa dengan bukti dan edukasi, bukan dengan kebencian yang justru merusak citra bangsa\"; opsi ini menyatakan \"Reaksi kedua mencari dukungan dari penonton asing\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 3
  },
  {
    id: 217,
    code: "WB3-07",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang vendor memberikan 'uang transport' kepada panitia pengadaan barang, padahal panitia itu tidak melakukan perjalanan apa pun. Pemberian tersebut termasuk gratifikasi karena…",
    options: [
      "Diberikan secara terang-terangan di depan banyak orang",
      "Nilainya kecil dan tidak memengaruhi keputusan",
      "Diberikan setelah pengadaan selesai",
      "Merupakan pemberian yang berkaitan dengan jabatan panitia pengadaan",
      "Diberikan dengan sebutan uang transport, bukan komisi"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Merupakan pemberian yang berkaitan dengan jabatan panitia pengadaan\"; opsi ini menyatakan \"Diberikan secara terang-terangan di depan banyak orang\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Merupakan pemberian yang berkaitan dengan jabatan panitia pengadaan\"; opsi ini menyatakan \"Nilainya kecil dan tidak memengaruhi keputusan\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Merupakan pemberian yang berkaitan dengan jabatan panitia pengadaan\"; opsi ini menyatakan \"Diberikan setelah pengadaan selesai\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — merupakan pemberian yang berkaitan dengan jabatan panitia pengadaan — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Merupakan pemberian yang berkaitan dengan jabatan panitia pengadaan\"; opsi ini menyatakan \"Diberikan dengan sebutan uang transport, bukan komisi\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 3
  },
  {
    id: 218,
    code: "WB3-08",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang pejabat menolak suap dari pengusaha. Pengusaha itu kemudian menawarkan suap melalui istri pejabat dengan janji promosi dan fasilitas mewah. Pejabat itu menolak lagi. Dua langkah lanjutan dipertimbangkan: melaporkan percobaan suap itu, atau cukup menolak dan melupakannya demi menjaga nama baik keluarga. Sikap pejabat yang paling berintegritas adalah…",
    options: [
      "Menolak suap itu dan melaporkan percobaan suap tersebut, karena integritas berarti berpegang pada kejujuran walau godaan datang berulang melalui pihak lain",
      "Menolak suap itu dan menyimpan buktinya sendiri tanpa melapor, agar dapat dipakai bila pengusaha itu mengulanginya",
      "Menerima suap itu karena sudah dua kali ditawarkan",
      "Menolak suap pertama tetapi menerima yang kedua karena melalui keluarga",
      "Meminta pengusaha itu berhenti tanpa melapor agar tidak ribut"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — menolak suap itu dan melaporkan percobaan suap tersebut, karena integritas berarti berpegang pada kejujuran walau godaan datang berulang melalui pihak lain — merupakan wujud integritas yang ditanyakan soal.",
      B: "Salah, karena \"Menolak suap itu dan menyimpan buktinya sendiri tanpa melapor, agar dapat dipakai bila pengusaha itu mengulanginya\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak suap itu dan melaporkan percobaan suap tersebut, karena integritas berarti berpegang pada kejujuran walau godaan datang berulang melalui…\".",
      C: "Salah, karena menerima imbalan yang berkaitan dengan jabatan, padahal gratifikasi sekecil apa pun dilarang.",
      D: "Salah, karena \"Menolak suap pertama tetapi menerima yang kedua karena melalui keluarga\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak suap itu dan melaporkan percobaan suap tersebut, karena integritas berarti berpegang pada kejujuran walau godaan datang berulang melalui…\".",
      E: "Salah, karena \"Meminta pengusaha itu berhenti tanpa melapor agar tidak ribut\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak suap itu dan melaporkan percobaan suap tersebut, karena integritas berarti berpegang pada kejujuran walau godaan datang berulang melalui…\"."
    },
    image: null,
    boss: 3
  },
  {
    id: 219,
    code: "WB3-09",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang ASN menemukan anggaran di unitnya digelembungkan oleh atasannya. Ia mempertimbangkan dua langkah: melaporkan melalui jalur pengaduan, atau menegur atasan secara pribadi dan meminta perbaikan tanpa melapor. Atasannya kemudian menuduhnya tidak loyal karena memilih jalur pengaduan. Penilaian yang tepat adalah…",
    options: [
      "ASN itu tidak loyal karena melaporkan atasannya",
      "ASN itu seharusnya menegur atasan secara pribadi dan tidak melapor, karena masalah internal cukup diselesaikan internal",
      "ASN itu seharusnya diam demi keamanan jabatannya",
      "ASN itu berintegritas karena kesetiaan pada kebenaran lebih utama daripada loyalitas yang menutupi pelanggaran, dan jalur pengaduan adalah cara yang benar",
      "ASN itu seharusnya menyembunyikan temuan itu dari pemeriksa"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"ASN itu tidak loyal karena melaporkan atasannya\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal.",
      B: "Salah, karena \"ASN itu seharusnya menegur atasan secara pribadi dan tidak melapor, karena masalah internal cukup diselesaikan internal\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena \"ASN itu seharusnya diam demi keamanan jabatannya\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal.",
      D: "Benar, karena sikap tersebut — ASN itu berintegritas karena kesetiaan pada kebenaran lebih utama daripada loyalitas yang menutupi pelanggaran, dan jalur pengaduan adalah cara yang benar — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur."
    },
    image: null,
    boss: 3
  },
  {
    id: 220,
    code: "WB3-10",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang pejabat menerima hadiah ulang tahun berupa barang mewah dari rekanan yang sedang mengurus izin di instansinya. Sikap pejabat yang paling berintegritas adalah…",
    options: [
      "Menolak hadiah itu karena berkaitan dengan jabatannya",
      "Menerima hadiah itu karena diberikan dalam rangka ulang tahun",
      "Menerima hadiah itu lalu membagikannya kepada staf",
      "Menerima hadiah itu asalkan nilainya di bawah batas tertentu",
      "Menerima hadiah itu karena rekanan memberikannya dengan tulus"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena seorang pejabat menerima hadiah ulang tahun berupa barang mewah dari rekanan yang sedang mengurus izin di instansinya. Sikap pejabat yang paling berintegritas adalah menolak hadiah itu karena berkaitan dengan jabatannya.",
      B: "Salah, karena jawaban yang benar adalah \"Menolak hadiah itu karena berkaitan dengan jabatannya\"; opsi ini menyatakan \"Menerima hadiah itu karena diberikan dalam rangka ulang tahun\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Menolak hadiah itu karena berkaitan dengan jabatannya\"; opsi ini menyatakan \"Menerima hadiah itu lalu membagikannya kepada staf\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Menolak hadiah itu karena berkaitan dengan jabatannya\"; opsi ini menyatakan \"Menerima hadiah itu asalkan nilainya di bawah batas tertentu\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Menolak hadiah itu karena berkaitan dengan jabatannya\"; opsi ini menyatakan \"Menerima hadiah itu karena rekanan memberikannya dengan tulus\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 3
  },
  {
    id: 221,
    code: "WB3-11",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang ASN diminta menandatangani berita acara serah terima barang yang jumlahnya tidak sesuai. Atasannya berkata selisihnya kecil dan akan diperbaiki kemudian, dan memintanya menandatangani sekarang agar pencairan dana tidak tertunda. ASN itu menolak dan meminta penghitungan ulang. Seorang rekan berkata ASN itu mempersulit pekerjaan. Penilaian yang tepat adalah…",
    options: [
      "Ketidakmampuan ASN itu bekerja sama dengan atasan",
      "Kejujuran dalam jabatan, karena menolak mengesahkan sesuatu yang tidak sesuai fakta walau diperintah atasan dan selisihnya dianggap kecil, serta meminta penghitungan ulang agar kebenaran terjaga",
      "Menandatangani dokumen itu karena selisihnya kecil dan pencairan dana lebih penting",
      "Menandatangani dokumen itu dengan catatan keberatan, agar proyek tetap berjalan dan keberatannya tercatat",
      "Meminta rekan lain yang menandatangani dokumen itu"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Ketidakmampuan ASN itu bekerja sama dengan atasan\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal.",
      B: "Benar, karena sikap tersebut — kejujuran dalam jabatan, karena menolak mengesahkan sesuatu yang tidak sesuai fakta walau diperintah atasan dan selisihnya dianggap kecil, serta meminta penghitungan ulang agar kebenaran terjaga — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena \"Menandatangani dokumen itu karena selisihnya kecil dan pencairan dana lebih penting\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal.",
      D: "Salah, karena \"Menandatangani dokumen itu dengan catatan keberatan, agar proyek tetap berjalan dan keberatannya tercatat\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena \"Meminta rekan lain yang menandatangani dokumen itu\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud integritas yang ditanyakan soal."
    },
    image: null,
    boss: 3
  },
  {
    id: 222,
    code: "WB3-12",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN menerima dana pengganti kegiatan yang jumlahnya lebih besar Rp200.000 dari biaya yang sebenarnya ia keluarkan. Ia baru menyadarinya setelah laporan kegiatan ditutup dan diserahkan. Tidak ada yang mengetahui selisih itu. Tindakan yang paling mencerminkan integritas adalah…",
    options: [
      "Menyimpan selisih itu karena laporan sudah ditutup",
      "Membagikan selisih itu kepada rekan kerja",
      "Menggunakan selisih itu untuk kegiatan berikutnya tanpa laporan",
      "Melaporkan selisih itu kepada bendahara dan mengembalikannya, meski laporan kegiatan sudah ditutup dan harus diperbaiki",
      "Menunggu sampai bendahara menanyakan selisih itu"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Melaporkan selisih itu kepada bendahara dan mengembalikannya, meski laporan kegiatan sudah ditutup dan harus diperbaiki\"; opsi ini menyatakan \"Menyimpan selisih itu karena laporan sudah ditutup\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Melaporkan selisih itu kepada bendahara dan mengembalikannya, meski laporan kegiatan sudah ditutup dan harus diperbaiki\"; opsi ini menyatakan \"Membagikan selisih itu kepada rekan kerja\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Melaporkan selisih itu kepada bendahara dan mengembalikannya, meski laporan kegiatan sudah ditutup dan harus diperbaiki\"; opsi ini menyatakan \"Menggunakan selisih itu untuk kegiatan berikutnya tanpa laporan\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — melaporkan selisih itu kepada bendahara dan mengembalikannya, meski laporan kegiatan sudah ditutup dan harus diperbaiki — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Melaporkan selisih itu kepada bendahara dan mengembalikannya, meski laporan kegiatan sudah ditutup dan harus diperbaiki\"; opsi ini menyatakan \"Menunggu sampai bendahara menanyakan selisih itu\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 3
  },
  {
    id: 223,
    code: "WB3-13",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang ASN menolak melaksanakan perintah atasannya karena perintah itu bertentangan dengan nilai-nilai Pancasila. Sikap ASN tersebut merupakan wujud nilai dasar bela negara, yaitu…",
    options: [
      "Kemampuan awal bela negara",
      "Cinta tanah air",
      "Sadar berbangsa dan bernegara",
      "Rela berkorban untuk bangsa dan negara",
      "Setia pada Pancasila sebagai ideologi negara"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      B: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      C: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      D: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      E: "Benar, karena seorang ASN menolak melaksanakan perintah atasannya karena perintah itu bertentangan dengan nilai-nilai Pancasila. Sikap ASN tersebut merupakan wujud nilai dasar bela negara, yaitu setia pada Pancasila sebagai ideologi negara."
    },
    image: null,
    boss: 3
  },
  {
    id: 224,
    code: "WB3-14",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Komponen cadangan dibentuk dari warga negara yang telah mengikuti pelatihan dasar kemiliteran. Dua warga mengaku sebagai anggota komponen cadangan: satu sudah mengikuti pelatihan dasar kemiliteran, satu lagi belum pernah tetapi aktif dalam kegiatan pramuka. Pernyataan yang benar adalah…",
    options: [
      "Keduanya anggota komponen cadangan karena bela negara hak semua warga",
      "Hanya warga yang sudah mengikuti pelatihan dasar kemiliteran yang dapat menjadi komponen cadangan; kegiatan pramuka bukan syaratnya",
      "Komponen cadangan hanya berasal dari kalangan militer aktif",
      "Warga yang aktif pramuka dapat menjadi komponen cadangan karena pramuka melatih kedisiplinan",
      "Komponen cadangan dibentuk dari pegawai negeri sipil saja"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Keduanya anggota komponen cadangan karena bela negara hak semua warga\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Hanya warga yang sudah mengikuti pelatihan dasar kemiliteran yang dapat menjadi komponen cadangan; kegiatan pramuka bukan syaratnya\".",
      B: "Benar, karena sikap tersebut — hanya warga yang sudah mengikuti pelatihan dasar kemiliteran yang dapat menjadi komponen cadangan; kegiatan pramuka bukan syaratnya — merupakan wujud bela negara yang ditanyakan soal.",
      C: "Salah, karena \"Komponen cadangan hanya berasal dari kalangan militer aktif\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Hanya warga yang sudah mengikuti pelatihan dasar kemiliteran yang dapat menjadi komponen cadangan; kegiatan pramuka bukan syaratnya\".",
      D: "Salah, karena \"Warga yang aktif pramuka dapat menjadi komponen cadangan karena pramuka melatih kedisiplinan\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Hanya warga yang sudah mengikuti pelatihan dasar kemiliteran yang dapat menjadi komponen cadangan; kegiatan pramuka bukan syaratnya\".",
      E: "Salah, karena \"Komponen cadangan dibentuk dari pegawai negeri sipil saja\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Hanya warga yang sudah mengikuti pelatihan dasar kemiliteran yang dapat menjadi komponen cadangan; kegiatan pramuka bukan syaratnya\"."
    },
    image: null,
    boss: 3
  },
  {
    id: 225,
    code: "WB3-15",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang dokter hewan di daerah terpencil menemukan wabah penyakit ternak yang mengancam mata pencaharian ribuan peternak. Ia bekerja tanpa bayaran tambahan selama berbulan-bulan, melatih peternak mengenali gejala dini, dan melaporkan wabah itu agar pemerintah dapat bertindak. Tindakan dokter hewan itu merupakan bela negara karena…",
    options: [
      "Meningkatkan penghasilannya sebagai dokter hewan",
      "Mendapatkan proyek dari pemerintah daerah",
      "Mengabdikan keahlian profesinya untuk ketahanan pangan dan kesejahteraan bangsa, termasuk saat tugas itu tidak dibayar tambahan",
      "Membuktikan obat wabah itu lebih baik dari obat lain",
      "Menjaga kesehatan ternak di daerahnya saja, tanpa perlu melaporkan wabah itu ke pemerintah"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena motif keuntungan materi pribadi, padahal bela negara yang ditanyakan dilakukan demi kepentingan bangsa.",
      B: "Salah, karena \"Mendapatkan proyek dari pemerintah daerah\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengabdikan keahlian profesinya untuk ketahanan pangan dan kesejahteraan bangsa, termasuk saat tugas itu tidak dibayar tambahan\".",
      C: "Benar, karena sikap tersebut — mengabdikan keahlian profesinya untuk ketahanan pangan dan kesejahteraan bangsa, termasuk saat tugas itu tidak dibayar tambahan — merupakan wujud bela negara yang ditanyakan soal.",
      D: "Salah, karena \"Membuktikan obat wabah itu lebih baik dari obat lain\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengabdikan keahlian profesinya untuk ketahanan pangan dan kesejahteraan bangsa, termasuk saat tugas itu tidak dibayar tambahan\".",
      E: "Salah, karena \"Menjaga kesehatan ternak di daerahnya saja, tanpa perlu melaporkan wabah itu ke pemerintah\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengabdikan keahlian profesinya untuk ketahanan pangan dan kesejahteraan bangsa, termasuk saat tugas itu tidak dibayar tambahan\"."
    },
    image: null,
    boss: 3
  },
  {
    id: 226,
    code: "WB3-16",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang warga negara menghormati perbedaan suku dan agama, tidak menyebarkan ujaran kebencian, dan aktif menjaga kerukunan di lingkungannya. Sikap warga tersebut merupakan wujud nilai dasar bela negara, yaitu…",
    options: [
      "Kemampuan awal bela negara",
      "Cinta tanah air",
      "Sadar berbangsa dan bernegara",
      "Rela berkorban untuk bangsa dan negara",
      "Setia pada Pancasila sebagai ideologi negara"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\".",
      B: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\".",
      C: "Benar, karena seorang warga negara menghormati perbedaan suku dan agama, tidak menyebarkan ujaran kebencian, dan aktif menjaga kerukunan di lingkungannya. Sikap warga tersebut merupakan wujud nilai dasar bela negara, yaitu sadar berbangsa dan bernegara.",
      D: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\".",
      E: "Salah, karena \"Setia pada Pancasila sebagai ideologi negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\"."
    },
    image: null,
    boss: 3
  },
  {
    id: 227,
    code: "WB3-17",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Seorang guru mengajar di daerah terpencil. Ia juga aktif melatih pramuka dan mengajak muridnya menjaga kebersihan sungai. Jika ditanya bentuk pengabdian sesuai profesi, jawaban yang paling tepat adalah…",
    options: [
      "Mengajar dengan sungguh-sungguh di daerah terpencil sekaligus menanamkan nilai bela negara melalui kegiatan pramuka dan kepedulian lingkungan",
      "Menjadi anggota partai politik",
      "Membuka usaha sampingan di luar jam mengajar",
      "Menolak ditempatkan di daerah terpencil",
      "Mengajar hanya di sekolah favorit di kota besar"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — mengajar dengan sungguh-sungguh di daerah terpencil sekaligus menanamkan nilai bela negara melalui kegiatan pramuka dan kepedulian lingkungan — merupakan wujud bela negara yang ditanyakan soal.",
      B: "Salah, karena \"Menjadi anggota partai politik\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud bela negara yang ditanyakan soal.",
      C: "Salah, karena \"Membuka usaha sampingan di luar jam mengajar\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud bela negara yang ditanyakan soal.",
      D: "Salah, karena \"Menolak ditempatkan di daerah terpencil\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud bela negara yang ditanyakan soal.",
      E: "Salah, karena \"Mengajar hanya di sekolah favorit di kota besar\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud bela negara yang ditanyakan soal."
    },
    image: null,
    boss: 3
  },
  {
    id: 228,
    code: "WB3-18",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang pemuda menjadi relawan pemadam kebakaran hutan. Saat api mendekati permukiman, ia memilih bertahan memadamkan api bersama warga meskipun asap tebal membahayakan kesehatannya. Tindakan itu mencerminkan nilai bela negara…",
    options: [
      "Kemampuan awal bela negara",
      "Sadar berbangsa dan bernegara",
      "Setia pada Pancasila sebagai ideologi negara",
      "Rela berkorban untuk bangsa dan negara",
      "Cinta tanah air"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Rela berkorban untuk bangsa dan negara\"; opsi ini menyatakan \"Kemampuan awal bela negara\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Rela berkorban untuk bangsa dan negara\"; opsi ini menyatakan \"Sadar berbangsa dan bernegara\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Rela berkorban untuk bangsa dan negara\"; opsi ini menyatakan \"Setia pada Pancasila sebagai ideologi negara\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — rela berkorban untuk bangsa dan negara — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      E: "Salah, karena jawaban yang benar adalah \"Rela berkorban untuk bangsa dan negara\"; opsi ini menyatakan \"Cinta tanah air\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 3
  },
  {
    id: 229,
    code: "WB3-19",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Seorang warga membantu fakir miskin karena merasa iba dan ingin meringankan penderitaannya sebagai sesama manusia. Sikap warga tersebut lebih menekankan pengamalan Pancasila sila…",
    options: [
      "Pertama",
      "Ketiga",
      "Kedua",
      "Keempat",
      "Kelima"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena ini sila ke-1 (Ketuhanan Yang Maha Esa), bukan sila ke-2 (Kemanusiaan yang Adil dan Beradab) yang ditanyakan soal.",
      B: "Salah, karena ini sila ke-3 (Persatuan Indonesia), bukan sila ke-2 (Kemanusiaan yang Adil dan Beradab) yang ditanyakan soal.",
      C: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-2 (Kemanusiaan yang Adil dan Beradab).",
      D: "Salah, karena ini sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan), bukan sila ke-2 (Kemanusiaan yang Adil dan Beradab) yang ditanyakan soal.",
      E: "Salah, karena ini sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia), bukan sila ke-2 (Kemanusiaan yang Adil dan Beradab) yang ditanyakan soal."
    },
    image: null,
    boss: 3
  },
  {
    id: 230,
    code: "WB3-20",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD 1945, sedangkan Mahkamah Agung berwenang menguji peraturan di bawah undang-undang. Sebuah peraturan menteri diduga bertentangan dengan undang-undang. Lembaga yang berwenang mengujinya adalah…",
    options: [
      "Mahkamah Konstitusi, karena semua peraturan diuji di sana",
      "Komisi Yudisial, karena mengawasi hakim",
      "DPR, karena DPR yang membentuk undang-undang",
      "MPR, karena MPR mengubah UUD 1945",
      "Mahkamah Agung, karena peraturan menteri berada di bawah undang-undang"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Mahkamah Agung, karena peraturan menteri berada di bawah undang-undang\"; opsi ini menyatakan \"Mahkamah Konstitusi, karena semua peraturan diuji di sana\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Mahkamah Agung, karena peraturan menteri berada di bawah undang-undang\"; opsi ini menyatakan \"Komisi Yudisial, karena mengawasi hakim\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Mahkamah Agung, karena peraturan menteri berada di bawah undang-undang\"; opsi ini menyatakan \"DPR, karena DPR yang membentuk undang-undang\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Mahkamah Agung, karena peraturan menteri berada di bawah undang-undang\"; opsi ini menyatakan \"MPR, karena MPR mengubah UUD 1945\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap tersebut — mahkamah Agung, karena peraturan menteri berada di bawah undang-undang — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal."
    },
    image: null,
    boss: 3
  },
  {
    id: 231,
    code: "WB3-21",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Dalam sistem checks and balances, DPR mengawasi pemerintah. Seorang siswa bertanya mengapa DPR tidak boleh menjalankan sendiri program pemerintah yang diawasinya, padahal DPR yang menyetujui anggarannya. Penjelasan yang benar adalah…",
    options: [
      "Karena DPR tidak memiliki anggaran untuk program pemerintah",
      "Karena program pemerintah hanya boleh dijalankan oleh presiden",
      "Karena anggota DPR tidak memiliki keahlian teknis",
      "Karena fungsi pengawasan berbeda dengan fungsi pelaksanaan; DPR mengawasi, sedangkan pemerintah melaksanakan undang-undang, dan bila DPR melaksanakan sendiri maka tidak ada yang mengawasinya",
      "Karena DPR hanya bertugas membentuk undang-undang"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Karena DPR tidak memiliki anggaran untuk program pemerintah\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      B: "Salah, karena \"Karena program pemerintah hanya boleh dijalankan oleh presiden\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      C: "Salah, karena \"Karena anggota DPR tidak memiliki keahlian teknis\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      D: "Benar, karena sikap tersebut — karena fungsi pengawasan berbeda dengan fungsi pelaksanaan; DPR mengawasi, sedangkan pemerintah melaksanakan undang-undang, dan bila DPR melaksanakan sendiri maka tidak ada yang mengawasinya — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      E: "Salah, karena \"Karena DPR hanya bertugas membentuk undang-undang\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal."
    },
    image: null,
    boss: 3
  },
  {
    id: 232,
    code: "WB3-22",
    cat: "Empat Konsensus Kebangsaan",
    type: "NKRI",
    q: "Pemberian otonomi kepada daerah bertujuan…",
    options: [
      "Mengubah Indonesia menjadi negara federal",
      "Menghapus kekuasaan pemerintah pusat",
      "Mempercepat kesejahteraan masyarakat daerah dalam bingkai NKRI",
      "Memberikan kemerdekaan penuh kepada setiap daerah",
      "Membatasi pembangunan hanya di daerah tertentu"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Mempercepat kesejahteraan masyarakat daerah dalam bingkai NKRI\"; opsi ini menyatakan \"Mengubah Indonesia menjadi negara federal\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Mempercepat kesejahteraan masyarakat daerah dalam bingkai NKRI\"; opsi ini menyatakan \"Menghapus kekuasaan pemerintah pusat\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — mempercepat kesejahteraan masyarakat daerah dalam bingkai NKRI — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      D: "Salah, karena jawaban yang benar adalah \"Mempercepat kesejahteraan masyarakat daerah dalam bingkai NKRI\"; opsi ini menyatakan \"Memberikan kemerdekaan penuh kepada setiap daerah\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Mempercepat kesejahteraan masyarakat daerah dalam bingkai NKRI\"; opsi ini menyatakan \"Membatasi pembangunan hanya di daerah tertentu\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 3
  },
  {
    id: 233,
    code: "WB3-23",
    cat: "Empat Konsensus Kebangsaan",
    type: "Bhinneka Tunggal Ika",
    q: "Dua kelompok agama berbeda pendapat tentang penggunaan balai desa. Kelompok mayoritas mengusulkan pemungutan suara karena yakin akan menang, sedangkan ketua RT mengusulkan jadwal bergilir dan musyawarah bersama. Usulan ketua RT paling sesuai dengan semangat Bhinneka Tunggal Ika karena…",
    options: [
      "Memaksakan pendapat kelompok mayoritas",
      "Berdialog dan mencari titik temu dengan menghormati perbedaan, bukan memutuskan sepihak lewat suara terbanyak",
      "Menghindari pertemuan antar kelompok",
      "Menyerahkan penyelesaian kepada kelompok yang paling kuat",
      "Membiarkan perbedaan itu menjadi permusuhan"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Berdialog dan mencari titik temu dengan menghormati perbedaan, bukan memutuskan sepihak lewat suara terbanyak\"; opsi ini menyatakan \"Memaksakan pendapat kelompok mayoritas\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — berdialog dan mencari titik temu dengan menghormati perbedaan, bukan memutuskan sepihak lewat suara terbanyak — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      C: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh.",
      D: "Salah, karena jawaban yang benar adalah \"Berdialog dan mencari titik temu dengan menghormati perbedaan, bukan memutuskan sepihak lewat suara terbanyak\"; opsi ini menyatakan \"Menyerahkan penyelesaian kepada kelompok yang paling kuat\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur."
    },
    image: null,
    boss: 3
  },
  {
    id: 234,
    code: "WB3-24",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Dua pernyataan tentang Pancasila: (1) Pancasila menjadi sumber segala sumber hukum negara; (2) Pancasila menjadi cita-cita dan pedoman penyelenggaraan negara. Seorang siswa menyimpulkan pernyataan (1) menunjukkan Pancasila sebagai dasar negara, sedangkan pernyataan (2) menunjukkan Pancasila sebagai ideologi negara. Kesimpulan siswa itu…",
    options: [
      "Salah, karena keduanya menunjukkan Pancasila sebagai dasar negara",
      "Salah, karena keduanya menunjukkan Pancasila sebagai ideologi negara",
      "Salah, karena Pancasila tidak dapat menjadi keduanya sekaligus",
      "Benar sebagian, karena pernyataan (1) menunjukkan ideologi negara",
      "Benar, karena dasar negara berkaitan dengan kedudukan hukumnya, sedangkan ideologi negara berkaitan dengan cita-cita dan pedomannya"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena pernyataan \"keduanya menunjukkan Pancasila sebagai dasar negara\" keliru; pernyataan ini tepat: dasar negara berkaitan dengan kedudukan hukumnya, sedangkan ideologi negara berkaitan dengan cita-cita dan pedomannya.",
      B: "Salah, karena pernyataan \"keduanya menunjukkan Pancasila sebagai ideologi negara\" keliru; pernyataan ini tepat: dasar negara berkaitan dengan kedudukan hukumnya, sedangkan ideologi negara berkaitan dengan cita-cita dan pedomannya.",
      C: "Salah, karena pernyataan \"Pancasila tidak dapat menjadi keduanya sekaligus\" keliru; pernyataan ini tepat: dasar negara berkaitan dengan kedudukan hukumnya, sedangkan ideologi negara berkaitan dengan cita-cita dan pedomannya.",
      D: "Pernyataan ini tidak benar: dasar negara berkaitan dengan kedudukan hukumnya, sedangkan ideologi negara berkaitan dengan cita-cita dan pedomannya.",
      E: "Benar, pernyataan ini tepat: dasar negara berkaitan dengan kedudukan hukumnya, sedangkan ideologi negara berkaitan dengan cita-cita dan pedomannya."
    },
    image: null,
    boss: 3
  },
  {
    id: 235,
    code: "WB3-25",
    cat: "Bahasa Indonesia",
    type: "Kata baku",
    q: "Perhatikan kalimat: 'Jadwal kegiatan ini sudah ditetapkan dan tidak dapat dirubah, karena semua fihak sudah menyetujuinya.' Kata-kata yang penulisannya belum baku adalah…",
    options: [
      "dirubah dan fihak — seharusnya 'diubah' dan 'pihak'",
      "jadwal dan kegiatan — seharusnya 'jadual dan aktivitas'",
      "ditetapkan dan menyetujui — seharusnya 'ditentukan dan setuju'",
      "semua dan sudah — seharusnya 'seluruh dan telah'",
      "ini dan karena — seharusnya 'tersebut dan sebab'"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena perhatikan kalimat: 'Jadwal kegiatan ini sudah ditetapkan dan tidak dapat dirubah, karena semua fihak sudah menyetujuinya.' Kata-kata yang penulisannya belum baku adalah dirubah dan fihak — seharusnya 'diubah' dan 'pihak'.",
      B: "Salah, karena jawaban yang benar adalah \"dirubah dan fihak — seharusnya 'diubah' dan 'pihak'\"; opsi ini menyatakan \"jadwal dan kegiatan — seharusnya 'jadual dan aktivitas'\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"dirubah dan fihak — seharusnya 'diubah' dan 'pihak'\"; opsi ini menyatakan \"ditetapkan dan menyetujui — seharusnya 'ditentukan dan setuju'\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"dirubah dan fihak — seharusnya 'diubah' dan 'pihak'\"; opsi ini menyatakan \"semua dan sudah — seharusnya 'seluruh dan telah'\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"dirubah dan fihak — seharusnya 'diubah' dan 'pihak'\"; opsi ini menyatakan \"ini dan karena — seharusnya 'tersebut dan sebab'\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 3
  },
  {
    id: 236,
    code: "WB3-26",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Penulisan kata 'ke mana' yang benar terdapat pada kalimat…",
    options: [
      "Kemana kamu akan pergi?",
      "Ke mana kamu akan pergi?",
      "Kamu akan pergi kemana?",
      "Kemana kamu akan pergi",
      "Kamu akan pergi ke mana"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Ke mana kamu akan pergi?\"; opsi ini menyatakan \"Kemana kamu akan pergi?\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena penulisan kata 'ke mana' yang benar terdapat pada kalimat ke mana kamu akan pergi.",
      C: "Salah, karena jawaban yang benar adalah \"Ke mana kamu akan pergi?\"; opsi ini menyatakan \"Kamu akan pergi kemana?\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Ke mana kamu akan pergi?\"; opsi ini menyatakan \"Kemana kamu akan pergi\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Ke mana kamu akan pergi?\"; opsi ini menyatakan \"Kamu akan pergi ke mana\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 3
  },
  {
    id: 237,
    code: "WB3-27",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Bendungan kecil di desa itu dibangun secara gotong royong oleh warga dari berbagai dusun. Air bendungan itu mengairi sawah-sawah warga sehingga panen meningkat dua kali lipat. Kini, bendungan itu dirawat bersama dan menjadi kebanggaan desa.' Seorang siswa menyimpulkan bendungan itu dibangun pemerintah dan panen meningkat tiga kali lipat. Kesimpulan siswa itu…",
    options: [
      "Benar, karena bendungan itu mengairi sawah warga",
      "Salah, karena bendungan itu dibangun warga secara gotong royong dan panen meningkat dua kali lipat, bukan tiga kali lipat",
      "Benar sebagian, karena bendungan itu memang dibangun pemerintah",
      "Salah, karena bendungan itu tidak dirawat warga",
      "Benar sebagian, karena panen memang meningkat tiga kali lipat"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena kesimpulan \"Benar, karena bendungan itu mengairi sawah warga\" keliru: bendungan itu memang mengairi sawah, tetapi kesimpulan siswa (dibangun pemerintah dan panen meningkat tiga kali lipat) salah — bendungan dibangun warga secara gotong royong dan panen meningkat dua kali lipat.",
      B: "Benar, pernyataan ini tepat: bendungan itu dibangun warga secara gotong royong dan panen meningkat dua kali lipat, bukan tiga kali lipat.",
      C: "Salah, karena kesimpulan \"Benar sebagian, karena bendungan itu memang dibangun pemerintah\" keliru: bendungan itu tidak dibangun pemerintah, melainkan dibangun warga secara gotong royong.",
      D: "Pernyataan ini keliru: bendungan itu dibangun warga secara gotong royong dan panen meningkat dua kali lipat, bukan tiga kali lipat.",
      E: "Salah, karena kesimpulan \"Benar sebagian, karena panen memang meningkat tiga kali lipat\" keliru: panen meningkat dua kali lipat, bukan tiga kali lipat."
    },
    image: null,
    boss: 3
  },
  {
    id: 238,
    code: "WB3-28",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Perhatikan kalimat: 'Tanggungjawab menjaga kebersihan lingkungan adalah tugas kita bersama.' Kesalahan ejaan pada kalimat tersebut dan perbaikannya yang tepat adalah…",
    options: [
      "Tidak ada kesalahan, kalimat sudah benar",
      "'Tanggungjawab' seharusnya 'tanggung-jawab'",
      "'kebersihan' seharusnya 'ke-bersihan'",
      "'bersama' seharusnya 'ber-sama'",
      "'Tanggungjawab' seharusnya ditulis terpisah: 'tanggung jawab'"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"'Tanggungjawab' seharusnya ditulis terpisah: 'tanggung jawab'\"; opsi ini menyatakan \"Tidak ada kesalahan, kalimat sudah benar\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"'Tanggungjawab' seharusnya ditulis terpisah: 'tanggung jawab'\"; opsi ini menyatakan \"'Tanggungjawab' seharusnya 'tanggung-jawab'\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"'Tanggungjawab' seharusnya ditulis terpisah: 'tanggung jawab'\"; opsi ini menyatakan \"'kebersihan' seharusnya 'ke-bersihan'\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"'Tanggungjawab' seharusnya ditulis terpisah: 'tanggung jawab'\"; opsi ini menyatakan \"'bersama' seharusnya 'ber-sama'\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap tersebut — 'Tanggungjawab' seharusnya ditulis terpisah: 'tanggung jawab' — merupakan wujud nilai yang ditanyakan soal."
    },
    image: null,
    boss: 3
  },
  {
    id: 239,
    code: "WB3-29",
    cat: "Bahasa Indonesia",
    type: "Kedudukan bahasa negara",
    q: "Sebuah instansi menerbitkan surat resmi dalam bahasa asing dengan alasan mitra kerjanya orang asing, sementara peraturan mewajibkan bahasa Indonesia dalam dokumen resmi negara. Seorang staf mengusulkan surat itu tetap memakai bahasa Indonesia dan melampirkan terjemahan bahasa asing. Usulan staf itu tepat karena…",
    options: [
      "Bahasa Indonesia berkedudukan sebagai bahasa negara yang wajib dipakai dalam dokumen resmi, sedangkan bahasa asing hanya dapat dipakai sebagai lampiran terjemahan",
      "Bahasa asing dilarang dipakai dalam bentuk apa pun di Indonesia",
      "Mitra asing wajib belajar bahasa Indonesia sebelum bekerja sama",
      "Surat resmi harus memakai dua bahasa secara bersamaan dalam satu naskah",
      "Bahasa Indonesia hanya wajib dipakai dalam sidang kenegaraan"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — bahasa Indonesia berkedudukan sebagai bahasa negara yang wajib dipakai dalam dokumen resmi, sedangkan bahasa asing hanya dapat dipakai sebagai lampiran terjemahan — merupakan wujud nilai yang ditanyakan soal.",
      B: "Salah, karena \"Bahasa asing dilarang dipakai dalam bentuk apa pun di Indonesia\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud nilai yang ditanyakan soal.",
      C: "Salah, karena \"Mitra asing wajib belajar bahasa Indonesia sebelum bekerja sama\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud nilai yang ditanyakan soal.",
      D: "Salah, karena \"Surat resmi harus memakai dua bahasa secara bersamaan dalam satu naskah\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud nilai yang ditanyakan soal.",
      E: "Salah, karena \"Bahasa Indonesia hanya wajib dipakai dalam sidang kenegaraan\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud nilai yang ditanyakan soal."
    },
    image: null,
    boss: 3
  },
  {
    id: 240,
    code: "WB3-30",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Perhatikan kalimat: 'Demi untuk kepentingan bersama, kita harus bekerja sama dan bergotong royong.' Kalimat yang paling efektif sebagai perbaikan kalimat tersebut adalah…",
    options: [
      "Demi untuk kepentingan bersama, kita harus bekerja sama dan bergotong royong.",
      "Kita harus bekerja sama demi untuk kepentingan bersama dan bergotong royong.",
      "Demi untuk kepentingan bersama kita harus bekerja sama.",
      "Adalah merupakan tugas kita bekerja sama demi untuk kepentingan bersama.",
      "Kita harus bekerja sama demi kepentingan bersama."
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Kita harus bekerja sama demi kepentingan bersama.\"; opsi ini menyatakan \"Demi untuk kepentingan bersama, kita harus bekerja sama dan bergotong royong.\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Kita harus bekerja sama demi kepentingan bersama.\"; opsi ini menyatakan \"Kita harus bekerja sama demi untuk kepentingan bersama dan bergotong royong.\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Kita harus bekerja sama demi kepentingan bersama.\"; opsi ini menyatakan \"Demi untuk kepentingan bersama kita harus bekerja sama.\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Kita harus bekerja sama demi kepentingan bersama.\"; opsi ini menyatakan \"Adalah merupakan tugas kita bekerja sama demi untuk kepentingan bersama.\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena perhatikan kalimat: 'Demi untuk kepentingan bersama, kita harus bekerja sama dan bergotong royong.' Kalimat yang paling efektif sebagai perbaikan kalimat tersebut adalah kita harus bekerja sama demi kepentingan bersama."
    },
    image: null,
    boss: 3
  },
  {
    id: 241,
    code: "WB4-01",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang ASN mendapat tawaran beasiswa luar negeri dengan syarat tidak boleh kembali bekerja di Indonesia selama sepuluh tahun. Di sisi lain, ia memimpin program pengentasan kemiskinan yang baru berjalan dua tahun dan belum mandiri. Jika ia menerima beasiswa itu, programnya akan berhenti. Dua alasan dikemukakan untuk menolak beasiswa itu: (1) programnya akan berhenti bila ia pergi; (2) pengabdian kepada bangsa lebih utama daripada keuntungan pribadi. Seorang rekan berpendapat alasan (1) saja sudah cukup, sedangkan alasan (2) hanya slogan. Pernyataan yang benar tentang kedua alasan itu adalah…",
    options: [
      "Hanya alasan (1) yang benar, karena alasan (2) tidak dapat diukur dan hanya slogan",
      "Keduanya benar, dan alasan (2) yang menentukan karena program yang berhenti hanyalah akibat dari meninggalkan pengabdian demi keuntungan pribadi",
      "Hanya alasan (2) yang benar, karena program dapat diserahkan kepada siapa saja",
      "Keduanya salah, karena beasiswa luar negeri selalu lebih bermanfaat bagi bangsa",
      "Keduanya benar, tetapi alasan (1) yang menentukan karena program lebih penting daripada prinsip pengabdian"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Hanya alasan (1) yang benar, karena alasan (2) tidak dapat diukur dan hanya slogan\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Keduanya benar, dan alasan (2) yang menentukan karena program yang berhenti hanyalah akibat dari meninggalkan pengabdian demi keuntungan pribadi\".",
      B: "Benar, karena sikap tersebut — keduanya benar, dan alasan (2) yang menentukan karena program yang berhenti hanyalah akibat dari meninggalkan pengabdian demi keuntungan pribadi — merupakan wujud nasionalisme yang ditanyakan soal.",
      C: "Salah, karena \"Hanya alasan (2) yang benar, karena program dapat diserahkan kepada siapa saja\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Keduanya benar, dan alasan (2) yang menentukan karena program yang berhenti hanyalah akibat dari meninggalkan pengabdian demi keuntungan pribadi\".",
      D: "Salah, karena \"Keduanya salah, karena beasiswa luar negeri selalu lebih bermanfaat bagi bangsa\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Keduanya benar, dan alasan (2) yang menentukan karena program yang berhenti hanyalah akibat dari meninggalkan pengabdian demi keuntungan pribadi\".",
      E: "Salah, karena \"Keduanya benar, tetapi alasan (1) yang menentukan karena program lebih penting daripada prinsip pengabdian\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Keduanya benar, dan alasan (2) yang menentukan karena program yang berhenti hanyalah akibat dari meninggalkan pengabdian demi keuntungan pribadi\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 242,
    code: "WB4-02",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Sidang pertama BPUPKI membahas dasar negara. Seorang siswa menyimpulkan bahwa sidang itu juga memproklamasikan kemerdekaan, memilih presiden pertama, dan membentuk PPKI, karena ketiganya melibatkan tokoh yang sama pada tahun yang sama. Tiga kesalahan dalam kesimpulan itu adalah…",
    options: [
      "Sidang BPUPKI hanya membahas pembentukan tentara nasional",
      "Sidang BPUPKI hanya dihadiri oleh anggota PPKI",
      "Sidang BPUPKI tidak pernah membahas dasar negara",
      "Sidang BPUPKI dipimpin oleh Soekarno sebagai presiden",
      "Proklamasi dibacakan Soekarno-Hatta atas nama bangsa Indonesia, presiden pertama dipilih PPKI pada 18 Agustus 1945, dan PPKI dibentuk setelah BPUPKI dibubarkan — ketiganya bukan keputusan sidang BPUPKI"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Sidang BPUPKI hanya membahas pembentukan tentara nasional\" tidak sesuai dengan fakta yang ditanyakan soal; soekarno adalah proklamator dan Presiden pertama RI serta penggagas Pancasila pada 1 Juni 1945.",
      B: "Salah, karena \"Sidang BPUPKI hanya dihadiri oleh anggota PPKI\" tidak sesuai dengan fakta yang ditanyakan soal; soekarno adalah proklamator dan Presiden pertama RI serta penggagas Pancasila pada 1 Juni 1945.",
      C: "Salah, karena \"Sidang BPUPKI tidak pernah membahas dasar negara\" tidak sesuai dengan fakta yang ditanyakan soal; soekarno adalah proklamator dan Presiden pertama RI serta penggagas Pancasila pada 1 Juni 1945.",
      D: "Salah, karena \"Sidang BPUPKI dipimpin oleh Soekarno sebagai presiden\" tidak sesuai dengan fakta yang ditanyakan soal; soekarno adalah proklamator dan Presiden pertama RI serta penggagas Pancasila pada 1 Juni 1945.",
      E: "Benar, karena Soekarno adalah proklamator dan Presiden pertama RI serta penggagas Pancasila pada 1 Juni 1945."
    },
    image: null,
    boss: 4
  },
  {
    id: 243,
    code: "WB4-03",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Seorang konten kreator Indonesia meniru budaya asing tanpa adaptasi dan menampilkan budaya Indonesia sebagai budaya yang ketinggalan zaman. Konten itu viral dan banyak ditonton. Sikap kritis generasi muda yang paling mencerminkan nasionalisme adalah…",
    options: [
      "Mengikuti konten kreator itu karena budaya asing lebih menarik",
      "Menertawakan budaya Indonesia bersama konten kreator itu",
      "Mengapresiasi dan mempromosikan budaya Indonesia dengan bangga serta menunjukkan keunggulannya di ruang digital, tanpa membalas dengan ujaran kebencian",
      "Mengabaikan konten itu karena tidak berpengaruh pada kehidupan",
      "Menyerang konten kreator itu dengan ujaran kebencian"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Mengikuti konten kreator itu karena budaya asing lebih menarik\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengapresiasi dan mempromosikan budaya Indonesia dengan bangga serta menunjukkan keunggulannya di ruang digital, tanpa membalas dengan ujaran…\".",
      B: "Salah, karena \"Menertawakan budaya Indonesia bersama konten kreator itu\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengapresiasi dan mempromosikan budaya Indonesia dengan bangga serta menunjukkan keunggulannya di ruang digital, tanpa membalas dengan ujaran…\".",
      C: "Benar, karena sikap tersebut — mengapresiasi dan mempromosikan budaya Indonesia dengan bangga serta menunjukkan keunggulannya di ruang digital, tanpa membalas dengan ujaran kebencian — merupakan wujud nasionalisme yang ditanyakan soal.",
      D: "Salah, karena mengabaikan masalah tanpa peduli dampaknya bukan sikap bela negara; berita harus diperiksa kebenarannya dan tidak disebarkan bila belum terverifikasi.",
      E: "Salah, karena \"Menyerang konten kreator itu dengan ujaran kebencian\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengapresiasi dan mempromosikan budaya Indonesia dengan bangga serta menunjukkan keunggulannya di ruang digital, tanpa membalas dengan ujaran…\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 244,
    code: "WB4-04",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Sebuah perusahaan asing menawar perusahaan pengolahan air bersih milik pengusaha Indonesia dengan harga tiga kali lipat. Perusahaan itu sedang merugi, tetapi mengelola sumber air bagi 20.000 warga. Perusahaan asing itu juga berjanji mempertahankan harga air selama lima tahun. Pengusaha itu menolak tawaran tersebut dan memilih mencari pinjaman untuk menyehatkan perusahaannya. Penolakan itu mencerminkan nasionalisme karena…",
    options: [
      "Pengusaha itu tidak memahami peluang bisnis",
      "Pengusaha itu mencari tawaran yang lebih besar",
      "Pengusaha itu tidak mampu mengelola keuangan perusahaan",
      "Mempertahankan aset penting bagi hajat hidup warga di atas keuntungan sesaat dan janji yang tidak terjamin, meski perusahaan sedang merugi",
      "Pengusaha itu tidak memahami pasar global"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Pengusaha itu tidak memahami peluang bisnis\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mempertahankan aset penting bagi hajat hidup warga di atas keuntungan sesaat dan janji yang tidak terjamin, meski perusahaan sedang merugi\".",
      B: "Salah, karena \"Pengusaha itu mencari tawaran yang lebih besar\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mempertahankan aset penting bagi hajat hidup warga di atas keuntungan sesaat dan janji yang tidak terjamin, meski perusahaan sedang merugi\".",
      C: "Salah, karena \"Pengusaha itu tidak mampu mengelola keuangan perusahaan\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mempertahankan aset penting bagi hajat hidup warga di atas keuntungan sesaat dan janji yang tidak terjamin, meski perusahaan sedang merugi\".",
      D: "Benar, karena sikap tersebut — mempertahankan aset penting bagi hajat hidup warga di atas keuntungan sesaat dan janji yang tidak terjamin, meski perusahaan sedang merugi — merupakan wujud nasionalisme yang ditanyakan soal.",
      E: "Salah, karena \"Pengusaha itu tidak memahami pasar global\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mempertahankan aset penting bagi hajat hidup warga di atas keuntungan sesaat dan janji yang tidak terjamin, meski perusahaan sedang merugi\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 245,
    code: "WB4-05",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Perjanjian Linggarjati (1946) mengakui RI secara de facto atas Jawa, Madura, dan Sumatra. Perjanjian Renville (1948) wilayahnya lebih sempit. Seorang siswa mengaitkannya dengan Perjanjian Roem-Royen (1949) dan menyimpulkan ketiganya sama-sama perjanjian pengakuan wilayah. Pernyataan yang benar tentang ketiganya adalah…",
    options: [
      "Linggarjati dan Renville mengakui wilayah yang sama, Roem-Royen tidak mengakui wilayah mana pun",
      "Linggarjati mengakui Jawa, Madura, dan Sumatra; Renville hanya Jawa Tengah, Yogyakarta, dan Sumatra; Roem-Royen memulihkan pemerintahan RI ke Yogyakarta tanpa pengakuan wilayah baru",
      "Ketiganya mengakui seluruh wilayah Indonesia",
      "Linggarjati mengakui Jawa dan Madura saja, Renville mengakui Sumatra, Roem-Royen mengakui Kalimantan",
      "Linggarjati tidak mengakui wilayah mana pun, Renville mengakui Jawa, Roem-Royen mengakui Sumatra"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Linggarjati dan Renville mengakui wilayah yang sama, Roem-Royen tidak mengakui wilayah mana pun\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Linggarjati mengakui Jawa, Madura, dan Sumatra; Renville hanya Jawa Tengah, Yogyakarta, dan Sumatra; Roem-Royen memulihkan pemerintahan RI ke…\".",
      B: "Benar, karena sikap tersebut — linggarjati mengakui Jawa, Madura, dan Sumatra; Renville hanya Jawa Tengah, Yogyakarta, dan Sumatra; Roem-Royen memulihkan pemerintahan RI ke Yogyakarta tanpa pengakuan wilayah baru — merupakan wujud nasionalisme yang ditanyakan soal.",
      C: "Salah, karena \"Ketiganya mengakui seluruh wilayah Indonesia\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Linggarjati mengakui Jawa, Madura, dan Sumatra; Renville hanya Jawa Tengah, Yogyakarta, dan Sumatra; Roem-Royen memulihkan pemerintahan RI ke…\".",
      D: "Salah, karena \"Linggarjati mengakui Jawa dan Madura saja, Renville mengakui Sumatra, Roem-Royen mengakui Kalimantan\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Linggarjati mengakui Jawa, Madura, dan Sumatra; Renville hanya Jawa Tengah, Yogyakarta, dan Sumatra; Roem-Royen memulihkan pemerintahan RI ke…\".",
      E: "Salah, karena \"Linggarjati tidak mengakui wilayah mana pun, Renville mengakui Jawa, Roem-Royen mengakui Sumatra\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Linggarjati mengakui Jawa, Madura, dan Sumatra; Renville hanya Jawa Tengah, Yogyakarta, dan Sumatra; Roem-Royen memulihkan pemerintahan RI ke…\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 246,
    code: "WB4-06",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Generasi muda menggunakan media sosial untuk mengkampanyekan pelestarian bahasa daerah yang terancam punah. Sebagian warganet mengejek kampanye itu sebagai kuno dan tidak berguna. Tindakan yang paling mencerminkan nasionalisme di era digital adalah…",
    options: [
      "Menggunakan media sosial untuk bersenang-senang",
      "Meningkatkan jumlah pengikut di media sosial",
      "Memanfaatkan teknologi untuk menjaga warisan budaya bangsa agar tidak punah, dan membalas ejekan dengan edukasi, bukan kebencian",
      "Menunjukkan kemampuan berbahasa daerah kepada orang lain",
      "Mengikuti tren konten berbahasa daerah yang sedang populer"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Menggunakan media sosial untuk bersenang-senang\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Memanfaatkan teknologi untuk menjaga warisan budaya bangsa agar tidak punah, dan membalas ejekan dengan edukasi, bukan kebencian\".",
      B: "Salah, karena \"Meningkatkan jumlah pengikut di media sosial\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Memanfaatkan teknologi untuk menjaga warisan budaya bangsa agar tidak punah, dan membalas ejekan dengan edukasi, bukan kebencian\".",
      C: "Benar, karena sikap tersebut — memanfaatkan teknologi untuk menjaga warisan budaya bangsa agar tidak punah, dan membalas ejekan dengan edukasi, bukan kebencian — merupakan wujud nasionalisme yang ditanyakan soal.",
      D: "Salah, karena \"Menunjukkan kemampuan berbahasa daerah kepada orang lain\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Memanfaatkan teknologi untuk menjaga warisan budaya bangsa agar tidak punah, dan membalas ejekan dengan edukasi, bukan kebencian\".",
      E: "Salah, karena sekadar mengikuti tren, bukan pengabdian yang sadar demi bangsa."
    },
    image: null,
    boss: 4
  },
  {
    id: 247,
    code: "WB4-07",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang ASN menerima 'uang rokok' dari warga sebagai ucapan terima kasih atas pelayanan yang memang sudah menjadi tugasnya. ASN itu sudah menolak sekali, tetapi warga bersikeras dan berkata semua petugas lain menerimanya. Sikap ASN yang paling berintegritas adalah…",
    options: [
      "Menerima uang itu karena nilainya kecil dan warga memberikannya dengan ikhlas",
      "Menerima uang itu karena pelayanan itu memang sudah menjadi tugasnya",
      "Menerima uang itu asalkan tidak diketahui atasan",
      "Menerima uang itu lalu membagikannya kepada rekan kerja",
      "Menolak uang itu karena pemberian tersebut tetap merupakan gratifikasi yang berkaitan dengan jabatannya, meski warga bersikeras dan petugas lain menerimanya"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Menerima uang itu karena nilainya kecil dan warga memberikannya dengan ikhlas\" berarti menerima imbalan yang berkaitan dengan jabatan; besar-kecilnya nilai tidak mengubah sifat gratifikasi, dan sikap yang benar adalah \"Menolak uang itu karena pemberian tersebut tetap merupakan gratifikasi yang berkaitan dengan jabatannya, meski warga bersikeras…\".",
      B: "Salah, karena \"Menerima uang itu karena pelayanan itu memang sudah menjadi tugasnya\" berarti menerima imbalan yang berkaitan dengan jabatan; pemberian atas pelayanan yang memang sudah menjadi tugas tetap merupakan gratifikasi, dan sikap yang benar adalah \"Menolak uang itu karena pemberian tersebut tetap merupakan gratifikasi yang berkaitan dengan jabatannya, meski warga bersikeras…\".",
      C: "Salah, karena \"Menerima uang itu asalkan tidak diketahui atasan\" berarti menerima imbalan yang berkaitan dengan jabatan; gratifikasi tetap dilarang meski tidak ada yang mengetahui, dan sikap yang benar adalah \"Menolak uang itu karena pemberian tersebut tetap merupakan gratifikasi yang berkaitan dengan jabatannya, meski warga bersikeras…\".",
      D: "Salah, karena \"Menerima uang itu lalu membagikannya kepada rekan kerja\" berarti menerima imbalan yang berkaitan dengan jabatan; membagikannya kepada orang lain tidak menghapus sifat gratifikasi, dan sikap yang benar adalah \"Menolak uang itu karena pemberian tersebut tetap merupakan gratifikasi yang berkaitan dengan jabatannya, meski warga bersikeras…\".",
      E: "Benar, karena sikap tersebut — menolak uang itu karena pemberian tersebut tetap merupakan gratifikasi yang berkaitan dengan jabatannya, meski warga bersikeras dan petugas lain menerimanya — merupakan wujud integritas yang ditanyakan soal."
    },
    image: null,
    boss: 4
  },
  {
    id: 248,
    code: "WB4-08",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang pejabat menolak hadiah dari pengusaha rekanan. Seminggu kemudian, adiknya yang mengurus izin usaha di instansi yang sama menawarkan hadiah serupa sambil berkata 'ini dari keluarga, bukan dari rekanan.' Pejabat itu menolak lagi dan menjelaskan bahwa hubungan keluarga tidak mengubah hakikat pemberian itu. Dua langkah lanjutan dipertimbangkan: melaporkan pemberian itu, atau cukup menolak karena hadiah tidak jadi diterima. Sikap yang paling menunjukkan integritas adalah…",
    options: [
      "Menolak hadiah itu dan melaporkan percobaan pemberian tersebut, karena integritas berarti kejujuran yang berlaku untuk semua orang tanpa terkecuali, termasuk keluarga, dan percobaan gratifikasi tetap harus dilaporkan",
      "Menolak hadiah itu dan melupakannya karena hadiah tidak jadi diterima",
      "Menerima hadiah itu karena berasal dari keluarga, bukan dari rekanan",
      "Menolak hadiah pertama tetapi menerima yang kedua karena nilainya kecil",
      "Meminta adiknya menyimpan hadiah itu agar tidak tercatat"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — menolak hadiah itu dan melaporkan percobaan pemberian tersebut, karena integritas berarti kejujuran yang berlaku untuk semua orang tanpa terkecuali, termasuk keluarga, dan percobaan gratifikasi tetap harus dilaporkan — merupakan wujud integritas yang ditanyakan soal.",
      B: "Salah, karena \"Menolak hadiah itu dan melupakannya karena hadiah tidak jadi diterima\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak hadiah itu dan melaporkan percobaan pemberian tersebut, karena integritas berarti kejujuran yang berlaku untuk semua orang tanpa terkecuali,…\".",
      C: "Salah, karena \"Menerima hadiah itu karena berasal dari keluarga, bukan dari rekanan\" berarti menerima imbalan yang berkaitan dengan jabatan; pemberian melalui keluarga tetap berkaitan dengan jabatan, dan sikap yang benar adalah \"Menolak hadiah itu dan melaporkan percobaan pemberian tersebut, karena integritas berarti kejujuran yang berlaku untuk semua…\".",
      D: "Salah, karena \"Menolak hadiah pertama tetapi menerima yang kedua karena nilainya kecil\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak hadiah itu dan melaporkan percobaan pemberian tersebut, karena integritas berarti kejujuran yang berlaku untuk semua orang tanpa terkecuali,…\".",
      E: "Salah, karena \"Meminta adiknya menyimpan hadiah itu agar tidak tercatat\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak hadiah itu dan melaporkan percobaan pemberian tersebut, karena integritas berarti kejujuran yang berlaku untuk semua orang tanpa terkecuali,…\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 249,
    code: "WB4-09",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN tetap jujur meskipun dijanjikan promosi jabatan jika ia mau berbohong tentang hasil pemeriksaan. Rekannya berkata kebohongan itu akan menguntungkan seluruh tim karena anggaran tim akan naik. Sikap ASN tersebut menunjukkan…",
    options: [
      "Ketidakmampuan ASN itu memanfaatkan peluang promosi",
      "Keinginan ASN itu dipuji atasannya",
      "Sikap ASN itu yang berlebihan",
      "Integritas, yaitu kejujuran yang dijaga walau diiming-imingi keuntungan besar dan keuntungan bagi tim, karena kebenaran tidak dapat ditukar dengan keuntungan",
      "Ketidaktahuan ASN itu tentang cara kerja birokrasi"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Ketidakmampuan ASN itu memanfaatkan peluang promosi\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Integritas, yaitu kejujuran yang dijaga walau diiming-imingi keuntungan besar dan keuntungan bagi tim, karena kebenaran tidak dapat ditukar dengan…\".",
      B: "Salah, karena \"Keinginan ASN itu dipuji atasannya\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Integritas, yaitu kejujuran yang dijaga walau diiming-imingi keuntungan besar dan keuntungan bagi tim, karena kebenaran tidak dapat ditukar dengan…\".",
      C: "Salah, karena \"Sikap ASN itu yang berlebihan\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Integritas, yaitu kejujuran yang dijaga walau diiming-imingi keuntungan besar dan keuntungan bagi tim, karena kebenaran tidak dapat ditukar dengan…\".",
      D: "Benar, karena sikap tersebut — integritas, yaitu kejujuran yang dijaga walau diiming-imingi keuntungan besar dan keuntungan bagi tim, karena kebenaran tidak dapat ditukar dengan keuntungan — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena \"Ketidaktahuan ASN itu tentang cara kerja birokrasi\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Integritas, yaitu kejujuran yang dijaga walau diiming-imingi keuntungan besar dan keuntungan bagi tim, karena kebenaran tidak dapat ditukar dengan…\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 250,
    code: "WB4-10",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang petugas pelayanan menerima 'uang rokok' dari sopir angkutan yang mengurus izin trayek. Sopir itu berkata uang itu sekadar ucapan terima kasih, bukan untuk mempercepat izin. Petugas itu tahu rekan-rekannya biasa menerima uang serupa. Dua pilihan dipertimbangkan: menolak dan melaporkan kebiasaan itu, atau menolak saja tanpa melapor agar tidak dianggap mencari masalah. Sikap yang paling berintegritas adalah…",
    options: [
      "Menolak uang itu dan melaporkan kebiasaan penerimaan uang serupa, karena pemberian yang berkaitan dengan jabatan tetap merupakan gratifikasi, meski disebut ucapan terima kasih dan sudah menjadi kebiasaan",
      "Menerima uang itu karena nilainya kecil dan sopir memberikannya dengan ikhlas",
      "Menerima uang itu lalu membagikannya kepada rekan kerja",
      "Menolak uang itu saja tanpa melaporkan kebiasaan rekan-rekannya, agar tidak dianggap mencari masalah dengan rekan kerja",
      "Menerima uang itu asalkan tidak diketahui siapa pun"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — menolak uang itu dan melaporkan kebiasaan penerimaan uang serupa, karena pemberian yang berkaitan dengan jabatan tetap merupakan gratifikasi, meski disebut ucapan terima kasih dan sudah menjadi kebiasaan — merupakan wujud integritas yang ditanyakan soal.",
      B: "Salah, karena \"Menerima uang itu karena nilainya kecil dan sopir memberikannya dengan ikhlas\" berarti menerima imbalan yang berkaitan dengan jabatan; besar-kecilnya nilai tidak mengubah sifat gratifikasi, dan sikap yang benar adalah \"Menolak uang itu dan melaporkan kebiasaan penerimaan uang serupa, karena pemberian yang berkaitan dengan jabatan tetap merupakan…\".",
      C: "Salah, karena \"Menerima uang itu lalu membagikannya kepada rekan kerja\" berarti menerima imbalan yang berkaitan dengan jabatan; membagikannya kepada orang lain tidak menghapus sifat gratifikasi, dan sikap yang benar adalah \"Menolak uang itu dan melaporkan kebiasaan penerimaan uang serupa, karena pemberian yang berkaitan dengan jabatan tetap merupakan…\".",
      D: "Salah, karena tindakan ini hanya sebagian dari yang diperlukan; yang tepat adalah melakukan keduanya, yaitu klarifikasi dengan bukti dan pelaporan.",
      E: "Salah, karena \"Menerima uang itu asalkan tidak diketahui siapa pun\" berarti menerima imbalan yang berkaitan dengan jabatan; gratifikasi tetap dilarang meski tidak ada yang mengetahui, dan sikap yang benar adalah \"Menolak uang itu dan melaporkan kebiasaan penerimaan uang serupa, karena pemberian yang berkaitan dengan jabatan tetap merupakan…\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 251,
    code: "WB4-11",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang ASN menolak menandatangani dokumen pengadaan yang harganya digelembungkan. Rekan kerjanya berkata penolakan itu akan menghambat proyek dan merugikan warga yang menunggu fasilitas itu. ASN itu mempertimbangkan dua jalan: meminta penghitungan ulang dan pengadaan ulang dengan harga wajar, atau menandatangani dengan catatan keberatan agar proyek tetap berjalan. Sikap ASN itu yang paling mencerminkan kejujuran dalam jabatan adalah…",
    options: [
      "Menandatangani dokumen itu dengan catatan keberatan, agar proyek tetap berjalan dan keberatannya tercatat",
      "Menolak menandatangani dan meminta penghitungan ulang harga serta mengusulkan pengadaan ulang dengan harga wajar, karena kejujuran dalam jabatan berarti menolak mengesahkan sesuatu yang tidak sesuai fakta sekaligus mencari jalan agar proyek tetap berjalan dengan benar",
      "Menandatangani dokumen itu karena warga sudah menunggu fasilitas itu",
      "Menolak menandatangani dan membiarkan proyek terhenti tanpa mengusulkan jalan keluar",
      "Meminta rekan lain yang menandatangani dokumen itu"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Menandatangani dokumen itu dengan catatan keberatan, agar proyek tetap berjalan dan keberatannya tercatat\" berarti mengesahkan dokumen yang tidak sesuai fakta; sikap yang benar adalah \"Menolak menandatangani dan meminta penghitungan ulang harga serta mengusulkan pengadaan ulang dengan harga wajar, karena…\".",
      B: "Benar, karena sikap tersebut — menolak menandatangani dan meminta penghitungan ulang harga serta mengusulkan pengadaan ulang dengan harga wajar, karena kejujuran dalam jabatan berarti menolak mengesahkan sesuatu yang tidak sesuai fakta sekaligus mencari jalan agar proyek tetap berjalan dengan benar — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena \"Menandatangani dokumen itu karena warga sudah menunggu fasilitas itu\" berarti menunggu orang lain menemukan kesalahan, bukan mengakui dan memperbaikinya; sikap yang benar adalah \"Menolak menandatangani dan meminta penghitungan ulang harga serta mengusulkan pengadaan ulang dengan harga wajar, karena…\".",
      D: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur.",
      E: "Salah, karena \"Meminta rekan lain yang menandatangani dokumen itu\" berarti melempar tanggung jawab kepada orang lain, bukan mengakui kesalahan sendiri; sikap yang benar adalah \"Menolak menandatangani dan meminta penghitungan ulang harga serta mengusulkan pengadaan ulang dengan harga wajar, karena…\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 252,
    code: "WB4-12",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN menolak gratifikasi kecil saat tidak ada yang melihat. Rekannya berkata 'tidak ada yang tahu, ambil saja.' ASN itu menjawab bahwa ia menolak bukan karena takut ketahuan, melainkan karena pemberian itu berkaitan dengan jabatannya. Seminggu kemudian ASN itu ditawari gratifikasi yang lebih besar dengan janji tidak ada yang akan tahu. Ia menolak lagi dengan alasan yang sama. Jawaban ASN itu menunjukkan…",
    options: [
      "Ketidakmampuan ASN itu memanfaatkan kesempatan",
      "Keinginan ASN itu dipuji atasannya",
      "Sikap ASN itu yang berlebihan",
      "Integritas, yaitu kejujuran yang dijaga walau tidak ada yang mengawasi dan didasari pemahaman atas aturan, bukan sekadar takut ketahuan, dan berlaku konsisten pada gratifikasi kecil maupun besar",
      "Integritas, yaitu kejujuran yang dijaga karena gratifikasi besar pasti ketahuan, sedangkan gratifikasi kecil tidak masalah"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Ketidakmampuan ASN itu memanfaatkan kesempatan\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Integritas, yaitu kejujuran yang dijaga walau tidak ada yang mengawasi dan didasari pemahaman atas aturan, bukan sekadar takut ketahuan, dan berlaku…\".",
      B: "Salah, karena \"Keinginan ASN itu dipuji atasannya\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Integritas, yaitu kejujuran yang dijaga walau tidak ada yang mengawasi dan didasari pemahaman atas aturan, bukan sekadar takut ketahuan, dan berlaku…\".",
      C: "Salah, karena \"Sikap ASN itu yang berlebihan\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Integritas, yaitu kejujuran yang dijaga walau tidak ada yang mengawasi dan didasari pemahaman atas aturan, bukan sekadar takut ketahuan, dan berlaku…\".",
      D: "Benar, karena sikap tersebut — integritas, yaitu kejujuran yang dijaga walau tidak ada yang mengawasi dan didasari pemahaman atas aturan, bukan sekadar takut ketahuan, dan berlaku konsisten pada gratifikasi kecil maupun besar — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena \"Integritas, yaitu kejujuran yang dijaga karena gratifikasi besar pasti ketahuan, sedangkan gratifikasi kecil tidak masalah\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Integritas, yaitu kejujuran yang dijaga walau tidak ada yang mengawasi dan didasari pemahaman atas aturan, bukan sekadar takut ketahuan, dan berlaku…\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 253,
    code: "WB4-13",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang programmer membuat aplikasi pelaporan pungutan liar yang dapat digunakan masyarakat untuk melaporkan pungli secara anonim. Para pelaku pungli mengancamnya agar menutup aplikasi itu. Programmer itu tetap mempertahankan aplikasinya dan melaporkannya kepada pihak berwenang. Tindakan programmer tersebut merupakan bentuk bela negara karena…",
    options: [
      "Meningkatkan penghasilannya sebagai programmer",
      "Mendapatkan penghargaan dari pemerintah",
      "Mengabdikan keahlian profesinya untuk memberantas praktik yang merugikan bangsa, termasuk saat ada ancaman terhadap dirinya",
      "Membuktikan kemampuan programmer Indonesia",
      "Mengurangi jumlah pungutan liar di daerahnya"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena motif keuntungan materi pribadi, padahal bela negara yang ditanyakan dilakukan demi kepentingan bangsa.",
      B: "Salah, karena \"Mendapatkan penghargaan dari pemerintah\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengabdikan keahlian profesinya untuk memberantas praktik yang merugikan bangsa, termasuk saat ada ancaman terhadap dirinya\".",
      C: "Benar, karena sikap tersebut — mengabdikan keahlian profesinya untuk memberantas praktik yang merugikan bangsa, termasuk saat ada ancaman terhadap dirinya — merupakan wujud bela negara yang ditanyakan soal.",
      D: "Salah, karena sekadar membuktikan kemampuan diri, bukan pengabdian demi kepentingan bangsa.",
      E: "Salah, karena \"Mengurangi jumlah pungutan liar di daerahnya\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengabdikan keahlian profesinya untuk memberantas praktik yang merugikan bangsa, termasuk saat ada ancaman terhadap dirinya\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 254,
    code: "WB4-14",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Seorang warga negara menolak ikut bela negara dengan alasan ia takut dan tidak memiliki kemampuan militer. Pandangan warga tersebut keliru karena…",
    options: [
      "Bela negara hanya diwajibkan bagi anggota TNI",
      "Bela negara dapat diwujudkan dengan pengabdian sesuai profesi dan kemampuan masing-masing",
      "Bela negara hanya berupa wajib militer",
      "Bela negara tidak diwajibkan oleh UUD 1945",
      "Bela negara hanya untuk warga negara laki-laki"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Bela negara dapat diwujudkan dengan pengabdian sesuai profesi dan kemampuan masing-masing\"; opsi ini menyatakan \"Bela negara hanya diwajibkan bagi anggota TNI\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — bela negara dapat diwujudkan dengan pengabdian sesuai profesi dan kemampuan masing-masing — merupakan wujud bela negara yang ditanyakan soal.",
      C: "Salah, karena jawaban yang benar adalah \"Bela negara dapat diwujudkan dengan pengabdian sesuai profesi dan kemampuan masing-masing\"; opsi ini menyatakan \"Bela negara hanya berupa wajib militer\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Bela negara dapat diwujudkan dengan pengabdian sesuai profesi dan kemampuan masing-masing\"; opsi ini menyatakan \"Bela negara tidak diwajibkan oleh UUD 1945\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Bela negara dapat diwujudkan dengan pengabdian sesuai profesi dan kemampuan masing-masing\"; opsi ini menyatakan \"Bela negara hanya untuk warga negara laki-laki\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 4
  },
  {
    id: 255,
    code: "WB4-15",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang ilmuwan mengembangkan vaksin murah. Ia dihadapkan pada tawaran perusahaan asing yang akan membeli paten vaksin itu dengan harga tinggi dan menjualnya dengan harga mahal. Perusahaan itu juga menawarkan lisensi murah untuk pasar dalam negeri. Ilmuwan itu menolak penjualan paten dan memilih memproduksinya bersama lembaga dalam negeri agar harganya tetap terjangkau. Tindakan itu merupakan bela negara karena…",
    options: [
      "Meningkatkan penghasilannya sebagai ilmuwan",
      "Mendapatkan penghargaan dari pemerintah",
      "Mengabdikan keahliannya untuk kesehatan dan ketahanan bangsa di atas keuntungan pribadi, dengan mempertahankan kendali atas paten agar harga tetap terjangkau bagi rakyat",
      "Membuktikan kemampuan ilmuwan Indonesia",
      "Menerima tawaran lisensi murah itu saja, karena lisensi sudah cukup menjaga harga dalam negeri"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena motif keuntungan materi pribadi, padahal bela negara yang ditanyakan dilakukan demi kepentingan bangsa.",
      B: "Salah, karena fakta yang benar adalah \"Mengabdikan keahliannya untuk kesehatan dan ketahanan bangsa di atas keuntungan pribadi, dengan mempertahankan kendali…\", sedangkan opsi ini menyatakan hal yang berbeda dan tidak sesuai dengan yang ditanyakan soal.",
      C: "Benar, karena sikap tersebut — mengabdikan keahliannya untuk kesehatan dan ketahanan bangsa di atas keuntungan pribadi, dengan mempertahankan kendali atas paten agar harga tetap terjangkau bagi rakyat — merupakan wujud bela negara yang ditanyakan soal.",
      D: "Salah, karena sekadar membuktikan kemampuan diri, bukan pengabdian demi kepentingan bangsa.",
      E: "Salah, karena menerima tawaran berarti menyetujui pungli atau suap yang ditawarkan petugas."
    },
    image: null,
    boss: 4
  },
  {
    id: 256,
    code: "WB4-16",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang warga negara menolak mengikuti organisasi yang bertujuan mengganti Pancasila dengan ideologi lain, meski organisasi itu menjanjikan bantuan ekonomi bagi keluarganya. Ia kemudian aktif dalam kegiatan yang memperkuat pemahaman Pancasila di lingkungannya. Sikap warga tersebut mencerminkan nilai dasar bela negara, yaitu…",
    options: [
      "Kemampuan awal bela negara",
      "Cinta tanah air",
      "Sadar berbangsa dan bernegara",
      "Rela berkorban untuk bangsa dan negara",
      "Setia pada Pancasila sebagai ideologi negara"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      B: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      C: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      D: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      E: "Benar, karena seorang warga negara menolak mengikuti organisasi yang bertujuan mengganti Pancasila dengan ideologi lain, meski organisasi itu menjanjikan bantuan ekonomi bagi keluarganya. Ia kemudian aktif dalam kegiatan yang memperkuat pemahaman Pancasila di lingkungannya. Sikap warga tersebut mencerminkan nilai dasar bela negara, yaitu setia pada Pancasila sebagai ideologi negara."
    },
    image: null,
    boss: 4
  },
  {
    id: 257,
    code: "WB4-17",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Komponen pendukung meliputi seluruh sumber daya nasional. Komponen cadangan dibentuk dari warga negara yang telah mengikuti pelatihan dasar kemiliteran. Seorang siswa menyimpulkan warga biasa yang tidak pernah berlatih militer termasuk komponen cadangan karena bela negara adalah hak semua warga. Kesimpulan itu keliru karena…",
    options: [
      "Warga biasa tanpa pelatihan militer termasuk komponen pendukung, bukan komponen cadangan, karena komponen cadangan mensyaratkan pelatihan dasar kemiliteran",
      "Warga biasa tanpa pelatihan militer bukan komponen pendukung maupun komponen cadangan",
      "Komponen pendukung hanya anggota TNI aktif",
      "Komponen cadangan dibentuk dari pegawai negeri sipil saja",
      "Semua warga negara otomatis menjadi komponen cadangan"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — warga biasa tanpa pelatihan militer termasuk komponen pendukung, bukan komponen cadangan, karena komponen cadangan mensyaratkan pelatihan dasar kemiliteran — merupakan wujud bela negara yang ditanyakan soal.",
      B: "Salah, karena \"Warga biasa tanpa pelatihan militer bukan komponen pendukung maupun komponen cadangan\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Warga biasa tanpa pelatihan militer termasuk komponen pendukung, bukan komponen cadangan, karena komponen cadangan mensyaratkan pelatihan dasar…\".",
      C: "Salah, karena \"Komponen pendukung hanya anggota TNI aktif\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Warga biasa tanpa pelatihan militer termasuk komponen pendukung, bukan komponen cadangan, karena komponen cadangan mensyaratkan pelatihan dasar…\".",
      D: "Salah, karena \"Komponen cadangan dibentuk dari pegawai negeri sipil saja\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Warga biasa tanpa pelatihan militer termasuk komponen pendukung, bukan komponen cadangan, karena komponen cadangan mensyaratkan pelatihan dasar…\".",
      E: "Salah, karena \"Semua warga negara otomatis menjadi komponen cadangan\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Warga biasa tanpa pelatihan militer termasuk komponen pendukung, bukan komponen cadangan, karena komponen cadangan mensyaratkan pelatihan dasar…\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 258,
    code: "WB4-18",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang pemuda menjadi duta anti-narkoba. Ia menemukan temannya sendiri memakai narkoba dan mengetahui siapa pengedarnya. Ia mempertimbangkan dua langkah: membujuk temannya menjalani rehabilitasi saja, atau membujuk temannya rehabilitasi sekaligus melaporkan pengedarnya. Ia memilih langkah kedua. Tindakan pemuda itu merupakan bela negara karena…",
    options: [
      "Meningkatkan popularitasnya di sekolah",
      "Mendapatkan penghargaan dari kepala sekolah",
      "Menghindari hukuman karena memakai narkoba",
      "Menjaga generasi bangsa dari ancaman non-militer yang merusak masa depan, termasuk saat ancaman itu datang dari lingkaran terdekatnya, dengan menolong korban sekaligus memutus mata rantai pengedarnya",
      "Membujuk temannya rehabilitasi saja sudah cukup, tanpa perlu melaporkan pengedarnya"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena motif popularitas, padahal pengabdian yang ditanyakan soal dilakukan demi bangsa, bukan demi sorotan.",
      B: "Salah, karena \"Mendapatkan penghargaan dari kepala sekolah\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menjaga generasi bangsa dari ancaman non-militer yang merusak masa depan, termasuk saat ancaman itu datang dari lingkaran terdekatnya, dengan…\".",
      C: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh.",
      D: "Benar, karena sikap tersebut — menjaga generasi bangsa dari ancaman non-militer yang merusak masa depan, termasuk saat ancaman itu datang dari lingkaran terdekatnya, dengan menolong korban sekaligus memutus mata rantai pengedarnya — merupakan pengamalan Pancasila sila ke-2 (Kemanusiaan yang Adil dan Beradab).",
      E: "Salah, karena \"Membujuk temannya rehabilitasi saja sudah cukup, tanpa perlu melaporkan pengedarnya\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menjaga generasi bangsa dari ancaman non-militer yang merusak masa depan, termasuk saat ancaman itu datang dari lingkaran terdekatnya, dengan…\"."
    },
    image: null,
    boss: 4
  },
  {
    id: 259,
    code: "WB4-19",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Dalam musyawarah warga, keputusan diambil secara mufakat setelah perdebatan panjang. Seorang siswa bertanya apa bedanya musyawarah itu dengan sekadar menjaga persatuan. Penjelasan yang benar adalah…",
    options: [
      "Musyawarah dipimpin oleh orang yang paling tua",
      "Musyawarah hanya diikuti oleh wakil rakyat",
      "Musyawarah dilakukan dengan akal sehat, kebijaksanaan, dan mengutamakan kepentingan bersama, sehingga keputusannya lahir dari hikmat, bukan sekadar kesepakatan agar rukun",
      "Musyawarah selalu berakhir dengan pemungutan suara",
      "Musyawarah hanya membahas kepentingan kelompok mayoritas"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Musyawarah dipimpin oleh orang yang paling tua\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan).",
      B: "Salah, karena \"Musyawarah hanya diikuti oleh wakil rakyat\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan).",
      C: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan).",
      D: "Salah, karena \"Musyawarah selalu berakhir dengan pemungutan suara\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan).",
      E: "Salah, karena \"Musyawarah hanya membahas kepentingan kelompok mayoritas\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)."
    },
    image: null,
    boss: 4
  },
  {
    id: 260,
    code: "WB4-20",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Seorang warga hendak mengadakan aksi damai menyuarakan pendapat di muka umum dan setelah itu mengadakan kegiatan keagamaan di tempat yang sama. Aparat memintanya menunjukkan dasar hukum kedua kebebasan itu. Seorang temannya berpendapat keduanya diatur Pasal 28E, temannya yang lain berpendapat kebebasan berpendapat diatur Pasal 27 ayat (1) dan kebebasan beragama diatur Pasal 29 ayat (2). Pernyataan yang benar adalah…",
    options: [
      "Keduanya diatur Pasal 28E ayat (3)",
      "Kebebasan berpendapat diatur Pasal 28E ayat (3) dan kebebasan beragama diatur Pasal 29 ayat (2)",
      "Kebebasan berpendapat diatur Pasal 27 ayat (1) dan kebebasan beragama diatur Pasal 28E ayat (3)",
      "Keduanya diatur Pasal 27 ayat (1)",
      "Kebebasan berpendapat diatur Pasal 30 ayat (1) dan kebebasan beragama diatur Pasal 29 ayat (2)"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Kebebasan berpendapat diatur Pasal 28E ayat (3) dan kebebasan beragama diatur Pasal 29 ayat (2)\"; opsi ini menyatakan \"Keduanya diatur Pasal 28E ayat (3)\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena kebebasan berpendapat diatur Pasal 28E ayat (3) dan kebebasan beragama diatur Pasal 29 ayat (2).",
      C: "Salah, karena \"Kebebasan berpendapat diatur Pasal 27 ayat (1) dan kebebasan beragama diatur Pasal 28E ayat (3)\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kebebasan berpendapat diatur Pasal 28E ayat (3) dan kebebasan beragama diatur Pasal 29 ayat (2)\".",
      D: "Salah, karena \"Keduanya diatur Pasal 27 ayat (1)\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kebebasan berpendapat diatur Pasal 28E ayat (3) dan kebebasan beragama diatur Pasal 29 ayat (2)\".",
      E: "Salah, karena Pasal 30 ayat (1) UUD 1945 mengatur tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara, bukan ketentuan yang ditanyakan soal."
    },
    image: null,
    boss: 4
  },
  {
    id: 261,
    code: "WB4-21",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Pemerintah daerah mengatur urusan rumah tangganya berdasarkan…",
    options: [
      "Perintah langsung dari pemerintah pusat",
      "Keputusan kepala daerah tanpa persetujuan DPRD",
      "Kebijakan partai politik yang berkuasa",
      "Asas otonomi dan tugas pembantuan",
      "Kehendak masyarakat setempat tanpa aturan"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Asas otonomi dan tugas pembantuan\"; opsi ini menyatakan \"Perintah langsung dari pemerintah pusat\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Asas otonomi dan tugas pembantuan\"; opsi ini menyatakan \"Keputusan kepala daerah tanpa persetujuan DPRD\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Asas otonomi dan tugas pembantuan\"; opsi ini menyatakan \"Kebijakan partai politik yang berkuasa\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena pemerintah daerah mengatur urusan rumah tangganya berdasarkan asas otonomi dan tugas pembantuan.",
      E: "Salah, karena jawaban yang benar adalah \"Asas otonomi dan tugas pembantuan\"; opsi ini menyatakan \"Kehendak masyarakat setempat tanpa aturan\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 4
  },
  {
    id: 262,
    code: "WB4-22",
    cat: "Empat Konsensus Kebangsaan",
    type: "NKRI",
    q: "Sebuah daerah tertinggal mengusulkan pemekaran wilayah. Dua pendapat muncul: pemekaran mempercepat kesejahteraan karena daerah baru lebih fokus mengurus warganya, atau pemekaran hanya memindahkan pusat kekuasaan bila tidak disertai pemerataan pembangunan yang nyata. Seorang ASN menjelaskan bahwa pemekaran dapat mencegah disintegrasi hanya apabila…",
    options: [
      "Pemekaran dilakukan dan daerah baru diberi kewenangan penuh tanpa pengawasan pusat",
      "Pemekaran dilakukan tanpa memperkuat persatuan dan pemerataan pembangunan yang nyata bagi warga",
      "Pemekaran disertai penguatan persatuan dan pemerataan pembangunan yang nyata bagi warga, bukan sekadar memindahkan pusat kekuasaan",
      "Pemekaran hanya boleh dilakukan di daerah maju yang sudah sejahtera",
      "Pemekaran berarti daerah memisahkan diri dari NKRI"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Pemekaran dilakukan dan daerah baru diberi kewenangan penuh tanpa pengawasan pusat\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      B: "Salah, karena \"Pemekaran dilakukan tanpa memperkuat persatuan dan pemerataan pembangunan yang nyata bagi warga\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      C: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      D: "Salah, karena \"Pemekaran hanya boleh dilakukan di daerah maju yang sudah sejahtera\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      E: "Salah, karena \"Pemekaran berarti daerah memisahkan diri dari NKRI\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia)."
    },
    image: null,
    boss: 4
  },
  {
    id: 263,
    code: "WB4-23",
    cat: "Empat Konsensus Kebangsaan",
    type: "Bhinneka Tunggal Ika",
    q: "Dua kelompok agama berselisih soal pembangunan rumah ibadah. Kelompok mayoritas mengusulkan pemungutan suara, sedangkan ketua RT mengusulkan dialog antarumat dan penegakan hukum yang adil. Langkah yang paling tepat untuk meredam konflik itu adalah…",
    options: [
      "Memaksakan satu ajaran agama kepada semua kelompok",
      "Dialog antarumat beragama dan penegakan hukum yang adil, bukan pemungutan suara yang hanya memenangkan mayoritas",
      "Menghindari pertemuan antar kelompok agama",
      "Menyerahkan penyelesaian kepada kelompok mayoritas",
      "Membiarkan konflik itu selesai dengan sendirinya"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Dialog antarumat beragama dan penegakan hukum yang adil, bukan pemungutan suara yang hanya memenangkan mayoritas\"; opsi ini menyatakan \"Memaksakan satu ajaran agama kepada semua kelompok\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena sikap tersebut — dialog antarumat beragama dan penegakan hukum yang adil, bukan pemungutan suara yang hanya memenangkan mayoritas — merupakan pengamalan Pancasila sila ke-1 (Ketuhanan Yang Maha Esa).",
      C: "Salah, karena menghindari tanggung jawab atau persaingan, bukan mengabdi dengan sungguh-sungguh.",
      D: "Salah, karena jawaban yang benar adalah \"Dialog antarumat beragama dan penegakan hukum yang adil, bukan pemungutan suara yang hanya memenangkan mayoritas\"; opsi ini menyatakan \"Menyerahkan penyelesaian kepada kelompok mayoritas\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur."
    },
    image: null,
    boss: 4
  },
  {
    id: 264,
    code: "WB4-24",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Sebuah peraturan daerah melarang warga berbeda agama beribadah di rumah ibadahnya. Dua alasan pembatalan diajukan: (1) bertentangan dengan sila pertama Pancasila; (2) bertentangan dengan Pancasila sebagai sumber segala sumber hukum negara. Pernyataan yang benar tentang kedua alasan itu adalah…",
    options: [
      "Hanya alasan (1) yang benar, karena Pancasila bukan sumber hukum negara",
      "Hanya alasan (2) yang benar, karena sila pertama tidak mengatur kebebasan beribadah",
      "Keduanya salah, karena peraturan daerah tidak dapat dibatalkan oleh siapa pun",
      "Keduanya benar, tetapi yang menentukan adalah alasan (1) karena sila pertama lebih tinggi dari kedudukan hukum Pancasila",
      "Keduanya benar, dan alasan (2) yang menentukan karena Pancasila sebagai sumber segala sumber hukum membuat peraturan yang bertentangan dengannya tidak boleh berlaku"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Hanya alasan (1) yang benar, karena Pancasila bukan sumber hukum negara\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Keduanya benar, dan alasan (2) yang menentukan karena Pancasila sebagai sumber segala sumber hukum membuat peraturan yang bertentangan dengannya…\".",
      B: "Salah, karena \"Hanya alasan (2) yang benar, karena sila pertama tidak mengatur kebebasan beribadah\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Keduanya benar, dan alasan (2) yang menentukan karena Pancasila sebagai sumber segala sumber hukum membuat peraturan yang bertentangan dengannya…\".",
      C: "Salah, karena \"Keduanya salah, karena peraturan daerah tidak dapat dibatalkan oleh siapa pun\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Keduanya benar, dan alasan (2) yang menentukan karena Pancasila sebagai sumber segala sumber hukum membuat peraturan yang bertentangan dengannya…\".",
      D: "Salah, karena \"Keduanya benar, tetapi yang menentukan adalah alasan (1) karena sila pertama lebih tinggi dari kedudukan hukum Pancasila\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Keduanya benar, dan alasan (2) yang menentukan karena Pancasila sebagai sumber segala sumber hukum membuat peraturan yang bertentangan dengannya…\".",
      E: "Benar, karena sikap tersebut — keduanya benar, dan alasan (2) yang menentukan karena Pancasila sebagai sumber segala sumber hukum membuat peraturan yang bertentangan dengannya tidak boleh berlaku — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal."
    },
    image: null,
    boss: 4
  },
  {
    id: 265,
    code: "WB4-25",
    cat: "Bahasa Indonesia",
    type: "Kata baku",
    q: "Perhatikan paragraf: 'Kegiatan ini memerlukan praktek yang cermat dalam mengelola resiko pelayanan dan ijin operasional, karena hasilnya akan menjadi acuan dalam menyusun standart pelayanan yang baru.' Kata-kata yang belum baku dalam paragraf tersebut adalah…",
    options: [
      "praktek, resiko, ijin, dan standart — seharusnya 'praktik, risiko, izin, dan standar'",
      "memerlukan, cermat, dan mengelola — seharusnya 'membutuhkan, teliti, dan mengatur'",
      "kegiatan, hasil, dan jadwal — seharusnya 'aktivitas, buah, dan agenda'",
      "acuan, menyusun, dan baru — seharusnya 'patokan, membuat, dan anyar'",
      "sistem, operasional, dan pelayanan — seharusnya 'tata, operasi, dan servis'"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena \"praktik\" adalah bentuk baku sesuai KBBI.",
      B: "Salah, karena jawaban yang benar adalah \"praktek, resiko, ijin, dan standart — seharusnya 'praktik, risiko, izin, dan standar'\"; opsi ini menyatakan \"memerlukan, cermat, dan mengelola — seharusnya 'membutuhkan, teliti, dan mengatur'\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"praktek, resiko, ijin, dan standart — seharusnya 'praktik, risiko, izin, dan standar'\"; opsi ini menyatakan \"kegiatan, hasil, dan jadwal — seharusnya 'aktivitas, buah, dan agenda'\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"praktek, resiko, ijin, dan standart — seharusnya 'praktik, risiko, izin, dan standar'\"; opsi ini menyatakan \"acuan, menyusun, dan baru — seharusnya 'patokan, membuat, dan anyar'\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"praktek, resiko, ijin, dan standart — seharusnya 'praktik, risiko, izin, dan standar'\"; opsi ini menyatakan \"sistem, operasional, dan pelayanan — seharusnya 'tata, operasi, dan servis'\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 4
  },
  {
    id: 266,
    code: "WB4-26",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Perhatikan paragraf: 'Diantara para siswa, dialah yang paling rajin. Ia selalu datang ke sekolah tepat waktu dan belajar diperpustakaan sepulang sekolah.' Kesalahan penulisan kata 'di' dalam paragraf tersebut terdapat pada…",
    options: [
      "'Diantara' dan 'diperpustakaan' — keduanya seharusnya ditulis terpisah: 'Di antara' dan 'di perpustakaan'",
      "'kesekolah' saja — seharusnya 'ke sekolah'",
      "'Diantara' saja — seharusnya 'Di antara'",
      "'diperpustakaan' saja — seharusnya 'di perpustakaan'",
      "Tidak ada kesalahan penulisan kata 'di' dalam paragraf tersebut"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — 'Diantara' dan 'diperpustakaan' — keduanya seharusnya ditulis terpisah: 'Di antara' dan 'di perpustakaan' — merupakan wujud nilai yang ditanyakan soal.",
      B: "Salah, karena jawaban yang benar adalah \"'Diantara' dan 'diperpustakaan' — keduanya seharusnya ditulis terpisah: 'Di antara' dan 'di perpustakaan'\"; opsi ini menyatakan \"'kesekolah' saja — seharusnya 'ke sekolah'\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"'Diantara' dan 'diperpustakaan' — keduanya seharusnya ditulis terpisah: 'Di antara' dan 'di perpustakaan'\"; opsi ini menyatakan \"'Diantara' saja — seharusnya 'Di antara'\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"'Diantara' dan 'diperpustakaan' — keduanya seharusnya ditulis terpisah: 'Di antara' dan 'di perpustakaan'\"; opsi ini menyatakan \"'diperpustakaan' saja — seharusnya 'di perpustakaan'\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"'Diantara' dan 'diperpustakaan' — keduanya seharusnya ditulis terpisah: 'Di antara' dan 'di perpustakaan'\"; opsi ini menyatakan \"Tidak ada kesalahan penulisan kata 'di' dalam paragraf tersebut\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 4
  },
  {
    id: 267,
    code: "WB4-27",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Pasar terapung di Kalimantan Selatan telah ada sejak ratusan tahun lalu. Para pedagang berdagang dari atas perahu dengan menjual buah-buahan, sayur-sayuran, dan hasil bumi lainnya. Kini, pasar terapung menjadi daya tarik wisata yang mendatangkan pengunjung dari berbagai daerah.' Seorang siswa menyimpulkan pasar terapung hanya dikunjungi warga setempat dan pedagangnya hanya menjual buah-buahan. Kesimpulan siswa itu…",
    options: [
      "Benar, karena bacaan menyebut pedagang menjual buah-buahan",
      "Benar, karena pasar itu sudah ada sejak ratusan tahun lalu",
      "Salah sebagian, karena pedagang juga menjual sayur-sayuran, tetapi benar soal pengunjungnya",
      "Salah sebagian, karena pengunjungnya dari berbagai daerah, tetapi benar soal dagangannya",
      "Salah seluruhnya, karena pedagang menjual hasil bumi lainnya juga dan pengunjungnya datang dari berbagai daerah"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena kesimpulan \"Benar, karena bacaan menyebut pedagang menjual buah-buahan\" keliru: pedagang memang menjual buah-buahan, tetapi kesimpulan siswa salah seluruhnya — pedagang juga menjual sayur-sayuran dan hasil bumi lainnya, dan pengunjungnya datang dari berbagai daerah, bukan hanya warga setempat.",
      B: "Salah, karena kesimpulan \"Benar, karena pasar itu sudah ada sejak ratusan tahun lalu\" keliru: pasar itu memang sudah ada sejak ratusan tahun lalu, tetapi kesimpulan siswa salah seluruhnya — pedagang tidak hanya menjual buah-buahan dan pengunjungnya bukan hanya warga setempat.",
      C: "Salah, karena kesimpulan \"Salah sebagian, karena pedagang juga menjual sayur-sayuran, tetapi benar soal pengunjungnya\" keliru: bagian soal pengunjungnya juga salah — pengunjung pasar terapung datang dari berbagai daerah, bukan hanya warga setempat.",
      D: "Salah, karena kesimpulan \"Salah sebagian, karena pengunjungnya dari berbagai daerah, tetapi benar soal dagangannya\" keliru: bagian soal dagangannya juga salah — pedagang tidak hanya menjual buah-buahan, tetapi juga sayur-sayuran dan hasil bumi lainnya.",
      E: "Benar, karena sikap tersebut — salah seluruhnya, karena pedagang menjual hasil bumi lainnya juga dan pengunjungnya datang dari berbagai daerah — merupakan wujud nilai yang ditanyakan soal."
    },
    image: null,
    boss: 4
  },
  {
    id: 268,
    code: "WB4-28",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Perhatikan empat kalimat: (1) 'Mereka bekerja sama membangun desa.' (2) 'Kerjasama tim sangat dibutuhkan.' (3) 'Gotong royong adalah bentuk kerja sama yang baik.' (4) 'Kerja sama yang baik membutuhkan tanggungjawab bersama.' Penulisan frasa 'kerja sama' dan 'tanggung jawab' yang benar terdapat pada kalimat…",
    options: [
      "Kalimat (1), (2), dan (3)",
      "Kalimat (1), (2), dan (4)",
      "Kalimat (2) dan (4)",
      "Kalimat (1), (3), dan (4)",
      "Kalimat (1) dan (3) saja, karena kalimat (2) salah menulis 'Kerjasama' dan kalimat (4) salah menulis 'tanggungjawab'"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Kalimat (1) dan (3) saja, karena kalimat (2) salah menulis 'Kerjasama' dan kalimat (4) salah menulis 'tanggungjawab'\"; opsi ini menyatakan \"Kalimat (1), (2), dan (3)\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Kalimat (1) dan (3) saja, karena kalimat (2) salah menulis 'Kerjasama' dan kalimat (4) salah menulis 'tanggungjawab'\"; opsi ini menyatakan \"Kalimat (1), (2), dan (4)\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Kalimat (1) dan (3) saja, karena kalimat (2) salah menulis 'Kerjasama' dan kalimat (4) salah menulis 'tanggungjawab'\"; opsi ini menyatakan \"Kalimat (2) dan (4)\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Kalimat (1) dan (3) saja, karena kalimat (2) salah menulis 'Kerjasama' dan kalimat (4) salah menulis 'tanggungjawab'\"; opsi ini menyatakan \"Kalimat (1), (3), dan (4)\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap tersebut — kalimat (1) dan (3) saja, karena kalimat (2) salah menulis 'Kerjasama' dan kalimat (4) salah menulis 'tanggungjawab' — merupakan wujud nilai yang ditanyakan soal."
    },
    image: null,
    boss: 4
  },
  {
    id: 269,
    code: "WB4-29",
    cat: "Bahasa Indonesia",
    type: "Kedudukan bahasa negara",
    q: "Tiga situasi: (1) sidang resmi kenegaraan; (2) peraturan perundang-undangan; (3) percakapan keluarga di rumah. Bahasa Indonesia wajib digunakan sebagai bahasa negara pada situasi…",
    options: [
      "(1) dan (2), sedangkan pada (3) bahasa daerah atau bahasa sehari-hari dapat dipakai",
      "(1) saja, sedangkan (2) dan (3) bebas memakai bahasa apa saja",
      "(3) saja, karena bahasa negara dipakai dalam kehidupan sehari-hari",
      "Ketiga situasi wajib memakai bahasa Indonesia",
      "(2) saja, karena peraturan adalah dokumen resmi"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — (1) dan (2), sedangkan pada (3) bahasa daerah atau bahasa sehari-hari dapat dipakai — merupakan wujud nilai yang ditanyakan soal.",
      B: "Salah, karena jawaban yang benar adalah \"(1) dan (2), sedangkan pada (3) bahasa daerah atau bahasa sehari-hari dapat dipakai\"; opsi ini menyatakan \"(1) saja, sedangkan (2) dan (3) bebas memakai bahasa apa saja\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"(1) dan (2), sedangkan pada (3) bahasa daerah atau bahasa sehari-hari dapat dipakai\"; opsi ini menyatakan \"(3) saja, karena bahasa negara dipakai dalam kehidupan sehari-hari\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"(1) dan (2), sedangkan pada (3) bahasa daerah atau bahasa sehari-hari dapat dipakai\"; opsi ini menyatakan \"Ketiga situasi wajib memakai bahasa Indonesia\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"(1) dan (2), sedangkan pada (3) bahasa daerah atau bahasa sehari-hari dapat dipakai\"; opsi ini menyatakan \"(2) saja, karena peraturan adalah dokumen resmi\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 4
  },
  {
    id: 270,
    code: "WB4-30",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Perhatikan kalimat: 'Gotong royong adalah merupakan budaya bangsa Indonesia yang harus kita lestarikan demi untuk kepentingan bersama.' Kalimat yang paling efektif sebagai perbaikan kalimat tersebut adalah…",
    options: [
      "Gotong royong adalah merupakan budaya bangsa Indonesia yang harus kita lestarikan demi untuk kepentingan bersama.",
      "Gotong royong adalah budaya bangsa Indonesia merupakan yang harus kita lestarikan.",
      "Gotong royong merupakan adalah budaya bangsa Indonesia yang harus kita lestarikan demi untuk kepentingan bersama.",
      "Gotong royong merupakan budaya bangsa Indonesia yang harus kita lestarikan demi kepentingan bersama.",
      "Gotong royong adalah merupakan budaya bangsa Indonesia yang harus kita lestarikan."
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Gotong royong merupakan budaya bangsa Indonesia yang harus kita lestarikan demi kepentingan bersama.\"; opsi ini menyatakan \"Gotong royong adalah merupakan budaya bangsa Indonesia yang harus kita lestarikan demi untuk kepentingan bersama.\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Gotong royong merupakan budaya bangsa Indonesia yang harus kita lestarikan demi kepentingan bersama.\"; opsi ini menyatakan \"Gotong royong adalah budaya bangsa Indonesia merupakan yang harus kita lestarikan.\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Gotong royong merupakan budaya bangsa Indonesia yang harus kita lestarikan demi kepentingan bersama.\"; opsi ini menyatakan \"Gotong royong merupakan adalah budaya bangsa Indonesia yang harus kita lestarikan demi untuk kepentingan bersama.\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — gotong royong merupakan budaya bangsa indonesia yang harus kita lestarikan demi kepentingan bersama. — merupakan pengamalan Pancasila sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia).",
      E: "Salah, karena jawaban yang benar adalah \"Gotong royong merupakan budaya bangsa Indonesia yang harus kita lestarikan demi kepentingan bersama.\"; opsi ini menyatakan \"Gotong royong adalah merupakan budaya bangsa Indonesia yang harus kita lestarikan.\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 4
  },
  {
    id: 271,
    code: "WB5-01",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang ASN di daerah perbatasan dihadapkan pada dua pilihan: menerima tawaran perusahaan asing yang akan membeli lahan pertanian warga dengan harga tinggi dan mempekerjakan warga dengan upah besar, atau menolaknya demi menjaga ketahanan pangan dan kedaulatan wilayah. ASN itu menolak tawaran tersebut dan mengusulkan program pertanian mandiri bagi warga. Sikap ASN tersebut mencerminkan…",
    options: [
      "Nasionalisme, yaitu mengutamakan kedaulatan dan kesejahteraan bangsa di atas keuntungan sesaat, termasuk saat tawaran itu menjanjikan upah besar bagi warga",
      "Ketidaktahuan ASN itu tentang nilai ekonomi lahan pertanian",
      "Sikap ASN itu yang menghambat masuknya investasi asing",
      "Keinginan ASN itu menguasai lahan pertanian warga",
      "Ketidakmampuan ASN itu bernegosiasi dengan perusahaan asing"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — nasionalisme, yaitu mengutamakan kedaulatan dan kesejahteraan bangsa di atas keuntungan sesaat, termasuk saat tawaran itu menjanjikan upah besar bagi warga — merupakan wujud nasionalisme yang ditanyakan soal.",
      B: "Salah, karena \"Ketidaktahuan ASN itu tentang nilai ekonomi lahan pertanian\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Nasionalisme, yaitu mengutamakan kedaulatan dan kesejahteraan bangsa di atas keuntungan sesaat, termasuk saat tawaran itu menjanjikan upah besar bagi…\".",
      C: "Salah, karena \"Sikap ASN itu yang menghambat masuknya investasi asing\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Nasionalisme, yaitu mengutamakan kedaulatan dan kesejahteraan bangsa di atas keuntungan sesaat, termasuk saat tawaran itu menjanjikan upah besar bagi…\".",
      D: "Salah, karena \"Keinginan ASN itu menguasai lahan pertanian warga\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Nasionalisme, yaitu mengutamakan kedaulatan dan kesejahteraan bangsa di atas keuntungan sesaat, termasuk saat tawaran itu menjanjikan upah besar bagi…\".",
      E: "Salah, karena \"Ketidakmampuan ASN itu bernegosiasi dengan perusahaan asing\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Nasionalisme, yaitu mengutamakan kedaulatan dan kesejahteraan bangsa di atas keuntungan sesaat, termasuk saat tawaran itu menjanjikan upah besar bagi…\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 272,
    code: "WB5-02",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Kongres Pemuda II (1928) diselenggarakan oleh Perhimpunan Pelajar-Pelajar Indonesia (PPPI) dan dipimpin Soegondo Djojopoespito. Seorang siswa mengaitkannya dengan Budi Utomo (1908) yang didirikan pelajar STOVIA dan Kongres Pemuda I (1926) yang dipimpin Tabrani. Pernyataan yang benar tentang ketiga peristiwa itu adalah…",
    options: [
      "Kongres Pemuda II dipelopori Budi Utomo dan dipimpin Soekarno, sedangkan Kongres Pemuda I dipimpin Soegondo",
      "PPPI didirikan Soekarno pada 1908 dan Budi Utomo didirikan Tabrani pada 1926",
      "Kongres Pemuda II dipelopori PPPI dan dipimpin Soegondo, Budi Utomo didirikan pada 1908 oleh pelajar STOVIA, dan Kongres Pemuda I dipimpin Tabrani serta belum menghasilkan ikrar persatuan",
      "Budi Utomo menyelenggarakan Kongres Pemuda II pada 1928 dan Kongres Pemuda I dipimpin Soegondo",
      "PPPI dan Budi Utomo adalah organisasi yang sama dengan nama berbeda dan keduanya dipimpin Tabrani"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Kongres Pemuda II dipelopori Budi Utomo dan dipimpin Soekarno, sedangkan Kongres Pemuda I dipimpin Soegondo\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kongres Pemuda II dipelopori PPPI dan dipimpin Soegondo, Budi Utomo didirikan pada 1908 oleh pelajar STOVIA, dan Kongres Pemuda I dipimpin Tabrani…\".",
      B: "Salah, karena \"PPPI didirikan Soekarno pada 1908 dan Budi Utomo didirikan Tabrani pada 1926\" tidak sesuai dengan isi bacaan dan bukan pernyataan yang sesuai dengan isi teks; yang tepat adalah \"Kongres Pemuda II dipelopori PPPI dan dipimpin Soegondo, Budi Utomo didirikan pada 1908 oleh pelajar STOVIA, dan Kongres Pemuda I dipimpin Tabrani…\".",
      C: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      D: "Salah, karena tahun 1928 adalah tahun sumpah pemuda diikrarkan (28 oktober 1928), bukan tahun peristiwa yang ditanyakan soal.",
      E: "Salah, karena fakta yang benar adalah \"Kongres Pemuda II dipelopori PPPI dan dipimpin Soegondo, Budi Utomo didirikan pada 1908 oleh pelajar STOVIA, dan…\", sedangkan opsi ini menyatakan hal yang berbeda dan tidak sesuai dengan yang ditanyakan soal."
    },
    image: null,
    boss: 5
  },
  {
    id: 273,
    code: "WB5-03",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Menjelang pemilu, beredar video rekayasa (deepfake) yang menampilkan seorang calon pemimpin mengucapkan pernyataan yang tidak pernah ia ucapkan. Video itu dibagikan oleh tokoh masyarakat yang dipercaya dan tampilannya sangat meyakinkan. Seorang ASN yang melihat video itu bersikap…",
    options: [
      "Membagikan video itu agar masyarakat waspada",
      "Mempercayai video itu karena dibagikan tokoh yang dipercaya dan tampilannya sangat meyakinkan",
      "Memeriksa kebenaran video itu melalui sumber resmi dan tidak menyebarkannya sebelum jelas, meski dibagikan tokoh yang dipercaya",
      "Menambahkan komentar yang memperkeruh suasana",
      "Mengabaikan video itu karena urusan pemilu bukan urusannya"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Membagikan video itu agar masyarakat waspada\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Memeriksa kebenaran video itu melalui sumber resmi dan tidak menyebarkannya sebelum jelas, meski dibagikan tokoh yang dipercaya\".",
      B: "Salah, karena \"Mempercayai video itu karena dibagikan tokoh yang dipercaya dan tampilannya sangat meyakinkan\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Memeriksa kebenaran video itu melalui sumber resmi dan tidak menyebarkannya sebelum jelas, meski dibagikan tokoh yang dipercaya\".",
      C: "Benar, karena sikap tersebut — memeriksa kebenaran video itu melalui sumber resmi dan tidak menyebarkannya sebelum jelas, meski dibagikan tokoh yang dipercaya — merupakan wujud nasionalisme yang ditanyakan soal.",
      D: "Salah, karena \"Menambahkan komentar yang memperkeruh suasana\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Memeriksa kebenaran video itu melalui sumber resmi dan tidak menyebarkannya sebelum jelas, meski dibagikan tokoh yang dipercaya\".",
      E: "Salah, karena mengabaikan masalah tanpa peduli dampaknya bukan sikap bela negara; berita harus diperiksa kebenarannya dan tidak disebarkan bila belum terverifikasi."
    },
    image: null,
    boss: 5
  },
  {
    id: 274,
    code: "WB5-04",
    cat: "Nasionalisme",
    type: "Studi kasus sikap nasionalis",
    q: "Seorang diplomat Indonesia mempertahankan kedaulatan negaranya dalam forum internasional meskipun ditekan negara besar. Negara besar itu mengancam memutus kerja sama ekonomi bila Indonesia tidak melunak. Dua sikap dipertimbangkan: menyampaikan sikap tegas dengan bahasa diplomatik yang tetap membuka ruang kerja sama, atau melunak demi menjaga kerja sama ekonomi. Sikap diplomat yang paling mencerminkan nasionalisme adalah…",
    options: [
      "Menyerah pada tekanan negara besar demi menjaga kerja sama ekonomi",
      "Menyampaikan sikap tegas dan memutuskan kerja sama ekonomi itu sementara, agar negara besar itu menghormati kedaulatan Indonesia",
      "Mengabaikan forum internasional itu",
      "Membela kedaulatan bangsa tanpa gentar dengan bahasa diplomatik yang tegas sekaligus menjaga jalur diplomasi agar kerja sama tetap berjalan",
      "Menyampaikan sikap Indonesia hanya melalui media sosial"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Menyerah pada tekanan negara besar demi menjaga kerja sama ekonomi\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Membela kedaulatan bangsa tanpa gentar dengan bahasa diplomatik yang tegas sekaligus menjaga jalur diplomasi agar kerja sama tetap berjalan\".",
      B: "Salah, karena \"Menyampaikan sikap tegas dan memutuskan kerja sama ekonomi itu sementara, agar negara besar itu menghormati kedaulatan Indonesia\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Membela kedaulatan bangsa tanpa gentar dengan bahasa diplomatik yang tegas sekaligus menjaga jalur diplomasi agar kerja sama tetap berjalan\".",
      C: "Salah, karena mengabaikan masalah tanpa peduli dampaknya bukan sikap bela negara; berita harus diperiksa kebenarannya dan tidak disebarkan bila belum terverifikasi.",
      D: "Benar, karena sikap tersebut — membela kedaulatan bangsa tanpa gentar dengan bahasa diplomatik yang tegas sekaligus menjaga jalur diplomasi agar kerja sama tetap berjalan — merupakan wujud nasionalisme yang ditanyakan soal.",
      E: "Salah, karena \"Menyampaikan sikap Indonesia hanya melalui media sosial\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Membela kedaulatan bangsa tanpa gentar dengan bahasa diplomatik yang tegas sekaligus menjaga jalur diplomasi agar kerja sama tetap berjalan\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 275,
    code: "WB5-05",
    cat: "Nasionalisme",
    type: "Sejarah perjuangan bangsa",
    q: "Dalam sidang PPKI tanggal 18 Agustus 1945, tiga keputusan penting diambil. Seorang siswa mengaitkannya dengan sidang BPUPKI dan menyimpulkan BPUPKI yang mengesahkan UUD 1945. Pernyataan yang benar tentang sidang PPKI adalah…",
    options: [
      "PPKI mengesahkan UUD 1945 dan memilih presiden pada 17 Agustus 1945",
      "BPUPKI yang mengesahkan UUD 1945 dan memilih presiden pertama",
      "PPKI merumuskan dasar negara pada 1 Juni 1945",
      "PPKI membubarkan BPUPKI sebelum proklamasi",
      "PPKI mengesahkan UUD 1945, memilih Soekarno sebagai presiden dan Hatta sebagai wakil presiden, serta membentuk KNIP"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"PPKI mengesahkan UUD 1945, memilih Soekarno sebagai presiden dan Hatta sebagai wakil presiden, serta membentuk KNIP\"; opsi ini menyatakan \"PPKI mengesahkan UUD 1945 dan memilih presiden pada 17 Agustus 1945\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"PPKI mengesahkan UUD 1945, memilih Soekarno sebagai presiden dan Hatta sebagai wakil presiden, serta membentuk KNIP\"; opsi ini menyatakan \"BPUPKI yang mengesahkan UUD 1945 dan memilih presiden pertama\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"PPKI mengesahkan UUD 1945, memilih Soekarno sebagai presiden dan Hatta sebagai wakil presiden, serta membentuk KNIP\"; opsi ini menyatakan \"PPKI merumuskan dasar negara pada 1 Juni 1945\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"PPKI mengesahkan UUD 1945, memilih Soekarno sebagai presiden dan Hatta sebagai wakil presiden, serta membentuk KNIP\"; opsi ini menyatakan \"PPKI membubarkan BPUPKI sebelum proklamasi\", yang tidak sesuai dengan fakta tersebut.",
      E: "Benar, karena sikap tersebut — PPKI mengesahkan UUD 1945, memilih Soekarno sebagai presiden dan Hatta sebagai wakil presiden, serta membentuk KNIP — merupakan wujud nasionalisme yang ditanyakan soal."
    },
    image: null,
    boss: 5
  },
  {
    id: 276,
    code: "WB5-06",
    cat: "Nasionalisme",
    type: "Nasionalisme di era digital",
    q: "Teknologi kecerdasan buatan (AI) dapat membuat konten budaya palsu yang tampak asli dan menyebar luas di media sosial. Sebagian konten itu memadukan unsur budaya asli dengan unsur rekaan sehingga sulit dibedakan. Sikap generasi muda yang paling mencerminkan nasionalisme di tengah perkembangan teknologi ini adalah…",
    options: [
      "Menolak semua teknologi AI karena dianggap berbahaya",
      "Menerima semua konten AI tanpa memeriksa kebenarannya",
      "Menggunakan AI secara kritis, memeriksa kebenaran konten budaya pada sumber tepercaya, dan mempromosikan budaya asli Indonesia, termasuk saat konten palsu itu memadukan unsur asli dan rekaan",
      "Membiarkan konten budaya palsu menyebar karena tidak merugikan",
      "Menyerahkan urusan budaya palsu kepada pemerintah saja"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Menolak semua teknologi AI karena dianggap berbahaya\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menggunakan AI secara kritis, memeriksa kebenaran konten budaya pada sumber tepercaya, dan mempromosikan budaya asli Indonesia, termasuk saat konten…\".",
      B: "Salah, karena \"Menerima semua konten AI tanpa memeriksa kebenarannya\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menggunakan AI secara kritis, memeriksa kebenaran konten budaya pada sumber tepercaya, dan mempromosikan budaya asli Indonesia, termasuk saat konten…\".",
      C: "Benar, karena sikap tersebut — menggunakan AI secara kritis, memeriksa kebenaran konten budaya pada sumber tepercaya, dan mempromosikan budaya asli Indonesia, termasuk saat konten palsu itu memadukan unsur asli dan rekaan — merupakan wujud nasionalisme yang ditanyakan soal.",
      D: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur.",
      E: "Salah, karena \"Menyerahkan urusan budaya palsu kepada pemerintah saja\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menggunakan AI secara kritis, memeriksa kebenaran konten budaya pada sumber tepercaya, dan mempromosikan budaya asli Indonesia, termasuk saat konten…\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 277,
    code: "WB5-07",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Dua kasus: (1) Seorang pengusaha memberi uang kepada pejabat agar memenangkan tendernya; (2) Seorang rekanan memberi parsel kepada pejabat setelah proyek selesai. Seorang siswa menyimpulkan keduanya adalah suap. Kesimpulan itu…",
    options: [
      "Benar, karena keduanya pemberian kepada pejabat",
      "Benar, karena keduanya berkaitan dengan jabatan pejabat",
      "Salah, karena keduanya adalah gratifikasi",
      "Salah sebagian, karena kasus (1) adalah gratifikasi dan kasus (2) adalah suap",
      "Salah sebagian: suap diberikan untuk memengaruhi keputusan pejabat, sedangkan gratifikasi adalah pemberian yang berkaitan dengan jabatan dan wajib dilaporkan; kasus (1) adalah suap dan kasus (2) adalah gratifikasi"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena kesimpulan \"Benar, karena keduanya pemberian kepada pejabat\" keliru: tidak semua pemberian kepada pejabat adalah suap — kasus (1) adalah suap karena uang diberikan untuk memengaruhi keputusan pejabat, sedangkan kasus (2) adalah gratifikasi karena berkaitan dengan jabatan tanpa memengaruhi keputusan.",
      B: "Salah, karena kesimpulan \"Benar, karena keduanya berkaitan dengan jabatan pejabat\" keliru: berkaitan dengan jabatan saja tidak membuat keduanya suap — kasus (1) adalah suap karena uang diberikan agar pejabat memenangkan tendernya, sedangkan kasus (2) adalah gratifikasi.",
      C: "Salah, karena kesimpulan \"Salah, karena keduanya adalah gratifikasi\" keliru: kasus (1) bukan gratifikasi, melainkan suap, karena uang diberikan agar pejabat memenangkan tendernya.",
      D: "Salah, karena kesimpulan \"Salah sebagian, karena kasus (1) adalah gratifikasi dan kasus (2) adalah suap\" terbalik: kasus (1) adalah suap dan kasus (2) adalah gratifikasi, bukan sebaliknya.",
      E: "Benar, karena sikap tersebut — salah sebagian: suap diberikan untuk memengaruhi keputusan pejabat, sedangkan gratifikasi adalah pemberian yang berkaitan dengan jabatan dan wajib dilaporkan; kasus (1) adalah suap dan kasus (2) adalah gratifikasi — merupakan wujud integritas yang ditanyakan soal."
    },
    image: null,
    boss: 5
  },
  {
    id: 278,
    code: "WB5-08",
    cat: "Integritas",
    type: "Konsistensi sikap-ucapan-tindakan",
    q: "Seorang ASN menolak 'uang pelicin' dari calon peserta seleksi CPNS. Calon itu kemudian meminta bantuan melalui keluarga ASN dengan alasan sudah menjadi kebiasaan. ASN itu menolak lagi. Dua langkah lanjutan dipertimbangkan: melaporkan percobaan itu, atau cukup menolak karena seleksi belum dipengaruhi. Sikap ASN itu yang paling menunjukkan integritas adalah…",
    options: [
      "Menolak lagi dan melaporkan percobaan itu, karena integritas berarti kejujuran yang berlaku untuk semua orang tanpa terkecuali, termasuk saat godaan datang melalui keluarga dan dalih kebiasaan",
      "Menolak lagi dan melupakannya karena seleksi belum dipengaruhi",
      "Menerima uang itu karena sudah menjadi kebiasaan",
      "Menolak yang pertama tetapi menerima yang kedua karena melalui keluarga",
      "Meminta keluarga menyimpan uang itu agar tidak tercatat"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — menolak lagi dan melaporkan percobaan itu, karena integritas berarti kejujuran yang berlaku untuk semua orang tanpa terkecuali, termasuk saat godaan datang melalui keluarga dan dalih kebiasaan — merupakan wujud integritas yang ditanyakan soal.",
      B: "Salah, karena \"Menolak lagi dan melupakannya karena seleksi belum dipengaruhi\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak lagi dan melaporkan percobaan itu, karena integritas berarti kejujuran yang berlaku untuk semua orang tanpa terkecuali, termasuk saat godaan…\".",
      C: "Salah, karena menerima imbalan yang berkaitan dengan jabatan, padahal gratifikasi sekecil apa pun dilarang.",
      D: "Salah, karena \"Menolak yang pertama tetapi menerima yang kedua karena melalui keluarga\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak lagi dan melaporkan percobaan itu, karena integritas berarti kejujuran yang berlaku untuk semua orang tanpa terkecuali, termasuk saat godaan…\".",
      E: "Salah, karena \"Meminta keluarga menyimpan uang itu agar tidak tercatat\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak lagi dan melaporkan percobaan itu, karena integritas berarti kejujuran yang berlaku untuk semua orang tanpa terkecuali, termasuk saat godaan…\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 279,
    code: "WB5-09",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang ASN menemukan kesalahan dalam laporan keuangan tahun lalu yang sudah diaudit dan dinyatakan wajar. Kesalahan itu membuat keuangan instansi terlihat lebih baik dari keadaan sebenarnya. Dua langkah dipertimbangkan: melaporkan dan memperbaiki kesalahan itu, atau membiarkannya karena laporan sudah diaudit dan kesalahan itu menguntungkan instansi. Sikap ASN yang paling berintegritas adalah…",
    options: [
      "Membiarkan kesalahan itu karena laporan sudah diaudit",
      "Menyembunyikan kesalahan itu demi nama baik instansi",
      "Mengikuti kesalahan itu agar laporan tetap konsisten",
      "Melaporkan dan memperbaiki kesalahan itu meskipun laporan sudah diaudit dan kesalahan itu menguntungkan instansi",
      "Meminta rekan lain yang memperbaiki kesalahan itu"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Membiarkan kesalahan itu karena laporan sudah diaudit\" berarti membiarkan kesalahan, bukan mengakui dan memperbaikinya sesuai prosedur; sikap yang benar adalah \"Melaporkan dan memperbaiki kesalahan itu meskipun laporan sudah diaudit dan kesalahan itu menguntungkan instansi\".",
      B: "Salah, karena \"Menyembunyikan kesalahan itu demi nama baik instansi\" berarti menyembunyikan kesalahan, bukan mengakui dan memperbaikinya sesuai prosedur; sikap yang benar adalah \"Melaporkan dan memperbaiki kesalahan itu meskipun laporan sudah diaudit dan kesalahan itu menguntungkan instansi\".",
      C: "Salah, karena jawaban yang benar adalah \"Melaporkan dan memperbaiki kesalahan itu meskipun laporan sudah diaudit dan kesalahan itu menguntungkan instansi\"; opsi ini menyatakan \"Mengikuti kesalahan itu agar laporan tetap konsisten\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap tersebut — melaporkan dan memperbaiki kesalahan itu meskipun laporan sudah diaudit dan kesalahan itu menguntungkan instansi — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena jawaban yang benar adalah \"Melaporkan dan memperbaiki kesalahan itu meskipun laporan sudah diaudit dan kesalahan itu menguntungkan instansi\"; opsi ini menyatakan \"Meminta rekan lain yang memperbaiki kesalahan itu\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 5
  },
  {
    id: 280,
    code: "WB5-10",
    cat: "Integritas",
    type: "Studi kasus gratifikasi",
    q: "Seorang ASN menerima hadiah dari rekanan setelah proyek yang ia awasi selesai dan diaudit dengan hasil wajar. Rekanan itu berkata hadiah itu sekadar ucapan terima kasih dan tidak akan memengaruhi proyek berikutnya. ASN itu menolak. Dua langkah lanjutan dipertimbangkan: melaporkan pemberian itu, atau cukup menolak karena proyek sudah selesai dan diaudit. Sikap ASN yang paling berintegritas adalah…",
    options: [
      "Menerima hadiah itu karena proyek sudah selesai dan diaudit",
      "Menolak hadiah itu dan melaporkan pemberian itu, karena hadiah tetap berkaitan dengan jabatannya meski proyek sudah selesai dan diaudit",
      "Menerima hadiah itu lalu membagikannya kepada tim proyek",
      "Menolak hadiah itu saja tanpa melapor, karena proyek sudah selesai dan tidak ada yang dirugikan",
      "Menerima hadiah itu karena rekanan memberikannya dengan tulus"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Menerima hadiah itu karena proyek sudah selesai dan diaudit\" berarti menerima imbalan yang berkaitan dengan jabatan; pemberian tetap berkaitan dengan jabatan meski proyek sudah selesai, dan sikap yang benar adalah \"Menolak hadiah itu dan melaporkan pemberian itu, karena hadiah tetap berkaitan dengan jabatannya meski proyek sudah selesai dan…\".",
      B: "Benar, karena sikap tersebut — menolak hadiah itu dan melaporkan pemberian itu, karena hadiah tetap berkaitan dengan jabatannya meski proyek sudah selesai dan diaudit — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena \"Menerima hadiah itu lalu membagikannya kepada tim proyek\" berarti menerima imbalan yang berkaitan dengan jabatan; membagikannya kepada orang lain tidak menghapus sifat gratifikasi, dan sikap yang benar adalah \"Menolak hadiah itu dan melaporkan pemberian itu, karena hadiah tetap berkaitan dengan jabatannya meski proyek sudah selesai dan…\".",
      D: "Salah, karena tindakan ini hanya sebagian dari yang diperlukan; yang tepat adalah melakukan keduanya, yaitu klarifikasi dengan bukti dan pelaporan.",
      E: "Salah, karena \"Menerima hadiah itu karena rekanan memberikannya dengan tulus\" berarti menerima imbalan yang berkaitan dengan jabatan; ketulusan pemberi tidak mengubah sifat gratifikasi yang berkaitan dengan jabatan, dan sikap yang benar adalah \"Menolak hadiah itu dan melaporkan pemberian itu, karena hadiah tetap berkaitan dengan jabatannya meski proyek sudah selesai dan…\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 281,
    code: "WB5-11",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang ASN menolak menandatangani laporan pertanggungjawaban kegiatan fiktif meski diancam dipindahkan ke daerah terpencil. Atasannya berkata pemindahan itu demi penyegaran, bukan ancaman. ASN itu tetap menolak. Dua langkah lanjutan dipertimbangkan: melaporkan kegiatan fiktif itu melalui jalur pengaduan, atau menyebarkannya ke media sosial agar cepat ditangani. Sikap ASN itu yang paling mencerminkan kejujuran dalam jabatan adalah…",
    options: [
      "Menandatangani laporan itu karena pemindahan itu demi penyegaran",
      "Menolak menandatangani dan melaporkan kegiatan fiktif itu melalui jalur pengaduan, karena kejujuran dalam jabatan berarti menolak mengesahkan sesuatu yang tidak sesuai fakta walau ancaman dibungkus sebagai keputusan biasa",
      "Menolak menandatangani dan menyebarkannya ke media sosial agar cepat ditangani",
      "Menandatangani laporan itu dengan catatan kecil di bawah tanda tangannya",
      "Meminta rekan lain yang menandatangani laporan itu"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Menandatangani laporan itu karena pemindahan itu demi penyegaran\" berarti mengesahkan dokumen yang tidak sesuai fakta; sikap yang benar adalah \"Menolak menandatangani dan melaporkan kegiatan fiktif itu melalui jalur pengaduan, karena kejujuran dalam jabatan berarti menolak…\".",
      B: "Benar, karena sikap tersebut — menolak menandatangani dan melaporkan kegiatan fiktif itu melalui jalur pengaduan, karena kejujuran dalam jabatan berarti menolak mengesahkan sesuatu yang tidak sesuai fakta walau ancaman dibungkus sebagai keputusan biasa — merupakan wujud integritas yang ditanyakan soal.",
      C: "Salah, karena \"Menolak menandatangani dan menyebarkannya ke media sosial agar cepat ditangani\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menolak menandatangani dan melaporkan kegiatan fiktif itu melalui jalur pengaduan, karena kejujuran dalam jabatan berarti menolak mengesahkan sesuatu…\".",
      D: "Salah, karena \"Menandatangani laporan itu dengan catatan kecil di bawah tanda tangannya\" berarti mengesahkan dokumen yang tidak sesuai fakta; sikap yang benar adalah \"Menolak menandatangani dan melaporkan kegiatan fiktif itu melalui jalur pengaduan, karena kejujuran dalam jabatan berarti menolak…\".",
      E: "Salah, karena \"Meminta rekan lain yang menandatangani laporan itu\" berarti melempar tanggung jawab kepada orang lain, bukan mengakui kesalahan sendiri; sikap yang benar adalah \"Menolak menandatangani dan melaporkan kegiatan fiktif itu melalui jalur pengaduan, karena kejujuran dalam jabatan berarti menolak…\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 282,
    code: "WB5-12",
    cat: "Integritas",
    type: "Kejujuran dalam jabatan",
    q: "Seorang ASN menemukan bukti korupsi yang dilakukan atasannya dan diancam akan dimutasi jika melaporkan. Dua jalur dipertimbangkan: melaporkan melalui jalur pengaduan internal, atau melaporkan langsung ke aparat penegak hukum. ASN itu memilih jalur pengaduan internal yang melindungi pelapor. Sikap ASN yang paling berintegritas adalah…",
    options: [
      "Menyembunyikan bukti itu demi keamanan jabatannya",
      "Meminta bagian dari hasil korupsi itu",
      "Mengikuti perintah atasan agar tidak dimutasi",
      "Melaporkan temuan itu melalui jalur pengaduan yang berlaku meskipun ada risiko bagi dirinya, karena jalur itu melindungi pelapor dan kebenaran lebih utama daripada keamanan jabatan",
      "Menyebarkan bukti itu ke media sosial agar cepat ditangani"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena menutupi kesalahan, padahal kejujuran menuntut kesalahan diakui dan diperbaiki sesuai prosedur.",
      B: "Salah, karena meminta bagian keuntungan dari pelanggaran justru ikut terlibat dalam pelanggaran itu.",
      C: "Salah, karena \"Mengikuti perintah atasan agar tidak dimutasi\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Melaporkan temuan itu melalui jalur pengaduan yang berlaku meskipun ada risiko bagi dirinya, karena jalur itu melindungi pelapor dan kebenaran lebih…\".",
      D: "Benar, karena sikap tersebut — melaporkan temuan itu melalui jalur pengaduan yang berlaku meskipun ada risiko bagi dirinya, karena jalur itu melindungi pelapor dan kebenaran lebih utama daripada keamanan jabatan — merupakan wujud integritas yang ditanyakan soal.",
      E: "Salah, karena \"Menyebarkan bukti itu ke media sosial agar cepat ditangani\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Melaporkan temuan itu melalui jalur pengaduan yang berlaku meskipun ada risiko bagi dirinya, karena jalur itu melindungi pelapor dan kebenaran lebih…\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 283,
    code: "WB5-13",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang pemuda menolak tawaran bekerja untuk organisasi yang menyebarkan paham anti-Pancasila, meskipun gajinya sangat besar dan ia sedang membutuhkan uang untuk pengobatan ibunya. Ia kemudian mengajak teman-temannya mempelajari Pancasila dan melaporkan organisasi itu kepada pihak berwenang. Penolakan pemuda itu merupakan wujud nilai dasar bela negara…",
    options: [
      "Kemampuan awal bela negara",
      "Cinta tanah air",
      "Sadar berbangsa dan bernegara",
      "Rela berkorban untuk bangsa dan negara",
      "Setia pada Pancasila sebagai ideologi negara"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      B: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      C: "Salah, karena \"Sadar berbangsa dan bernegara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      D: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"setia pada pancasila sebagai ideologi negara\".",
      E: "Benar, karena seorang pemuda menolak tawaran bekerja untuk organisasi yang menyebarkan paham anti-Pancasila, meskipun gajinya sangat besar dan ia sedang membutuhkan uang untuk pengobatan ibunya. Ia kemudian mengajak teman-temannya mempelajari Pancasila dan melaporkan organisasi itu kepada pihak berwenang. Penolakan pemuda itu merupakan wujud nilai dasar bela negara setia pada Pancasila sebagai ideologi negara."
    },
    image: null,
    boss: 5
  },
  {
    id: 284,
    code: "WB5-14",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Bela negara bagi warga berkebutuhan khusus dapat diwujudkan melalui pengabdian sesuai kemampuan dan profesi. Dua warga pengguna kursi roda bertanya bentuk bela negara yang sesuai: seorang guru dan seorang programmer. Seorang ASN menjelaskan bahwa keduanya dapat membela negara melalui profesinya masing-masing. Penjelasan yang paling tepat adalah…",
    options: [
      "Guru itu mengajar dengan sungguh-sungguh dan menanamkan nilai kebangsaan kepada muridnya, sedangkan programmer itu membuat aplikasi yang bermanfaat bagi masyarakat, karena bela negara diwujudkan melalui pengabdian sesuai kemampuan dan profesi",
      "Keduanya wajib mengikuti wajib militer tanpa pengecualian",
      "Keduanya dibebaskan dari semua kewajiban negara",
      "Keduanya harus menolak semua bentuk pengabdian",
      "Keduanya hanya dapat membela negara melalui sumbangan uang"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — guru itu mengajar dengan sungguh-sungguh dan menanamkan nilai kebangsaan kepada muridnya, sedangkan programmer itu membuat aplikasi yang bermanfaat bagi masyarakat, karena bela negara diwujudkan melalui pengabdian sesuai kemampuan dan profesi — merupakan wujud bela negara yang ditanyakan soal.",
      B: "Salah, karena \"Keduanya wajib mengikuti wajib militer tanpa pengecualian\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Guru itu mengajar dengan sungguh-sungguh dan menanamkan nilai kebangsaan kepada muridnya, sedangkan programmer itu membuat aplikasi yang bermanfaat…\".",
      C: "Salah, karena \"Keduanya dibebaskan dari semua kewajiban negara\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Guru itu mengajar dengan sungguh-sungguh dan menanamkan nilai kebangsaan kepada muridnya, sedangkan programmer itu membuat aplikasi yang bermanfaat…\".",
      D: "Salah, karena \"Keduanya harus menolak semua bentuk pengabdian\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Guru itu mengajar dengan sungguh-sungguh dan menanamkan nilai kebangsaan kepada muridnya, sedangkan programmer itu membuat aplikasi yang bermanfaat…\".",
      E: "Salah, karena \"Keduanya hanya dapat membela negara melalui sumbangan uang\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Guru itu mengajar dengan sungguh-sungguh dan menanamkan nilai kebangsaan kepada muridnya, sedangkan programmer itu membuat aplikasi yang bermanfaat…\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 285,
    code: "WB5-15",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang warga negara menolak ajakan untuk tidak membayar pajak dengan alasan pajak hanya menguntungkan pemerintah. Warga itu juga aktif dalam kerja bakti membersihkan lingkungan. Seorang siswa bertanya nilai dasar bela negara apa yang paling tampak dari penolakan membayar pajak itu. Jawaban yang tepat adalah…",
    options: [
      "Kemampuan awal bela negara",
      "Cinta tanah air",
      "Sadar berbangsa dan bernegara",
      "Rela berkorban untuk bangsa dan negara",
      "Setia pada Pancasila sebagai ideologi negara"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena \"Kemampuan awal bela negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\".",
      B: "Salah, karena \"Cinta tanah air\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\".",
      C: "Benar, karena seorang warga negara menolak ajakan untuk tidak membayar pajak dengan alasan pajak hanya menguntungkan pemerintah. Warga itu juga aktif dalam kerja bakti membersihkan lingkungan. Seorang siswa bertanya nilai dasar bela negara apa yang paling tampak dari penolakan membayar pajak itu. Jawaban yang tepat adalah sadar berbangsa dan bernegara.",
      D: "Salah, karena \"Rela berkorban untuk bangsa dan negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\".",
      E: "Salah, karena \"Setia pada Pancasila sebagai ideologi negara\" memang salah satu nilai dasar bela negara, tetapi bukan nilai yang digambarkan dalam soal; yang digambarkan adalah \"sadar berbangsa dan bernegara\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 286,
    code: "WB5-16",
    cat: "Bela Negara",
    type: "Nilai dasar bela negara",
    q: "Seorang warga negara mengaku setia pada Pancasila, tetapi ia menyebarkan ujaran kebencian terhadap kelompok lain dan menolak bermusyawarah. Seorang tetangga mengingatkannya bahwa setia pada Pancasila berarti mengamalkannya, bukan sekadar mengucapkannya. Sikap yang paling mencerminkan setia pada Pancasila adalah…",
    options: [
      "Mengucapkan Pancasila setiap hari tanpa mengamalkannya",
      "Menyebarkan ujaran kebencian terhadap kelompok lain",
      "Menolak bermusyawarah dengan kelompok yang berbeda",
      "Membela Pancasila dengan kekerasan terhadap yang berbeda pendapat",
      "Mengamalkan nilai-nilai Pancasila dalam kehidupan sehari-hari, seperti menghormati perbedaan dan bermusyawarah menyelesaikan masalah"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Mengucapkan Pancasila setiap hari tanpa mengamalkannya\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengamalkan nilai-nilai Pancasila dalam kehidupan sehari-hari, seperti menghormati perbedaan dan bermusyawarah menyelesaikan masalah\".",
      B: "Salah, karena \"Menyebarkan ujaran kebencian terhadap kelompok lain\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengamalkan nilai-nilai Pancasila dalam kehidupan sehari-hari, seperti menghormati perbedaan dan bermusyawarah menyelesaikan masalah\".",
      C: "Salah, karena \"Menolak bermusyawarah dengan kelompok yang berbeda\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengamalkan nilai-nilai Pancasila dalam kehidupan sehari-hari, seperti menghormati perbedaan dan bermusyawarah menyelesaikan masalah\".",
      D: "Salah, karena \"Membela Pancasila dengan kekerasan terhadap yang berbeda pendapat\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Mengamalkan nilai-nilai Pancasila dalam kehidupan sehari-hari, seperti menghormati perbedaan dan bermusyawarah menyelesaikan masalah\".",
      E: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)."
    },
    image: null,
    boss: 5
  },
  {
    id: 287,
    code: "WB5-17",
    cat: "Bela Negara",
    type: "Hak & kewajiban bela negara",
    q: "Setiap warga negara berhak memperoleh pendidikan bela negara. Seorang warga berkebutuhan khusus menanyakan bentuk pendidikan bela negara yang sesuai baginya. Dua jawaban dipertimbangkan: pendidikan kewarganegaraan yang disesuaikan dengan kemampuannya, atau pelatihan dasar kemiliteran yang disesuaikan dengan kondisinya. Seorang ASN menjelaskan bahwa hak itu diwujudkan melalui…",
    options: [
      "Pendidikan kewarganegaraan yang disesuaikan dengan kemampuan dan kondisi warga, karena pendidikan kewarganegaraan adalah wujud pendidikan bela negara bagi warga sipil, sedangkan pelatihan dasar kemiliteran adalah syarat komponen cadangan",
      "Wajib militer tanpa pengecualian bagi semua warga",
      "Pembebasan dari semua kewajiban negara",
      "Pelatihan militer di luar negeri",
      "Hanya melalui pendidikan di akademi militer"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — pendidikan kewarganegaraan yang disesuaikan dengan kemampuan dan kondisi warga, karena pendidikan kewarganegaraan adalah wujud pendidikan bela negara bagi warga sipil, sedangkan pelatihan dasar kemiliteran adalah syarat komponen cadangan — merupakan wujud bela negara yang ditanyakan soal.",
      B: "Salah, karena \"Wajib militer tanpa pengecualian bagi semua warga\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Pendidikan kewarganegaraan yang disesuaikan dengan kemampuan dan kondisi warga, karena pendidikan kewarganegaraan adalah wujud pendidikan bela negara…\".",
      C: "Salah, karena \"Pembebasan dari semua kewajiban negara\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Pendidikan kewarganegaraan yang disesuaikan dengan kemampuan dan kondisi warga, karena pendidikan kewarganegaraan adalah wujud pendidikan bela negara…\".",
      D: "Salah, karena \"Pelatihan militer di luar negeri\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Pendidikan kewarganegaraan yang disesuaikan dengan kemampuan dan kondisi warga, karena pendidikan kewarganegaraan adalah wujud pendidikan bela negara…\".",
      E: "Salah, karena \"Hanya melalui pendidikan di akademi militer\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Pendidikan kewarganegaraan yang disesuaikan dengan kemampuan dan kondisi warga, karena pendidikan kewarganegaraan adalah wujud pendidikan bela negara…\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 288,
    code: "WB5-18",
    cat: "Bela Negara",
    type: "Bela negara non-militer (profesi)",
    q: "Seorang ibu rumah tangga mengajarkan lagu kebangsaan dan sejarah perjuangan kepada anak-anaknya. Tetangganya berkata hal itu tidak penting karena bukan tugas sekolah. Ibu itu menjawab pendidikan kebangsaan justru dimulai dari keluarga. Dua tahun kemudian anak-anak itu aktif dalam kegiatan pramuka dan menjaga kebersihan lingkungan. Tindakan ibu itu merupakan bela negara karena…",
    options: [
      "Meningkatkan kemampuan menyanyi anak-anaknya",
      "Mendapatkan pujian dari tetangga",
      "Mengisi waktu luang bersama anak-anaknya",
      "Menanamkan nilai kebangsaan dan cinta tanah air melalui pendidikan keluarga sebagai fondasi bela negara, yang tampak pada sikap anak-anaknya kemudian",
      "Membuktikan bahwa ia hafal lagu kebangsaan"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Meningkatkan kemampuan menyanyi anak-anaknya\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menanamkan nilai kebangsaan dan cinta tanah air melalui pendidikan keluarga sebagai fondasi bela negara, yang tampak pada sikap anak-anaknya kemudian\".",
      B: "Salah, karena \"Mendapatkan pujian dari tetangga\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menanamkan nilai kebangsaan dan cinta tanah air melalui pendidikan keluarga sebagai fondasi bela negara, yang tampak pada sikap anak-anaknya kemudian\".",
      C: "Salah, karena motif sekunder yang tidak ada hubungannya dengan pengabdian kepada bangsa.",
      D: "Benar, karena sikap tersebut — menanamkan nilai kebangsaan dan cinta tanah air melalui pendidikan keluarga sebagai fondasi bela negara, yang tampak pada sikap anak-anaknya kemudian — merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      E: "Salah, karena \"Membuktikan bahwa ia hafal lagu kebangsaan\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Menanamkan nilai kebangsaan dan cinta tanah air melalui pendidikan keluarga sebagai fondasi bela negara, yang tampak pada sikap anak-anaknya kemudian\"."
    },
    image: null,
    boss: 5
  },
  {
    id: 289,
    code: "WB5-19",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Sila kelima menekankan keadilan sosial bagi seluruh rakyat Indonesia. Tiga kebijakan diusulkan: (1) subsidi bagi masyarakat miskin; (2) insentif pajak bagi perusahaan besar yang membuka lapangan kerja di daerah tertinggal; (3) pembangunan jalan tol antar kota besar. Seorang siswa bertanya kebijakan mana yang paling langsung mencerminkan sila kelima. Jawaban yang tepat adalah…",
    options: [
      "Kebijakan (2), karena perusahaan besar lebih banyak menyerap tenaga kerja",
      "Tidak satu pun, karena sila kelima hanya tentang pemerataan pembangunan infrastruktur",
      "Kebijakan (3), karena jalan tol mempercepat distribusi barang",
      "Ketiganya sama-sama mencerminkan sila kelima secara setara",
      "Kebijakan (1), karena subsidi bagi masyarakat miskin adalah wujud keadilan sosial yang paling langsung bagi mereka yang paling membutuhkan"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena \"Kebijakan (2), karena perusahaan besar lebih banyak menyerap tenaga kerja\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Kebijakan (1), karena subsidi bagi masyarakat miskin adalah wujud keadilan sosial yang paling langsung bagi mereka yang paling membutuhkan\".",
      B: "Salah, karena \"Tidak satu pun, karena sila kelima hanya tentang pemerataan pembangunan infrastruktur\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Kebijakan (1), karena subsidi bagi masyarakat miskin adalah wujud keadilan sosial yang paling langsung bagi mereka yang paling membutuhkan\".",
      C: "Salah, karena \"Kebijakan (3), karena jalan tol mempercepat distribusi barang\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Kebijakan (1), karena subsidi bagi masyarakat miskin adalah wujud keadilan sosial yang paling langsung bagi mereka yang paling membutuhkan\".",
      D: "Salah, karena \"Ketiganya sama-sama mencerminkan sila kelima secara setara\" bukan sikap yang ditanyakan soal; sikap yang benar adalah \"Kebijakan (1), karena subsidi bagi masyarakat miskin adalah wujud keadilan sosial yang paling langsung bagi mereka yang paling membutuhkan\".",
      E: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia)."
    },
    image: null,
    boss: 5
  },
  {
    id: 290,
    code: "WB5-20",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "Seorang pekerja diupah di bawah ketentuan dan diperlakukan tidak adil, lalu dipecat tanpa alasan yang jelas. Ia mengajukan tuntutan. Dua dasar konstitusional dipertimbangkan: Pasal 27 ayat (2) tentang hak atas pekerjaan dan penghidupan yang layak, dan Pasal 28D ayat (2) tentang hak atas imbalan dan perlakuan yang adil dalam hubungan kerja. Dasar yang paling tepat untuk kasus upah tidak adil itu adalah…",
    options: [
      "Pasal 27 ayat (1) tentang persamaan kedudukan dalam hukum",
      "Pasal 28D ayat (2) tentang hak atas imbalan dan perlakuan yang adil dan layak dalam hubungan kerja",
      "Pasal 27 ayat (2) tentang hak atas pekerjaan dan penghidupan yang layak",
      "Pasal 28E ayat (1) tentang kebebasan beragama",
      "Pasal 31 ayat (1) tentang hak atas pendidikan"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena Pasal 27 ayat (1) UUD 1945 mengatur segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan, bukan ketentuan yang ditanyakan soal.",
      B: "Benar, karena sikap tersebut — pasal 28d ayat (2) tentang hak atas imbalan dan perlakuan yang adil dan layak dalam hubungan kerja — merupakan pengamalan Pancasila sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia).",
      C: "Salah, karena Pasal 27 ayat (2) UUD 1945 mengatur hak warga negara atas pekerjaan dan penghidupan yang layak bagi kemanusiaan, sedangkan ketentuan yang ditanyakan diatur dalam Pasal 28.",
      D: "Salah, karena Pasal 28 UUD 1945 mengatur kemerdekaan berserikat dan berkumpul serta mengeluarkan pikiran lisan dan tulisan, bukan ketentuan yang ditanyakan soal.",
      E: "Salah, karena ketentuan yang ditanyakan soal diatur dalam Pasal 27 ayat (2) UUD 1945 (hak warga negara atas pekerjaan dan penghidupan yang layak bagi kemanusiaan), bukan Pasal 31 ayat (1)."
    },
    image: null,
    boss: 5
  },
  {
    id: 291,
    code: "WB5-21",
    cat: "Empat Konsensus Kebangsaan",
    type: "UUD 1945",
    q: "MPR berwenang mengubah dan menetapkan UUD. Seorang siswa bertanya mengapa DPR tidak dapat mengubah UUD sendiri meski DPR membentuk undang-undang, dan mengapa Mahkamah Konstitusi juga tidak dapat mengubah UUD meski menguji undang-undang. Penjelasan yang benar adalah…",
    options: [
      "Karena DPR hanya berwenang menguji undang-undang terhadap UUD, bukan mengubah UUD",
      "Karena Presiden melarang DPR mengubah UUD",
      "Karena Mahkamah Konstitusi yang mengubah UUD setelah menguji undang-undang",
      "Karena mengubah dan menetapkan UUD adalah kewenangan MPR sebagai lembaga yang mewakili seluruh rakyat, sedangkan DPR berwenang membentuk undang-undang di bawah UUD dan Mahkamah Konstitusi hanya berwenang menguji undang-undang terhadap UUD",
      "Karena UUD tidak dapat diubah oleh lembaga mana pun setelah ditetapkan"
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena \"Karena DPR hanya berwenang menguji undang-undang terhadap UUD, bukan mengubah UUD\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      B: "Salah, karena \"Karena Presiden melarang DPR mengubah UUD\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      C: "Salah, karena \"Karena Mahkamah Konstitusi yang mengubah UUD setelah menguji undang-undang\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      D: "Benar, karena sikap tersebut — karena mengubah dan menetapkan UUD adalah kewenangan MPR sebagai lembaga yang mewakili seluruh rakyat, sedangkan DPR berwenang membentuk undang-undang di bawah UUD dan Mahkamah Konstitusi hanya berwenang menguji undang-undang terhadap UUD — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      E: "Salah, karena \"Karena UUD tidak dapat diubah oleh lembaga mana pun setelah ditetapkan\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal."
    },
    image: null,
    boss: 5
  },
  {
    id: 292,
    code: "WB5-22",
    cat: "Empat Konsensus Kebangsaan",
    type: "NKRI",
    q: "Seorang siswa menyimpulkan Indonesia adalah negara federal karena daerahnya memiliki otonomi dan boleh membuat peraturan sendiri. Dua kesalahan dalam kesimpulan itu adalah…",
    options: [
      "Otonomi seluas-luasnya dalam bingkai NKRI, sedangkan negara federal terdiri atas negara-negara bagian yang berdaulat; daerah otonom hanya membuat peraturan daerah, bukan undang-undang dasar sendiri",
      "Otonomi terbatas hanya untuk daerah tertentu dan daerah tidak boleh membuat peraturan",
      "Pemerintahan sentralistik tanpa otonomi dan daerah tidak memiliki kewenangan apa pun",
      "Pemerintahan federal dengan negara bagian yang masing-masing berdaulat penuh",
      "Otonomi tanpa batas dan tanpa pengawasan dari pemerintah pusat"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — otonomi seluas-luasnya dalam bingkai NKRI, sedangkan negara federal terdiri atas negara-negara bagian yang berdaulat; daerah otonom hanya membuat peraturan daerah, bukan undang-undang dasar sendiri — merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      B: "Salah, karena \"Otonomi terbatas hanya untuk daerah tertentu dan daerah tidak boleh membuat peraturan\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      C: "Salah, karena \"Pemerintahan sentralistik tanpa otonomi dan daerah tidak memiliki kewenangan apa pun\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      D: "Salah, karena \"Pemerintahan federal dengan negara bagian yang masing-masing berdaulat penuh\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal.",
      E: "Salah, karena \"Otonomi tanpa batas dan tanpa pengawasan dari pemerintah pusat\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud pengamalan empat konsensus kebangsaan yang ditanyakan soal."
    },
    image: null,
    boss: 5
  },
  {
    id: 293,
    code: "WB5-23",
    cat: "Empat Konsensus Kebangsaan",
    type: "Bhinneka Tunggal Ika",
    q: "Semboyan Bhinneka Tunggal Ika menegaskan keberagaman sebagai kekayaan bangsa. Dua pendapat muncul: keberagaman harus diseragamkan agar persatuan kuat, atau keberagaman harus dibiarkan tanpa persatuan agar tiap kelompok bebas. Seorang siswa menilai kedua pendapat itu keliru. Penilaian yang benar adalah…",
    options: [
      "Keberagaman memang sumber perpecahan yang harus dihilangkan",
      "Persatuan dalam Bhinneka Tunggal Ika justru dibangun di atas keberagaman yang dijaga, bukan dengan menyeragamkan seluruh budaya menjadi satu dan bukan dengan membiarkan tiap kelompok berjalan sendiri",
      "Keberagaman adalah hambatan bagi pembangunan nasional",
      "Keberagaman adalah alasan untuk memisahkan diri dari NKRI",
      "Keberagaman harus diseragamkan menjadi satu budaya"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena \"Keberagaman memang sumber perpecahan yang harus dihilangkan\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      B: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      C: "Salah, karena \"Keberagaman adalah hambatan bagi pembangunan nasional\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      D: "Salah, karena \"Keberagaman adalah alasan untuk memisahkan diri dari NKRI\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      E: "Salah, karena \"Keberagaman harus diseragamkan menjadi satu budaya\" tidak sesuai dengan fakta yang ditanyakan soal; sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia)."
    },
    image: null,
    boss: 5
  },
  {
    id: 294,
    code: "WB5-24",
    cat: "Empat Konsensus Kebangsaan",
    type: "Pancasila",
    q: "Hubungan antar sila bersifat hierarkis dan saling mengisi. Seorang siswa memberi contoh: kebijakan bantuan sosial bagi fakir miskin (sila kelima) harus dilaksanakan dengan musyawarah (sila keempat) dan tidak membedakan agama penerimanya (sila pertama). Temannya menyimpulkan contoh itu menunjukkan sila kelima berdiri sendiri karena bantuan sosial hanya soal ekonomi. Kesimpulan teman itu keliru karena…",
    options: [
      "Setiap sila berdiri sendiri tanpa hubungan dengan sila lain, sehingga contoh itu hanya menunjukkan sila kelima",
      "Sila pertama lebih penting daripada sila lainnya",
      "Sila kelima hanya berlaku untuk bidang ekonomi dan tidak berkaitan dengan musyawarah atau agama",
      "Sila kedua dan ketiga tidak berkaitan dengan sila lainnya sehingga contoh itu tidak lengkap",
      "Kelima sila merupakan satu kesatuan yang utuh dan tidak dapat dipisahkan, sehingga contoh itu justru menunjukkan sila kelima dilaksanakan bersama sila pertama dan keempat"
    ],
    k: "E",
    expOpts: {
      A: "Salah, karena fakta yang benar adalah \"Kelima sila merupakan satu kesatuan yang utuh dan tidak dapat dipisahkan, sehingga contoh itu justru menunjukkan sila…\", sedangkan opsi ini menyatakan hal yang berbeda dan tidak sesuai dengan yang ditanyakan soal.",
      B: "Salah, karena ini sila ke-1 (Ketuhanan Yang Maha Esa), bukan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang ditanyakan soal.",
      C: "Salah, karena ini sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan), bukan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang ditanyakan soal.",
      D: "Salah, karena ini sila ke-2 (Kemanusiaan yang Adil dan Beradab), bukan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang ditanyakan soal.",
      E: "Benar, karena opsi ini menyebut sila ke-1 (Ketuhanan Yang Maha Esa), yaitu sila yang ditanyakan soal."
    },
    image: null,
    boss: 5
  },
  {
    id: 295,
    code: "WB5-25",
    cat: "Bahasa Indonesia",
    type: "Kata baku",
    q: "Perhatikan kalimat: 'Kegiatan ini sudah berjalan dengan baik, tetapi masih memerlukan perbaikan dalam hal mempraktekkan prosedur yang berlaku dan kerjasama antar divisi.' Kata-kata yang penulisannya belum baku dan perbaikannya yang tepat adalah…",
    options: [
      "Tidak ada kata yang belum baku",
      "'berjalan' seharusnya 'ber-jalan' dan 'memerlukan' seharusnya 'membutuhkan'",
      "'mempraktekkan' dan 'kerjasama' — seharusnya 'mempraktikkan' dan 'kerja sama'",
      "'memerlukan' seharusnya 'membutuhkan' dan 'berlaku' seharusnya 'ber-laku'",
      "'prosedur' seharusnya 'prosedure' dan 'divisi' seharusnya 'difisi'"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"'mempraktekkan' dan 'kerjasama' — seharusnya 'mempraktikkan' dan 'kerja sama'\"; opsi ini menyatakan \"Tidak ada kata yang belum baku\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"'mempraktekkan' dan 'kerjasama' — seharusnya 'mempraktikkan' dan 'kerja sama'\"; opsi ini menyatakan \"'berjalan' seharusnya 'ber-jalan' dan 'memerlukan' seharusnya 'membutuhkan'\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena sikap tersebut — 'mempraktekkan' dan 'kerjasama' — seharusnya 'mempraktikkan' dan 'kerja sama' — merupakan wujud nilai yang ditanyakan soal.",
      D: "Salah, karena jawaban yang benar adalah \"'mempraktekkan' dan 'kerjasama' — seharusnya 'mempraktikkan' dan 'kerja sama'\"; opsi ini menyatakan \"'memerlukan' seharusnya 'membutuhkan' dan 'berlaku' seharusnya 'ber-laku'\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"'mempraktekkan' dan 'kerjasama' — seharusnya 'mempraktikkan' dan 'kerja sama'\"; opsi ini menyatakan \"'prosedur' seharusnya 'prosedure' dan 'divisi' seharusnya 'difisi'\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 5
  },
  {
    id: 296,
    code: "WB5-26",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Perhatikan dua kalimat: (1) 'Olah raga pagi menyehatkan badan.' (2) 'Sekedar mengingatkan, olahraga sore juga baik untuk kesehatan.' Kesalahan ejaan pada kedua kalimat itu adalah…",
    options: [
      "Penulisan 'pagi' seharusnya 'pagi-pagi' dan 'sore' seharusnya 'sore-sore'",
      "Penulisan 'Olah raga' pada kalimat (1) seharusnya 'Olahraga' dan 'Sekedar' pada kalimat (2) seharusnya 'Sekadar'",
      "Penulisan 'menyehatkan' seharusnya 'menyehat-kan' dan 'kesehatan' seharusnya 'kesehat-an'",
      "Penulisan 'badan' seharusnya 'ba-dan' dan 'baik' seharusnya 'ba-ik'",
      "Tidak ada kesalahan ejaan pada kedua kalimat tersebut"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Penulisan 'Olah raga' pada kalimat (1) seharusnya 'Olahraga' dan 'Sekedar' pada kalimat (2) seharusnya 'Sekadar'\"; opsi ini menyatakan \"Penulisan 'pagi' seharusnya 'pagi-pagi' dan 'sore' seharusnya 'sore-sore'\", yang tidak sesuai dengan fakta tersebut.",
      B: "Benar, karena \"sekadar\" adalah bentuk baku sesuai KBBI.",
      C: "Salah, karena jawaban yang benar adalah \"Penulisan 'Olah raga' pada kalimat (1) seharusnya 'Olahraga' dan 'Sekedar' pada kalimat (2) seharusnya 'Sekadar'\"; opsi ini menyatakan \"Penulisan 'menyehatkan' seharusnya 'menyehat-kan' dan 'kesehatan' seharusnya 'kesehat-an'\", yang tidak sesuai dengan fakta tersebut.",
      D: "Salah, karena jawaban yang benar adalah \"Penulisan 'Olah raga' pada kalimat (1) seharusnya 'Olahraga' dan 'Sekedar' pada kalimat (2) seharusnya 'Sekadar'\"; opsi ini menyatakan \"Penulisan 'badan' seharusnya 'ba-dan' dan 'baik' seharusnya 'ba-ik'\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Penulisan 'Olah raga' pada kalimat (1) seharusnya 'Olahraga' dan 'Sekedar' pada kalimat (2) seharusnya 'Sekadar'\"; opsi ini menyatakan \"Tidak ada kesalahan ejaan pada kedua kalimat tersebut\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 5
  },
  {
    id: 297,
    code: "WB5-27",
    cat: "Bahasa Indonesia",
    type: "Pemahaman bacaan",
    q: "Bacaan: 'Candi Borobudur di Magelang, Jawa Tengah, merupakan candi Buddha terbesar di dunia. Candi ini dibangun pada abad ke-9 dan menjadi salah satu warisan budaya dunia yang diakui UNESCO. Setiap tahun, ribuan wisatawan dari berbagai negara datang untuk melihat kemegahan candi ini.' Seorang siswa menyimpulkan candi itu dibangun pada abad ke-9 oleh UNESCO dan dikunjungi ribuan wisatawan setiap tahun. Kesimpulan siswa itu…",
    options: [
      "Benar seluruhnya, karena bacaan menyebut abad ke-9, UNESCO, dan ribuan wisatawan",
      "Benar sebagian, karena candi itu memang dibangun pada abad ke-9 dan dikunjungi ribuan wisatawan, tetapi UNESCO hanya mengakuinya sebagai warisan budaya dunia, bukan membangunnya",
      "Salah seluruhnya, karena candi itu bukan candi Buddha",
      "Benar sebagian, karena UNESCO membangun candi itu pada abad ke-9",
      "Salah seluruhnya, karena candi itu tidak dikunjungi wisatawan"
    ],
    k: "B",
    expOpts: {
      A: "Salah, karena kesimpulan \"Benar seluruhnya, karena bacaan menyebut abad ke-9, UNESCO, dan ribuan wisatawan\" keliru: bacaan memang menyebut ketiganya, tetapi kesimpulan siswa salah sebagian — UNESCO hanya mengakui Borobudur sebagai warisan budaya dunia, bukan membangunnya.",
      B: "Benar, pernyataan ini tepat: candi itu memang dibangun pada abad ke-9 dan dikunjungi ribuan wisatawan, tetapi UNESCO hanya mengakuinya sebagai warisan budaya dunia, bukan membangunnya.",
      C: "Salah, karena kesimpulan \"Salah seluruhnya, karena candi itu bukan candi Buddha\" keliru: Borobudur memang candi Buddha terbesar di dunia; kesimpulan siswa hanya salah sebagian (soal UNESCO yang membangun).",
      D: "Pernyataan ini tidak benar: candi itu memang dibangun pada abad ke-9 dan dikunjungi ribuan wisatawan, tetapi UNESCO hanya mengakuinya sebagai warisan budaya dunia, bukan membangunnya.",
      E: "Salah, karena kesimpulan \"Salah seluruhnya, karena candi itu tidak dikunjungi wisatawan\" keliru: setiap tahun ribuan wisatawan dari berbagai negara datang melihat Borobudur; kesimpulan siswa hanya salah sebagian (soal UNESCO yang membangun)."
    },
    image: null,
    boss: 5
  },
  {
    id: 298,
    code: "WB5-28",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Perhatikan kalimat: 'Obat itu dibeli di apotik dekat rumah sakit, dan harganya sangat mahal sekali.' Kata-kata yang penulisannya belum baku dalam kalimat tersebut adalah…",
    options: [
      "Penulisan 'Obat' seharusnya 'obat-obatan' dan 'rumah sakit' seharusnya 'rumahsakit'",
      "Penulisan 'mahal' seharusnya 'ma-hal' dan 'dekat' seharusnya 'de-kat'",
      "Penulisan 'apotik' seharusnya 'apotek' dan frasa 'sangat mahal sekali' seharusnya 'sangat mahal' atau 'mahal sekali'",
      "Penulisan 'dibeli' seharusnya 'di-beli' dan 'harganya' seharusnya 'harga-nya'",
      "Tidak ada kesalahan ejaan pada kalimat tersebut"
    ],
    k: "C",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Penulisan 'apotik' seharusnya 'apotek' dan frasa 'sangat mahal sekali' seharusnya 'sangat mahal' atau 'mahal sekali'\"; opsi ini menyatakan \"Penulisan 'Obat' seharusnya 'obat-obatan' dan 'rumah sakit' seharusnya 'rumahsakit'\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Penulisan 'apotik' seharusnya 'apotek' dan frasa 'sangat mahal sekali' seharusnya 'sangat mahal' atau 'mahal sekali'\"; opsi ini menyatakan \"Penulisan 'mahal' seharusnya 'ma-hal' dan 'dekat' seharusnya 'de-kat'\", yang tidak sesuai dengan fakta tersebut.",
      C: "Benar, karena \"apotek\" adalah bentuk baku sesuai KBBI.",
      D: "Salah, karena jawaban yang benar adalah \"Penulisan 'apotik' seharusnya 'apotek' dan frasa 'sangat mahal sekali' seharusnya 'sangat mahal' atau 'mahal sekali'\"; opsi ini menyatakan \"Penulisan 'dibeli' seharusnya 'di-beli' dan 'harganya' seharusnya 'harga-nya'\", yang tidak sesuai dengan fakta tersebut.",
      E: "Salah, karena jawaban yang benar adalah \"Penulisan 'apotik' seharusnya 'apotek' dan frasa 'sangat mahal sekali' seharusnya 'sangat mahal' atau 'mahal sekali'\"; opsi ini menyatakan \"Tidak ada kesalahan ejaan pada kalimat tersebut\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 5
  },
  {
    id: 299,
    code: "WB5-29",
    cat: "Bahasa Indonesia",
    type: "Kedudukan bahasa negara",
    q: "Pada 2023 bahasa Indonesia ditetapkan sebagai bahasa resmi Sidang Umum UNESCO. Seorang siswa mengaitkannya dengan penetapan bahasa Indonesia sebagai bahasa resmi ASEAN dan menyimpulkan bahasa Indonesia kini menjadi bahasa resmi seluruh organisasi internasional. Kesimpulan itu keliru karena…",
    options: [
      "Bahasa Indonesia diakui sebagai bahasa resmi forum internasional UNESCO, yang memperkuat kedudukannya sebagai bahasa negara yang digunakan dalam forum resmi internasional, tetapi tidak otomatis menjadi bahasa resmi seluruh organisasi internasional",
      "Bahasa Indonesia menjadi bahasa resmi seluruh negara anggota PBB",
      "Bahasa Indonesia menggantikan bahasa Inggris di UNESCO",
      "Bahasa Indonesia wajib dipakai dalam semua sidang ASEAN",
      "Bahasa Indonesia menjadi bahasa resmi Mahkamah Internasional"
    ],
    k: "A",
    expOpts: {
      A: "Benar, karena sikap tersebut — bahasa Indonesia diakui sebagai bahasa resmi forum internasional UNESCO, yang memperkuat kedudukannya sebagai bahasa negara yang digunakan dalam forum resmi internasional, tetapi tidak otomatis menjadi bahasa resmi seluruh organisasi internasional — merupakan wujud nilai yang ditanyakan soal.",
      B: "Salah, karena \"Bahasa Indonesia menjadi bahasa resmi seluruh negara anggota PBB\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud nilai yang ditanyakan soal.",
      C: "Salah, karena \"Bahasa Indonesia menggantikan bahasa Inggris di UNESCO\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud nilai yang ditanyakan soal.",
      D: "Salah, karena \"Bahasa Indonesia wajib dipakai dalam semua sidang ASEAN\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud nilai yang ditanyakan soal.",
      E: "Salah, karena \"Bahasa Indonesia menjadi bahasa resmi Mahkamah Internasional\" tidak sesuai dengan fakta yang ditanyakan soal; merupakan wujud nilai yang ditanyakan soal."
    },
    image: null,
    boss: 5
  },
  {
    id: 300,
    code: "WB5-30",
    cat: "Bahasa Indonesia",
    type: "Ejaan",
    q: "Perhatikan kalimat: 'Seperti misalnya kerja bakti, gotong royong itu penting bagi persatuan warga dan demi untuk kepentingan bersama.' Kalimat yang paling efektif sebagai perbaikan kalimat tersebut adalah…",
    options: [
      "Seperti misalnya kerja bakti, gotong royong itu penting bagi persatuan warga dan demi untuk kepentingan bersama.",
      "Seperti kerja bakti misalnya, gotong royong itu penting bagi persatuan warga dan demi untuk kepentingan bersama.",
      "Misalnya seperti kerja bakti, gotong royong itu penting bagi persatuan warga.",
      "Kerja bakti, misalnya membersihkan selokan bersama, memperkuat persatuan warga demi kepentingan bersama.",
      "Seperti misalnya kerja bakti gotong royong itu penting bagi persatuan warga."
    ],
    k: "D",
    expOpts: {
      A: "Salah, karena jawaban yang benar adalah \"Kerja bakti, misalnya membersihkan selokan bersama, memperkuat persatuan warga demi kepentingan bersama.\"; opsi ini menyatakan \"Seperti misalnya kerja bakti, gotong royong itu penting bagi persatuan warga dan demi untuk kepentingan bersama.\", yang tidak sesuai dengan fakta tersebut.",
      B: "Salah, karena jawaban yang benar adalah \"Kerja bakti, misalnya membersihkan selokan bersama, memperkuat persatuan warga demi kepentingan bersama.\"; opsi ini menyatakan \"Seperti kerja bakti misalnya, gotong royong itu penting bagi persatuan warga dan demi untuk kepentingan bersama.\", yang tidak sesuai dengan fakta tersebut.",
      C: "Salah, karena jawaban yang benar adalah \"Kerja bakti, misalnya membersihkan selokan bersama, memperkuat persatuan warga demi kepentingan bersama.\"; opsi ini menyatakan \"Misalnya seperti kerja bakti, gotong royong itu penting bagi persatuan warga.\", yang tidak sesuai dengan fakta tersebut.",
      D: "Benar, karena sikap/pernyataan tersebut merupakan pengamalan Pancasila sila ke-3 (Persatuan Indonesia).",
      E: "Salah, karena jawaban yang benar adalah \"Kerja bakti, misalnya membersihkan selokan bersama, memperkuat persatuan warga demi kepentingan bersama.\"; opsi ini menyatakan \"Seperti misalnya kerja bakti gotong royong itu penting bagi persatuan warga.\", yang tidak sesuai dengan fakta tersebut."
    },
    image: null,
    boss: 5
  }
];
});
