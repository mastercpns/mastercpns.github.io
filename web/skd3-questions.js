// Data soal Simulasi SKD Paket 3 CPNS 2026/2027 — 110 soal, semuanya BARU
// (dibuat 2026-12-01 dari bank lama + bank HOTS terpilah + ZIP materi terpilah;
// isi ditulis baru / diadaptasi dari soal sumber yang belum masuk aplikasi;
// cek duplikat 0 terhadap bank lama 1.080, Training 1.701, SKD Paket 1, Try Out,
// dan antar/dalam Paket 2–3. Lihat LAPORAN-SIMULASI-3-PAKET.md untuk provenance per soal.)
// Kesulitan: Paket 3 PALING SUSAH (rangkaian lebih panjang, jebakan lebih banyak).
// Urutan sesuai ujian asli: TWK 30 soal (nomor simulasi 1-30), TIU 35 soal
// (31-65), TKP 45 soal (66-110); waktu 100 menit.
// URUTAN TETAP (keputusan Bos 2026-12-01): urutan di file ini = urutan tampil,
// diacak SEKALI saat paket dibuat (seed 20261202, di dalam tiap cakupan) —
// aplikasi TIDAK BOLEH mengacak ulang saat mulai (beda dengan Bank Soal Training).
// Penilaian: TWK/TIU benar x 5 (maks 150/175; PG 65/80); TKP jumlah skor
// opsi 1-5 (maks 225; PG 166); total maks 550. Soal figural TIU (10)
// memakai SVG di figural-images/ (SKD3-F01..F10).
// FIELD id = NOMOR SIMULASI 1..110 (unik di seluruh set — jawaban sesi
// simulasi dikunci oleh id ini). Nomor asli per cakupan ada di secNo,
// cakupan ada di sec ('TWK'/'TIU'/'TKP').
// TKP memakai field "scores" DICT {"A":n,...} (BUKAN array) — sama seperti
// skd-questions.js; app.js membacanya q.scores[a].
// CATATAN: kunci jawaban ("k") dan skor tersimpan di data ini supaya
// penilaian bisa jalan sepenuhnya offline, tetapi TIDAK PERNAH ditampilkan
// di UI mana pun.
(function (root, factory) {
  var data = factory();
  if (typeof module !== 'undefined' && module.exports) { module.exports = data; }
  else { root.SKD3_QUESTIONS = data; }
})(typeof self !== 'undefined' ? self : this, function () {
  return [
    {
      "id": 1,
      "code": "SKD3-TWK-01",
      "sec": "TWK",
      "secNo": 1,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "Pancasila",
      "q": "Pengurus sebuah rukun tetangga melarang sebuah keluarga yang berbeda agama mengadakan ibadah di rumahnya sendiri dengan alasan 'menjaga ketenteraman lingkungan'. Keluarga itu mengajukan keberatan, tetapi ketua lingkungan mendukung larangan pengurus tersebut. Sikap pengurus dan ketua lingkungan itu terutama bertentangan dengan pengamalan Pancasila sila…",
      "options": [
        "Kedua",
        "Ketiga",
        "Keempat",
        "Kelima",
        "Pertama"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — sila kedua memang menuntut perlakuan yang adil dan beradab, tetapi pelanggaran yang paling menonjol di sini adalah pelarangan ibadah, yaitu sila pertama.",
        "B": "Salah — sila ketiga justru dipakai sebagai alasan larangan itu ('menjaga ketenteraman'), tetapi alasan itu tidak membenarkan pelarangan ibadah; sila yang dilanggar adalah sila pertama.",
        "C": "Salah — sila keempat berkaitan dengan permusyawaratan, bukan dengan kebebasan beribadah.",
        "D": "Salah — sila kelima berkaitan dengan keadilan sosial, bukan dengan kebebasan beribadah.",
        "E": "Benar — sikap pengurus dan ketua lingkungan itu terutama bertentangan dengan sila pertama Pancasila, karena sila Ketuhanan Yang Maha Esa menjamin kebebasan setiap warga negara untuk beribadah menurut agamanya, termasuk beribadah di rumah sendiri; alasan 'menjaga ketenteraman' tidak dapat dipakai untuk melarang ibadah."
      },
      "exp": "Sikap pengurus dan ketua lingkungan itu terutama bertentangan dengan sila pertama Pancasila, karena sila Ketuhanan Yang Maha Esa menjamin kebebasan setiap warga negara untuk beribadah menurut agamanya, termasuk beribadah di rumah sendiri; alasan 'menjaga ketenteraman' tidak dapat dipakai untuk melarang ibadah.",
      "image": null,
      "boss": null
    },
    {
      "id": 2,
      "code": "SKD3-TWK-02",
      "sec": "TWK",
      "secNo": 2,
      "cat": "Nasionalisme",
      "type": "Sejarah perjuangan bangsa",
      "q": "Seorang siswa mempelajari kronologi: Jepang menyerah pada 15 Agustus 1945, golongan muda membawa Soekarno-Hatta ke Rengasdengklok pada 16 Agustus 1945, Proklamasi Kemerdekaan pada 17 Agustus 1945, dan sidang PPKI pada 18 Agustus 1945 mengesahkan UUD 1945 serta memilih Soekarno-Hatta sebagai presiden dan wakil presiden. Ia menyimpulkan PPKI dibentuk setelah proklamasi oleh golongan muda. Kesimpulan itu keliru karena…",
      "options": [
        "Peristiwa Rengasdengklok terjadi setelah Proklamasi Kemerdekaan",
        "Undang-Undang Dasar 1945 disahkan oleh BPUPKI, bukan oleh PPKI",
        "PPKI dibentuk pada 7 Agustus 1945, sebelum proklamasi, dan bukan oleh golongan muda",
        "Soekarno-Hatta dipilih sebagai presiden dan wakil presiden sebelum Proklamasi Kemerdekaan",
        "Jepang menyerah setelah Proklamasi Kemerdekaan diumumkan"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — peristiwa Rengasdengklok terjadi pada 16 Agustus 1945, sehari sebelum proklamasi, bukan setelahnya.",
        "B": "Salah — Undang-Undang Dasar 1945 disahkan oleh PPKI pada 18 Agustus 1945, bukan oleh BPUPKI.",
        "C": "Benar — kesimpulan itu keliru, karena PPKI dibentuk pada 7 Agustus 1945, sebelum Proklamasi Kemerdekaan, dan bukan oleh golongan muda; golongan muda hanya berperan dalam peristiwa Rengasdengklok pada 16 Agustus 1945.",
        "D": "Salah — Soekarno-Hatta dipilih sebagai presiden dan wakil presiden dalam sidang PPKI pada 18 Agustus 1945, sehari setelah proklamasi.",
        "E": "Salah — Jepang menyerah pada 15 Agustus 1945, dua hari sebelum Proklamasi Kemerdekaan."
      },
      "exp": "Kesimpulan itu keliru, karena PPKI dibentuk pada 7 Agustus 1945, sebelum Proklamasi Kemerdekaan, dan bukan oleh golongan muda; golongan muda hanya berperan dalam peristiwa Rengasdengklok pada 16 Agustus 1945.",
      "image": null,
      "boss": null
    },
    {
      "id": 3,
      "code": "SKD3-TWK-03",
      "sec": "TWK",
      "secNo": 3,
      "cat": "Integritas",
      "type": "Konsistensi sikap-ucapan-tindakan",
      "q": "Seorang kepala sekolah mengampanyekan 'sekolah bebas pungli' dan menghukum seorang guru yang memungut uang dari orang tua murid. Beberapa bulan kemudian, anak kepala sekolah itu diterima di sekolah favorit setelah ia memberikan 'uang terima kasih' kepada petugas penerimaan, dan ia berkata kepada stafnya, 'itu urusan pribadi, bukan urusan sekolah'. Penilaian yang paling tepat terhadap kepala sekolah tersebut adalah…",
      "options": [
        "Ia tetap berintegritas karena ia menghukum guru yang memungut uang dari orang tua murid",
        "Ia profesional karena mampu membedakan urusan pribadi dan urusan sekolah",
        "Ia tidak dapat dinilai karena ia memberikan uang, bukan menerimanya",
        "Ia tidak berintegritas karena prinsip antikorupsinya hanya berlaku untuk orang lain, sedangkan integritas menuntut keselarasan ucapan dan tindakan tanpa pengecualian, termasuk untuk keluarga sendiri",
        "Ia berintegritas karena memberikan uang demi masa depan anaknya"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — menghukum guru yang memungut uang tidak menghapus pelanggaran prinsip yang ia lakukan sendiri.",
        "B": "Salah — membedakan urusan pribadi dan urusan sekolah bukan alasan untuk melanggar prinsip antikorupsi yang ia kampanyekan sendiri.",
        "C": "Salah — memberikan 'uang terima kasih' kepada petugas penerimaan sama-sama melanggar prinsip antikorupsi; ia ikut melanggengkan pungli meski sebagai pemberi.",
        "D": "Benar — kepala sekolah itu tidak berintegritas, karena prinsip antikorupsinya hanya berlaku untuk orang lain, sedangkan integritas menuntut keselarasan ucapan dan tindakan tanpa pengecualian, termasuk untuk keluarga sendiri.",
        "E": "Salah — masa depan anak tidak membenarkan pelanggaran prinsip; integritas tidak mengenal pengecualian demi keluarga."
      },
      "exp": "Kepala sekolah itu tidak berintegritas, karena prinsip antikorupsinya hanya berlaku untuk orang lain, sedangkan integritas menuntut keselarasan ucapan dan tindakan tanpa pengecualian, termasuk untuk keluarga sendiri.",
      "image": null,
      "boss": null
    },
    {
      "id": 4,
      "code": "SKD3-TWK-04",
      "sec": "TWK",
      "secNo": 4,
      "cat": "Bahasa Indonesia",
      "type": "Kata baku",
      "q": "Perhatikan kalimat: 'Analisa data itu menunjukan adanya korelasi antara kwalitas bahan baku dan hasil produksi.' Kata-kata yang penulisannya belum baku dalam kalimat tersebut adalah…",
      "options": [
        "analisa, menunjukan, dan kwalitas — seharusnya 'analisis, menunjukkan, dan kualitas'",
        "data dan korelasi — seharusnya 'angka dan hubungan'",
        "analisa saja — seharusnya 'analisis'",
        "menunjukan dan kwalitas saja — seharusnya 'menunjukkan dan kualitas'",
        "data, bahan, dan hasil — seharusnya 'angka, materi, dan keluaran'"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — kata yang belum baku adalah analisa, menunjukan, dan kwalitas, yang seharusnya ditulis analisis, menunjukkan, dan kualitas sesuai KBBI.",
        "B": "Salah — data dan korelasi sudah baku; yang belum baku adalah analisa, menunjukan, dan kwalitas.",
        "C": "Salah — analisa memang belum baku, tetapi menunjukan dan kwalitas juga belum baku, sehingga jawaban ini tidak lengkap.",
        "D": "Salah — menunjukan dan kwalitas memang belum baku, tetapi analisa juga belum baku, sehingga jawaban ini tidak lengkap.",
        "E": "Salah — data, bahan, dan hasil sudah baku; yang belum baku adalah analisa, menunjukan, dan kwalitas."
      },
      "exp": "Kata yang belum baku adalah analisa, menunjukan, dan kwalitas, yang seharusnya ditulis analisis, menunjukkan, dan kualitas sesuai KBBI.",
      "image": null,
      "boss": null
    },
    {
      "id": 5,
      "code": "SKD3-TWK-05",
      "sec": "TWK",
      "secNo": 5,
      "cat": "Bahasa Indonesia",
      "type": "Kedudukan bahasa negara",
      "q": "Sebuah perusahaan swasta, sebuah instansi pemerintah, dan mitra asing menandatangani nota kesepahaman trilateral tanpa klausul yang menyepakati bahasa mana yang berlaku. Nota itu dibuat dalam dua versi bahasa, Indonesia dan Inggris, tetapi kedua versinya berbeda isinya pada satu pasal penting. Saat terjadi sengketa, pihak-pihak itu memperdebatkan versi mana yang berlaku. Ketentuan yang benar adalah…",
      "options": [
        "Versi bahasa Inggris yang berlaku karena bahasa Inggris adalah bahasa internasional",
        "Versi yang ditandatangani lebih dahulu yang berlaku",
        "Kedua versi sama-sama berlaku sehingga sengketa itu tidak dapat diputuskan",
        "Versi mitra asing yang berlaku karena mitra asing yang menyusun draf awal",
        "Versi bahasa Indonesia yang berlaku, karena perjanjian yang melibatkan lembaga negara wajib memakai bahasa Indonesia dan bila ada perbedaan penafsiran antara versi bahasa Indonesia dan bahasa asing, versi bahasa Indonesia yang menjadi acuan, sesuai Undang-Undang Nomor 24 Tahun 2009"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — bahasa Inggris sebagai bahasa internasional tidak membuatnya berlaku di atas versi bahasa Indonesia.",
        "B": "Salah — urutan penandatanganan tidak menentukan versi mana yang berlaku.",
        "C": "Salah — sengketa itu dapat diputuskan: bila ada perbedaan penafsiran, versi bahasa Indonesia yang berlaku.",
        "D": "Salah — penyusun draf awal tidak menentukan versi mana yang berlaku.",
        "E": "Benar — versi bahasa Indonesia yang berlaku, karena perjanjian yang melibatkan lembaga negara wajib memakai bahasa Indonesia dan bila ada perbedaan penafsiran antara versi bahasa Indonesia dan bahasa asing, versi bahasa Indonesia yang menjadi acuan, sesuai Undang-Undang Nomor 24 Tahun 2009."
      },
      "exp": "Versi bahasa Indonesia yang berlaku, karena perjanjian yang melibatkan lembaga negara wajib memakai bahasa Indonesia dan bila ada perbedaan penafsiran antara versi bahasa Indonesia dan bahasa asing, versi bahasa Indonesia yang menjadi acuan, sesuai Undang-Undang Nomor 24 Tahun 2009.",
      "image": null,
      "boss": null
    },
    {
      "id": 6,
      "code": "SKD3-TWK-06",
      "sec": "TWK",
      "secNo": 6,
      "cat": "Integritas",
      "type": "Konsistensi sikap-ucapan-tindakan",
      "q": "Seorang ASN terkenal karena selalu menolak 'uang rokok' dari masyarakat di loket pelayanan. Namun ia rutin meminta stafnya mengerjakan keperluan pribadinya pada jam kerja — membelikan makan siang, membayar tagihan, dan mengantar anaknya — sambil berkata 'itu kan tugas bawahan membantu atasan'. Penilaian yang paling tepat terhadap ASN tersebut adalah…",
      "options": [
        "Ia berintegritas karena ia selalu menolak 'uang rokok' dari masyarakat di loket pelayanan",
        "Ia tidak berintegritas karena menolak suap kecil sambil menyalahgunakan wewenang atas bawahan untuk keperluan pribadi adalah pelanggaran integritas dalam bentuk lain; integritas menuntut keselarasan sikap dalam semua hal, bukan hanya di loket",
        "Ia profesional karena seorang pemimpin memang boleh mendelegasikan tugas kepada bawahan",
        "Ia tidak dapat dinilai karena tidak ada uang yang berpindah tangan dalam perintahnya kepada staf",
        "Ia berintegritas karena stafnya membantu dengan sukarela"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — menolak suap kecil di loket tidak menghapus penyalahgunaan wewenang atas bawahan untuk keperluan pribadi.",
        "B": "Benar — ASN itu tidak berintegritas, karena menolak suap kecil sambil menyalahgunakan wewenang atas bawahan untuk keperluan pribadi adalah pelanggaran integritas dalam bentuk lain; integritas menuntut keselarasan sikap dalam semua hal, bukan hanya di loket.",
        "C": "Salah — mendelegasikan tugas pekerjaan berbeda dengan menyuruh bawahan mengerjakan keperluan pribadi pada jam kerja.",
        "D": "Salah — pelanggaran integritas tidak harus melibatkan uang; penyalahgunaan wewenang atas bawahan sudah merupakan pelanggaran.",
        "E": "Salah — kesukarelaan staf tidak menghapus fakta bahwa perintah itu menyalahgunakan wewenang atasan untuk keperluan pribadi."
      },
      "exp": "ASN itu tidak berintegritas, karena menolak suap kecil sambil menyalahgunakan wewenang atas bawahan untuk keperluan pribadi adalah pelanggaran integritas dalam bentuk lain; integritas menuntut keselarasan sikap dalam semua hal, bukan hanya di loket pelayanan.",
      "image": null,
      "boss": null
    },
    {
      "id": 7,
      "code": "SKD3-TWK-07",
      "sec": "TWK",
      "secNo": 7,
      "cat": "Bela Negara",
      "type": "Hak & kewajiban bela negara",
      "q": "Seorang mahasiswa, seorang dosen, dan seorang perwira berdiskusi tentang komponen cadangan. Perwira itu berkata komponen cadangan hanya untuk warga negara yang sudah lulus pelatihan dasar kemiliteran. Dosen itu berkata semua warga negara otomatis menjadi komponen cadangan. Mahasiswa itu berkata komponen cadangan sama dengan komponen utama. Pernyataan yang benar adalah…",
      "options": [
        "Pernyataan dosen benar: semua warga negara otomatis menjadi komponen cadangan",
        "Pernyataan mahasiswa benar: komponen cadangan sama dengan komponen utama",
        "Pernyataan perwira benar: komponen cadangan adalah warga negara yang telah mengikuti pelatihan dasar kemiliteran; tidak semua warga otomatis menjadi komponen cadangan, dan komponen cadangan berbeda dari komponen utama (TNI)",
        "Ketiga pernyataan itu benar karena ketiganya menjelaskan hal yang sama",
        "Ketiga pernyataan itu keliru karena komponen cadangan hanya terdiri atas sarana dan prasarana, bukan warga negara"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — tidak semua warga negara otomatis menjadi komponen cadangan; hanya warga yang telah mengikuti pelatihan dasar kemiliteran.",
        "B": "Salah — komponen cadangan berbeda dari komponen utama; komponen utama adalah TNI.",
        "C": "Benar — pernyataan perwira itu benar: komponen cadangan adalah warga negara yang telah mengikuti pelatihan dasar kemiliteran; tidak semua warga otomatis menjadi komponen cadangan, dan komponen cadangan berbeda dari komponen utama, yaitu TNI, sesuai Undang-Undang Nomor 23 Tahun 2019.",
        "D": "Salah — ketiga pernyataan itu tidak sama; hanya pernyataan perwira yang benar.",
        "E": "Salah — komponen cadangan terdiri atas warga negara yang telah mengikuti pelatihan dasar kemiliteran, bukan hanya sarana dan prasarana."
      },
      "exp": "Pernyataan perwira itu benar: komponen cadangan adalah warga negara yang telah mengikuti pelatihan dasar kemiliteran; tidak semua warga otomatis menjadi komponen cadangan, dan komponen cadangan berbeda dari komponen utama, yaitu TNI, sesuai Undang-Undang Nomor 23 Tahun 2019.",
      "image": null,
      "boss": null
    },
    {
      "id": 8,
      "code": "SKD3-TWK-08",
      "sec": "TWK",
      "secNo": 8,
      "cat": "Nasionalisme",
      "type": "Studi kasus sikap nasionalis",
      "q": "Dalam sebuah festival budaya internasional, kelompok pelajar Indonesia menampilkan tarian tradisional. Seorang anggota kelompok itu berkata di depan peserta dari negara lain, 'Budaya kita paling hebat; budaya kalian tidak ada apa-apanya.' Anggota lain mengajak peserta asing itu belajar menari bersama, sedangkan seorang guru pendamping mengusulkan agar penampilan budaya asing dilarang dalam festival itu. Sikap yang SALAH sebagai cerminan jiwa nasionalisme di bidang sosial dan budaya adalah…",
      "options": [
        "Mengajak peserta asing belajar menari bersama agar mereka mengenal budaya Indonesia",
        "Merasa bangga dengan budaya sendiri sambil menilai budaya bangsa lain lebih buruk dari budaya kita",
        "Menampilkan tarian tradisional Indonesia di hadapan peserta dari berbagai negara",
        "Mengadakan pentas seni yang bertujuan melestarikan budaya yang ada di Indonesia",
        "Mempelajari tarian tradisional, baik dari wilayah sendiri maupun dari wilayah lain"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — mengajak peserta asing belajar menari bersama adalah sikap nasionalis yang benar: bangga sekaligus terbuka.",
        "B": "Benar — merasa bangga dengan budaya sendiri sambil menilai budaya bangsa lain lebih buruk adalah cerminan nasionalisme yang salah; nasionalisme menuntut kebanggaan pada budaya sendiri tanpa merendahkan budaya lain.",
        "C": "Salah — menampilkan tarian tradisional di hadapan peserta berbagai negara adalah wujud kebanggaan yang benar.",
        "D": "Salah — mengadakan pentas seni untuk melestarikan budaya Indonesia adalah sikap nasionalis yang benar.",
        "E": "Salah — mempelajari tarian tradisional dari berbagai wilayah adalah sikap nasionalis yang benar."
      },
      "exp": "Sikap yang salah adalah merasa bangga dengan budaya sendiri sambil menilai budaya bangsa lain lebih buruk, karena nasionalisme menuntut kebanggaan pada budaya sendiri tanpa merendahkan budaya lain; melarang penampilan budaya asing juga bertentangan dengan sikap terbuka itu.",
      "image": null,
      "boss": null
    },
    {
      "id": 9,
      "code": "SKD3-TWK-09",
      "sec": "TWK",
      "secNo": 9,
      "cat": "Integritas",
      "type": "Studi kasus gratifikasi",
      "q": "Seorang hakim ditawari 'study tour' gratis ke luar negeri oleh sebuah firma hukum yang sering berperkara di pengadilannya. Undangan itu disampaikan melalui sebuah yayasan universitas, bukan langsung dari firma hukum tersebut. Sikap hakim yang paling berintegritas adalah…",
      "options": [
        "Menolak tawaran itu karena sponsor sebenarnya adalah firma hukum yang berperkara di pengadilannya, sehingga fasilitas itu berkaitan dengan jabatannya meski disampaikan melalui yayasan universitas",
        "Menerima tawaran itu karena pengundangnya adalah yayasan universitas, bukan firma hukum",
        "Menerima tawaran itu asalkan ia tidak menangani perkara firma hukum itu selama perjalanan",
        "Menerima tawaran itu dan membayar sendiri biaya pesawatnya sebagai tanda itikad baik",
        "Menerima tawaran itu karena study tour meningkatkan kualitas peradilan"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — hakim itu harus menolak tawaran study tour tersebut, karena sponsor sebenarnya adalah firma hukum yang berperkara di pengadilannya, sehingga fasilitas itu berkaitan dengan jabatannya meski disampaikan melalui yayasan universitas.",
        "B": "Salah — yang menentukan adalah sponsor sebenarnya, bukan perantara yang menyampaikan undangan; yayasan di sini hanya perantara firma hukum itu.",
        "C": "Salah — tidak menangani perkara selama perjalanan tidak menghapus keterkaitan fasilitas itu dengan jabatannya.",
        "D": "Salah — membayar sendiri biaya pesawat tidak menghapus fakta bahwa akomodasi dan kegiatan lainnya ditanggung pihak yang berperkara di pengadilannya.",
        "E": "Salah — manfaat study tour bagi kualitas peradilan tidak menghapus keterkaitan fasilitas itu dengan jabatannya."
      },
      "exp": "Hakim itu harus menolak tawaran study tour tersebut, karena sponsor sebenarnya adalah firma hukum yang berperkara di pengadilannya, sehingga fasilitas itu berkaitan dengan jabatannya meski disampaikan melalui yayasan universitas.",
      "image": null,
      "boss": null
    },
    {
      "id": 10,
      "code": "SKD3-TWK-10",
      "sec": "TWK",
      "secNo": 10,
      "cat": "Integritas",
      "type": "Studi kasus gratifikasi",
      "q": "Seorang ASN di bagian perizinan menerbitkan izin usaha bagi sebuah perusahaan. Dua minggu kemudian perusahaan itu mengontrak firma konsultan milik suami ASN tersebut dengan honor tiga kali lipat harga pasar, padahal firma itu tidak pernah diumumkan sebagai rekanan perusahaan. ASN itu berkata ia tidak tahu-menahu karena kontrak itu urusan suaminya. Penilaian yang paling tepat adalah…",
      "options": [
        "Tidak ada masalah, karena kontrak itu adalah urusan bisnis suaminya, bukan urusan ASN tersebut",
        "Tidak ada masalah, karena izin perusahaan itu sudah terbit sebelum kontrak ditandatangani",
        "ASN itu harus menolak keuntungan itu dan melaporkannya kepada atasan atau KPK, karena kontrak itu diberikan kepada suaminya oleh pihak yang mengurus izin di kantornya dengan harga di atas pasar, sehingga berkaitan dengan jabatannya meski atas nama suaminya",
        "Tidak ada masalah, asalkan firma suaminya benar-benar mengerjakan pekerjaan konsultan itu",
        "Baru menjadi masalah bila terbukti izin itu diterbitkan dengan cara yang tidak benar"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — gratifikasi dapat mengalir melalui keluarga; kontrak untuk suami ASN dari pihak yang berkepentingan tetap berkaitan dengan jabatan ASN itu.",
        "B": "Salah — izin yang sudah terbit tidak menghapus keterkaitan kontrak itu dengan jabatannya; waktu kontrak justru menguatkan keterkaitan itu.",
        "C": "Benar — ASN itu harus menolak keuntungan itu dan melaporkannya, karena kontrak itu diberikan kepada suaminya oleh pihak yang mengurus izin di kantornya dengan honor tiga kali lipat harga pasar, sehingga berkaitan dengan jabatannya meski atas nama suaminya dan meski ia mengaku tidak tahu.",
        "D": "Salah — pekerjaan yang benar-benar dikerjakan tidak menghapus fakta honornya tiga kali lipat harga pasar dan pemberinya adalah pihak yang berkepentingan.",
        "E": "Salah — pemberian dari pihak yang berkepentingan sudah menjadi masalah gratifikasi, tanpa perlu menunggu bukti izin diterbitkan secara tidak benar."
      },
      "exp": "ASN itu harus menolak keuntungan itu dan melaporkannya, karena kontrak itu diberikan kepada suaminya oleh pihak yang mengurus izin di kantornya dengan honor tiga kali lipat harga pasar, sehingga berkaitan dengan jabatannya meski atas nama suaminya dan meski ia mengaku tidak tahu.",
      "image": null,
      "boss": null
    },
    {
      "id": 11,
      "code": "SKD3-TWK-11",
      "sec": "TWK",
      "secNo": 11,
      "cat": "Integritas",
      "type": "Studi kasus gratifikasi",
      "q": "Seorang pejabat pengadaan di sebuah rumah sakit menerima parsel berisi kurma premium senilai Rp2.500.000 dari sebuah perusahaan pemasok alat kesehatan yang baru saja memenangkan tender di bagiannya. Parsel itu tiba di kantornya pada bulan Ramadan tanpa surat pengantar apa pun. Pejabat itu berpendapat parsel itu boleh diterima karena nilainya wajar sebagai hadiah hari raya. Langkah yang paling berintegritas adalah…",
      "options": [
        "Menerima parsel itu karena hadiah hari raya dari rekanan adalah hal yang wajar",
        "Menerima parsel itu lalu membagikannya kepada rekan kerja agar tidak dinikmati sendiri",
        "Menolak parsel itu dan melaporkannya kepada KPK paling lambat 30 hari kerja, karena pemberi adalah pemasok yang memenangkan tender di bagiannya sehingga pemberian itu berkaitan dengan jabatannya, meski dikemas sebagai hadiah hari raya",
        "Mengembalikan parsel itu kepada perusahaan tanpa melapor kepada siapa pun",
        "Menerima parsel itu lalu melaporkannya sebagai penghasilan tambahan dalam laporan tahunan"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — hadiah hari raya dari pemasok pemenang tender tetap berkaitan dengan jabatan, apa pun momennya.",
        "B": "Salah — membagikan parsel kepada rekan kerja justru menyebarkan gratifikasi itu lebih luas, bukan menghilangkannya.",
        "C": "Benar — pejabat itu harus menolak parsel tersebut dan melaporkannya kepada KPK paling lambat 30 hari kerja, karena pemberi adalah pemasok yang memenangkan tender di bagiannya, sehingga pemberian itu berkaitan dengan jabatannya meski dikemas sebagai hadiah hari raya.",
        "D": "Salah — mengembalikan parsel memang benar, tetapi upaya pemberian dari pemasok pemenang tender tetap harus dilaporkan agar tercatat.",
        "E": "Salah — melaporkan sebagai penghasilan tambahan tidak menghapus keterkaitan pemberian itu dengan jabatannya."
      },
      "exp": "Pejabat itu harus menolak parsel tersebut dan melaporkannya kepada KPK paling lambat 30 hari kerja, karena pemberi adalah pemasok yang memenangkan tender di bagiannya, sehingga pemberian itu berkaitan dengan jabatannya meski dikemas sebagai hadiah hari raya.",
      "image": null,
      "boss": null
    },
    {
      "id": 12,
      "code": "SKD3-TWK-12",
      "sec": "TWK",
      "secNo": 12,
      "cat": "Bela Negara",
      "type": "Bela negara non-militer (profesi)",
      "q": "Di sebuah daerah perbatasan yang rawan konflik, tersebar kabar bahwa sekolah akan diserang. Orang tua murid ingin anak-anak mereka tetap di rumah, sedangkan seorang guru tetap membuka sekolah, mengajarkan pendidikan perdamaian, berkoordinasi dengan tokoh masyarakat dan aparat keamanan, sehingga sekolah itu menjadi tempat yang aman bagi anak-anak. Tindakan guru itu merupakan bela negara karena…",
      "options": [
        "Ia seharusnya menutup sekolah demi keselamatan murid-muridnya",
        "Mengajar bukan bagian dari bela negara karena bela negara hanya dilakukan aparat keamanan",
        "Ia seharusnya mengangkat senjata untuk menjaga sekolah itu",
        "Mengabdikan keahlian profesinya untuk menjaga pendidikan tetap berjalan dan membangun perdamaian di daerah perbatasan yang rawan konflik",
        "Ia membela negara hanya karena berkoordinasi dengan aparat keamanan"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — menutup sekolah berarti menyerahkan pendidikan kepada ancaman; guru itu justru menjaga sekolah tetap menjadi tempat yang aman.",
        "B": "Salah — mengajar adalah salah satu bentuk bela negara non-militer; bela negara tidak hanya dilakukan aparat keamanan.",
        "C": "Salah — guru membela negara melalui profesinya, bukan dengan mengangkat senjata.",
        "D": "Benar — guru itu membela negara dengan mengabdikan keahlian profesinya untuk menjaga pendidikan tetap berjalan dan membangun perdamaian di daerah perbatasan yang rawan konflik.",
        "E": "Salah — koordinasi dengan aparat keamanan hanya salah satu bagian; inti pembelaannya adalah menjaga pendidikan berjalan dan membangun perdamaian."
      },
      "exp": "Guru itu membela negara dengan mengabdikan keahlian profesinya untuk menjaga pendidikan tetap berjalan dan membangun perdamaian di daerah perbatasan yang rawan konflik.",
      "image": null,
      "boss": null
    },
    {
      "id": 13,
      "code": "SKD3-TWK-13",
      "sec": "TWK",
      "secNo": 13,
      "cat": "Bela Negara",
      "type": "Nilai dasar bela negara",
      "q": "Seorang pelajar di daerah perbatasan mendapati teman-teman sekelasnya memakai bendera negara lain sebagai foto profil dan mengejek bendera Merah Putih. Ia menjelaskan makna bendera Merah Putih kepada mereka, melaporkan ejekan itu kepada guru, dan mengorganisasi upacara bendera di sekolahnya. Sikap pelajar tersebut merupakan wujud nilai dasar bela negara, yaitu…",
      "options": [
        "Rela berkorban untuk bangsa dan negara",
        "Cinta tanah air",
        "Setia pada Pancasila sebagai ideologi negara",
        "Sadar berbangsa dan bernegara",
        "Kemampuan awal bela negara"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — tidak ada pengorbanan pribadi yang menonjol dalam sikap pelajar itu; ia tidak mengorbankan harta, waktu, atau kenyamanan.",
        "B": "Benar — sikap pelajar itu adalah wujud cinta tanah air, karena ia membela kehormatan bendera Merah Putih sebagai lambang tanah air, menjelaskan maknanya, dan mengorganisasi upacara bendera di sekolahnya.",
        "C": "Salah — sikap pelajar itu berkaitan dengan bendera sebagai lambang negara, bukan secara khusus dengan kesetiaan pada Pancasila sebagai ideologi.",
        "D": "Salah — sadar berbangsa dan bernegara menekankan kesadaran akan hak dan kewajiban warga negara, sedangkan yang menonjol di sini adalah kecintaan pada lambang tanah air.",
        "E": "Salah — mengorganisasi upacara bendera bukan keterampilan awal bela negara."
      },
      "exp": "Sikap pelajar itu adalah wujud cinta tanah air, karena ia membela kehormatan bendera Merah Putih sebagai lambang tanah air, menjelaskan maknanya, dan mengorganisasi upacara bendera di sekolahnya.",
      "image": null,
      "boss": null
    },
    {
      "id": 14,
      "code": "SKD3-TWK-14",
      "sec": "TWK",
      "secNo": 14,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "Bhinneka Tunggal Ika",
      "q": "Di sebuah perusahaan yang karyawannya berasal dari berbagai suku, seorang manajer hanya mempromosikan karyawan yang berasal dari sukunya sendiri dengan alasan 'mereka lebih memahami budaya perusahaan'. Bagian sumber daya manusia menegurnya, tetapi manajer itu berkata promosi adalah haknya sebagai pemimpin. Sikap manajer itu bertentangan dengan semangat…",
      "options": [
        "Hak pemimpin untuk mempromosikan siapa pun yang ia sukai",
        "Efisiensi perusahaan karena mempromosikan yang se-suku lebih cepat dan mudah",
        "Bhinneka Tunggal Ika, karena promosi harus berdasarkan kompetensi, bukan kesamaan suku; keberagaman adalah kekuatan, bukan alasan diskriminasi",
        "Bhinneka Tunggal Ika yang menuntut semua suku diperlakukan persis sama dalam segala hal tanpa melihat kompetensi",
        "Sekadar urusan internal perusahaan yang tidak berkaitan dengan nilai kebangsaan"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — promosi bukan hak mutlak pemimpin untuk memilih berdasarkan kesukaan; promosi harus berdasarkan kompetensi.",
        "B": "Salah — efisiensi tidak membenarkan diskriminasi berdasarkan suku.",
        "C": "Benar — sikap manajer itu bertentangan dengan Bhinneka Tunggal Ika, karena promosi harus berdasarkan kompetensi, bukan kesamaan suku; keberagaman adalah kekuatan, bukan alasan diskriminasi.",
        "D": "Salah — Bhinneka Tunggal Ika tidak menuntut semua suku diperlakukan persis sama tanpa melihat kompetensi; yang dituntut adalah tidak ada diskriminasi.",
        "E": "Salah — diskriminasi berdasarkan suku di tempat kerja adalah pelanggaran nilai kebangsaan, bukan sekadar urusan internal."
      },
      "exp": "Sikap manajer itu bertentangan dengan Bhinneka Tunggal Ika, karena promosi harus berdasarkan kompetensi, bukan kesamaan suku; keberagaman adalah kekuatan, bukan alasan diskriminasi.",
      "image": null,
      "boss": null
    },
    {
      "id": 15,
      "code": "SKD3-TWK-15",
      "sec": "TWK",
      "secNo": 15,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "NKRI",
      "q": "Seorang bupati mengeluarkan peraturan daerah yang bertentangan dengan peraturan menteri dan berdalih, 'Otonomi daerah berarti daerah boleh membuat aturan yang berbeda dari pusat.' Seorang gubernur, seorang akademisi hukum, dan Kementerian Dalam Negeri menilai dalih itu. Penilaian yang benar adalah…",
      "options": [
        "Dalih itu benar: otonomi daerah berarti daerah boleh membuat aturan yang berbeda dari pusat",
        "Dalih itu keliru: otonomi daerah berjalan di dalam Negara Kesatuan Republik Indonesia, sehingga peraturan daerah tidak boleh bertentangan dengan peraturan perundang-undangan yang lebih tinggi dan daerah tidak memiliki kedaulatan sendiri",
        "Dalih itu benar: daerah adalah negara berdaulat di dalam NKRI",
        "Dalih itu keliru karena pemerintah pusat tidak boleh mengatur daerah sama sekali",
        "Dalih itu benar karena Negara Kesatuan berarti tidak ada otonomi daerah"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — otonomi daerah tidak berarti daerah boleh membuat aturan yang bertentangan dengan peraturan yang lebih tinggi.",
        "B": "Benar — dalih itu keliru, karena otonomi daerah berjalan di dalam Negara Kesatuan Republik Indonesia, sehingga peraturan daerah tidak boleh bertentangan dengan peraturan perundang-undangan yang lebih tinggi dan daerah tidak memiliki kedaulatan sendiri.",
        "C": "Salah — daerah bukan negara berdaulat; kedaulatan hanya ada pada Negara Kesatuan Republik Indonesia.",
        "D": "Salah — pemerintah pusat tetap berwenang mengatur daerah melalui peraturan perundang-undangan; otonomi bukan berarti lepas dari pusat.",
        "E": "Salah — Negara Kesatuan Republik Indonesia justru mengenal otonomi daerah; otonomi dan negara kesatuan tidak bertentangan."
      },
      "exp": "Dalih itu keliru, karena otonomi daerah berjalan di dalam Negara Kesatuan Republik Indonesia, sehingga peraturan daerah tidak boleh bertentangan dengan peraturan perundang-undangan yang lebih tinggi dan daerah tidak memiliki kedaulatan sendiri.",
      "image": null,
      "boss": null
    },
    {
      "id": 16,
      "code": "SKD3-TWK-16",
      "sec": "TWK",
      "secNo": 16,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "Pancasila",
      "q": "Sebuah perusahaan mengubah jadwal kerja dan mewajibkan lembur setiap akhir pekan tanpa musyawarah sama sekali dengan karyawan. Karyawan memprotes karena keputusan itu diambil sepihak. Sikap perusahaan itu terutama bertentangan dengan pengamalan Pancasila sila…",
      "options": [
        "Pertama",
        "Kedua",
        "Kelima",
        "Keempat",
        "Ketiga"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — sila pertama berkaitan dengan Ketuhanan Yang Maha Esa, bukan dengan cara pengambilan keputusan perusahaan.",
        "B": "Salah — sila kedua memang menuntut perlakuan yang adil dan beradab, tetapi pelanggaran yang paling menonjol di sini adalah tidak adanya musyawarah, yaitu sila keempat.",
        "C": "Salah — sila kelima berkaitan dengan keadilan sosial; lembur tanpa musyawarah memang tidak adil, tetapi inti pelanggarannya adalah keputusan sepihak tanpa musyawarah, yaitu sila keempat.",
        "D": "Benar — sikap perusahaan itu terutama bertentangan dengan sila keempat Pancasila, karena sila Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan menuntut keputusan yang menyangkut banyak orang diambil melalui musyawarah, bukan sepihak.",
        "E": "Salah — sila ketiga berkaitan dengan persatuan Indonesia, bukan dengan cara pengambilan keputusan perusahaan."
      },
      "exp": "Sikap perusahaan itu terutama bertentangan dengan sila keempat Pancasila, karena sila Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan menuntut keputusan yang menyangkut banyak orang diambil melalui musyawarah, bukan sepihak.",
      "image": null,
      "boss": null
    },
    {
      "id": 17,
      "code": "SKD3-TWK-17",
      "sec": "TWK",
      "secNo": 17,
      "cat": "Nasionalisme",
      "type": "Nasionalisme di era digital",
      "q": "Sebuah situs berita luar negeri memuat peta yang menandai perairan Indonesia sebagai wilayah negara lain. Seorang diplomat Indonesia menyiapkan nota protes resmi, seorang pakar peta menyiapkan peta resmi pemerintah, dan sekelompok warganet berencana meretas situs itu serta membanjirinya dengan ujaran kebencian. Respons gabungan yang paling mencerminkan nasionalisme di era digital adalah…",
      "options": [
        "Warganet meretas situs itu agar peta yang keliru segera hilang dari internet",
        "Diplomat menyampaikan nota protes sendirian, sedangkan warganet menyerang situs itu dengan ujaran kebencian",
        "Mengabaikan peta itu karena situs berita luar negeri tidak berpengaruh pada batas wilayah yang sebenarnya",
        "Diplomat menyampaikan nota protes resmi disertai peta resmi pemerintah, pakar peta menyebarkan peta resmi itu kepada publik, dan warganet menyebarkan klarifikasi berbasis fakta — tanpa peretasan atau ujaran kebencian",
        "Warganet membanjiri situs itu dengan ujaran kebencian, sedangkan diplomat dan pakar peta diam saja"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — meretas situs adalah tindakan melanggar hukum; batas wilayah tidak dibela dengan kejahatan siber.",
        "B": "Salah — nota protes diplomatik memang benar, tetapi serangan ujaran kebencian oleh warganet merusak martabat pembelaan itu.",
        "C": "Salah — mengabaikan peta keliru yang dibaca luas berarti membiarkan batas wilayah negara digambarkan salah di hadapan publik dunia.",
        "D": "Benar — respons yang paling nasionalis adalah diplomat menyampaikan nota protes resmi disertai peta resmi pemerintah, pakar peta menyebarkan peta resmi itu, dan warganet menyebarkan klarifikasi berbasis fakta, tanpa peretasan atau ujaran kebencian, karena batas wilayah negara dibela melalui jalur resmi dan bukti, bukan serangan siber.",
        "E": "Salah — ujaran kebencian tanpa langkah resmi tidak memperbaiki peta yang keliru dan merusak martabat bangsa."
      },
      "exp": "Respons yang paling nasionalis adalah diplomat menyampaikan nota protes resmi disertai peta resmi pemerintah, pakar peta menyebarkan peta resmi itu, dan warganet menyebarkan klarifikasi berbasis fakta, tanpa peretasan atau ujaran kebencian, karena batas wilayah negara dibela melalui jalur resmi dan bukti, bukan serangan siber.",
      "image": null,
      "boss": null
    },
    {
      "id": 18,
      "code": "SKD3-TWK-18",
      "sec": "TWK",
      "secNo": 18,
      "cat": "Bahasa Indonesia",
      "type": "Ejaan",
      "q": "Perhatikan kalimat: 'Dalam rangka untuk meningkatkan kualitas pelayanan, pihak manajemen memutuskan untuk mengadakan kembali pertemuan yang sudah pernah diadakan bulan lalu.' Kalimat yang paling efektif sebagai perbaikan kalimat tersebut adalah…",
      "options": [
        "Dalam rangka untuk meningkatkan kualitas pelayanan, pihak manajemen memutuskan untuk mengadakan pertemuan bulan lalu.",
        "Dalam rangka untuk meningkatkan kualitas pelayanan, pihak manajemen memutuskan untuk mengadakan kembali pertemuan yang sudah pernah diadakan bulan lalu.",
        "Dalam rangka meningkatkan kualitas pelayanan, pihak manajemen memutuskan untuk mengadakan kembali pertemuan yang sudah pernah diadakan bulan lalu.",
        "Untuk meningkatkan kualitas pelayanan, pihak manajemen memutuskan mengadakan pertemuan seperti bulan lalu.",
        "Dalam rangka untuk meningkatkan kualitas pelayanan, pihak manajemen memutuskan mengadakan kembali pertemuan bulan lalu."
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — kalimat ini masih memakai 'dalam rangka untuk' yang mubazir; cukup 'untuk' atau 'dalam rangka'.",
        "B": "Salah — kalimat ini adalah kalimat asal yang belum diperbaiki sama sekali.",
        "C": "Salah — kalimat ini memang memperbaiki 'dalam rangka untuk', tetapi masih memakai 'mengadakan kembali pertemuan yang sudah pernah diadakan' yang mubazir.",
        "D": "Benar — kalimat yang paling efektif adalah 'Untuk meningkatkan kualitas pelayanan, pihak manajemen memutuskan mengadakan pertemuan seperti bulan lalu', karena 'dalam rangka untuk' mubazir dan 'mengadakan kembali pertemuan yang sudah pernah diadakan' juga mubazir.",
        "E": "Salah — kalimat ini masih memakai 'dalam rangka untuk' dan 'mengadakan kembali' yang keduanya mubazir."
      },
      "exp": "Kalimat yang paling efektif adalah 'Untuk meningkatkan kualitas pelayanan, pihak manajemen memutuskan mengadakan pertemuan seperti bulan lalu', karena 'dalam rangka untuk' mubazir dan 'mengadakan kembali pertemuan yang sudah pernah diadakan' juga mubazir.",
      "image": null,
      "boss": null
    },
    {
      "id": 19,
      "code": "SKD3-TWK-19",
      "sec": "TWK",
      "secNo": 19,
      "cat": "Nasionalisme",
      "type": "Sejarah perjuangan bangsa",
      "q": "Seorang siswa mempelajari empat perjanjian: Linggarjati 25 Maret 1947, Renville 17 Januari 1948, Roem-Royen 7 Mei 1949, dan Konferensi Meja Bundar 23 Agustus–2 November 1949. Ia menyimpulkan Perjanjian Renville telah mengakui kedaulatan Republik Indonesia atas seluruh wilayah bekas Hindia Belanda. Kesimpulan itu keliru karena…",
      "options": [
        "Pengakuan kedaulatan atas seluruh wilayah bekas Hindia Belanda terjadi melalui Konferensi Meja Bundar pada akhir 1949, sedangkan Perjanjian Renville hanya mengakui kekuasaan de facto Republik Indonesia atas Jawa, Madura, dan Sumatra",
        "Perjanjian Linggarjati sudah mengakui kedaulatan penuh Republik Indonesia atas seluruh wilayah bekas Hindia Belanda",
        "Perjanjian Roem-Royen adalah perjanjian yang menyerahkan kedaulatan atas seluruh wilayah bekas Hindia Belanda",
        "Perjanjian Renville memang mengakui kedaulatan Republik Indonesia atas seluruh kepulauan Indonesia",
        "Konferensi Meja Bundar diselenggarakan sebelum Perjanjian Renville"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — kesimpulan itu keliru, karena pengakuan kedaulatan atas seluruh wilayah bekas Hindia Belanda terjadi melalui Konferensi Meja Bundar pada akhir 1949, sedangkan Perjanjian Renville hanya mengakui kekuasaan de facto Republik Indonesia atas Jawa, Madura, dan Sumatra.",
        "B": "Salah — Perjanjian Linggarjati hanya mengakui Republik Indonesia secara de facto atas Jawa, Madura, dan Sumatra, bukan kedaulatan penuh atas seluruh wilayah.",
        "C": "Salah — Perjanjian Roem-Royen memulihkan pemerintahan Republik Indonesia ke Yogyakarta, bukan menyerahkan kedaulatan.",
        "D": "Salah — pernyataan ini sama dengan kesimpulan siswa yang keliru; Renville tidak mengakui kedaulatan atas seluruh kepulauan.",
        "E": "Salah — Konferensi Meja Bundar diselenggarakan pada 23 Agustus–2 November 1949, hampir dua tahun setelah Perjanjian Renville."
      },
      "exp": "Kesimpulan itu keliru, karena pengakuan kedaulatan atas seluruh wilayah bekas Hindia Belanda terjadi melalui Konferensi Meja Bundar pada akhir 1949, sedangkan Perjanjian Renville hanya mengakui kekuasaan de facto Republik Indonesia atas Jawa, Madura, dan Sumatra.",
      "image": null,
      "boss": null
    },
    {
      "id": 20,
      "code": "SKD3-TWK-20",
      "sec": "TWK",
      "secNo": 20,
      "cat": "Bela Negara",
      "type": "Hak & kewajiban bela negara",
      "q": "Saat banjir besar, pemerintah mengerahkan berbagai unsur: truk-truk perusahaan logistik untuk mengangkut bantuan, rumah sakit untuk merawat korban, dan relawan warga untuk evakuasi. Seorang siswa berpendapat: (1) truk perusahaan logistik itu termasuk komponen cadangan; (2) relawan wajib mengikuti pelatihan dasar kemiliteran terlebih dahulu sebelum membantu; (3) hanya TNI yang boleh dikerahkan dalam keadaan darurat. Pernyataan yang benar tentang pendapat itu adalah…",
      "options": [
        "Pernyataan (1) benar: truk perusahaan logistik termasuk komponen cadangan",
        "Pernyataan (2) benar: relawan wajib mengikuti pelatihan dasar kemiliteran sebelum membantu korban bencana",
        "Pernyataan (3) benar: hanya TNI yang boleh dikerahkan dalam keadaan darurat",
        "Pernyataan (1) dan (2) benar, sedangkan pernyataan (3) keliru",
        "Ketiga pernyataan itu keliru: truk dan sarana lainnya termasuk komponen pendukung, relawan tidak wajib mengikuti pelatihan militer untuk membantu korban bencana, dan pengerahan mencakup komponen utama, cadangan, maupun pendukung, sesuai Undang-Undang Nomor 23 Tahun 2019"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — truk dan sarana lainnya termasuk komponen pendukung, bukan komponen cadangan; komponen cadangan adalah warga negara yang telah mengikuti pelatihan dasar kemiliteran.",
        "B": "Salah — relawan tidak wajib mengikuti pelatihan dasar kemiliteran untuk membantu korban bencana; pelatihan itu adalah syarat menjadi komponen cadangan.",
        "C": "Salah — dalam keadaan darurat, pengerahan mencakup komponen utama, cadangan, maupun pendukung, bukan hanya TNI.",
        "D": "Salah — pernyataan (1) dan (2) sama-sama keliru, sehingga tidak ada pernyataan yang benar di antara ketiganya.",
        "E": "Benar — ketiga pernyataan itu keliru: truk dan sarana lainnya termasuk komponen pendukung, relawan tidak wajib mengikuti pelatihan militer untuk membantu korban bencana, dan pengerahan mencakup komponen utama, cadangan, maupun pendukung, sesuai Undang-Undang Nomor 23 Tahun 2019."
      },
      "exp": "Ketiga pernyataan itu keliru: truk dan sarana lainnya termasuk komponen pendukung, relawan tidak wajib mengikuti pelatihan militer untuk membantu korban bencana, dan pengerahan mencakup komponen utama, cadangan, maupun pendukung, sesuai Undang-Undang Nomor 23 Tahun 2019.",
      "image": null,
      "boss": null
    },
    {
      "id": 21,
      "code": "SKD3-TWK-21",
      "sec": "TWK",
      "secNo": 21,
      "cat": "Bela Negara",
      "type": "Bela negara non-militer (profesi)",
      "q": "Sebuah jaringan akun asing menyebarkan kabar bohong bahwa sebuah daerah akan memisahkan diri dari Indonesia. Seorang jurnalis menyelidiki kabar itu, memeriksa kebenarannya kepada sumber resmi, dan menulis bantahan berbasis fakta. Pemimpin redaksinya menekannya agar menulis versi yang sensasional demi jumlah klik. Jurnalis itu menolak tekanan tersebut dan menerbitkan bantahan yang sudah terverifikasi. Tindakan jurnalis itu merupakan bela negara karena…",
      "options": [
        "Mengabdikan keahlian profesinya untuk melindungi persatuan bangsa dari disinformasi, termasuk saat ia ditekan oleh atasannya sendiri",
        "Ia seharusnya menulis versi sensasional karena jumlah klik membiayai kerja jurnalistik",
        "Jurnalisme bukan bagian dari bela negara karena bela negara hanya dilakukan aparat negara",
        "Ia seharusnya mengabaikan kabar bohong itu karena kabar bohong akan hilang dengan sendirinya",
        "Ia membela negara hanya karena menolak perintah pemimpin redaksinya"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — jurnalis itu membela negara dengan mengabdikan keahlian profesinya untuk melindungi persatuan bangsa dari disinformasi, termasuk saat ia ditekan oleh pemimpin redaksinya sendiri.",
        "B": "Salah — jumlah klik tidak membenarkan penulisan versi sensasional yang justru menyebarkan kabar bohong lebih luas.",
        "C": "Salah — bela negara dapat dilakukan oleh siapa saja melalui profesinya, termasuk jurnalis yang melawan disinformasi.",
        "D": "Salah — kabar bohong yang diabaikan justru menyebar dan merusak persatuan; bantahan berbasis fakta adalah langkah yang benar.",
        "E": "Salah — menolak perintah atasan saja bukan inti pembelaan; intinya adalah bantahan berbasis fakta yang melindungi persatuan bangsa."
      },
      "exp": "Jurnalis itu membela negara dengan mengabdikan keahlian profesinya untuk melindungi persatuan bangsa dari disinformasi, termasuk saat ia ditekan oleh pemimpin redaksinya sendiri.",
      "image": null,
      "boss": null
    },
    {
      "id": 22,
      "code": "SKD3-TWK-22",
      "sec": "TWK",
      "secNo": 22,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "UUD 1945",
      "q": "DPR mengesahkan sebuah undang-undang. Sekelompok warga menilai undang-undang itu bertentangan dengan Undang-Undang Dasar 1945 dan meminta DPR membatalkannya. DPR menolak dengan alasan hanya DPR yang dapat membatalkan undang-undang buatannya. Kelompok warga itu kemudian mengajukan permohonan pengujian ke Mahkamah Konstitusi. Penilaian yang benar adalah…",
      "options": [
        "Kelompok warga itu benar menempuh jalur ke Mahkamah Konstitusi, karena menguji undang-undang terhadap UUD 1945 adalah kewenangan Mahkamah Konstitusi, sesuai Pasal 24C ayat (1) UUD 1945, bukan kewenangan DPR",
        "DPR benar: hanya DPR yang dapat membatalkan undang-undang buatannya",
        "Mahkamah Agung yang berwenang menguji undang-undang terhadap UUD 1945",
        "Presiden yang berwenang membatalkan undang-undang yang bertentangan dengan UUD 1945",
        "Majelis Permusyawaratan Rakyat yang berwenang membatalkan undang-undang itu"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — kelompok warga itu benar menempuh jalur ke Mahkamah Konstitusi, karena Pasal 24C ayat (1) UUD 1945 memberi Mahkamah Konstitusi kewenangan menguji undang-undang terhadap UUD; DPR tidak dapat membatalkan undang-undangnya sendiri.",
        "B": "Salah — DPR adalah pembentuk undang-undang; DPR tidak berwenang menguji dan membatalkan undang-undangnya sendiri atas dasar pertentangan dengan UUD.",
        "C": "Salah — Mahkamah Agung hanya menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang, bukan menguji undang-undang terhadap UUD.",
        "D": "Salah — Presiden tidak berwenang membatalkan undang-undang yang bertentangan dengan UUD.",
        "E": "Salah — MPR bukan lembaga penguji undang-undang; kewenangan itu ada pada Mahkamah Konstitusi."
      },
      "exp": "Kelompok warga itu benar menempuh jalur ke Mahkamah Konstitusi, karena Pasal 24C ayat (1) UUD 1945 memberi Mahkamah Konstitusi kewenangan menguji undang-undang terhadap UUD; DPR tidak dapat membatalkan undang-undangnya sendiri dan Mahkamah Agung hanya menguji peraturan di bawah undang-undang.",
      "image": null,
      "boss": null
    },
    {
      "id": 23,
      "code": "SKD3-TWK-23",
      "sec": "TWK",
      "secNo": 23,
      "cat": "Bela Negara",
      "type": "Nilai dasar bela negara",
      "q": "Seorang petugas kesehatan di pulau terpencil berjalan kaki enam jam menembus hutan sambil membawa kotak pendingin berisi vaksin, setelah layanan perahu berhenti beroperasi. Ia juga membayar sendiri upah seorang pemikul agar vaksin itu tiba tepat waktu sehingga anak-anak di pulau tetangga dapat diimunisasi sesuai jadwal. Nilai dasar bela negara yang paling tampak dari sikap petugas itu adalah…",
      "options": [
        "Cinta tanah air",
        "Sadar berbangsa dan bernegara",
        "Setia pada Pancasila sebagai ideologi negara",
        "Rela berkorban untuk bangsa dan negara",
        "Kemampuan awal bela negara"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — cinta tanah air memang ada pada diri petugas itu, tetapi yang paling menonjol adalah pengorbanan nyata berupa tenaga, waktu, dan uangnya sendiri.",
        "B": "Salah — sadar berbangsa dan bernegara menekankan kesadaran akan hak dan kewajiban warga negara, sedangkan yang menonjol di sini adalah pengorbanan pribadi.",
        "C": "Salah — sikap petugas itu tidak secara khusus menunjukkan kesetiaan pada Pancasila sebagai ideologi negara.",
        "D": "Benar — sikap petugas itu adalah wujud rela berkorban untuk bangsa dan negara, karena ia menempuh perjalanan berat dan memakai uangnya sendiri demi kesehatan anak-anak di pulau terpencil.",
        "E": "Salah — kemampuan awal bela negara berkaitan dengan kesiapan dan keterampilan membela negara, bukan dengan pengorbanan yang ia lakukan."
      },
      "exp": "Sikap petugas itu adalah wujud rela berkorban untuk bangsa dan negara, karena ia menempuh perjalanan berat dan memakai uangnya sendiri demi kesehatan anak-anak di pulau terpencil.",
      "image": null,
      "boss": null
    },
    {
      "id": 24,
      "code": "SKD3-TWK-24",
      "sec": "TWK",
      "secNo": 24,
      "cat": "Bahasa Indonesia",
      "type": "Kata baku",
      "q": "Perhatikan kalimat: 'Jadual kegiatan itu disusun berdasarkan standar oprasional yang ditetapkan oleh manejemen perusahaan.' Kata-kata yang penulisannya belum baku dalam kalimat tersebut adalah…",
      "options": [
        "jadual, oprasional, dan manejemen — seharusnya 'jadwal, operasional, dan manajemen'",
        "kegiatan dan standar — seharusnya 'acara dan patokan'",
        "jadual saja — seharusnya 'jadwal'",
        "oprasional dan manejemen saja — seharusnya 'operasional dan manajemen'",
        "disusun dan ditetapkan — seharusnya 'dibuat dan diputuskan'"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — kata yang belum baku adalah jadual, oprasional, dan manejemen, yang seharusnya ditulis jadwal, operasional, dan manajemen sesuai KBBI.",
        "B": "Salah — kegiatan dan standar sudah baku; yang belum baku adalah jadual, oprasional, dan manejemen.",
        "C": "Salah — jadual memang belum baku, tetapi oprasional dan manejemen juga belum baku, sehingga jawaban ini tidak lengkap.",
        "D": "Salah — oprasional dan manejemen memang belum baku, tetapi jadual juga belum baku, sehingga jawaban ini tidak lengkap.",
        "E": "Salah — disusun dan ditetapkan sudah baku; yang belum baku adalah jadual, oprasional, dan manejemen."
      },
      "exp": "Kata yang belum baku adalah jadual, oprasional, dan manejemen, yang seharusnya ditulis jadwal, operasional, dan manajemen sesuai KBBI.",
      "image": null,
      "boss": null
    },
    {
      "id": 25,
      "code": "SKD3-TWK-25",
      "sec": "TWK",
      "secNo": 25,
      "cat": "Nasionalisme",
      "type": "Studi kasus sikap nasionalis",
      "q": "Seorang ilmuwan muda Indonesia yang meneliti tumbuhan endemik bekerja di luar negeri. Sebuah lembaga asing menawarinya kewarganegaraan dan laboratorium besar dengan syarat ia berhenti meneliti tumbuhan Indonesia dan menyerahkan seluruh data koleksi benihnya. Keluarganya mendesaknya menerima tawaran itu demi kehidupan yang lebih baik, sedangkan universitasnya di Indonesia memintanya pulang. Sikap yang paling mencerminkan nasionalisme adalah…",
      "options": [
        "Menerima tawaran itu karena ilmu pengetahuan bersifat universal dan tidak mengenal batas negara",
        "Menerima kewarganegaraan itu tetapi diam-diam menyimpan salinan data koleksi benihnya",
        "Menyerahkan data koleksi benihnya tetapi tetap meneliti tumbuhan Indonesia dari luar negeri",
        "Memutuskan berdasarkan tawaran mana yang gajinya lebih besar",
        "Menolak syarat itu, menjaga data koleksi benih dan penelitiannya untuk Indonesia, serta pulang atau tetap bekerja sama dengan lembaga Indonesia tanpa menyerahkan kekayaan hayati bangsa"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — ilmu pengetahuan memang universal, tetapi syarat untuk berhenti meneliti tumbuhan Indonesia dan menyerahkan data benih justru merugikan bangsa.",
        "B": "Salah — menyimpan salinan data secara diam-diam adalah tindakan tidak jujur dan tetap melanggar syarat yang ia terima.",
        "C": "Salah — menyerahkan data koleksi benih berarti menyerahkan kekayaan hayati bangsa, meski ia tetap meneliti.",
        "D": "Salah — besar gaji bukan ukuran nasionalisme; keputusan harus didasarkan pada kepentingan bangsa.",
        "E": "Benar — ilmuwan itu menolak syarat tersebut, menjaga data koleksi benih dan penelitiannya untuk Indonesia, serta pulang atau tetap bekerja sama dengan lembaga Indonesia, karena kekayaan hayati bangsa tidak dapat ditukar dengan kewarganegaraan dan fasilitas dari pihak asing."
      },
      "exp": "Ilmuwan itu menolak syarat tersebut, menjaga data koleksi benih dan penelitiannya untuk Indonesia, serta pulang atau tetap bekerja sama dengan lembaga Indonesia, karena kekayaan hayati bangsa tidak dapat ditukar dengan kewarganegaraan dan fasilitas dari pihak asing.",
      "image": null,
      "boss": null
    },
    {
      "id": 26,
      "code": "SKD3-TWK-26",
      "sec": "TWK",
      "secNo": 26,
      "cat": "Nasionalisme",
      "type": "Studi kasus sikap nasionalis",
      "q": "Seorang bupati berhadapan dengan perusahaan tambang asing yang menawarkan pembangunan rumah sakit baru bagi kabupatennya sebagai imbalan atas izin menambang di kawasan laut lindung. Nelayan setempat menolak karena kawasan itu sumber ikan mereka, penasihat bupati menyarankan menerima tawaran itu karena rumah sakit bermanfaat bagi banyak orang, dan perusahaan berjanji menambang dengan teknologi ramah lingkungan. Sebagai bupati, sikap yang paling mencerminkan nasionalisme adalah…",
      "options": [
        "Menerima tawaran itu karena rumah sakit bermanfaat bagi lebih banyak orang daripada nelayan yang menolak",
        "Menolak izin menambang di kawasan laut lindung itu demi menjaga sumber penghidupan nelayan dan kelestarian laut, sambil mengupayakan pembangunan rumah sakit melalui anggaran negara atau kerja sama lain yang tidak mengorbankan kawasan lindung",
        "Menerima izin itu dengan syarat perusahaan memakai teknologi ramah lingkungan dan membayar ganti rugi kepada nelayan",
        "Menunda keputusan itu sampai setelah pemilihan kepala daerah agar tidak kehilangan suara",
        "Menyerahkan penentuan batas kawasan tambang sepenuhnya kepada perusahaan"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — manfaat rumah sakit bagi banyak orang tidak membenarkan pengorbanan kawasan laut lindung dan sumber penghidupan nelayan secara permanen.",
        "B": "Benar — bupati menolak izin menambang di kawasan laut lindung demi menjaga sumber penghidupan nelayan dan kelestarian laut, sambil mengupayakan pembangunan rumah sakit melalui anggaran negara atau kerja sama lain yang tidak mengorbankan kawasan lindung, karena kepentingan bangsa jangka panjang tidak dapat ditukar dengan imbalan sesaat.",
        "C": "Salah — kawasan laut lindung tidak boleh ditambang meski dengan teknologi ramah lingkungan dan ganti rugi; syarat itu tidak menghapus kerusakan pada kawasan lindung.",
        "D": "Salah — menunda keputusan sampai setelah pemilihan adalah sikap menghindar demi kepentingan politik, bukan sikap nasionalis.",
        "E": "Salah — menyerahkan penentuan batas kawasan tambang kepada perusahaan berarti melepaskan kewenangan negara atas wilayahnya sendiri."
      },
      "exp": "Bupati menolak izin menambang di kawasan laut lindung demi menjaga sumber penghidupan nelayan dan kelestarian laut, sambil mengupayakan pembangunan rumah sakit melalui anggaran negara atau kerja sama lain yang tidak mengorbankan kawasan lindung, karena kepentingan bangsa jangka panjang tidak dapat ditukar dengan imbalan sesaat.",
      "image": null,
      "boss": null
    },
    {
      "id": 27,
      "code": "SKD3-TWK-27",
      "sec": "TWK",
      "secNo": 27,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "UUD 1945",
      "q": "Dalam sebuah diskusi kelas tentang perubahan UUD 1945, seorang siswa menyampaikan lima pernyataan tentang dasar pemikiran dilakukannya perubahan itu. Guru meminta kelas menemukan pernyataan yang TIDAK TEPAT di antara lima pernyataan berikut. Pernyataan yang tidak tepat adalah…",
      "options": [
        "UUD 1945 membentuk struktur kenegaraan yang bertumpu pada kekuasaan tertinggi di tangan MPR, sehingga sistem checks and balances pada lembaga-lembaga kenegaraan tidak terjadi",
        "Sistem yang dianut UUD 1945 adalah dominan eksekutif, yakni kekuasaan dominan di tangan presiden",
        "UUD 1945 mengandung pasal-pasal yang terlalu luwes sehingga dapat menimbulkan lebih dari satu tafsiran",
        "UUD 1945 terlalu banyak memberikan kewenangan kepada presiden untuk mengatur hal-hal penting dengan undang-undang",
        "Rumusan UUD 1945 tentang semangat penyelenggaraan negara sudah didukung ketentuan konstitusi yang memuat aturan dasar tentang kehidupan yang demokratis, supremasi hukum, pemberdayaan rakyat, penghormatan HAM, dan otonomi daerah"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — pernyataan ini tepat: kekuasaan tertinggi di tangan MPR memang membuat checks and balances tidak terjadi, dan itu menjadi dasar pemikiran perubahan UUD 1945.",
        "B": "Salah — pernyataan ini tepat: sistem UUD 1945 memang dominan eksekutif dengan kekuasaan dominan di tangan presiden.",
        "C": "Salah — pernyataan ini tepat: pasal-pasal UUD 1945 yang terlalu luwes memang dapat menimbulkan lebih dari satu tafsiran.",
        "D": "Salah — pernyataan ini tepat: UUD 1945 memang terlalu banyak memberikan kewenangan kepada presiden untuk mengatur hal-hal penting dengan undang-undang.",
        "E": "Benar — pernyataan ini tidak tepat: rumusan UUD 1945 tentang semangat penyelenggaraan negara justru BELUM cukup didukung ketentuan konstitusi tentang kehidupan yang demokratis, supremasi hukum, pemberdayaan rakyat, penghormatan HAM, dan otonomi daerah; kata 'sudah' dalam pernyataan itu membalik fakta sehingga membuka peluang praktik penyelenggaraan negara yang tidak sesuai dengan Pembukaan UUD 1945."
      },
      "exp": "Pernyataan yang tidak tepat adalah pernyataan E, karena rumusan UUD 1945 tentang semangat penyelenggaraan negara justru belum cukup didukung ketentuan konstitusi tentang kehidupan yang demokratis, supremasi hukum, pemberdayaan rakyat, penghormatan HAM, dan otonomi daerah — kata 'sudah' membalik fakta yang menjadi dasar pemikiran perubahan UUD 1945.",
      "image": null,
      "boss": null
    },
    {
      "id": 28,
      "code": "SKD3-TWK-28",
      "sec": "TWK",
      "secNo": 28,
      "cat": "Integritas",
      "type": "Kejujuran dalam jabatan",
      "q": "Seorang bendahara desa menemukan kepala desa menggelembungkan jumlah penerima bantuan sosial. Kepala desa berkata, 'Data itu sudah disetujui camat; jangan dibesar-besarkan, nanti desa kita dicap bermasalah dan bantuan tahun depan dipotong.' Auditor kabupaten akan datang memeriksa minggu depan. Sikap bendahara yang paling mencerminkan kejujuran dalam jabatan adalah…",
      "options": [
        "Diam saja agar bantuan tahun depan tidak dipotong dan desa tidak dicap bermasalah",
        "Memperbaiki sebagian saja data penerima yang sudah meninggal atau pindah, sedangkan sisanya dibiarkan",
        "Memberi tahu auditor secara lisan tetapi membiarkan data tertulis tetap seperti semula",
        "Menyalahkan bendahara sebelumnya atas data yang digelembungkan itu",
        "Melaporkan dan memperbaiki data penerima bantuan sesuai keadaan sebenarnya, karena kejujuran dalam jabatan tidak dapat ditukar dengan bantuan tahun depan; dana yang diperoleh dari data palsu adalah penyalahgunaan wewenang"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — diam demi bantuan tahun depan berarti membiarkan dana publik diperoleh dari data palsu.",
        "B": "Salah — memperbaiki sebagian saja berarti tetap membiarkan sebagian kebohongan; kejujuran tidak bisa setengah-setengah.",
        "C": "Salah — memberi tahu secara lisan sambil membiarkan data tertulis tetap palsu adalah setengah kejujuran yang tidak memperbaiki apa pun.",
        "D": "Salah — menyalahkan bendahara sebelumnya sambil membiarkan data palsu tidak memperbaiki keadaan.",
        "E": "Benar — bendahara itu harus melaporkan dan memperbaiki data penerima bantuan sesuai keadaan sebenarnya, karena kejujuran dalam jabatan tidak dapat ditukar dengan bantuan tahun depan; dana yang diperoleh dari data palsu adalah penyalahgunaan wewenang."
      },
      "exp": "Bendahara itu harus melaporkan dan memperbaiki data penerima bantuan sesuai keadaan sebenarnya, karena kejujuran dalam jabatan tidak dapat ditukar dengan bantuan tahun depan; dana yang diperoleh dari data palsu adalah penyalahgunaan wewenang.",
      "image": null,
      "boss": null
    },
    {
      "id": 29,
      "code": "SKD3-TWK-29",
      "sec": "TWK",
      "secNo": 29,
      "cat": "Bahasa Indonesia",
      "type": "Ejaan",
      "q": "Perhatikan penulisan nama dan gelar berikut. Penulisan gelar yang benar adalah…",
      "options": [
        "R. Mahesa, S.T. M.T.",
        "D. Prasetyo, S.H., M.H.",
        "A. Wijaya, SH., MH.",
        "B. Santoso, S.E, M.M",
        "C. Lestari S.Pd., M.Pd."
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — gelar kedua tidak dipisahkan dengan koma dari gelar pertama; seharusnya 'S.T., M.T.'.",
        "B": "Benar — penulisan yang benar adalah 'D. Prasetyo, S.H., M.H.': nama dan gelar dipisahkan koma, tiap gelar ditulis dengan singkatan bertitik, gelar-gelar dipisahkan koma, dan gelar terakhir diakhiri titik.",
        "C": "Salah — singkatan gelar harus ditulis dengan titik: 'S.H.' dan 'M.H.', bukan 'SH.' dan 'MH.'.",
        "D": "Salah — singkatan gelar harus diakhiri titik: 'S.E.' bukan 'S.E', dan gelar terakhir harus diakhiri titik: 'M.M.' bukan 'M.M'.",
        "E": "Salah — nama dan gelar harus dipisahkan dengan koma: 'C. Lestari, S.Pd., M.Pd.', bukan 'C. Lestari S.Pd., M.Pd.'."
      },
      "exp": "Penulisan gelar yang benar adalah 'D. Prasetyo, S.H., M.H.': nama dan gelar dipisahkan koma, tiap gelar ditulis dengan singkatan bertitik, gelar-gelar dipisahkan koma, dan gelar terakhir diakhiri titik, sesuai EYD.",
      "image": null,
      "boss": null
    },
    {
      "id": 30,
      "code": "SKD3-TWK-30",
      "sec": "TWK",
      "secNo": 30,
      "cat": "Bahasa Indonesia",
      "type": "Pemahaman bacaan",
      "q": "Bacaan: 'Koperasi desa 'Maju Bersama' berdiri pada 2019 dengan 40 anggota. Pada 2023, anggotanya bertambah menjadi 150 orang dan asetnya mencapai Rp800 juta. Koperasi itu memberikan pinjaman modal kepada anggotanya dengan bunga 1% per bulan dan mengadakan pelatihan kewirausahaan setiap tiga bulan. Tahun ini, koperasi itu membuka cabang di kecamatan tetangga dan merekrut 20 anggota baru.' Seorang siswa menyimpulkan koperasi itu berdiri pada 2019 dengan 150 anggota dan memberikan pinjaman dengan bunga 1% per bulan. Kesimpulan siswa itu…",
      "options": [
        "Benar seluruhnya, karena bacaan menyebut 2019, 150 anggota, dan bunga 1% per bulan",
        "Salah seluruhnya, karena koperasi itu tidak memberikan pinjaman kepada anggotanya",
        "Benar sebagian, karena koperasi itu memang berdiri pada 2019 dan memberikan pinjaman dengan bunga 1% per bulan, tetapi jumlah anggotanya saat berdiri adalah 40 orang, bukan 150 orang; 150 orang adalah jumlah anggota pada 2023",
        "Salah, karena bunga pinjaman koperasi itu 1% per tahun, bukan 1% per bulan",
        "Benar sebagian, karena cabang koperasi itu dibuka pada 2019 dengan 20 anggota baru"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — bacaan menyebut 150 anggota pada 2023, bukan saat koperasi berdiri pada 2019.",
        "B": "Salah — kesimpulan itu tidak salah seluruhnya; tahun berdiri dan bunga pinjaman sesuai dengan bacaan.",
        "C": "Benar — kesimpulan siswa itu benar sebagian, karena koperasi itu memang berdiri pada 2019 dan memberikan pinjaman dengan bunga 1% per bulan, tetapi jumlah anggotanya saat berdiri adalah 40 orang, bukan 150 orang; 150 orang adalah jumlah anggota pada 2023.",
        "D": "Salah — bacaan menyebut bunga pinjaman 1% per bulan, bukan 1% per tahun.",
        "E": "Salah — cabang koperasi dibuka tahun ini, bukan pada 2019; 20 anggota baru direkrut saat pembukaan cabang itu."
      },
      "exp": "Kesimpulan siswa itu benar sebagian, karena koperasi itu memang berdiri pada 2019 dan memberikan pinjaman dengan bunga 1% per bulan, tetapi jumlah anggotanya saat berdiri adalah 40 orang, bukan 150 orang; 150 orang adalah jumlah anggota pada 2023.",
      "image": null,
      "boss": null
    },
    {
      "id": 31,
      "code": "SKD3-TIU-01",
      "sec": "TIU",
      "secNo": 1,
      "cat": "Numerik",
      "type": "Berhitung",
      "q": "Nilai dari 3⁶ − 5⁴ + (4⁵ ÷ 64) × 3 adalah…",
      "options": [
        "142",
        "162",
        "147",
        "152",
        "157"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — 142 lebih kecil 10 dari hasil benar 152; hitungan yang benar adalah 729 − 625 + 48.",
        "B": "Salah — 162 lebih besar 10 dari hasil benar 152; hitungan yang benar adalah 729 − 625 + 48.",
        "C": "Salah — 147 lebih kecil 5 dari hasil benar 152; hitungan yang benar adalah 729 − 625 + 48.",
        "D": "Benar — 3⁶ = 729, 5⁴ = 625, dan (4⁵ ÷ 64) × 3 = 48, sehingga 729 − 625 + 48 = 152.",
        "E": "Salah — 157 lebih besar 5 dari hasil benar 152; hitungan yang benar adalah 729 − 625 + 48."
      },
      "exp": "3⁶ = 729, 5⁴ = 625, dan (4⁵ ÷ 64) × 3 = 48, sehingga 729 − 625 + 48 = 152.",
      "image": null,
      "boss": null
    },
    {
      "id": 32,
      "code": "SKD3-TIU-02",
      "sec": "TIU",
      "secNo": 2,
      "cat": "Figural",
      "type": "Serial",
      "q": "Amati tiga bangun berurutan pada gambar. Pada setiap langkah, bangun memperoleh satu sisi tambahan, warnanya berbalik antara putih dan hitam, dan jumlah lingkaran kecil di dalamnya menjadi dua kali lipat. Bangun manakah yang melanjutkan deret ini?",
      "options": [
        "Segi enam hitam berisi 4 lingkaran kecil",
        "Segi enam putih berisi 8 lingkaran kecil",
        "Segi lima hitam berisi 8 lingkaran kecil",
        "Segi enam hitam berisi 8 lingkaran kecil",
        "Segi enam hitam berisi 6 lingkaran kecil"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — segi enam hitam benar, tetapi 4 lingkaran kecil adalah jumlah pada langkah ketiga, bukan hasil setelah dilipatgandakan menjadi 8.",
        "B": "Salah — segi enam berisi 8 lingkaran kecil benar, tetapi warnanya harus berbalik menjadi hitam, bukan tetap putih.",
        "C": "Salah — warna hitam dan 8 lingkaran kecil benar, tetapi segi lima adalah bangun pada langkah ketiga, bukan lanjutannya yang harus bersisi enam.",
        "D": "Benar — setiap langkah sisi bangun bertambah satu (segitiga → segiempat → segilima), warnanya berbalik (putih → hitam → putih), dan jumlah lingkaran kecil menjadi dua kali lipat (1 → 2 → 4), sehingga lanjutannya adalah segi enam hitam berisi 8 lingkaran kecil.",
        "E": "Salah — segi enam hitam benar, tetapi 6 lingkaran kecil tidak mengikuti pola jumlah yang menjadi dua kali lipat (4 → 8, bukan 6)."
      },
      "exp": "Setiap langkah sisi bangun bertambah satu (segitiga → segiempat → segilima), warnanya berbalik (putih → hitam → putih), dan jumlah lingkaran kecil menjadi dua kali lipat (1 → 2 → 4), sehingga lanjutannya adalah segi enam hitam berisi 8 lingkaran kecil.",
      "image": "figural-images/SKD3-F04.svg",
      "boss": null
    },
    {
      "id": 33,
      "code": "SKD3-TIU-03",
      "sec": "TIU",
      "secNo": 3,
      "cat": "Figural",
      "type": "Serial",
      "q": "Amati tiga bangun berurutan pada gambar. Bentuk luarnya bergantian antara lingkaran dan persegi, anak panah di dalamnya berputar 45° searah jarum jam setiap langkah, dan jumlah titik di dalamnya bertambah satu. Bangun manakah yang melanjutkan deret ini?",
      "options": [
        "Persegi dengan anak panah ke tenggara dan 3 titik",
        "Persegi dengan anak panah ke tenggara dan 4 titik",
        "Lingkaran dengan anak panah ke tenggara dan 4 titik",
        "Persegi dengan anak panah ke timur dan 4 titik",
        "Persegi dengan anak panah ke timur laut dan 4 titik"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — persegi dengan anak panah ke tenggara benar, tetapi 3 titik adalah jumlah pada langkah ketiga, bukan lanjutannya yang harus 4 titik.",
        "B": "Benar — bentuk luar bergantian lingkaran–persegi, anak panah berputar 45° searah jarum jam (atas → timur laut → timur), dan jumlah titik bertambah satu (1 → 2 → 3), sehingga lanjutannya adalah persegi dengan anak panah ke tenggara dan 4 titik.",
        "C": "Salah — anak panah ke tenggara dan 4 titik benar, tetapi bentuk luarnya harus bergantian menjadi persegi, bukan lingkaran.",
        "D": "Salah — persegi dengan 4 titik benar, tetapi anak panah ke timur adalah arah pada langkah ketiga, bukan arah setelah berputar 45° lagi ke tenggara.",
        "E": "Salah — persegi dengan 4 titik benar, tetapi anak panah ke timur laut adalah arah pada langkah kedua, bukan arah setelah berputar ke timur lalu ke tenggara."
      },
      "exp": "Bentuk luar bergantian lingkaran–persegi, anak panah berputar 45° searah jarum jam (atas → timur laut → timur), dan jumlah titik bertambah satu (1 → 2 → 3), sehingga lanjutannya adalah persegi dengan anak panah ke tenggara dan 4 titik.",
      "image": "figural-images/SKD3-F02.svg",
      "boss": null
    },
    {
      "id": 34,
      "code": "SKD3-TIU-04",
      "sec": "TIU",
      "secNo": 4,
      "cat": "Figural",
      "type": "Penalaran Matriks",
      "q": "Perhatikan matriks 3 × 3 pada gambar berikut. Bentuk bangun ditentukan oleh barisnya, warnanya ditentukan oleh kolomnya, dan jumlah titik mengikuti pola tertentu. Bangun manakah yang mengisi kotak bertanda tanya?",
      "options": [
        "Segitiga hitam berisi 5 titik",
        "Segitiga abu-abu berisi 6 titik",
        "Segitiga hitam berisi 6 titik",
        "Persegi hitam berisi 6 titik",
        "Segitiga hitam berisi 4 titik"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — segitiga hitam benar, tetapi 5 titik tidak mengikuti pola jumlah titik = nomor baris + nomor kolom (3 + 3 = 6, bukan 5).",
        "B": "Salah — segitiga berisi 6 titik benar, tetapi warna abu-abu adalah warna kolom kedua, sedangkan kolom ketiga berwarna hitam.",
        "C": "Benar — bentuk ditentukan oleh baris (baris 3 = segitiga) dan warna ditentukan oleh kolom (kolom 3 = hitam); jumlah titik sama dengan nomor baris ditambah nomor kolom (baris 3, kolom 3: 3 + 3 = 6), sehingga kotak yang hilang adalah segitiga hitam berisi 6 titik.",
        "D": "Salah — warna hitam dan 6 titik benar, tetapi persegi adalah bentuk baris kedua, sedangkan baris ketiga berisi segitiga.",
        "E": "Salah — segitiga hitam benar, tetapi 4 titik adalah jumlah pada baris 1 kolom 3, bukan jumlah pada baris 3 kolom 3 yang harus 6 titik."
      },
      "exp": "Bentuk ditentukan oleh baris (baris 3 = segitiga) dan warna ditentukan oleh kolom (kolom 3 = hitam); jumlah titik sama dengan nomor baris ditambah nomor kolom (baris 3, kolom 3: 3 + 3 = 6), sehingga kotak yang hilang adalah segitiga hitam berisi 6 titik.",
      "image": "figural-images/SKD3-F08.svg",
      "boss": null
    },
    {
      "id": 35,
      "code": "SKD3-TIU-05",
      "sec": "TIU",
      "secNo": 5,
      "cat": "Numerik",
      "type": "Deret Angka",
      "q": "Perhatikan deret angka berikut: 8, 13, 21, 32, 46, 63, … Bilangan selanjutnya adalah…",
      "options": [
        "80",
        "81",
        "83",
        "85",
        "84"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — 80 adalah 63 + 17, padahal selisih berikutnya adalah 20, sehingga hasilnya 83.",
        "B": "Salah — 81 adalah 63 + 18, padahal selisih berikutnya adalah 20, sehingga hasilnya 83.",
        "C": "Benar — selisih deret 5, 8, 11, 14, 17 bertambah 3 setiap langkah, sehingga selisih berikutnya 20 dan bilangan selanjutnya 63 + 20 = 83.",
        "D": "Salah — 85 adalah 63 + 22, padahal selisih berikutnya adalah 20, sehingga hasilnya 83.",
        "E": "Salah — 84 adalah 63 + 21, padahal selisih berikutnya adalah 20, sehingga hasilnya 83."
      },
      "exp": "Selisih deret 5, 8, 11, 14, 17 bertambah 3 setiap langkah, sehingga selisih berikutnya 20 dan bilangan selanjutnya 63 + 20 = 83.",
      "image": null,
      "boss": null
    },
    {
      "id": 36,
      "code": "SKD3-TIU-06",
      "sec": "TIU",
      "secNo": 6,
      "cat": "Numerik",
      "type": "Perbandingan Kuantitatif",
      "q": "Diketahui P = (2/3 × 900) + (25% × 1.200) dan Q = 40% dari 2.000. Manakah pernyataan berikut yang benar?",
      "options": [
        "Hubungan antara P dan Q tidak dapat ditentukan",
        "Nilai P lebih besar dari nilai Q",
        "Nilai Q lebih besar dari nilai P",
        "Nilai P sama dengan nilai Q",
        "Nilai P sama dengan dua kali nilai Q"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — hubungan P dan Q dapat ditentukan karena keduanya dapat dihitung: P = 900 dan Q = 800.",
        "B": "Benar — P = (2/3 × 900) + (25% × 1.200) = 600 + 300 = 900 dan Q = 40% × 2.000 = 800, sehingga nilai P lebih besar dari nilai Q.",
        "C": "Salah — Q tidak lebih besar dari P, karena Q = 800 lebih kecil dari P = 900.",
        "D": "Salah — P tidak sama dengan Q, karena P = 900 dan Q = 800.",
        "E": "Salah — P bukan dua kali Q, karena P = 900 sedangkan dua kali Q adalah 1.600."
      },
      "exp": "P = (2/3 × 900) + (25% × 1.200) = 600 + 300 = 900 dan Q = 40% × 2.000 = 800, sehingga nilai P lebih besar dari nilai Q.",
      "image": null,
      "boss": null
    },
    {
      "id": 37,
      "code": "SKD3-TIU-07",
      "sec": "TIU",
      "secNo": 7,
      "cat": "Figural",
      "type": "Serial",
      "q": "Amati tiga bangun berurutan pada gambar. Pada setiap langkah, bangun memperoleh satu sisi tambahan, warnanya berubah mengikuti urutan putih, abu-abu, hitam, lalu kembali ke putih, dan jumlah titik di dalamnya bertambah satu. Bangun manakah yang melanjutkan deret ini?",
      "options": [
        "Segi enam putih berisi 4 titik",
        "Segi enam abu-abu berisi 4 titik",
        "Segi enam putih berisi 3 titik",
        "Segi enam hitam berisi 4 titik",
        "Segi lima putih berisi 4 titik"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — setiap langkah sisi bangun bertambah satu (segitiga → segiempat → segilima), warnanya berubah mengikuti urutan putih → abu-abu → hitam → putih, dan jumlah titik bertambah satu (1 → 2 → 3), sehingga lanjutannya adalah segi enam putih berisi 4 titik.",
        "B": "Salah — segi enam berisi 4 titik benar, tetapi warna abu-abu adalah warna pada langkah kedua; setelah hitam urutannya kembali ke putih.",
        "C": "Salah — segi enam putih benar, tetapi 3 titik adalah jumlah pada langkah ketiga, bukan lanjutannya yang harus 4 titik.",
        "D": "Salah — segi enam berisi 4 titik benar, tetapi warna hitam adalah warna pada langkah ketiga, bukan warna setelah hitam yang harus kembali ke putih.",
        "E": "Salah — warna putih dan 4 titik benar, tetapi segi lima adalah bangun pada langkah ketiga, bukan lanjutannya yang harus bersisi enam."
      },
      "exp": "Setiap langkah sisi bangun bertambah satu (segitiga → segiempat → segilima), warnanya berubah mengikuti urutan putih → abu-abu → hitam → putih, dan jumlah titik bertambah satu (1 → 2 → 3), sehingga lanjutannya adalah segi enam putih berisi 4 titik.",
      "image": "figural-images/SKD3-F01.svg",
      "boss": null
    },
    {
      "id": 38,
      "code": "SKD3-TIU-08",
      "sec": "TIU",
      "secNo": 8,
      "cat": "Numerik",
      "type": "Soal Cerita",
      "q": "Seorang pedagang membeli 5 lusin buku tulis dengan harga Rp18.000 per lusin. Sebanyak 4 lusin buku itu dijual dengan harga Rp22.500 per lusin, sedangkan sisanya dijual dengan harga Rp20.000 per lusin. Jika biaya transportasi sebesar Rp15.000, berapa keuntungan total yang diperoleh pedagang tersebut?",
      "options": [
        "Rp10.000",
        "Rp5.000",
        "Rp20.000",
        "Rp15.000",
        "Rp7.500"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — Rp10.000 berarti modal dihitung Rp100.000, padahal modal total Rp105.000 termasuk biaya transportasi Rp15.000, sehingga untungnya Rp5.000.",
        "B": "Benar — modal total Rp105.000 (termasuk biaya transportasi Rp15.000), sedangkan hasil penjualan 4 lusin × Rp22.500 + 1 lusin × Rp20.000 = Rp110.000, sehingga keuntungannya Rp5.000.",
        "C": "Salah — Rp20.000 adalah keuntungan bila biaya transportasi tidak dihitung; dengan biaya Rp15.000, keuntungannya Rp5.000.",
        "D": "Salah — Rp15.000 sama dengan biaya transportasi saja, bukan keuntungan; keuntungan adalah hasil penjualan Rp110.000 dikurangi modal Rp105.000.",
        "E": "Salah — Rp7.500 berarti modal dihitung Rp102.500, padahal modal total Rp105.000, sehingga untungnya Rp5.000."
      },
      "exp": "Modal total Rp105.000 (termasuk biaya transportasi Rp15.000), sedangkan hasil penjualan 4 lusin × Rp22.500 + 1 lusin × Rp20.000 = Rp110.000, sehingga keuntungannya Rp5.000.",
      "image": null,
      "boss": null
    },
    {
      "id": 39,
      "code": "SKD3-TIU-09",
      "sec": "TIU",
      "secNo": 9,
      "cat": "Numerik",
      "type": "Perbandingan Kuantitatif",
      "q": "Diketahui P adalah banyaknya bilangan prima antara 100 dan 130, sedangkan Q adalah banyaknya bilangan prima antara 70 dan 100. Manakah pernyataan berikut yang benar?",
      "options": [
        "Nilai P lebih besar dari nilai Q",
        "Nilai P lebih kecil dari nilai Q",
        "Nilai P sama dengan dua kali nilai Q",
        "Nilai Q sama dengan dua kali nilai P",
        "Nilai P sama dengan nilai Q"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — P tidak lebih besar dari Q, karena prima antara 100 dan 130 ada 6, sama dengan prima antara 70 dan 100.",
        "B": "Salah — P tidak lebih kecil dari Q, karena prima antara 100 dan 130 ada 6, sama dengan prima antara 70 dan 100.",
        "C": "Salah — P bukan dua kali Q, karena P = 6 dan Q = 6, bukan 12.",
        "D": "Salah — Q bukan dua kali P, karena Q = 6 dan P = 6, bukan 12.",
        "E": "Benar — bilangan prima antara 100 dan 130 ada 6 (101, 103, 107, 109, 113, 127), sedangkan antara 70 dan 100 ada 6 (71, 73, 79, 83, 89, 97), sehingga P sama dengan Q."
      },
      "exp": "Bilangan prima antara 100 dan 130 ada 6 (101, 103, 107, 109, 113, 127), sedangkan antara 70 dan 100 ada 6 (71, 73, 79, 83, 89, 97), sehingga P sama dengan Q.",
      "image": null,
      "boss": null
    },
    {
      "id": 40,
      "code": "SKD3-TIU-10",
      "sec": "TIU",
      "secNo": 10,
      "cat": "Verbal",
      "type": "Analitis",
      "q": "Dari tujuh calon — Andi, Budi, Citra, Dina, Eko, Fajar, dan Gita — akan dipilih empat orang untuk membentuk sebuah tim. Syaratnya: (1) Jika Citra terpilih, Dina tidak terpilih. (2) Eko terpilih hanya jika Fajar terpilih. (3) Andi dan Budi tidak boleh berada dalam tim yang sama. (4) Gita harus terpilih. (5) Jika Andi tidak terpilih, maka Budi harus terpilih. Tim berikut yang memenuhi semua syarat adalah…",
      "options": [
        "Citra, Dina, Eko, Gita",
        "Andi, Budi, Eko, Gita",
        "Citra, Eko, Fajar, Gita",
        "Budi, Dina, Eko, Gita",
        "Andi, Eko, Fajar, Gita"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — tim Citra, Dina, Eko, Gita melanggar syarat (1) karena Citra terpilih bersama Dina, dan melanggar syarat (2) karena Eko terpilih tanpa Fajar.",
        "B": "Salah — tim Andi, Budi, Eko, Gita melanggar syarat (3) karena Andi dan Budi berada dalam tim yang sama, dan melanggar syarat (2) karena Eko terpilih tanpa Fajar.",
        "C": "Salah — tim Citra, Eko, Fajar, Gita melanggar syarat (5) karena Andi tidak terpilih tetapi Budi tidak terpilih.",
        "D": "Salah — tim Budi, Dina, Eko, Gita melanggar syarat (2) karena Eko terpilih tanpa Fajar.",
        "E": "Benar — tim Andi, Eko, Fajar, dan Gita memenuhi semua syarat: Citra tidak terpilih, Eko terpilih bersama Fajar, Andi terpilih tanpa Budi, Gita terpilih, dan syarat (5) tidak terpicu karena Andi terpilih."
      },
      "exp": "Tim Andi, Eko, Fajar, dan Gita memenuhi semua syarat: Citra tidak terpilih, Eko terpilih bersama Fajar, Andi terpilih tanpa Budi, Gita terpilih, dan syarat (5) tidak terpicu karena Andi terpilih.",
      "image": null,
      "boss": null
    },
    {
      "id": 41,
      "code": "SKD3-TIU-11",
      "sec": "TIU",
      "secNo": 11,
      "cat": "Verbal",
      "type": "Penalaran Induktif",
      "q": "Jumlah pendaftar sebuah kursus daring tercatat sebagai berikut: Januari 640 pendaftar, Februari 960 pendaftar, Maret 1.440 pendaftar, dan April 2.160 pendaftar. Jika pola yang sama berlanjut, prediksi jumlah pendaftar pada bulan Mei yang paling masuk akal adalah…",
      "options": [
        "3.240 pendaftar",
        "2.880 pendaftar",
        "3.600 pendaftar",
        "2.700 pendaftar",
        "3.120 pendaftar"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — pendaftar naik dengan pola dikali 1,5 setiap bulan (640 → 960 → 1.440 → 2.160), sehingga prediksi Mei adalah 2.160 × 1,5 = 3.240 pendaftar.",
        "B": "Salah — 2.880 adalah 2.160 ditambah 720, padahal polanya dikali 1,5, bukan ditambah selisih terakhir.",
        "C": "Salah — 3.600 adalah 2.160 ditambah 1.440, padahal polanya dikali 1,5 yang menghasilkan 3.240.",
        "D": "Salah — 2.700 adalah 2.160 dikali 1,25, padahal faktor pengalinya 1,5, bukan 1,25.",
        "E": "Salah — 3.120 adalah 2.160 ditambah 960, padahal polanya dikali 1,5 yang menghasilkan 3.240."
      },
      "exp": "Pendaftar naik dengan pola dikali 1,5 setiap bulan (640 → 960 → 1.440 → 2.160), sehingga prediksi Mei adalah 2.160 × 1,5 = 3.240 pendaftar.",
      "image": null,
      "boss": null
    },
    {
      "id": 42,
      "code": "SKD3-TIU-12",
      "sec": "TIU",
      "secNo": 12,
      "cat": "Verbal",
      "type": "Silogisme",
      "q": "Premis 1: Semua pustakawan daerah adalah anggota asosiasi pustakawan. Premis 2: Tidak ada anggota asosiasi pustakawan yang boleh meminjamkan koleksi langka tanpa izin tertulis. Premis 3: Sebagian pustakawan daerah mengelola koleksi langka. Kesimpulan yang paling tepat adalah…",
      "options": [
        "Semua pustakawan daerah mengelola koleksi langka",
        "Sebagian anggota asosiasi pustakawan bukan pustakawan daerah",
        "Tidak ada pustakawan daerah yang mengelola koleksi langka",
        "Semua anggota asosiasi pustakawan mengelola koleksi langka",
        "Sebagian pustakawan daerah tidak boleh meminjamkan koleksi langka tanpa izin tertulis"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — premis hanya menyatakan sebagian pustakawan daerah mengelola koleksi langka, bukan semua pustakawan daerah.",
        "B": "Salah — 'sebagian anggota asosiasi bukan pustakawan daerah' tidak terbukti; bisa saja seluruh anggota asosiasi adalah pustakawan daerah.",
        "C": "Salah — bertentangan dengan premis 3 yang menyatakan sebagian pustakawan daerah mengelola koleksi langka.",
        "D": "Salah — premis tidak menyatakan semua anggota asosiasi mengelola koleksi langka; yang mengelola koleksi langka hanyalah sebagian pustakawan daerah.",
        "E": "Benar — semua pustakawan daerah adalah anggota asosiasi pustakawan, dan tidak ada anggota asosiasi yang boleh meminjamkan koleksi langka tanpa izin tertulis, sehingga sebagian pustakawan daerah tidak boleh meminjamkan koleksi langka tanpa izin tertulis."
      },
      "exp": "Semua pustakawan daerah adalah anggota asosiasi pustakawan, dan tidak ada anggota asosiasi yang boleh meminjamkan koleksi langka tanpa izin tertulis, sehingga sebagian pustakawan daerah tidak boleh meminjamkan koleksi langka tanpa izin tertulis.",
      "image": null,
      "boss": null
    },
    {
      "id": 43,
      "code": "SKD3-TIU-13",
      "sec": "TIU",
      "secNo": 13,
      "cat": "Numerik",
      "type": "Deret Angka",
      "q": "Perhatikan deret angka berikut: 6, 5, 12, 10, 24, 20, 48, … Bilangan selanjutnya adalah…",
      "options": [
        "40",
        "96",
        "44",
        "80",
        "36"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — deret ini terdiri dari dua barisan berselang-seling: posisi ganjil 6, 12, 24, 48 dikali 2, dan posisi genap 5, 10, 20 dikali 2, sehingga suku berikutnya (posisi genap) adalah 20 × 2 = 40.",
        "B": "Salah — 96 adalah suku berikutnya pada barisan posisi ganjil (48 × 2), padahal suku yang ditanyakan berada pada posisi genap, yaitu 20 × 2 = 40.",
        "C": "Salah — 44 adalah 20 × 2 + 4, padahal pola barisan posisi genap adalah dikali 2, sehingga hasilnya 40.",
        "D": "Salah — 80 adalah 40 × 2, padahal suku berikutnya adalah 20 × 2 = 40.",
        "E": "Salah — 36 adalah 48 − 12, padahal pola barisan posisi genap adalah dikali 2, sehingga hasilnya 40."
      },
      "exp": "Deret ini terdiri dari dua barisan berselang-seling: posisi ganjil 6, 12, 24, 48 dikali 2, dan posisi genap 5, 10, 20 dikali 2, sehingga suku berikutnya (posisi genap) adalah 20 × 2 = 40.",
      "image": null,
      "boss": null
    },
    {
      "id": 44,
      "code": "SKD3-TIU-14",
      "sec": "TIU",
      "secNo": 14,
      "cat": "Numerik",
      "type": "Deret Angka",
      "q": "Perhatikan deret angka berikut: 2, 3, 6, 5, 18, 7, 54, … Bilangan selanjutnya adalah…",
      "options": [
        "162",
        "11",
        "108",
        "27",
        "9"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — 162 adalah suku berikutnya pada barisan posisi ganjil (54 × 3), padahal suku yang ditanyakan berada pada posisi genap.",
        "B": "Salah — 11 adalah 9 + 2, padahal barisan posisi genap bertambah 2 dari 7 menjadi 9.",
        "C": "Salah — 108 adalah 54 × 2, padahal barisan posisi ganjil dikali 3 dan suku yang ditanyakan berada pada posisi genap, yaitu 9.",
        "D": "Salah — 27 adalah 9 × 3, padahal suku yang ditanyakan berada pada posisi genap, yaitu 9.",
        "E": "Benar — deret ini terdiri dari dua barisan berselang-seling: posisi ganjil 2, 6, 18, 54 dikali 3, dan posisi genap 3, 5, 7 bertambah 2, sehingga suku berikutnya (posisi genap) adalah 9."
      },
      "exp": "Deret ini terdiri dari dua barisan berselang-seling: posisi ganjil 2, 6, 18, 54 dikali 3, dan posisi genap 3, 5, 7 bertambah 2, sehingga suku berikutnya (posisi genap) adalah 9.",
      "image": null,
      "boss": null
    },
    {
      "id": 45,
      "code": "SKD3-TIU-15",
      "sec": "TIU",
      "secNo": 15,
      "cat": "Figural",
      "type": "Penalaran Matriks",
      "q": "Perhatikan matriks 3 × 3 pada gambar berikut. Bentuk bangun ditentukan oleh barisnya, warnanya ditentukan oleh kolomnya, dan jumlah titik pada setiap baris selalu berjumlah sama. Bangun manakah yang mengisi kotak bertanda tanya?",
      "options": [
        "Segitiga hitam berisi 4 titik",
        "Segitiga hitam berisi 6 titik",
        "Segitiga abu-abu berisi 5 titik",
        "Persegi hitam berisi 5 titik",
        "Segitiga hitam berisi 5 titik"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — segitiga hitam benar, tetapi 4 titik membuat jumlah baris ketiga menjadi 9, bukan 10 seperti dua baris lainnya.",
        "B": "Salah — segitiga hitam benar, tetapi 6 titik membuat jumlah baris ketiga menjadi 11, bukan 10 seperti dua baris lainnya.",
        "C": "Salah — segitiga berisi 5 titik benar, tetapi warna abu-abu adalah warna kolom kedua, sedangkan kolom ketiga berwarna hitam.",
        "D": "Salah — warna hitam dan 5 titik benar, tetapi persegi adalah bentuk baris kedua, sedangkan baris ketiga berisi segitiga.",
        "E": "Benar — bentuk ditentukan oleh baris (baris 3 = segitiga) dan warna ditentukan oleh kolom (kolom 3 = hitam); jumlah titik pada setiap baris selalu 10 (baris 1: 2 + 3 + 5; baris 2: 1 + 4 + 5), sehingga kotak yang hilang berisi 10 − 3 − 2 = 5 titik, yaitu segitiga hitam berisi 5 titik."
      },
      "exp": "Bentuk ditentukan oleh baris (baris 3 = segitiga) dan warna ditentukan oleh kolom (kolom 3 = hitam); jumlah titik pada setiap baris selalu 10 (baris 1: 2 + 3 + 5; baris 2: 1 + 4 + 5), sehingga kotak yang hilang berisi 10 − 3 − 2 = 5 titik, yaitu segitiga hitam berisi 5 titik.",
      "image": "figural-images/SKD3-F10.svg",
      "boss": null
    },
    {
      "id": 46,
      "code": "SKD3-TIU-16",
      "sec": "TIU",
      "secNo": 16,
      "cat": "Figural",
      "type": "Analogi Gambar",
      "q": "Gambar pertama berubah menjadi gambar kedua dengan aturan tertentu. Terapkan aturan yang sama pada gambar ketiga. Bangun manakah yang tepat untuk kotak bertanda tanya?",
      "options": [
        "Segi enam hitam berisi 2 titik",
        "Segi enam putih berisi 4 titik",
        "Segi enam hitam berisi 3 titik",
        "Segi lima hitam berisi 4 titik",
        "Segi enam hitam berisi 4 titik"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — segi enam hitam benar, tetapi 2 titik adalah jumlah awal pada pasangan pertama, bukan hasil dari 2 titik yang dilipatgandakan menjadi 4.",
        "B": "Salah — segi enam berisi 4 titik benar, tetapi warnanya harus berbalik menjadi hitam seperti pada pasangan pertama, bukan tetap putih.",
        "C": "Salah — segi enam hitam benar, tetapi 3 titik tidak mengikuti aturan jumlah titik yang menjadi dua kali lipat (2 → 4, bukan 3).",
        "D": "Salah — warna hitam dan 4 titik benar, tetapi segi lima berarti sisi bertambah satu dari segiempat, padahal aturannya bertambah dua menjadi segi enam.",
        "E": "Benar — pada pasangan pertama sisi bangun bertambah dua (segitiga → segilima), jumlah titik menjadi dua kali lipat (1 → 2), dan warnanya berbalik (putih → hitam), sehingga segiempat putih berisi 2 titik berubah menjadi segi enam hitam berisi 4 titik."
      },
      "exp": "Pada pasangan pertama sisi bangun bertambah dua (segitiga → segilima), jumlah titik menjadi dua kali lipat (1 → 2), dan warnanya berbalik (putih → hitam), sehingga segiempat putih berisi 2 titik berubah menjadi segi enam hitam berisi 4 titik.",
      "image": "figural-images/SKD3-F05.svg",
      "boss": null
    },
    {
      "id": 47,
      "code": "SKD3-TIU-17",
      "sec": "TIU",
      "secNo": 17,
      "cat": "Verbal",
      "type": "Analitis",
      "q": "Enam pelari — Arman, Bimo, Candra, Dimas, Eko, dan Fajar — menyelesaikan lomba lari dengan urutan finis yang berbeda-beda. Diketahui: (1) Candra finis sebelum Arman, tetapi setelah Bimo. (2) Dimas finis tepat setelah Arman. (3) Fajar finis di antara Bimo dan Candra. (4) Eko finis terakhir. (5) Jika Eko finis terakhir, maka Dimas finis kelima. Siapakah yang finis di posisi keempat?",
      "options": [
        "Arman",
        "Bimo",
        "Candra",
        "Dimas",
        "Fajar"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — urutan finisnya adalah Bimo, Fajar, Candra, Arman, Dimas, Eko, karena Fajar berada di antara Bimo dan Candra, Candra finis sebelum Arman, Dimas tepat setelah Arman, dan Eko terakhir, sehingga posisi keempat adalah Arman.",
        "B": "Salah — Bimo finis pertama, karena Candra finis setelah Bimo dan Fajar berada di antara keduanya.",
        "C": "Salah — Candra finis ketiga, bukan keempat; urutannya Bimo, Fajar, Candra, Arman, Dimas, Eko.",
        "D": "Salah — Dimas finis kelima, tepat setelah Arman, bukan di posisi keempat.",
        "E": "Salah — Fajar finis kedua, di antara Bimo dan Candra, bukan di posisi keempat."
      },
      "exp": "Urutan finisnya adalah Bimo, Fajar, Candra, Arman, Dimas, Eko, karena Fajar berada di antara Bimo dan Candra, Candra finis sebelum Arman, Dimas tepat setelah Arman, dan Eko terakhir, sehingga posisi keempat adalah Arman.",
      "image": null,
      "boss": null
    },
    {
      "id": 48,
      "code": "SKD3-TIU-18",
      "sec": "TIU",
      "secNo": 18,
      "cat": "Figural",
      "type": "Analogi Gambar",
      "q": "Pada gambar berikut, bangun pertama berubah menjadi bangun kedua; bangun ketiga harus berubah dengan cara yang sama. Bangun manakah yang tepat untuk kotak bertanda tanya?",
      "options": [
        "Segi lima dengan anak panah ke kiri dan 5 titik",
        "Segi lima dengan anak panah ke kiri dan 2 titik",
        "Segi lima dengan anak panah ke kanan dan 5 titik",
        "Segi empat dengan anak panah ke kiri dan 5 titik",
        "Segi enam dengan anak panah ke kiri dan 5 titik"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — aturannya adalah anak panah berputar 180° (atas → bawah), sisi bangun berkurang satu (segilima → segiempat), dan jumlah titik bertambah tiga (1 → 4), sehingga segi enam dengan anak panah ke kanan dan 2 titik berubah menjadi segilima dengan anak panah ke kiri dan 5 titik.",
        "B": "Salah — segilima dengan anak panah ke kiri benar, tetapi 2 titik adalah jumlah awal pada bangun ketiga, bukan hasil setelah bertambah tiga menjadi 5.",
        "C": "Salah — segilima dengan 5 titik benar, tetapi anak panah ke kanan adalah arah awal pada bangun ketiga, bukan hasil setelah berputar 180° ke kiri.",
        "D": "Salah — anak panah ke kiri dan 5 titik benar, tetapi segiempat adalah hasil pada pasangan pertama, bukan hasil dari segi enam yang sisinya berkurang satu menjadi segilima.",
        "E": "Salah — anak panah ke kiri dan 5 titik benar, tetapi segi enam adalah bangun ketiga yang belum diubah, bukan hasil setelah sisinya berkurang satu."
      },
      "exp": "Aturannya adalah anak panah berputar 180° (atas → bawah), sisi bangun berkurang satu (segilima → segiempat), dan jumlah titik bertambah tiga (1 → 4), sehingga segi enam dengan anak panah ke kanan dan 2 titik berubah menjadi segilima dengan anak panah ke kiri dan 5 titik.",
      "image": "figural-images/SKD3-F06.svg",
      "boss": null
    },
    {
      "id": 49,
      "code": "SKD3-TIU-19",
      "sec": "TIU",
      "secNo": 19,
      "cat": "Numerik",
      "type": "Soal Cerita",
      "q": "Usia ayah 6 tahun yang lalu adalah 3 kali usia anak 6 tahun yang lalu. Empat tahun yang akan datang, jumlah usia ayah dan anak adalah 72 tahun. Berapa usia anak sekarang?",
      "options": [
        "17 tahun",
        "18 tahun",
        "19 tahun",
        "20 tahun",
        "21 tahun"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — usia anak 17 tahun berarti 6 tahun lalu 11 dan ayah 33, sehingga jumlah usia 4 tahun lagi menjadi 64, bukan 72.",
        "B": "Salah — usia anak 18 tahun berarti 6 tahun lalu 12 dan ayah 36, sehingga jumlah usia 4 tahun lagi menjadi 68, bukan 72.",
        "C": "Benar — misal usia anak sekarang x, maka usia ayah sekarang 3x − 12 (dari kondisi 6 tahun lalu), dan jumlah usia mereka 4 tahun lagi 72 berarti x + (3x − 12) = 64, sehingga x = 19 tahun.",
        "D": "Salah — usia anak 20 tahun berarti 6 tahun lalu 14 dan ayah 42, sehingga jumlah usia 4 tahun lagi menjadi 76, bukan 72.",
        "E": "Salah — usia anak 21 tahun berarti 6 tahun lalu 15 dan ayah 45, sehingga jumlah usia 4 tahun lagi menjadi 80, bukan 72."
      },
      "exp": "Misal usia anak sekarang x, maka usia ayah sekarang 3x − 12 (dari kondisi 6 tahun lalu), dan jumlah usia mereka 4 tahun lagi 72 berarti x + (3x − 12) = 64, sehingga x = 19 tahun.",
      "image": null,
      "boss": null
    },
    {
      "id": 50,
      "code": "SKD3-TIU-20",
      "sec": "TIU",
      "secNo": 20,
      "cat": "Numerik",
      "type": "Berhitung",
      "q": "Sebuah toko menaikkan harga sebuah koper dari Rp1.500.000 sebesar 10%, kemudian sebulan setelahnya menaikkan lagi harga tersebut sebesar 10%, lalu menurunkannya sebesar 20%. Harga akhir koper tersebut adalah…",
      "options": [
        "Rp1.500.000",
        "Rp1.452.000",
        "Rp1.440.000",
        "Rp1.200.000",
        "Rp1.480.000"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — Rp1.500.000 adalah harga awal; setelah naik 10% dua kali lalu turun 20%, harganya menjadi Rp1.452.000.",
        "B": "Benar — harga naik 10% menjadi Rp1.650.000, naik 10% lagi menjadi Rp1.815.000, lalu turun 20% menjadi Rp1.452.000.",
        "C": "Salah — Rp1.440.000 adalah 80% dari Rp1.800.000, padahal kenaikan 10% dua kali berturut-turut menghasilkan Rp1.815.000, bukan Rp1.800.000.",
        "D": "Salah — Rp1.200.000 adalah 80% dari harga awal, padahal penurunan 20% dihitung dari harga setelah dua kali kenaikan, yaitu Rp1.815.000.",
        "E": "Salah — Rp1.480.000 tidak sesuai dengan rangkaian hitung 10% naik, 10% naik, lalu 20% turun dari Rp1.500.000 yang menghasilkan Rp1.452.000."
      },
      "exp": "Harga naik 10% menjadi Rp1.650.000, naik 10% lagi menjadi Rp1.815.000, lalu turun 20% menjadi Rp1.452.000.",
      "image": null,
      "boss": null
    },
    {
      "id": 51,
      "code": "SKD3-TIU-21",
      "sec": "TIU",
      "secNo": 21,
      "cat": "Verbal",
      "type": "Penalaran Induktif",
      "q": "Perhatikan fakta berikut. (1) Lima perusahaan rintisan yang berhasil menembus pasar nasional semuanya dipimpin oleh pendiri yang pernah bekerja di perusahaan multinasional. (2) Tidak ada satu pun dari kelima perusahaan itu yang dipimpin oleh pendiri tanpa pengalaman di perusahaan multinasional. (3) Namun, survei itu hanya meneliti perusahaan rintisan yang berhasil; perusahaan rintisan yang gagal tidak diteliti sama sekali. Kesimpulan yang paling mungkin benar adalah…",
      "options": [
        "Pengalaman di perusahaan multinasional pasti menjamin keberhasilan perusahaan rintisan",
        "Perusahaan rintisan yang gagal pasti dipimpin oleh pendiri tanpa pengalaman di perusahaan multinasional",
        "Di antara perusahaan rintisan yang berhasil diteliti, pengalaman pendiri di perusahaan multinasional berkaitan dengan keberhasilan menembus pasar nasional",
        "Semua pendiri perusahaan rintisan harus bekerja dulu di perusahaan multinasional",
        "Pengalaman pendiri sama sekali tidak berpengaruh terhadap keberhasilan perusahaan rintisan"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — data tidak membuktikan pengalaman di perusahaan multinasional pasti menjamin keberhasilan; survei hanya meneliti perusahaan yang berhasil.",
        "B": "Salah — perusahaan yang gagal tidak diteliti sama sekali, sehingga tidak dapat disimpulkan pendirinya pasti tanpa pengalaman di perusahaan multinasional.",
        "C": "Benar — kelima perusahaan berhasil yang diteliti semuanya dipimpin pendiri berpengalaman di perusahaan multinasional, tetapi karena perusahaan yang gagal tidak diteliti, kesimpulan yang paling mungkin hanya berlaku untuk perusahaan berhasil yang diteliti itu.",
        "D": "Salah — data tidak membuktikan semua pendiri perusahaan rintisan harus bekerja dulu di perusahaan multinasional.",
        "E": "Salah — data justru menunjukkan pengalaman pendiri berkaitan dengan keberhasilan kelima perusahaan yang diteliti, bukan tidak berpengaruh sama sekali."
      },
      "exp": "Kelima perusahaan berhasil yang diteliti semuanya dipimpin pendiri berpengalaman di perusahaan multinasional, tetapi karena perusahaan yang gagal tidak diteliti, kesimpulan yang paling mungkin hanya berlaku untuk perusahaan berhasil yang diteliti itu.",
      "image": null,
      "boss": null
    },
    {
      "id": 52,
      "code": "SKD3-TIU-22",
      "sec": "TIU",
      "secNo": 22,
      "cat": "Numerik",
      "type": "Soal Cerita",
      "q": "Sebuah bak mandi berkapasitas 720 liter diisi oleh dua selang. Selang A mengisi 12 liter per menit, sedangkan selang B mengisi 8 liter per menit. Kedua selang dibuka bersama selama 15 menit, lalu selang A ditutup dan selang B melanjutkan pengisian sendirian. Berapa total waktu yang diperlukan hingga bak penuh?",
      "options": [
        "1 jam 2 menit",
        "1 jam 12 menit",
        "65 menit",
        "1 jam 7 menit 30 detik",
        "70 menit"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — 1 jam 2 menit berarti selang B hanya bekerja 47 menit setelah 15 menit bersama, mengisi 376 liter, padahal sisanya 420 liter.",
        "B": "Salah — 1 jam 12 menit berarti selang B bekerja 57 menit, mengisi 456 liter, melebihi sisa 420 liter yang dibutuhkan.",
        "C": "Salah — 65 menit berarti selang B hanya bekerja 50 menit, mengisi 400 liter, padahal sisanya 420 liter.",
        "D": "Benar — kedua selang bersama mengisi 20 liter/menit × 15 menit = 300 liter, sisa 420 liter diisi selang B sendiri selama 52,5 menit, sehingga total waktunya 67,5 menit atau 1 jam 7 menit 30 detik.",
        "E": "Salah — 70 menit berarti selang B bekerja 55 menit, mengisi 440 liter, melebihi sisa 420 liter yang dibutuhkan."
      },
      "exp": "Kedua selang bersama mengisi 20 liter/menit × 15 menit = 300 liter, sisa 420 liter diisi selang B sendiri selama 52,5 menit, sehingga total waktunya 67,5 menit atau 1 jam 7 menit 30 detik.",
      "image": null,
      "boss": null
    },
    {
      "id": 53,
      "code": "SKD3-TIU-23",
      "sec": "TIU",
      "secNo": 23,
      "cat": "Figural",
      "type": "Penalaran Matriks",
      "q": "Amati matriks 3 × 3 pada gambar. Pada setiap baris, banyaknya bangun menjadi dua kali lipat dari kiri ke kanan, warnanya berubah mengikuti urutan putih, abu-abu, hitam, dan bentuknya sama dalam satu baris. Bangun manakah yang melengkapi kotak kosong di sudut kanan bawah?",
      "options": [
        "4 segitiga putih",
        "4 segitiga abu-abu",
        "2 segitiga hitam",
        "4 segitiga hitam",
        "4 persegi hitam"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — 4 segitiga benar, tetapi warna putih adalah warna pada kolom pertama, bukan warna kolom ketiga yang harus hitam.",
        "B": "Salah — 4 segitiga benar, tetapi warna abu-abu adalah warna pada kolom kedua, bukan warna kolom ketiga yang harus hitam.",
        "C": "Salah — segitiga hitam benar, tetapi 2 bangun adalah jumlah pada kolom kedua, bukan lanjutannya yang harus 4 bangun.",
        "D": "Benar — pada setiap baris banyaknya bangun menjadi dua kali lipat dari kiri ke kanan (1 → 2 → 4), warnanya berubah putih → abu-abu → hitam, dan bentuknya sama dalam satu baris (baris 3 = segitiga), sehingga kotak yang hilang adalah 4 segitiga hitam.",
        "E": "Salah — 4 bangun hitam benar, tetapi persegi adalah bentuk baris kedua, sedangkan baris ketiga berisi segitiga."
      },
      "exp": "Pada setiap baris banyaknya bangun menjadi dua kali lipat dari kiri ke kanan (1 → 2 → 4), warnanya berubah putih → abu-abu → hitam, dan bentuknya sama dalam satu baris (baris 3 = segitiga), sehingga kotak yang hilang adalah 4 segitiga hitam.",
      "image": "figural-images/SKD3-F09.svg",
      "boss": null
    },
    {
      "id": 54,
      "code": "SKD3-TIU-24",
      "sec": "TIU",
      "secNo": 24,
      "cat": "Numerik",
      "type": "Perbandingan Kuantitatif",
      "q": "Diketahui P = 3/5 × 1.500, Q = √2.500 + 40², dan R = 30% dari 3.000. Manakah pernyataan berikut yang benar?",
      "options": [
        "P lebih besar dari Q dan R",
        "Q lebih kecil dari P dan R",
        "P, Q, dan R ketiganya sama besar",
        "P sama dengan R, tetapi lebih kecil dari Q",
        "R lebih besar dari P dan Q"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — P tidak lebih besar dari Q dan R; faktanya P = 900, Q = 1.650, dan R = 900.",
        "B": "Salah — Q tidak lebih kecil dari P dan R; faktanya Q = 1.650 lebih besar dari P = 900 dan R = 900.",
        "C": "Salah — P, Q, dan R tidak sama besar; faktanya P = 900, Q = 1.650, dan R = 900.",
        "D": "Benar — P = 3/5 × 1.500 = 900, Q = √2.500 + 40² = 50 + 1.600 = 1.650, dan R = 30% × 3.000 = 900, sehingga P sama dengan R, tetapi lebih kecil dari Q.",
        "E": "Salah — R tidak lebih besar dari P dan Q; faktanya R = 900 sama dengan P dan lebih kecil dari Q = 1.650."
      },
      "exp": "P = 3/5 × 1.500 = 900, Q = √2.500 + 40² = 50 + 1.600 = 1.650, dan R = 30% × 3.000 = 900, sehingga P sama dengan R, tetapi lebih kecil dari Q.",
      "image": null,
      "boss": null
    },
    {
      "id": 55,
      "code": "SKD3-TIU-25",
      "sec": "TIU",
      "secNo": 25,
      "cat": "Verbal",
      "type": "Penalaran Induktif",
      "q": "Perhatikan fakta berikut. (1) Di empat kota yang disurvei, pasar yang menyediakan tempat parkir luas selalu mencatat jumlah pengunjung harian lebih tinggi daripada pasar sejenis tanpa tempat parkir luas. (2) Di kota kelima, sebuah pasar tanpa tempat parkir luas yang kemudian membangun tempat parkir mencatat kenaikan pengunjung dalam tiga bulan. (3) Namun, pada periode yang sama pasar itu juga merenovasi los-los dagangannya dan menambah jumlah pedagang, sedangkan pasar pembanding tidak. Kesimpulan yang paling mungkin benar adalah…",
      "options": [
        "Tempat parkir luas menyebabkan kenaikan jumlah pengunjung pasar",
        "Renovasi los dan penambahan pedagang menyebabkan kenaikan jumlah pengunjung pasar",
        "Semua pasar tanpa tempat parkir luas pasti sepi pengunjung",
        "Pasar dengan tempat parkir luas cenderung memiliki jumlah pengunjung harian yang lebih tinggi",
        "Jumlah pengunjung pasar sama sekali tidak dipengaruhi oleh fasilitas pasar"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — tempat parkir tidak terbukti menyebabkan kenaikan pengunjung, karena pasar itu juga merenovasi los dan menambah pedagang.",
        "B": "Salah — renovasi dan penambahan pedagang juga tidak terbukti menjadi penyebabnya, karena pasar itu sekaligus membangun tempat parkir.",
        "C": "Salah — data tidak membuktikan semua pasar tanpa tempat parkir luas pasti sepi pengunjung; hanya pengunjungnya lebih rendah daripada pasar sejenis dengan tempat parkir luas.",
        "D": "Benar — data dari lima kota menunjukkan pola yang sama, tetapi karena pasar kelima juga merenovasi los dan menambah pedagang, penyebabnya tidak dapat dipastikan, sehingga yang didukung data hanyalah kecenderungan, bukan sebab-akibat.",
        "E": "Salah — data justru menunjukkan fasilitas pasar berkaitan dengan jumlah pengunjung yang lebih tinggi, bukan tidak berpengaruh sama sekali."
      },
      "exp": "Data dari lima kota menunjukkan pola yang sama, tetapi karena pasar kelima juga merenovasi los dan menambah pedagang, penyebabnya tidak dapat dipastikan, sehingga kesimpulan yang paling didukung adalah kecenderungan, bukan sebab-akibat.",
      "image": null,
      "boss": null
    },
    {
      "id": 56,
      "code": "SKD3-TIU-26",
      "sec": "TIU",
      "secNo": 26,
      "cat": "Numerik",
      "type": "Berhitung",
      "q": "Nilai dari √3.136 + 4/9 × 1.701 − 17,5% × 1.120 adalah…",
      "options": [
        "616",
        "606",
        "626",
        "596",
        "636"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — √3.136 = 56, 4/9 × 1.701 = 756, dan 17,5% × 1.120 = 196, sehingga 56 + 756 − 196 = 616.",
        "B": "Salah — 606 lebih kecil 10 dari hasil benar 616; hitungan yang benar adalah 56 + 756 − 196.",
        "C": "Salah — 626 lebih besar 10 dari hasil benar 616; hitungan yang benar adalah 56 + 756 − 196.",
        "D": "Salah — 596 lebih kecil 20 dari hasil benar 616; hitungan yang benar adalah 56 + 756 − 196.",
        "E": "Salah — 636 lebih besar 20 dari hasil benar 616; hitungan yang benar adalah 56 + 756 − 196."
      },
      "exp": "√3.136 = 56, 4/9 × 1.701 = 756, dan 17,5% × 1.120 = 196, sehingga 56 + 756 − 196 = 616.",
      "image": null,
      "boss": null
    },
    {
      "id": 57,
      "code": "SKD3-TIU-27",
      "sec": "TIU",
      "secNo": 27,
      "cat": "Verbal",
      "type": "Silogisme",
      "q": "Premis 1: Semua pengawas ujian adalah pegawai yang telah mengikuti pelatihan pengawasan. Premis 2: Tidak ada pegawai yang telah mengikuti pelatihan pengawasan yang boleh membawa telepon genggam ke ruang ujian. Premis 3: Jika seorang pengawas ujian bertugas di ruang utama, maka ia memegang daftar hadir peserta. Kesimpulan yang paling tepat adalah…",
      "options": [
        "Tidak ada pengawas ujian yang boleh membawa telepon genggam ke ruang ujian",
        "Sebagian pegawai yang telah mengikuti pelatihan pengawasan bukan pengawas ujian",
        "Semua pengawas ujian bertugas di ruang utama",
        "Semua pengawas ujian memegang daftar hadir peserta",
        "Sebagian pengawas ujian boleh membawa telepon genggam ke ruang ujian"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — semua pengawas ujian adalah pegawai yang telah mengikuti pelatihan pengawasan, dan tidak ada pegawai yang telah mengikuti pelatihan itu yang boleh membawa telepon genggam ke ruang ujian, sehingga tidak ada pengawas ujian yang boleh membawa telepon genggam ke ruang ujian.",
        "B": "Salah — 'sebagian pegawai yang telah mengikuti pelatihan bukan pengawas ujian' tidak terbukti; bisa saja seluruh pegawai yang terlatih adalah pengawas ujian.",
        "C": "Salah — premis hanya menyatakan pengawas yang bertugas di ruang utama memegang daftar hadir, bukan semua pengawas bertugas di ruang utama.",
        "D": "Salah — semua pengawas memegang daftar hadir tidak terbukti; hanya pengawas yang bertugas di ruang utama yang memegang daftar hadir.",
        "E": "Salah — sebagian pengawas boleh membawa telepon genggam bertentangan dengan premis 2: tidak ada pegawai yang telah mengikuti pelatihan pengawasan yang boleh membawa telepon genggam ke ruang ujian."
      },
      "exp": "Semua pengawas ujian adalah pegawai yang telah mengikuti pelatihan pengawasan, dan tidak ada pegawai yang telah mengikuti pelatihan itu yang boleh membawa telepon genggam ke ruang ujian, sehingga tidak ada pengawas ujian yang boleh membawa telepon genggam ke ruang ujian.",
      "image": null,
      "boss": null
    },
    {
      "id": 58,
      "code": "SKD3-TIU-28",
      "sec": "TIU",
      "secNo": 28,
      "cat": "Figural",
      "type": "Analogi Gambar",
      "q": "Perhatikan hubungan antara dua bangun pertama pada gambar. Aturan perubahan jumlah titik bergantung pada bangun pertamanya. Bangun manakah yang memiliki hubungan yang sama dengan bangun ketiga?",
      "options": [
        "Segi enam hitam berisi 6 titik",
        "Segi enam hitam berisi 4 titik",
        "Segi enam putih berisi 4 titik",
        "Segi enam hitam berisi 3 titik",
        "Segi tujuh hitam berisi 4 titik"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — segi enam hitam benar, tetapi 6 titik berarti jumlah titik dilipatgandakan, padahal segilima bersisi ganjil sehingga titiknya hanya bertambah satu (3 → 4).",
        "B": "Benar — aturannya: sisi bangun bertambah satu dan warnanya berbalik; jumlah titik menjadi dua kali lipat bila bangun pertama bersisi genap (segiempat: 2 → 4), tetapi hanya bertambah satu bila bangun pertama bersisi ganjil (segilima: 3 → 4). Karena itu segilima putih berisi 3 titik berubah menjadi segi enam hitam berisi 4 titik.",
        "C": "Salah — segi enam berisi 4 titik benar, tetapi warnanya harus berbalik menjadi hitam seperti pada pasangan pertama, bukan tetap putih.",
        "D": "Salah — segi enam hitam benar, tetapi 3 titik adalah jumlah awal pada bangun ketiga, bukan hasil setelah bertambah satu menjadi 4.",
        "E": "Salah — warna hitam dan 4 titik benar, tetapi segi tujuh berarti sisi bertambah dua dari segilima, padahal aturannya bertambah satu menjadi segi enam."
      },
      "exp": "Aturannya: sisi bangun bertambah satu dan warnanya berbalik; jumlah titik menjadi dua kali lipat bila bangun pertama bersisi genap (segiempat: 2 → 4), tetapi hanya bertambah satu bila bangun pertama bersisi ganjil (segilima: 3 → 4). Karena itu segilima putih berisi 3 titik berubah menjadi segi enam hitam berisi 4 titik.",
      "image": "figural-images/SKD3-F07.svg",
      "boss": null
    },
    {
      "id": 59,
      "code": "SKD3-TIU-29",
      "sec": "TIU",
      "secNo": 29,
      "cat": "Numerik",
      "type": "Berhitung",
      "q": "Hasil dari 22,5% × 3.200 + 5/8 × 1.056 − 19² adalah…",
      "options": [
        "1.009",
        "1.029",
        "1.019",
        "999",
        "1.039"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — 1.009 lebih kecil 10 dari hasil benar 1.019; hitungan yang benar adalah 720 + 660 − 361.",
        "B": "Salah — 1.029 lebih besar 10 dari hasil benar 1.019; hitungan yang benar adalah 720 + 660 − 361.",
        "C": "Benar — 22,5% × 3.200 = 720, 5/8 × 1.056 = 660, dan 19² = 361, sehingga 720 + 660 − 361 = 1.019.",
        "D": "Salah — 999 lebih kecil 20 dari hasil benar 1.019; hitungan yang benar adalah 720 + 660 − 361.",
        "E": "Salah — 1.039 lebih besar 20 dari hasil benar 1.019; hitungan yang benar adalah 720 + 660 − 361."
      },
      "exp": "22,5% × 3.200 = 720, 5/8 × 1.056 = 660, dan 19² = 361, sehingga 720 + 660 − 361 = 1.019.",
      "image": null,
      "boss": null
    },
    {
      "id": 60,
      "code": "SKD3-TIU-30",
      "sec": "TIU",
      "secNo": 30,
      "cat": "Figural",
      "type": "Serial",
      "q": "Amati tiga bangun berurutan pada gambar. Jumlah sisi bangun berubah mengikuti pola tambah dua, kurang satu, tambah dua, dan seterusnya; jumlah titik di dalamnya selalu dua kurang dari jumlah sisinya; warnanya bergantian antara putih dan hitam. Bangun manakah yang melanjutkan deret ini?",
      "options": [
        "Segi enam putih berisi 4 titik",
        "Segi enam hitam berisi 3 titik",
        "Segi enam hitam berisi 4 titik",
        "Segi lima hitam berisi 4 titik",
        "Segi tujuh hitam berisi 4 titik"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — segi enam berisi 4 titik benar, tetapi warna putih adalah warna pada langkah ketiga; warnanya harus bergantian menjadi hitam.",
        "B": "Salah — segi enam hitam benar, tetapi 3 titik berarti jumlah titik sama dengan pada langkah kedua, padahal jumlah titik harus dua kurang dari jumlah sisi (6 − 2 = 4).",
        "C": "Benar — jumlah sisi berubah +2, −1, +2 (segitiga 3 → segilima 5 → segiempat 4 → segi enam 6), jumlah titik selalu dua kurang dari jumlah sisi (1 → 3 → 2 → 4), dan warna bergantian putih–hitam, sehingga lanjutannya adalah segi enam hitam berisi 4 titik.",
        "D": "Salah — warna hitam dan 4 titik benar, tetapi segi lima berarti sisi bertambah satu dari segiempat, padahal polanya +2 sehingga menjadi segi enam.",
        "E": "Salah — warna hitam dan 4 titik benar, tetapi segi tujuh berarti sisi bertambah tiga dari segiempat, padahal polanya +2 sehingga menjadi segi enam."
      },
      "exp": "Jumlah sisi berubah +2, −1, +2 (segitiga 3 → segilima 5 → segiempat 4 → segi enam 6), jumlah titik selalu dua kurang dari jumlah sisi (1 → 3 → 2 → 4), dan warna bergantian putih–hitam, sehingga lanjutannya adalah segi enam hitam berisi 4 titik.",
      "image": "figural-images/SKD3-F03.svg",
      "boss": null
    },
    {
      "id": 61,
      "code": "SKD3-TIU-31",
      "sec": "TIU",
      "secNo": 31,
      "cat": "Verbal",
      "type": "Analitis",
      "q": "Enam mahasiswa — Andi, Budi, Candra, Dina, Eko, dan Fitri — mempresentasikan tugas secara berurutan. Syaratnya: (1) Candra presentasi tepat sebelum Dina. (2) Andi tidak presentasi pertama maupun terakhir. (3) Budi presentasi setelah Eko, tetapi tidak langsung setelah Eko. (4) Jika Fitri presentasi sebelum Andi, maka Budi presentasi terakhir. (5) Eko tidak presentasi tepat sebelum Candra. Urutan presentasi berikut yang memenuhi semua syarat adalah…",
      "options": [
        "Eko, Budi, Andi, Candra, Dina, Fitri",
        "Eko, Andi, Budi, Candra, Dina, Fitri",
        "Andi, Eko, Candra, Dina, Budi, Fitri",
        "Fitri, Eko, Andi, Budi, Candra, Dina",
        "Andi, Budi, Eko, Candra, Dina, Fitri"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — urutan Eko, Budi, Andi, Candra, Dina, Fitri melanggar syarat (3) karena Budi presentasi langsung setelah Eko.",
        "B": "Benar — urutan Eko, Andi, Budi, Candra, Dina, Fitri memenuhi semua syarat: Candra tepat sebelum Dina, Andi tidak pertama maupun terakhir, Budi presentasi setelah Eko tetapi tidak langsung setelahnya, syarat (4) tidak terpicu karena Fitri presentasi setelah Andi, dan Eko tidak presentasi tepat sebelum Candra.",
        "C": "Salah — urutan Andi, Eko, Candra, Dina, Budi, Fitri melanggar syarat (2) karena Andi presentasi pertama.",
        "D": "Salah — urutan Fitri, Eko, Andi, Budi, Candra, Dina melanggar syarat (4) karena Fitri presentasi sebelum Andi tetapi Budi tidak presentasi terakhir.",
        "E": "Salah — urutan Andi, Budi, Eko, Candra, Dina, Fitri melanggar syarat (2) karena Andi presentasi pertama, dan melanggar syarat (3) karena Budi presentasi sebelum Eko."
      },
      "exp": "Urutan Eko, Andi, Budi, Candra, Dina, Fitri memenuhi semua syarat: Candra tepat sebelum Dina, Andi tidak pertama maupun terakhir, Budi presentasi setelah Eko tetapi tidak langsung setelahnya, syarat (4) tidak terpicu karena Fitri presentasi setelah Andi, dan Eko tidak presentasi tepat sebelum Candra.",
      "image": null,
      "boss": null
    },
    {
      "id": 62,
      "code": "SKD3-TIU-32",
      "sec": "TIU",
      "secNo": 32,
      "cat": "Verbal",
      "type": "Silogisme",
      "q": "Premis 1: Sebagian wartawan daerah adalah anggota persatuan wartawan. Premis 2: Sebagian anggota persatuan wartawan meliput sidang paripurna. Premis 3: Sebagian yang meliput sidang paripurna menulis tajuk rencana. Kesimpulan yang paling tepat adalah…",
      "options": [
        "Sebagian wartawan daerah menulis tajuk rencana",
        "Semua anggota persatuan wartawan meliput sidang paripurna",
        "Sebagian wartawan daerah meliput sidang paripurna",
        "Tidak dapat disimpulkan apakah ada wartawan daerah yang menulis tajuk rencana",
        "Tidak ada wartawan daerah yang menulis tajuk rencana"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — tiga premis sebagian tidak menjamin sebagian wartawan daerah menulis tajuk rencana; rantai irisannya bisa saja kosong.",
        "B": "Salah — premis hanya menyatakan sebagian anggota persatuan wartawan meliput sidang paripurna, bukan semua anggota.",
        "C": "Salah — sebagian wartawan daerah adalah anggota persatuan dan sebagian anggota meliput sidang tidak menjamin sebagian wartawan daerah meliput sidang.",
        "D": "Benar — tiga premis sebagian tidak menghasilkan kesimpulan yang pasti, karena irisan antara wartawan daerah dan penulis tajuk rencana melalui dua perantara bisa ada atau tidak ada.",
        "E": "Salah — tidak ada wartawan daerah yang menulis tajuk rencana tidak terbukti; irisannya bisa saja ada."
      },
      "exp": "Tiga premis sebagian tidak menghasilkan kesimpulan yang pasti, karena irisan antara wartawan daerah dan penulis tajuk rencana melalui dua perantara bisa ada atau tidak ada, sehingga tidak dapat disimpulkan apakah ada wartawan daerah yang menulis tajuk rencana.",
      "image": null,
      "boss": null
    },
    {
      "id": 63,
      "code": "SKD3-TIU-33",
      "sec": "TIU",
      "secNo": 33,
      "cat": "Verbal",
      "type": "Penalaran Induktif",
      "q": "Perhatikan fakta berikut. (1) Tiga desa yang menerapkan bank sampah mencatat penurunan volume sampah ke tempat pembuangan akhir sebesar 40% dalam satu tahun. (2) Di ketiga desa itu, penurunan terbesar terjadi pada desa yang warganya paling aktif memilah sampah. (3) Namun, ketiga desa itu semuanya berada di wilayah perkotaan dengan akses pengepul sampah yang mudah, berbeda dengan desa terpencil. Kesimpulan yang paling mungkin benar adalah…",
      "options": [
        "Bank sampah pasti menurunkan volume sampah sebesar 40% di semua desa",
        "Desa terpencil pasti gagal bila menerapkan bank sampah",
        "Bank sampah adalah satu-satunya cara mengurangi sampah ke tempat pembuangan akhir",
        "Warga yang tidak aktif memilah sampah pasti membuang sampah sembarangan",
        "Bank sampah cenderung mengurangi volume sampah ke tempat pembuangan akhir, terutama bila warga aktif memilah sampah"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — 'pasti di semua desa' terlalu kuat; ketiga desa yang diteliti semuanya berada di wilayah perkotaan dengan akses pengepul yang mudah.",
        "B": "Salah — tidak ada data tentang desa terpencil; ketiganya adalah desa perkotaan, sehingga tidak dapat disimpulkan desa terpencil pasti gagal.",
        "C": "Salah — bank sampah hanya terbukti berkaitan dengan penurunan volume sampah, bukan satu-satunya cara menguranginya.",
        "D": "Salah — tidak ada data bahwa warga yang tidak aktif memilah sampah pasti membuang sampah sembarangan.",
        "E": "Benar — ketiga desa yang menerapkan bank sampah mencatat penurunan volume sampah sebesar 40%, dengan penurunan terbesar pada desa yang warganya paling aktif memilah, sehingga kesimpulan yang paling mungkin adalah bank sampah cenderung mengurangi volume sampah, terutama bila warga aktif memilah sampah."
      },
      "exp": "Ketiga desa yang menerapkan bank sampah mencatat penurunan volume sampah sebesar 40%, dengan penurunan terbesar pada desa yang warganya paling aktif memilah, sehingga kesimpulan yang paling mungkin adalah bank sampah cenderung mengurangi volume sampah, terutama bila warga aktif memilah sampah.",
      "image": null,
      "boss": null
    },
    {
      "id": 64,
      "code": "SKD3-TIU-34",
      "sec": "TIU",
      "secNo": 34,
      "cat": "Verbal",
      "type": "Silogisme",
      "q": "Premis 1: Jika seorang peserta lulus ujian tulis, maka ia berhak mengikuti wawancara. Premis 2: Jika seorang peserta berhak mengikuti wawancara, maka ia telah menyerahkan seluruh dokumen. Premis 3: Sebagian peserta seleksi tahun ini tidak menyerahkan seluruh dokumen. Kesimpulan yang paling tepat adalah…",
      "options": [
        "Semua peserta seleksi tahun ini tidak lulus ujian tulis",
        "Sebagian peserta seleksi tahun ini telah menyerahkan seluruh dokumen",
        "Sebagian peserta seleksi tahun ini tidak lulus ujian tulis",
        "Tidak ada peserta seleksi tahun ini yang berhak mengikuti wawancara",
        "Tidak dapat disimpulkan apa pun tentang peserta seleksi tahun ini"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — hanya sebagian peserta yang diketahui tidak menyerahkan seluruh dokumen, jadi tidak dapat disimpulkan semua peserta tidak lulus ujian tulis.",
        "B": "Salah — 'sebagian peserta telah menyerahkan seluruh dokumen' tidak terbukti; bisa saja tidak ada satu pun peserta yang menyerahkan seluruh dokumen.",
        "C": "Benar — dengan modus tollens berantai, peserta yang lulus ujian tulis pasti berhak mengikuti wawancara dan telah menyerahkan seluruh dokumen, sehingga sebagian peserta yang tidak menyerahkan seluruh dokumen berarti sebagian peserta tidak lulus ujian tulis.",
        "D": "Salah — tidak ada peserta yang berhak mengikuti wawancara tidak terbukti; yang diketahui hanya sebagian peserta tidak menyerahkan seluruh dokumen.",
        "E": "Salah — kesimpulan dapat ditarik dengan modus tollens berantai dari sebagian peserta yang tidak menyerahkan seluruh dokumen."
      },
      "exp": "Dengan modus tollens berantai, peserta yang lulus ujian tulis pasti berhak mengikuti wawancara dan telah menyerahkan seluruh dokumen, sehingga sebagian peserta yang tidak menyerahkan seluruh dokumen berarti sebagian peserta tidak lulus ujian tulis.",
      "image": null,
      "boss": null
    },
    {
      "id": 65,
      "code": "SKD3-TIU-35",
      "sec": "TIU",
      "secNo": 35,
      "cat": "Verbal",
      "type": "Silogisme",
      "q": "Premis 1: Semua teknisi laboratorium adalah pegawai yang terlatih menangani bahan kimia. Premis 2: Semua pegawai yang terlatih menangani bahan kimia wajib memakai alat pelindung diri. Premis 3: Sebagian teknisi laboratorium bekerja pada shift malam. Kesimpulan yang paling tepat adalah…",
      "options": [
        "Semua teknisi laboratorium bekerja pada shift malam",
        "Sebagian teknisi laboratorium wajib memakai alat pelindung diri",
        "Semua pegawai yang terlatih menangani bahan kimia adalah teknisi laboratorium",
        "Tidak ada teknisi laboratorium yang wajib memakai alat pelindung diri",
        "Sebagian teknisi laboratorium tidak wajib memakai alat pelindung diri"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — premis hanya menyatakan sebagian teknisi laboratorium bekerja pada shift malam, bukan semua teknisi.",
        "B": "Benar — semua teknisi laboratorium adalah pegawai yang terlatih menangani bahan kimia, dan semua pegawai terlatih itu wajib memakai alat pelindung diri, sehingga sebagian teknisi laboratorium wajib memakai alat pelindung diri.",
        "C": "Salah — premis tidak menyatakan semua pegawai terlatih adalah teknisi laboratorium; arahnya hanya dari teknisi ke pegawai terlatih.",
        "D": "Salah — bertentangan dengan premis 1 dan 2 yang memastikan semua teknisi laboratorium wajib memakai alat pelindung diri.",
        "E": "Salah — sebagian teknisi tidak wajib memakai alat pelindung diri bertentangan dengan rantai premis 1 dan 2 yang memastikan semua teknisi wajib memakainya."
      },
      "exp": "Semua teknisi laboratorium adalah pegawai yang terlatih menangani bahan kimia, dan semua pegawai terlatih itu wajib memakai alat pelindung diri, sehingga sebagian teknisi laboratorium wajib memakai alat pelindung diri.",
      "image": null,
      "boss": null
    },
    {
      "id": 66,
      "code": "SKD3-TKP-01",
      "sec": "TKP",
      "secNo": 1,
      "cat": "Jejaring Kerja",
      "type": "Kolaborasi lintas unit/instansi",
      "q": "Program bantuan modal usaha kecil melibatkan tiga instansi: dinas koperasi yang memegang anggaran, dinas perindustrian yang memegang data pelaku usaha, dan pemerintah kecamatan yang memegang data lapangan. Ketiganya berebut kewenangan menentukan penerima, sehingga daftar penerima tertunda dan pelaku usaha mulai mempertanyakan kejelasan program itu. Anda ditugaskan menjadi penghubung ketiganya. Sikap Anda adalah…",
      "options": [
        "Memakai daftar dari dinas Anda sendiri dan mengabaikan dua instansi lainnya agar program cepat jalan.",
        "Melaporkan perebutan itu ke bupati dan menunggu perintah tanpa berkoordinasi.",
        "Mengirim surat kepada ketiganya berisi daftar versi Anda dan meminta mereka menyesuaikan.",
        "Mengundang perwakilan ketiganya duduk bersama, menyepakati pembagian peran dan kriteria penerima yang terverifikasi, menetapkan satu daftar bersama, dan menyusun jadwal pencairan yang disetujui semua pihak.",
        "Menghubungi ketiganya dan mengusulkan pertemuan untuk menyamakan kriteria, tetapi tanpa menyepakati pembagian peran dan jadwal pencairan."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — memakai daftar dari dinas Anda sendiri dan mengabaikan dua instansi lainnya membuat bantuan tidak tepat sasaran dan merusak kerja sama tiga pihak.",
        "B": "Skor 2 — melaporkan perebutan itu ke bupati dan menunggu perintah tanpa berkoordinasi membiarkan daftar penerima tertunda dan pelaku usaha terus bertanya-tanya.",
        "C": "Skor 3 — mengirim surat kepada ketiganya berisi daftar versi Anda dan meminta mereka menyesuaikan adalah keputusan sepihak yang tidak menyelesaikan perebutan kewenangan.",
        "D": "Skor 5 — mengundang perwakilan ketiganya duduk bersama, menyepakati pembagian peran dan kriteria penerima yang terverifikasi, menetapkan satu daftar bersama, dan menyusun jadwal pencairan yang disetujui semua pihak.",
        "E": "Skor 4 — menghubungi ketiganya dan mengusulkan pertemuan untuk menyamakan kriteria itu baik, tetapi tanpa menyepakati pembagian peran dan jadwal pencairan perebutan kewenangan bisa muncul lagi."
      },
      "exp": "Jawaban terbaik adalah mengundang perwakilan ketiganya duduk bersama, menyepakati pembagian peran dan kriteria penerima yang terverifikasi, menetapkan satu daftar bersama, dan menyusun jadwal pencairan yang disetujui semua pihak. Perebutan kewenangan antar instansi diselesaikan dengan kesepakatan bersama tentang peran, kriteria, dan jadwal — bukan dengan memakai daftar sendiri atau menunggu perintah dari atas.",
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
      "id": 67,
      "code": "SKD3-TKP-02",
      "sec": "TKP",
      "secNo": 2,
      "cat": "Profesionalisme",
      "type": "Komitmen, deadline & prioritas",
      "q": "Anda berjanji kepada seorang warga bahwa suratnya selesai hari ini, tetapi atasan tiba-tiba memerintahkan Anda meninggalkan loket untuk membantunya menyiapkan bahan rapat mendadak. Warga itu sudah menunggu sejak pagi dan harus membawa surat itu untuk melamar pekerjaan besok, sementara bahan rapat itu juga harus selesai sore ini. Sikap Anda adalah…",
      "options": [
        "Meninggalkan loket begitu saja dan membiarkan warga itu menunggu tanpa kepastian.",
        "Menjelaskan situasi itu kepada warga dan atasan, meminta rekan menggantikan Anda di loket atau menyelesaikan surat warga itu lebih dulu sebelum Anda membantu rapat, dan memastikan surat itu selesai hari ini sesuai janji.",
        "Membantu atasan menyiapkan bahan rapat dan mengabaikan janji Anda kepada warga itu.",
        "Tetap di loket dan menolak perintah atasan tanpa penjelasan.",
        "Menjelaskan situasi itu kepada warga dan atasan serta meminta rekan menggantikan Anda, tetapi tidak memastikan surat warga itu selesai hari ini."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — meninggalkan loket begitu saja dan membiarkan warga itu menunggu tanpa kepastian membuatnya gagal melamar pekerjaan besok pagi.",
        "B": "Skor 5 — menjelaskan situasi itu kepada warga dan atasan, meminta rekan menggantikan Anda di loket atau menyelesaikan surat warga itu lebih dulu sebelum Anda membantu rapat, dan memastikan surat itu selesai hari ini sesuai janji.",
        "C": "Skor 2 — membantu atasan menyiapkan bahan rapat dan mengabaikan janji Anda kepada warga itu memang menyelesaikan perintah atasan, tetapi janji kepada warga dilanggar.",
        "D": "Skor 3 — tetap di loket dan menolak perintah atasan tanpa penjelasan memang menepati janji kepada warga, tetapi menolak perintah atasan tanpa penjelasan merusak hubungan kerja.",
        "E": "Skor 4 — menjelaskan situasi itu kepada warga dan atasan serta meminta rekan menggantikan Anda itu baik, tetapi tanpa memastikan surat warga itu selesai hari ini janji Anda tetap belum tentu ditepati."
      },
      "exp": "Jawaban terbaik adalah menjelaskan situasi itu kepada warga dan atasan, meminta rekan menggantikan Anda di loket atau menyelesaikan surat warga itu lebih dulu sebelum Anda membantu rapat, dan memastikan surat itu selesai hari ini sesuai janji. Janji kepada warga dan perintah atasan yang bertabrakan diselesaikan dengan komunikasi kepada kedua pihak dan pengaturan pengganti — bukan dengan meninggalkan salah satunya tanpa penjelasan.",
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
      "id": 68,
      "code": "SKD3-TKP-03",
      "sec": "TKP",
      "secNo": 3,
      "cat": "Adaptasi TIK",
      "type": "Belajar sistem/aplikasi baru",
      "q": "Kantor Anda wajib memakai aplikasi pelaporan baru mulai bulan ini, tetapi dua rekan senior menolak mempelajarinya dengan alasan sebentar lagi pensiun, sehingga bagian laporan mereka menumpuk pada Anda. Laporan gabungan harus dikirim ke pusat tiga hari lagi, dan pimpinan meminta laporan itu lengkap tanpa kecuali. Sikap Anda adalah…",
      "options": [
        "Mengajak kedua rekan itu berbicara dengan hormat, menjelaskan bahwa aplikasi itu wajib dipakai semua pegawai, menawari mereka belajar bertahap dengan pendampingan, membagi tugas sementara agar beban seimbang, dan melaporkan kemajuan belajar mereka kepada pimpinan.",
        "Mengerjakan seluruh bagian laporan mereka sendiri sampai lembur tanpa menegur mereka.",
        "Melaporkan penolakan mereka kepada pimpinan agar diberi sanksi.",
        "Memaksa mereka mengikuti pelatihan aplikasi itu tanpa mendengarkan alasan mereka.",
        "Menawari mereka belajar bertahap dengan pendampingan dan membagi tugas sementara, tetapi tanpa menjelaskan bahwa aplikasi itu wajib dipakai semua pegawai."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — mengajak kedua rekan itu berbicara dengan hormat, menjelaskan bahwa aplikasi itu wajib dipakai semua pegawai, menawari mereka belajar bertahap dengan pendampingan, membagi tugas sementara agar beban seimbang, dan melaporkan kemajuan belajar mereka kepada pimpinan.",
        "B": "Skor 2 — mengerjakan seluruh bagian laporan mereka sendiri sampai lembur tanpa menegur mereka memang menyelesaikan laporan, tetapi beban Anda membengkak dan mereka tidak pernah belajar.",
        "C": "Skor 1 — melaporkan penolakan mereka kepada pimpinan agar diberi sanksi memang menegakkan aturan, tetapi tanpa mencoba membantu mereka lebih dulu sanksi itu merusak hubungan di akhir masa kerja mereka.",
        "D": "Skor 3 — memaksa mereka mengikuti pelatihan aplikasi itu tanpa mendengarkan alasan mereka memang membuat mereka hadir di pelatihan, tetapi dengan paksaan mereka tidak akan belajar dengan baik.",
        "E": "Skor 4 — menawari mereka belajar bertahap dengan pendampingan dan membagi tugas sementara itu baik, tetapi tanpa menjelaskan bahwa aplikasi itu wajib dipakai semua pegawai mereka bisa terus menolak dengan alasan yang sama."
      },
      "exp": "Jawaban terbaik adalah mengajak kedua rekan itu berbicara dengan hormat, menjelaskan bahwa aplikasi itu wajib dipakai semua pegawai, menawari mereka belajar bertahap dengan pendampingan, membagi tugas sementara agar beban seimbang, dan melaporkan kemajuan belajar mereka kepada pimpinan. Penolakan belajar di akhir masa kerja dihadapi dengan penjelasan yang hormat, bantuan yang disesuaikan, pembagian beban sementara, dan pelaporan kemajuan — bukan dengan lembur sendiri, paksaan, atau laporan sanksi.",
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
      "id": 69,
      "code": "SKD3-TKP-04",
      "sec": "TKP",
      "secNo": 4,
      "cat": "Sosial Budaya",
      "type": "Penempatan baru & adaptasi lingkungan",
      "q": "Anda melayani warga lansia di daerah terpencil yang hanya bisa berbahasa daerah dan tidak memahami bahasa Indonesia, sementara formulir dan prosedur layanan semuanya berbahasa Indonesia. Anaknya yang biasa menerjemahkan sedang merantau, tenggat pengurusan surat itu tinggal dua hari, dan antrean di belakang Anda mulai panjang. Sikap Anda adalah…",
      "options": [
        "Menyuruh warga lansia itu pulang dan kembali bersama anaknya yang bisa menerjemahkan.",
        "Mengisi formulir itu untuknya tanpa menjelaskan isinya, agar cepat selesai.",
        "Memintanya menunggu sampai ada petugas lain yang bisa berbahasa daerah, tanpa kepastian kapan.",
        "Meminta bantuan warga lain yang bisa berbahasa daerah untuk menerjemahkan, menjelaskan setiap isian kepadanya, dan memproses suratnya, tetapi tidak mencatat kebutuhan penerjemah itu untuk layanan berikutnya.",
        "Meminta bantuan warga atau perangkat desa yang bisa berbahasa daerah untuk menerjemahkan, menjelaskan setiap isian kepadanya dengan sabar, memproses suratnya sesuai prosedur, dan mencatat kebutuhan layanan berbahasa daerah itu agar disiapkan petugas pendamping berikutnya."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — menyuruh warga lansia itu pulang dan kembali bersama anaknya yang bisa menerjemahkan membiarkan tenggat dua hari itu terlewat karena anaknya sedang merantau.",
        "B": "Skor 2 — mengisi formulir itu untuknya tanpa menjelaskan isinya, agar cepat selesai, memang menyelesaikan suratnya, tetapi ia menandatangani isian yang tidak ia pahami.",
        "C": "Skor 3 — memintanya menunggu sampai ada petugas lain yang bisa berbahasa daerah, tanpa kepastian kapan, memang memberi harapan, tetapi tenggat dua hari itu bisa terlewat.",
        "D": "Skor 4 — meminta bantuan warga lain yang bisa berbahasa daerah untuk menerjemahkan, menjelaskan setiap isian kepadanya, dan memproses suratnya itu baik, tetapi tanpa mencatat kebutuhan penerjemah itu warga lansia berikutnya akan mengalami kesulitan yang sama.",
        "E": "Skor 5 — meminta bantuan warga atau perangkat desa yang bisa berbahasa daerah untuk menerjemahkan, menjelaskan setiap isian kepadanya dengan sabar, memproses suratnya sesuai prosedur, dan mencatat kebutuhan layanan berbahasa daerah itu agar disiapkan petugas pendamping berikutnya."
      },
      "exp": "Jawaban terbaik adalah meminta bantuan warga atau perangkat desa yang bisa berbahasa daerah untuk menerjemahkan, menjelaskan setiap isian kepadanya dengan sabar, memproses suratnya sesuai prosedur, dan mencatat kebutuhan layanan berbahasa daerah itu agar disiapkan petugas pendamping berikutnya. Kendala bahasa diatasi dengan penerjemah dan penjelasan yang sabar, dan kebutuhan itu dicatat agar layanan berikutnya sudah menyiapkan pendamping — bukan sekadar menyelesaikan satu warga lalu melupakan masalahnya.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 3,
        "D": 4,
        "E": 5
      }
    },
    {
      "id": 70,
      "code": "SKD3-TKP-05",
      "sec": "TKP",
      "secNo": 5,
      "cat": "Anti Radikalisme",
      "type": "Menolak ajakan paham radikal",
      "q": "Seorang kerabat mengajak Anda bergabung ke kelompok yang menolak Pancasila dengan iming-iming pekerjaan yang gajinya lebih besar dan jaringan yang luas, serta berkata keluarga akan kecewa bila Anda menolak. Kelompok itu mengklaim perjuangannya damai, tetapi ajarannya jelas menuntut penggantian dasar negara. Sikap Anda adalah…",
      "options": [
        "Bergabung dengan kelompok itu karena iming-iming pekerjaan dan tekanan keluarga.",
        "Bergabung dengan kelompok itu tetapi hanya sebagai pengamat agar keluarga tidak kecewa.",
        "Menolak ajakan itu dengan tegas tetapi santun, menjelaskan bahwa mengganti Pancasila bertentangan dengan dasar negara dan sumpah pegawai negeri, serta menawarkan bantuan lain yang sah kepada kerabat itu bila ia membutuhkan pekerjaan.",
        "Menolak dengan kasar dan memutuskan hubungan dengan kerabat itu.",
        "Menolak ajakan itu dan menjelaskan alasannya, tetapi tidak menawarkan bantuan lain yang sah kepada kerabat itu."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — bergabung dengan kelompok itu karena iming-iming pekerjaan dan tekanan keluarga berarti ikut dalam kelompok yang menolak Pancasila demi gaji dan restu keluarga.",
        "B": "Skor 2 — bergabung dengan kelompok itu tetapi hanya sebagai pengamat agar keluarga tidak kecewa tetap berarti bergabung dengan kelompok yang menolak Pancasila, hanya dengan peran yang lebih kecil.",
        "C": "Skor 5 — menolak ajakan itu dengan tegas tetapi santun, menjelaskan bahwa mengganti Pancasila bertentangan dengan dasar negara dan sumpah pegawai negeri, serta menawarkan bantuan lain yang sah kepada kerabat itu bila ia membutuhkan pekerjaan.",
        "D": "Skor 3 — menolak dengan kasar dan memutuskan hubungan dengan kerabat itu memang menunjukkan penolakan yang tegas, tetapi merusak hubungan keluarga tanpa memberi jalan keluar yang sah.",
        "E": "Skor 4 — menolak ajakan itu dan menjelaskan alasannya itu baik, tetapi tanpa menawarkan bantuan lain yang sah kepada kerabat itu kebutuhan pekerjaannya tidak terjawab dan ia bisa kembali mengajak."
      },
      "exp": "Jawaban terbaik adalah menolak ajakan itu dengan tegas tetapi santun, menjelaskan bahwa mengganti Pancasila bertentangan dengan dasar negara dan sumpah pegawai negeri, serta menawarkan bantuan lain yang sah kepada kerabat itu bila ia membutuhkan pekerjaan. Iming-iming pekerjaan dan tekanan keluarga tidak mengubah bahwa ajaran kelompok itu menolak dasar negara, dan penolakan yang santun tetap memberi jalan keluar yang sah bagi kerabat yang membutuhkan pekerjaan.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 5,
        "D": 3,
        "E": 4
      }
    },
    {
      "id": 71,
      "code": "SKD3-TKP-06",
      "sec": "TKP",
      "secNo": 6,
      "cat": "Anti Radikalisme",
      "type": "Melaporkan paham radikal sesuai prosedur",
      "q": "Seseorang membagikan konten yang mengajak mengganti Pancasila di grup WhatsApp kantor, dan admin grup itu adalah atasan Anda sendiri. Beberapa pegawai sudah membaca dan membagikan ulang konten itu, sementara Anda khawatir menegur di grup akan membuat atasan tersinggung. Sikap Anda adalah…",
      "options": [
        "Membiarkan konten itu karena admin grup adalah atasan Anda.",
        "Menyampaikan keberatan Anda secara pribadi kepada atasan dengan sopan, menjelaskan bahwa konten itu bertentangan dengan Pancasila, meminta konten itu dihapus dari grup, dan melaporkan kejadian itu melalui saluran resmi bila konten itu tidak dihapus.",
        "Membalas konten itu dengan ujaran kebencian di grup agar pembuatnya malu.",
        "Menghapus diri Anda dari grup itu tanpa penjelasan apa pun.",
        "Menyampaikan keberatan Anda kepada atasan dan meminta konten itu dihapus, tetapi tidak melaporkannya bila konten itu tetap dibiarkan."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — membiarkan konten itu karena admin grup adalah atasan Anda membiarkan ajakan mengganti Pancasila terus dibaca dan dibagikan ulang pegawai lain.",
        "B": "Skor 5 — menyampaikan keberatan Anda secara pribadi kepada atasan dengan sopan, menjelaskan bahwa konten itu bertentangan dengan Pancasila, meminta konten itu dihapus dari grup, dan melaporkan kejadian itu melalui saluran resmi bila konten itu tidak dihapus.",
        "C": "Skor 2 — membalas konten itu dengan ujaran kebencian di grup agar pembuatnya malu justru menambah kebencian dan merusak nama baik Anda sendiri.",
        "D": "Skor 3 — menghapus diri Anda dari grup itu tanpa penjelasan apa pun memang menjauhkan Anda dari konten itu, tetapi konten itu tetap dibaca dan dibagikan ulang pegawai lain.",
        "E": "Skor 4 — menyampaikan keberatan Anda kepada atasan dan meminta konten itu dihapus itu baik, tetapi tanpa melaporkannya bila konten itu tetap dibiarkan penyebarannya tidak ditindaklanjuti."
      },
      "exp": "Jawaban terbaik adalah menyampaikan keberatan Anda secara pribadi kepada atasan dengan sopan, menjelaskan bahwa konten itu bertentangan dengan Pancasila, meminta konten itu dihapus dari grup, dan melaporkan kejadian itu melalui saluran resmi bila konten itu tidak dihapus. Konten yang mengajak mengganti dasar negara harus diluruskan meski admin grupnya atasan sendiri: keberatan disampaikan pribadi dengan sopan, dan saluran resmi menjadi jalan bila konten itu tidak dihapus.",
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
      "id": 72,
      "code": "SKD3-TKP-07",
      "sec": "TKP",
      "secNo": 7,
      "cat": "Adaptasi TIK",
      "type": "Membantu rekan gagap teknologi",
      "q": "Seorang rekan senior kesulitan memakai aplikasi pengarsipan baru dan meminta Anda mengajarinya, tetapi Anda sendiri sedang mengejar tenggat laporan yang harus dikirim besok, dan rekan lain menolak membantu karena menganggap itu bukan tugas mereka. Bila rekan senior itu tidak bisa memakai aplikasi itu, arsipnya akan menumpuk dan menghambat laporan gabungan. Sikap Anda adalah…",
      "options": [
        "Menolak membantunya karena tenggat laporan Anda lebih penting.",
        "Mengerjakan seluruh arsipnya untuknya agar cepat selesai, tanpa mengajarinya.",
        "Menyuruhnya belajar sendiri dari panduan tertulis karena semua orang sedang sibuk.",
        "Meluangkan waktu sebentar untuk menunjukkan langkah-langkah pentingnya dan memberinya catatan singkat, tetapi tidak memeriksa hasil kerjanya sehingga arsipnya tetap berisiko salah.",
        "Meluangkan waktu sebentar untuk menunjukkan langkah-langkah pentingnya, memberinya catatan singkat dan contoh arsip yang benar, memintanya mencoba sambil Anda menyelesaikan laporan, dan memeriksa hasil arsipnya sebelum digabungkan ke laporan."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — menolak membantunya karena tenggat laporan Anda lebih penting memang melindungi tenggat Anda, tetapi arsipnya menumpuk dan menghambat laporan gabungan yang sama-sama harus dikirim.",
        "B": "Skor 2 — mengerjakan seluruh arsipnya untuknya agar cepat selesai, tanpa mengajarinya, memang menyelesaikan arsip itu, tetapi ia tetap tidak bisa memakai aplikasi itu dan akan bergantung pada Anda lagi.",
        "C": "Skor 3 — menyuruhnya belajar sendiri dari panduan tertulis karena semua orang sedang sibuk memang memberi jalan, tetapi rekan senior yang sudah kesulitan itu berisiko salah arsip tanpa pendampingan.",
        "D": "Skor 4 — meluangkan waktu sebentar untuk menunjukkan langkah-langkah pentingnya dan memberinya catatan singkat itu baik, tetapi tanpa memeriksa hasil kerjanya arsipnya tetap berisiko salah dan menghambat laporan gabungan.",
        "E": "Skor 5 — meluangkan waktu sebentar untuk menunjukkan langkah-langkah pentingnya, memberinya catatan singkat dan contoh arsip yang benar, memintanya mencoba sambil Anda menyelesaikan laporan, dan memeriksa hasil arsipnya sebelum digabungkan ke laporan."
      },
      "exp": "Jawaban terbaik adalah meluangkan waktu sebentar untuk menunjukkan langkah-langkah pentingnya, memberinya catatan singkat dan contoh arsip yang benar, memintanya mencoba sambil Anda menyelesaikan laporan, dan memeriksa hasil arsipnya sebelum digabungkan ke laporan. Membantu rekan yang gagap teknologi di tengah tenggat dilakukan dengan mengajar singkat, memberi contoh, dan memeriksa hasilnya — sehingga tenggat Anda tetap jalan dan arsipnya benar.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 3,
        "D": 4,
        "E": 5
      }
    },
    {
      "id": 73,
      "code": "SKD3-TKP-08",
      "sec": "TKP",
      "secNo": 8,
      "cat": "Sosial Budaya",
      "type": "Gotong royong & kepedulian",
      "q": "Setelah gempa, relawan dari luar daerah datang membawa bantuan dan ingin segera membagikannya, tetapi warga lokal merasa relawan itu tidak memahami kebutuhan mereka dan pembagian bantuan menjadi kacau: ada keluarga yang menerima dua kali dan ada yang belum menerima sama sekali. Relawan itu tersinggung ketika ditegur, dan warga mulai marah. Sikap Anda sebagai koordinator lapangan adalah…",
      "options": [
        "Membiarkan relawan itu membagikan bantuan sendiri karena niat mereka baik.",
        "Mengumpulkan relawan dan perwakilan warga, menyatukan data penerima yang sudah dan belum dibantu, membagi wilayah dan peran masing-masing, serta melibatkan warga lokal sebagai pendamping relawan agar pembagian tepat sasaran.",
        "Mengusir relawan itu karena mereka membuat pembagian menjadi kacau.",
        "Meminta relawan itu menyerahkan semua bantuan kepada Anda tanpa melibatkan warga lokal.",
        "Mengumpulkan relawan dan warga untuk menyatukan data penerima, tetapi tanpa melibatkan warga lokal sebagai pendamping sehingga relawan tetap salah sasaran."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — membiarkan relawan itu membagikan bantuan sendiri karena niat mereka baik membiarkan ada keluarga yang menerima dua kali dan ada yang belum menerima sama sekali.",
        "B": "Skor 5 — mengumpulkan relawan dan perwakilan warga, menyatukan data penerima yang sudah dan belum dibantu, membagi wilayah dan peran masing-masing, serta melibatkan warga lokal sebagai pendamping relawan agar pembagian tepat sasaran.",
        "C": "Skor 2 — mengusir relawan itu karena mereka membuat pembagian menjadi kacau memang menghentikan kekacauan, tetapi bantuan dan tenaga relawan yang dibutuhkan warga hilang.",
        "D": "Skor 3 — meminta relawan itu menyerahkan semua bantuan kepada Anda tanpa melibatkan warga lokal memang menertibkan pembagian, tetapi tanpa pengetahuan warga lokal tentang siapa yang sudah dan belum dibantu pembagian tetap bisa salah sasaran.",
        "E": "Skor 4 — mengumpulkan relawan dan warga untuk menyatukan data penerima itu baik, tetapi tanpa melibatkan warga lokal sebagai pendamping relawan tetap salah sasaran di lapangan."
      },
      "exp": "Jawaban terbaik adalah mengumpulkan relawan dan perwakilan warga, menyatukan data penerima yang sudah dan belum dibantu, membagi wilayah dan peran masing-masing, serta melibatkan warga lokal sebagai pendamping relawan agar pembagian tepat sasaran. Bantuan pasca bencana dibagikan tepat sasaran bila data disatukan dan warga lokal dilibatkan sebagai pendamping — bukan dengan membiarkan relawan bekerja sendiri atau mengusir mereka.",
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
      "id": 74,
      "code": "SKD3-TKP-09",
      "sec": "TKP",
      "secNo": 9,
      "cat": "Adaptasi TIK",
      "type": "Memanfaatkan TIK untuk tugas",
      "q": "Sebuah pesan berantai di media sosial mengabarkan bahwa kantor Anda membagikan bantuan tunai hari ini juga, padahal tidak ada program seperti itu. Puluhan warga berbondong-bondong datang dan antre di halaman kantor, sebagian marah karena merasa dibohongi, dan atasan meminta Anda segera menenangkan warga dan meluruskan kabar itu. Sikap Anda adalah…",
      "options": [
        "Menyuruh warga pulang tanpa penjelasan karena kabar itu hoaks.",
        "Membagikan bantuan seadanya agar warga yang datang tidak kecewa.",
        "Menenangkan warga dengan janji akan ada bantuan minggu depan, padahal tidak ada program seperti itu.",
        "Menenangkan warga dengan sopan, menjelaskan dengan jelas bahwa kabar itu tidak benar dan tidak ada program bantuan tunai hari ini, mengarahkan warga ke program bantuan yang memang ada beserta syaratnya, dan mengusulkan pengumuman resmi di media sosial kantor agar hoaks itu tidak menyebar lagi.",
        "Menenangkan warga dan menjelaskan bahwa kabar itu tidak benar, tetapi tidak mengarahkan mereka ke program bantuan yang ada dan tidak mengusulkan pengumuman resmi."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — menyuruh warga pulang tanpa penjelasan karena kabar itu hoaks membiarkan warga yang sudah datang jauh pulang dengan marah dan tetap percaya pada kabar itu.",
        "B": "Skor 2 — membagikan bantuan seadanya agar warga yang datang tidak kecewa memang meredakan amarah sesaat, tetapi membagikan bantuan tanpa program dan anggaran yang sah.",
        "C": "Skor 3 — menenangkan warga dengan janji akan ada bantuan minggu depan, padahal tidak ada program seperti itu, adalah kebohongan yang akan terbongkar dan merusak kepercayaan warga.",
        "D": "Skor 5 — menenangkan warga dengan sopan, menjelaskan dengan jelas bahwa kabar itu tidak benar dan tidak ada program bantuan tunai hari ini, mengarahkan warga ke program bantuan yang memang ada beserta syaratnya, dan mengusulkan pengumuman resmi di media sosial kantor agar hoaks itu tidak menyebar lagi.",
        "E": "Skor 4 — menenangkan warga dan menjelaskan bahwa kabar itu tidak benar itu baik, tetapi tanpa mengarahkan mereka ke program bantuan yang ada dan tanpa mengusulkan pengumuman resmi warga pulang tanpa jalan keluar dan hoaks itu terus menyebar."
      },
      "exp": "Jawaban terbaik adalah menenangkan warga dengan sopan, menjelaskan dengan jelas bahwa kabar itu tidak benar dan tidak ada program bantuan tunai hari ini, mengarahkan warga ke program bantuan yang memang ada beserta syaratnya, dan mengusulkan pengumuman resmi di media sosial kantor agar hoaks itu tidak menyebar lagi. Hoaks diluruskan dengan penjelasan yang jelas, warga diberi jalan ke program yang memang ada, dan pengumuman resmi mencegah penyebaran lebih lanjut.",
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
      "id": 75,
      "code": "SKD3-TKP-10",
      "sec": "TKP",
      "secNo": 10,
      "cat": "Jejaring Kerja",
      "type": "Berbagi informasi & membantu rekan",
      "q": "Data jumlah penerima bantuan yang Anda kirim bersama rekan ke pemerintah pusat ternyata salah, dan kesalahan itu sudah dikutip sebuah media lokal sehingga warga mempertanyakan kebenaran data kantor Anda. Rekan yang menyusun data itu sedang cuti, atasan meminta penjelasan hari ini juga, dan pusat sudah memakai data itu untuk alokasi anggaran. Sikap Anda adalah…",
      "options": [
        "Menyalahkan rekan yang sedang cuti itu di depan atasan dan media.",
        "Membiarkan kesalahan itu karena data itu bukan Anda yang menyusun.",
        "Segera memeriksa ulang data sumbernya, menyusun koreksi beserta bukti yang benar, melaporkannya kepada atasan dengan jujur, mengusulkan surat koreksi resmi ke pusat dan klarifikasi kepada media, serta mencatat kejadian itu agar pemeriksaannya diperbaiki.",
        "Melaporkan kesalahan itu kepada atasan dan menyusun koreksinya, tetapi menunda surat koreksi ke pusat dan klarifikasi ke media sampai rekan Anda kembali.",
        "Menunggu rekan Anda kembali dari cuti agar ia sendiri yang memperbaiki dan menjelaskan kesalahannya."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — menyalahkan rekan yang sedang cuti itu di depan atasan dan media memang menjelaskan sumber kesalahan, tetapi mempermalukan rekan yang tidak bisa membela diri dan tidak memperbaiki datanya.",
        "B": "Skor 2 — membiarkan kesalahan itu karena data itu bukan Anda yang menyusun membiarkan alokasi anggaran pusat disusun dari data yang salah dan dikutip media.",
        "C": "Skor 5 — segera memeriksa ulang data sumbernya, menyusun koreksi beserta bukti yang benar, melaporkannya kepada atasan dengan jujur, mengusulkan surat koreksi resmi ke pusat dan klarifikasi kepada media, serta mencatat kejadian itu agar pemeriksaannya diperbaiki.",
        "D": "Skor 4 — melaporkan kesalahan itu kepada atasan dan menyusun koreksinya itu baik, tetapi menunda surat koreksi ke pusat dan klarifikasi ke media sampai rekan Anda kembali membuat perbaikan itu terlambat dan media terus mengutip data yang salah.",
        "E": "Skor 3 — menunggu rekan Anda kembali dari cuti agar ia sendiri yang memperbaiki dan menjelaskan kesalahannya memang menghormati tanggung jawabnya, tetapi alokasi anggaran dan pemberitaan media tidak menunggu."
      },
      "exp": "Jawaban terbaik adalah segera memeriksa ulang data sumbernya, menyusun koreksi beserta bukti yang benar, melaporkannya kepada atasan dengan jujur, mengusulkan surat koreksi resmi ke pusat dan klarifikasi kepada media, serta mencatat kejadian itu agar pemeriksaannya diperbaiki. Kesalahan data yang sudah sampai ke pusat dan dikutip media harus diperbaiki lewat jalur resmi dan secepatnya, dengan kejujuran kepada atasan dan publik — bukan dengan menyalahkan rekan yang sedang cuti.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 5,
        "D": 4,
        "E": 3
      }
    },
    {
      "id": 76,
      "code": "SKD3-TKP-11",
      "sec": "TKP",
      "secNo": 11,
      "cat": "Anti Radikalisme",
      "type": "Menolak kekerasan & pemaksaan kehendak",
      "q": "Sekelompok orang mengancam akan merusak rumah ibadah umat beragama lain bila ibadah di sana tidak dihentikan, warga di sekitar ketakutan dan meminta perlindungan ke kantor Anda, sementara aparat keamanan yang dihubungi belum tiba di lokasi. Sikap Anda adalah…",
      "options": [
        "Memenuhi tuntutan kelompok itu agar mereka tidak merusak rumah ibadah tersebut.",
        "Menenangkan warga yang ketakutan, menjelaskan bahwa setiap warga berhak beribadah dan dilindungi hukum, menghubungi aparat keamanan sekali lagi dan meminta mereka segera datang, serta melaporkan ancaman itu kepada atasan.",
        "Membiarkan kelompok itu bertindak karena aparat belum tiba.",
        "Menghadapi kelompok itu sendirian dengan emosi tanpa menghubungi aparat.",
        "Menenangkan warga dan menghubungi aparat keamanan, tetapi tidak menjelaskan hak beribadah mereka dan tidak melaporkan ancaman itu kepada atasan."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — memenuhi tuntutan kelompok itu agar mereka tidak merusak rumah ibadah tersebut berarti mengorbankan hak beribadah demi meredakan ancaman kekerasan.",
        "B": "Skor 5 — menenangkan warga yang ketakutan, menjelaskan bahwa setiap warga berhak beribadah dan dilindungi hukum, menghubungi aparat keamanan sekali lagi dan meminta mereka segera datang, serta melaporkan ancaman itu kepada atasan.",
        "C": "Skor 2 — membiarkan kelompok itu bertindak karena aparat belum tiba berarti membiarkan kekerasan terjadi di depan mata.",
        "D": "Skor 3 — menghadapi kelompok itu sendirian dengan emosi tanpa menghubungi aparat memang menunjukkan keberanian, tetapi membahayakan diri sendiri dan tidak menyelesaikan ancaman itu.",
        "E": "Skor 4 — menenangkan warga dan menghubungi aparat keamanan itu baik, tetapi tanpa menjelaskan hak beribadah mereka dan tanpa melaporkan ancaman itu kepada atasan warga tetap ketakutan dan tidak ada tindak lanjut resmi."
      },
      "exp": "Jawaban terbaik adalah menenangkan warga yang ketakutan, menjelaskan bahwa setiap warga berhak beribadah dan dilindungi hukum, menghubungi aparat keamanan sekali lagi dan meminta mereka segera datang, serta melaporkan ancaman itu kepada atasan. Ancaman kekerasan terhadap rumah ibadah dihadapi dengan menenangkan warga, menegaskan hak yang dilindungi hukum, dan mendesak aparat serta atasan — bukan dengan memenuhi tuntutan, membiarkannya, atau menghadapi kelompok itu sendirian.",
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
      "id": 77,
      "code": "SKD3-TKP-12",
      "sec": "TKP",
      "secNo": 12,
      "cat": "Adaptasi TIK",
      "type": "Belajar sistem/aplikasi baru",
      "q": "Saat migrasi ke sistem pelayanan baru, data seribu warga hilang sebagian dan tidak bisa dipulihkan dari cadangan, sementara warga yang datanya hilang sudah berdatangan dan pimpinan meminta migrasi tetap selesai minggu ini. Tim Anda hanya berempat dan sebagian data yang hilang itu adalah data warga lansia yang sulit datang kembali ke kantor. Sikap Anda sebagai anggota tim migrasi adalah…",
      "options": [
        "Mendata warga yang datanya hilang berdasarkan dokumen yang masih ada, memprioritaskan pendataan ulang warga lansia dengan mendatangi mereka atau lewat perangkat desa, memperbaiki data itu di sistem baru secara bertahap, dan melaporkan perkembangan serta kendalanya kepada pimpinan secara berkala.",
        "Melanjutkan migrasi apa adanya dan membiarkan data yang hilang ditangani belakangan tanpa pendataan.",
        "Menghentikan migrasi dan kembali memakai sistem lama tanpa memberi tahu pimpinan.",
        "Meminta seluruh warga yang datanya hilang datang kembali mengisi ulang datanya dari awal tanpa pendampingan.",
        "Mendata dan memperbaiki data warga yang hilang itu, tetapi tanpa memprioritaskan warga lansia dan tanpa melaporkan perkembangannya kepada pimpinan."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — mendata warga yang datanya hilang berdasarkan dokumen yang masih ada, memprioritaskan pendataan ulang warga lansia dengan mendatangi mereka atau lewat perangkat desa, memperbaiki data itu di sistem baru secara bertahap, dan melaporkan perkembangan serta kendalanya kepada pimpinan secara berkala.",
        "B": "Skor 1 — melanjutkan migrasi apa adanya dan membiarkan data yang hilang ditangani belakangan tanpa pendataan membuat data seribu warga yang hilang tidak pernah tertangani.",
        "C": "Skor 2 — menghentikan migrasi dan kembali memakai sistem lama tanpa memberi tahu pimpinan memang menyelesaikan keluhan sesaat, tetapi mengabaikan perintah pimpinan dan membuang pekerjaan migrasi yang sudah berjalan.",
        "D": "Skor 3 — meminta seluruh warga yang datanya hilang datang kembali mengisi ulang datanya dari awal tanpa pendampingan memang memberi jalan, tetapi membebani warga lansia yang sulit datang kembali atas kesalahan sistem.",
        "E": "Skor 4 — mendata dan memperbaiki data warga yang hilang itu baik, tetapi tanpa memprioritaskan warga lansia dan tanpa melaporkan perkembangannya kepada pimpinan warga lansia tertinggal dan pimpinan tidak tahu migrasi itu terhambat."
      },
      "exp": "Jawaban terbaik adalah mendata warga yang datanya hilang berdasarkan dokumen yang masih ada, memprioritaskan pendataan ulang warga lansia dengan mendatangi mereka atau lewat perangkat desa, memperbaiki data itu di sistem baru secara bertahap, dan melaporkan perkembangan serta kendalanya kepada pimpinan secara berkala. Kehilangan data saat migrasi diselesaikan dengan pendataan yang tertib, prioritas pada warga yang paling sulit datang kembali, dan pelaporan berkala — bukan dengan mengabaikannya atau membebani warga.",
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
      "id": 78,
      "code": "SKD3-TKP-13",
      "sec": "TKP",
      "secNo": 13,
      "cat": "Adaptasi TIK",
      "type": "Etika digital & keamanan data",
      "q": "Anda menemukan akun media sosial resmi kantor dipakai seorang rekan untuk mempromosikan usaha pribadinya, dan unggahan itu sudah dilihat banyak warga yang mengira kantor mendukung usaha tersebut. Rekan itu berkata ia hanya meminjam sebentar dan akan menghapusnya, tetapi ia sudah melakukannya tiga kali. Sikap Anda adalah…",
      "options": [
        "Membiarkannya karena ia berjanji akan menghapus unggahan itu.",
        "Menghapus unggahan itu diam-diam tanpa memberi tahu siapa pun.",
        "Menegur rekan itu secara pribadi, menjelaskan bahwa akun resmi kantor tidak boleh dipakai untuk kepentingan pribadi, meminta ia menghapus unggahan itu, dan melaporkan kejadian itu kepada atasan agar pengelolaan akun diperketat.",
        "Melaporkan rekan itu kepada atasan tanpa menegur atau memintanya menghapus unggahan itu lebih dulu.",
        "Menegur rekan itu dan meminta ia menghapus unggahan itu, tetapi tidak melaporkan kejadian itu sehingga pengelolaan akun tetap longgar."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — membiarkannya karena ia berjanji akan menghapus unggahan itu mengabaikan bahwa ia sudah melakukannya tiga kali dan warga mengira kantor mendukung usahanya.",
        "B": "Skor 2 — menghapus unggahan itu diam-diam tanpa memberi tahu siapa pun memang menghilangkan unggahan itu, tetapi rekan itu bisa mengulanginya lagi karena tidak ditegur dan pengelolaannya tetap longgar.",
        "C": "Skor 5 — menegur rekan itu secara pribadi, menjelaskan bahwa akun resmi kantor tidak boleh dipakai untuk kepentingan pribadi, meminta ia menghapus unggahan itu, dan melaporkan kejadian itu kepada atasan agar pengelolaan akun diperketat.",
        "D": "Skor 3 — melaporkan rekan itu kepada atasan tanpa menegur atau memintanya menghapus unggahan itu lebih dulu memang menempuh jalur resmi, tetapi unggahan itu tetap tayang sementara laporan diproses.",
        "E": "Skor 4 — menegur rekan itu dan meminta ia menghapus unggahan itu itu baik, tetapi tanpa melaporkan kejadian itu pengelolaan akun tetap longgar dan ia bisa mengulanginya."
      },
      "exp": "Jawaban terbaik adalah menegur rekan itu secara pribadi, menjelaskan bahwa akun resmi kantor tidak boleh dipakai untuk kepentingan pribadi, meminta ia menghapus unggahan itu, dan melaporkan kejadian itu kepada atasan agar pengelolaan akun diperketat. Penyalahgunaan akun resmi kantor yang berulang harus ditegur, dihapus, dan dilaporkan agar pengelolaannya diperketat — bukan dibiarkan karena janji atau dihapus diam-diam.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 5,
        "D": 3,
        "E": 4
      }
    },
    {
      "id": 79,
      "code": "SKD3-TKP-14",
      "sec": "TKP",
      "secNo": 14,
      "cat": "Pelayanan Publik",
      "type": "Berkas/syarat tidak lengkap",
      "q": "Seorang warga marah besar karena permohonannya ditolak, padahal rekan Anda sebelumnya memberinya informasi syarat yang salah sehingga ia sudah mengeluarkan biaya untuk dokumen yang ternyata tidak diperlukan. Warga itu menuntut ganti rugi, atasan Anda meminta masalah itu selesai hari ini juga, dan antrean di belakang mulai gaduh. Sikap Anda adalah…",
      "options": [
        "Menyalahkan rekan Anda di depan warga itu agar warga memahami kesalahannya bukan pada Anda.",
        "Memenuhi tuntutan ganti rugi warga itu dengan uang pribadi agar masalah cepat selesai.",
        "Meminta maaf atas informasi yang salah itu, menjelaskan syarat yang benar dengan bahasa sederhana, membantu mengurus permohonan itu dengan dokumen yang sudah ia miliki, mencatat kejadian itu untuk dilaporkan, dan mengusulkan agar informasi syarat diseragamkan di semua loket.",
        "Menjelaskan syarat yang benar dan membantu mengurus permohonannya, tetapi tidak meminta maaf atas informasi salah dan tidak mencatat kejadian itu.",
        "Meminta warga itu tenang dan menunggu, lalu memanggil rekan Anda untuk menjelaskan sendiri kesalahannya kepada warga itu."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — menyalahkan rekan Anda di depan warga itu agar warga memahami kesalahannya bukan pada Anda justru mempermalukan rekan dan membuat warga semakin tidak percaya pada kantor.",
        "B": "Skor 2 — memenuhi tuntutan ganti rugi warga itu dengan uang pribadi agar masalah cepat selesai memang meredakan amarah sesaat, tetapi ganti rugi bukan wewenang Anda dan tidak menyelesaikan permohonan warga itu.",
        "C": "Skor 5 — meminta maaf atas informasi yang salah itu, menjelaskan syarat yang benar dengan bahasa sederhana, membantu mengurus permohonan itu dengan dokumen yang sudah ia miliki, mencatat kejadian itu untuk dilaporkan, dan mengusulkan agar informasi syarat diseragamkan di semua loket.",
        "D": "Skor 4 — menjelaskan syarat yang benar dan membantu mengurus permohonannya itu baik, tetapi tanpa meminta maaf atas informasi salah dan tanpa mencatat kejadian itu warga merasa kesalahannya tidak diakui dan informasi yang salah bisa terulang.",
        "E": "Skor 3 — meminta warga itu tenang dan menunggu, lalu memanggil rekan Anda untuk menjelaskan sendiri kesalahannya kepada warga itu memang memberi penjelasan dari sumbernya, tetapi membiarkan warga menunggu tanpa solusi dan melempar tanggung jawab kepada rekan."
      },
      "exp": "Jawaban terbaik adalah meminta maaf atas informasi yang salah itu, menjelaskan syarat yang benar dengan bahasa sederhana, membantu mengurus permohonan itu dengan dokumen yang sudah ia miliki, mencatat kejadian itu untuk dilaporkan, dan mengusulkan agar informasi syarat diseragamkan di semua loket. Kesalahan informasi petugas diakui dan diperbaiki dengan solusi nyata bagi warga, sekaligus dicegah terulang lewat penyeragaman informasi di semua loket.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 5,
        "D": 4,
        "E": 3
      }
    },
    {
      "id": 80,
      "code": "SKD3-TKP-15",
      "sec": "TKP",
      "secNo": 15,
      "cat": "Anti Radikalisme",
      "type": "Melaporkan paham radikal sesuai prosedur",
      "q": "Anda menemukan selebaran di ruang arsip kantor yang mengajak pegawai mengganti Pancasila, dan Anda mengetahui selebaran itu disebarkan oleh seorang rekan senior yang dihormati banyak pegawai. Sebagian pegawai sudah membaca selebaran itu dan mulai membicarakannya, sementara Anda khawatir melapor akan membuat Anda dimusuhi rekan senior itu. Sikap Anda adalah…",
      "options": [
        "Mengamankan selebaran itu, melaporkannya kepada atasan sesuai prosedur beserta informasi tentang penyebarnya, dan mengingatkan rekan-rekan bahwa Pancasila adalah dasar negara yang tidak bisa diganti.",
        "Membiarkan selebaran itu karena penyebarnya adalah rekan senior yang dihormati.",
        "Membuang selebaran itu diam-diam tanpa melapor kepada siapa pun.",
        "Menyebarkan isi selebaran itu ke rekan lain untuk didiskusikan bersama.",
        "Melaporkan selebaran itu kepada atasan, tetapi membiarkannya tetap terpasang sehingga pegawai lain terus membacanya."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — mengamankan selebaran itu, melaporkannya kepada atasan sesuai prosedur beserta informasi tentang penyebarnya, dan mengingatkan rekan-rekan bahwa Pancasila adalah dasar negara yang tidak bisa diganti.",
        "B": "Skor 1 — membiarkan selebaran itu karena penyebarnya adalah rekan senior yang dihormati membiarkan ajakan mengganti Pancasila terus dibaca dan dibicarakan pegawai lain.",
        "C": "Skor 2 — membuang selebaran itu diam-diam tanpa melapor kepada siapa pun memang menghilangkan selebaran itu, tetapi tanpa laporan tidak ada yang menelusuri penyebarnya yang bisa menyebar lagi.",
        "D": "Skor 3 — menyebarkan isi selebaran itu ke rekan lain untuk didiskusikan bersama justru memperluas penyebaran ajakan mengganti Pancasila.",
        "E": "Skor 4 — melaporkan selebaran itu kepada atasan itu baik, tetapi membiarkannya tetap terpasang sehingga pegawai lain terus membacanya."
      },
      "exp": "Jawaban terbaik adalah mengamankan selebaran itu, melaporkannya kepada atasan sesuai prosedur beserta informasi tentang penyebarnya, dan mengingatkan rekan-rekan bahwa Pancasila adalah dasar negara yang tidak bisa diganti. Materi yang mengajak mengganti dasar negara harus diamankan, dilaporkan lewat prosedur beserta informasi penyebarnya, dan diluruskan kepada rekan — meski penyebarnya rekan senior yang dihormati dan Anda khawatir dimusuhi.",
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
      "id": 81,
      "code": "SKD3-TKP-16",
      "sec": "TKP",
      "secNo": 16,
      "cat": "Adaptasi TIK",
      "type": "Memanfaatkan TIK untuk tugas",
      "q": "Heppy mendapatkan tugas untuk mengadakan rapat kantor secara virtual 2 hari lagi, namun ia merasa kesulitan karena akun video conference miliknya masih gratis. Sehingga ia hanya dapat mengadakan rapat virtual dengan anggota rapat dan waktu yang terbatas. Rekan kerja Anda menawarkan akun pribadinya untuk dijadikan host meeting karena sudah berbayar dan dapat mengadakan rapat dengan anggota dan waktu yang tidak terbatas. Keputusan apa yang akan Anda pilih?",
      "options": [
        "Memakai akun sendiri untuk mengadakan rapat dengan risiko ditanggung bersama.",
        "Mengusulkan untuk membuat akun kantor yang berbayar sehingga dapat mengadakan rapat secara baik untuk selanjutnya.",
        "Memakai akun teman Anda yang berbayar karena lebih praktis dan cepat persiapannya.",
        "Menggunakan metode lain yang menggunakan fitur tidak berbayar, tetapi kualitas audio dan visualnya di bawah standar.",
        "Melaporkan kepada atasan tentang keadaan Anda dan meminta untuk ditunda dulu rapatnya."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 2 — memakai akun sendiri untuk mengadakan rapat dengan risiko ditanggung bersama memang menyelesaikan rapat itu, tetapi rapat tetap terbatas anggota dan waktunya.",
        "B": "Skor 5 — mengusulkan untuk membuat akun kantor yang berbayar sehingga dapat mengadakan rapat secara baik untuk selanjutnya.",
        "C": "Skor 4 — memakai akun teman Anda yang berbayar karena lebih praktis dan cepat persiapannya memang menyelesaikan rapat itu, tetapi akun pribadi dipakai untuk urusan kantor dan masalah yang sama akan terulang di rapat berikutnya.",
        "D": "Skor 3 — menggunakan metode lain yang menggunakan fitur tidak berbayar, tetapi kualitas audio dan visualnya di bawah standar, memang menghindari biaya, tetapi rapat berjalan dengan kualitas yang buruk.",
        "E": "Skor 1 — melaporkan kepada atasan tentang keadaan Anda dan meminta untuk ditunda dulu rapatnya memang menyampaikan masalah, tetapi rapat yang sudah dijadwalkan tertunda tanpa solusi."
      },
      "exp": "Jawaban terbaik adalah mengusulkan untuk membuat akun kantor yang berbayar sehingga dapat mengadakan rapat secara baik untuk selanjutnya. Kebutuhan rapat virtual kantor diselesaikan dengan akun resmi milik kantor, bukan dengan meminjam akun pribadi rekan atau menunda rapat — karena akun kantor menyelesaikan masalah untuk rapat-rapat berikutnya juga.",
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
      "id": 82,
      "code": "SKD3-TKP-17",
      "sec": "TKP",
      "secNo": 17,
      "cat": "Profesionalisme",
      "type": "Komitmen, deadline & prioritas",
      "q": "Dalam satu hari yang sama Anda harus menyelesaikan laporan evaluasi untuk pimpinan, melayani antrean warga yang membludak karena sistem sempat mati, dan menghadiri rapat koordinasi lintas unit yang sudah dijadwalkan sejak minggu lalu. Ketiganya sama-sama penting, rekan Anda sedang cuti, dan Anda tidak bisa membagi diri. Sikap Anda adalah…",
      "options": [
        "Menghadiri rapat itu dan mengabaikan laporan serta antrean warga tanpa kabar.",
        "Mengerjakan ketiganya secara asal-asalan agar semuanya terlihat selesai.",
        "Melayani warga yang sudah antre dengan prioritas pada yang paling mendesak, menyusun laporan itu dengan data yang sudah tersedia, memberi tahu pimpinan rapat dan pimpinan Anda tentang situasi itu beserta rencana penyelesaiannya, dan mencatat kejadian itu.",
        "Mengerjakan laporan itu dan menghadiri rapat, tetapi menutup loket tanpa penjelasan kepada warga.",
        "Melayani warga dan menyusun laporan, tetapi tidak memberi tahu pimpinan rapat dan pimpinan Anda sehingga keduanya menunggu tanpa kabar."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — menghadiri rapat itu dan mengabaikan laporan serta antrean warga tanpa kabar membiarkan warga yang sudah antre lama dan laporan pimpinan terbengkalai.",
        "B": "Skor 2 — mengerjakan ketiganya secara asal-asalan agar semuanya terlihat selesai memang membuat ketiganya terlihat selesai, tetapi kualitas laporan, pelayanan, dan rapat sama-sama buruk.",
        "C": "Skor 5 — melayani warga yang sudah antre dengan prioritas pada yang paling mendesak, menyusun laporan itu dengan data yang sudah tersedia, memberi tahu pimpinan rapat dan pimpinan Anda tentang situasi itu beserta rencana penyelesaiannya, dan mencatat kejadian itu.",
        "D": "Skor 3 — mengerjakan laporan itu dan menghadiri rapat, tetapi menutup loket tanpa penjelasan kepada warga, memang menyelesaikan dua tugas, tetapi warga yang sudah antre ditinggalkan tanpa penjelasan.",
        "E": "Skor 4 — melayani warga dan menyusun laporan itu baik, tetapi tanpa memberi tahu pimpinan rapat dan pimpinan Anda keduanya menunggu tanpa kabar dan menganggap Anda mangkir."
      },
      "exp": "Jawaban terbaik adalah melayani warga yang sudah antre dengan prioritas pada yang paling mendesak, menyusun laporan itu dengan data yang sudah tersedia, memberi tahu pimpinan rapat dan pimpinan Anda tentang situasi itu beserta rencana penyelesaiannya, dan mencatat kejadian itu. Tiga tenggat yang bertabrakan diselesaikan dengan prioritas yang jelas dan komunikasi yang jujur kepada semua pihak yang menunggu, bukan dengan mengerjakan semuanya asal-asalan atau mengabaikan salah satunya tanpa kabar.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 5,
        "D": 3,
        "E": 4
      }
    },
    {
      "id": 83,
      "code": "SKD3-TKP-18",
      "sec": "TKP",
      "secNo": 18,
      "cat": "Sosial Budaya",
      "type": "Gotong royong & kepedulian",
      "q": "Perbaikan jalan desa membutuhkan iuran warga, tetapi warga yang mampu menolak membayar dengan alasan sudah membayar pajak, sementara warga miskin justru diminta iuran yang sama besarnya sehingga mereka keberatan. Dana desa tidak cukup menutup seluruh biaya, jalan itu satu-satunya akses ke pasar, dan musim panen sudah dekat. Sikap Anda sebagai perangkat desa adalah…",
      "options": [
        "Memaksa semua warga membayar iuran yang sama besarnya.",
        "Meminta warga miskin saja yang membayar karena mereka paling sering memakai jalan itu.",
        "Membiarkan jalan itu rusak sampai dana desa tahun depan tersedia.",
        "Mengajak warga bermusyawarah dan menyepakati iuran sesuai kemampuan, tetapi tanpa menjelaskan rincian dana desa dan kebutuhan perbaikannya.",
        "Mengajak warga bermusyawarah dengan terbuka, menjelaskan kondisi dana desa dan rincian kebutuhan perbaikan jalan, menyepakati iuran yang disesuaikan kemampuan masing-masing, dan melibatkan warga dalam pengerjaannya secara gotong royong."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — memaksa semua warga membayar iuran yang sama besarnya membebani warga miskin dan menimbulkan penolakan yang lebih besar.",
        "B": "Skor 2 — meminta warga miskin saja yang membayar karena mereka paling sering memakai jalan itu justru membebani pihak yang paling tidak mampu.",
        "C": "Skor 3 — membiarkan jalan itu rusak sampai dana desa tahun depan tersedia memang menghindari perselisihan, tetapi hasil panen tidak bisa sampai ke pasar saat musim panen tiba.",
        "D": "Skor 4 — mengajak warga bermusyawarah dan menyepakati iuran sesuai kemampuan itu baik, tetapi tanpa menjelaskan rincian dana desa dan kebutuhan perbaikannya warga yang mampu tetap merasa iuran itu tidak perlu.",
        "E": "Skor 5 — mengajak warga bermusyawarah dengan terbuka, menjelaskan kondisi dana desa dan rincian kebutuhan perbaikan jalan, menyepakati iuran yang disesuaikan kemampuan masing-masing, dan melibatkan warga dalam pengerjaannya secara gotong royong."
      },
      "exp": "Jawaban terbaik adalah mengajak warga bermusyawarah dengan terbuka, menjelaskan kondisi dana desa dan rincian kebutuhan perbaikan jalan, menyepakati iuran yang disesuaikan kemampuan masing-masing, dan melibatkan warga dalam pengerjaannya secara gotong royong. Iuran yang adil disesuaikan kemampuan dan diputuskan lewat musyawarah yang terbuka soal keuangan desa — bukan dengan memaksa semua membayar sama atau membebani warga miskin.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 3,
        "D": 4,
        "E": 5
      }
    },
    {
      "id": 84,
      "code": "SKD3-TKP-19",
      "sec": "TKP",
      "secNo": 19,
      "cat": "Anti Radikalisme",
      "type": "Menerima perbedaan ideologi yang tidak bertentangan dengan Pancasila",
      "q": "Seorang rekan kerja Anda aktif di sebuah organisasi masyarakat yang legal tetapi sering menyampaikan pandangan yang kontroversial di media sosial. Pandangannya tidak bertentangan dengan Pancasila dan ia tidak pernah memaksa rekan lain mengikuti organisasinya, tetapi beberapa pegawai mulai mengucilkannya dan suasana tim menjadi tidak nyaman. Sikap Anda adalah…",
      "options": [
        "Ikut mengucilkannya agar Anda tidak dianggap satu kelompok dengannya.",
        "Melarangnya aktif di organisasi itu dengan ancaman melapor ke atasan.",
        "Mengajaknya berdebat tentang organisasinya setiap jam istirahat.",
        "Tetap memperlakukannya dengan hormat sebagai rekan kerja, tetapi tidak berani mengingatkan tim sehingga ia tetap dikucilkan.",
        "Tetap memperlakukannya dengan hormat sebagai rekan kerja, menjaga hubungan profesional tanpa mempermasalahkan keanggotaan organisasinya yang legal, dan mengingatkan tim bahwa perbedaan pandangan yang tidak bertentangan dengan Pancasila adalah hal yang wajar."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — ikut mengucilkannya agar Anda tidak dianggap satu kelompok dengannya berarti ikut mengucilkan rekan yang tidak berbuat salah apa-apa.",
        "B": "Skor 2 — melarangnya aktif di organisasi itu dengan ancaman melapor ke atasan memang meredakan suasana, tetapi melarang keanggotaan organisasi yang legal dan pandangannya tidak bertentangan dengan Pancasila.",
        "C": "Skor 3 — mengajaknya berdebat tentang organisasinya setiap jam istirahat memang menunjukkan keberanian berpendapat, tetapi membuat suasana tim semakin tidak nyaman dan tidak produktif.",
        "D": "Skor 4 — tetap memperlakukannya dengan hormat sebagai rekan kerja itu baik, tetapi tanpa berani mengingatkan tim ia tetap dikucilkan dan suasana tim tidak membaik.",
        "E": "Skor 5 — tetap memperlakukannya dengan hormat sebagai rekan kerja, menjaga hubungan profesional tanpa mempermasalahkan keanggotaan organisasinya yang legal, dan mengingatkan tim bahwa perbedaan pandangan yang tidak bertentangan dengan Pancasila adalah hal yang wajar."
      },
      "exp": "Jawaban terbaik adalah tetap memperlakukannya dengan hormat sebagai rekan kerja, menjaga hubungan profesional tanpa mempermasalahkan keanggotaan organisasinya yang legal, dan mengingatkan tim bahwa perbedaan pandangan yang tidak bertentangan dengan Pancasila adalah hal yang wajar. Keanggotaan organisasi yang legal dan pandangan yang tidak bertentangan dengan Pancasila bukan alasan pengucilan, dan keberanian mengingatkan tim adalah bagian dari menjaga kerukunan kerja.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 3,
        "D": 4,
        "E": 5
      }
    },
    {
      "id": 85,
      "code": "SKD3-TKP-20",
      "sec": "TKP",
      "secNo": 20,
      "cat": "Pelayanan Publik",
      "type": "Sistem error & perbaikan layanan",
      "q": "Sebuah unggahan di media sosial yang menuduh kantor Anda memungut biaya liar menjadi viral dan sudah dibagikan ribuan kali. Sebagian tuduhan itu benar — ada oknum yang memang memungut biaya tambahan — tetapi sebagian lagi tidak benar dan menyudutkan seluruh pegawai. Atasan meminta Anda menyiapkan klarifikasi hari ini juga, sementara warga mulai berdatangan menanyakan kebenaran unggahan itu. Sikap Anda adalah…",
      "options": [
        "Membantah seluruh unggahan itu dan menyebutnya fitnah tanpa memeriksa kebenarannya.",
        "Mengakui seluruh tuduhan itu benar agar warga tenang, meski sebagian tidak benar.",
        "Diam dan tidak memberi klarifikasi apa pun sampai atasan memutuskan sendiri.",
        "Menyiapkan klarifikasi yang mengakui adanya oknum dan langkah penanganannya serta meluruskan bagian yang tidak benar, tetapi tidak menjelaskan langkah itu kepada warga yang datang bertanya.",
        "Memeriksa kebenaran tuduhan itu, menyiapkan klarifikasi yang mengakui adanya oknum beserta langkah penanganannya dan meluruskan bagian yang tidak benar, lalu menjelaskan klarifikasi itu kepada warga yang datang dengan tenang."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — membantah seluruh unggahan itu dan menyebutnya fitnah tanpa memeriksa kebenarannya berarti menutupi oknum yang memang memungut biaya tambahan.",
        "B": "Skor 2 — mengakui seluruh tuduhan itu benar agar warga tenang, meski sebagian tidak benar, berarti memfitnah seluruh pegawai yang tidak bersalah.",
        "C": "Skor 3 — diam dan tidak memberi klarifikasi apa pun sampai atasan memutuskan sendiri memang menunggu keputusan, tetapi warga yang berdatangan bertanya dibiarkan tanpa jawaban dan tuduhan semakin dipercaya.",
        "D": "Skor 4 — menyiapkan klarifikasi yang mengakui adanya oknum dan langkah penanganannya serta meluruskan bagian yang tidak benar itu baik, tetapi tanpa menjelaskan langkah itu kepada warga yang datang bertanya klarifikasi itu tidak sampai kepada mereka.",
        "E": "Skor 5 — memeriksa kebenaran tuduhan itu, menyiapkan klarifikasi yang mengakui adanya oknum beserta langkah penanganannya dan meluruskan bagian yang tidak benar, lalu menjelaskan klarifikasi itu kepada warga yang datang dengan tenang."
      },
      "exp": "Jawaban terbaik adalah memeriksa kebenaran tuduhan itu, menyiapkan klarifikasi yang mengakui adanya oknum beserta langkah penanganannya dan meluruskan bagian yang tidak benar, lalu menjelaskan klarifikasi itu kepada warga yang datang dengan tenang. Klarifikasi yang jujur mengakui yang benar dan meluruskan yang salah, dan disampaikan langsung kepada warga yang bertanya — bukan dengan membantah semuanya atau diam.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 3,
        "D": 4,
        "E": 5
      }
    },
    {
      "id": 86,
      "code": "SKD3-TKP-21",
      "sec": "TKP",
      "secNo": 21,
      "cat": "Pelayanan Publik",
      "type": "Warga marah & antrean panjang",
      "q": "Hanya ada satu loket prioritas yang buka karena dua petugas izin mendadak. Di depan loket itu sudah menunggu seorang ibu hamil delapan bulan, seorang lansia bertongkat yang datang sejak pukul tujuh pagi, dan seorang penyandang disabilitas pengguna kursi roda yang baru tiba dengan pendampingnya. Ketiganya sama-sama berhak atas layanan prioritas, antrean umum sudah mengular, dan beberapa warga mulai merekam kejadian itu dengan gawai mereka. Sikap Anda adalah…",
      "options": [
        "Melayani ibu hamil itu lebih dulu karena kehamilannya paling berisiko, lalu meminta dua lainnya menunggu tanpa kepastian.",
        "Meminta ketiganya berunding sendiri menentukan urutan, agar Anda tidak disalahkan warga yang merekam.",
        "Menyapa ketiganya dengan ramah, menjelaskan bahwa ketiganya sama-sama berhak atas layanan prioritas, melayani berdasarkan urutan kedatangan di antara mereka dengan kursi tunggu yang nyaman, meminta rekan dari loket umum membantu membuka loket prioritas kedua, dan mencatat kejadian itu agar jadwal petugas diperbaiki.",
        "Melayani lansia itu lebih dulu karena ia datang paling pagi, lalu memberi nomor prioritas tertulis kepada dua lainnya dengan perkiraan waktu tunggu.",
        "Melayani penyandang disabilitas itu lebih dulu karena kursi rodanya paling sulit menunggu lama, lalu melayani dua lainnya tanpa menjelaskan urutan."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 2 — melayani ibu hamil lebih dulu karena kehamilannya paling berisiko memang peduli, tetapi tanpa kepastian bagi dua kelompok prioritas lain mereka merasa diabaikan di depan warga yang merekam.",
        "B": "Skor 1 — meminta ketiganya berunding sendiri agar Anda tidak disalahkan adalah melempar tanggung jawab dan membiarkan kelompok yang paling lemah kalah dalam perundingan.",
        "C": "Skor 5 — menyapa ketiganya dengan ramah, menjelaskan bahwa ketiganya sama-sama berhak atas layanan prioritas, melayani berdasarkan urutan kedatangan di antara mereka dengan kursi tunggu yang nyaman, meminta rekan dari loket umum membantu membuka loket prioritas kedua, dan mencatat kejadian itu agar jadwal petugas diperbaiki.",
        "D": "Skor 4 — melayani lansia yang datang paling pagi dan memberi nomor prioritas tertulis dengan perkiraan waktu tunggu itu baik, tetapi tidak menyiapkan kursi tunggu dan tidak berupaya membuka loket kedua.",
        "E": "Skor 3 — melayani penyandang disabilitas lebih dulu karena kursi rodanya paling sulit menunggu lama memang menolongnya, tetapi tanpa menjelaskan urutan kepada dua kelompok prioritas lain akan menimbulkan rasa tidak adil."
      },
      "exp": "Jawaban terbaik adalah menyapa ketiganya dengan ramah, menjelaskan bahwa ketiganya sama-sama berhak atas layanan prioritas, melayani berdasarkan urutan kedatangan dengan kursi tunggu yang nyaman, meminta rekan membantu membuka loket prioritas kedua, dan mencatat kejadian itu agar jadwal petugas diperbaiki. Sikap ini adil bagi ketiga kelompok prioritas, menyelesaikan antrean dengan menambah kapasitas, dan memperbaiki akar masalahnya — bukan sekadar memilih satu kelompok di depan kamera warga.",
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
      "id": 87,
      "code": "SKD3-TKP-22",
      "sec": "TKP",
      "secNo": 22,
      "cat": "Anti Radikalisme",
      "type": "Menolak ajakan paham radikal",
      "q": "Seorang rekan senior mengajak pegawai-pegawai muda di unit Anda bergabung ke kelompok kajian yang mengajarkan bahwa Pancasila harus diganti, dan beberapa pegawai muda mulai tertarik karena kajian itu dikemas dengan bahasa agama yang meyakinkan. Atasan Anda belum mengetahui hal itu, dan rekan senior itu berpengaruh besar di unit Anda. Sikap Anda adalah…",
      "options": [
        "Membiarkannya karena itu urusan pribadi masing-masing pegawai.",
        "Bergabung dengan kajian itu agar Anda tidak dianggap menentang rekan senior.",
        "Menegur rekan senior itu dengan kasar di depan pegawai muda.",
        "Menasihati pegawai muda itu bahwa ajaran mengganti Pancasila bertentangan dengan dasar negara, mengingatkan mereka tentang tanggung jawab pegawai negeri, dan melaporkan ajakan itu kepada atasan sesuai prosedur agar ditindaklanjuti.",
        "Menasihati pegawai muda itu dan mengingatkan tanggung jawab mereka, tetapi tidak melaporkan ajakan itu kepada atasan karena takut pada rekan senior itu."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — membiarkannya karena itu urusan pribadi masing-masing pegawai membiarkan ajaran mengganti Pancasila menyebar ke pegawai muda yang mulai tertarik.",
        "B": "Skor 2 — bergabung dengan kajian itu agar Anda tidak dianggap menentang rekan senior berarti ikut dalam kelompok yang mengajarkan penggantian dasar negara demi menjaga hubungan.",
        "C": "Skor 3 — menegur rekan senior itu dengan kasar di depan pegawai muda memang menunjukkan penolakan, tetapi mempermalukannya di depan umum dan tidak ada laporan resmi untuk menindaklanjuti.",
        "D": "Skor 5 — menasihati pegawai muda itu bahwa ajaran mengganti Pancasila bertentangan dengan dasar negara, mengingatkan mereka tentang tanggung jawab pegawai negeri, dan melaporkan ajakan itu kepada atasan sesuai prosedur agar ditindaklanjuti.",
        "E": "Skor 4 — menasihati pegawai muda itu dan mengingatkan tanggung jawab mereka itu baik, tetapi tanpa melaporkan ajakan itu kepada atasan karena takut pada rekan senior itu penyebarannya tidak ditindaklanjuti."
      },
      "exp": "Jawaban terbaik adalah menasihati pegawai muda itu bahwa ajaran mengganti Pancasila bertentangan dengan dasar negara, mengingatkan mereka tentang tanggung jawab pegawai negeri, dan melaporkan ajakan itu kepada atasan sesuai prosedur agar ditindaklanjuti. Ajakan radikal yang menyasar pegawai muda dan dikemas dengan bahasa agama harus diluruskan kepada yang diajak dan dilaporkan resmi, meski pengajaknya rekan senior yang berpengaruh.",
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
      "id": 88,
      "code": "SKD3-TKP-23",
      "sec": "TKP",
      "secNo": 23,
      "cat": "Jejaring Kerja",
      "type": "Konflik dalam tim",
      "q": "Dua rekan satu tim Anda berselisih soal pembagian tugas penyusunan laporan tahunan yang tenggatnya minggu depan. Atasan cenderung memihak salah satu dari mereka karena kedekatan pribadi, sehingga rekan yang lain merasa tidak didukung dan mulai mogok mengerjakan bagiannya. Anda ditunjuk memimpin penyusunan laporan itu. Sikap Anda adalah…",
      "options": [
        "Mengikuti kemauan atasan dan memihak rekan yang didukungnya agar laporan cepat selesai.",
        "Mengajak keduanya berbicara secara terpisah lalu bersama, mendengarkan keluhan masing-masing secara adil, menyusun pembagian tugas yang jelas dan disepakati, dan melaporkan pembagian itu kepada atasan dengan alasan yang objektif.",
        "Membiarkan keduanya berselisih dan mengerjakan laporan itu sendiri sampai lembur.",
        "Melaporkan rekan yang mogok itu ke atasan agar diberi sanksi.",
        "Menyusun pembagian tugas yang jelas dan melaporkannya kepada atasan, tetapi tanpa mendengarkan keluhan kedua rekan itu lebih dulu."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 2 — mengikuti kemauan atasan dan memihak rekan yang didukungnya agar laporan cepat selesai memang menyelesaikan tenggat, tetapi mengorbankan keadilan dan membuat rekan yang dimogokkan semakin tidak didukung.",
        "B": "Skor 5 — mengajak keduanya berbicara secara terpisah lalu bersama, mendengarkan keluhan masing-masing secara adil, menyusun pembagian tugas yang jelas dan disepakati, dan melaporkan pembagian itu kepada atasan dengan alasan yang objektif.",
        "C": "Skor 1 — membiarkan keduanya berselisih dan mengerjakan laporan itu sendiri sampai lembur memang menyelesaikan laporan, tetapi konfliknya tidak terselesaikan dan Anda menanggung seluruh beban.",
        "D": "Skor 3 — melaporkan rekan yang mogok itu ke atasan agar diberi sanksi memang menegakkan disiplin, tetapi tanpa mendengarkan keluhannya lebih dulu sanksi itu tidak menyelesaikan akar perselisihannya.",
        "E": "Skor 4 — menyusun pembagian tugas yang jelas dan melaporkannya kepada atasan itu baik, tetapi tanpa mendengarkan keluhan kedua rekan itu lebih dulu pembagian itu bisa dianggap sepihak."
      },
      "exp": "Jawaban terbaik adalah mengajak keduanya berbicara secara terpisah lalu bersama, mendengarkan keluhan masing-masing secara adil, menyusun pembagian tugas yang jelas dan disepakati, dan melaporkan pembagian itu kepada atasan dengan alasan yang objektif. Konflik tim yang diperparah keberpihakan atasan diselesaikan dengan mendengarkan kedua pihak secara adil dan keputusan yang bisa dipertanggungjawabkan secara objektif, bukan dengan memihak atau memberi sanksi.",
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
      "id": 89,
      "code": "SKD3-TKP-24",
      "sec": "TKP",
      "secNo": 24,
      "cat": "Profesionalisme",
      "type": "Rahasia jabatan & etika profesi",
      "q": "Keluarga seorang pejabat daerah meminta data penerima bantuan sosial dengan alasan ingin menyalurkan bantuan pribadi, dan secara halus menyiratkan bahwa karier Anda bisa terhambat bila menolak. Data itu dilindungi aturan dan tidak boleh dibagikan tanpa izin, tetapi Anda khawatir menolak akan berdampak pada penempatan Anda berikutnya. Sikap Anda adalah…",
      "options": [
        "Menolak memberikan data itu dengan sopan dan tegas, menjelaskan bahwa data penerima bantuan dilindungi aturan, dan mengarahkan keluarga pejabat itu menyalurkan bantuan lewat lembaga resmi tanpa perlu data pribadi warga.",
        "Memberikan data itu karena takut karier Anda terhambat.",
        "Memberikan sebagian data itu saja agar Anda terlihat membantu.",
        "Menolak dengan kasar dan menuduh keluarga pejabat itu hendak menyalahgunakan data.",
        "Menolak memberikan data itu dan menjelaskan aturannya, tetapi tidak menawarkan jalan lain bagi mereka untuk menyalurkan bantuan."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — menolak memberikan data itu dengan sopan dan tegas, menjelaskan bahwa data penerima bantuan dilindungi aturan, dan mengarahkan keluarga pejabat itu menyalurkan bantuan lewat lembaga resmi tanpa perlu data pribadi warga.",
        "B": "Skor 1 — memberikan data itu karena takut karier Anda terhambat berarti membocorkan data yang dilindungi demi menyelamatkan karier sendiri.",
        "C": "Skor 2 — memberikan sebagian data itu saja agar Anda terlihat membantu tetap membocorkan data pribadi warga yang dilindungi, hanya lebih sedikit.",
        "D": "Skor 3 — menolak dengan kasar dan menuduh keluarga pejabat itu hendak menyalahgunakan data memang melindungi data itu, tetapi merusak hubungan dan menutup jalan bantuan yang sah.",
        "E": "Skor 4 — menolak memberikan data itu dan menjelaskan aturannya itu baik, tetapi tanpa menawarkan jalan lain bagi mereka untuk menyalurkan bantuan niat baik mereka tidak tersalurkan."
      },
      "exp": "Jawaban terbaik adalah menolak memberikan data itu dengan sopan dan tegas, menjelaskan bahwa data penerima bantuan dilindungi aturan, dan mengarahkan keluarga pejabat itu menyalurkan bantuan lewat lembaga resmi tanpa perlu data pribadi warga. Rahasia jabatan dijaga tanpa memandang jabatan peminta atau ancaman terhadap karier, dan niat baik menyalurkan bantuan tetap diberi jalan yang sah.",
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
      "id": 90,
      "code": "SKD3-TKP-25",
      "sec": "TKP",
      "secNo": 25,
      "cat": "Profesionalisme",
      "type": "Akuntabilitas & integritas (whistleblowing)",
      "q": "Anda mengetahui seorang rekan memungut biaya tambahan dari warga, dan atasan Anda ternyata sudah tahu tetapi memilih diam karena rekan itu kerabatnya. Warga yang dirugikan mulai mengeluh kepada Anda secara pribadi, sementara rekan lain takut melapor karena khawatir dimutasi. Sikap Anda adalah…",
      "options": [
        "Ikut diam karena atasan sudah tahu dan memilih diam.",
        "Menegur rekan itu dengan keras di depan warga agar ia berhenti.",
        "Melaporkan rekan itu langsung ke inspektorat tanpa menegur atau mengumpulkan bukti lebih dulu.",
        "Mengumpulkan bukti secukupnya dan menegur rekan itu secara pribadi, tetapi tidak melaporkannya karena atasan sudah tahu dan memilih diam.",
        "Mengumpulkan bukti secukupnya, menegur rekan itu secara pribadi agar berhenti, dan bila ia tetap melakukannya, melaporkan perbuatan itu melalui saluran pengaduan resmi sesuai prosedur meski atasan memilih diam."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — ikut diam karena atasan sudah tahu dan memilih diam membiarkan pungutan liar terus merugikan warga yang mengeluh kepada Anda.",
        "B": "Skor 2 — menegur rekan itu dengan keras di depan warga agar ia berhenti memang membuatnya berhenti sesaat, tetapi mempermalukannya di depan umum dan tidak ada tindak lanjut resmi.",
        "C": "Skor 3 — melaporkan rekan itu langsung ke inspektorat tanpa menegur atau mengumpulkan bukti lebih dulu memang menempuh jalur yang lebih tinggi, tetapi laporan tanpa bukti dan tanpa teguran lebih dulu itu lemah.",
        "D": "Skor 4 — mengumpulkan bukti secukupnya dan menegur rekan itu secara pribadi itu baik, tetapi tanpa melaporkannya karena atasan sudah tahu dan memilih diam pungutan itu bisa berlanjut diam-diam.",
        "E": "Skor 5 — mengumpulkan bukti secukupnya, menegur rekan itu secara pribadi agar berhenti, dan bila ia tetap melakukannya, melaporkan perbuatan itu melalui saluran pengaduan resmi sesuai prosedur meski atasan memilih diam."
      },
      "exp": "Jawaban terbaik adalah mengumpulkan bukti secukupnya, menegur rekan itu secara pribadi agar berhenti, dan bila ia tetap melakukannya, melaporkan perbuatan itu melalui saluran pengaduan resmi sesuai prosedur meski atasan memilih diam. Integritas tidak berhenti pada diamnya atasan: teguran pribadi memberi kesempatan berhenti, dan saluran pengaduan resmi menjadi jalan bila atasan yang seharusnya menindak justru diam karena kekerabatan.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 3,
        "D": 4,
        "E": 5
      }
    },
    {
      "id": 91,
      "code": "SKD3-TKP-26",
      "sec": "TKP",
      "secNo": 26,
      "cat": "Pelayanan Publik",
      "type": "Warga marah & antrean panjang",
      "q": "Seorang warga korban banjir bandang datang mengurus surat keterangan kehilangan dengan pakaian basah dan tanpa dokumen apa pun, sementara antrean sudah panjang dan petugas loket Anda terlihat kelelahan setelah bekerja tanpa jeda sejak pagi. Di belakang korban itu ada warga yang mengurus surat untuk keberangkatan haji yang tenggatnya hari ini dan warga lain yang sudah menunggu dua jam. Sikap Anda adalah…",
      "options": [
        "Menenangkan korban banjir itu, memeriksa keadaannya, memprioritaskan pengurusan surat keterangannya dengan dokumen pengganti yang sah, meminta rekan membantu antrean lain, dan memberi kesempatan petugas loket beristirahat bergantian agar pelayanan tetap berjalan.",
        "Melayani korban banjir itu lebih dulu tanpa memeriksa berkas warga lain dan membiarkan petugas loket terus bekerja tanpa istirahat.",
        "Meminta korban banjir itu pulang dan kembali besok dengan dokumen lengkap.",
        "Melayani warga haji itu lebih dulu karena tenggatnya hari ini, lalu meminta korban banjir menunggu giliran biasa.",
        "Menenangkan korban banjir itu dan memprioritaskan suratnya, tetapi tidak mengatur bantuan rekan dan istirahat petugas sehingga loket lain macet."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — menenangkan korban banjir itu, memeriksa keadaannya, memprioritaskan pengurusan surat keterangannya dengan dokumen pengganti yang sah, meminta rekan membantu antrean lain, dan memberi kesempatan petugas loket beristirahat bergantian agar pelayanan tetap berjalan.",
        "B": "Skor 3 — melayani korban banjir itu lebih dulu memang peduli, tetapi tanpa memeriksa berkas warga lain dan membiarkan petugas loket terus bekerja tanpa istirahat pelayanan akan macet dan petugas bisa tumbang.",
        "C": "Skor 1 — meminta korban banjir itu pulang dan kembali besok dengan dokumen lengkap mengabaikan bahwa ia korban bencana tanpa dokumen apa pun dan membutuhkan bantuan segera.",
        "D": "Skor 2 — melayani warga haji itu lebih dulu karena tenggatnya hari ini memang menghargai tenggat, tetapi mengabaikan korban banjir yang kondisinya jauh lebih darurat.",
        "E": "Skor 4 — menenangkan korban banjir itu dan memprioritaskan suratnya itu baik, tetapi tanpa mengatur bantuan rekan dan istirahat petugas loket lain macet dan petugas kelelahan."
      },
      "exp": "Jawaban terbaik adalah menenangkan korban banjir itu, memeriksa keadaannya, memprioritaskan surat keterangannya dengan dokumen pengganti yang sah, meminta rekan membantu antrean lain, dan memberi kesempatan petugas loket beristirahat bergantian. Dalam situasi darurat, korban yang paling rentan diprioritaskan dengan dokumen pengganti yang sah, tetapi antrean lain dan kondisi petugas tetap diatur agar pelayanan tidak macet.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 5,
        "B": 3,
        "C": 1,
        "D": 2,
        "E": 4
      }
    },
    {
      "id": 92,
      "code": "SKD3-TKP-27",
      "sec": "TKP",
      "secNo": 27,
      "cat": "Sosial Budaya",
      "type": "Toleransi & keragaman",
      "q": "Seorang pegawai di unit Anda ingin memakai pakaian adat daerahnya pada hari-hari tertentu sebagai bentuk kebanggaan budaya, tetapi aturan seragam kantor mewajibkan pakaian dinas setiap hari kerja. Sebagian rekan mendukungnya, sebagian menolak karena merasa aturan harus sama untuk semua, dan atasan meminta pendapat Anda sebagai ketua tim. Sikap Anda adalah…",
      "options": [
        "Melarangnya memakai pakaian adat karena aturan seragam berlaku untuk semua.",
        "Mengizinkannya memakai pakaian adat setiap hari tanpa pedoman apa pun.",
        "Mengusulkan kepada atasan agar pakaian adat diizinkan pada hari tertentu yang disepakati — misalnya hari Jumat atau hari besar daerah — dengan tetap menjaga kerapian dan keseragaman pelayanan, serta menjelaskan kesepakatan itu kepada seluruh tim.",
        "Mengizinkannya memakai pakaian adat tetapi hanya bila tidak ada tamu atau pimpinan yang datang.",
        "Mengusulkan pakaian adat diizinkan pada hari tertentu, tetapi tanpa menjelaskan kesepakatan itu kepada seluruh tim sehingga rekan lain menganggapnya perlakuan istimewa."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 2 — melarangnya memakai pakaian adat karena aturan seragam berlaku untuk semua memang menegakkan aturan, tetapi mengabaikan kebanggaan budaya yang sebenarnya bisa diakomodasi tanpa merusak pelayanan.",
        "B": "Skor 1 — mengizinkannya memakai pakaian adat setiap hari tanpa pedoman apa pun mengabaikan aturan seragam dan menimbulkan kecemburuan rekan lain.",
        "C": "Skor 5 — mengusulkan kepada atasan agar pakaian adat diizinkan pada hari tertentu yang disepakati — misalnya hari Jumat atau hari besar daerah — dengan tetap menjaga kerapian dan keseragaman pelayanan, serta menjelaskan kesepakatan itu kepada seluruh tim.",
        "D": "Skor 3 — mengizinkannya memakai pakaian adat tetapi hanya bila tidak ada tamu atau pimpinan yang datang memang memberi ruang, tetapi aturan yang bergantung pada siapa yang datang itu tidak jelas dan tidak adil.",
        "E": "Skor 4 — mengusulkan pakaian adat diizinkan pada hari tertentu itu baik, tetapi tanpa menjelaskan kesepakatan itu kepada seluruh tim rekan lain menganggapnya perlakuan istimewa."
      },
      "exp": "Jawaban terbaik adalah mengusulkan kepada atasan agar pakaian adat diizinkan pada hari tertentu yang disepakati, dengan tetap menjaga kerapian dan keseragaman pelayanan, serta menjelaskan kesepakatan itu kepada seluruh tim. Kebanggaan budaya dan aturan seragam didamaikan lewat hari khusus yang disepakati bersama dan dijelaskan kepada semua — bukan dengan melarang total atau mengizinkan tanpa pedoman.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 2,
        "B": 1,
        "C": 5,
        "D": 3,
        "E": 4
      }
    },
    {
      "id": 93,
      "code": "SKD3-TKP-28",
      "sec": "TKP",
      "secNo": 28,
      "cat": "Pelayanan Publik",
      "type": "Warga marah & antrean panjang",
      "q": "Seorang pejabat daerah datang dengan pengawalnya dan meminta dilayani lebih dulu di loket karena ada rapat penting, sementara di depannya sudah ada seorang ibu yang menggendong bayi dan seorang lansia yang menunggu sejak pagi. Pejabat itu berkata ia hanya butuh lima menit, dan pengawalnya mulai mendesak petugas loket. Sikap Anda adalah…",
      "options": [
        "Menolak dengan sopan, menjelaskan bahwa pelayanan mengikuti urutan antrean untuk semua warga, melayani ibu dan lansia itu sesuai giliran, dan menawarkan kepada pejabat itu nomor antrean prioritas berikutnya atau jadwal layanan khusus yang tidak menyerobot antrean.",
        "Melayani pejabat itu lebih dulu karena ia hanya butuh lima menit dan ada rapat penting.",
        "Meminta ibu dan lansia itu mengalah dan memberi jalan kepada pejabat itu.",
        "Melayani pejabat itu lebih dulu tetapi meminta maaf kepada ibu dan lansia itu.",
        "Menolak dengan sopan dan menjelaskan aturan antrean, tetapi membiarkan pengawal itu terus mendesak petugas loket tanpa menengahi."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — menolak dengan sopan, menjelaskan bahwa pelayanan mengikuti urutan antrean untuk semua warga, melayani ibu dan lansia itu sesuai giliran, dan menawarkan kepada pejabat itu nomor antrean prioritas berikutnya atau jadwal layanan khusus yang tidak menyerobot antrean.",
        "B": "Skor 2 — melayani pejabat itu lebih dulu karena ia hanya butuh lima menit dan ada rapat penting memang cepat selesai, tetapi melanggar keadilan antrean di depan ibu dan lansia yang sudah menunggu sejak pagi.",
        "C": "Skor 1 — meminta ibu dan lansia itu mengalah dan memberi jalan kepada pejabat itu mengorbankan warga yang paling rentan demi jabatan.",
        "D": "Skor 3 — melayani pejabat itu lebih dulu tetapi meminta maaf kepada ibu dan lansia itu memang mengakui ketidakadilan, tetapi tetap melanggar antrean dan permintaan maaf tidak mengembalikan giliran mereka.",
        "E": "Skor 4 — menolak dengan sopan dan menjelaskan aturan antrean itu baik, tetapi membiarkan pengawal itu terus mendesak petugas loket tanpa menengahi membuat petugas tertekan dan situasi tidak terkendali."
      },
      "exp": "Jawaban terbaik adalah menolak dengan sopan, menjelaskan bahwa pelayanan mengikuti urutan antrean untuk semua warga, melayani ibu dan lansia itu sesuai giliran, dan menawarkan kepada pejabat itu nomor antrean prioritas berikutnya atau jadwal layanan khusus yang tidak menyerobot antrean. Jabatan tidak memberi hak menyerobot antrean, dan penolakan yang sopan disertai tawaran jalan lain menjaga keadilan tanpa mempermalukan pejabat itu.",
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
      "id": 94,
      "code": "SKD3-TKP-29",
      "sec": "TKP",
      "secNo": 29,
      "cat": "Profesionalisme",
      "type": "Akuntabilitas & integritas (whistleblowing)",
      "q": "Saat memeriksa berkas, Anda menemukan dugaan mark-up anggaran pada proyek yang dipimpin langsung oleh atasan Anda: harga barang yang tercatat jauh di atas harga pasar dan kwitansinya mencurigakan. Atasan itu selama ini baik kepada Anda dan pernah membantu karier Anda, tetapi warga akan dirugikan bila anggaran itu diselewengkan. Sikap Anda adalah…",
      "options": [
        "Membiarkannya karena atasan itu pernah membantu karier Anda.",
        "Menuduh atasan itu korupsi di depan rekan-rekan Anda.",
        "Melaporkan dugaan itu langsung ke penegak hukum tanpa memeriksa bukti lebih dulu.",
        "Mengumpulkan bukti secukupnya dan menyampaikan dugaan itu kepada atasan secara pribadi, tetapi tidak melaporkannya bila ia tidak menindaklanjutinya.",
        "Mengumpulkan bukti secukupnya dengan cermat, menyampaikan dugaan itu kepada atasan secara pribadi agar ia menjelaskan, dan bila penjelasannya tidak memadai, melaporkan dugaan itu melalui saluran pengaduan resmi sesuai prosedur."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — membiarkannya karena atasan itu pernah membantu karier Anda membiarkan dugaan penyelewengan anggaran yang merugikan warga demi balas budi.",
        "B": "Skor 2 — menuduh atasan itu korupsi di depan rekan-rekan Anda memang menunjukkan keberanian, tetapi tuduhan tanpa pemeriksaan bukti merusak nama baik orang yang belum tentu bersalah.",
        "C": "Skor 3 — melaporkan dugaan itu langsung ke penegak hukum tanpa memeriksa bukti lebih dulu memang menempuh jalur hukum, tetapi laporan tanpa bukti yang cermat berisiko tidak ditindaklanjuti.",
        "D": "Skor 4 — mengumpulkan bukti secukupnya dan menyampaikan dugaan itu kepada atasan secara pribadi itu baik, tetapi tanpa melaporkannya bila ia tidak menindaklanjutinya dugaan itu berhenti di tangan orang yang diduga.",
        "E": "Skor 5 — mengumpulkan bukti secukupnya dengan cermat, menyampaikan dugaan itu kepada atasan secara pribadi agar ia menjelaskan, dan bila penjelasannya tidak memadai, melaporkan dugaan itu melalui saluran pengaduan resmi sesuai prosedur."
      },
      "exp": "Jawaban terbaik adalah mengumpulkan bukti secukupnya dengan cermat, menyampaikan dugaan itu kepada atasan secara pribadi agar ia menjelaskan, dan bila penjelasannya tidak memadai, melaporkan dugaan itu melalui saluran pengaduan resmi sesuai prosedur. Dugaan mark-up anggaran oleh atasan sendiri dihadapi dengan bukti yang cermat, kesempatan menjelaskan bagi yang diduga, dan laporan resmi bila penjelasannya tidak memadai — bukan dengan diam demi balas budi atau menuduh tanpa bukti.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 3,
        "D": 4,
        "E": 5
      }
    },
    {
      "id": 95,
      "code": "SKD3-TKP-30",
      "sec": "TKP",
      "secNo": 30,
      "cat": "Adaptasi TIK",
      "type": "Etika digital & keamanan data",
      "q": "Daftar penerima bantuan beserta nomor KTP mereka bocor dan tersebar di media sosial, warga yang datanya tersebar panik dan berdatangan ke kantor menuntut penjelasan, sementara atasan Anda meminta Anda tidak membesar-besarkan masalah itu karena khawatir citra kantor rusak. Sikap Anda adalah…",
      "options": [
        "Mengikuti perintah atasan dan menyuruh warga pulang tanpa penjelasan.",
        "Menyebarkan daftar itu lebih luas agar warga bisa memeriksa datanya sendiri.",
        "Menenangkan warga dengan janji bahwa data mereka aman, padahal Anda belum memeriksa kebocorannya.",
        "Menenangkan warga yang datang, menjelaskan dengan jujur apa yang terjadi dan langkah pengamanan yang dilakukan, melaporkan kebocoran itu kepada atasan dan pejabat yang berwenang, serta mengusulkan perbaikan prosedur pengiriman data agar tidak terulang.",
        "Menenangkan warga dan menjelaskan langkah pengamanan yang dilakukan, tetapi tidak melaporkan kebocoran itu kepada atasan dan pejabat yang berwenang."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — mengikuti perintah atasan dan menyuruh warga pulang tanpa penjelasan membiarkan warga yang datanya bocor tanpa tahu apa yang terjadi pada identitas mereka.",
        "B": "Skor 2 — menyebarkan daftar itu lebih luas agar warga bisa memeriksa datanya sendiri justru memperluas kebocoran data pribadi warga.",
        "C": "Skor 3 — menenangkan warga dengan janji bahwa data mereka aman, padahal Anda belum memeriksa kebocorannya, adalah kebohongan yang akan terbongkar dan merusak kepercayaan warga.",
        "D": "Skor 5 — menenangkan warga yang datang, menjelaskan dengan jujur apa yang terjadi dan langkah pengamanan yang dilakukan, melaporkan kebocoran itu kepada atasan dan pejabat yang berwenang, serta mengusulkan perbaikan prosedur pengiriman data agar tidak terulang.",
        "E": "Skor 4 — menenangkan warga dan menjelaskan langkah pengamanan yang dilakukan itu baik, tetapi tanpa melaporkan kebocoran itu kepada atasan dan pejabat yang berwenang tidak ada tindak lanjut resmi dan prosedur pengiriman data tidak diperbaiki."
      },
      "exp": "Jawaban terbaik adalah menenangkan warga yang datang, menjelaskan dengan jujur apa yang terjadi dan langkah pengamanan yang dilakukan, melaporkan kebocoran itu kepada atasan dan pejabat yang berwenang, serta mengusulkan perbaikan prosedur pengiriman data agar tidak terulang. Kebocoran data tidak boleh ditutupi demi citra kantor: warga berhak tahu yang sebenarnya, kejadian itu harus dilaporkan resmi, dan prosedurnya diperbaiki agar tidak terulang.",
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
      "id": 96,
      "code": "SKD3-TKP-31",
      "sec": "TKP",
      "secNo": 31,
      "cat": "Pelayanan Publik",
      "type": "Berkas/syarat tidak lengkap",
      "q": "Seorang mahasiswa mengurus surat keterangan tidak mampu untuk beasiswa yang pendaftarannya ditutup besok, tetapi ia hanya membawa surat keterangan dari RT karena ayahnya sedang dirawat di rumah sakit dan tidak bisa menandatangani surat pernyataan penghasilan. Di sisi lain, sistem mensyaratkan tanda tangan ayah atau surat keterangan rawat inap, dan petugas sebelumnya sudah menolaknya sekali. Sikap Anda adalah…",
      "options": [
        "Menolak pengurusannya karena syarat tanda tangan ayah tidak terpenuhi.",
        "Memproses surat itu tanpa dokumen apa pun karena kasihan pada mahasiswa itu.",
        "Menyuruhnya mengurus surat keterangan rawat inap ayahnya dulu tanpa menjelaskan cara dan waktunya.",
        "Menjelaskan syarat pengganti yang sah dan membantunya menghubungi rumah sakit untuk surat keterangan rawat inap, tetapi tidak mencatat kasusnya dan tidak memberi kepastian kapan suratnya selesai.",
        "Meminta maaf atas penolakan sebelumnya, menjelaskan syarat pengganti yang sah menurut aturan, membantunya menghubungi rumah sakit untuk surat keterangan rawat inap ayahnya, memproses surat itu begitu dokumen pengganti diterima, dan mencatat kasusnya agar petugas memberi informasi yang sama."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — menolak pengurusan karena syarat tanda tangan ayah tidak terpenuhi mengabaikan dokumen pengganti yang sah dan membuat mahasiswa itu kehilangan beasiswanya.",
        "B": "Skor 2 — memproses surat itu tanpa dokumen apa pun karena kasihan pada mahasiswa itu memang menolongnya, tetapi melanggar prosedur dan suratnya berisiko tidak sah.",
        "C": "Skor 3 — menyuruhnya mengurus surat keterangan rawat inap ayahnya dulu memang benar arahnya, tetapi tanpa menjelaskan cara dan waktunya ia akan kembali buntu dan pendaftaran beasiswanya terlewat.",
        "D": "Skor 4 — menjelaskan syarat pengganti yang sah dan membantunya menghubungi rumah sakit untuk surat keterangan rawat inap itu baik, tetapi tanpa mencatat kasusnya dan tanpa memberi kepastian kapan suratnya selesai ia tetap gelisah.",
        "E": "Skor 5 — meminta maaf atas penolakan sebelumnya, menjelaskan syarat pengganti yang sah menurut aturan, membantunya menghubungi rumah sakit untuk surat keterangan rawat inap ayahnya, memproses surat itu begitu dokumen pengganti diterima, dan mencatat kasusnya agar petugas memberi informasi yang sama."
      },
      "exp": "Jawaban terbaik adalah meminta maaf atas penolakan sebelumnya, menjelaskan syarat pengganti yang sah, membantunya menghubungi rumah sakit untuk surat keterangan rawat inap ayahnya, memproses surat itu begitu dokumen pengganti diterima, dan mencatat kasusnya. Cara ini menegakkan syarat yang sah dengan memberi jalan keluar yang nyata bagi warga yang orang tuanya sakit, sekaligus memperbaiki pemberian informasi di loket.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 3,
        "D": 4,
        "E": 5
      }
    },
    {
      "id": 97,
      "code": "SKD3-TKP-32",
      "sec": "TKP",
      "secNo": 32,
      "cat": "Profesionalisme",
      "type": "Rahasia jabatan & etika profesi",
      "q": "Seorang peneliti dari universitas meminta data identitas warga penerima bantuan untuk penelitiannya dan membawa surat rekomendasi dari kampusnya, tetapi warga yang bersangkutan belum pernah memberi persetujuan. Peneliti itu mendesak karena tenggat penelitiannya tinggal seminggu, dan ia berjanji data itu hanya dipakai untuk penelitian. Sikap Anda adalah…",
      "options": [
        "Memberikan data itu karena peneliti itu membawa surat rekomendasi universitas.",
        "Memberikan data itu tetapi menghapus nama warga, tanpa meminta persetujuan mereka.",
        "Menolak memberikan data itu, menjelaskan bahwa data pribadi hanya boleh dibagikan dengan persetujuan pemiliknya, dan menawarkan data agregat tanpa identitas atau membantu menghubungi warga untuk meminta persetujuan mereka.",
        "Menolak memberikan data itu tanpa penjelasan dan menyuruh peneliti itu pergi.",
        "Menolak memberikan data identitas dan menjelaskan aturannya, tetapi tidak menawarkan data agregat atau bantuan meminta persetujuan warga."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — memberikan data itu karena peneliti itu membawa surat rekomendasi universitas berarti membagikan data identitas warga tanpa persetujuan mereka, meski ada surat rekomendasi.",
        "B": "Skor 2 — memberikan data itu tetapi menghapus nama warga, tanpa meminta persetujuan mereka, tetap membagikan data pribadi yang bisa dikenali dari kombinasinya, tanpa izin pemiliknya.",
        "C": "Skor 5 — menolak memberikan data identitas warga itu, menjelaskan bahwa data pribadi hanya boleh dibagikan dengan persetujuan pemiliknya, dan menawarkan data agregat tanpa identitas atau membantu menghubungi warga untuk meminta persetujuan mereka.",
        "D": "Skor 3 — menolak memberikan data itu tanpa penjelasan dan menyuruh peneliti itu pergi memang melindungi data itu, tetapi menutup jalan penelitian yang sah dan merusak hubungan dengan universitas.",
        "E": "Skor 4 — menolak memberikan data identitas dan menjelaskan aturannya itu baik, tetapi tanpa menawarkan data agregat atau bantuan meminta persetujuan warga penelitian itu terhenti tanpa jalan keluar."
      },
      "exp": "Jawaban terbaik adalah menolak memberikan data identitas warga itu, menjelaskan bahwa data pribadi hanya boleh dibagikan dengan persetujuan pemiliknya, dan menawarkan data agregat tanpa identitas atau membantu menghubungi warga untuk meminta persetujuan mereka. Surat rekomendasi universitas dan janji peneliti tidak menggantikan persetujuan warga, dan penelitian tetap bisa berjalan dengan data agregat atau persetujuan yang diminta secara sah.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 5,
        "D": 3,
        "E": 4
      }
    },
    {
      "id": 98,
      "code": "SKD3-TKP-33",
      "sec": "TKP",
      "secNo": 33,
      "cat": "Pelayanan Publik",
      "type": "Sikap melayani tanpa diskriminasi",
      "q": "Anda beserta 3 rekan lain adalah pegawai baru di sebuah kantor pelayanan. Di kantor Anda, terdapat loket pelayanan sebanyak 3 loket. Anda sebagai pegawai baru ditugaskan pada loket 1 urusan administrasi surat menyurat, sedangkan rekan kerja baru Anda ditugaskan pada loket 2 urusan pembayaran. Pada suatu ketika, ada seseorang meminta pelayanan pada loket 2 yang dijaga rekan Anda. Anda mendapati pelayanan rekan Anda terhadap orang tersebut secara tidak ramah dan cenderung malas-malasan. Padahal, pelayanan rekan Anda sebelum seseorang tersebut datang tampak ramah dan melayani. Anda segera menanyakan kepada rekan Anda mengapa pelayanannya berubah hanya pada seseorang tersebut. Rekan Anda menjawab bahwa seseorang tersebut tidak sealiran dengan dia. Sikap Anda melihat peristiwa tersebut adalah…",
      "options": [
        "Membiarkan kondisi tersebut karena Anda juga tidak sealiran dengan seseorang yang meminta pelayanan tadi.",
        "Memberi penjelasan kepada rekan Anda supaya harus bekerja secara profesional, meskipun tidak memiliki pemahaman yang sealiran dan memberikan sikap yang ramah dan melayani seperti kepada orang lain.",
        "Mengambil alih pelayanan pada loket 2 yang dijaga rekan Anda dan melayani orang tersebut meskipun dengan terpaksa.",
        "Mengingatkan teman supaya memberikan pelayanan yang maksimal kepada siapa pun orangnya.",
        "Memanggil seseorang tersebut dan menginstruksikan untuk pindah ke loket 1 untuk Anda berikan pelayanan."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — membiarkan kondisi tersebut karena Anda juga tidak sealiran dengan seseorang yang meminta pelayanan tadi berarti ikut membenarkan diskriminasi dalam pelayanan.",
        "B": "Skor 5 — memberi penjelasan kepada rekan Anda supaya harus bekerja secara profesional, meskipun tidak memiliki pemahaman yang sealiran dan memberikan sikap yang ramah dan melayani seperti kepada orang lain.",
        "C": "Skor 3 — mengambil alih pelayanan pada loket 2 dan melayani orang tersebut meskipun dengan terpaksa memang menyelesaikan urusan warga itu, tetapi rekan Anda tidak belajar dan pelayanan tetap dilakukan dengan terpaksa.",
        "D": "Skor 4 — mengingatkan teman supaya memberikan pelayanan yang maksimal kepada siapa pun orangnya itu baik, tetapi tanpa menjelaskan bahwa profesionalisme berarti melayani tanpa memandang aliran, teguran itu kurang mengena.",
        "E": "Skor 2 — memanggil seseorang tersebut dan menginstruksikannya untuk pindah ke loket 1 memang membuatnya dilayani, tetapi memindahkan warga karena rekan Anda diskriminatif justru membenarkan perilaku rekan itu."
      },
      "exp": "Jawaban terbaik adalah memberi penjelasan kepada rekan Anda supaya bekerja secara profesional, meskipun tidak memiliki pemahaman yang sealiran, dan memberikan sikap yang ramah dan melayani seperti kepada orang lain. Pelayanan publik tidak boleh membedakan warga berdasarkan aliran atau keyakinan, dan rekan yang diskriminatif harus dijelaskan kewajibannya — bukan dibiarkan atau diakali dengan memindahkan warga.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 5,
        "C": 3,
        "D": 4,
        "E": 2
      }
    },
    {
      "id": 99,
      "code": "SKD3-TKP-34",
      "sec": "TKP",
      "secNo": 34,
      "cat": "Jejaring Kerja",
      "type": "Membangun relasi baru",
      "q": "Sebuah perusahaan swasta menawarkan dana untuk program pelatihan kerja, sebuah LSM menawarkan relawan pelatih, dan unit Anda diminta menyediakan peserta dan tempat. Namun perusahaan itu ingin namanya ditampilkan besar-besaran, LSM itu ingin kurikulumnya dipakai sepenuhnya, dan pimpinan Anda ingin program itu selesai sebelum akhir tahun. Sikap Anda sebagai penanggung jawab program adalah…",
      "options": [
        "Menerima semua permintaan masing-masing pihak agar kerja sama cepat terwujud.",
        "Menolak kerja sama itu karena kepentingan ketiga pihak terlalu berbeda.",
        "Mengundang ketiga pihak berdiskusi, menyepakati tujuan program dan pembagian peran yang seimbang, menyusun kurikulum bersama yang menggabungkan masukan LSM dan kebutuhan peserta, serta menetapkan jadwal dan aturan penyebutan nama sponsor yang wajar.",
        "Menyusun program itu sendiri tanpa melibatkan perusahaan dan LSM dalam perencanaannya.",
        "Mengundang ketiga pihak berdiskusi dan menyepakati pembagian peran, tetapi tanpa menyusun kurikulum bersama dan tanpa aturan penyebutan nama sponsor."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 2 — menerima semua permintaan masing-masing pihak agar kerja sama cepat terwujud memang membuat program berjalan, tetapi kurikulum dan citra program dikendalikan sponsor, bukan kebutuhan peserta.",
        "B": "Skor 1 — menolak kerja sama itu karena kepentingan ketiga pihak terlalu berbeda menutup peluang pelatihan kerja bagi peserta yang membutuhkannya.",
        "C": "Skor 5 — mengundang ketiga pihak berdiskusi, menyepakati tujuan program dan pembagian peran yang seimbang, menyusun kurikulum bersama yang menggabungkan masukan LSM dan kebutuhan peserta, serta menetapkan jadwal dan aturan penyebutan nama sponsor yang wajar.",
        "D": "Skor 3 — menyusun program itu sendiri tanpa melibatkan perusahaan dan LSM dalam perencanaannya memang menjaga kendali Anda, tetapi mengabaikan dana dan relawan yang mereka tawarkan.",
        "E": "Skor 4 — mengundang ketiga pihak berdiskusi dan menyepakati pembagian peran itu baik, tetapi tanpa menyusun kurikulum bersama dan tanpa aturan penyebutan nama sponsor perselisihan bisa muncul di tengah program."
      },
      "exp": "Jawaban terbaik adalah mengundang ketiga pihak berdiskusi, menyepakati tujuan program dan pembagian peran yang seimbang, menyusun kurikulum bersama yang menggabungkan masukan LSM dan kebutuhan peserta, serta menetapkan jadwal dan aturan penyebutan nama sponsor yang wajar. Kerja sama tiga pihak dengan kepentingan berbeda dibangun lewat kesepakatan bersama tentang tujuan, peran, kurikulum, dan batasan sponsor — bukan dengan menerima semua tuntutan atau menolak kerja samanya.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 2,
        "B": 1,
        "C": 5,
        "D": 3,
        "E": 4
      }
    },
    {
      "id": 100,
      "code": "SKD3-TKP-35",
      "sec": "TKP",
      "secNo": 35,
      "cat": "Sosial Budaya",
      "type": "Perbedaan pendapat",
      "q": "Musyawarah desa tentang pembangunan balai pertemuan terbelah tiga: tokoh adat ingin balai dibangun di tanah adat dengan bentuk tradisional, kelompok pemuda ingin balai modern di dekat jalan utama, dan perangkat desa ingin memakai lahan kosong milik desa yang jauh dari permukiman. Ketiganya bersikeras, dana hanya cukup untuk satu balai, dan kepala desa meminta Anda memimpin musyawarah itu. Sikap Anda adalah…",
      "options": [
        "Meminta ketiga pihak menyampaikan alasan, data biaya, dan manfaatnya, membandingkan ketiganya secara terbuka, mengusulkan lokasi dan bentuk yang menggabungkan unsur tradisional dengan akses yang baik dan disepakati bersama, serta mencatat kesepakatan itu secara tertulis.",
        "Memutuskan sendiri mengikuti keinginan tokoh adat karena mereka paling dihormati.",
        "Memutuskan sendiri mengikuti keinginan pemuda karena balai modern lebih berguna.",
        "Menunda musyawarah itu tanpa kesimpulan agar ketegangan mereda.",
        "Meminta ketiga pihak menyampaikan alasan dan membandingkannya secara terbuka, tetapi tanpa mencatat kesepakatan secara tertulis."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — meminta ketiga pihak menyampaikan alasan, data biaya, dan manfaatnya, membandingkan ketiganya secara terbuka, mengusulkan lokasi dan bentuk yang menggabungkan unsur tradisional dengan akses yang baik dan disepakati bersama, serta mencatat kesepakatan itu secara tertulis.",
        "B": "Skor 2 — memutuskan sendiri mengikuti keinginan tokoh adat karena mereka paling dihormati memang menjaga hubungan dengan tokoh adat, tetapi mengabaikan pemuda dan perangkat desa yang juga berkepentingan.",
        "C": "Skor 3 — memutuskan sendiri mengikuti keinginan pemuda karena balai modern lebih berguna memang mengutamakan fungsi, tetapi mengabaikan nilai adat dan perangkat desa.",
        "D": "Skor 1 — menunda musyawarah itu tanpa kesimpulan agar ketegangan mereda membiarkan dana tidak terpakai dan ketiga pihak tetap berselisih.",
        "E": "Skor 4 — meminta ketiga pihak menyampaikan alasan dan membandingkannya secara terbuka itu baik, tetapi tanpa mencatat kesepakatan secara tertulis keputusan itu bisa dipersoalkan lagi."
      },
      "exp": "Jawaban terbaik adalah meminta ketiga pihak menyampaikan alasan, data biaya, dan manfaatnya, membandingkan ketiganya secara terbuka, mengusulkan lokasi dan bentuk yang menggabungkan unsur tradisional dengan akses yang baik dan disepakati bersama, serta mencatat kesepakatan itu secara tertulis. Musyawarah tiga pihak yang bersikeras diselesaikan dengan data yang dibandingkan secara terbuka dan solusi gabungan yang disepakati, bukan dengan memihak satu pihak atau menunda tanpa kesimpulan.",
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
      "id": 101,
      "code": "SKD3-TKP-36",
      "sec": "TKP",
      "secNo": 36,
      "cat": "Profesionalisme",
      "type": "Pengembangan kompetensi diri",
      "q": "Hanya ada satu kursi pelatihan kepemimpinan yang biayanya ditanggung instansi, tetapi tiga pegawai — termasuk Anda — sama-sama memenuhi syarat dan menginginkannya. Dua pegawai lain sudah lama mengabdi, sementara Anda baru dua tahun bekerja tetapi memiliki nilai kinerja tertinggi tahun ini. Pimpinan meminta Anda sebagai ketua tim mengusulkan siapa yang berangkat. Sikap Anda adalah…",
      "options": [
        "Mengusulkan diri Anda sendiri karena nilai kinerja Anda tertinggi.",
        "Mengusulkan pegawai yang paling lama mengabdi tanpa mempertimbangkan kriteria lain.",
        "Meminta pimpinan memutuskan sendiri tanpa memberi usulan apa pun.",
        "Mengusulkan kriteria yang adil dan transparan — masa kerja, nilai kinerja, dan relevansi pelatihan dengan tugas — meminta ketiga pegawai dinilai dengan kriteria itu, dan mengusulkan dua pegawai yang tidak berangkat mendapat kesempatan pelatihan berikutnya.",
        "Mengusulkan kriteria penilaian yang adil, tetapi tanpa mengusulkan kesempatan pelatihan berikutnya bagi yang tidak berangkat."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 2 — mengusulkan diri Anda sendiri karena nilai kinerja Anda tertinggi memang berlandaskan prestasi, tetapi sebagai ketua tim Anda mengusulkan diri sendiri tanpa kriteria yang disepakati bersama.",
        "B": "Skor 3 — mengusulkan pegawai yang paling lama mengabdi tanpa mempertimbangkan kriteria lain memang menghargai masa kerja, tetapi mengabaikan nilai kinerja dan relevansi pelatihan dengan tugas.",
        "C": "Skor 1 — meminta pimpinan memutuskan sendiri tanpa memberi usulan apa pun adalah melempar tanggung jawab yang sudah diberikan pimpinan kepada Anda sebagai ketua tim.",
        "D": "Skor 5 — mengusulkan kriteria yang adil dan transparan — masa kerja, nilai kinerja, dan relevansi pelatihan dengan tugas — meminta ketiga pegawai dinilai dengan kriteria itu, dan mengusulkan dua pegawai yang tidak berangkat mendapat kesempatan pelatihan berikutnya.",
        "E": "Skor 4 — mengusulkan kriteria penilaian yang adil itu baik, tetapi tanpa mengusulkan kesempatan pelatihan berikutnya bagi yang tidak berangkat dua pegawai itu merasa kalah tanpa harapan."
      },
      "exp": "Jawaban terbaik adalah mengusulkan kriteria yang adil dan transparan — masa kerja, nilai kinerja, dan relevansi pelatihan dengan tugas — meminta ketiga pegawai dinilai dengan kriteria itu, dan mengusulkan dua pegawai yang tidak berangkat mendapat kesempatan pelatihan berikutnya. Satu kursi pelatihan yang diperebutkan tiga pegawai yang sama-sama layak diputuskan dengan kriteria yang adil dan terbuka, bukan dengan mengusulkan diri sendiri atau menyerahkan keputusan tanpa usulan.",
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
      "id": 102,
      "code": "SKD3-TKP-37",
      "sec": "TKP",
      "secNo": 37,
      "cat": "Jejaring Kerja",
      "type": "Kolaborasi lintas unit/instansi",
      "q": "Anda ditunjuk memimpin proyek pendataan penduduk lintas tiga unit, tetapi dua unit lain tidak kooperatif: yang satu menunda mengirim data, yang lain mengirim data yang tidak lengkap. Tenggat proyek tinggal sepuluh hari, pimpinan meminta laporan kemajuan, dan Anda tidak memiliki wewenang langsung atas pegawai unit lain. Sikap Anda adalah…",
      "options": [
        "Mengerjakan seluruh pendataan itu sendiri dengan data yang ada, tanpa melibatkan dua unit itu lagi.",
        "Melaporkan kedua unit itu ke pimpinan sebagai tidak kooperatif tanpa mencoba berkoordinasi lebih dulu.",
        "Menunggu kedua unit itu mengirim data lengkap sambil menunda laporan kemajuan.",
        "Mendatangi pimpinan kedua unit itu, menjelaskan dampak keterlambatan pada tenggat proyek, dan mengusulkan jadwal pengiriman data yang disepakati, tetapi tanpa menyusun rencana cadangan bila data tetap tidak datang.",
        "Mendatangi pimpinan kedua unit itu, menjelaskan dampak keterlambatan pada tenggat proyek, menyepakati jadwal pengiriman data yang jelas, menyusun rencana cadangan dengan data yang sudah ada, dan melaporkan kemajuan serta kendalanya kepada pimpinan secara berkala."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — mengerjakan seluruh pendataan itu sendiri dengan data yang ada, tanpa melibatkan dua unit itu lagi, membuat pendataan tidak lengkap dan mengabaikan tanggung jawab kedua unit itu.",
        "B": "Skor 2 — melaporkan kedua unit itu ke pimpinan sebagai tidak kooperatif tanpa mencoba berkoordinasi lebih dulu memang menyampaikan masalah, tetapi merusak hubungan antar unit sebelum ada upaya penyelesaian.",
        "C": "Skor 3 — menunggu kedua unit itu mengirim data lengkap sambil menunda laporan kemajuan memang memberi mereka waktu, tetapi tenggat proyek terlewat dan pimpinan tidak tahu kemajuannya.",
        "D": "Skor 4 — mendatangi pimpinan kedua unit itu, menjelaskan dampak keterlambatan pada tenggat proyek, dan mengusulkan jadwal pengiriman data yang disepakati itu baik, tetapi tanpa rencana cadangan proyek tetap macet bila data tidak datang.",
        "E": "Skor 5 — mendatangi pimpinan kedua unit itu, menjelaskan dampak keterlambatan pada tenggat proyek, menyepakati jadwal pengiriman data yang jelas, menyusun rencana cadangan dengan data yang sudah ada, dan melaporkan kemajuan serta kendalanya kepada pimpinan secara berkala."
      },
      "exp": "Jawaban terbaik adalah mendatangi pimpinan kedua unit itu, menjelaskan dampak keterlambatan pada tenggat proyek, menyepakati jadwal pengiriman data yang jelas, menyusun rencana cadangan dengan data yang sudah ada, dan melaporkan kemajuan serta kendalanya kepada pimpinan secara berkala. Memimpin proyek lintas unit tanpa wewenang langsung menuntut pendekatan ke pimpinan unit lain, kesepakatan jadwal yang jelas, rencana cadangan, dan pelaporan berkala — bukan menunggu, mengerjakan sendiri, atau langsung melapor.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 3,
        "D": 4,
        "E": 5
      }
    },
    {
      "id": 103,
      "code": "SKD3-TKP-38",
      "sec": "TKP",
      "secNo": 38,
      "cat": "Sosial Budaya",
      "type": "Toleransi & keragaman",
      "q": "Balai desa dipakai bergantian oleh tiga kelompok keagamaan untuk kegiatan mereka, tetapi jadwalnya bentrok pada akhir pekan karena ketiganya sama-sama mengadakan perayaan besar di hari yang sama. Masing-masing kelompok merasa berhak memakai balai itu lebih dulu, dan perangkat desa meminta Anda menengahi sebelum ketegangan meluas. Sikap Anda adalah…",
      "options": [
        "Memberikan balai itu kepada kelompok yang datang paling dulu mengajukan jadwal.",
        "Mengumpulkan perwakilan ketiga kelompok, mendengarkan kebutuhan masing-masing, menyusun pembagian waktu dan ruang yang adil — misalnya bergantian pagi dan sore serta memakai halaman untuk kegiatan bersama — dan mencatat kesepakatan itu secara tertulis.",
        "Memberikan balai itu kepada kelompok terbesar karena mereka paling banyak anggotanya.",
        "Menutup balai desa itu pada akhir pekan agar tidak ada kelompok yang memakainya.",
        "Mengumpulkan ketiga kelompok dan menyusun pembagian waktu, tetapi tanpa mencatat kesepakatan secara tertulis sehingga bisa dipersoalkan lagi."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 3 — memberikan balai itu kepada kelompok yang datang paling dulu mengajukan jadwal mengikuti aturan urutan pengajuan yang adil dan transparan, tetapi hanya menyelesaikan satu kelompok dan dua kelompok lain yang perayaannya sama besar merasa diabaikan.",
        "B": "Skor 5 — mengumpulkan perwakilan ketiga kelompok, mendengarkan kebutuhan masing-masing, menyusun pembagian waktu dan ruang yang adil — misalnya bergantian pagi dan sore serta memakai halaman untuk kegiatan bersama — dan mencatat kesepakatan itu secara tertulis.",
        "C": "Skor 1 — memberikan balai itu kepada kelompok terbesar karena mereka paling banyak anggotanya mengabaikan hak dua kelompok lain yang sama-sama berhak memakai fasilitas desa.",
        "D": "Skor 2 — menutup balai desa itu pada akhir pekan agar tidak ada kelompok yang memakainya memang menghentikan perselisihan, tetapi ketiga perayaan besar itu sama-sama gagal dilaksanakan sehingga semua pihak dirugikan tanpa solusi.",
        "E": "Skor 4 — mengumpulkan ketiga kelompok dan menyusun pembagian waktu itu baik, tetapi tanpa mencatat kesepakatan secara tertulis pembagian itu bisa dipersoalkan lagi saat perayaan berikutnya."
      },
      "exp": "Jawaban terbaik adalah mengumpulkan perwakilan ketiga kelompok, mendengarkan kebutuhan masing-masing, menyusun pembagian waktu dan ruang yang adil, dan mencatat kesepakatan itu secara tertulis. Fasilitas bersama untuk tiga kelompok keagamaan dibagi dengan musyawarah yang mendengarkan semua pihak dan kesepakatan tertulis, bukan dengan mendahulukan yang mengajukan lebih dulu atau yang anggotanya paling banyak.",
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
      "id": 104,
      "code": "SKD3-TKP-39",
      "sec": "TKP",
      "secNo": 39,
      "cat": "Jejaring Kerja",
      "type": "Konflik dalam tim",
      "q": "Dua rekan senior di unit Anda berselisih soal metode pendataan warga: yang satu memakai cara lama yang ia anggap terbukti, yang lain memakai cara baru yang lebih cepat tetapi belum teruji. Keduanya meminta Anda — pegawai termuda — memilih salah satu metode, padahal Anda baru tiga bulan bekerja di unit itu dan tenggat pendataan tinggal dua minggu. Sikap Anda adalah…",
      "options": [
        "Memilih metode rekan yang lebih senior agar tidak menyinggung siapa pun.",
        "Memilih metode baru karena lebih cepat, tanpa mempertimbangkan risikonya.",
        "Menolak memilih dan membiarkan keduanya bertengkar sampai ada keputusan atasan.",
        "Mengajak keduanya mendiskusikan kelebihan dan kekurangan masing-masing metode, mengusulkan uji coba terbatas pada sebagian data untuk membandingkan hasilnya, dan membawa hasil uji coba itu kepada atasan untuk diputuskan bersama.",
        "Mengajak keduanya berdiskusi dan mengusulkan uji coba terbatas, tetapi tidak membawa hasilnya kepada atasan sehingga keputusan tetap menggantung."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 2 — memilih metode rekan yang lebih senior agar tidak menyinggung siapa pun memang menjaga hubungan, tetapi keputusan didasarkan pada senioritas, bukan pada bukti mana yang lebih baik.",
        "B": "Skor 3 — memilih metode baru karena lebih cepat, tanpa mempertimbangkan risikonya, memang mengejar tenggat, tetapi metode yang belum teruji bisa menghasilkan data yang salah.",
        "C": "Skor 1 — menolak memilih dan membiarkan keduanya bertengkar sampai ada keputusan atasan membiarkan pendataan tertunda dan konflik semakin besar.",
        "D": "Skor 5 — mengajak keduanya mendiskusikan kelebihan dan kekurangan masing-masing metode, mengusulkan uji coba terbatas pada sebagian data untuk membandingkan hasilnya, dan membawa hasil uji coba itu kepada atasan untuk diputuskan bersama.",
        "E": "Skor 4 — mengajak keduanya berdiskusi dan mengusulkan uji coba terbatas itu baik, tetapi tanpa membawa hasilnya kepada atasan keputusan tetap menggantung dan tenggat pendataan terlewat."
      },
      "exp": "Jawaban terbaik adalah mengajak keduanya mendiskusikan kelebihan dan kekurangan masing-masing metode, mengusulkan uji coba terbatas pada sebagian data untuk membandingkan hasilnya, dan membawa hasil uji coba itu kepada atasan untuk diputuskan bersama. Sebagai pegawai termuda, Anda tidak memutuskan berdasarkan senioritas atau kecepatan semata, melainkan menguji kedua metode dengan bukti dan menyerahkan keputusan akhir kepada atasan.",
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
      "id": 105,
      "code": "SKD3-TKP-40",
      "sec": "TKP",
      "secNo": 40,
      "cat": "Pelayanan Publik",
      "type": "Sistem error & perbaikan layanan",
      "q": "Sistem antrean daring kantor Anda error sehingga tiga puluh warga yang sudah mendaftar daring datang pada jam yang sama, dan seorang wartawan media lokal kebetulan meliput serta merekam keluhan warga yang marah. Sebagian warga menuntut ganti rugi karena sudah mengambil cuti kerja, sementara pimpinan meminta Anda menyelesaikan masalah itu tanpa membuat citra kantor semakin buruk. Sikap Anda adalah…",
      "options": [
        "Menyuruh warga yang tidak tertampung pulang dan mendaftar ulang besok, lalu meminta wartawan itu tidak menayangkan liputannya.",
        "Meminta warga bersabar tanpa kepastian dan meminta wartawan itu menunggu di luar.",
        "Melayani warga secara bertahap dengan nomor manual dan memberi perkiraan waktu, tetapi tidak meminta maaf dan tidak menjelaskan penyebab gangguan itu kepada warga maupun wartawan.",
        "Meminta maaf atas gangguan sistem itu, menjelaskan penyebabnya dengan jujur kepada warga dan wartawan, melayani warga bertahap sesuai urutan kedatangan dengan nomor manual yang tercatat dan perkiraan waktu, serta melaporkan gangguan itu agar kuota jadwal diperbaiki.",
        "Meminta maaf dan menjelaskan penyebab gangguan itu, lalu melayani warga bertahap dengan nomor manual, tetapi tanpa perkiraan waktu dan tanpa melaporkan gangguan agar kuotanya diperbaiki."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — menyuruh warga yang tidak tertampung pulang dan mendaftar ulang besok, lalu meminta wartawan itu tidak menayangkan liputannya, mengabaikan warga yang sudah cuti kerja dan menutupi masalah dari publik.",
        "B": "Skor 2 — meminta warga bersabar tanpa kepastian dan meminta wartawan itu menunggu di luar memang menenangkan sesaat, tetapi warga tetap gelisah dan liputan tetap berjalan tanpa penjelasan.",
        "C": "Skor 3 — melayani warga secara bertahap dengan nomor manual dan memberi perkiraan waktu itu baik, tetapi tanpa meminta maaf dan tanpa menjelaskan penyebab gangguan itu warga merasa sistem menipu mereka.",
        "D": "Skor 5 — meminta maaf atas gangguan sistem itu, menjelaskan penyebabnya dengan jujur kepada warga dan wartawan, melayani warga bertahap sesuai urutan kedatangan dengan nomor manual yang tercatat dan perkiraan waktu, serta melaporkan gangguan itu agar kuota jadwal diperbaiki.",
        "E": "Skor 4 — meminta maaf dan menjelaskan penyebab gangguan itu, lalu melayani warga bertahap dengan nomor manual itu baik, tetapi tanpa perkiraan waktu dan tanpa melaporkan gangguan agar kuotanya diperbaiki warga tetap gelisah dan masalah bisa terulang."
      },
      "exp": "Jawaban terbaik adalah meminta maaf atas gangguan sistem itu, menjelaskan penyebabnya dengan jujur kepada warga dan wartawan, melayani warga bertahap sesuai urutan kedatangan dengan nomor manual yang tercatat dan perkiraan waktu, serta melaporkan gangguan itu agar kuota jadwal diperbaiki. Kejujuran di depan warga dan media justru menjaga citra kantor, karena warga diberi kepastian dan solusi nyata serta akar masalahnya diperbaiki.",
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
      "id": 106,
      "code": "SKD3-TKP-41",
      "sec": "TKP",
      "secNo": 41,
      "cat": "Adaptasi TIK",
      "type": "Membantu rekan gagap teknologi",
      "q": "Seorang rekan salah menginput data alamat puluhan warga ke sistem dan data itu sudah terkirim ke pusat, lalu ia meminta Anda menutupi kesalahannya dengan alasan ia takut ditegur pimpinan. Bila data itu tidak diperbaiki, surat-surat warga akan terkirim ke alamat yang salah, tetapi bila Anda melaporkannya, rekan itu akan mendapat teguran. Sikap Anda adalah…",
      "options": [
        "Menutupi kesalahan rekan itu karena ia sudah meminta dengan sungguh-sungguh.",
        "Membantu rekan itu memeriksa data yang salah, menyusun koreksi beserta bukti yang benar, dan melaporkannya bersama kepada atasan agar data itu segera diperbaiki di pusat sebelum surat warga terkirim ke alamat yang salah.",
        "Melaporkan kesalahan rekan itu kepada atasan tanpa membantunya memeriksa dan menyusun koreksi.",
        "Membiarkan kesalahan itu karena bukan Anda yang menginput datanya.",
        "Membantu rekan itu memeriksa data yang salah dan menyusun koreksinya, tetapi menunda laporan kepada atasan sampai ia berani mengaku sendiri."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — menutupi kesalahan rekan itu karena ia sudah meminta dengan sungguh-sungguh membiarkan surat-surat warga terkirim ke alamat yang salah.",
        "B": "Skor 5 — membantu rekan itu memeriksa data yang salah, menyusun koreksi beserta bukti yang benar, dan melaporkannya bersama kepada atasan agar data itu segera diperbaiki di pusat sebelum surat warga terkirim ke alamat yang salah.",
        "C": "Skor 3 — melaporkan kesalahan rekan itu kepada atasan tanpa membantunya memeriksa dan menyusun koreksi memang menempuh jalur resmi, tetapi tanpa koreksi yang disusun bersama data itu tidak segera diperbaiki.",
        "D": "Skor 2 — membiarkan kesalahan itu karena bukan Anda yang menginput datanya membiarkan surat-surat warga terkirim ke alamat yang salah.",
        "E": "Skor 4 — membantu rekan itu memeriksa data yang salah dan menyusun koreksinya itu baik, tetapi menunda laporan kepada atasan sampai ia berani mengaku sendiri membuat perbaikan itu terlambat dan surat warga telanjur terkirim salah alamat."
      },
      "exp": "Jawaban terbaik adalah membantu rekan itu memeriksa data yang salah, menyusun koreksi beserta bukti yang benar, dan melaporkannya bersama kepada atasan agar data itu segera diperbaiki di pusat sebelum surat warga terkirim ke alamat yang salah. Kesalahan input yang sudah terkirim ke pusat diperbaiki dengan koreksi yang disusun bersama dan laporan resmi yang segera — bukan ditutupi demi menghindari teguran, dan bukan dilaporkan tanpa membantu memperbaikinya.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 5,
        "C": 3,
        "D": 2,
        "E": 4
      }
    },
    {
      "id": 107,
      "code": "SKD3-TKP-42",
      "sec": "TKP",
      "secNo": 42,
      "cat": "Jejaring Kerja",
      "type": "Berbagi informasi & membantu rekan",
      "q": "Seorang rekan dari unit lain meminta data penerima bantuan yang sedang Anda olah untuk keperluan laporan cepatnya, padahal data itu masih mentah, mengandung data pribadi warga, dan belum diverifikasi. Rekan itu mendesak karena laporannya harus dikirim sore ini, sementara atasan Anda sedang tidak di tempat. Sikap Anda adalah…",
      "options": [
        "Menjelaskan bahwa data itu masih mentah dan mengandung data pribadi sehingga tidak bisa dibagikan begitu saja, menawarkan data agregat yang sudah terverifikasi dan tidak mengandung identitas warga, serta mencatat permintaan itu untuk dilaporkan kepada atasan.",
        "Memberikan seluruh data mentah itu agar laporan rekan Anda cepat selesai.",
        "Menolak memberikan data itu tanpa penjelasan dan menyuruhnya menunggu atasan kembali.",
        "Memberikan sebagian data itu saja tanpa memeriksa mana yang mengandung data pribadi.",
        "Menawarkan data agregat yang sudah terverifikasi, tetapi tidak menjelaskan alasan penolakan data mentah dan tidak mencatat permintaan itu."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — menjelaskan bahwa data itu masih mentah dan mengandung data pribadi sehingga tidak bisa dibagikan begitu saja, menawarkan data agregat yang sudah terverifikasi dan tidak mengandung identitas warga, serta mencatat permintaan itu untuk dilaporkan kepada atasan.",
        "B": "Skor 1 — memberikan seluruh data mentah itu agar laporan rekan Anda cepat selesai berarti membagikan data pribadi warga yang belum terverifikasi ke unit lain.",
        "C": "Skor 2 — menolak memberikan data itu tanpa penjelasan dan menyuruhnya menunggu atasan kembali memang melindungi data itu, tetapi rekan yang tenggatnya sore ini dibiarkan tanpa jalan keluar.",
        "D": "Skor 3 — memberikan sebagian data itu saja tanpa memeriksa mana yang mengandung data pribadi memang membantu sebagian, tetapi data pribadi tetap bisa lolos tanpa sengaja.",
        "E": "Skor 4 — menawarkan data agregat yang sudah terverifikasi itu baik, tetapi tanpa menjelaskan alasan penolakan data mentah dan tanpa mencatat permintaan itu rekan itu tidak memahami aturannya dan atasan tidak tahu ada permintaan data."
      },
      "exp": "Jawaban terbaik adalah menjelaskan bahwa data itu masih mentah dan mengandung data pribadi sehingga tidak bisa dibagikan begitu saja, menawarkan data agregat yang sudah terverifikasi dan tidak mengandung identitas warga, serta mencatat permintaan itu untuk dilaporkan kepada atasan. Berbagi informasi antar unit harus menyeimbangkan kebutuhan rekan dengan perlindungan data pribadi warga: yang dibagikan hanya data yang sudah terverifikasi dan tanpa identitas.",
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
      "id": 108,
      "code": "SKD3-TKP-43",
      "sec": "TKP",
      "secNo": 43,
      "cat": "Jejaring Kerja",
      "type": "Membangun relasi baru",
      "q": "Sebuah komunitas adat menolak program pendataan tanah dari pemerintah karena khawatir tanah ulayat mereka akan diambil, padahal program itu justru bertujuan melindungi hak mereka. Tokoh adat menutup akses ke wilayah mereka, pimpinan meminta pendataan tetap berjalan, dan sebagian pegawai menyarankan agar program itu dipaksakan dengan bantuan aparat. Sikap Anda sebagai anggota tim pendataan adalah…",
      "options": [
        "Mendatangi tokoh adat itu dengan sopan, menjelaskan tujuan program itu dengan bahasa yang mudah dipahami, mendengarkan kekhawatiran mereka, melibatkan mereka dalam pendataan, dan mengusulkan pendataan uji coba di wilayah yang disepakati bersama.",
        "Memaksakan pendataan itu dengan bantuan aparat karena program itu perintah pimpinan.",
        "Membatalkan program itu di wilayah adat tanpa mencoba menjelaskan tujuannya.",
        "Menjelaskan tujuan program itu kepada tokoh adat, tetapi tanpa melibatkan mereka dalam pendataan dan tanpa uji coba bersama.",
        "Mendatangi tokoh adat dan melibatkan mereka dalam pendataan, tetapi tanpa menjelaskan tujuan program itu dengan bahasa yang mudah dipahami sehingga kekhawatiran mereka tetap ada."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — mendatangi tokoh adat itu dengan sopan, menjelaskan tujuan program itu dengan bahasa yang mudah dipahami, mendengarkan kekhawatiran mereka, melibatkan mereka dalam pendataan, dan mengusulkan pendataan uji coba di wilayah yang disepakati bersama.",
        "B": "Skor 1 — memaksakan pendataan itu dengan bantuan aparat karena program itu perintah pimpinan justru membenarkan ketakutan komunitas adat dan merusak kepercayaan mereka kepada pemerintah.",
        "C": "Skor 2 — membatalkan program itu di wilayah adat tanpa mencoba menjelaskan tujuannya membiarkan hak atas tanah ulayat mereka tidak terlindungi oleh pendataan.",
        "D": "Skor 3 — menjelaskan tujuan program itu kepada tokoh adat itu baik, tetapi tanpa melibatkan mereka dalam pendataan dan tanpa uji coba bersama mereka tetap merasa program itu dipaksakan dari luar.",
        "E": "Skor 4 — mendatangi tokoh adat dan melibatkan mereka dalam pendataan itu baik, tetapi tanpa menjelaskan tujuan program itu dengan bahasa yang mudah dipahami kekhawatiran mereka tentang tanah ulayat tetap ada."
      },
      "exp": "Jawaban terbaik adalah mendatangi tokoh adat itu dengan sopan, menjelaskan tujuan program itu dengan bahasa yang mudah dipahami, mendengarkan kekhawatiran mereka, melibatkan mereka dalam pendataan, dan mengusulkan pendataan uji coba di wilayah yang disepakati bersama. Relasi dengan komunitas adat dibangun dengan penjelasan yang jujur, mendengarkan ketakutan mereka, dan pelibatan langsung — bukan dengan paksaan aparat atau pembatalan program.",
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
      "id": 109,
      "code": "SKD3-TKP-44",
      "sec": "TKP",
      "secNo": 44,
      "cat": "Anti Radikalisme",
      "type": "Menolak kekerasan & pemaksaan kehendak",
      "q": "Sekelompok warga menolak kedatangan keluarga pendatang dari suku lain yang sah pindah ke desa Anda, dan mengancam akan mengusir keluarga itu bila mereka tidak pergi dalam seminggu. Keluarga pendatang itu ketakutan dan meminta perlindungan ke kantor desa, sementara sebagian perangkat desa menganggap penolakan itu wajar karena adat setempat. Sikap Anda adalah…",
      "options": [
        "Memenuhi tuntutan kelompok itu agar mereka tidak mengusir keluarga pendatang itu dengan paksa.",
        "Membiarkan kelompok itu mengusir keluarga pendatang itu karena itu urusan warga.",
        "Mengusir kelompok itu dengan kasar tanpa mendengarkan alasan mereka.",
        "Menjelaskan bahwa setiap warga negara berhak tinggal di mana saja dan dilindungi hukum, mengajak kelompok itu dan keluarga pendatang bermusyawarah dengan tokoh masyarakat, serta melaporkan ancaman pengusiran itu kepada atasan dan aparat keamanan.",
        "Menjelaskan hak keluarga pendatang itu dan mengajak kedua pihak bermusyawarah, tetapi tidak melaporkan ancaman pengusiran itu kepada atasan dan aparat keamanan."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — memenuhi tuntutan kelompok itu agar mereka tidak mengusir keluarga pendatang itu dengan paksa berarti mengorbankan hak keluarga yang sah pindah demi meredakan ancaman.",
        "B": "Skor 2 — membiarkan kelompok itu mengusir keluarga pendatang itu karena itu urusan warga berarti membiarkan pengusiran paksa terjadi di depan mata.",
        "C": "Skor 3 — mengusir kelompok itu dengan kasar tanpa mendengarkan alasan mereka memang menolak pemaksaan, tetapi memperkeruh keadaan dan menutup jalan musyawarah.",
        "D": "Skor 5 — menjelaskan bahwa setiap warga negara berhak tinggal di mana saja dan dilindungi hukum, mengajak kelompok itu dan keluarga pendatang bermusyawarah dengan tokoh masyarakat, serta melaporkan ancaman pengusiran itu kepada atasan dan aparat keamanan.",
        "E": "Skor 4 — menjelaskan hak keluarga pendatang itu dan mengajak kedua pihak bermusyawarah itu baik, tetapi tanpa melaporkan ancaman pengusiran itu kepada atasan dan aparat keamanan ancaman tetap berjalan tanpa pengamanan."
      },
      "exp": "Jawaban terbaik adalah menjelaskan bahwa setiap warga negara berhak tinggal di mana saja dan dilindungi hukum, mengajak kelompok itu dan keluarga pendatang bermusyawarah dengan tokoh masyarakat, serta melaporkan ancaman pengusiran itu kepada atasan dan aparat keamanan. Penolakan terhadap pendatang yang sah tidak bisa dibenarkan atas nama adat, dan ancaman pengusiran harus dicegah dengan musyawarah sekaligus laporan resmi kepada aparat.",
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
      "id": 110,
      "code": "SKD3-TKP-45",
      "sec": "TKP",
      "secNo": 45,
      "cat": "Sosial Budaya",
      "type": "Penempatan baru & adaptasi lingkungan",
      "q": "Anda ditugaskan di daerah yang memiliki adat kuat: setiap kegiatan desa harus diawali dengan upacara adat yang memakan waktu, sementara aturan dinas menuntut laporan kegiatan selesai pada hari yang sama. Tokoh adat tersinggung bila upacara itu dilewatkan, tetapi atasan Anda menuntut laporan tepat waktu. Sikap Anda adalah…",
      "options": [
        "Melewatkan upacara adat itu agar laporan selesai tepat waktu.",
        "Mengikuti upacara adat itu dan membiarkan laporan terlambat tanpa kabar.",
        "Meminta tokoh adat menghapus upacara itu karena menghambat pekerjaan.",
        "Menghormati upacara adat itu dengan mengikutinya secara singkat dan sopan, menjelaskan kepada tokoh adat tentang tenggat laporan, menyusun laporan itu dengan bantuan rekan, dan memberi tahu atasan tentang jadwal adat setempat agar tenggat berikutnya disesuaikan.",
        "Mengikuti upacara adat itu dan menyusun laporan dengan bantuan rekan, tetapi tidak memberi tahu atasan tentang jadwal adat setempat sehingga tenggat berikutnya tetap bentrok."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — melewatkan upacara adat itu agar laporan selesai tepat waktu memang menyelesaikan tenggat, tetapi menyinggung tokoh adat dan merusak hubungan dengan masyarakat setempat.",
        "B": "Skor 2 — mengikuti upacara adat itu dan membiarkan laporan terlambat tanpa kabar memang menghormati adat, tetapi atasan menunggu laporan tanpa penjelasan.",
        "C": "Skor 3 — meminta tokoh adat menghapus upacara itu karena menghambat pekerjaan memang menyelesaikan benturan jadwal, tetapi merendahkan adat yang dipegang kuat masyarakat setempat.",
        "D": "Skor 5 — menghormati upacara adat itu dengan mengikutinya secara singkat dan sopan, menjelaskan kepada tokoh adat tentang tenggat laporan, menyusun laporan itu dengan bantuan rekan, dan memberi tahu atasan tentang jadwal adat setempat agar tenggat berikutnya disesuaikan.",
        "E": "Skor 4 — mengikuti upacara adat itu dan menyusun laporan dengan bantuan rekan itu baik, tetapi tanpa memberi tahu atasan tentang jadwal adat setempat tenggat berikutnya tetap bentrok dan masalah yang sama berulang."
      },
      "exp": "Jawaban terbaik adalah menghormati upacara adat itu dengan mengikutinya secara singkat dan sopan, menjelaskan kepada tokoh adat tentang tenggat laporan, menyusun laporan itu dengan bantuan rekan, dan memberi tahu atasan tentang jadwal adat setempat agar tenggat berikutnya disesuaikan. Benturan adat dan tenggat dinas diselesaikan dengan menghormati keduanya: upacara diikuti, laporan dibantu rekan, dan atasan diberi tahu agar tenggat berikutnya tidak bentrok lagi.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 1,
        "B": 2,
        "C": 3,
        "D": 5,
        "E": 4
      }
    }
  ];
});
