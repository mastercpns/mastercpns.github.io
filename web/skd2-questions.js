// Data soal Simulasi SKD Paket 2 CPNS 2026/2027 — 110 soal, semuanya BARU
// (dibuat 2026-12-01 dari bank lama + bank HOTS terpilah + ZIP materi terpilah;
// isi ditulis baru / diadaptasi dari soal sumber yang belum masuk aplikasi;
// cek duplikat 0 terhadap bank lama 1.080, Training 1.701, SKD Paket 1, Try Out,
// dan antar/dalam Paket 2–3. Lihat LAPORAN-SIMULASI-3-PAKET.md untuk provenance per soal.)
// Kesulitan: Paket 2 LEBIH SUSAH dari Paket 1 (rangkaian lebih panjang, jebakan lebih banyak).
// Urutan sesuai ujian asli: TWK 30 soal (nomor simulasi 1-30), TIU 35 soal
// (31-65), TKP 45 soal (66-110); waktu 100 menit.
// URUTAN TETAP (keputusan Bos 2026-12-01): urutan di file ini = urutan tampil,
// diacak SEKALI saat paket dibuat (seed 20261201, di dalam tiap cakupan) —
// aplikasi TIDAK BOLEH mengacak ulang saat mulai (beda dengan Bank Soal Training).
// Penilaian: TWK/TIU benar x 5 (maks 150/175; PG 65/80); TKP jumlah skor
// opsi 1-5 (maks 225; PG 166); total maks 550. Soal figural TIU (10)
// memakai SVG di figural-images/ (SKD2-F01..F10).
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
  else { root.SKD2_QUESTIONS = data; }
})(typeof self !== 'undefined' ? self : this, function () {
  return [
    {
      "id": 1,
      "code": "SKD2-TWK-01",
      "sec": "TWK",
      "secNo": 1,
      "cat": "Nasionalisme",
      "type": "Nasionalisme di era digital",
      "q": "Sebuah situs budaya luar negeri menulis bahwa Reog Ponorogo berasal dari negara lain. Tulisan itu dibaca ribuan orang dan mulai dikutip di media sosial. Seorang pegiat budaya Indonesia mempertimbangkan empat langkah: menyerang situs itu dengan ujaran kebencian, mengabaikannya karena Reog sudah dikenal dunia, mengirim protes tanpa bukti apa pun, atau menggalang klarifikasi dengan melampirkan bukti pencatatan Reog Ponorogo sebagai Warisan Budaya Takbenda UNESCO dan meminta situs itu memperbaiki tulisannya. Langkah yang paling mencerminkan nasionalisme di era digital adalah…",
      "options": [
        "Menyerang situs itu dengan ujaran kebencian agar tulisannya segera dihapus",
        "Mengabaikan tulisan itu karena Reog Ponorogo sudah dikenal luas di dunia",
        "Menggalang klarifikasi dengan melampirkan bukti pencatatan Reog Ponorogo sebagai Warisan Budaya Takbenda UNESCO dan meminta situs itu memperbaiki tulisannya, karena klaim budaya dilawan dengan bukti resmi, bukan kebencian",
        "Mengirim protes kepada situs itu tanpa melampirkan bukti apa pun",
        "Membalas dengan menulis bahwa kesenian negara lain itu berasal dari Indonesia"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — menyerang dengan ujaran kebencian tidak membuktikan kebenaran dan merusak martabat pembelaan budaya itu sendiri.",
        "B": "Salah — mengabaikan tulisan itu berarti membiarkan klaim keliru menyebar dan dikutip semakin luas.",
        "C": "Benar — menggalang klarifikasi dengan melampirkan bukti pencatatan Reog Ponorogo sebagai Warisan Budaya Takbenda UNESCO dan meminta situs memperbaiki tulisannya adalah nasionalisme digital yang berbasis bukti.",
        "D": "Salah — protes tanpa bukti mudah diabaikan dan tidak meyakinkan pengelola situs maupun pembacanya.",
        "E": "Salah — membalas dengan klaim balasan yang tidak benar adalah tindakan yang sama kelirunya."
      },
      "exp": "Pegiat budaya itu menggalang klarifikasi dengan melampirkan bukti pencatatan Reog Ponorogo sebagai Warisan Budaya Takbenda UNESCO dan meminta situs itu memperbaiki tulisannya, karena klaim atas budaya bangsa dilawan dengan bukti resmi, bukan dengan kebencian.",
      "image": null,
      "boss": null
    },
    {
      "id": 2,
      "code": "SKD2-TWK-02",
      "sec": "TWK",
      "secNo": 2,
      "cat": "Bahasa Indonesia",
      "type": "Kata baku",
      "q": "Perhatikan kalimat: 'Pengelola apotik itu mengubah sistim pelayanan setelah meminta nasehat seorang konsultan.' Kata-kata yang penulisannya belum baku dalam kalimat tersebut adalah…",
      "options": [
        "pengelola dan pelayanan — seharusnya 'pengurus dan layanan'",
        "mengubah dan meminta — seharusnya 'merubah dan memohon'",
        "apotik saja — seharusnya 'apotek'",
        "sistim dan nasehat saja — seharusnya 'sistem dan nasihat'",
        "apotik, sistim, dan nasehat — seharusnya 'apotek, sistem, dan nasihat'"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — pengelola dan pelayanan sudah baku; yang belum baku adalah apotik, sistim, dan nasehat.",
        "B": "Salah — mengubah dan meminta sudah baku; 'merubah' justru tidak baku.",
        "C": "Salah — apotik memang belum baku, tetapi sistim dan nasehat juga belum baku, sehingga jawaban ini tidak lengkap.",
        "D": "Salah — sistim dan nasehat memang belum baku, tetapi apotik juga belum baku, sehingga jawaban ini tidak lengkap.",
        "E": "Benar — kata yang belum baku adalah apotik, sistim, dan nasehat, yang seharusnya ditulis apotek, sistem, dan nasihat sesuai KBBI."
      },
      "exp": "Kata yang belum baku adalah apotik, sistim, dan nasehat, yang seharusnya ditulis apotek, sistem, dan nasihat sesuai KBBI.",
      "image": null,
      "boss": null
    },
    {
      "id": 3,
      "code": "SKD2-TWK-03",
      "sec": "TWK",
      "secNo": 3,
      "cat": "Bela Negara",
      "type": "Bela negara non-militer (profesi)",
      "q": "Seorang dokter di daerah perbatasan menolak tawaran pekerjaan dengan gaji besar di ibu kota agar tetap melayani di klinik kecil di daerahnya. Ia melatih kader kesehatan setempat dan melaporkan wabah penyakit lebih awal sehingga penyebarannya dapat dicegah. Tindakan dokter itu merupakan bela negara karena…",
      "options": [
        "Bukan bela negara karena ia hanya menjalankan tugas profesinya sebagai dokter",
        "Ia seharusnya menerima pekerjaan di ibu kota lalu menyumbangkan gajinya untuk daerah perbatasan",
        "Mengabdikan keahlian profesinya untuk kesehatan dan keselamatan warga di daerah perbatasan, termasuk dengan menolak penghasilan yang lebih besar dan melatih kader setempat",
        "Ia cukup melaporkan wabah itu tanpa perlu melatih kader kesehatan setempat",
        "Bela negara mengharuskan seseorang bergabung dengan militer, bukan bekerja sebagai dokter"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — menjalankan tugas profesi dengan pengabdian justru adalah bentuk bela negara non-militer.",
        "B": "Salah — menyumbangkan gaji dari ibu kota tidak menggantikan kehadiran dan pengabdian langsung di daerah perbatasan.",
        "C": "Benar — dokter itu membela negara dengan mengabdikan keahlian profesinya untuk kesehatan dan keselamatan warga di daerah perbatasan, termasuk dengan menolak penghasilan yang lebih besar dan melatih kader kesehatan setempat.",
        "D": "Salah — melatih kader setempat adalah bagian dari pengabdiannya; sekadar melapor tidak sebesar pengabdian yang ia lakukan.",
        "E": "Salah — bela negara tidak mengharuskan bergabung dengan militer; pengabdian melalui profesi adalah bela negara non-militer."
      },
      "exp": "Dokter itu membela negara dengan mengabdikan keahlian profesinya untuk kesehatan dan keselamatan warga di daerah perbatasan, termasuk dengan menolak penghasilan yang lebih besar dan melatih kader kesehatan setempat.",
      "image": null,
      "boss": null
    },
    {
      "id": 4,
      "code": "SKD2-TWK-04",
      "sec": "TWK",
      "secNo": 4,
      "cat": "Bahasa Indonesia",
      "type": "Kata baku",
      "q": "Perhatikan kalimat: 'Kwalitas produk itu diuji melalui serangkaian test laboratorium dan survey kepuasan konsumen.' Kata-kata yang penulisannya belum baku dalam kalimat tersebut adalah…",
      "options": [
        "produk dan konsumen — seharusnya 'barang dan pemakai'",
        "diuji dan melalui — seharusnya 'dites dan lewat'",
        "kwalitas saja — seharusnya 'kualitas'",
        "test dan survey saja — seharusnya 'tes dan survei'",
        "kwalitas, test, dan survey — seharusnya 'kualitas, tes, dan survei'"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — produk dan konsumen sudah baku; yang belum baku adalah kwalitas, test, dan survey.",
        "B": "Salah — diuji dan melalui sudah baku; 'dites' dan 'lewat' bukan perbaikan yang tepat.",
        "C": "Salah — kwalitas memang belum baku, tetapi test dan survey juga belum baku, sehingga jawaban ini tidak lengkap.",
        "D": "Salah — test dan survey memang belum baku, tetapi kwalitas juga belum baku, sehingga jawaban ini tidak lengkap.",
        "E": "Benar — kata yang belum baku adalah kwalitas, test, dan survey, yang seharusnya ditulis kualitas, tes, dan survei sesuai KBBI."
      },
      "exp": "Kata yang belum baku adalah kwalitas, test, dan survey, yang seharusnya ditulis kualitas, tes, dan survei sesuai KBBI.",
      "image": null,
      "boss": null
    },
    {
      "id": 5,
      "code": "SKD2-TWK-05",
      "sec": "TWK",
      "secNo": 5,
      "cat": "Bela Negara",
      "type": "Hak & kewajiban bela negara",
      "q": "Saat banjir besar melanda, pemerintah daerah mengajak warga menjadi relawan evakuasi dan penyaluran bantuan. Seorang warga menolak dengan alasan, 'Bela negara hanya kewajiban tentara; saya warga sipil, tidak ada kewajiban apa pun.' Penilaian yang paling tepat terhadap alasan warga tersebut adalah…",
      "options": [
        "Benar, karena warga sipil tidak memiliki kewajiban bela negara apa pun",
        "Keliru, karena Pasal 27 ayat (3) UUD 1945 menegaskan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara, termasuk dalam bentuk non-militer seperti membantu korban bencana",
        "Benar, karena membantu korban bencana bukan bagian dari bela negara",
        "Keliru, karena kewajiban bela negara hanya berlaku saat negara dalam keadaan perang",
        "Benar, karena kewajiban bela negara hanya berlaku bagi warga yang sudah mengikuti pelatihan dasar kemiliteran"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — warga sipil tetap memiliki kewajiban bela negara; kewajiban itu tidak hanya milik tentara.",
        "B": "Benar — alasan warga itu keliru, karena Pasal 27 ayat (3) UUD 1945 menegaskan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara, termasuk dalam bentuk non-militer seperti membantu korban bencana.",
        "C": "Salah — membantu korban bencana adalah salah satu bentuk bela negara non-militer.",
        "D": "Salah — kewajiban bela negara berlaku dalam segala keadaan, bukan hanya saat perang.",
        "E": "Salah — pelatihan dasar kemiliteran adalah syarat menjadi komponen cadangan, bukan syarat adanya kewajiban bela negara bagi setiap warga negara."
      },
      "exp": "Alasan warga itu keliru, karena Pasal 27 ayat (3) UUD 1945 menegaskan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara, termasuk dalam bentuk non-militer seperti membantu korban bencana.",
      "image": null,
      "boss": null
    },
    {
      "id": 6,
      "code": "SKD2-TWK-06",
      "sec": "TWK",
      "secNo": 6,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "UUD 1945",
      "q": "Dalam keadaan genting yang memaksa, Presiden menetapkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu). Seorang siswa berpendapat Perppu itu otomatis menjadi undang-undang untuk selamanya tanpa perlu persetujuan siapa pun. Pendapat itu keliru karena…",
      "options": [
        "Perppu otomatis menjadi undang-undang untuk selamanya begitu ditetapkan Presiden",
        "Perppu hanya dapat ditetapkan oleh DPR, bukan oleh Presiden",
        "Perppu menggantikan Undang-Undang Dasar 1945 sehingga tidak perlu persetujuan apa pun",
        "Perppu harus mendapat persetujuan DPR pada persidangan berikutnya, dan bila ditolak, Perppu itu harus dicabut, sesuai Pasal 22 ayat (2) dan ayat (3) UUD 1945",
        "Perppu harus disetujui Mahkamah Konstitusi terlebih dahulu agar dapat berlaku"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — Perppu tidak otomatis menjadi undang-undang untuk selamanya; ia harus mendapat persetujuan DPR.",
        "B": "Salah — Perppu ditetapkan oleh Presiden dalam hal ihwal kegentingan yang memaksa, bukan oleh DPR.",
        "C": "Salah — Perppu tidak menggantikan UUD 1945; kedudukannya di bawah undang-undang dan tetap memerlukan persetujuan DPR.",
        "D": "Benar — pendapat itu keliru, karena Pasal 22 ayat (2) dan ayat (3) UUD 1945 menegaskan Perppu harus mendapat persetujuan DPR pada persidangan berikutnya, dan bila ditolak, Perppu itu harus dicabut.",
        "E": "Salah — persetujuan Mahkamah Konstitusi bukan syarat berlakunya Perppu; yang diperlukan adalah persetujuan DPR."
      },
      "exp": "Pendapat itu keliru, karena Pasal 22 ayat (2) dan ayat (3) UUD 1945 menegaskan Perppu harus mendapat persetujuan DPR pada persidangan berikutnya, dan bila ditolak, Perppu itu harus dicabut.",
      "image": null,
      "boss": null
    },
    {
      "id": 7,
      "code": "SKD2-TWK-07",
      "sec": "TWK",
      "secNo": 7,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "UUD 1945",
      "q": "Sebuah peraturan daerah bertentangan dengan sebuah undang-undang. Seorang siswa bertanya lembaga mana yang berwenang menguji peraturan daerah itu. Jawaban yang benar adalah…",
      "options": [
        "Mahkamah Konstitusi, karena lembaga itu menguji semua peraturan perundang-undangan",
        "Dewan Perwakilan Rakyat, karena lembaga itu yang membuat undang-undang",
        "Presiden, karena Presiden adalah kepala pemerintahan",
        "Majelis Permusyawaratan Rakyat, karena lembaga itu adalah lembaga tertinggi negara",
        "Mahkamah Agung, karena lembaga itu berwenang menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang, sesuai Pasal 24A ayat (1) UUD 1945"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — Mahkamah Konstitusi hanya menguji undang-undang terhadap UUD 1945, bukan menguji peraturan daerah terhadap undang-undang.",
        "B": "Salah — DPR adalah pembentuk undang-undang, bukan lembaga yang menguji peraturan daerah.",
        "C": "Salah — Presiden adalah kepala pemerintahan, bukan lembaga penguji peraturan perundang-undangan.",
        "D": "Salah — MPR bukan lembaga tertinggi negara sejak amandemen UUD 1945 dan bukan lembaga penguji peraturan.",
        "E": "Benar — peraturan daerah yang bertentangan dengan undang-undang diuji oleh Mahkamah Agung, karena Pasal 24A ayat (1) UUD 1945 memberi Mahkamah Agung kewenangan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang."
      },
      "exp": "Peraturan daerah yang bertentangan dengan undang-undang diuji oleh Mahkamah Agung, karena Pasal 24A ayat (1) UUD 1945 memberi Mahkamah Agung kewenangan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang; Mahkamah Konstitusi hanya menguji undang-undang terhadap UUD.",
      "image": null,
      "boss": null
    },
    {
      "id": 8,
      "code": "SKD2-TWK-08",
      "sec": "TWK",
      "secNo": 8,
      "cat": "Nasionalisme",
      "type": "Sejarah perjuangan bangsa",
      "q": "Seorang siswa mempelajari kronologi: BPUPKI menyusun rancangan Undang-Undang Dasar pada Juli 1945, Proklamasi Kemerdekaan pada 17 Agustus 1945, dan sidang PPKI pada 18 Agustus 1945. Ia menyimpulkan Undang-Undang Dasar 1945 disahkan sebelum Proklamasi Kemerdekaan karena rancangannya sudah disusun BPUPKI. Kesimpulan itu keliru karena…",
      "options": [
        "Undang-Undang Dasar 1945 disahkan oleh BPUPKI pada 17 Juli 1945, sebelum Proklamasi",
        "Undang-Undang Dasar 1945 disahkan sebelum Proklamasi oleh Panitia Sembilan",
        "Proklamasi Kemerdekaan terjadi setelah pengesahan Undang-Undang Dasar 1945",
        "PPKI membubarkan BPUPKI sebelum menyusun rancangan Undang-Undang Dasar",
        "Rancangan Undang-Undang Dasar memang disusun BPUPKI, tetapi pengesahannya dilakukan PPKI pada 18 Agustus 1945, sehari setelah Proklamasi Kemerdekaan, sehingga Undang-Undang Dasar tidak mungkin disahkan sebelum proklamasi"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — BPUPKI hanya menyusun rancangan Undang-Undang Dasar pada Juli 1945, bukan mengesahkannya.",
        "B": "Salah — Panitia Sembilan menyusun Piagam Jakarta pada 22 Juni 1945, bukan mengesahkan Undang-Undang Dasar sebelum proklamasi.",
        "C": "Salah — Proklamasi Kemerdekaan terjadi pada 17 Agustus 1945, sehari sebelum pengesahan Undang-Undang Dasar, bukan setelahnya.",
        "D": "Salah — BPUPKI dibubarkan pada 7 Agustus 1945 dan digantikan PPKI; PPKI tidak membubarkan BPUPKI sebelum menyusun rancangan.",
        "E": "Benar — rancangan Undang-Undang Dasar memang disusun BPUPKI, tetapi pengesahannya dilakukan PPKI pada 18 Agustus 1945, sehari setelah Proklamasi Kemerdekaan, sehingga Undang-Undang Dasar tidak mungkin disahkan sebelum proklamasi."
      },
      "exp": "Rancangan Undang-Undang Dasar memang disusun BPUPKI pada Juli 1945, tetapi pengesahannya dilakukan PPKI pada 18 Agustus 1945, sehari setelah Proklamasi Kemerdekaan, sehingga Undang-Undang Dasar 1945 tidak mungkin disahkan sebelum proklamasi.",
      "image": null,
      "boss": null
    },
    {
      "id": 9,
      "code": "SKD2-TWK-09",
      "sec": "TWK",
      "secNo": 9,
      "cat": "Bela Negara",
      "type": "Hak & kewajiban bela negara",
      "q": "Dalam sebuah diskusi, seorang siswa berkata bela negara hanya wajib bagi TNI karena Pasal 30 ayat (2) UUD 1945 menyebut TNI sebagai alat pertahanan negara. Temannya membantah dengan mengutip Pasal 27 ayat (3) UUD 1945. Pernyataan yang benar tentang kedua pasal itu adalah…",
      "options": [
        "Siswa pertama benar: Pasal 30 ayat (2) membatasi kewajiban bela negara hanya pada TNI",
        "Pasal 30 ayat (2) hanya mengatur tugas Kepolisian Negara Republik Indonesia, bukan TNI",
        "Pasal 27 ayat (3) hanya mengatur hak warga negara, sedangkan kewajiban bela negara hanya ada pada Pasal 30",
        "Pasal 27 ayat (3) menegaskan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara, sedangkan Pasal 30 ayat (2) mengatur sistem pertahanan dan keamanan rakyat semesta yang dilaksanakan TNI dan Polri sebagai kekuatan utama serta rakyat sebagai kekuatan pendukung — keduanya tidak membatasi bela negara hanya pada militer",
        "Kedua pasal itu mengatur hal yang persis sama sehingga salah satunya tidak diperlukan"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — Pasal 30 ayat (2) tidak membatasi kewajiban bela negara hanya pada TNI; pasal itu mengatur sistem pertahanan dan keamanan rakyat semesta.",
        "B": "Salah — Pasal 30 ayat (2) menyebut TNI dan Polri sebagai kekuatan utama, bukan hanya Polri.",
        "C": "Salah — Pasal 27 ayat (3) menegaskan warga negara 'berhak dan wajib' ikut serta dalam upaya pembelaan negara, jadi memuat hak sekaligus kewajiban.",
        "D": "Benar — Pasal 27 ayat (3) menegaskan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara, sedangkan Pasal 30 ayat (2) mengatur sistem pertahanan dan keamanan rakyat semesta dengan TNI dan Polri sebagai kekuatan utama serta rakyat sebagai kekuatan pendukung, sehingga bela negara tidak terbatas pada militer.",
        "E": "Salah — kedua pasal itu mengatur hal yang berbeda dan saling melengkapi, bukan hal yang persis sama."
      },
      "exp": "Pasal 27 ayat (3) UUD 1945 menegaskan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara, sedangkan Pasal 30 ayat (2) mengatur sistem pertahanan dan keamanan rakyat semesta dengan TNI dan Polri sebagai kekuatan utama serta rakyat sebagai kekuatan pendukung, sehingga bela negara tidak terbatas pada militer.",
      "image": null,
      "boss": null
    },
    {
      "id": 10,
      "code": "SKD2-TWK-10",
      "sec": "TWK",
      "secNo": 10,
      "cat": "Nasionalisme",
      "type": "Nasionalisme di era digital",
      "q": "Seorang mahasiswa menemukan sebuah lokapasar daring luar negeri menjual 'batik tulis asli Indonesia' yang ternyata dicetak massal di luar negeri dan dijual dengan harga sangat murah, sehingga perajin batik di Indonesia kalah bersaing. Ia mempertimbangkan: membeli produk itu lalu menjualnya kembali, mengabaikannya karena itu urusan pasar, membanjiri ulasan toko itu dengan hinaan, melaporkan toko itu kepada pengelola lokapasar disertai bukti pencatatan Batik Indonesia sebagai Warisan Budaya Takbenda UNESCO, atau melaporkan toko itu tanpa bukti apa pun. Langkah yang paling mencerminkan nasionalisme di era digital adalah…",
      "options": [
        "Melaporkan toko itu kepada pengelola lokapasar disertai bukti pencatatan Batik Indonesia sebagai Warisan Budaya Takbenda UNESCO, karena batik sebagai warisan budaya bangsa dibela dengan bukti resmi melalui jalur yang benar",
        "Membeli produk itu lalu menjualnya kembali dengan harga lebih tinggi",
        "Mengabaikan toko itu karena persaingan harga adalah urusan pasar, bukan urusan nasionalisme",
        "Membanjiri ulasan toko itu dengan hinaan agar toko itu segera ditutup",
        "Melaporkan toko itu kepada pengelola lokapasar tanpa melampirkan bukti apa pun"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — melaporkan toko itu kepada pengelola lokapasar disertai bukti pencatatan Batik Indonesia sebagai Warisan Budaya Takbenda UNESCO adalah pembelaan warisan budaya yang berbasis bukti dan melalui jalur yang benar.",
        "B": "Salah — membeli lalu menjual kembali produk tiruan itu justru ikut menyebarkan produk yang merugikan perajin batik Indonesia.",
        "C": "Salah — membiarkan batik tiruan dijual sebagai batik tulis asli berarti membiarkan perajin Indonesia kalah bersaing secara tidak adil.",
        "D": "Salah — membanjiri ulasan dengan hinaan tidak membuktikan apa pun dan merusak martabat pembelaan itu sendiri.",
        "E": "Salah — laporan tanpa bukti mudah diabaikan pengelola lokapasar dan tidak meyakinkan siapa pun."
      },
      "exp": "Mahasiswa itu melaporkan toko itu kepada pengelola lokapasar disertai bukti pencatatan Batik Indonesia sebagai Warisan Budaya Takbenda UNESCO, karena batik sebagai warisan budaya bangsa dibela dengan bukti resmi melalui jalur yang benar. Batik Indonesia dicatat UNESCO pada 2 Oktober 2009.",
      "image": null,
      "boss": null
    },
    {
      "id": 11,
      "code": "SKD2-TWK-11",
      "sec": "TWK",
      "secNo": 11,
      "cat": "Integritas",
      "type": "Konsistensi sikap-ucapan-tindakan",
      "q": "Seorang ASN dikenal vokal menolak pungutan liar di media sosial dan pernah melaporkan rekan kerjanya yang meminta 'uang percepatan'. Suatu hari ia mengurus sertifikat tanah ibunya di kantor lain dan petugas loket meminta 'uang percepatan'. ASN itu membayarnya sambil berkata 'demi ibu, lain soal'. Penilaian yang paling tepat terhadap ASN tersebut adalah…",
      "options": [
        "ASN itu profesional karena mampu membedakan urusan pekerjaan dan urusan keluarga",
        "ASN itu tetap berintegritas karena ia pernah melaporkan rekan kerjanya yang meminta pungutan liar",
        "ASN itu tidak berintegritas karena prinsip antikorupsinya hanya berlaku untuk orang lain, sedangkan integritas menuntut keselarasan ucapan dan tindakan tanpa pengecualian, termasuk untuk keluarga sendiri",
        "ASN itu tidak dapat dinilai karena ia membayar pungutan, bukan menerimanya",
        "ASN itu berintegritas karena membayar demi kepentingan ibunya"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — membedakan urusan pekerjaan dan keluarga bukan alasan untuk melanggar prinsip antikorupsi yang ia suarakan sendiri.",
        "B": "Salah — kebaikan di masa lalu tidak menghapus pelanggaran prinsip yang ia lakukan sekarang.",
        "C": "Benar — ASN itu tidak berintegritas karena prinsip antikorupsinya hanya berlaku untuk orang lain, sedangkan integritas menuntut keselarasan ucapan dan tindakan tanpa pengecualian, termasuk untuk keluarga sendiri.",
        "D": "Salah — membayar pungutan liar sama-sama melanggar prinsip antikorupsi; ia ikut melanggengkan pungli meski sebagai pemberi.",
        "E": "Salah — kepentingan keluarga tidak membenarkan pelanggaran prinsip; integritas tidak mengenal pengecualian demi keluarga."
      },
      "exp": "ASN itu tidak berintegritas, karena prinsip antikorupsinya hanya berlaku untuk orang lain, sedangkan integritas menuntut keselarasan ucapan dan tindakan tanpa pengecualian, termasuk untuk keluarga sendiri.",
      "image": null,
      "boss": null
    },
    {
      "id": 12,
      "code": "SKD2-TWK-12",
      "sec": "TWK",
      "secNo": 12,
      "cat": "Integritas",
      "type": "Konsistensi sikap-ucapan-tindakan",
      "q": "Pak Nadi adalah ketua RT di sebuah perumahan. Ia gencar mengampanyekan 'buang sampah pada tempatnya' dan menegur warga yang membuang sampah sembarangan. Suatu malam, Heri melihat Pak Nadi membuang kantong sampah ke sungai. Ketika ditegur, Pak Nadi menjawab, 'Sekali-sekali tidak apa-apa, saya kan sibuk mengurus warga.' Wakilnya pun menutup-nutupi kejadian itu dengan alasan menjaga wibawa RT. Penilaian yang paling tepat terhadap Pak Nadi adalah…",
      "options": [
        "Pak Nadi tidak berintegritas karena ucapannya tentang kebersihan tidak selaras dengan tindakannya sendiri, dan jabatannya sebagai ketua RT justru menuntut keteladanan",
        "Pak Nadi profesional karena mampu membedakan urusan kampanye kebersihan dan urusan pribadinya",
        "Pak Nadi tetap berintegritas karena ia gencar mengampanyekan kebersihan kepada warga",
        "Pak Nadi tidak dapat dinilai karena yang melihatnya hanya Heri, seorang warga biasa",
        "Pak Nadi berintegritas karena sampah yang ia buang hanya satu kantong dan tidak menimbulkan banjir"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — Pak Nadi tidak berintegritas karena ucapannya tentang kebersihan tidak selaras dengan tindakannya sendiri; jabatan sebagai ketua RT justru menuntut keteladanan.",
        "B": "Salah — membedakan kampanye dan urusan pribadi bukan alasan untuk melanggar aturan yang ia kampanyekan sendiri.",
        "C": "Salah — gencar berkampanye tidak menutupi pelanggaran yang ia lakukan sendiri; integritas dinilai dari keselarasan ucapan dan tindakan.",
        "D": "Salah — penilaian integritas tidak bergantung pada siapa yang melihat pelanggaran itu; kesaksian Heri sudah cukup sebagai fakta.",
        "E": "Salah — jumlah sampah yang sedikit tidak mengubah fakta bahwa ia melanggar aturan yang ia tegakkan kepada warga."
      },
      "exp": "Pak Nadi tidak berintegritas, karena ucapannya tentang kebersihan tidak selaras dengan tindakannya sendiri; jabatan sebagai ketua RT justru menuntut keteladanan, dan pembelaan wakilnya tidak mengubah penilaian itu.",
      "image": null,
      "boss": null
    },
    {
      "id": 13,
      "code": "SKD2-TWK-13",
      "sec": "TWK",
      "secNo": 13,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "Bhinneka Tunggal Ika",
      "q": "Di sebuah sekolah yang muridnya berasal dari berbagai suku dan agama, seorang murid baru dari suku minoritas diejek karena logat bicaranya. Ketua kelas lalu mengadakan 'hari budaya' tempat setiap murid menampilkan budayanya masing-masing, dan kelas itu menyepakati aturan untuk tidak mengejek perbedaan. Sikap ketua kelas tersebut mencerminkan semangat…",
      "options": [
        "Persatuan yang menuntut semua perbedaan dihapuskan agar semua murid menjadi sama",
        "Bhinneka Tunggal Ika, yaitu menghargai keberagaman dan menolak ejekan terhadap perbedaan demi persatuan dalam keberagaman",
        "Sekadar acara sekolah biasa yang tidak berkaitan dengan nilai kebangsaan",
        "Toleransi yang berarti membiarkan ejekan terus berlangsung tanpa ditegur",
        "Kepentingan hiburan agar suasana kelas menjadi ramai"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — persatuan dalam Bhinneka Tunggal Ika tidak menuntut perbedaan dihapuskan; keberagaman justru dihargai dalam persatuan.",
        "B": "Benar — sikap ketua kelas itu mencerminkan Bhinneka Tunggal Ika, yaitu menghargai keberagaman dan menolak ejekan terhadap perbedaan demi persatuan dalam keberagaman.",
        "C": "Salah — hari budaya yang disertai aturan menolak ejekan adalah wujud nyata nilai kebangsaan, bukan sekadar acara biasa.",
        "D": "Salah — toleransi berarti menegur dan menghentikan ejekan, bukan membiarkannya berlangsung.",
        "E": "Salah — tujuan kegiatan itu adalah membangun sikap saling menghargai, bukan sekadar hiburan."
      },
      "exp": "Sikap ketua kelas itu mencerminkan Bhinneka Tunggal Ika, yaitu menghargai keberagaman dan menolak ejekan terhadap perbedaan demi persatuan dalam keberagaman.",
      "image": null,
      "boss": null
    },
    {
      "id": 14,
      "code": "SKD2-TWK-14",
      "sec": "TWK",
      "secNo": 14,
      "cat": "Integritas",
      "type": "Studi kasus gratifikasi",
      "q": "Seorang anggota panitia pengadaan menerima parsel berisi buah impor mahal dari sebuah perusahaan peserta tender, dikirim seminggu sebelum pengumuman tender, disertai catatan 'sekadar silaturahmi, tidak ada maksud apa-apa'. Panitia itu belum mengambil keputusan apa pun terkait tender tersebut. Langkah yang paling berintegritas adalah…",
      "options": [
        "Menerima parsel itu karena ia belum mengambil keputusan apa pun sehingga parsel itu tidak memengaruhi hasil tender",
        "Menolak parsel itu dan melaporkan penerimaan itu kepada KPK paling lambat 30 hari kerja, karena pemberi adalah peserta tender yang ia tangani dan waktu pengirimannya menjelang pengumuman tender, sehingga pemberian itu berkaitan dengan jabatannya meski diklaim sekadar silaturahmi",
        "Menerima parsel itu lalu membagikannya kepada seluruh anggota panitia agar tidak dinikmati sendiri",
        "Mengembalikan parsel itu kepada perusahaan tanpa melapor kepada siapa pun",
        "Menerima parsel itu lalu melaporkannya sebagai penghasilan tambahan dalam laporan tahunan"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — belum mengambil keputusan tidak menghapus keterkaitan parsel itu dengan jabatannya; pemberi adalah peserta tender yang ia tangani.",
        "B": "Benar — panitia itu harus menolak parsel tersebut dan melaporkannya kepada KPK paling lambat 30 hari kerja, karena pemberi adalah peserta tender yang ia tangani dan parsel dikirim menjelang pengumuman tender, sehingga pemberian itu berkaitan dengan jabatannya meski diklaim sekadar silaturahmi.",
        "C": "Salah — membagikan parsel kepada panitia lain justru menyebarkan gratifikasi itu lebih luas, bukan menghilangkannya.",
        "D": "Salah — mengembalikan parsel memang benar, tetapi upaya pemberian dari peserta tender menjelang pengumuman tetap harus dilaporkan agar tercatat.",
        "E": "Salah — melaporkan sebagai penghasilan tambahan tidak menghapus keterkaitan pemberian itu dengan jabatannya."
      },
      "exp": "Panitia itu harus menolak parsel tersebut dan melaporkannya kepada KPK paling lambat 30 hari kerja, karena pemberi adalah peserta tender yang ia tangani dan parsel dikirim menjelang pengumuman tender, sehingga pemberian itu berkaitan dengan jabatannya meski diklaim sekadar silaturahmi.",
      "image": null,
      "boss": null
    },
    {
      "id": 15,
      "code": "SKD2-TWK-15",
      "sec": "TWK",
      "secNo": 15,
      "cat": "Bahasa Indonesia",
      "type": "Pemahaman bacaan",
      "q": "Bacaan: 'Program beasiswa afirmasi tahun ini menerima 500 pelajar dari daerah tertinggal. Seleksi dilakukan dalam dua tahap: tes tertulis dan wawancara. Sebanyak 300 pelajar lolos tes tertulis, dan 200 di antaranya lolos wawancara. Para penerima beasiswa akan belajar di perguruan tinggi negeri di Pulau Jawa.' Seorang siswa menyimpulkan 200 pelajar lolos wawancara dan para penerima beasiswa belajar di perguruan tinggi negeri di luar Pulau Jawa. Kesimpulan siswa itu…",
      "options": [
        "Salah seluruhnya, karena tidak ada pelajar yang lolos wawancara",
        "Benar sebagian, karena 200 pelajar memang lolos wawancara, tetapi para penerima beasiswa belajar di perguruan tinggi negeri di Pulau Jawa, bukan di luar Pulau Jawa",
        "Benar seluruhnya, karena bacaan menyebut 200 pelajar lolos wawancara dan belajar di luar Pulau Jawa",
        "Salah, karena 300 pelajar lolos wawancara, bukan 200 pelajar",
        "Benar sebagian, karena 500 pelajar lolos tes tertulis dan belajar di Pulau Jawa"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — kesimpulan itu tidak salah seluruhnya; jumlah 200 pelajar yang lolos wawancara sesuai dengan bacaan.",
        "B": "Benar — kesimpulan siswa itu benar sebagian, karena 200 pelajar memang lolos wawancara, tetapi para penerima beasiswa belajar di perguruan tinggi negeri di Pulau Jawa, bukan di luar Pulau Jawa.",
        "C": "Salah — bacaan menyebut para penerima beasiswa belajar di Pulau Jawa, bukan di luar Pulau Jawa.",
        "D": "Salah — yang lolos wawancara adalah 200 pelajar; 300 pelajar adalah jumlah yang lolos tes tertulis.",
        "E": "Salah — yang lolos tes tertulis adalah 300 pelajar, bukan 500 pelajar; 500 adalah jumlah pendaftar yang diterima program itu."
      },
      "exp": "Kesimpulan siswa itu benar sebagian, karena 200 pelajar memang lolos wawancara, tetapi para penerima beasiswa belajar di perguruan tinggi negeri di Pulau Jawa, bukan di luar Pulau Jawa.",
      "image": null,
      "boss": null
    },
    {
      "id": 16,
      "code": "SKD2-TWK-16",
      "sec": "TWK",
      "secNo": 16,
      "cat": "Bahasa Indonesia",
      "type": "Kedudukan bahasa negara",
      "q": "Sebuah dinas di pemerintah daerah menerbitkan pengumuman layanan publik hanya dalam bahasa Inggris di situs resminya, tanpa versi bahasa Indonesia. Seorang warga menilai hal itu menyalahi ketentuan. Penilaian warga itu…",
      "options": [
        "Salah, karena situs web pemerintah daerah boleh memakai bahasa apa saja",
        "Benar, karena bahasa Inggris dilarang dipakai dalam semua situs pemerintah",
        "Salah, karena pengumuman layanan bukan dokumen resmi negara",
        "Benar, karena informasi layanan publik dari lembaga negara wajib memakai bahasa Indonesia, sedangkan bahasa asing hanya dapat dipakai sebagai tambahan, bukan pengganti",
        "Benar, karena dinas itu seharusnya memakai bahasa daerah, bukan bahasa Inggris"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — situs resmi lembaga negara tidak boleh memakai bahasa apa saja; informasi layanan publik wajib memakai bahasa Indonesia.",
        "B": "Salah — bahasa Inggris tidak dilarang; bahasa asing boleh dipakai sebagai tambahan, hanya tidak boleh menggantikan bahasa Indonesia.",
        "C": "Salah — pengumuman layanan publik dari lembaga negara termasuk informasi resmi yang wajib memakai bahasa Indonesia.",
        "D": "Benar — penilaian warga itu benar, karena informasi layanan publik dari lembaga negara wajib memakai bahasa Indonesia, sedangkan bahasa asing hanya dapat dipakai sebagai tambahan, bukan pengganti.",
        "E": "Salah — yang wajib dipakai adalah bahasa Indonesia sebagai bahasa negara, bukan bahasa daerah."
      },
      "exp": "Penilaian warga itu benar, karena informasi layanan publik dari lembaga negara wajib memakai bahasa Indonesia, sedangkan bahasa asing hanya dapat dipakai sebagai tambahan, bukan pengganti, sesuai Undang-Undang Nomor 24 Tahun 2009.",
      "image": null,
      "boss": null
    },
    {
      "id": 17,
      "code": "SKD2-TWK-17",
      "sec": "TWK",
      "secNo": 17,
      "cat": "Integritas",
      "type": "Studi kasus gratifikasi",
      "q": "Seorang pejabat pajak sedang mengaudit sebuah perusahaan besar. Perusahaan itu mengundangnya menjadi peserta sebuah seminar di luar negeri dengan seluruh biaya perjalanan dan hotel ditanggung perusahaan itu sebagai penyelenggara seminar. Pejabat itu mempertimbangkan undangan tersebut. Sikap yang paling berintegritas adalah…",
      "options": [
        "Menerima undangan itu karena seminar itu benar-benar diselenggarakan dan menambah wawasan",
        "Menerima undangan itu asalkan ia tidak membahas audit perusahaan itu selama seminar",
        "Menerima undangan itu dan membayar sendiri biaya makannya sebagai tanda itikad baik",
        "Menerima undangan itu lalu melaporkannya sebagai penghasilan tambahan dalam laporan tahunan",
        "Menolak undangan itu karena seluruh biayanya ditanggung perusahaan yang sedang ia audit, sehingga undangan itu merupakan gratifikasi terselubung yang berkaitan dengan jabatannya, meski dikemas sebagai seminar"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — seminar yang benar-benar diselenggarakan tetap menjadi gratifikasi bila seluruh biayanya ditanggung pihak yang sedang diaudit.",
        "B": "Salah — tidak membahas audit selama seminar tidak menghapus keterkaitan undangan itu dengan jabatannya.",
        "C": "Salah — membayar sendiri biaya makan tidak menghapus fakta bahwa perjalanan dan hotel ditanggung pihak yang diaudit.",
        "D": "Salah — melaporkan sebagai penghasilan tambahan tidak menghapus keterkaitan pemberian itu dengan jabatannya.",
        "E": "Benar — pejabat itu harus menolak undangan itu, karena seluruh biayanya ditanggung perusahaan yang sedang ia audit, sehingga undangan itu merupakan gratifikasi terselubung yang berkaitan dengan jabatannya, meski dikemas sebagai seminar."
      },
      "exp": "Pejabat itu harus menolak undangan seminar tersebut, karena seluruh biayanya ditanggung perusahaan yang sedang ia audit, sehingga undangan itu merupakan gratifikasi terselubung yang berkaitan dengan jabatannya, meski dikemas sebagai seminar.",
      "image": null,
      "boss": null
    },
    {
      "id": 18,
      "code": "SKD2-TWK-18",
      "sec": "TWK",
      "secNo": 18,
      "cat": "Bela Negara",
      "type": "Bela negara non-militer (profesi)",
      "q": "Seorang analis keamanan siber di sebuah bank milik negara mendeteksi serangan siber dari luar negeri yang berupaya mencuri data nasabah dan melumpuhkan layanan perbankan. Penyerang itu menghubunginya dan menawarkan uang agar ia mengabaikan serangan tersebut. Analis itu menolak tawaran tersebut, melaporkannya kepada atasannya, dan bekerja semalaman menutup celah keamanan yang dimanfaatkan penyerang. Tindakan analis itu merupakan bela negara karena…",
      "options": [
        "Menjaga bank tempatnya bekerja saja, tanpa perlu melaporkan serangan itu kepada siapa pun",
        "Ia membela negara hanya karena menolak uang dari penyerang itu",
        "Bela negara hanya berlaku bagi aparat militer, bukan bagi pekerja di perusahaan",
        "Ia cukup melaporkan serangan itu tanpa perlu memperbaiki celah keamanan tersebut",
        "Mengabdikan keahliannya untuk melindungi infrastruktur digital dan data bangsa, termasuk saat ia ditekan dengan uang dan bekerja di luar jam kerja"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — menjaga bank saja tanpa melapor berarti membiarkan serangan berlanjut; melaporkan adalah bagian dari pembelaan itu.",
        "B": "Salah — menolak uang memang benar, tetapi pembelaan negaranya mencakup keseluruhan tindakan: menolak, melapor, dan menutup celah keamanan.",
        "C": "Salah — bela negara dapat dilakukan oleh siapa saja dalam profesinya masing-masing, termasuk pekerja di perusahaan milik negara.",
        "D": "Salah — sekadar melapor tanpa menutup celah keamanan berarti membiarkan serangan yang sama terulang.",
        "E": "Benar — analis itu membela negara dengan mengabdikan keahliannya untuk melindungi infrastruktur digital dan data bangsa, termasuk saat ia ditekan dengan uang dan bekerja di luar jam kerja."
      },
      "exp": "Analis itu membela negara dengan mengabdikan keahliannya untuk melindungi infrastruktur digital dan data bangsa, termasuk saat ia ditekan dengan uang dan bekerja di luar jam kerja.",
      "image": null,
      "boss": null
    },
    {
      "id": 19,
      "code": "SKD2-TWK-19",
      "sec": "TWK",
      "secNo": 19,
      "cat": "Bahasa Indonesia",
      "type": "Ejaan",
      "q": "Perhatikan kalimat: 'Kemarin ia datang kerumah temannya yang tinggal diluar kota dan duduk disamping jendela.' Kesalahan penulisan kata 'ke' dan 'di' dalam kalimat tersebut terdapat pada…",
      "options": [
        "'kerumah', 'diluar', dan 'disamping' — ketiganya seharusnya ditulis terpisah: 'ke rumah', 'di luar', dan 'di samping'",
        "'kerumah' saja — seharusnya 'ke rumah'",
        "'diluar' dan 'disamping' saja — seharusnya 'di luar' dan 'di samping'",
        "Tidak ada kesalahan penulisan kata 'ke' dan 'di' dalam kalimat tersebut",
        "'kerumah' dan 'diluar' saja — seharusnya 'ke rumah' dan 'di luar'"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — kesalahan ada pada kerumah, diluar, dan disamping yang seharusnya ditulis terpisah sebagai ke rumah, di luar, dan di samping, karena ke dan di sebagai kata depan ditulis terpisah dari kata yang mengikutinya.",
        "B": "Salah — kerumah memang salah, tetapi diluar dan disamping juga salah, sehingga jawaban ini tidak lengkap.",
        "C": "Salah — diluar dan disamping memang salah, tetapi kerumah juga salah, sehingga jawaban ini tidak lengkap.",
        "D": "Salah — terdapat tiga kesalahan penulisan kata depan dalam kalimat tersebut.",
        "E": "Salah — kerumah dan diluar memang salah, tetapi disamping juga salah, sehingga jawaban ini tidak lengkap."
      },
      "exp": "Kesalahan ada pada kerumah, diluar, dan disamping yang seharusnya ditulis terpisah sebagai ke rumah, di luar, dan di samping, karena ke dan di sebagai kata depan ditulis terpisah dari kata yang mengikutinya.",
      "image": null,
      "boss": null
    },
    {
      "id": 20,
      "code": "SKD2-TWK-20",
      "sec": "TWK",
      "secNo": 20,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "Pancasila",
      "q": "Seorang pejabat daerah memakai dana desa untuk membangun kantor mewah bagi dirinya sendiri, sementara jalan desa rusak parah dan anak-anak harus berjalan jauh ke sekolah. Sikap pejabat itu terutama bertentangan dengan pengamalan Pancasila sila…",
      "options": [
        "Pertama",
        "Kedua",
        "Ketiga",
        "Kelima",
        "Keempat"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — sila pertama berkaitan dengan Ketuhanan Yang Maha Esa, bukan dengan penggunaan dana desa.",
        "B": "Salah — sila kedua memang menuntut perlakuan yang adil dan beradab, tetapi pelanggaran yang paling menonjol di sini adalah ketidakadilan dalam pembagian dana publik, yaitu sila kelima.",
        "C": "Salah — sila ketiga berkaitan dengan persatuan Indonesia, bukan dengan penggunaan dana desa.",
        "D": "Benar — sikap pejabat itu terutama bertentangan dengan sila kelima Pancasila, karena keadilan sosial menuntut dana desa dipakai untuk kepentingan warga yang membutuhkan, bukan untuk kemewahan pejabat.",
        "E": "Salah — sila keempat berkaitan dengan permusyawaratan, bukan dengan keadilan pembagian dana."
      },
      "exp": "Sikap pejabat itu terutama bertentangan dengan sila kelima Pancasila, karena keadilan sosial menuntut dana desa dipakai untuk kepentingan warga yang membutuhkan, bukan untuk kemewahan pejabat.",
      "image": null,
      "boss": null
    },
    {
      "id": 21,
      "code": "SKD2-TWK-21",
      "sec": "TWK",
      "secNo": 21,
      "cat": "Nasionalisme",
      "type": "Sejarah perjuangan bangsa",
      "q": "Seorang siswa menyusun garis waktu: Kongres Pemuda I pada 30 April–2 Mei 1926, Kongres Pemuda II pada 27–28 Oktober 1928, dan Sumpah Pemuda diikrarkan pada 28 Oktober 1928. Ia menyimpulkan Sumpah Pemuda dirumuskan dalam Kongres Pemuda I karena kongres itulah yang pertama kali menghimpun para pemuda dari berbagai daerah. Kesimpulan itu keliru karena…",
      "options": [
        "Sumpah Pemuda dirumuskan dalam Kongres Pemuda I pada tahun 1926, sedangkan Kongres Pemuda II hanya mengesahkan hasilnya",
        "Sumpah Pemuda diikrarkan dalam Kongres Pemuda II pada 28 Oktober 1928, sedangkan Kongres Pemuda I pada 1926 belum menghasilkan ikrar persatuan",
        "Kongres Pemuda I dan Kongres Pemuda II sama-sama diselenggarakan pada tahun 1928",
        "Sumpah Pemuda dirumuskan oleh Budi Utomo pada tahun 1908, jauh sebelum kedua kongres pemuda itu",
        "Kongres Pemuda II membahas pendirian Budi Utomo, sedangkan Sumpah Pemuda dirumuskan dalam sidang BPUPKI"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — Sumpah Pemuda justru diikrarkan dalam Kongres Pemuda II pada 28 Oktober 1928, bukan dalam Kongres Pemuda I.",
        "B": "Benar — Sumpah Pemuda diikrarkan dalam Kongres Pemuda II pada 28 Oktober 1928; Kongres Pemuda I pada 1926 memang menghimpun pemuda dari berbagai daerah, tetapi belum menghasilkan ikrar persatuan.",
        "C": "Salah — Kongres Pemuda I diselenggarakan pada 1926, sedangkan Kongres Pemuda II pada 1928; keduanya tidak sama-sama pada 1928.",
        "D": "Salah — Budi Utomo berdiri pada 1908 sebagai organisasi pergerakan, bukan perumus Sumpah Pemuda.",
        "E": "Salah — Kongres Pemuda II tidak membahas pendirian Budi Utomo, dan Sumpah Pemuda tidak dirumuskan dalam sidang BPUPKI."
      },
      "exp": "Sumpah Pemuda diikrarkan dalam Kongres Pemuda II pada 28 Oktober 1928; Kongres Pemuda I pada 30 April–2 Mei 1926 memang menghimpun pemuda dari berbagai daerah, tetapi belum menghasilkan ikrar persatuan, sehingga kesimpulan siswa itu keliru.",
      "image": null,
      "boss": null
    },
    {
      "id": 22,
      "code": "SKD2-TWK-22",
      "sec": "TWK",
      "secNo": 22,
      "cat": "Nasionalisme",
      "type": "Studi kasus sikap nasionalis",
      "q": "Seorang guru geografi menemukan buku teks terbitan luar negeri yang dipakai di sebuah sekolah internasional di Indonesia menggambar garis batas negara secara keliru sehingga sebuah pulau kecil Indonesia tampak masuk wilayah negara lain. Buku itu sudah dipakai satu semester. Guru itu mempertimbangkan: memprotes dengan kemarahan di media sosial, mengabaikannya karena buku itu hanya bahan ajar, atau melaporkannya kepada pihak sekolah disertai peta resmi dari Badan Informasi Geospasial dan meminta penerbit memperbaiki isi buku itu. Langkah yang paling mencerminkan nasionalisme adalah…",
      "options": [
        "Melaporkan kesalahan peta itu kepada pihak sekolah disertai peta resmi dari Badan Informasi Geospasial dan meminta penerbit memperbaiki isi buku itu, karena batas wilayah negara harus ditegakkan juga di ruang pendidikan dengan bukti resmi",
        "Memprotes buku itu dengan kemarahan di media sosial agar penerbitnya segera menarik buku itu",
        "Mengabaikan kesalahan itu karena buku teks hanya bahan ajar dan tidak mengubah batas wilayah yang sebenarnya",
        "Menyuruh para siswa menghafal peta yang keliru itu agar nilai ujian mereka tidak turun",
        "Membuat buku tandingan yang menggambar wilayah negara lain sebagai wilayah Indonesia"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — melaporkan kesalahan peta kepada pihak sekolah disertai peta resmi BIG dan meminta penerbit memperbaikinya adalah langkah nasionalis yang tepat sasaran dan berbasis bukti.",
        "B": "Salah — protes dengan kemarahan di media sosial tidak memperbaiki isi buku dan justru merusak martabat pembelaan itu sendiri.",
        "C": "Salah — mengabaikan kesalahan berarti membiarkan generasi muda belajar batas wilayah yang keliru.",
        "D": "Salah — menyuruh siswa menghafal peta yang keliru justru menyebarkan kesalahan itu lebih luas.",
        "E": "Salah — membuat buku tandingan yang mengklaim wilayah negara lain adalah tindakan yang sama kelirunya dan merugikan martabat bangsa."
      },
      "exp": "Guru itu melaporkan kesalahan peta kepada pihak sekolah disertai peta resmi dari Badan Informasi Geospasial dan meminta penerbit memperbaikinya, karena batas wilayah negara harus ditegakkan juga di ruang pendidikan dengan bukti resmi, bukan dengan kemarahan.",
      "image": null,
      "boss": null
    },
    {
      "id": 23,
      "code": "SKD2-TWK-23",
      "sec": "TWK",
      "secNo": 23,
      "cat": "Bela Negara",
      "type": "Nilai dasar bela negara",
      "q": "Seorang pelajar di daerah perbatasan hafal dan menyanyikan lagu Indonesia Raya dengan benar, memahami makna liriknya, dan menolak ajakan temannya menyanyikan lagu kebangsaan negara lain dalam sebuah acara lintas batas. Ia menjelaskan kepada teman-temannya mengapa lagu kebangsaan harus dihormati. Sikap pelajar tersebut merupakan wujud nilai dasar bela negara, yaitu…",
      "options": [
        "Cinta tanah air",
        "Sadar berbangsa dan bernegara",
        "Rela berkorban untuk bangsa dan negara",
        "Setia pada Pancasila sebagai ideologi negara",
        "Kemampuan awal bela negara"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — sikap pelajar itu adalah wujud cinta tanah air, karena ia menghafal dan menyanyikan lagu Indonesia Raya dengan benar, memahami maknanya, dan membela kehormatan lagu kebangsaan saat diajak menyanyikan lagu negara lain.",
        "B": "Salah — sadar berbangsa dan bernegara menekankan kesadaran akan hak dan kewajiban warga negara, sedangkan yang menonjol di sini adalah kecintaan pada lambang tanah air.",
        "C": "Salah — tidak ada pengorbanan pribadi yang menonjol dalam sikap pelajar itu; ia tidak mengorbankan harta, waktu, atau kenyamanan.",
        "D": "Salah — sikap pelajar itu berkaitan dengan lagu kebangsaan sebagai lambang negara, bukan secara khusus dengan kesetiaan pada Pancasila sebagai ideologi.",
        "E": "Salah — menyanyikan lagu kebangsaan bukan keterampilan awal bela negara."
      },
      "exp": "Sikap pelajar itu adalah wujud cinta tanah air, karena ia menghafal dan menyanyikan lagu Indonesia Raya dengan benar, memahami maknanya, dan membela kehormatan lagu kebangsaan saat diajak menyanyikan lagu negara lain.",
      "image": null,
      "boss": null
    },
    {
      "id": 24,
      "code": "SKD2-TWK-24",
      "sec": "TWK",
      "secNo": 24,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "Pancasila",
      "q": "Sebuah perusahaan memecat seorang karyawan semata-mata karena ia memakai hijab, dengan alasan 'citra perusahaan'. Seorang rekan kerja membelanya dan berkata perusahaan wajib menghormati kebebasan beragama karyawan. Sikap perusahaan itu terutama bertentangan dengan pengamalan Pancasila sila…",
      "options": [
        "Kedua",
        "Kelima",
        "Pertama",
        "Ketiga",
        "Keempat"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — sila kedua memang menuntut perlakuan yang adil dan beradab, tetapi pelanggaran yang paling menonjol di sini adalah pembatasan kebebasan beragama, yaitu sila pertama.",
        "B": "Salah — sila kelima berkaitan dengan keadilan sosial, bukan dengan kebebasan beragama karyawan.",
        "C": "Benar — sikap perusahaan itu terutama bertentangan dengan sila pertama Pancasila, karena sila Ketuhanan Yang Maha Esa menjamin kebebasan setiap warga negara untuk beragama dan beribadah menurut agamanya, termasuk memakai hijab.",
        "D": "Salah — sila ketiga berkaitan dengan persatuan Indonesia, bukan dengan kebebasan beragama karyawan.",
        "E": "Salah — sila keempat berkaitan dengan permusyawaratan, bukan dengan kebebasan beragama karyawan."
      },
      "exp": "Sikap perusahaan itu terutama bertentangan dengan sila pertama Pancasila, karena sila Ketuhanan Yang Maha Esa menjamin kebebasan setiap warga negara untuk beragama dan beribadah menurut agamanya, termasuk memakai hijab.",
      "image": null,
      "boss": null
    },
    {
      "id": 25,
      "code": "SKD2-TWK-25",
      "sec": "TWK",
      "secNo": 25,
      "cat": "Bahasa Indonesia",
      "type": "Ejaan",
      "q": "Perhatikan kalimat: 'Para siswa-siswa itu mengulang kembali pelajaran yang sudah mereka pelajari kemarin.' Kalimat yang paling efektif sebagai perbaikan kalimat tersebut adalah…",
      "options": [
        "Para siswa-siswa itu mengulang pelajaran yang sudah mereka pelajari kemarin.",
        "Siswa-siswa itu mengulang kembali pelajaran yang sudah mereka pelajari kemarin.",
        "Para siswa itu mengulang pelajaran yang sudah mereka pelajari kemarin.",
        "Para siswa itu mengulang kembali pelajaran yang sudah mereka pelajari kemarin.",
        "Para siswa-siswa itu mengulang kembali pelajaran yang sudah mereka pelajari kemarin."
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — kalimat ini masih memakai 'para siswa-siswa' yang mubazir karena 'para' sudah menunjukkan jamak.",
        "B": "Salah — kalimat ini masih memakai 'mengulang kembali' yang mubazir karena 'mengulang' sudah mengandung makna 'kembali'.",
        "C": "Benar — kalimat yang paling efektif adalah 'Para siswa itu mengulang pelajaran yang sudah mereka pelajari kemarin', karena 'para' tidak digabung dengan bentuk jamak 'siswa-siswa' dan 'mengulang' sudah mengandung makna 'kembali'.",
        "D": "Salah — kalimat ini masih memakai 'mengulang kembali' yang mubazir.",
        "E": "Salah — kalimat ini adalah kalimat asal yang belum diperbaiki sama sekali."
      },
      "exp": "Kalimat yang paling efektif adalah 'Para siswa itu mengulang pelajaran yang sudah mereka pelajari kemarin', karena 'para' tidak digabung dengan bentuk jamak 'siswa-siswa' dan 'mengulang' sudah mengandung makna 'kembali'.",
      "image": null,
      "boss": null
    },
    {
      "id": 26,
      "code": "SKD2-TWK-26",
      "sec": "TWK",
      "secNo": 26,
      "cat": "Bela Negara",
      "type": "Nilai dasar bela negara",
      "q": "Seorang guru di daerah perbatasan memakai gajinya sendiri untuk membeli bendera Merah Putih, buku pelajaran, dan alat tulis bagi murid-muridnya karena kiriman bantuan pemerintah terlambat berbulan-bulan. Ia juga tetap mengajar lagu-lagu kebangsaan meski ruang kelasnya bocor dan tanpa listrik. Nilai dasar bela negara yang paling tampak dari sikap guru tersebut adalah…",
      "options": [
        "Cinta tanah air",
        "Sadar berbangsa dan bernegara",
        "Rela berkorban untuk bangsa dan negara",
        "Setia pada Pancasila sebagai ideologi negara",
        "Kemampuan awal bela negara"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — cinta tanah air memang ada pada diri guru itu, tetapi yang paling menonjol adalah pengorbanan nyata berupa gaji dan kenyamanannya sendiri.",
        "B": "Salah — sadar berbangsa dan bernegara menekankan kesadaran akan hak dan kewajiban warga negara, sedangkan yang menonjol di sini adalah pengorbanan pribadi.",
        "C": "Benar — sikap guru itu adalah wujud rela berkorban untuk bangsa dan negara, karena ia memakai gajinya sendiri dan tetap mengajar dalam kondisi serba kekurangan demi pendidikan anak-anak di perbatasan.",
        "D": "Salah — sikap guru itu tidak secara khusus menunjukkan kesetiaan pada Pancasila sebagai ideologi negara.",
        "E": "Salah — kemampuan awal bela negara berkaitan dengan kesiapan dan keterampilan membela negara, bukan dengan pengorbanan yang ia lakukan."
      },
      "exp": "Sikap guru itu adalah wujud rela berkorban untuk bangsa dan negara, karena ia memakai gajinya sendiri dan tetap mengajar dalam kondisi serba kekurangan demi pendidikan anak-anak di perbatasan.",
      "image": null,
      "boss": null
    },
    {
      "id": 27,
      "code": "SKD2-TWK-27",
      "sec": "TWK",
      "secNo": 27,
      "cat": "Empat Konsensus Kebangsaan",
      "type": "NKRI",
      "q": "Seorang siswa berpendapat Indonesia adalah negara federal karena provinsi-provinsi memiliki pemerintahan sendiri dan dapat membuat peraturan daerah. Pendapat itu keliru karena…",
      "options": [
        "Indonesia adalah negara kesatuan, sebagaimana ditegaskan Pasal 1 ayat (1) UUD 1945; otonomi daerah berjalan di dalam Negara Kesatuan Republik Indonesia dan daerah tidak memiliki kedaulatan sendiri",
        "Pendapat itu benar: provinsi yang memiliki pemerintahan sendiri berarti Indonesia adalah negara federal",
        "Provinsi-provinsi di Indonesia adalah negara-negara berdaulat yang bergabung secara sukarela",
        "Otonomi daerah berarti daerah boleh membuat undang-undang dasar sendiri",
        "Negara Kesatuan Republik Indonesia berarti tidak boleh ada pemerintahan daerah sama sekali"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — pendapat itu keliru, karena Pasal 1 ayat (1) UUD 1945 menegaskan Indonesia adalah Negara Kesatuan yang berbentuk Republik; otonomi daerah berjalan di dalam NKRI dan daerah tidak memiliki kedaulatan sendiri, sehingga Indonesia bukan negara federal.",
        "B": "Salah — pemerintahan sendiri di tingkat provinsi adalah otonomi daerah, bukan ciri negara federal.",
        "C": "Salah — provinsi-provinsi di Indonesia bukan negara berdaulat; kedaulatan hanya ada pada Negara Kesatuan Republik Indonesia.",
        "D": "Salah — otonomi daerah tidak berarti daerah boleh membuat undang-undang dasar sendiri.",
        "E": "Salah — Negara Kesatuan Republik Indonesia justru mengenal pemerintahan daerah melalui otonomi daerah."
      },
      "exp": "Pendapat itu keliru, karena Pasal 1 ayat (1) UUD 1945 menegaskan Indonesia adalah Negara Kesatuan yang berbentuk Republik; otonomi daerah berjalan di dalam NKRI dan daerah tidak memiliki kedaulatan sendiri, sehingga Indonesia bukan negara federal.",
      "image": null,
      "boss": null
    },
    {
      "id": 28,
      "code": "SKD2-TWK-28",
      "sec": "TWK",
      "secNo": 28,
      "cat": "Nasionalisme",
      "type": "Studi kasus sikap nasionalis",
      "q": "Seorang kepala desa berhadapan dengan investor asing yang hendak membeli hutan adat seluas 50 hektare untuk dijadikan resor. Hutan itu merupakan daerah tangkapan air dan tempat sakral bagi warga. Investor menjanjikan lapangan kerja dan dana besar bagi kas desa, tetapi sebagian warga menolak karena khawatir sumber air mereka kering dan situs adat mereka hilang. Sebagai kepala desa, sikap yang paling mencerminkan nasionalisme adalah…",
      "options": [
        "Menerima tawaran investor itu karena lapangan kerja dan dana besar bagi kas desa lebih penting daripada hutan adat",
        "Menyerahkan keputusan sepenuhnya kepada investor karena investor yang memiliki modal",
        "Menunda keputusan tanpa batas waktu agar tidak berpihak kepada siapa pun",
        "Menolak penjualan hutan adat itu demi menjaga sumber air dan situs adat warga, sambil menawarkan kerja sama lain yang tidak merusak hutan, misalnya ekowisata yang dikelola warga sendiri",
        "Memaksa warga menerima penjualan itu dengan iming-iming ganti rugi"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — lapangan kerja dan dana besar tidak sebanding dengan hilangnya sumber air dan situs adat warga secara permanen.",
        "B": "Salah — menyerahkan keputusan kepada investor berarti melepaskan kewenangan desa atas wilayahnya sendiri.",
        "C": "Salah — menunda tanpa batas waktu adalah sikap menghindar, bukan sikap nasionalis yang melindungi warga.",
        "D": "Benar — menolak penjualan hutan adat demi menjaga sumber air dan situs adat warga, sambil menawarkan kerja sama lain yang tidak merusak hutan, adalah sikap nasionalis yang melindungi kepentingan jangka panjang.",
        "E": "Salah — memaksa warga menerima penjualan dengan iming-iming ganti rugi mengorbankan kepentingan warga demi investor."
      },
      "exp": "Kepala desa menolak penjualan hutan adat demi menjaga sumber air dan situs adat warga, sambil menawarkan kerja sama lain yang tidak merusak hutan, karena nasionalisme mengutamakan kelestarian wilayah dan kesejahteraan rakyat dalam jangka panjang di atas dana besar sesaat.",
      "image": null,
      "boss": null
    },
    {
      "id": 29,
      "code": "SKD2-TWK-29",
      "sec": "TWK",
      "secNo": 29,
      "cat": "Integritas",
      "type": "Studi kasus gratifikasi",
      "q": "Seorang ASN di bagian perizinan baru saja menerbitkan izin usaha bagi sebuah perusahaan. Seminggu kemudian perusahaan itu menghubungi ASN tersebut dan menyampaikan bahwa anak ASN itu 'terpilih' menerima beasiswa penuh dari program CSR perusahaan, tanpa pernah ada pengumuman terbuka tentang program itu. ASN itu mempertimbangkan tawaran tersebut. Sikap yang paling berintegritas adalah…",
      "options": [
        "Menerima beasiswa itu karena penerimanya adalah anaknya, bukan dirinya sendiri",
        "Menolak tawaran itu dan melaporkannya kepada atasan atau KPK, karena pemberi beasiswa adalah perusahaan yang baru saja mengurus izin di bagiannya, sehingga pemberian itu berkaitan dengan jabatannya meski dikemas sebagai CSR dan atas nama anaknya",
        "Menerima beasiswa itu karena program CSR perusahaan memang ditujukan untuk masyarakat umum",
        "Menerima beasiswa itu lalu melaporkannya sebagai penghasilan tambahan dalam laporan tahunan",
        "Menerima beasiswa itu karena izin perusahaan itu sudah terbit dan hasilnya tidak dapat diubah"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — gratifikasi dapat mengalir melalui keluarga; beasiswa untuk anak ASN dari pihak yang berkepentingan tetap berkaitan dengan jabatan ASN itu.",
        "B": "Benar — ASN itu harus menolak tawaran beasiswa dan melaporkannya, karena pemberi beasiswa adalah perusahaan yang baru saja mengurus izin di bagiannya, sehingga pemberian itu berkaitan dengan jabatannya meski dikemas sebagai CSR dan atas nama anaknya.",
        "C": "Salah — program itu tidak pernah diumumkan secara terbuka dan tawaran datang tepat seminggu setelah izin terbit, sehingga bukan CSR untuk masyarakat umum.",
        "D": "Salah — melaporkan sebagai penghasilan tambahan tidak menghapus keterkaitan pemberian itu dengan jabatannya; yang benar adalah menolak dan melaporkan sebagai gratifikasi.",
        "E": "Salah — izin yang sudah terbit tidak membuat pemberian dari pihak yang berkepentingan menjadi halal; keterkaitan dengan jabatan tetap ada."
      },
      "exp": "ASN itu harus menolak tawaran beasiswa dan melaporkannya, karena pemberi beasiswa adalah perusahaan yang baru saja mengurus izin di bagiannya, sehingga pemberian itu berkaitan dengan jabatannya meski dikemas sebagai CSR dan diberikan atas nama anaknya.",
      "image": null,
      "boss": null
    },
    {
      "id": 30,
      "code": "SKD2-TWK-30",
      "sec": "TWK",
      "secNo": 30,
      "cat": "Integritas",
      "type": "Kejujuran dalam jabatan",
      "q": "Seorang kepala sekolah menemukan dokumen akreditasi sekolahnya digelembungkan: jumlah buku perpustakaan dan peralatan laboratorium dilaporkan jauh lebih banyak daripada keadaan sebenarnya. Wakil kepala sekolah berkata, 'Semua sekolah melakukan ini; kalau kita jujur, akreditasi kita turun dan siswa yang dirugikan.' Sikap kepala sekolah yang paling mencerminkan kejujuran dalam jabatan adalah…",
      "options": [
        "Membiarkan data itu karena tujuannya demi akreditasi sekolah dan kepentingan siswa",
        "Memperbaiki sebagian saja data yang mudah diperiksa, sedangkan sisanya dibiarkan",
        "Menunda perbaikan data itu sampai setelah visitasi akreditasi selesai",
        "Melaporkan dan memperbaiki data itu sesuai keadaan sebenarnya, karena kejujuran dalam jabatan tidak dapat ditukar dengan peringkat akreditasi, meski alasannya demi siswa",
        "Menyalahkan wakil kepala sekolah di depan guru-guru, tetapi tetap memakai data yang digelembungkan itu"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — membiarkan data palsu demi akreditasi adalah penyalahgunaan wewenang, meski alasannya demi siswa.",
        "B": "Salah — memperbaiki sebagian saja berarti tetap membiarkan sebagian kebohongan; kejujuran tidak bisa setengah-setengah.",
        "C": "Salah — menunda perbaikan sampai setelah visitasi berarti sengaja memakai data palsu untuk memperoleh peringkat.",
        "D": "Benar — kepala sekolah harus melaporkan dan memperbaiki data itu sesuai keadaan sebenarnya, karena kejujuran dalam jabatan tidak dapat ditukar dengan peringkat akreditasi, meski alasannya demi siswa.",
        "E": "Salah — menyalahkan orang lain sambil tetap memakai data palsu tidak memperbaiki apa pun."
      },
      "exp": "Kepala sekolah harus melaporkan dan memperbaiki data akreditasi sesuai keadaan sebenarnya, karena kejujuran dalam jabatan tidak dapat ditukar dengan peringkat akreditasi, meski alasannya demi siswa.",
      "image": null,
      "boss": null
    },
    {
      "id": 31,
      "code": "SKD2-TIU-01",
      "sec": "TIU",
      "secNo": 1,
      "cat": "Figural",
      "type": "Serial",
      "q": "Amati tiga segitiga berurutan pada gambar. Pada setiap langkah, segitiga berputar 90° searah jarum jam dan warnanya berubah mengikuti urutan putih, abu-abu, hitam, lalu kembali ke putih. Segitiga manakah yang melanjutkan deret ini?",
      "options": [
        "Segitiga menghadap kiri berwarna hitam",
        "Segitiga menghadap kiri berwarna abu-abu",
        "Segitiga menghadap kiri berwarna putih",
        "Segitiga menghadap atas berwarna putih",
        "Segitiga menghadap bawah berwarna putih"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — segitiga menghadap kiri benar, tetapi warna hitam adalah warna pada langkah ketiga; setelah hitam urutannya kembali ke putih.",
        "B": "Salah — segitiga menghadap kiri benar, tetapi warna abu-abu adalah warna pada langkah kedua, bukan warna setelah hitam yang harus kembali ke putih.",
        "C": "Benar — segitiga berputar 90° searah jarum jam setiap langkah (atas → kanan → bawah) dan warnanya berubah mengikuti urutan putih → abu-abu → hitam → putih, sehingga lanjutannya adalah segitiga menghadap kiri berwarna putih.",
        "D": "Salah — warna putih benar, tetapi segitiga menghadap atas adalah arah awal, bukan arah setelah berputar ke bawah lalu ke kiri.",
        "E": "Salah — warna putih benar, tetapi segitiga menghadap bawah adalah arah pada langkah ketiga, bukan lanjutannya yang harus menghadap kiri."
      },
      "exp": "Segitiga berputar 90° searah jarum jam setiap langkah (atas → kanan → bawah) dan warnanya berubah mengikuti urutan putih → abu-abu → hitam → putih, sehingga lanjutannya adalah segitiga menghadap kiri berwarna putih.",
      "image": "figural-images/SKD2-F03.svg",
      "boss": null
    },
    {
      "id": 32,
      "code": "SKD2-TIU-02",
      "sec": "TIU",
      "secNo": 2,
      "cat": "Numerik",
      "type": "Soal Cerita",
      "q": "Seorang pedagang membeli 400 kg gula dengan harga Rp14.000 per kg. Sebanyak 75% gula itu dijual dengan harga Rp17.500 per kg, sedangkan sisanya dijual dengan harga Rp16.000 per kg. Jika biaya transportasi dan karung sebesar Rp300.000, berapa keuntungan total yang diperoleh pedagang tersebut?",
      "options": [
        "Rp850.000",
        "Rp750.000",
        "Rp1.050.000",
        "Rp650.000",
        "Rp950.000"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — Rp850.000 berarti modal dihitung Rp6.000.000, padahal modal total Rp5.900.000 termasuk biaya Rp300.000, sehingga untungnya Rp950.000.",
        "B": "Salah — Rp750.000 berarti modal dihitung Rp6.100.000, padahal modal total Rp5.900.000, sehingga untungnya Rp950.000.",
        "C": "Salah — Rp1.050.000 berarti modal dihitung Rp5.800.000, padahal modal total Rp5.900.000 termasuk biaya Rp300.000, sehingga untungnya Rp950.000.",
        "D": "Salah — Rp650.000 berarti modal dihitung Rp6.200.000, padahal modal total Rp5.900.000, sehingga untungnya Rp950.000.",
        "E": "Benar — modal total Rp5.900.000 (termasuk biaya Rp300.000), sedangkan hasil penjualan 300 kg × Rp17.500 + 100 kg × Rp16.000 = Rp6.850.000, sehingga keuntungannya Rp950.000."
      },
      "exp": "Modal total Rp5.900.000 (termasuk biaya Rp300.000), sedangkan hasil penjualan 300 kg × Rp17.500 + 100 kg × Rp16.000 = Rp6.850.000, sehingga keuntungannya Rp950.000.",
      "image": null,
      "boss": null
    },
    {
      "id": 33,
      "code": "SKD2-TIU-03",
      "sec": "TIU",
      "secNo": 3,
      "cat": "Numerik",
      "type": "Perbandingan Kuantitatif",
      "q": "Diketahui P = (3/4 × 1.200) + (20% × 1.500) dan Q = 60% dari 2.000. Manakah pernyataan berikut yang benar?",
      "options": [
        "Hubungan antara P dan Q tidak dapat ditentukan",
        "Nilai Q lebih besar dari nilai P",
        "Nilai P lebih besar dari nilai Q",
        "Nilai P sama dengan dua kali nilai Q",
        "Nilai P sama dengan nilai Q"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — hubungan P dan Q dapat ditentukan karena keduanya dapat dihitung: P = 1.200 dan Q = 1.200.",
        "B": "Salah — Q tidak lebih besar dari P, karena Q = 1.200 sama dengan P = 1.200.",
        "C": "Salah — P tidak lebih besar dari Q, karena P = 1.200 sama dengan Q = 1.200.",
        "D": "Salah — P bukan dua kali Q, karena P = 1.200 dan Q = 1.200, bukan 2.400.",
        "E": "Benar — P = (3/4 × 1.200) + (20% × 1.500) = 900 + 300 = 1.200 dan Q = 60% × 2.000 = 1.200, sehingga nilai P sama dengan nilai Q."
      },
      "exp": "P = (3/4 × 1.200) + (20% × 1.500) = 900 + 300 = 1.200 dan Q = 60% × 2.000 = 1.200, sehingga nilai P sama dengan nilai Q.",
      "image": null,
      "boss": null
    },
    {
      "id": 34,
      "code": "SKD2-TIU-04",
      "sec": "TIU",
      "secNo": 4,
      "cat": "Verbal",
      "type": "Analitis",
      "q": "Enam siswa — Andi, Budi, Candra, Dina, Eko, dan Fitri — antre membeli tiket, satu per satu. Syaratnya: (1) Budi antre tepat di depan Candra. (2) Dina antre setelah Andi, tetapi tidak langsung setelah Andi. (3) Eko tidak antre pertama maupun terakhir. (4) Fitri antre tepat sebelum Eko. (5) Andi tidak antre terakhir. Urutan antre berikut yang memenuhi semua syarat adalah…",
      "options": [
        "Budi, Candra, Andi, Dina, Fitri, Eko",
        "Andi, Dina, Fitri, Eko, Budi, Candra",
        "Andi, Fitri, Eko, Budi, Candra, Dina",
        "Andi, Fitri, Budi, Candra, Eko, Dina",
        "Eko, Fitri, Andi, Budi, Candra, Dina"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — urutan Budi, Candra, Andi, Dina, Fitri, Eko melanggar syarat (2) karena Dina antre langsung setelah Andi, dan melanggar syarat (3) karena Eko antre terakhir.",
        "B": "Salah — urutan Andi, Dina, Fitri, Eko, Budi, Candra melanggar syarat (2) karena Dina antre langsung setelah Andi.",
        "C": "Benar — urutan Andi, Fitri, Eko, Budi, Candra, Dina memenuhi semua syarat: Budi tepat di depan Candra, Dina antre setelah Andi tetapi tidak langsung setelahnya, Eko tidak pertama maupun terakhir, Fitri tepat sebelum Eko, dan Andi tidak antre terakhir.",
        "D": "Salah — urutan Andi, Fitri, Budi, Candra, Eko, Dina melanggar syarat (4) karena Fitri tidak antre tepat sebelum Eko.",
        "E": "Salah — urutan Eko, Fitri, Andi, Budi, Candra, Dina melanggar syarat (3) karena Eko antre pertama, dan melanggar syarat (4) karena Fitri tidak antre tepat sebelum Eko."
      },
      "exp": "Urutan Andi, Fitri, Eko, Budi, Candra, Dina memenuhi semua syarat: Budi tepat di depan Candra, Dina antre setelah Andi tetapi tidak langsung setelahnya, Eko tidak pertama maupun terakhir, Fitri tepat sebelum Eko, dan Andi tidak antre terakhir.",
      "image": null,
      "boss": null
    },
    {
      "id": 35,
      "code": "SKD2-TIU-05",
      "sec": "TIU",
      "secNo": 5,
      "cat": "Figural",
      "type": "Penalaran Matriks",
      "q": "Perhatikan matriks 3 × 3 pada gambar berikut. Bentuk bangun ditentukan oleh barisnya, sedangkan jumlah titik pada setiap baris mengikuti pola tertentu. Bangun manakah yang mengisi kotak bertanda tanya?",
      "options": [
        "Segitiga berisi 6 titik",
        "Segitiga berisi 8 titik",
        "Segitiga berisi 7 titik",
        "Persegi berisi 7 titik",
        "Lingkaran berisi 7 titik"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — segitiga benar bentuknya, tetapi 6 titik tidak mengikuti pola jumlah titik pada baris ketiga (3 + 4 = 7, bukan 6).",
        "B": "Salah — segitiga benar bentuknya, tetapi 8 titik tidak mengikuti pola jumlah titik pada baris ketiga (3 + 4 = 7, bukan 8).",
        "C": "Benar — pada setiap baris, jumlah titik pada kotak ketiga sama dengan jumlah titik pada dua kotak sebelumnya (baris 1: 1 + 2 = 3; baris 2: 2 + 3 = 5), dan baris ketiga berisi segitiga, sehingga kotak yang hilang adalah segitiga berisi 7 titik (3 + 4).",
        "D": "Salah — 7 titik benar, tetapi persegi adalah bentuk baris kedua, sedangkan baris ketiga berisi segitiga.",
        "E": "Salah — 7 titik benar, tetapi lingkaran adalah bentuk baris pertama, sedangkan baris ketiga berisi segitiga."
      },
      "exp": "Pada setiap baris, jumlah titik pada kotak ketiga sama dengan jumlah titik pada dua kotak sebelumnya (baris 1: 1 + 2 = 3; baris 2: 2 + 3 = 5), dan baris ketiga berisi segitiga, sehingga kotak yang hilang adalah segitiga berisi 7 titik (3 + 4).",
      "image": "figural-images/SKD2-F08.svg",
      "boss": null
    },
    {
      "id": 36,
      "code": "SKD2-TIU-06",
      "sec": "TIU",
      "secNo": 6,
      "cat": "Figural",
      "type": "Analogi Gambar",
      "q": "Perhatikan hubungan antara dua bangun pertama pada gambar. Bangun manakah yang memiliki hubungan yang sama dengan bangun ketiga?",
      "options": [
        "Segitiga berisi 2 titik",
        "Segitiga berisi 4 titik",
        "Segitiga berisi 3 titik",
        "Segiempat berisi 4 titik",
        "Segilima berisi 4 titik"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — segitiga benar, tetapi 2 titik adalah jumlah awal pada bangun ketiga, bukan hasil setelah bertambah dua menjadi 4.",
        "B": "Benar — pada pasangan pertama sisi bangun berkurang satu (segi enam → segilima) dan jumlah titik bertambah dua (1 → 3), sehingga segiempat berisi 2 titik berubah menjadi segitiga berisi 4 titik.",
        "C": "Salah — segitiga benar, tetapi 3 titik adalah jumlah hasil pada pasangan pertama, bukan hasil dari 2 titik yang bertambah dua menjadi 4.",
        "D": "Salah — 4 titik benar, tetapi segiempat adalah bangun ketiga yang belum diubah, bukan hasil setelah sisinya berkurang satu.",
        "E": "Salah — 4 titik benar, tetapi segilima adalah hasil pada pasangan pertama, bukan hasil dari segiempat yang sisinya berkurang satu menjadi segitiga."
      },
      "exp": "Pada pasangan pertama sisi bangun berkurang satu (segi enam → segilima) dan jumlah titik bertambah dua (1 → 3), sehingga segiempat berisi 2 titik berubah menjadi segitiga berisi 4 titik.",
      "image": "figural-images/SKD2-F07.svg",
      "boss": null
    },
    {
      "id": 37,
      "code": "SKD2-TIU-07",
      "sec": "TIU",
      "secNo": 7,
      "cat": "Verbal",
      "type": "Silogisme",
      "q": "Premis 1: Semua anggota tim audit adalah pegawai bersertifikat. Premis 2: Tidak ada pegawai bersertifikat yang boleh menerima hadiah dari pihak yang diaudit. Premis 3: Sebagian anggota tim audit bertugas di lapangan. Kesimpulan yang paling tepat adalah…",
      "options": [
        "Semua anggota tim audit bertugas di lapangan",
        "Sebagian pegawai bersertifikat bukan anggota tim audit",
        "Tidak ada anggota tim audit yang bertugas di lapangan",
        "Semua pegawai bersertifikat bertugas di lapangan",
        "Sebagian anggota tim audit tidak boleh menerima hadiah dari pihak yang diaudit"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — premis hanya menyatakan sebagian anggota tim audit bertugas di lapangan, bukan semua anggota tim audit.",
        "B": "Salah — 'sebagian pegawai bersertifikat bukan anggota tim audit' tidak terbukti; bisa saja seluruh pegawai bersertifikat adalah anggota tim audit.",
        "C": "Salah — bertentangan dengan premis 3 yang menyatakan sebagian anggota tim audit bertugas di lapangan.",
        "D": "Salah — premis tidak menyatakan semua pegawai bersertifikat bertugas di lapangan; yang bertugas di lapangan hanyalah sebagian anggota tim audit.",
        "E": "Benar — semua anggota tim audit adalah pegawai bersertifikat, dan tidak ada pegawai bersertifikat yang boleh menerima hadiah dari pihak yang diaudit, sehingga sebagian anggota tim audit tidak boleh menerima hadiah dari pihak yang diaudit."
      },
      "exp": "Semua anggota tim audit adalah pegawai bersertifikat, dan tidak ada pegawai bersertifikat yang boleh menerima hadiah dari pihak yang diaudit, sehingga sebagian anggota tim audit tidak boleh menerima hadiah dari pihak yang diaudit.",
      "image": null,
      "boss": null
    },
    {
      "id": 38,
      "code": "SKD2-TIU-08",
      "sec": "TIU",
      "secNo": 8,
      "cat": "Numerik",
      "type": "Berhitung",
      "q": "Nilai dari 2⁹ − 4⁴ + (6³ ÷ 36) × 5 adalah…",
      "options": [
        "276",
        "296",
        "286",
        "306",
        "266"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — 276 lebih kecil 10 dari hasil benar 286; hitungan yang benar adalah 512 − 256 + 30.",
        "B": "Salah — 296 lebih besar 10 dari hasil benar 286; hitungan yang benar adalah 512 − 256 + 30.",
        "C": "Benar — 2⁹ = 512, 4⁴ = 256, dan (6³ ÷ 36) × 5 = 30, sehingga 512 − 256 + 30 = 286.",
        "D": "Salah — 306 lebih besar 20 dari hasil benar 286; hitungan yang benar adalah 512 − 256 + 30.",
        "E": "Salah — 266 lebih kecil 20 dari hasil benar 286; hitungan yang benar adalah 512 − 256 + 30."
      },
      "exp": "2⁹ = 512, 4⁴ = 256, dan (6³ ÷ 36) × 5 = 30, sehingga 512 − 256 + 30 = 286.",
      "image": null,
      "boss": null
    },
    {
      "id": 39,
      "code": "SKD2-TIU-09",
      "sec": "TIU",
      "secNo": 9,
      "cat": "Numerik",
      "type": "Soal Cerita",
      "q": "Usia ibu 5 tahun yang lalu adalah 4 kali usia anak 5 tahun yang lalu. Tiga tahun yang akan datang, jumlah usia ibu dan anak adalah 56 tahun. Berapa usia anak sekarang?",
      "options": [
        "11 tahun",
        "13 tahun",
        "15 tahun",
        "12 tahun",
        "14 tahun"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — usia anak 11 tahun berarti 5 tahun lalu 6 dan ibu 24, sehingga jumlah usia 3 tahun lagi menjadi 46, bukan 56.",
        "B": "Benar — misal usia anak sekarang x, maka usia ibu sekarang 4x − 15 (dari kondisi 5 tahun lalu), dan jumlah usia mereka 3 tahun lagi 56 berarti x + (4x − 15) = 50, sehingga x = 13 tahun.",
        "C": "Salah — usia anak 15 tahun berarti 5 tahun lalu 10 dan ibu 40, sehingga jumlah usia 3 tahun lagi menjadi 66, bukan 56.",
        "D": "Salah — usia anak 12 tahun berarti 5 tahun lalu 7 dan ibu 28, sehingga jumlah usia 3 tahun lagi menjadi 51, bukan 56.",
        "E": "Salah — usia anak 14 tahun berarti 5 tahun lalu 9 dan ibu 36, sehingga jumlah usia 3 tahun lagi menjadi 61, bukan 56."
      },
      "exp": "Misal usia anak sekarang x, maka usia ibu sekarang 4x − 15 (dari kondisi 5 tahun lalu), dan jumlah usia mereka 3 tahun lagi 56 berarti x + (4x − 15) = 50, sehingga x = 13 tahun.",
      "image": null,
      "boss": null
    },
    {
      "id": 40,
      "code": "SKD2-TIU-10",
      "sec": "TIU",
      "secNo": 10,
      "cat": "Verbal",
      "type": "Analitis",
      "q": "Dari delapan calon — Andi, Budi, Citra, Dina, Eko, Fajar, Gita, dan Hadi — akan dipilih lima orang untuk membentuk sebuah tim. Syaratnya: (1) Jika Andi terpilih, Citra tidak terpilih. (2) Dina terpilih hanya jika Eko terpilih. (3) Fajar dan Gita tidak boleh berada dalam tim yang sama. (4) Hadi harus terpilih. (5) Budi terpilih hanya jika Hadi terpilih. Tim berikut yang memenuhi semua syarat adalah…",
      "options": [
        "Andi, Dina, Eko, Hadi, Budi",
        "Andi, Citra, Eko, Hadi, Budi",
        "Dina, Fajar, Gita, Hadi, Budi",
        "Citra, Eko, Fajar, Gita, Hadi",
        "Andi, Dina, Fajar, Gita, Budi"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — tim Andi, Dina, Eko, Hadi, dan Budi memenuhi semua syarat: Andi terpilih tanpa Citra, Dina terpilih bersama Eko, Fajar dan Gita tidak berada dalam tim yang sama, Hadi terpilih, dan Budi terpilih bersama Hadi.",
        "B": "Salah — tim Andi, Citra, Eko, Hadi, Budi melanggar syarat (1) karena Andi terpilih bersama Citra.",
        "C": "Salah — tim Dina, Fajar, Gita, Hadi, Budi melanggar syarat (2) karena Dina terpilih tanpa Eko, dan melanggar syarat (3) karena Fajar dan Gita berada dalam tim yang sama.",
        "D": "Salah — tim Citra, Eko, Fajar, Gita, Hadi melanggar syarat (3) karena Fajar dan Gita berada dalam tim yang sama.",
        "E": "Salah — tim Andi, Dina, Fajar, Gita, Budi melanggar syarat (2) karena Dina terpilih tanpa Eko, dan melanggar syarat (4) karena Hadi tidak terpilih."
      },
      "exp": "Tim Andi, Dina, Eko, Hadi, dan Budi memenuhi semua syarat: Andi terpilih tanpa Citra, Dina terpilih bersama Eko, Fajar dan Gita tidak berada dalam tim yang sama, Hadi terpilih, dan Budi terpilih bersama Hadi.",
      "image": null,
      "boss": null
    },
    {
      "id": 41,
      "code": "SKD2-TIU-11",
      "sec": "TIU",
      "secNo": 11,
      "cat": "Figural",
      "type": "Analogi Gambar",
      "q": "Gambar pertama berubah menjadi gambar kedua dengan aturan tertentu. Terapkan aturan yang sama pada gambar ketiga. Bangun manakah yang tepat untuk kotak bertanda tanya?",
      "options": [
        "Segi enam hitam berisi 2 titik",
        "Segi enam putih berisi 3 titik",
        "Segi enam hitam berisi 4 titik",
        "Segi lima hitam berisi 3 titik",
        "Segi enam hitam berisi 3 titik"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — segi enam hitam benar, tetapi 2 titik adalah jumlah awal pada pasangan pertama, bukan jumlah yang tetap 3 pada pasangan kedua.",
        "B": "Salah — segi enam berisi 3 titik benar, tetapi warnanya harus berbalik menjadi hitam seperti pada pasangan pertama, bukan tetap putih.",
        "C": "Salah — segi enam hitam benar, tetapi 4 titik tidak mengikuti aturan jumlah titik yang tetap (3 titik pada bangun ketiga harus tetap 3).",
        "D": "Salah — warna hitam dan 3 titik benar, tetapi segi lima adalah bangun ketiga yang belum diubah, bukan hasil setelah sisinya bertambah satu.",
        "E": "Benar — pada pasangan pertama sisi bangun bertambah satu (segitiga → segiempat) dan warnanya berbalik (putih → hitam), sedangkan jumlah titiknya tetap 2, sehingga segilima putih berisi 3 titik berubah menjadi segi enam hitam berisi 3 titik."
      },
      "exp": "Pada pasangan pertama sisi bangun bertambah satu (segitiga → segiempat) dan warnanya berbalik (putih → hitam), sedangkan jumlah titiknya tetap 2, sehingga segilima putih berisi 3 titik berubah menjadi segi enam hitam berisi 3 titik.",
      "image": "figural-images/SKD2-F05.svg",
      "boss": null
    },
    {
      "id": 42,
      "code": "SKD2-TIU-12",
      "sec": "TIU",
      "secNo": 12,
      "cat": "Figural",
      "type": "Serial",
      "q": "Amati tiga bangun berurutan pada gambar. Pada setiap langkah, bangun memperoleh satu sisi tambahan dan jumlah titik di dalamnya menjadi dua kali lipat. Bangun manakah yang melanjutkan deret ini?",
      "options": [
        "Segi enam dengan 8 titik di dalamnya",
        "Segi enam dengan 4 titik di dalamnya",
        "Segi enam dengan 6 titik di dalamnya",
        "Segi lima dengan 8 titik di dalamnya",
        "Segi tujuh dengan 8 titik di dalamnya"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — setiap langkah sisi bangun bertambah satu (segitiga → segiempat → segilima) dan jumlah titik menjadi dua kali lipat (1 → 2 → 4), sehingga lanjutannya adalah segi enam dengan 8 titik.",
        "B": "Salah — segi enam benar, tetapi 4 titik adalah jumlah pada langkah ketiga, bukan hasil setelah jumlah titik dilipatgandakan menjadi 8.",
        "C": "Salah — segi enam benar, tetapi 6 titik tidak mengikuti pola jumlah titik yang menjadi dua kali lipat (4 → 8, bukan 6).",
        "D": "Salah — 8 titik benar, tetapi segi lima adalah bangun pada langkah ketiga, bukan lanjutannya yang harus bersisi enam.",
        "E": "Salah — 8 titik benar, tetapi segi tujuh berarti sisi bertambah dua dari segilima, padahal aturannya bertambah satu menjadi segi enam."
      },
      "exp": "Setiap langkah sisi bangun bertambah satu (segitiga → segiempat → segilima) dan jumlah titik menjadi dua kali lipat (1 → 2 → 4), sehingga lanjutannya adalah segi enam dengan 8 titik.",
      "image": "figural-images/SKD2-F01.svg",
      "boss": null
    },
    {
      "id": 43,
      "code": "SKD2-TIU-13",
      "sec": "TIU",
      "secNo": 13,
      "cat": "Figural",
      "type": "Analogi Gambar",
      "q": "Pada gambar berikut, bangun pertama berubah menjadi bangun kedua; bangun ketiga harus berubah dengan cara yang sama. Bangun manakah yang tepat untuk kotak bertanda tanya?",
      "options": [
        "Anak panah ke kiri dengan 6 titik",
        "Anak panah ke kiri dengan 3 titik",
        "Anak panah ke kanan dengan 6 titik",
        "Anak panah ke kiri dengan 2 titik",
        "Anak panah ke bawah dengan 6 titik"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — aturannya adalah anak panah berputar 180° (atas → bawah) dan jumlah titik menjadi dua kali lipat (1 → 2), sehingga anak panah ke kanan dengan 3 titik berubah menjadi anak panah ke kiri dengan 6 titik.",
        "B": "Salah — anak panah ke kiri benar, tetapi 3 titik adalah jumlah awal, bukan hasil setelah jumlah titik dilipatgandakan menjadi 6.",
        "C": "Salah — 6 titik benar, tetapi anak panah ke kanan adalah arah awal pada bangun ketiga, bukan hasil setelah berputar 180° ke kiri.",
        "D": "Salah — anak panah ke kiri benar, tetapi 2 titik adalah jumlah hasil pada pasangan pertama, bukan hasil dari 3 titik yang dilipatgandakan menjadi 6.",
        "E": "Salah — 6 titik benar, tetapi anak panah ke bawah adalah arah hasil pada pasangan pertama, bukan hasil putaran 180° dari arah kanan yang harus ke kiri."
      },
      "exp": "Aturannya adalah anak panah berputar 180° (atas → bawah) dan jumlah titik menjadi dua kali lipat (1 → 2), sehingga anak panah ke kanan dengan 3 titik berubah menjadi anak panah ke kiri dengan 6 titik.",
      "image": "figural-images/SKD2-F06.svg",
      "boss": null
    },
    {
      "id": 44,
      "code": "SKD2-TIU-14",
      "sec": "TIU",
      "secNo": 14,
      "cat": "Verbal",
      "type": "Analitis",
      "q": "Enam pelari — Arman, Bimo, Candra, Dimas, Eko, dan Fajar — menyelesaikan lomba lari dengan urutan finis yang berbeda-beda. Diketahui: (1) Arman finis sebelum Bimo, tetapi setelah Candra. (2) Dimas finis tepat setelah Bimo. (3) Eko finis di antara Candra dan Arman. (4) Fajar finis setelah Dimas. (5) Eko bukan yang finis pertama. Siapakah yang finis di posisi ketiga?",
      "options": [
        "Bimo",
        "Candra",
        "Eko",
        "Arman",
        "Dimas"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — Bimo finis di posisi keempat, bukan ketiga; urutannya Candra, Eko, Arman, Bimo, Dimas, Fajar.",
        "B": "Salah — Candra finis pertama, karena Arman finis setelah Candra dan Eko berada di antara keduanya.",
        "C": "Salah — Eko finis kedua, di antara Candra dan Arman, bukan di posisi ketiga.",
        "D": "Benar — urutan finisnya adalah Candra, Eko, Arman, Bimo, Dimas, Fajar, karena Eko berada di antara Candra dan Arman, Arman finis sebelum Bimo, Dimas tepat setelah Bimo, dan Fajar setelah Dimas, sehingga posisi ketiga adalah Arman.",
        "E": "Salah — Dimas finis kelima, tepat setelah Bimo, bukan di posisi ketiga."
      },
      "exp": "Urutan finisnya adalah Candra, Eko, Arman, Bimo, Dimas, Fajar, karena Eko berada di antara Candra dan Arman, Arman finis sebelum Bimo, Dimas tepat setelah Bimo, dan Fajar setelah Dimas, sehingga posisi ketiga adalah Arman.",
      "image": null,
      "boss": null
    },
    {
      "id": 45,
      "code": "SKD2-TIU-15",
      "sec": "TIU",
      "secNo": 15,
      "cat": "Numerik",
      "type": "Perbandingan Kuantitatif",
      "q": "Diketahui P adalah banyaknya bilangan kelipatan 9 antara 50 dan 150, sedangkan Q adalah banyaknya bilangan kelipatan 7 antara 50 dan 150. Manakah pernyataan berikut yang benar?",
      "options": [
        "Nilai P sama dengan nilai Q",
        "Nilai P lebih besar dari nilai Q",
        "Nilai P sama dengan dua kali nilai Q",
        "Nilai P lebih kecil dari nilai Q",
        "Nilai Q sama dengan dua kali nilai P"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — P tidak sama dengan Q, karena kelipatan 9 ada 11 sedangkan kelipatan 7 ada 14.",
        "B": "Salah — P tidak lebih besar dari Q, karena P = 11 lebih kecil dari Q = 14.",
        "C": "Salah — P bukan dua kali Q, karena P = 11 dan Q = 14, bukan 28.",
        "D": "Benar — kelipatan 9 antara 50 dan 150 ada 11 (54, 63, …, 144), sedangkan kelipatan 7 ada 14 (56, 63, …, 147), sehingga P lebih kecil dari Q.",
        "E": "Salah — Q bukan dua kali P, karena Q = 14 lebih kecil dari dua kali P, yaitu 22."
      },
      "exp": "Kelipatan 9 antara 50 dan 150 ada 11 (54, 63, …, 144), sedangkan kelipatan 7 ada 14 (56, 63, …, 147), sehingga P lebih kecil dari Q.",
      "image": null,
      "boss": null
    },
    {
      "id": 46,
      "code": "SKD2-TIU-16",
      "sec": "TIU",
      "secNo": 16,
      "cat": "Numerik",
      "type": "Soal Cerita",
      "q": "Sebuah kolam berkapasitas 12.000 liter diisi oleh dua keran. Keran A mengisi 150 liter per menit, sedangkan keran B mengisi 100 liter per menit. Kedua keran dibuka bersama selama 20 menit, lalu keran A ditutup dan keran B melanjutkan pengisian sendirian. Berapa total waktu yang diperlukan hingga kolam penuh?",
      "options": [
        "80 menit",
        "85 menit",
        "90 menit",
        "95 menit",
        "100 menit"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — 80 menit berarti keran B hanya bekerja 60 menit setelah 20 menit bersama, mengisi 6.000 liter, padahal sisanya 7.000 liter.",
        "B": "Salah — 85 menit berarti keran B hanya bekerja 65 menit, mengisi 6.500 liter, padahal sisanya 7.000 liter.",
        "C": "Benar — kedua keran bersama mengisi 250 liter/menit × 20 menit = 5.000 liter, sisa 7.000 liter diisi keran B sendiri selama 70 menit, sehingga total waktunya 90 menit.",
        "D": "Salah — 95 menit berarti keran B bekerja 75 menit, mengisi 7.500 liter, melebihi sisa 7.000 liter yang dibutuhkan.",
        "E": "Salah — 100 menit berarti keran B bekerja 80 menit, mengisi 8.000 liter, melebihi sisa 7.000 liter yang dibutuhkan."
      },
      "exp": "Kedua keran bersama mengisi 250 liter/menit × 20 menit = 5.000 liter, sisa 7.000 liter diisi keran B sendiri selama 70 menit, sehingga total waktunya 90 menit.",
      "image": null,
      "boss": null
    },
    {
      "id": 47,
      "code": "SKD2-TIU-17",
      "sec": "TIU",
      "secNo": 17,
      "cat": "Numerik",
      "type": "Perbandingan Kuantitatif",
      "q": "Diketahui P = √1.296 + 18² dan Q = 25² − √625. Manakah pernyataan berikut yang benar?",
      "options": [
        "Nilai Q lebih besar dari nilai P",
        "Nilai P lebih besar dari nilai Q",
        "Nilai P sama dengan nilai Q",
        "Nilai P dua kali nilai Q",
        "Hubungan antara P dan Q tidak dapat ditentukan"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — P = √1.296 + 18² = 36 + 324 = 360 dan Q = 25² − √625 = 625 − 25 = 600, sehingga nilai Q lebih besar dari nilai P.",
        "B": "Salah — P tidak lebih besar dari Q, karena P = 360 lebih kecil dari Q = 600.",
        "C": "Salah — P tidak sama dengan Q, karena P = 360 dan Q = 600.",
        "D": "Salah — P bukan dua kali Q, karena P = 360 sedangkan dua kali Q adalah 1.200.",
        "E": "Salah — hubungan P dan Q dapat ditentukan karena keduanya dapat dihitung: P = 360 dan Q = 600."
      },
      "exp": "P = √1.296 + 18² = 36 + 324 = 360 dan Q = 25² − √625 = 625 − 25 = 600, sehingga nilai Q lebih besar dari nilai P.",
      "image": null,
      "boss": null
    },
    {
      "id": 48,
      "code": "SKD2-TIU-18",
      "sec": "TIU",
      "secNo": 18,
      "cat": "Numerik",
      "type": "Berhitung",
      "q": "Nilai dari √2.025 + 3/8 × 1.664 − 12,5% × 1.152 adalah…",
      "options": [
        "515",
        "525",
        "535",
        "545",
        "505"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — 515 lebih kecil 10 dari hasil benar 525; hitungan yang benar adalah 45 + 624 − 144.",
        "B": "Benar — √2.025 = 45, 3/8 × 1.664 = 624, dan 12,5% × 1.152 = 144, sehingga 45 + 624 − 144 = 525.",
        "C": "Salah — 535 lebih besar 10 dari hasil benar 525; hitungan yang benar adalah 45 + 624 − 144.",
        "D": "Salah — 545 lebih besar 20 dari hasil benar 525; hitungan yang benar adalah 45 + 624 − 144.",
        "E": "Salah — 505 lebih kecil 20 dari hasil benar 525; hitungan yang benar adalah 45 + 624 − 144."
      },
      "exp": "√2.025 = 45, 3/8 × 1.664 = 624, dan 12,5% × 1.152 = 144, sehingga 45 + 624 − 144 = 525.",
      "image": null,
      "boss": null
    },
    {
      "id": 49,
      "code": "SKD2-TIU-19",
      "sec": "TIU",
      "secNo": 19,
      "cat": "Verbal",
      "type": "Penalaran Induktif",
      "q": "Perhatikan fakta berikut. (1) Sebuah survei terhadap 200 pelanggan sebuah kedai kopi di pusat kota menemukan 85% pelanggan menyatakan puas dengan rasa kopinya. (2) Survei yang sama di dua cabang kedai itu di kawasan perkantoran juga menemukan tingkat kepuasan di atas 80%. (3) Namun, seluruh responden survei adalah pelanggan yang datang langsung ke kedai, bukan pelanggan yang memesan melalui layanan antar. Kesimpulan yang paling mungkin benar adalah…",
      "options": [
        "Semua pelanggan kedai kopi itu, termasuk yang memesan antar, pasti puas dengan rasa kopinya",
        "Layanan antar kedai kopi itu pasti mengecewakan pelanggannya",
        "Rasa kopi adalah satu-satunya alasan pelanggan datang ke kedai itu",
        "Sebagian besar pelanggan yang datang langsung ke kedai kopi itu cenderung puas dengan rasa kopinya",
        "Kedai kopi itu pasti lebih baik daripada semua kedai kopi lain di kota itu"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — survei hanya meneliti pelanggan yang datang langsung ke kedai, sehingga tidak dapat disimpulkan semua pelanggan termasuk yang memesan antar pasti puas.",
        "B": "Salah — tidak ada data tentang pelanggan layanan antar; survei tidak meneliti mereka sama sekali.",
        "C": "Salah — rasa kopi hanya terbukti berkaitan dengan kepuasan pelanggan yang datang langsung, bukan satu-satunya alasan mereka datang.",
        "D": "Benar — survei di tiga lokasi menemukan lebih dari 80% pelanggan yang datang langsung menyatakan puas, tetapi karena respondennya hanya pelanggan yang datang langsung, kesimpulan yang paling mungkin hanya berlaku untuk kelompok itu.",
        "E": "Salah — survei tidak membandingkan kedai itu dengan kedai kopi lain, sehingga tidak dapat disimpulkan kedai itu lebih baik daripada semua kedai lain."
      },
      "exp": "Survei di tiga lokasi menemukan lebih dari 80% pelanggan yang datang langsung menyatakan puas dengan rasa kopi, tetapi karena respondennya hanya pelanggan yang datang langsung, kesimpulan yang paling mungkin hanya berlaku untuk kelompok itu.",
      "image": null,
      "boss": null
    },
    {
      "id": 50,
      "code": "SKD2-TIU-20",
      "sec": "TIU",
      "secNo": 20,
      "cat": "Verbal",
      "type": "Penalaran Induktif",
      "q": "Tiga sekolah — M, N, dan O — memakai kurikulum dan jumlah guru yang sama. Sekolah M dan N menerapkan les tambahan sore hari, sedangkan sekolah O tidak. Selama satu semester, nilai rata-rata ujian di sekolah M dan N naik dari 68 menjadi 79, sedangkan di sekolah O tetap sekitar 68. Namun, pada periode yang sama sekolah M dan N juga membagikan modul latihan soal gratis kepada siswanya, sedangkan sekolah O tidak. Kesimpulan yang paling didukung oleh data tersebut adalah…",
      "options": [
        "Les tambahan sore hari menyebabkan kenaikan nilai rata-rata ujian",
        "Modul latihan soal gratis menyebabkan kenaikan nilai rata-rata ujian",
        "Semua sekolah yang menerapkan les tambahan pasti menaikkan nilai rata-ratanya hingga 79",
        "Jumlah guru adalah penyebab utama perbedaan nilai rata-rata antarsekolah",
        "Sekolah yang menerapkan les tambahan sore hari cenderung memiliki nilai rata-rata ujian yang lebih tinggi"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — les tambahan tidak terbukti menyebabkan kenaikan nilai, karena sekolah M dan N juga membagikan modul latihan soal gratis.",
        "B": "Salah — modul gratis juga tidak terbukti menjadi penyebabnya, karena sekolah M dan N sekaligus menerapkan les tambahan sore hari.",
        "C": "Salah — data tidak membuktikan semua sekolah yang menerapkan les tambahan pasti menaikkan nilai rata-ratanya hingga 79.",
        "D": "Salah — jumlah guru sama di ketiga sekolah, sehingga bukan penyebab perbedaan nilai rata-rata antarsekolah.",
        "E": "Benar — data hanya menunjukkan sekolah M dan N yang menerapkan les tambahan memiliki nilai rata-rata lebih tinggi, tetapi karena keduanya juga membagikan modul gratis, penyebabnya tidak dapat dipastikan, sehingga yang didukung data hanyalah kecenderungan, bukan sebab-akibat."
      },
      "exp": "Data hanya menunjukkan sekolah M dan N yang menerapkan les tambahan memiliki nilai rata-rata lebih tinggi, tetapi karena keduanya juga membagikan modul latihan soal gratis, penyebabnya tidak dapat dipastikan, sehingga kesimpulan yang paling didukung adalah kecenderungan, bukan sebab-akibat.",
      "image": null,
      "boss": null
    },
    {
      "id": 51,
      "code": "SKD2-TIU-21",
      "sec": "TIU",
      "secNo": 21,
      "cat": "Figural",
      "type": "Serial",
      "q": "Amati tiga kelompok bangun kecil berurutan pada gambar. Pada setiap langkah, banyaknya bangun bertambah dua dan bentuknya bergantian antara lingkaran dan persegi. Kelompok bangun manakah yang melanjutkan deret ini?",
      "options": [
        "7 lingkaran kecil",
        "5 persegi kecil",
        "9 persegi kecil",
        "7 persegi kecil",
        "6 persegi kecil"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — 7 bangun benar jumlahnya, tetapi bentuknya harus bergantian menjadi persegi, bukan lingkaran.",
        "B": "Salah — persegi benar bentuknya, tetapi 5 bangun adalah jumlah pada langkah ketiga, bukan lanjutannya yang harus 7 bangun.",
        "C": "Salah — persegi benar bentuknya, tetapi 9 bangun berarti jumlah bertambah empat dari langkah ketiga, padahal aturannya bertambah dua menjadi 7.",
        "D": "Benar — banyaknya bangun bertambah dua setiap langkah (1 → 3 → 5) dan bentuknya bergantian lingkaran–persegi, sehingga lanjutannya adalah 7 persegi kecil.",
        "E": "Salah — persegi benar bentuknya, tetapi 6 bangun tidak mengikuti pola jumlah yang bertambah dua (5 → 7, bukan 6)."
      },
      "exp": "Banyaknya bangun bertambah dua setiap langkah (1 → 3 → 5) dan bentuknya bergantian lingkaran–persegi, sehingga lanjutannya adalah 7 persegi kecil.",
      "image": "figural-images/SKD2-F04.svg",
      "boss": null
    },
    {
      "id": 52,
      "code": "SKD2-TIU-22",
      "sec": "TIU",
      "secNo": 22,
      "cat": "Verbal",
      "type": "Silogisme",
      "q": "Premis 1: Jika sebuah berkas dinyatakan lengkap, maka berkas itu telah diverifikasi petugas. Premis 2: Jika sebuah berkas telah diverifikasi petugas, maka berkas itu dapat diproses. Premis 3: Sebagian berkas pengajuan bulan ini tidak dapat diproses. Kesimpulan yang paling tepat adalah…",
      "options": [
        "Semua berkas pengajuan bulan ini tidak dinyatakan lengkap",
        "Sebagian berkas pengajuan bulan ini tidak dinyatakan lengkap",
        "Sebagian berkas pengajuan bulan ini telah diverifikasi petugas",
        "Semua berkas pengajuan bulan ini dapat diproses",
        "Tidak dapat disimpulkan apa pun tentang berkas pengajuan bulan ini"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — hanya sebagian berkas yang diketahui tidak dapat diproses, jadi tidak dapat disimpulkan semua berkas tidak dinyatakan lengkap.",
        "B": "Benar — dengan modus tollens berantai, berkas yang lengkap pasti terverifikasi dan dapat diproses, sehingga sebagian berkas yang tidak dapat diproses berarti sebagian berkas pengajuan bulan ini tidak dinyatakan lengkap.",
        "C": "Salah — sebagian berkas yang tidak dapat diproses justru belum tentu terverifikasi; yang diketahui hanya sebagian berkas tidak dapat diproses.",
        "D": "Salah — bertentangan dengan premis 3 yang menyatakan sebagian berkas pengajuan bulan ini tidak dapat diproses.",
        "E": "Salah — kesimpulan dapat ditarik dengan modus tollens berantai dari sebagian berkas yang tidak dapat diproses."
      },
      "exp": "Dengan modus tollens berantai, berkas yang lengkap pasti terverifikasi dan dapat diproses, sehingga sebagian berkas yang tidak dapat diproses berarti sebagian berkas pengajuan bulan ini tidak dinyatakan lengkap.",
      "image": null,
      "boss": null
    },
    {
      "id": 53,
      "code": "SKD2-TIU-23",
      "sec": "TIU",
      "secNo": 23,
      "cat": "Verbal",
      "type": "Silogisme",
      "q": "Premis 1: Semua analis data adalah pengguna aplikasi statistik. Premis 2: Sebagian pengguna aplikasi statistik menyusun laporan bulanan. Premis 3: Semua yang menyusun laporan bulanan wajib menyerahkan arsip laporannya. Kesimpulan yang paling tepat adalah…",
      "options": [
        "Sebagian pengguna aplikasi statistik wajib menyerahkan arsip laporannya",
        "Sebagian analis data menyusun laporan bulanan",
        "Semua analis data wajib menyerahkan arsip laporannya",
        "Semua yang menyusun laporan bulanan adalah analis data",
        "Tidak ada pengguna aplikasi statistik yang menyusun laporan bulanan"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — sebagian pengguna aplikasi statistik menyusun laporan bulanan, dan semua yang menyusun laporan bulanan wajib menyerahkan arsip laporannya, sehingga sebagian pengguna aplikasi statistik wajib menyerahkan arsip laporannya.",
        "B": "Salah — sebagian pengguna aplikasi statistik menyusun laporan bulanan tidak menjamin sebagian analis data termasuk di dalamnya; analis belum tentu bagian dari sebagian itu.",
        "C": "Salah — semua analis data wajib menyerahkan arsip tidak terbukti, karena kewajiban arsip hanya berlaku bagi yang menyusun laporan bulanan, dan tidak semua analis menyusun laporan bulanan.",
        "D": "Salah — premis tidak menyatakan semua penyusun laporan bulanan adalah analis data; arahnya hanya dari analis data ke pengguna aplikasi statistik.",
        "E": "Salah — bertentangan dengan premis 2 yang menyatakan sebagian pengguna aplikasi statistik menyusun laporan bulanan."
      },
      "exp": "Sebagian pengguna aplikasi statistik menyusun laporan bulanan, dan semua yang menyusun laporan bulanan wajib menyerahkan arsip laporannya, sehingga sebagian pengguna aplikasi statistik wajib menyerahkan arsip laporannya.",
      "image": null,
      "boss": null
    },
    {
      "id": 54,
      "code": "SKD2-TIU-24",
      "sec": "TIU",
      "secNo": 24,
      "cat": "Numerik",
      "type": "Berhitung",
      "q": "Sebuah toko menaikkan harga sebuah jam tangan dari Rp900.000 sebesar 20%, kemudian dua minggu setelahnya menurunkan harga tersebut sebesar 25%. Harga akhir jam tangan tersebut adalah…",
      "options": [
        "Rp810.000",
        "Rp900.000",
        "Rp864.000",
        "Rp1.080.000",
        "Rp855.000"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — harga naik 20% menjadi Rp1.080.000, lalu turun 25% dari harga baru itu menjadi Rp810.000.",
        "B": "Salah — Rp900.000 adalah harga awal; setelah naik 20% lalu turun 25% dari harga baru, harganya menjadi Rp810.000.",
        "C": "Salah — Rp864.000 adalah 80% dari Rp1.080.000, padahal penurunannya 25% sehingga harganya 75% dari Rp1.080.000, yaitu Rp810.000.",
        "D": "Salah — Rp1.080.000 hanya harga setelah naik 20%, sebelum diturunkan 25% menjadi Rp810.000.",
        "E": "Salah — Rp855.000 berarti harga turun bersih 5% dari harga awal, padahal naik 20% lalu turun 25% dari harga baru menghasilkan Rp810.000."
      },
      "exp": "Harga naik 20% menjadi Rp1.080.000, lalu turun 25% dari harga baru itu menjadi Rp810.000.",
      "image": null,
      "boss": null
    },
    {
      "id": 55,
      "code": "SKD2-TIU-25",
      "sec": "TIU",
      "secNo": 25,
      "cat": "Numerik",
      "type": "Deret Angka",
      "q": "Perhatikan deret angka berikut: 2, 6, 5, 15, 14, 42, 41, … Bilangan selanjutnya adalah…",
      "options": [
        "120",
        "123",
        "126",
        "121",
        "125"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — 120 adalah 41 × 3 − 3, padahal polanya dikali 3 setelah langkah kurang 1, sehingga hasilnya 123.",
        "B": "Benar — deret ini berpola dikali 3 lalu dikurangi 1 secara bergantian (2, 6, 5, 15, 14, 42, 41), sehingga suku berikutnya adalah 41 × 3 = 123.",
        "C": "Salah — 126 adalah 42 × 3, padahal suku sebelumnya 41 dan polanya dikali 3, sehingga hasilnya 123.",
        "D": "Salah — 121 adalah 41 × 3 − 2, padahal polanya dikali 3, sehingga hasilnya 123.",
        "E": "Salah — 125 adalah 41 × 3 + 2, padahal polanya dikali 3, sehingga hasilnya 123."
      },
      "exp": "Deret ini berpola dikali 3 lalu dikurangi 1 secara bergantian (2, 6, 5, 15, 14, 42, 41), sehingga suku berikutnya adalah 41 × 3 = 123.",
      "image": null,
      "boss": null
    },
    {
      "id": 56,
      "code": "SKD2-TIU-26",
      "sec": "TIU",
      "secNo": 26,
      "cat": "Numerik",
      "type": "Deret Angka",
      "q": "Perhatikan deret angka berikut: 4, 9, 8, 18, 16, 36, 32, … Bilangan selanjutnya adalah…",
      "options": [
        "64",
        "68",
        "70",
        "72",
        "76"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — 64 adalah suku berikutnya pada barisan posisi ganjil (32 × 2), padahal suku yang ditanyakan berada pada posisi genap, yaitu 36 × 2 = 72.",
        "B": "Salah — 68 adalah 36 × 2 − 4, padahal pola barisan posisi genap adalah dikali 2, sehingga hasilnya 72.",
        "C": "Salah — 70 adalah 36 × 2 − 2, padahal pola barisan posisi genap adalah dikali 2, sehingga hasilnya 72.",
        "D": "Benar — deret ini terdiri dari dua barisan berselang-seling: posisi ganjil 4, 8, 16, 32 dikali 2, dan posisi genap 9, 18, 36 dikali 2, sehingga suku berikutnya (posisi genap) adalah 36 × 2 = 72.",
        "E": "Salah — 76 adalah 36 × 2 + 4, padahal pola barisan posisi genap adalah dikali 2, sehingga hasilnya 72."
      },
      "exp": "Deret ini terdiri dari dua barisan berselang-seling: posisi ganjil 4, 8, 16, 32 dikali 2, dan posisi genap 9, 18, 36 dikali 2, sehingga suku berikutnya (posisi genap) adalah 36 × 2 = 72.",
      "image": null,
      "boss": null
    },
    {
      "id": 57,
      "code": "SKD2-TIU-27",
      "sec": "TIU",
      "secNo": 27,
      "cat": "Numerik",
      "type": "Deret Angka",
      "q": "Perhatikan deret angka berikut: 3, 8, 15, 24, 35, 48, … Bilangan selanjutnya adalah…",
      "options": [
        "60",
        "61",
        "63",
        "65",
        "66"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — 60 adalah 48 + 12, padahal selisih berikutnya adalah 15, sehingga hasilnya 63.",
        "B": "Salah — 61 adalah 48 + 13, padahal selisih berikutnya adalah 15, sehingga hasilnya 63.",
        "C": "Benar — selisih deret 5, 7, 9, 11, 13 bertambah 2 setiap langkah, sehingga selisih berikutnya 15 dan bilangan selanjutnya 48 + 15 = 63.",
        "D": "Salah — 65 adalah 48 + 17, padahal selisih berikutnya adalah 15, sehingga hasilnya 63.",
        "E": "Salah — 66 adalah 48 + 18, padahal selisih berikutnya adalah 15, sehingga hasilnya 63."
      },
      "exp": "Selisih deret 5, 7, 9, 11, 13 bertambah 2 setiap langkah, sehingga selisih berikutnya 15 dan bilangan selanjutnya 48 + 15 = 63.",
      "image": null,
      "boss": null
    },
    {
      "id": 58,
      "code": "SKD2-TIU-28",
      "sec": "TIU",
      "secNo": 28,
      "cat": "Verbal",
      "type": "Penalaran Induktif",
      "q": "Jumlah pengunjung sebuah perpustakaan daerah tercatat sebagai berikut: Januari 1.280 pengunjung, Februari 1.600 pengunjung, Maret 2.000 pengunjung, dan April 2.500 pengunjung. Jika pola yang sama berlanjut, prediksi jumlah pengunjung pada bulan Mei yang paling masuk akal adalah…",
      "options": [
        "3.125 pengunjung",
        "3.000 pengunjung",
        "2.750 pengunjung",
        "3.500 pengunjung",
        "2.875 pengunjung"
      ],
      "k": "A",
      "expOpts": {
        "A": "Benar — pengunjung naik dengan pola dikali 1,25 setiap bulan (1.280 → 1.600 → 2.000 → 2.500), sehingga prediksi Mei adalah 2.500 × 1,25 = 3.125 pengunjung.",
        "B": "Salah — 3.000 adalah 2.500 ditambah 500, padahal polanya dikali 1,25, bukan ditambah selisih terakhir.",
        "C": "Salah — 2.750 adalah 2.500 ditambah 250, padahal polanya dikali 1,25 yang menghasilkan 3.125.",
        "D": "Salah — 3.500 adalah 2.500 ditambah 1.000, padahal polanya dikali 1,25 yang menghasilkan 3.125.",
        "E": "Salah — 2.875 adalah 2.500 ditambah 375, padahal polanya dikali 1,25 yang menghasilkan 3.125."
      },
      "exp": "Pengunjung naik dengan pola dikali 1,25 setiap bulan (1.280 → 1.600 → 2.000 → 2.500), sehingga prediksi Mei adalah 2.500 × 1,25 = 3.125 pengunjung.",
      "image": null,
      "boss": null
    },
    {
      "id": 59,
      "code": "SKD2-TIU-29",
      "sec": "TIU",
      "secNo": 29,
      "cat": "Verbal",
      "type": "Silogisme",
      "q": "Premis 1: Semua kurator arsip adalah pegawai tetap. Premis 2: Semua pegawai tetap mengikuti diklat tahunan. Premis 3: Tidak ada pegawai tetap yang merangkap sebagai konsultan luar. Kesimpulan yang paling tepat adalah…",
      "options": [
        "Semua konsultan luar adalah kurator arsip",
        "Sebagian pegawai tetap bukan kurator arsip",
        "Tidak ada kurator arsip yang merangkap sebagai konsultan luar",
        "Semua kurator arsip adalah konsultan luar",
        "Tidak dapat disimpulkan apa pun tentang kurator arsip"
      ],
      "k": "C",
      "expOpts": {
        "A": "Salah — premis tidak menyatakan konsultan luar adalah kurator arsip; yang dinyatakan justru kurator arsip adalah pegawai tetap yang tidak merangkap sebagai konsultan luar.",
        "B": "Salah — 'sebagian pegawai tetap bukan kurator arsip' tidak terbukti; bisa saja seluruh pegawai tetap adalah kurator arsip.",
        "C": "Benar — semua kurator arsip adalah pegawai tetap, dan tidak ada pegawai tetap yang merangkap sebagai konsultan luar, sehingga tidak ada kurator arsip yang merangkap sebagai konsultan luar.",
        "D": "Salah — bertentangan dengan premis 3: semua kurator arsip adalah pegawai tetap dan tidak ada pegawai tetap yang merangkap sebagai konsultan luar.",
        "E": "Salah — kesimpulan dapat ditarik dari premis 1 dan 3."
      },
      "exp": "Semua kurator arsip adalah pegawai tetap, dan tidak ada pegawai tetap yang merangkap sebagai konsultan luar, sehingga tidak ada kurator arsip yang merangkap sebagai konsultan luar.",
      "image": null,
      "boss": null
    },
    {
      "id": 60,
      "code": "SKD2-TIU-30",
      "sec": "TIU",
      "secNo": 30,
      "cat": "Figural",
      "type": "Penalaran Matriks",
      "q": "Amati matriks 3 × 3 pada gambar. Bentuk bangun ditentukan oleh kolomnya, sedangkan banyaknya bangun menjadi dua kali lipat dari atas ke bawah pada setiap kolom. Bangun manakah yang melengkapi kotak kosong di sudut kanan bawah?",
      "options": [
        "4 lingkaran kecil",
        "4 segitiga kecil",
        "2 persegi kecil",
        "8 persegi kecil",
        "4 persegi kecil"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — 4 bangun benar jumlahnya, tetapi lingkaran adalah bentuk kolom pertama, sedangkan kolom ketiga berisi persegi.",
        "B": "Salah — 4 bangun benar jumlahnya, tetapi segitiga adalah bentuk kolom kedua, sedangkan kolom ketiga berisi persegi.",
        "C": "Salah — persegi benar bentuknya, tetapi 2 bangun adalah jumlah pada baris kedua, bukan lanjutannya yang harus 4 bangun.",
        "D": "Salah — persegi benar bentuknya, tetapi 8 bangun berarti jumlah dilipatgandakan dua kali dari baris kedua, padahal aturannya satu kali lipat menjadi 4.",
        "E": "Benar — pada setiap kolom banyaknya bangun menjadi dua kali lipat dari atas ke bawah (1 → 2 → 4), dan kolom ketiga berisi persegi, sehingga kotak yang hilang adalah 4 persegi kecil."
      },
      "exp": "Pada setiap kolom banyaknya bangun menjadi dua kali lipat dari atas ke bawah (1 → 2 → 4), dan kolom ketiga berisi persegi, sehingga kotak yang hilang adalah 4 persegi kecil.",
      "image": "figural-images/SKD2-F10.svg",
      "boss": null
    },
    {
      "id": 61,
      "code": "SKD2-TIU-31",
      "sec": "TIU",
      "secNo": 31,
      "cat": "Verbal",
      "type": "Silogisme",
      "q": "Premis 1: Sebagian dosen tamu adalah peneliti senior. Premis 2: Sebagian peneliti senior menulis buku ajar. Premis 3: Tidak ada peneliti senior yang mengajar di kelas malam. Kesimpulan yang paling tepat adalah…",
      "options": [
        "Sebagian dosen tamu menulis buku ajar",
        "Semua peneliti senior menulis buku ajar",
        "Sebagian dosen tamu mengajar di kelas malam",
        "Tidak dapat disimpulkan apakah ada dosen tamu yang menulis buku ajar",
        "Tidak ada dosen tamu yang menulis buku ajar"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — sebagian dosen tamu adalah peneliti senior dan sebagian peneliti senior menulis buku ajar tidak menjamin sebagian dosen tamu menulis buku ajar.",
        "B": "Salah — premis hanya menyatakan sebagian peneliti senior menulis buku ajar, bukan semua peneliti senior.",
        "C": "Salah — sebagian dosen tamu mengajar di kelas malam tidak dapat disimpulkan; dosen tamu yang merupakan peneliti senior justru tidak mengajar di kelas malam, dan tidak ada informasi tentang dosen tamu lainnya.",
        "D": "Benar — dua premis sebagian tidak menghasilkan kesimpulan yang pasti, karena irisan antara dosen tamu dan penulis buku ajar melalui peneliti senior bisa ada atau tidak ada.",
        "E": "Salah — tidak ada dosen tamu yang menulis buku ajar tidak terbukti; irisannya dengan penulis buku ajar bisa saja ada."
      },
      "exp": "Dua premis sebagian tidak menghasilkan kesimpulan yang pasti, karena irisan antara dosen tamu dan penulis buku ajar melalui peneliti senior bisa ada atau tidak ada, sehingga tidak dapat disimpulkan apakah ada dosen tamu yang menulis buku ajar.",
      "image": null,
      "boss": null
    },
    {
      "id": 62,
      "code": "SKD2-TIU-32",
      "sec": "TIU",
      "secNo": 32,
      "cat": "Numerik",
      "type": "Berhitung",
      "q": "Hasil dari 15% × 4.800 + 2/5 × 1.750 − 13² adalah…",
      "options": [
        "1.271",
        "1.231",
        "1.261",
        "1.241",
        "1.251"
      ],
      "k": "E",
      "expOpts": {
        "A": "Salah — 1.271 lebih besar 20 dari hasil benar 1.251; hitungan yang benar adalah 720 + 700 − 169.",
        "B": "Salah — 1.231 lebih kecil 20 dari hasil benar 1.251; hitungan yang benar adalah 720 + 700 − 169.",
        "C": "Salah — 1.261 lebih besar 10 dari hasil benar 1.251; hitungan yang benar adalah 720 + 700 − 169.",
        "D": "Salah — 1.241 lebih kecil 10 dari hasil benar 1.251; hitungan yang benar adalah 720 + 700 − 169.",
        "E": "Benar — 15% × 4.800 = 720, 2/5 × 1.750 = 700, dan 13² = 169, sehingga 720 + 700 − 169 = 1.251."
      },
      "exp": "15% × 4.800 = 720, 2/5 × 1.750 = 700, dan 13² = 169, sehingga 720 + 700 − 169 = 1.251.",
      "image": null,
      "boss": null
    },
    {
      "id": 63,
      "code": "SKD2-TIU-33",
      "sec": "TIU",
      "secNo": 33,
      "cat": "Figural",
      "type": "Serial",
      "q": "Amati tiga lingkaran berurutan pada gambar. Pada setiap langkah, anak panah di dalamnya berputar 45° searah jarum jam dan jumlah titik di dalamnya bertambah satu. Lingkaran manakah yang melanjutkan deret ini?",
      "options": [
        "Lingkaran dengan anak panah ke tenggara dan 3 titik",
        "Lingkaran dengan anak panah ke tenggara dan 4 titik",
        "Lingkaran dengan anak panah ke timur dan 4 titik",
        "Lingkaran dengan anak panah ke selatan dan 4 titik",
        "Lingkaran dengan anak panah ke timur laut dan 4 titik"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — anak panah ke tenggara benar, tetapi 3 titik adalah jumlah pada langkah ketiga, bukan lanjutannya yang harus 4 titik.",
        "B": "Benar — anak panah berputar 45° searah jarum jam setiap langkah (atas → timur laut → timur) dan jumlah titik bertambah satu (1 → 2 → 3), sehingga lanjutannya adalah lingkaran dengan anak panah ke tenggara dan 4 titik.",
        "C": "Salah — 4 titik benar, tetapi anak panah ke timur adalah arah pada langkah ketiga, bukan arah setelah berputar 45° lagi ke tenggara.",
        "D": "Salah — 4 titik benar, tetapi anak panah ke selatan berarti berputar 90° dari timur, padahal aturannya berputar 45° menjadi tenggara.",
        "E": "Salah — 4 titik benar, tetapi anak panah ke timur laut adalah arah pada langkah kedua, bukan arah setelah berputar ke timur lalu ke tenggara."
      },
      "exp": "Anak panah berputar 45° searah jarum jam setiap langkah (atas → timur laut → timur) dan jumlah titik bertambah satu (1 → 2 → 3), sehingga lanjutannya adalah lingkaran dengan anak panah ke tenggara dan 4 titik.",
      "image": "figural-images/SKD2-F02.svg",
      "boss": null
    },
    {
      "id": 64,
      "code": "SKD2-TIU-34",
      "sec": "TIU",
      "secNo": 34,
      "cat": "Figural",
      "type": "Penalaran Matriks",
      "q": "Amati matriks 3 × 3 pada gambar. Di setiap baris maupun kolom, bentuk dan warna bangun masing-masing muncul tepat satu kali, dan jumlah titik bertambah satu dari kiri ke kanan pada setiap baris. Bangun manakah yang mengisi kotak bertanda tanya?",
      "options": [
        "Persegi putih berisi 4 titik",
        "Persegi putih berisi 3 titik",
        "Lingkaran putih berisi 5 titik",
        "Persegi putih berisi 5 titik",
        "Persegi hitam berisi 5 titik"
      ],
      "k": "D",
      "expOpts": {
        "A": "Salah — persegi putih benar, tetapi 4 titik adalah jumlah pada kotak kedua baris ketiga, bukan lanjutannya yang harus 5 titik.",
        "B": "Salah — persegi putih benar, tetapi 3 titik adalah jumlah pada kotak pertama baris ketiga, bukan lanjutannya yang harus 5 titik.",
        "C": "Salah — 5 titik benar, tetapi lingkaran sudah muncul pada baris dan kolom itu; bentuk yang belum muncul adalah persegi.",
        "D": "Benar — pada setiap baris dan kolom, bentuk (lingkaran, persegi, segitiga) dan warna (putih, abu-abu, hitam) masing-masing muncul tepat satu kali, sehingga kotak yang hilang adalah persegi putih; jumlah titik bertambah satu dari kiri ke kanan (baris 3: 3 → 4 → 5), sehingga kotak itu berisi 5 titik.",
        "E": "Salah — persegi berisi 5 titik benar, tetapi warna hitam sudah muncul pada baris dan kolom itu; warna yang belum muncul adalah putih."
      },
      "exp": "Pada setiap baris dan kolom, bentuk (lingkaran, persegi, segitiga) dan warna (putih, abu-abu, hitam) masing-masing muncul tepat satu kali, sehingga kotak yang hilang adalah persegi putih; jumlah titik bertambah satu dari kiri ke kanan (baris 3: 3 → 4 → 5), sehingga kotak itu berisi 5 titik.",
      "image": "figural-images/SKD2-F09.svg",
      "boss": null
    },
    {
      "id": 65,
      "code": "SKD2-TIU-35",
      "sec": "TIU",
      "secNo": 35,
      "cat": "Verbal",
      "type": "Penalaran Induktif",
      "q": "Perhatikan fakta berikut. (1) Di lima kabupaten yang disurvei, desa yang mengadakan posyandu setiap bulan mencatat angka stunting lebih rendah daripada desa sejenis yang posyandunya tidak rutin. (2) Di kabupaten keenam, sebuah desa yang mulai mengadakan posyandu bulanan mencatat penurunan angka stunting dalam satu tahun. (3) Namun, di satu desa yang posyandunya rutin, angka stunting tetap tinggi karena sebagian besar keluarga tidak membawa balitanya ke posyandu. Kesimpulan yang paling mungkin benar adalah…",
      "options": [
        "Posyandu bulanan pasti menurunkan angka stunting di setiap desa",
        "Mengadakan posyandu bulanan cenderung menurunkan angka stunting, terutama bila keluarga benar-benar memanfaatkan posyandu itu",
        "Semua desa tanpa posyandu rutin pasti memiliki angka stunting tinggi",
        "Posyandu sama sekali tidak berpengaruh terhadap angka stunting",
        "Posyandu bulanan adalah satu-satunya cara menurunkan angka stunting"
      ],
      "k": "B",
      "expOpts": {
        "A": "Salah — 'pasti di setiap desa' terlalu kuat; fakta (3) menunjukkan ada desa yang posyandunya rutin tetapi angka stuntingnya tetap tinggi.",
        "B": "Benar — data dari enam kabupaten menunjukkan pola yang sama, dan fakta (3) menunjukkan pemanfaatan posyandu oleh keluarga ikut menentukan, sehingga kesimpulan yang paling mungkin adalah posyandu bulanan cenderung menurunkan angka stunting, terutama bila keluarga benar-benar memanfaatkannya.",
        "C": "Salah — tidak ada data bahwa semua desa tanpa posyandu rutin pasti memiliki angka stunting tinggi; hanya angka stuntingnya lebih tinggi daripada desa sejenis yang posyandunya rutin.",
        "D": "Salah — data justru menunjukkan posyandu berkaitan dengan angka stunting yang lebih rendah, bukan tidak berpengaruh sama sekali.",
        "E": "Salah — posyandu hanya terbukti berkaitan dengan angka stunting yang lebih rendah, bukan satu-satunya cara menurunkannya."
      },
      "exp": "Data dari enam kabupaten menunjukkan pola yang sama, dan desa yang posyandunya rutin tetapi warganya tidak datang ke posyandu tetap tinggi angka stuntingnya, sehingga kesimpulan yang paling mungkin adalah posyandu bulanan cenderung menurunkan angka stunting, terutama bila keluarga benar-benar memanfaatkannya.",
      "image": null,
      "boss": null
    },
    {
      "id": 66,
      "code": "SKD2-TKP-01",
      "sec": "TKP",
      "secNo": 1,
      "cat": "Profesionalisme",
      "type": "Komitmen, deadline & prioritas",
      "q": "Pimpinan meminta laporan evaluasi program selesai sore ini, sementara di saat yang sama antrean warga di loket Anda membludak karena sistem sempat mati pagi tadi. Rekan satu-satunya di loket sedang izin, dan pimpinan tidak bisa dihubungi untuk meminta perpanjangan waktu. Sikap Anda adalah…",
      "options": [
        "Meninggalkan loket dan mengerjakan laporan itu karena perintah pimpinan lebih penting.",
        "Tetap melayani warga dan mengabaikan laporan itu tanpa kabar apa pun.",
        "Mengerjakan laporan itu sambil melayani warga secara asal-asalan agar keduanya selesai.",
        "Melayani warga yang sudah antre dengan prioritas pada yang paling mendesak, menyusun laporan itu dengan data yang sudah tersedia, memberi tahu pimpinan begitu bisa dihubungi bahwa laporan akan menyusul dengan penjelasan keterlambatannya, dan mencatat kejadian itu.",
        "Melayani warga dan menyusun laporan dengan data yang tersedia, tetapi tidak memberi tahu pimpinan tentang keterlambatan laporan itu."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 2 — meninggalkan loket dan mengerjakan laporan itu karena perintah pimpinan lebih penting memang menyelesaikan laporan, tetapi warga yang sudah antre lama ditinggalkan tanpa pelayanan.",
        "B": "Skor 1 — tetap melayani warga dan mengabaikan laporan itu tanpa kabar apa pun membuat pimpinan menunggu laporan tanpa penjelasan.",
        "C": "Skor 3 — mengerjakan laporan itu sambil melayani warga secara asal-asalan agar keduanya selesai memang membuat keduanya terlihat selesai, tetapi kualitas laporan dan pelayanan sama-sama buruk.",
        "D": "Skor 5 — melayani warga yang sudah antre dengan prioritas pada yang paling mendesak, menyusun laporan itu dengan data yang sudah tersedia, memberi tahu pimpinan begitu bisa dihubungi bahwa laporan akan menyusul dengan penjelasan keterlambatannya, dan mencatat kejadian itu.",
        "E": "Skor 4 — melayani warga dan menyusun laporan dengan data yang tersedia itu baik, tetapi tanpa memberi tahu pimpinan tentang keterlambatan laporan itu pimpinan tidak tahu laporan akan menyusul."
      },
      "exp": "Jawaban terbaik adalah melayani warga yang sudah antre dengan prioritas pada yang paling mendesak, menyusun laporan dengan data yang sudah tersedia, memberi tahu pimpinan begitu bisa dihubungi bahwa laporan akan menyusul dengan penjelasan keterlambatannya, dan mencatat kejadian itu. Dua tenggat yang bertabrakan diselesaikan dengan prioritas yang jelas dan komunikasi yang jujur, bukan dengan meninggalkan salah satunya tanpa kabar.",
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
      "id": 67,
      "code": "SKD2-TKP-02",
      "sec": "TKP",
      "secNo": 2,
      "cat": "Jejaring Kerja",
      "type": "Diskusi & perbedaan gagasan dalam tim",
      "q": "Dinas tempat Anda bekerja mengadakan rapat persiapan acara hari besar di mana seluruh pegawai kantor menghadiri rapat tersebut dan diminta untuk memberikan pendapat. Ketika sesi penyampaian pendapat, rekan Anda memberikan sebuah ide yang sangat bagus dan semua hadirin terlihat setuju dengan ide yang dikemukakan. Namun Anda merasa ada kejanggalan dan terdapat poin yang tidak sesuai dengan esensi dari acara. Akhirnya pemimpin rapat setuju untuk tidak mengadaptasi ide rekan Anda, karena setuju dengan pendapat Anda. Rekan Anda merasa bahwa Anda berusaha untuk menjatuhkannya di hadapan orang lain dan merasa tersinggung karena Anda. Bagaimana Anda menyikapi situasi ini?",
      "options": [
        "Meminta maaf karena diinstruksikan oleh rekan Anda yang lain, supaya koordinasi acara dapat berjalan dengan baik.",
        "Meminta maaf dengan tulus kepada rekan Anda yang tersinggung karena pendapat Anda.",
        "Meminta maaf dan memperbaiki hubungan dengan menjelaskan bahwa tidak ada maksud untuk menyinggungnya, murni berpendapat saja.",
        "Anda tidak merasa perlu minta maaf karena hal tersebut merupakan fenomena biasa.",
        "Membatalkan pendapat Anda dan memohon kepada pemimpin rapat mengabaikan pendapat Anda karena tidak ingin merusak hubungan sesama rekan kerja."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 3 — meminta maaf karena diinstruksikan rekan lain memang meredakan suasana, tetapi permintaan maaf itu tidak tulus dan tidak menjelaskan maksud Anda yang sebenarnya.",
        "B": "Skor 4 — meminta maaf dengan tulus kepada rekan yang tersinggung itu baik, tetapi tanpa menjelaskan bahwa Anda murni berpendapat ia bisa tetap mengira Anda sengaja menjatuhkannya.",
        "C": "Skor 5 — meminta maaf dan memperbaiki hubungan dengan menjelaskan bahwa tidak ada maksud untuk menyinggungnya, murni berpendapat saja.",
        "D": "Skor 1 — tidak merasa perlu minta maaf karena hal itu fenomena biasa mengabaikan perasaan rekan yang tersinggung dan membiarkan hubungan kerja memburuk.",
        "E": "Skor 2 — membatalkan pendapat Anda yang benar dan memohon pemimpin rapat mengabaikannya memang menjaga hubungan sesaat, tetapi mengorbankan kualitas acara demi menghindari konflik."
      },
      "exp": "Jawaban terbaik adalah meminta maaf dan memperbaiki hubungan dengan menjelaskan bahwa tidak ada maksud untuk menyinggungnya, murni berpendapat saja. Sikap ini menjaga hubungan kerja tanpa mengorbankan pendapat yang benar, karena rekan itu perlu tahu bahwa perbedaan gagasan dalam rapat bukanlah serangan pribadi.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 3,
        "B": 4,
        "C": 5,
        "D": 1,
        "E": 2
      }
    },
    {
      "id": 68,
      "code": "SKD2-TKP-03",
      "sec": "TKP",
      "secNo": 3,
      "cat": "Adaptasi TIK",
      "type": "Belajar sistem/aplikasi baru",
      "q": "Unit Anda wajib beralih ke aplikasi pelaporan daring baru mulai bulan ini, tetapi Anda belum pernah memakainya dan panduannya hanya berupa berkas PDF yang panjang. Laporan pertama dengan aplikasi itu harus dikirim tiga hari lagi, dan rekan-rekan Anda juga sama-sama baru belajar. Sikap Anda adalah…",
      "options": [
        "Tetap mengirim laporan dengan cara lama dan berharap atasan tidak memperhatikan.",
        "Menunda pengiriman laporan sampai Anda benar-benar menguasai aplikasi itu.",
        "Mempelajari panduan itu secara bertahap, mencoba mengisi laporan dengan data contoh, meminta bantuan rekan yang lebih dulu memahami, dan mengirim laporan tepat waktu sambil mencatat bagian yang masih perlu dipelajari.",
        "Meminta rekan lain mengerjakan laporan Anda dengan aplikasi baru itu.",
        "Mempelajari panduan itu dan mencoba mengisi laporan dengan data contoh, tetapi tidak meminta bantuan siapa pun sehingga laporan berisiko salah isi."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — tetap mengirim laporan dengan cara lama dan berharap atasan tidak memperhatikan adalah mengabaikan kewajiban beralih ke aplikasi baru.",
        "B": "Skor 2 — menunda pengiriman laporan sampai Anda benar-benar menguasai aplikasi itu memang menjaga kualitas, tetapi tenggat laporan terlewat.",
        "C": "Skor 5 — mempelajari panduan itu secara bertahap, mencoba mengisi laporan dengan data contoh, meminta bantuan rekan yang lebih dulu memahami, dan mengirim laporan tepat waktu sambil mencatat bagian yang masih perlu dipelajari.",
        "D": "Skor 3 — meminta rekan lain mengerjakan laporan Anda dengan aplikasi baru itu memang membuat laporan selesai, tetapi Anda tidak belajar dan membebani rekan.",
        "E": "Skor 4 — mempelajari panduan itu dan mencoba mengisi laporan dengan data contoh itu baik, tetapi tanpa meminta bantuan siapa pun laporan berisiko salah isi karena tidak ada yang memeriksa."
      },
      "exp": "Jawaban terbaik adalah mempelajari panduan itu secara bertahap, mencoba mengisi laporan dengan data contoh, meminta bantuan rekan yang lebih dulu memahami, dan mengirim laporan tepat waktu sambil mencatat bagian yang masih perlu dipelajari. Adaptasi terhadap sistem baru dilakukan dengan belajar aktif, berlatih, dan meminta bantuan — bukan dengan menunda tenggat atau melempar pekerjaan kepada rekan.",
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
      "id": 69,
      "code": "SKD2-TKP-04",
      "sec": "TKP",
      "secNo": 4,
      "cat": "Anti Radikalisme",
      "type": "Menerima perbedaan ideologi yang tidak bertentangan dengan Pancasila",
      "q": "Seorang rekan kerja Anda aktif mendukung partai politik yang berbeda dengan pilihan Anda dan sering membicarakan pandangannya di sela jam istirahat. Pandangannya tidak bertentangan dengan Pancasila dan ia tidak pernah memaksa orang lain mengikuti pilihannya, tetapi beberapa rekan mulai menghindarinya dan suasana tim menjadi canggung. Sikap Anda adalah…",
      "options": [
        "Ikut menghindarinya agar Anda tidak dianggap satu kelompok dengannya.",
        "Melarangnya membicarakan politik di kantor dengan ancaman melapor ke atasan.",
        "Tetap memperlakukannya dengan hormat sebagai rekan kerja, menjaga hubungan profesional tanpa mempermasalahkan perbedaan pilihan politiknya, dan mengingatkan tim bahwa perbedaan pandangan yang tidak bertentangan dengan Pancasila adalah hal yang wajar.",
        "Mengajaknya berdebat tentang pilihan politiknya setiap jam istirahat.",
        "Tetap memperlakukannya dengan hormat, tetapi tidak berani mengingatkan tim sehingga ia tetap dihindari rekan lain."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — ikut menghindarinya agar Anda tidak dianggap satu kelompok dengannya berarti ikut mengucilkan rekan yang tidak berbuat salah apa-apa.",
        "B": "Skor 2 — melarangnya membicarakan politik di kantor dengan ancaman melapor ke atasan memang meredakan suasana, tetapi melarang perbedaan pandangan yang tidak bertentangan dengan Pancasila.",
        "C": "Skor 5 — tetap memperlakukannya dengan hormat sebagai rekan kerja, menjaga hubungan profesional tanpa mempermasalahkan perbedaan pilihan politiknya, dan mengingatkan tim bahwa perbedaan pandangan yang tidak bertentangan dengan Pancasila adalah hal yang wajar.",
        "D": "Skor 3 — mengajaknya berdebat tentang pilihan politiknya setiap jam istirahat memang menunjukkan keberanian berpendapat, tetapi membuat suasana tim semakin canggung dan tidak produktif.",
        "E": "Skor 4 — tetap memperlakukannya dengan hormat itu baik, tetapi tanpa berani mengingatkan tim ia tetap dihindari rekan lain dan suasana tim tidak membaik."
      },
      "exp": "Jawaban terbaik adalah tetap memperlakukannya dengan hormat sebagai rekan kerja, menjaga hubungan profesional tanpa mempermasalahkan perbedaan pilihan politiknya, dan mengingatkan tim bahwa perbedaan pandangan yang tidak bertentangan dengan Pancasila adalah hal yang wajar. Perbedaan ideologi yang sah dalam bingkai Pancasila tidak boleh menjadi alasan pengucilan, dan keberanian mengingatkan tim adalah bagian dari menjaga kerukunan kerja.",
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
      "id": 70,
      "code": "SKD2-TKP-05",
      "sec": "TKP",
      "secNo": 5,
      "cat": "Sosial Budaya",
      "type": "Penempatan baru & adaptasi lingkungan",
      "q": "Anda dimutasi ke daerah pegunungan yang masyarakatnya masih kuat memegang adat dan memakai bahasa daerah sehari-hari. Sebagian warga curiga kepada Anda karena Anda pendatang dan pernah salah menegur seorang tetua adat saat kunjungan pertama. Pelayanan di kantor desa menjadi canggung karena warga enggan datang menemui Anda. Sikap Anda adalah…",
      "options": [
        "Mengabaikan kecurigaan warga dan tetap bekerja seperti biasa tanpa mengubah cara Anda.",
        "Meminta atasan memindahkan Anda kembali karena warga tidak menerima Anda.",
        "Meminta maaf kepada tetua adat itu dan berusaha mempelajari adat serta bahasa setempat, tetapi hanya lewat buku tanpa bergaul dengan warga.",
        "Meminta maaf kepada tetua adat itu, mempelajari adat dan bahasa setempat dengan bergaul bersama warga, dan melibatkan tokoh adat dalam setiap kegiatan pelayanan.",
        "Meminta maaf dengan tulus kepada tetua adat itu, mempelajari adat dan bahasa setempat dengan bergaul bersama warga, melibatkan tokoh adat dalam kegiatan pelayanan, dan menyesuaikan cara Anda menyapa serta melayani dengan kebiasaan setempat."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — mengabaikan kecurigaan warga dan tetap bekerja seperti biasa membiarkan pelayanan tetap canggung dan warga terus enggan datang.",
        "B": "Skor 2 — meminta atasan memindahkan Anda kembali karena warga tidak menerima Anda adalah menyerah sebelum berusaha menyesuaikan diri dengan lingkungan baru.",
        "C": "Skor 3 — meminta maaf kepada tetua adat itu dan mempelajari adat serta bahasa setempat lewat buku memang menunjukkan niat baik, tetapi tanpa bergaul dengan warga Anda tidak benar-benar memahami kebiasaan mereka.",
        "D": "Skor 4 — meminta maaf kepada tetua adat itu, mempelajari adat dan bahasa setempat dengan bergaul bersama warga, dan melibatkan tokoh adat dalam setiap kegiatan pelayanan itu baik, tetapi tanpa menyesuaikan cara Anda menyapa dan melayani warga tetap merasa Anda orang luar.",
        "E": "Skor 5 — meminta maaf dengan tulus kepada tetua adat itu, mempelajari adat dan bahasa setempat dengan bergaul bersama warga, melibatkan tokoh adat dalam kegiatan pelayanan, dan menyesuaikan cara Anda menyapa serta melayani dengan kebiasaan setempat."
      },
      "exp": "Jawaban terbaik adalah meminta maaf dengan tulus kepada tetua adat itu, mempelajari adat dan bahasa setempat dengan bergaul bersama warga, melibatkan tokoh adat dalam kegiatan pelayanan, dan menyesuaikan cara Anda menyapa serta melayani dengan kebiasaan setempat. Adaptasi di daerah baru menuntut permintaan maaf yang tulus, pembelajaran langsung dari warga, dan penyesuaian perilaku — bukan sekadar membaca buku atau meminta dipindahkan.",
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
      "id": 71,
      "code": "SKD2-TKP-06",
      "sec": "TKP",
      "secNo": 6,
      "cat": "Adaptasi TIK",
      "type": "Etika digital & keamanan data",
      "q": "Anda menemukan foto daftar penerima bantuan beserta nomor KTP mereka tersebar di grup WhatsApp kantor yang anggotanya lebih dari seratus orang, termasuk beberapa nomor yang tidak dikenal. Foto itu dikirim oleh seorang rekan yang bermaksud mempercepat pendataan, tetapi warga yang datanya tersebar mulai khawatir identitas mereka disalahgunakan. Sikap Anda adalah…",
      "options": [
        "Mengabaikannya karena foto itu sudah telanjur tersebar dan tidak bisa ditarik kembali.",
        "Menyebarkan foto itu ke grup lain agar pendataan semakin cepat.",
        "Menghapus foto itu dari gawai Anda sendiri dan menganggap masalah selesai.",
        "Segera meminta pengirim dan admin grup menghapus foto itu, mengingatkan seluruh anggota grup tentang larangan menyebar data pribadi, melaporkan kejadian itu kepada atasan, dan menghubungi warga yang terdampak untuk menjelaskan langkah pengamanannya.",
        "Meminta pengirim menghapus foto itu dan mengingatkan anggota grup tentang larangan menyebar data pribadi, tetapi tidak melaporkan kejadian itu kepada atasan."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — mengabaikannya karena foto itu sudah telanjur tersebar membiarkan data pribadi warga terus beredar di grup berisi nomor yang tidak dikenal.",
        "B": "Skor 2 — menyebarkan foto itu ke grup lain agar pendataan semakin cepat justru memperluas kebocoran data pribadi warga.",
        "C": "Skor 3 — menghapus foto itu dari gawai Anda sendiri memang mengurangi satu salinan, tetapi foto itu tetap ada di gawai seratus anggota grup lainnya.",
        "D": "Skor 5 — segera meminta pengirim dan admin grup menghapus foto itu, mengingatkan seluruh anggota grup tentang larangan menyebar data pribadi, melaporkan kejadian itu kepada atasan, dan menghubungi warga yang terdampak untuk menjelaskan langkah pengamanannya.",
        "E": "Skor 4 — meminta pengirim menghapus foto itu dan mengingatkan anggota grup tentang larangan menyebar data pribadi itu baik, tetapi tanpa melaporkan kejadian itu kepada atasan tidak ada tindak lanjut resmi untuk mencegahnya terulang."
      },
      "exp": "Jawaban terbaik adalah segera meminta pengirim dan admin grup menghapus foto itu, mengingatkan seluruh anggota grup tentang larangan menyebar data pribadi, melaporkan kejadian itu kepada atasan, dan menghubungi warga yang terdampak untuk menjelaskan langkah pengamanannya. Kebocoran data harus dihentikan penyebarannya, dilaporkan lewat jalur resmi, dan warga yang terdampak diberi penjelasan — bukan sekadar dihapus dari satu gawai.",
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
      "id": 72,
      "code": "SKD2-TKP-07",
      "sec": "TKP",
      "secNo": 7,
      "cat": "Anti Radikalisme",
      "type": "Menolak kekerasan & pemaksaan kehendak",
      "q": "Seorang warga yang permohonannya ditolak karena tidak memenuhi syarat mengancam akan merusak fasilitas kantor dan mengajak warga lain melakukan hal yang sama bila tuntutannya tidak dipenuhi hari ini juga. Beberapa warga di ruang tunggu mulai gelisah dan petugas keamanan meminta arahan Anda. Sikap Anda adalah…",
      "options": [
        "Tetap tenang, menjelaskan dengan sabar alasan penolakan itu dan syarat yang harus dipenuhi, menawarkan bantuan mengurus syaratnya, dan meminta petugas keamanan siaga tanpa melakukan kekerasan bila ancaman itu berlanjut.",
        "Memenuhi tuntutan warga itu agar ia tidak merusak kantor.",
        "Mengusir warga itu dengan kasar dan memanggil petugas keamanan untuk menangkapnya.",
        "Membiarkan warga itu berteriak sampai ia lelah sendiri tanpa menjelaskan apa pun.",
        "Menjelaskan alasan penolakan dan menawarkan bantuan mengurus syaratnya, tetapi tidak meminta petugas keamanan siaga sehingga situasi tidak terpantau."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — tetap tenang, menjelaskan dengan sabar alasan penolakan itu dan syarat yang harus dipenuhi, menawarkan bantuan mengurus syaratnya, dan meminta petugas keamanan siaga tanpa melakukan kekerasan bila ancaman itu berlanjut.",
        "B": "Skor 2 — memenuhi tuntutan warga itu agar ia tidak merusak kantor memang meredakan ancaman sesaat, tetapi memberi hadiah kepada ancaman dan melanggar syarat yang sah.",
        "C": "Skor 1 — mengusir warga itu dengan kasar dan memanggil petugas keamanan untuk menangkapnya justru memperkeruh keadaan dan bisa memicu kekerasan yang lebih besar.",
        "D": "Skor 3 — membiarkan warga itu berteriak sampai ia lelah sendiri tanpa menjelaskan apa pun memang menghindari benturan, tetapi warga lain di ruang tunggu tetap gelisah dan masalahnya tidak terselesaikan.",
        "E": "Skor 4 — menjelaskan alasan penolakan dan menawarkan bantuan mengurus syaratnya itu baik, tetapi tanpa meminta petugas keamanan siaga situasi tidak terpantau bila ancaman itu berlanjut."
      },
      "exp": "Jawaban terbaik adalah tetap tenang, menjelaskan dengan sabar alasan penolakan itu dan syarat yang harus dipenuhi, menawarkan bantuan mengurus syaratnya, dan meminta petugas keamanan siaga tanpa melakukan kekerasan bila ancaman itu berlanjut. Ancaman kekerasan dihadapi dengan ketenangan, penjelasan yang sabar, dan kesiagaan keamanan — bukan dengan memenuhi tuntutan, mengusir dengan kasar, atau membiarkannya tanpa penjelasan.",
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
      "id": 73,
      "code": "SKD2-TKP-08",
      "sec": "TKP",
      "secNo": 8,
      "cat": "Pelayanan Publik",
      "type": "Warga marah & antrean panjang",
      "q": "Seorang warga korban kebakaran rumah mengurus surat keterangan kehilangan untuk mengurus bantuan, sementara di belakangnya ada seorang calon pekerja migran yang harus membawa surat keterangan domisili ke bandara besok pagi karena penerbangannya sudah terjadwal, dan ada pula warga lain yang mengurus surat pindah untuk pendaftaran sekolah anaknya yang ditutup lusa. Ketiganya mendesak, tetapi hanya ada satu petugas yang bertugas hari ini karena rekan Anda izin sakit. Sikap Anda adalah…",
      "options": [
        "Melayani korban kebakaran itu lebih dulu tanpa memeriksa berkas dua warga lain, karena musibahnya paling berat.",
        "Meminta ketiganya menunggu giliran biasa tanpa menjelaskan situasinya, agar tidak ada yang merasa diistimewakan.",
        "Menyuruh calon pekerja migran itu pulang dan kembali besok pagi sebelum berangkat.",
        "Menenangkan ketiganya, memeriksa kelengkapan berkas masing-masing, melayani sesuai urutan kedatangan sambil mempercepat pemeriksaan berkas yang sudah lengkap, dan menghubungi atasan untuk meminta tambahan petugas agar ketiganya selesai hari ini.",
        "Melayani calon pekerja migran itu lebih dulu karena penerbangannya paling dekat, lalu memberi tahu dua warga lain perkiraan giliran mereka dan memastikan berkas mereka diperiksa selagi menunggu."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 2 — melayani korban kebakaran lebih dulu memang peduli, tetapi tanpa memeriksa berkas dua warga lain yang tenggatnya juga dekat akan menimbulkan masalah baru.",
        "B": "Skor 3 — meminta ketiganya menunggu giliran biasa memang adil secara antrean, tetapi tanpa penjelasan mereka tidak tahu bahwa hanya ada satu petugas hari ini.",
        "C": "Skor 1 — menyuruh calon pekerja migran pulang dan kembali besok pagi sudah terlambat, karena penerbangannya sudah terjadwal besok.",
        "D": "Skor 5 — menenangkan ketiganya, memeriksa kelengkapan berkas masing-masing, melayani sesuai urutan kedatangan sambil mempercepat pemeriksaan berkas yang sudah lengkap, dan menghubungi atasan untuk meminta tambahan petugas agar ketiganya selesai hari ini.",
        "E": "Skor 4 — melayani calon pekerja migran lebih dulu karena penerbangannya paling dekat dan memberi kabar kepada dua warga lain itu baik, tetapi tidak meminta tambahan petugas sehingga antrean tetap menumpuk."
      },
      "exp": "Jawaban terbaik adalah menenangkan ketiganya, memeriksa kelengkapan berkas masing-masing, melayani sesuai urutan kedatangan sambil mempercepat pemeriksaan berkas yang sudah lengkap, dan menghubungi atasan untuk meminta tambahan petugas. Cara ini mengakui ketiga urusan sama-sama mendesak tanpa mengorbankan satu pihak, sekaligus mengatasi akar masalahnya yaitu kekurangan petugas.",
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
      "id": 74,
      "code": "SKD2-TKP-09",
      "sec": "TKP",
      "secNo": 9,
      "cat": "Adaptasi TIK",
      "type": "Memanfaatkan TIK untuk tugas",
      "q": "Kantor Anda meluncurkan pendaftaran antrean daring untuk mengurangi antrean panjang, tetapi banyak warga lansia tidak bisa mendaftar karena tidak memiliki gawai pintar dan tidak paham cara menggunakannya. Mereka tetap datang langsung dan antre berjam-jam, sementara warga yang mendaftar daring dilayani lebih cepat. Sikap Anda adalah…",
      "options": [
        "Mempertahankan sistem daring itu apa adanya karena tujuannya memang mengurangi antrean.",
        "Menghapus sistem daring itu dan kembali ke antrean manual untuk semua warga.",
        "Mempertahankan pendaftaran daring, tetapi menyediakan loket bantuan bagi warga lansia untuk dibantu mendaftar, memberi kuota antrean langsung yang adil, dan menyusun panduan sederhana yang mudah dipahami.",
        "Meminta keluarga warga lansia itu mendaftarkan mereka secara daring tanpa menyediakan bantuan di kantor.",
        "Menyediakan loket bantuan bagi warga lansia dan kuota antrean langsung, tetapi tanpa panduan sederhana sehingga mereka tetap bergantung pada petugas setiap kali datang."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — mempertahankan sistem daring itu apa adanya mengabaikan warga lansia yang tidak memiliki gawai pintar dan tidak paham cara menggunakannya.",
        "B": "Skor 2 — menghapus sistem daring itu dan kembali ke antrean manual untuk semua warga memang adil, tetapi membuang manfaat sistem daring yang sudah mengurangi antrean panjang.",
        "C": "Skor 5 — mempertahankan pendaftaran daring, tetapi menyediakan loket bantuan bagi warga lansia untuk dibantu mendaftar, memberi kuota antrean langsung yang adil, dan menyusun panduan sederhana yang mudah dipahami.",
        "D": "Skor 3 — meminta keluarga warga lansia itu mendaftarkan mereka secara daring memang memberi jalan, tetapi tidak semua lansia memiliki keluarga yang bisa membantu dan tidak ada bantuan di kantor.",
        "E": "Skor 4 — menyediakan loket bantuan bagi warga lansia dan kuota antrean langsung itu baik, tetapi tanpa panduan sederhana mereka tetap bergantung pada petugas setiap kali datang."
      },
      "exp": "Jawaban terbaik adalah mempertahankan pendaftaran daring, tetapi menyediakan loket bantuan bagi warga lansia untuk dibantu mendaftar, memberi kuota antrean langsung yang adil, dan menyusun panduan sederhana yang mudah dipahami. Pemanfaatan teknologi untuk pelayanan harus inklusif: sistem daring dipertahankan manfaatnya, tetapi warga yang tidak bisa mengaksesnya tetap dilayani secara adil dan dibantu menjadi mandiri.",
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
      "id": 75,
      "code": "SKD2-TKP-10",
      "sec": "TKP",
      "secNo": 10,
      "cat": "Jejaring Kerja",
      "type": "Membangun relasi baru",
      "q": "Anda dimutasi ke unit baru di kabupaten lain yang memakai sistem kerja berbeda. Rekan-rekan senior di sana enggan berbagi informasi karena menganggap Anda pendatang yang belum memahami kondisi daerah itu, padahal minggu depan Anda harus mempresentasikan program kerja unit itu di depan pimpinan. Sikap Anda adalah…",
      "options": [
        "Mempresentasikan program itu berdasarkan data lama tanpa bertanya kepada siapa pun.",
        "Mengeluh kepada pimpinan bahwa rekan senior tidak mau bekerja sama.",
        "Meminta rekan senior itu menyerahkan semua datanya kepada Anda karena itu perintah mutasi.",
        "Mendekati rekan senior itu dengan sopan, menunjukkan ketulusan belajar, meminta bimbingan tentang kondisi daerah itu, berbagi apa yang Anda ketahui dari unit lama yang relevan, dan membangun kepercayaan sedikit demi sedikit.",
        "Belajar sendiri dari dokumen yang ada dan bertanya sesekali bila benar-benar perlu, tanpa memaksa kedekatan dengan rekan senior."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — mempresentasikan program berdasarkan data lama tanpa bertanya berisiko menyampaikan program yang tidak sesuai kondisi daerah itu.",
        "B": "Skor 2 — mengeluh kepada pimpinan bahwa rekan senior tidak mau bekerja sama memang menyampaikan masalah, tetapi memperburuk hubungan Anda dengan rekan baru sebelum sempat membangun kepercayaan.",
        "C": "Skor 3 — meminta rekan senior menyerahkan semua datanya karena perintah mutasi memang berlandaskan wewenang, tetapi memaksa tanpa membangun kepercayaan akan membuat mereka semakin menutup diri.",
        "D": "Skor 5 — mendekati rekan senior itu dengan sopan, menunjukkan ketulusan belajar, meminta bimbingan tentang kondisi daerah itu, berbagi apa yang Anda ketahui dari unit lama yang relevan, dan membangun kepercayaan sedikit demi sedikit.",
        "E": "Skor 4 — belajar sendiri dari dokumen yang ada dan bertanya sesekali bila perlu itu mandiri, tetapi tanpa membangun kedekatan Anda kehilangan pengetahuan lapangan yang hanya dimiliki rekan senior."
      },
      "exp": "Jawaban terbaik adalah mendekati rekan senior dengan sopan, menunjukkan ketulusan belajar, meminta bimbingan tentang kondisi daerah itu, berbagi apa yang Anda ketahui dari unit lama yang relevan, dan membangun kepercayaan sedikit demi sedikit. Relasi baru di tempat mutasi dibangun dengan kerendahan hati dan pertukaran yang saling menguntungkan, bukan dengan paksaan atau keluhan kepada pimpinan.",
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
      "id": 76,
      "code": "SKD2-TKP-11",
      "sec": "TKP",
      "secNo": 11,
      "cat": "Sosial Budaya",
      "type": "Toleransi & keragaman",
      "q": "Seorang rekan kerja Anda meminta jadwal piket loketnya digeser lima belas menit lebih lambat pada hari Jumat agar ia bisa menunaikan salat Jumat tepat waktu, tetapi pergeseran itu membuat rekan lain harus menanggung antrean sendirian lebih lama. Rekan lain itu keberatan karena merasa bebannya bertambah tanpa alasan yang ia pahami. Sikap Anda sebagai ketua tim adalah…",
      "options": [
        "Menolak permintaan itu karena jadwal piket sudah ditetapkan dan tidak boleh diubah.",
        "Mengajak keduanya berdiskusi, menjelaskan kebutuhan ibadah rekan Anda, menyusun jadwal piket pengganti yang adil — misalnya rekan yang menggantikan mendapat giliran istirahat lebih panjang — dan mencatat kesepakatan itu agar tidak menimbulkan kecemburuan.",
        "Mengabulkan permintaan itu begitu saja tanpa menjelaskan kepada rekan lain yang keberatan.",
        "Meminta rekan yang beribadah itu mencari pengganti sendiri tanpa bantuan tim.",
        "Mengabulkan permintaan itu dan menjelaskan kebutuhan ibadahnya kepada rekan lain, tetapi tanpa menyusun jadwal pengganti yang adil bagi yang menanggung antrean lebih lama."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — menolak permintaan itu karena jadwal piket sudah ditetapkan mengabaikan kebutuhan ibadah rekan yang sebenarnya bisa diatur tanpa merugikan siapa pun.",
        "B": "Skor 5 — mengajak keduanya berdiskusi, menjelaskan kebutuhan ibadah rekan Anda, menyusun jadwal piket pengganti yang adil — misalnya rekan yang menggantikan mendapat giliran istirahat lebih panjang — dan mencatat kesepakatan itu agar tidak menimbulkan kecemburuan.",
        "C": "Skor 2 — mengabulkan permintaan itu begitu saja tanpa menjelaskan kepada rekan lain yang keberatan membuat rekan itu merasa bebannya bertambah tanpa alasan yang ia pahami.",
        "D": "Skor 3 — meminta rekan yang beribadah itu mencari pengganti sendiri tanpa bantuan tim memang memberi jalan, tetapi melempar seluruh beban pengaturan kepada satu orang.",
        "E": "Skor 4 — mengabulkan permintaan itu dan menjelaskan kebutuhan ibadahnya kepada rekan lain itu baik, tetapi tanpa menyusun jadwal pengganti yang adil bagi yang menanggung antrean lebih lama kecemburuan tetap muncul."
      },
      "exp": "Jawaban terbaik adalah mengajak keduanya berdiskusi, menjelaskan kebutuhan ibadah rekan Anda, menyusun jadwal piket pengganti yang adil, dan mencatat kesepakatan itu. Toleransi di tempat kerja diwujudkan dengan pengaturan yang adil bagi kedua pihak — kebutuhan ibadah dipenuhi dan beban tambahan diganti secara seimbang — bukan dengan mengabulkan sepihak atau menolak mentah-mentah.",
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
      "code": "SKD2-TKP-12",
      "sec": "TKP",
      "secNo": 12,
      "cat": "Pelayanan Publik",
      "type": "Warga marah & antrean panjang",
      "q": "Seorang penyandang disabilitas pengguna tongkat menegur keras petugas loket prioritas karena loket itu dipakai warga yang sehat dan muda, sementara ia sudah menunggu lama. Warga sehat itu membela diri bahwa ia hanya bertanya sebentar, dan antrean di belakang mulai gaduh karena merasa waktu mereka terbuang. Sikap Anda adalah…",
      "options": [
        "Membela warga sehat itu karena ia hanya bertanya sebentar dan tidak bermaksud menyerobot.",
        "Menenangkan keduanya dengan sopan, meminta maaf kepada penyandang disabilitas itu, menjelaskan fungsi loket prioritas, melayaninya segera, dan mengarahkan warga sehat itu ke loket umum sambil menegaskan aturan itu berlaku untuk semua.",
        "Mengusir warga sehat itu dari loket dengan nada keras agar penyandang disabilitas itu tenang.",
        "Meminta penyandang disabilitas itu bersabar karena warga sehat itu hampir selesai.",
        "Meminta maaf dan melayani penyandang disabilitas itu, tetapi membiarkan warga sehat itu tetap di loket prioritas karena sudah telanjur dilayani."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 2 — membela warga sehat karena ia hanya bertanya sebentar memang memahami maksudnya, tetapi mengabaikan hak penyandang disabilitas atas loket prioritas.",
        "B": "Skor 5 — menenangkan keduanya dengan sopan, meminta maaf kepada penyandang disabilitas itu, menjelaskan fungsi loket prioritas, melayaninya segera, dan mengarahkan warga sehat itu ke loket umum sambil menegaskan aturan itu berlaku untuk semua.",
        "C": "Skor 1 — mengusir warga sehat itu dengan nada keras justru memperkeruh keadaan dan merusak citra pelayanan di depan antrean.",
        "D": "Skor 3 — meminta penyandang disabilitas itu bersabar memang menenangkan sesaat, tetapi membiarkan loket prioritas dipakai warga sehat yang tidak berhak.",
        "E": "Skor 4 — meminta maaf dan melayani penyandang disabilitas itu sudah baik, tetapi membiarkan warga sehat tetap di loket prioritas membuat aturan itu tidak ditegakkan."
      },
      "exp": "Jawaban terbaik adalah menenangkan keduanya dengan sopan, meminta maaf kepada penyandang disabilitas itu, menjelaskan fungsi loket prioritas, melayaninya segera, dan mengarahkan warga sehat itu ke loket umum. Sikap ini menegakkan hak kelompok prioritas tanpa mempermalukan siapa pun, dan antrean kembali tertib karena aturannya dijelaskan untuk semua.",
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
      "id": 78,
      "code": "SKD2-TKP-13",
      "sec": "TKP",
      "secNo": 13,
      "cat": "Anti Radikalisme",
      "type": "Melaporkan paham radikal sesuai prosedur",
      "q": "Anda merupakan salah satu pegawai di perusahaan besar di kota Anda. Anda bekerja sama dengan orang dari berbagai latar belakang dan asal yang berbeda. Suatu hari kantor dihebohkan dengan berita adanya salah satu staf yang telah terkena paham radikal. Atasan Anda sangat terkejut dengan berita ini dan ingin segera mengadakan rapat internal bagi seluruh staf. Seluruh staf diharapkan memberikan usulan terhadap isu ini pada saat rapat internal keesokan harinya. Sikap Anda adalah…",
      "options": [
        "Mengusulkan apabila berita tersebut benar, manajemen harus memberhentikan staf tersebut apa pun jabatannya.",
        "Mengusulkan untuk diadakannya siraman rohani kepada seluruh staf agar tidak mudah terpengaruh paham radikalisme.",
        "Mengusulkan agar mencari siapa pegawai yang terpapar paham radikalisme dan melaporkannya ke pihak berwajib.",
        "Memberi usulan agar perusahaan memeriksa terlebih dahulu laporan tersebut baru kemudian mengambil tindakan yang tepat.",
        "Mengusulkan agar perusahaan tidak terburu-buru mencari pegawai yang diduga terpapar paham radikalisme, karena bisa saja berita tersebut hoaks."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 2 — mengusulkan agar manajemen memberhentikan staf tersebut apa pun jabatannya bila berita itu benar memang tegas, tetapi memberhentikan sebelum pemeriksaan adalah tindakan yang terburu-buru dan tidak adil.",
        "B": "Skor 1 — mengusulkan siraman rohani kepada seluruh staf memang baik sebagai pembinaan, tetapi tidak menjawab berita tentang staf yang diduga terpapar dan tidak ada pemeriksaan kebenarannya.",
        "C": "Skor 3 — mengusulkan agar mencari siapa pegawai yang terpapar dan melaporkannya ke pihak berwajib memang menempuh jalur hukum, tetapi tanpa pemeriksaan kebenaran berita itu lebih dulu bisa salah sasaran.",
        "D": "Skor 5 — memberi usulan agar perusahaan memeriksa terlebih dahulu laporan tersebut baru kemudian mengambil tindakan yang tepat.",
        "E": "Skor 4 — mengusulkan agar perusahaan tidak terburu-buru mencari pegawai yang diduga terpapar, karena bisa saja berita tersebut hoaks, itu hati-hati, tetapi hanya menunda tanpa mengusulkan pemeriksaan kebenarannya."
      },
      "exp": "Jawaban terbaik adalah memberi usulan agar perusahaan memeriksa terlebih dahulu laporan tersebut baru kemudian mengambil tindakan yang tepat. Berita tentang pegawai yang terpapar paham radikal harus diverifikasi kebenarannya sebelum ada tindakan, karena pemberhentian atau pelaporan tanpa pemeriksaan bisa salah sasaran dan merugikan orang yang tidak bersalah.",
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
      "id": 79,
      "code": "SKD2-TKP-14",
      "sec": "TKP",
      "secNo": 14,
      "cat": "Pelayanan Publik",
      "type": "Berkas/syarat tidak lengkap",
      "q": "Seorang pemilik warung kelontong berusia 58 tahun yang tidak bisa membaca dengan lancar datang mengurus Nomor Induk Berusaha agar warungnya bisa menerima bantuan modal UMKM yang pendaftarannya ditutup lima hari lagi. Ia hanya membawa KTP dan surat keterangan usaha dari RT, sementara sistem mengharuskan ia mengisi formulir daring sendiri. Ia tampak malu dan hampir pulang ketika melihat antrean formulir daring yang panjang. Sikap Anda adalah…",
      "options": [
        "Menyambutnya dengan ramah, membantunya mengisi formulir daring langkah demi langkah sambil menjelaskan setiap isian, memeriksa kelengkapan syaratnya, dan mencatat nomor antreannya agar ia tidak perlu mengulang dari awal bila ada yang kurang.",
        "Memberinya tautan formulir daring dan memintanya mengisi sendiri di rumah dengan bantuan anaknya.",
        "Mengisi formulir itu untuknya tanpa menjelaskan apa pun, lalu menyuruhnya tanda tangan.",
        "Menolak mengurusnya karena ia tidak membawa seluruh syarat yang diminta sistem.",
        "Membantunya mengisi formulir daring dan menjelaskan syarat yang masih kurang, lalu memberinya daftar periksa dokumen yang harus dibawa saat kembali."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — menyambutnya dengan ramah, membantunya mengisi formulir daring langkah demi langkah sambil menjelaskan setiap isian, memeriksa kelengkapan syaratnya, dan mencatat nomor antreannya agar ia tidak perlu mengulang dari awal bila ada yang kurang.",
        "B": "Skor 2 — memberinya tautan dan memintanya mengisi sendiri di rumah memang memberi jalan, tetapi warga yang tidak bisa membaca dengan lancar tetap akan kesulitan tanpa pendampingan.",
        "C": "Skor 3 — mengisi formulir untuknya memang cepat, tetapi tanpa menjelaskan apa pun ia tidak memahami isian yang ditandatanganinya dan akan bingung bila diminta mengulang.",
        "D": "Skor 1 — menolak mengurusnya karena syarat tidak lengkap menutup jalan bagi warga yang tenggat bantuannya tinggal lima hari.",
        "E": "Skor 4 — membantunya mengisi formulir dan menjelaskan syarat yang masih kurang serta memberi daftar periksa itu baik, tetapi tidak mencatat nomor antreannya sehingga ia harus mengulang dari awal bila kembali."
      },
      "exp": "Jawaban terbaik adalah menyambutnya dengan ramah, membantunya mengisi formulir daring langkah demi langkah sambil menjelaskan setiap isian, memeriksa kelengkapan syaratnya, dan mencatat nomor antreannya. Sikap ini menegakkan syarat yang sah tanpa membiarkan warga yang kesulitan membaca tersesat sendiri, dan pendaftaran bantuannya tidak hilang karena antrean yang terulang.",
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
      "id": 80,
      "code": "SKD2-TKP-15",
      "sec": "TKP",
      "secNo": 15,
      "cat": "Pelayanan Publik",
      "type": "Warga marah & antrean panjang",
      "q": "Di loket pelayanan kecamatan, hanya ada satu loket prioritas yang sedang buka. Seorang ibu hamil delapan bulan datang bersamaan dengan seorang lansia bertongkat yang sudah menunggu sejak pagi, sementara seorang penyandang disabilitas pengguna kursi roda baru saja tiba dan antrean umum sudah mengular sampai ke halaman. Ketiganya sama-sama berhak atas layanan prioritas, tetapi loket hanya bisa melayani satu orang dalam satu waktu. Sikap Anda adalah…",
      "options": [
        "Melayani ibu hamil itu lebih dulu karena kehamilannya paling terlihat mendesak, lalu meminta lansia dan penyandang disabilitas menunggu tanpa kepastian.",
        "Menyapa ketiganya dengan ramah, menjelaskan bahwa ketiganya berhak atas layanan prioritas, melayani berdasarkan urutan kedatangan di antara mereka sambil menyiapkan kursi tunggu yang nyaman, dan meminta rekan membuka loket kedua bila memungkinkan.",
        "Melayani penyandang disabilitas itu lebih dulu karena kursi rodanya paling sulit menunggu, lalu melayani lansia dan ibu hamil tanpa menjelaskan urutan.",
        "Meminta ketiganya berunding sendiri menentukan siapa yang dilayani lebih dulu agar Anda tidak disalahkan.",
        "Melayani lansia itu lebih dulu karena ia datang paling pagi, lalu memberi nomor prioritas tertulis kepada ibu hamil dan penyandang disabilitas dengan perkiraan waktu tunggu yang jelas."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 2 — melayani ibu hamil lebih dulu memang peduli, tetapi tanpa kepastian bagi dua kelompok prioritas lain mereka merasa diabaikan.",
        "B": "Skor 5 — menyapa ketiganya, menjelaskan hak prioritas mereka, melayani berdasarkan urutan kedatangan, menyiapkan kursi tunggu yang nyaman, dan meminta rekan membuka loket kedua bila memungkinkan.",
        "C": "Skor 3 — melayani penyandang disabilitas lebih dulu memang menolongnya, tetapi tanpa menjelaskan urutan kepada dua kelompok prioritas lain akan menimbulkan rasa tidak adil.",
        "D": "Skor 1 — meminta ketiganya berunding sendiri adalah melempar tanggung jawab dan membiarkan kelompok yang paling lemah kalah dalam perundingan.",
        "E": "Skor 4 — melayani lansia yang datang paling pagi dan memberi nomor prioritas tertulis dengan perkiraan waktu tunggu itu baik, tetapi tidak menyiapkan kursi tunggu dan tidak berupaya membuka loket kedua."
      },
      "exp": "Jawaban terbaik adalah menyapa ketiganya dengan ramah, menjelaskan bahwa ketiganya sama-sama berhak atas layanan prioritas, melayani berdasarkan urutan kedatangan dengan kursi tunggu yang nyaman, dan meminta rekan membuka loket kedua bila memungkinkan. Sikap ini adil bagi ketiga kelompok prioritas sekaligus menyelesaikan antrean, bukan sekadar memilih satu kelompok dan mengabaikan yang lain.",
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
      "id": 81,
      "code": "SKD2-TKP-16",
      "sec": "TKP",
      "secNo": 16,
      "cat": "Jejaring Kerja",
      "type": "Berbagi informasi & membantu rekan",
      "q": "Seorang rekan baru di unit Anda belum memahami prosedur pengarsipan berkas digital dan sudah dua kali salah mengunggah dokumen warga, sementara Anda sedang mengejar tenggat laporan bulanan yang harus dikirim sore ini. Rekan itu meminta Anda mengajarinya, tetapi ia tampak sungkan karena tahu Anda sedang sibuk. Sikap Anda adalah…",
      "options": [
        "Menyuruhnya belajar sendiri dari panduan tertulis karena Anda sedang mengejar tenggat.",
        "Meluangkan waktu sebentar untuk menunjukkan langkah-langkah pentingnya, memberinya catatan singkat dan contoh berkas yang benar, lalu memintanya mencoba sambil Anda menyelesaikan laporan dan memeriksa hasilnya sebelum dikirim.",
        "Mengerjakan seluruh arsipnya untuknya agar cepat selesai, tanpa mengajarinya.",
        "Memintanya menunggu sampai laporan Anda selesai besok, meski berkas warga itu harus diunggah hari ini.",
        "Menunjukkan langkah-langkah pengarsipan itu kepadanya sambil menyelesaikan laporan Anda, tetapi tidak memeriksa hasil unggahannya."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 2 — menyuruhnya belajar sendiri dari panduan tertulis memang memberi jalan, tetapi rekan baru yang sudah dua kali salah unggah tetap berisiko salah lagi tanpa pendampingan.",
        "B": "Skor 5 — meluangkan waktu sebentar untuk menunjukkan langkah-langkah pentingnya, memberinya catatan singkat dan contoh berkas yang benar, lalu memintanya mencoba sambil Anda menyelesaikan laporan dan memeriksa hasilnya sebelum dikirim.",
        "C": "Skor 3 — mengerjakan seluruh arsipnya untuknya memang cepat selesai, tetapi ia tidak belajar apa pun dan akan bergantung pada Anda setiap kali mengarsip.",
        "D": "Skor 1 — memintanya menunggu sampai besok mengabaikan bahwa berkas warga itu harus diunggah hari ini.",
        "E": "Skor 4 — menunjukkan langkah-langkah pengarsipan itu kepadanya itu baik, tetapi tanpa memeriksa hasil unggahannya kesalahan yang sama bisa terulang dan merugikan warga."
      },
      "exp": "Jawaban terbaik adalah meluangkan waktu sebentar untuk menunjukkan langkah-langkah pentingnya, memberinya catatan singkat dan contoh berkas yang benar, lalu memintanya mencoba sambil Anda menyelesaikan laporan dan memeriksa hasilnya sebelum dikirim. Sikap ini membantu rekan baru belajar mandiri tanpa mengorbankan tenggat laporan Anda, dan kebenaran dokumen warga tetap terjaga karena hasilnya diperiksa.",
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
      "code": "SKD2-TKP-17",
      "sec": "TKP",
      "secNo": 17,
      "cat": "Jejaring Kerja",
      "type": "Membangun relasi baru",
      "q": "Sebuah LSM lokal menawarkan kerja sama program literasi untuk anak-anak di desa terpencil: LSM itu menyediakan buku dan relawan, sedangkan unit Anda diminta menyediakan tempat dan pendataan anak. Namun sebagian perangkat desa meragukan LSM itu karena belum pernah bekerja sama sebelumnya, dan pimpinan meminta Anda menilai kelayakannya sebelum memutuskan. Sikap Anda adalah…",
      "options": [
        "Menolak kerja sama itu karena perangkat desa meragukannya.",
        "Memeriksa rekam jejak dan legalitas LSM itu, mengajak perangkat desa dan LSM itu berdiskusi bersama, menyusun pembagian peran yang jelas, dan mengusulkan uji coba di satu desa dengan evaluasi berkala sebelum diperluas.",
        "Menerima kerja sama itu begitu saja karena LSM itu menawarkan buku dan relawan gratis.",
        "Meminta LSM itu menyerahkan semua buku dan relawannya kepada unit Anda tanpa melibatkan perangkat desa.",
        "Mengajak LSM itu dan perangkat desa berdiskusi serta menyusun pembagian peran, tetapi tanpa memeriksa rekam jejak dan legalitas LSM itu lebih dulu."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — menolak kerja sama itu karena perangkat desa meragukannya menutup peluang literasi bagi anak-anak desa terpencil tanpa memeriksa kebenarannya.",
        "B": "Skor 5 — memeriksa rekam jejak dan legalitas LSM itu, mengajak perangkat desa dan LSM itu berdiskusi bersama, menyusun pembagian peran yang jelas, dan mengusulkan uji coba di satu desa dengan evaluasi berkala sebelum diperluas.",
        "C": "Skor 2 — menerima kerja sama itu begitu saja karena LSM itu menawarkan buku dan relawan gratis berisiko bekerja sama dengan pihak yang belum jelas rekam jejaknya.",
        "D": "Skor 3 — meminta LSM itu menyerahkan semua buku dan relawannya kepada unit Anda tanpa melibatkan perangkat desa memang mengamankan sumber daya, tetapi mengabaikan perangkat desa yang harus dilibatkan.",
        "E": "Skor 4 — mengajak LSM itu dan perangkat desa berdiskusi serta menyusun pembagian peran itu baik, tetapi tanpa memeriksa rekam jejak dan legalitas LSM itu lebih dulu kerja sama bisa bermasalah di tengah jalan."
      },
      "exp": "Jawaban terbaik adalah memeriksa rekam jejak dan legalitas LSM itu, mengajak perangkat desa dan LSM itu berdiskusi bersama, menyusun pembagian peran yang jelas, dan mengusulkan uji coba di satu desa dengan evaluasi berkala sebelum diperluas. Relasi baru dengan pihak luar dibangun dengan pemeriksaan yang cermat dan uji coba yang terukur, bukan dengan penolakan tanpa dasar atau penerimaan tanpa pemeriksaan.",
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
      "id": 83,
      "code": "SKD2-TKP-18",
      "sec": "TKP",
      "secNo": 18,
      "cat": "Anti Radikalisme",
      "type": "Melaporkan paham radikal sesuai prosedur",
      "q": "Anda melihat akun media sosial seorang rekan kerja membagikan konten yang menyebarkan kebencian terhadap pemeluk agama tertentu dan mengajak pengikutnya menjauhi mereka. Konten itu sudah dibagikan ulang oleh beberapa orang dan rekan itu membelanya sebagai kebebasan berpendapat. Sikap Anda adalah…",
      "options": [
        "Menasihatinya secara pribadi bahwa konten itu menyebarkan kebencian dan dapat memecah belah, mengingatkannya tentang tanggung jawab pegawai negeri menjaga kerukunan, dan melaporkan konten itu kepada atasan bila ia tetap menyebarkannya.",
        "Membiarkan konten itu karena itu akun pribadinya dan kebebasan berpendapat.",
        "Membalas konten itu dengan ujaran kebencian balasan di media sosial.",
        "Melaporkan rekan itu kepada atasan tanpa menasihatinya lebih dulu.",
        "Menasihatinya secara pribadi dan mengingatkannya tentang tanggung jawab menjaga kerukunan, tetapi tidak melaporkannya bila ia tetap menyebarkan konten itu."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — menasihatinya secara pribadi bahwa konten itu menyebarkan kebencian dan dapat memecah belah, mengingatkannya tentang tanggung jawab pegawai negeri menjaga kerukunan, dan melaporkan konten itu kepada atasan bila ia tetap menyebarkannya.",
        "B": "Skor 1 — membiarkan konten itu karena itu akun pribadinya dan kebebasan berpendapat mengabaikan bahwa ujaran kebencian yang disebar pegawai negeri merusak kerukunan.",
        "C": "Skor 2 — membalas konten itu dengan ujaran kebencian balasan di media sosial justru menambah kebencian dan merusak nama baik Anda sendiri.",
        "D": "Skor 3 — melaporkan rekan itu kepada atasan tanpa menasihatinya lebih dulu memang menempuh jalur resmi, tetapi tanpa teguran pribadi ia tidak diberi kesempatan memperbaiki diri.",
        "E": "Skor 4 — menasihatinya secara pribadi dan mengingatkannya tentang tanggung jawab menjaga kerukunan itu baik, tetapi tanpa melaporkannya bila ia tetap menyebarkan konten itu penyebarannya tidak ditindaklanjuti."
      },
      "exp": "Jawaban terbaik adalah menasihatinya secara pribadi bahwa konten itu menyebarkan kebencian dan dapat memecah belah, mengingatkannya tentang tanggung jawab pegawai negeri menjaga kerukunan, dan melaporkan konten itu kepada atasan bila ia tetap menyebarkannya. Kebebasan berpendapat tidak mencakup ujaran kebencian, dan pegawai negeri yang menyebarkannya harus dinasihati lebih dulu lalu dilaporkan bila tidak berhenti.",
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
      "id": 84,
      "code": "SKD2-TKP-19",
      "sec": "TKP",
      "secNo": 19,
      "cat": "Pelayanan Publik",
      "type": "Menolak imbalan (tanpa pamrih)",
      "q": "Seorang kontraktor yang sedang mengerjakan proyek drainase di kecamatan Anda menawarkan diri membiayai perbaikan atap musala kantor yang bocor, dengan syarat pengurusan izin perpanjangan proyeknya dipercepat tanpa melalui pemeriksaan lapangan yang semestinya. Ia menegaskan tawarannya untuk musala, bukan untuk Anda, dan atap musala itu memang sudah bocor sejak musim hujan lalu. Sikap Anda adalah…",
      "options": [
        "Menerima tawaran itu karena atap musala memang bocor dan dananya untuk fasilitas umum.",
        "Menerima tawaran itu tetapi berjanji pemeriksaan lapangan tetap dilakukan belakangan.",
        "Menolak tawaran itu tanpa penjelasan dan menyuruhnya pergi.",
        "Menolak tawaran bersyarat itu dengan sopan dan menjelaskan bahwa izin harus melalui pemeriksaan lapangan, tetapi tidak memberi jalan lain bila ia tetap ingin membantu.",
        "Menolak tawaran bersyarat itu dengan sopan, menjelaskan bahwa percepatan izin tanpa pemeriksaan melanggar prosedur, dan menyarankan bila ia ingin membantu musala maka salurkan lewat mekanisme hibah resmi tanpa syarat."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — menerima tawaran karena atap musala bocor berarti menukar fasilitas umum dengan percepatan izin tanpa pemeriksaan, yang merugikan masyarakat.",
        "B": "Skor 2 — menerima tawaran sambil berjanji pemeriksaan dilakukan belakangan tetap menerima pemberian dari pihak yang berkepentingan, dan janji itu sulit diawasi.",
        "C": "Skor 3 — menolak tawaran itu sudah benar, tetapi tanpa penjelasan kontraktor itu tidak memahami bahwa pemberian bersyarat merusak keadilan layanan.",
        "D": "Skor 4 — menolak tawaran bersyarat itu dengan sopan dan menjelaskan perlunya pemeriksaan lapangan itu baik, tetapi tidak memberi jalan lain bila ia tetap ingin membantu musala.",
        "E": "Skor 5 — menolak tawaran bersyarat itu dengan sopan, menjelaskan bahwa percepatan izin tanpa pemeriksaan melanggar prosedur, dan menyarankan bila ia ingin membantu musala maka salurkan lewat mekanisme hibah resmi tanpa syarat."
      },
      "exp": "Jawaban terbaik adalah menolak tawaran bersyarat itu dengan sopan, menjelaskan bahwa percepatan izin tanpa pemeriksaan melanggar prosedur, dan menyarankan bantuan disalurkan lewat mekanisme hibah resmi tanpa syarat. Pemberian untuk fasilitas umum sekalipun tidak boleh ditukar dengan perlakuan istimewa, karena hal itu merusak keadilan layanan dan termasuk gratifikasi berkedok bantuan.",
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
      "code": "SKD2-TKP-20",
      "sec": "TKP",
      "secNo": 20,
      "cat": "Jejaring Kerja",
      "type": "Konflik dalam tim",
      "q": "Dalam rapat unit, seorang rekan menuduh Anda mengambil alih tugasnya menyusun laporan triwulan padahal Anda hanya membantu menyelesaikan bagian yang ia tinggalkan saat ia cuti. Atasan menatap Anda menunggu penjelasan, dan rekan-rekan lain diam. Sikap Anda adalah…",
      "options": [
        "Membalas tuduhan itu dengan nada tinggi dan menyebut kesalahannya di depan semua orang.",
        "Diam saja dan membiarkan atasan menyimpulkan sendiri.",
        "Mengakui bahwa Anda yang menyusun laporan itu dan meminta maaf, meski Anda hanya membantu saat ia cuti.",
        "Menjelaskan dengan tenang bahwa Anda hanya membantu bagian yang tertinggal saat ia cuti dan menunjukkan catatan serah terima tugasnya, tetapi tanpa mengakui kontribusinya sebagai penanggung jawab laporan.",
        "Menjelaskan dengan tenang bahwa Anda hanya membantu bagian yang tertinggal saat ia cuti, menunjukkan catatan serah terima tugasnya, mengakui kontribusinya sebagai penanggung jawab laporan, dan mengusulkan agar pembagian tugas ke depan ditulis jelas."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — membalas tuduhan dengan nada tinggi dan menyebut kesalahannya di depan semua orang justru memperkeruh rapat dan merusak hubungan kerja.",
        "B": "Skor 2 — diam saja dan membiarkan atasan menyimpulkan sendiri membiarkan tuduhan itu menggantung tanpa klarifikasi.",
        "C": "Skor 3 — mengakui bahwa Anda yang menyusun laporan itu dan meminta maaf memang meredakan suasana, tetapi mengakui sesuatu yang tidak Anda lakukan dan mengaburkan fakta serah terima tugas.",
        "D": "Skor 4 — menjelaskan dengan tenang bahwa Anda hanya membantu bagian yang tertinggal saat ia cuti dan menunjukkan catatan serah terima tugasnya itu baik, tetapi tanpa mengakui kontribusinya sebagai penanggung jawab laporan ia tetap merasa jasanya diabaikan.",
        "E": "Skor 5 — menjelaskan dengan tenang bahwa Anda hanya membantu bagian yang tertinggal saat ia cuti, menunjukkan catatan serah terima tugasnya, mengakui kontribusinya sebagai penanggung jawab laporan, dan mengusulkan agar pembagian tugas ke depan ditulis jelas."
      },
      "exp": "Jawaban terbaik adalah menjelaskan dengan tenang bahwa Anda hanya membantu bagian yang tertinggal saat ia cuti, menunjukkan catatan serah terima tugasnya, mengakui kontribusinya sebagai penanggung jawab laporan, dan mengusulkan agar pembagian tugas ke depan ditulis jelas. Klarifikasi yang tenang meluruskan fakta tanpa mempermalukan rekan, dan usulan pembagian tugas tertulis mencegah tuduhan serupa terulang.",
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
      "code": "SKD2-TKP-21",
      "sec": "TKP",
      "secNo": 21,
      "cat": "Sosial Budaya",
      "type": "Penempatan baru & adaptasi lingkungan",
      "q": "Anda ditugaskan di kantor kecamatan terpencil yang sinyal internetnya sangat lemah, sehingga verifikasi data warga sering tertunda. Warga mengeluh karena pengurusan surat mereka lambat, padahal mereka harus menempuh perjalanan berjam-jam untuk sampai ke kantor. Sebagian warga mulai mengurus lewat calo dengan biaya tambahan. Sikap Anda adalah…",
      "options": [
        "Menjelaskan kondisi sinyal itu dengan jujur kepada warga, mengusulkan jadwal pelayanan dengan pencatatan manual yang diverifikasi begitu sinyal tersedia, memberi tanda terima yang jelas, dan melaporkan kendala sinyal itu agar diusulkan pemasangan jaringan yang lebih baik.",
        "Membiarkan warga memakai calo karena itu pilihan mereka sendiri.",
        "Menyuruh warga menunggu sampai sinyal membaik tanpa memberi tanda terima atau kepastian.",
        "Memproses surat warga tanpa verifikasi data agar cepat selesai, meski berisiko salah.",
        "Menjelaskan kondisi sinyal itu dan memakai pencatatan manual dengan tanda terima, tetapi tidak melaporkan kendala itu agar diusulkan perbaikan jaringan."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — menjelaskan kondisi sinyal itu dengan jujur kepada warga, mengusulkan jadwal pelayanan dengan pencatatan manual yang diverifikasi begitu sinyal tersedia, memberi tanda terima yang jelas, dan melaporkan kendala sinyal itu agar diusulkan pemasangan jaringan yang lebih baik.",
        "B": "Skor 1 — membiarkan warga memakai calo karena itu pilihan mereka sendiri membiarkan warga membayar biaya tambahan untuk layanan yang seharusnya gratis.",
        "C": "Skor 2 — menyuruh warga menunggu sampai sinyal membaik tanpa memberi tanda terima atau kepastian membiarkan warga yang menempuh perjalanan berjam-jam pulang tanpa kejelasan.",
        "D": "Skor 3 — memproses surat warga tanpa verifikasi data agar cepat selesai memang menyelesaikan keluhan sesaat, tetapi berisiko menerbitkan surat dengan data yang salah.",
        "E": "Skor 4 — menjelaskan kondisi sinyal itu dan memakai pencatatan manual dengan tanda terima itu baik, tetapi tanpa melaporkan kendala itu agar diusulkan perbaikan jaringan masalah yang sama akan terus berulang."
      },
      "exp": "Jawaban terbaik adalah menjelaskan kondisi sinyal itu dengan jujur, memakai pencatatan manual yang diverifikasi begitu sinyal tersedia, memberi tanda terima yang jelas, dan melaporkan kendala sinyal itu agar diusulkan pemasangan jaringan yang lebih baik. Adaptasi di daerah terpencil berarti memberi solusi sementara yang sah dan kepastian kepada warga, sekaligus memperjuangkan perbaikan infrastruktur agar masalahnya tidak berulang.",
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
      "id": 87,
      "code": "SKD2-TKP-22",
      "sec": "TKP",
      "secNo": 22,
      "cat": "Jejaring Kerja",
      "type": "Berbagi informasi & membantu rekan",
      "q": "Anda menemukan bahwa data penerima bantuan yang dikirim rekan Anda ke pemerintah pusat minggu lalu salah mencantumkan jumlah penerima di dua desa: desa A tercatat 120 padahal 210, desa B tercatat 210 padahal 120 — jumlahnya tertukar. Rekan itu sedang cuti dan tidak bisa dihubungi, sementara pusat sudah memakai data itu untuk menyusun alokasi anggaran. Sikap Anda adalah…",
      "options": [
        "Membiarkannya karena bukan Anda yang mengirim data itu.",
        "Memperbaiki data itu diam-diam tanpa memberi tahu siapa pun agar rekan Anda tidak ditegur.",
        "Segera memeriksa ulang data sumbernya, menyusun koreksi beserta bukti yang benar, melaporkannya kepada atasan dengan jujur, dan mengusulkan surat koreksi resmi ke pusat sebelum alokasi anggaran ditetapkan.",
        "Menunggu rekan Anda kembali dari cuti agar ia sendiri yang memperbaiki kesalahannya.",
        "Melaporkan kesalahan itu kepada atasan dan menyusun koreksinya, tetapi menunda pengiriman surat koreksi ke pusat sampai rekan Anda kembali."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — membiarkannya karena bukan Anda yang mengirim data itu membiarkan alokasi anggaran pusat disusun dari data yang salah.",
        "B": "Skor 2 — memperbaiki data itu diam-diam tanpa memberi tahu siapa pun memang membetulkan angka, tetapi tanpa jejak resmi pusat tidak tahu data mana yang benar.",
        "C": "Skor 5 — segera memeriksa ulang data sumbernya, menyusun koreksi beserta bukti yang benar, melaporkannya kepada atasan dengan jujur, dan mengusulkan surat koreksi resmi ke pusat sebelum alokasi anggaran ditetapkan.",
        "D": "Skor 3 — menunggu rekan Anda kembali dari cuti agar ia sendiri yang memperbaiki memang menghormati tanggung jawabnya, tetapi alokasi anggaran bisa telanjur ditetapkan dari data yang salah.",
        "E": "Skor 4 — melaporkan kesalahan itu kepada atasan dan menyusun koreksinya itu baik, tetapi menunda surat koreksi ke pusat sampai rekan Anda kembali membuat perbaikan itu terlambat."
      },
      "exp": "Jawaban terbaik adalah segera memeriksa ulang data sumbernya, menyusun koreksi beserta bukti yang benar, melaporkannya kepada atasan dengan jujur, dan mengusulkan surat koreksi resmi ke pusat sebelum alokasi anggaran ditetapkan. Kesalahan data yang sudah sampai ke pusat harus diperbaiki lewat jalur resmi dan secepatnya, bukan ditutupi atau ditunda sampai rekan yang bersangkutan kembali.",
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
      "id": 88,
      "code": "SKD2-TKP-23",
      "sec": "TKP",
      "secNo": 23,
      "cat": "Adaptasi TIK",
      "type": "Etika digital & keamanan data",
      "q": "Seorang rekan kerja terbiasa mengirimkan foto KTP dan data warga lewat grup WhatsApp pribadi agar pekerjaannya cepat selesai, dan ia mengajak Anda melakukan hal yang sama. Anda tahu data itu bisa disalahgunakan bila tersebar, tetapi rekan itu berkata semua orang di kantor sudah melakukannya dan tidak pernah ada masalah. Sikap Anda adalah…",
      "options": [
        "Mengikuti cara rekan itu karena semua orang di kantor sudah melakukannya.",
        "Membiarkan rekan itu dan tidak ikut mengirim, tetapi tidak menegur atau melaporkan kebiasaan itu.",
        "Menegur rekan itu dengan kasar di depan rekan lain agar ia malu dan berhenti.",
        "Menolak mengikuti cara itu dan menjelaskan risikonya kepada rekan tersebut, tetapi tidak mengusulkan cara berbagi data yang aman.",
        "Menolak mengikuti cara itu, menjelaskan risiko kebocoran data pribadi warga kepada rekan tersebut, mengusulkan saluran resmi yang aman untuk berbagi data, dan melaporkan kebiasaan itu kepada atasan bila terus berlanjut."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — mengikuti cara rekan itu karena semua orang sudah melakukannya berarti ikut menyebarkan data pribadi warga lewat saluran yang tidak aman.",
        "B": "Skor 2 — membiarkan rekan itu dan tidak ikut mengirim memang menjaga diri Anda sendiri, tetapi kebiasaan berbahaya itu terus berjalan dan data warga tetap berisiko bocor.",
        "C": "Skor 3 — menegur rekan itu dengan kasar di depan rekan lain memang membuatnya berhenti sesaat, tetapi mempermalukannya di depan umum merusak hubungan kerja.",
        "D": "Skor 4 — menolak mengikuti cara itu dan menjelaskan risikonya kepada rekan tersebut itu baik, tetapi tanpa mengusulkan cara berbagi data yang aman rekan itu tidak punya pengganti yang benar.",
        "E": "Skor 5 — menolak mengikuti cara itu, menjelaskan risiko kebocoran data pribadi warga kepada rekan tersebut, mengusulkan saluran resmi yang aman untuk berbagi data, dan melaporkan kebiasaan itu kepada atasan bila terus berlanjut."
      },
      "exp": "Jawaban terbaik adalah menolak mengikuti cara itu, menjelaskan risiko kebocoran data pribadi warga, mengusulkan saluran resmi yang aman untuk berbagi data, dan melaporkan kebiasaan itu kepada atasan bila terus berlanjut. Etika digital berarti tidak ikut dalam kebiasaan yang membahayakan data warga hanya karena sudah biasa, dan memberi jalan keluar yang aman serta menindaklanjutinya bila kebiasaan itu berlanjut.",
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
      "id": 89,
      "code": "SKD2-TKP-24",
      "sec": "TKP",
      "secNo": 24,
      "cat": "Jejaring Kerja",
      "type": "Kolaborasi lintas unit/instansi",
      "q": "Program pencegahan stunting di kecamatan Anda melibatkan dinas kesehatan yang memegang data balita, dinas pendidikan yang memegang data PAUD, dan pemerintah desa yang memegang data keluarga penerima. Ketiganya memakai daftar yang berbeda, padahal pembagian paket makanan tambahan harus dimulai minggu depan dan para ibu sudah menunggu. Sikap Anda adalah…",
      "options": [
        "Memakai daftar dinas kesehatan saja karena data balita dianggap paling penting, dan mengabaikan dua daftar lainnya.",
        "Melaporkan perbedaan daftar itu ke camat dan menunggu arahan tanpa berkoordinasi dengan pihak lain.",
        "Mengirim surat kepada ketiga pihak berisi daftar versi Anda dan meminta mereka menyesuaikan.",
        "Menghubungi ketiga pihak, menjelaskan perbedaan daftar itu, dan mengusulkan pertemuan untuk menyamakan data.",
        "Mengundang perwakilan ketiga pihak duduk bersama, membandingkan kriteria dan daftar masing-masing, menyepakati satu daftar penerima yang terverifikasi, lalu membagi peran dan jadwal pembagian yang disetujui bersama."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — memakai daftar dinas kesehatan saja dan mengabaikan dua daftar lain membuat bantuan tidak tepat sasaran dan merusak kerja sama tiga pihak.",
        "B": "Skor 2 — melaporkan perbedaan daftar ke camat memang benar, tetapi menunggu arahan tanpa mencoba berkoordinasi membiarkan pembagian paket tertunda.",
        "C": "Skor 3 — mengirim surat berisi daftar versi sendiri dan meminta pihak lain menyesuaikan adalah keputusan sepihak yang tidak menyelesaikan perbedaan kriteria.",
        "D": "Skor 4 — menghubungi ketiga pihak, menjelaskan perbedaan daftar, dan mengusulkan pertemuan untuk menyamakan data itu baik, tetapi belum menyepakati daftar terverifikasi dan pembagian peran serta jadwal.",
        "E": "Skor 5 — mengundang perwakilan ketiga pihak duduk bersama, membandingkan kriteria dan daftar masing-masing, menyepakati satu daftar penerima yang terverifikasi, lalu membagi peran dan jadwal pembagian yang disetujui bersama."
      },
      "exp": "Jawaban terbaik adalah mengundang perwakilan ketiga pihak duduk bersama, membandingkan kriteria dan daftar masing-masing, menyepakati satu daftar penerima yang terverifikasi, lalu membagi peran dan jadwal pembagian yang disetujui bersama. Kolaborasi langsung seperti ini menyelesaikan akar perbedaan data, sehingga bantuan tepat sasaran dan pembagian tidak tertunda karena masing-masing pihak memakai daftar sendiri.",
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
      "id": 90,
      "code": "SKD2-TKP-25",
      "sec": "TKP",
      "secNo": 25,
      "cat": "Adaptasi TIK",
      "type": "Membantu rekan gagap teknologi",
      "q": "Seorang rekan senior yang akan pensiun dua tahun lagi kesulitan memakai aplikasi absensi daring yang baru dan sudah tiga kali terlambat tercatat hadir, sehingga tunjangan kinerjanya terancam berkurang. Ia malu bertanya karena merasa sudah tua dan takut dianggap tidak mampu. Sikap Anda adalah…",
      "options": [
        "Membiarkannya karena absensi adalah tanggung jawabnya sendiri.",
        "Mendekatinya dengan sopan, menenangkannya, mengajarkan aplikasi itu langkah demi langkah dengan sabar, memberinya catatan bergambar yang mudah diikuti, dan menemaninya sampai ia bisa melakukannya sendiri.",
        "Mengisikan absensinya setiap hari agar tunjangannya tidak berkurang.",
        "Melaporkan kesulitannya kepada atasan agar ia diberi keringanan khusus.",
        "Mengajarkan aplikasi itu kepadanya dengan sabar dan memberinya catatan bergambar, tetapi tidak menemaninya sampai ia bisa melakukannya sendiri."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — membiarkannya karena absensi adalah tanggung jawabnya sendiri membiarkan tunjangan kinerjanya berkurang karena kesulitan yang sebenarnya bisa dibantu.",
        "B": "Skor 5 — mendekatinya dengan sopan, menenangkannya, mengajarkan aplikasi itu langkah demi langkah dengan sabar, memberinya catatan bergambar yang mudah diikuti, dan menemaninya sampai ia bisa melakukannya sendiri.",
        "C": "Skor 2 — mengisikan absensinya setiap hari agar tunjangannya tidak berkurang memang menolongnya sesaat, tetapi itu memalsukan kehadiran dan membuatnya tetap tidak bisa memakai aplikasi itu.",
        "D": "Skor 3 — melaporkan kesulitannya kepada atasan agar ia diberi keringanan khusus memang menyampaikan masalah, tetapi tanpa mengajarinya ia tetap tidak bisa memakai aplikasi itu.",
        "E": "Skor 4 — mengajarkan aplikasi itu kepadanya dengan sabar dan memberinya catatan bergambar itu baik, tetapi tanpa menemaninya sampai ia bisa melakukannya sendiri ia bisa kembali bingung keesokan harinya."
      },
      "exp": "Jawaban terbaik adalah mendekatinya dengan sopan, menenangkannya, mengajarkan aplikasi itu langkah demi langkah dengan sabar, memberinya catatan bergambar yang mudah diikuti, dan menemaninya sampai ia bisa melakukannya sendiri. Membantu rekan yang gagap teknologi berarti mengajar dengan sabar dan menjaga harga dirinya, sampai ia mandiri — bukan mengerjakan untuknya atau membiarkannya menanggung akibatnya sendiri.",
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
      "id": 91,
      "code": "SKD2-TKP-26",
      "sec": "TKP",
      "secNo": 26,
      "cat": "Anti Radikalisme",
      "type": "Menolak ajakan paham radikal",
      "q": "Seorang rekan kerja mengajak Anda bergabung ke kelompok kajian di luar kantor yang mengajarkan bahwa sistem negara harus diganti dengan sistem lain yang mereka anggap lebih sesuai ajaran agama, dan bahwa pegawai negeri yang setia pada Pancasila dianggap keliru. Ia berkata kelompok itu hanya berdiskusi dan tidak pernah berbuat kekerasan. Sikap Anda adalah…",
      "options": [
        "Bergabung dengan kelompok itu karena hanya berdiskusi dan tidak ada kekerasan.",
        "Menolak bergabung tetapi membiarkan rekan itu mengajak pegawai lain tanpa menegur.",
        "Menolak bergabung dan menegur rekan itu dengan kasar di depan pegawai lain.",
        "Menolak bergabung dan menjelaskan bahwa ajaran itu bertentangan dengan Pancasila, tetapi tidak melaporkan ajakan itu kepada atasan.",
        "Menolak bergabung dengan tegas, menjelaskan bahwa ajaran mengganti dasar negara bertentangan dengan Pancasila, dan melaporkan ajakan itu kepada atasan sesuai prosedur agar dapat ditindaklanjuti."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — bergabung dengan kelompok itu karena hanya berdiskusi dan tidak ada kekerasan berarti ikut dalam kelompok yang mengajarkan penggantian dasar negara.",
        "B": "Skor 2 — menolak bergabung tetapi membiarkan rekan itu mengajak pegawai lain tanpa menegur membiarkan ajaran itu menyebar ke pegawai lain.",
        "C": "Skor 3 — menolak bergabung dan menegur rekan itu dengan kasar di depan pegawai lain memang menunjukkan penolakan, tetapi mempermalukannya di depan umum dan tidak ada tindak lanjut resmi.",
        "D": "Skor 4 — menolak bergabung dan menjelaskan bahwa ajaran itu bertentangan dengan Pancasila itu baik, tetapi tanpa melaporkan ajakan itu kepada atasan tidak ada tindak lanjut terhadap penyebarannya.",
        "E": "Skor 5 — menolak bergabung dengan tegas, menjelaskan bahwa ajaran mengganti dasar negara bertentangan dengan Pancasila, dan melaporkan ajakan itu kepada atasan sesuai prosedur agar dapat ditindaklanjuti."
      },
      "exp": "Jawaban terbaik adalah menolak bergabung dengan tegas, menjelaskan bahwa ajaran mengganti dasar negara bertentangan dengan Pancasila, dan melaporkan ajakan itu kepada atasan sesuai prosedur agar dapat ditindaklanjuti. Ajakan yang tampak hanya diskusi tetap berbahaya bila isinya menuntut penggantian dasar negara, dan penolakan pribadi harus dilengkapi laporan resmi agar penyebarannya ditindaklanjuti.",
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
      "id": 92,
      "code": "SKD2-TKP-27",
      "sec": "TKP",
      "secNo": 27,
      "cat": "Profesionalisme",
      "type": "Akuntabilitas & integritas (whistleblowing)",
      "q": "Anda melihat seorang rekan memungut biaya tambahan di luar tarif resmi dari warga yang mengurus surat, dengan alasan biaya itu untuk mempercepat proses. Warga itu membayar karena takut urusannya dipersulit, dan rekan lain yang mengetahui hal itu memilih diam karena tidak mau bermasalah dengan rekan tersebut. Sikap Anda adalah…",
      "options": [
        "Ikut diam seperti rekan lain karena bukan urusan Anda.",
        "Mengumpulkan bukti secukupnya, menegur rekan itu secara pribadi agar berhenti, dan bila ia tetap melakukannya, melaporkan perbuatan itu kepada atasan sesuai prosedur.",
        "Menegur rekan itu dengan keras di depan warga agar ia malu.",
        "Melaporkan rekan itu kepada atasan tanpa menegur atau memastikan lebih dulu apa yang sebenarnya terjadi.",
        "Menegur rekan itu secara pribadi agar berhenti, tetapi tidak melaporkannya bila ia tetap melakukannya."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — ikut diam seperti rekan lain karena bukan urusan Anda membiarkan pungutan liar terus merugikan warga yang takut urusannya dipersulit.",
        "B": "Skor 5 — mengumpulkan bukti secukupnya, menegur rekan itu secara pribadi agar berhenti, dan bila ia tetap melakukannya, melaporkan perbuatan itu kepada atasan sesuai prosedur.",
        "C": "Skor 2 — menegur rekan itu dengan keras di depan warga memang membuatnya berhenti sesaat, tetapi mempermalukannya di depan umum merusak hubungan kerja dan citra kantor.",
        "D": "Skor 3 — melaporkan rekan itu kepada atasan tanpa menegur atau memastikan lebih dulu apa yang sebenarnya terjadi memang menempuh jalur resmi, tetapi tanpa bukti dan teguran lebih dulu laporan itu lemah.",
        "E": "Skor 4 — menegur rekan itu secara pribadi agar berhenti itu baik, tetapi tanpa melaporkannya bila ia tetap melakukannya pungutan itu bisa berlanjut diam-diam."
      },
      "exp": "Jawaban terbaik adalah mengumpulkan bukti secukupnya, menegur rekan itu secara pribadi agar berhenti, dan bila ia tetap melakukannya, melaporkan perbuatan itu kepada atasan sesuai prosedur. Integritas ditegakkan bertahap: teguran pribadi memberi kesempatan berhenti, dan laporan resmi menjadi jalan bila teguran tidak diindahkan — bukan diam, bukan pula mempermalukan di depan warga.",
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
      "id": 93,
      "code": "SKD2-TKP-28",
      "sec": "TKP",
      "secNo": 28,
      "cat": "Adaptasi TIK",
      "type": "Membantu rekan gagap teknologi",
      "q": "Seorang rekan yang akan pensiun enam bulan lagi menolak mempelajari aplikasi pelaporan baru dengan alasan pekerjaannya selama ini baik-baik saja tanpa aplikasi itu dan ia tidak mau repot di akhir masa kerjanya. Akibatnya, bagian laporannya selalu dikerjakan rekan lain dan beban tim bertambah. Sikap Anda adalah…",
      "options": [
        "Mengajaknya berbicara dengan hormat, menjelaskan bahwa aplikasi itu wajib dipakai semua pegawai, menawarinya bantuan belajar bertahap sesuai kemampuannya, dan membagi tugasnya sementara agar beban tim tetap seimbang sampai ia bisa.",
        "Membiarkannya dan terus mengerjakan bagiannya tanpa protes.",
        "Melaporkan penolakannya kepada atasan agar ia diberi sanksi.",
        "Memaksanya mengikuti pelatihan aplikasi itu tanpa mendengarkan alasannya.",
        "Menawarinya bantuan belajar dan membagi tugasnya sementara, tetapi tanpa menjelaskan bahwa aplikasi itu wajib dipakai semua pegawai."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — mengajaknya berbicara dengan hormat, menjelaskan bahwa aplikasi itu wajib dipakai semua pegawai, menawarinya bantuan belajar bertahap sesuai kemampuannya, dan membagi tugasnya sementara agar beban tim tetap seimbang sampai ia bisa.",
        "B": "Skor 2 — membiarkannya dan terus mengerjakan bagiannya tanpa protes memang menjaga hubungan, tetapi beban tim terus bertambah dan ia tidak pernah belajar.",
        "C": "Skor 1 — melaporkan penolakannya kepada atasan agar ia diberi sanksi memang menegakkan aturan, tetapi tanpa mencoba membantunya lebih dulu sanksi itu merusak hubungan di akhir masa kerjanya.",
        "D": "Skor 3 — memaksanya mengikuti pelatihan aplikasi itu tanpa mendengarkan alasannya memang membuatnya hadir di pelatihan, tetapi dengan paksaan ia tidak akan belajar dengan baik.",
        "E": "Skor 4 — menawarinya bantuan belajar dan membagi tugasnya sementara itu baik, tetapi tanpa menjelaskan bahwa aplikasi itu wajib dipakai semua pegawai ia bisa terus menolak dengan alasan yang sama."
      },
      "exp": "Jawaban terbaik adalah mengajaknya berbicara dengan hormat, menjelaskan bahwa aplikasi itu wajib dipakai semua pegawai, menawarinya bantuan belajar bertahap sesuai kemampuannya, dan membagi tugasnya sementara agar beban tim tetap seimbang sampai ia bisa. Penolakan belajar di akhir masa kerja dihadapi dengan penjelasan yang hormat, bantuan yang disesuaikan, dan pembagian beban sementara — bukan dengan paksaan atau laporan sanksi.",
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
      "code": "SKD2-TKP-29",
      "sec": "TKP",
      "secNo": 29,
      "cat": "Profesionalisme",
      "type": "Pengembangan kompetensi diri",
      "q": "Unit Anda membuka pelatihan daring tentang pelayanan prima yang biayanya ditanggung sendiri oleh peserta dan dilaksanakan di luar jam kerja selama empat akhir pekan. Anda sudah lama ingin meningkatkan kemampuan melayani warga, tetapi akhir pekan Anda biasanya dipakai membantu keluarga dan tabungan Anda terbatas. Sikap Anda adalah…",
      "options": [
        "Mengikuti pelatihan itu dengan mengatur ulang jadwal keluarga dan menyisihkan tabungan, karena kemampuan melayani warga adalah bagian dari tanggung jawab profesional Anda.",
        "Tidak mengikuti pelatihan itu karena biayanya ditanggung sendiri dan waktunya di luar jam kerja.",
        "Mengikuti pelatihan itu tetapi hanya pada pertemuan pertama, lalu berhenti di tengah jalan.",
        "Tidak mengikuti pelatihan itu dan mengajak rekan lain juga tidak ikut karena pelatihan berbayar dianggap tidak adil.",
        "Mencari materi pelatihan serupa yang gratis dan mempelajarinya sendiri, sambil menabung untuk mengikuti pelatihan berbayar itu berikutnya."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — mengikuti pelatihan itu dengan mengatur ulang jadwal keluarga dan menyisihkan tabungan, karena kemampuan melayani warga adalah bagian dari tanggung jawab profesional Anda.",
        "B": "Skor 2 — tidak mengikuti pelatihan itu karena biayanya ditanggung sendiri dan waktunya di luar jam kerja memang menghemat biaya dan waktu, tetapi kemampuan melayani warga tidak berkembang.",
        "C": "Skor 3 — mengikuti pelatihan itu tetapi hanya pada pertemuan pertama, lalu berhenti di tengah jalan, membuang biaya dan waktu tanpa mendapatkan manfaat penuh pelatihan.",
        "D": "Skor 1 — tidak mengikuti pelatihan itu dan mengajak rekan lain juga tidak ikut karena pelatihan berbayar dianggap tidak adil menghalangi pengembangan diri orang lain.",
        "E": "Skor 4 — mencari materi pelatihan serupa yang gratis dan mempelajarinya sendiri, sambil menabung untuk mengikuti pelatihan berbayar itu berikutnya, adalah pengembangan diri yang realistis sesuai kemampuan."
      },
      "exp": "Jawaban terbaik adalah mengikuti pelatihan itu dengan mengatur ulang jadwal keluarga dan menyisihkan tabungan, karena kemampuan melayani warga adalah bagian dari tanggung jawab profesional Anda. Pengembangan kompetensi kadang menuntut pengorbanan waktu dan biaya sendiri, dan pegawai profesional mengaturnya dengan sungguh-sungguh — bukan menolaknya atau berhenti di tengah jalan.",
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
      "id": 95,
      "code": "SKD2-TKP-30",
      "sec": "TKP",
      "secNo": 30,
      "cat": "Profesionalisme",
      "type": "Rahasia jabatan & etika profesi",
      "q": "Seorang kerabat dekat Anda meminta daftar nama dan alamat penerima bantuan sosial dengan alasan ia ingin menyalurkan sedekah pribadi kepada mereka. Ia menekankan bahwa niatnya baik dan tidak akan menyalahgunakan data itu, tetapi Anda tahu data penerima bantuan adalah data yang dilindungi dan tidak boleh dibagikan tanpa izin. Sikap Anda adalah…",
      "options": [
        "Memberikan data itu karena ia kerabat dekat dan niatnya baik.",
        "Memberikan sebagian data itu saja, misalnya nama tanpa alamat.",
        "Menolak dengan kasar dan menuduhnya hendak menyalahgunakan data.",
        "Menolak memberikan data itu dan menjelaskan aturannya, tetapi tidak menawarkan jalan lain baginya untuk bersedekah.",
        "Menolak memberikan data itu dengan sopan, menjelaskan bahwa data penerima bantuan dilindungi aturan, dan mengarahkannya menyalurkan sedekah lewat lembaga resmi atau program bantuan yang sudah ada."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — memberikan data itu karena ia kerabat dekat dan niatnya baik tetap membagikan data yang dilindungi tanpa izin, meski niatnya baik.",
        "B": "Skor 2 — memberikan sebagian data itu saja, misalnya nama tanpa alamat, tetap membagikan data pribadi warga yang dilindungi tanpa izin mereka.",
        "C": "Skor 3 — menolak dengan kasar dan menuduhnya hendak menyalahgunakan data memang melindungi data itu, tetapi merusak hubungan keluarga tanpa alasan yang jelas.",
        "D": "Skor 4 — menolak memberikan data itu dan menjelaskan aturannya itu baik, tetapi tanpa menawarkan jalan lain baginya untuk bersedekah niat baiknya tidak tersalurkan.",
        "E": "Skor 5 — menolak memberikan data itu dengan sopan, menjelaskan bahwa data penerima bantuan dilindungi aturan, dan mengarahkannya menyalurkan sedekah lewat lembaga resmi atau program bantuan yang sudah ada."
      },
      "exp": "Jawaban terbaik adalah menolak memberikan data itu dengan sopan, menjelaskan bahwa data penerima bantuan dilindungi aturan, dan mengarahkannya menyalurkan sedekah lewat lembaga resmi atau program bantuan yang sudah ada. Rahasia jabatan dijaga tanpa memandang kedekatan atau niat baik peminta, dan niat baik itu tetap diberi jalan yang sah.",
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
      "id": 96,
      "code": "SKD2-TKP-31",
      "sec": "TKP",
      "secNo": 31,
      "cat": "Adaptasi TIK",
      "type": "Belajar sistem/aplikasi baru",
      "q": "Kantor Anda memindahkan seluruh data pelayanan ke sistem baru, tetapi sebagian data lama tidak cocok formatnya sehingga nama dan alamat beberapa warga tercatat ganda atau hilang. Warga yang datanya hilang mulai berdatangan dan mengeluh, sementara pimpinan meminta migrasi selesai minggu ini. Sikap Anda sebagai anggota tim migrasi adalah…",
      "options": [
        "Melanjutkan migrasi apa adanya dan membiarkan data yang hilang ditangani belakangan tanpa pendataan.",
        "Menghentikan migrasi dan kembali memakai sistem lama tanpa memberi tahu pimpinan.",
        "Mendata warga yang datanya bermasalah, memverifikasi ulang data mereka dengan dokumen asli, memperbaiki data itu di sistem baru secara bertahap, dan melaporkan perkembangan serta kendalanya kepada pimpinan secara berkala.",
        "Meminta warga yang datanya hilang mengisi ulang semua datanya dari awal tanpa pendampingan.",
        "Mendata dan memperbaiki data warga yang bermasalah itu, tetapi tidak melaporkan perkembangan dan kendalanya kepada pimpinan."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — melanjutkan migrasi apa adanya dan membiarkan data yang hilang ditangani belakangan tanpa pendataan membuat data warga yang hilang tidak pernah tertangani.",
        "B": "Skor 2 — menghentikan migrasi dan kembali memakai sistem lama tanpa memberi tahu pimpinan memang menyelesaikan keluhan sesaat, tetapi mengabaikan perintah pimpinan dan membuang pekerjaan migrasi yang sudah berjalan.",
        "C": "Skor 5 — mendata warga yang datanya bermasalah, memverifikasi ulang data mereka dengan dokumen asli, memperbaiki data itu di sistem baru secara bertahap, dan melaporkan perkembangan serta kendalanya kepada pimpinan secara berkala.",
        "D": "Skor 3 — meminta warga yang datanya hilang mengisi ulang semua datanya dari awal tanpa pendampingan memang memberi jalan, tetapi membebani warga atas kesalahan sistem.",
        "E": "Skor 4 — mendata dan memperbaiki data warga yang bermasalah itu baik, tetapi tanpa melaporkan perkembangan dan kendalanya kepada pimpinan tidak ada yang tahu migrasi itu terhambat."
      },
      "exp": "Jawaban terbaik adalah mendata warga yang datanya bermasalah, memverifikasi ulang data mereka dengan dokumen asli, memperbaiki data itu di sistem baru secara bertahap, dan melaporkan perkembangan serta kendalanya kepada pimpinan secara berkala. Migrasi sistem yang bermasalah diselesaikan dengan pendataan yang tertib, verifikasi dokumen asli, dan pelaporan berkala — bukan dengan mengabaikan data yang hilang atau menghentikan migrasi diam-diam.",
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
      "id": 97,
      "code": "SKD2-TKP-32",
      "sec": "TKP",
      "secNo": 32,
      "cat": "Sosial Budaya",
      "type": "Toleransi & keragaman",
      "q": "Sejumlah warga menolak rencana pembangunan rumah ibadah umat beragama lain di dekat permukiman mereka dengan alasan akan menimbulkan keramaian, sementara umat yang hendak membangun itu sudah memenuhi syarat izin dan sudah tinggal lama di lingkungan itu. Ketegangan mulai muncul di antara kedua kelompok dan perangkat desa meminta Anda membantu menengahi. Sikap Anda adalah…",
      "options": [
        "Mendukung penolakan warga karena mereka mayoritas di lingkungan itu.",
        "Membela umat yang hendak membangun itu tanpa mendengarkan keberatan warga sekitar.",
        "Meminta pembangunan itu dipindah ke tempat lain yang jauh dari permukiman tanpa musyawarah.",
        "Mengajak kedua pihak bermusyawarah, mendengarkan keberatan warga dan menjelaskan hak beribadah yang dijamin aturan, mencari kesepakatan tentang pengaturan kegiatan agar tidak mengganggu, dan memastikan izin diproses sesuai syarat yang berlaku.",
        "Mengajak kedua pihak bermusyawarah dan mencari kesepakatan tentang pengaturan kegiatan, tetapi tidak menjelaskan hak beribadah dan syarat izin yang berlaku."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — mendukung penolakan warga karena mereka mayoritas mengabaikan hak beribadah umat yang sudah memenuhi syarat izin.",
        "B": "Skor 2 — membela umat yang hendak membangun itu tanpa mendengarkan keberatan warga sekitar membuat warga merasa tidak didengar dan ketegangan semakin besar.",
        "C": "Skor 3 — meminta pembangunan dipindah ke tempat lain yang jauh memang meredakan ketegangan sesaat, tetapi tanpa musyawarah umat yang berhak membangun merasa dipinggirkan.",
        "D": "Skor 5 — mengajak kedua pihak bermusyawarah, mendengarkan keberatan warga dan menjelaskan hak beribadah yang dijamin aturan, mencari kesepakatan tentang pengaturan kegiatan agar tidak mengganggu, dan memastikan izin diproses sesuai syarat yang berlaku.",
        "E": "Skor 4 — mengajak kedua pihak bermusyawarah dan mencari kesepakatan tentang pengaturan kegiatan itu baik, tetapi tanpa menjelaskan hak beribadah dan syarat izin yang berlaku warga tidak memahami dasar keputusannya."
      },
      "exp": "Jawaban terbaik adalah mengajak kedua pihak bermusyawarah, mendengarkan keberatan warga dan menjelaskan hak beribadah yang dijamin aturan, mencari kesepakatan tentang pengaturan kegiatan agar tidak mengganggu, dan memastikan izin diproses sesuai syarat yang berlaku. Toleransi ditegakkan lewat musyawarah yang mendengarkan kedua pihak dan berpegang pada aturan, bukan dengan memihak mayoritas atau mengabaikan keberatan warga.",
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
      "id": 98,
      "code": "SKD2-TKP-33",
      "sec": "TKP",
      "secNo": 33,
      "cat": "Sosial Budaya",
      "type": "Gotong royong & kepedulian",
      "q": "Warga di sebuah dusun menolak membayar iuran perbaikan jalan desa yang rusak parah dengan alasan mereka sudah membayar pajak, sementara dana desa tahun ini sudah habis untuk perbaikan jembatan. Jalan itu satu-satunya akses anak-anak ke sekolah dan hasil panen ke pasar, dan musim hujan akan segera tiba. Sikap Anda sebagai perangkat desa adalah…",
      "options": [
        "Mengajak warga bermusyawarah dengan terbuka, menjelaskan kondisi dana desa dan rincian kebutuhan perbaikan jalan, menyepakati iuran yang disesuaikan kemampuan masing-masing, dan melibatkan warga dalam pengerjaannya secara gotong royong.",
        "Memaksa warga membayar iuran dengan ancaman denda bila menolak.",
        "Membiarkan jalan itu rusak sampai dana desa tahun depan tersedia.",
        "Meminta warga yang mampu saja membayar iuran, tanpa melibatkan warga lain dalam musyawarah.",
        "Mengajak warga bermusyawarah dan menyepakati iuran sesuai kemampuan, tetapi tidak menjelaskan rincian dana desa dan kebutuhan perbaikannya."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — mengajak warga bermusyawarah dengan terbuka, menjelaskan kondisi dana desa dan rincian kebutuhan perbaikan jalan, menyepakati iuran yang disesuaikan kemampuan masing-masing, dan melibatkan warga dalam pengerjaannya secara gotong royong.",
        "B": "Skor 1 — memaksa warga membayar iuran dengan ancaman denda justru menimbulkan penolakan yang lebih besar dan merusak kepercayaan warga kepada perangkat desa.",
        "C": "Skor 2 — membiarkan jalan itu rusak sampai dana desa tahun depan tersedia mengabaikan akses anak-anak ke sekolah dan hasil panen ke pasar selama musim hujan.",
        "D": "Skor 3 — meminta warga yang mampu saja membayar iuran memang meringankan warga miskin, tetapi tanpa melibatkan warga lain dalam musyawarah keputusan itu tidak disepakati bersama.",
        "E": "Skor 4 — mengajak warga bermusyawarah dan menyepakati iuran sesuai kemampuan itu baik, tetapi tanpa menjelaskan rincian dana desa dan kebutuhan perbaikannya warga tidak memahami mengapa iuran itu diperlukan."
      },
      "exp": "Jawaban terbaik adalah mengajak warga bermusyawarah dengan terbuka, menjelaskan kondisi dana desa dan rincian kebutuhan perbaikan jalan, menyepakati iuran yang disesuaikan kemampuan masing-masing, dan melibatkan warga dalam pengerjaannya secara gotong royong. Gotong royong tumbuh dari keterbukaan soal keuangan desa dan kesepakatan yang adil, bukan dari paksaan atau keputusan sepihak.",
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
      "id": 99,
      "code": "SKD2-TKP-34",
      "sec": "TKP",
      "secNo": 34,
      "cat": "Pelayanan Publik",
      "type": "Menolak imbalan (tanpa pamrih)",
      "q": "Seorang warga menyelipkan uang di antara berkas permohonannya sambil berbisik agar berkasnya didahulukan, dan rekan kerja Anda yang melihat itu berkata pelan bahwa hal seperti itu sudah biasa dan sebaiknya diterima saja agar warga itu tidak tersinggung. Di belakang warga itu, antrean sudah panjang dan beberapa warga memperhatikan gerak-gerik Anda. Sikap Anda adalah…",
      "options": [
        "Menolak uang itu dengan sopan di hadapan warga tersebut, mengembalikannya, menjelaskan bahwa semua berkas dilayani sesuai urutan tanpa biaya tambahan, dan mengingatkan rekan Anda bahwa menerima uang dari warga melanggar aturan.",
        "Menerima uang itu diam-diam karena rekan Anda mengatakan hal itu sudah biasa.",
        "Menolak uang itu tetapi tidak menjelaskan alasannya, lalu melayani berkasnya seperti biasa.",
        "Menerima uang itu lalu memberikannya kepada rekan kerja Anda agar Anda tidak menikmatinya sendiri.",
        "Mengembalikan uang itu dengan sopan dan menjelaskan bahwa pelayanan tidak dipungut biaya tambahan, tetapi tidak menegur rekan Anda yang menyuruh menerimanya."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — menolak uang itu dengan sopan di hadapan warga tersebut, mengembalikannya, menjelaskan bahwa semua berkas dilayani sesuai urutan tanpa biaya tambahan, dan mengingatkan rekan Anda bahwa menerima uang dari warga melanggar aturan.",
        "B": "Skor 1 — menerima uang itu diam-diam karena sudah biasa tetap menerima pungutan atas pelayanan, yang merusak kepercayaan warga yang memperhatikan.",
        "C": "Skor 3 — menolak uang itu sudah benar, tetapi tanpa menjelaskan alasannya warga tidak memahami bahwa pelayanan tidak memerlukan biaya tambahan.",
        "D": "Skor 2 — menerima uang lalu memberikannya kepada rekan kerja tetap berarti menerima pungutan, hanya memindahkan siapa yang menikmatinya.",
        "E": "Skor 4 — mengembalikan uang itu dengan sopan dan menjelaskan bahwa pelayanan tidak dipungut biaya tambahan itu baik, tetapi tidak menegur rekan yang menyuruh menerimanya sehingga kebiasaan itu bisa berlanjut."
      },
      "exp": "Jawaban terbaik adalah menolak uang itu dengan sopan di hadapan warga tersebut, mengembalikannya, menjelaskan bahwa semua berkas dilayani sesuai urutan tanpa biaya tambahan, dan mengingatkan rekan Anda bahwa menerima uang dari warga melanggar aturan. Penolakan yang jelas dan terlihat warga lain menjaga kepercayaan publik, dan teguran kepada rekan mencegah kebiasaan itu berlanjut.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 5,
        "B": 1,
        "C": 3,
        "D": 2,
        "E": 4
      }
    },
    {
      "id": 100,
      "code": "SKD2-TKP-35",
      "sec": "TKP",
      "secNo": 35,
      "cat": "Profesionalisme",
      "type": "Akuntabilitas & integritas (whistleblowing)",
      "q": "Atasan Anda meminta Anda menandatangani laporan penggunaan dana kegiatan yang angkanya Anda ragukan kebenarannya, karena ada selisih antara jumlah yang tercatat dan bukti kwitansi yang Anda lihat. Atasan berkata laporan itu harus dikirim hari ini dan Anda tidak perlu khawatir karena ia yang bertanggung jawab. Sikap Anda adalah…",
      "options": [
        "Menandatangani laporan itu karena atasan yang bertanggung jawab.",
        "Menolak menandatangani untuk sementara, menunjukkan selisih angka dan bukti kwitansinya kepada atasan dengan sopan, dan meminta angka itu diperiksa ulang sebelum laporan dikirim.",
        "Menandatangani laporan itu tetapi mencatat keberatan Anda di secarik kertas pribadi.",
        "Menolak menandatangani dengan kasar dan menuduh atasan memalsukan laporan.",
        "Menolak menandatangani dan menunjukkan selisihnya, tetapi tidak meminta pemeriksaan ulang sehingga laporan itu tertahan tanpa kejelasan."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — menandatangani laporan itu karena atasan yang bertanggung jawab berarti ikut mengesahkan angka yang Anda ragukan kebenarannya.",
        "B": "Skor 5 — menolak menandatangani untuk sementara, menunjukkan selisih angka dan bukti kwitansinya kepada atasan dengan sopan, dan meminta angka itu diperiksa ulang sebelum laporan dikirim.",
        "C": "Skor 2 — menandatangani laporan itu tetapi mencatat keberatan Anda di secarik kertas pribadi tetap mengesahkan laporan yang diragukan, dan catatan pribadi itu tidak berpengaruh apa-apa.",
        "D": "Skor 3 — menolak menandatangani dengan kasar dan menuduh atasan memalsukan laporan memang melindungi Anda dari ikut mengesahkan, tetapi tuduhan tanpa pemeriksaan merusak hubungan kerja.",
        "E": "Skor 4 — menolak menandatangani dan menunjukkan selisihnya itu baik, tetapi tanpa meminta pemeriksaan ulang laporan itu tertahan tanpa kejelasan dan tenggatnya terlewat."
      },
      "exp": "Jawaban terbaik adalah menolak menandatangani untuk sementara, menunjukkan selisih angka dan bukti kwitansinya kepada atasan dengan sopan, dan meminta angka itu diperiksa ulang sebelum laporan dikirim. Tanda tangan adalah bentuk pertanggungjawaban pribadi yang tidak bisa dialihkan kepada atasan, dan keraguan atas angka harus diselesaikan dengan pemeriksaan ulang — bukan dengan menandatangani atau menuduh.",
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
      "id": 101,
      "code": "SKD2-TKP-36",
      "sec": "TKP",
      "secNo": 36,
      "cat": "Sosial Budaya",
      "type": "Gotong royong & kepedulian",
      "q": "Setelah banjir surut, drainase di permukiman warga tersumbat sampah dan lumpur sehingga air menggenang dan mulai menimbulkan bau. Sebagian warga enggan ikut membersihkannya karena merasa itu tugas petugas kebersihan, sementara petugas kebersihan hanya dua orang dan tidak sanggup membersihkan semuanya sebelum hujan berikutnya turun. Sikap Anda sebagai perangkat kelurahan adalah…",
      "options": [
        "Membiarkan drainase itu tersumbat sampai petugas kebersihan selesai membersihkannya sendiri.",
        "Memaksa warga membersihkan drainase dengan ancaman denda kebersihan.",
        "Membersihkan drainase itu sendiri bersama dua petugas kebersihan tanpa melibatkan warga.",
        "Mengajak warga bermusyawarah singkat, menjelaskan risiko penyakit bila genangan dibiarkan, membagi tugas per RT dengan jadwal yang jelas, dan ikut turun langsung membersihkan bersama warga.",
        "Mengajak warga bermusyawarah dan membagi tugas per RT, tetapi tidak ikut turun langsung membersihkan bersama mereka."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — membiarkan drainase itu tersumbat sampai petugas kebersihan selesai sendiri mengabaikan risiko penyakit dari genangan yang berbau itu.",
        "B": "Skor 2 — memaksa warga membersihkan drainase dengan ancaman denda kebersihan memang membuat warga bergerak, tetapi dengan paksaan dan kebencian, bukan kesadaran.",
        "C": "Skor 3 — membersihkan drainase itu sendiri bersama dua petugas kebersihan memang menunjukkan keteladanan, tetapi tanpa melibatkan warga pekerjaan itu tidak akan selesai sebelum hujan berikutnya.",
        "D": "Skor 5 — mengajak warga bermusyawarah singkat, menjelaskan risiko penyakit bila genangan dibiarkan, membagi tugas per RT dengan jadwal yang jelas, dan ikut turun langsung membersihkan bersama warga.",
        "E": "Skor 4 — mengajak warga bermusyawarah dan membagi tugas per RT itu baik, tetapi tanpa ikut turun langsung membersihkan bersama mereka warga merasa perintah itu hanya untuk mereka."
      },
      "exp": "Jawaban terbaik adalah mengajak warga bermusyawarah singkat, menjelaskan risiko penyakit bila genangan dibiarkan, membagi tugas per RT dengan jadwal yang jelas, dan ikut turun langsung membersihkan bersama warga. Gotong royong digerakkan dengan penjelasan risiko yang masuk akal, pembagian tugas yang jelas, dan keteladanan pemimpin yang ikut bekerja — bukan dengan paksaan atau perintah dari jauh.",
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
      "id": 102,
      "code": "SKD2-TKP-37",
      "sec": "TKP",
      "secNo": 37,
      "cat": "Anti Radikalisme",
      "type": "Menolak kekerasan & pemaksaan kehendak",
      "q": "Sekelompok warga mendatangi kantor Anda dan memaksa agar rumah ibadah umat beragama lain di desa mereka ditutup, dengan alasan ibadah mereka mengganggu ketenangan. Mereka mengancam akan menutup paksa rumah ibadah itu sendiri bila pemerintah tidak bertindak, sementara umat yang beribadah di sana sudah memiliki izin dan tinggal lama di desa itu. Sikap Anda adalah…",
      "options": [
        "Memenuhi tuntutan kelompok itu agar mereka tidak bertindak sendiri.",
        "Membiarkan kelompok itu menutup paksa rumah ibadah tersebut karena itu urusan warga.",
        "Mengusir kelompok itu dengan kasar tanpa mendengarkan tuntutan mereka.",
        "Menjelaskan bahwa rumah ibadah itu sudah berizin dan setiap warga berhak beribadah, tetapi tidak mengambil langkah apa pun untuk mencegah penutupan paksa itu.",
        "Menjelaskan dengan tenang bahwa rumah ibadah itu sudah berizin dan setiap warga berhak beribadah, mengajak kelompok itu bermusyawarah dengan umat yang bersangkutan dan tokoh masyarakat, serta melaporkan ancaman penutupan paksa itu kepada atasan dan aparat keamanan."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 1 — memenuhi tuntutan kelompok itu agar mereka tidak bertindak sendiri berarti mengorbankan hak beribadah umat yang sudah berizin demi meredakan ancaman.",
        "B": "Skor 2 — membiarkan kelompok itu menutup paksa rumah ibadah tersebut karena itu urusan warga berarti membiarkan kekerasan terjadi di depan mata.",
        "C": "Skor 3 — mengusir kelompok itu dengan kasar tanpa mendengarkan tuntutan mereka memang menolak pemaksaan, tetapi memperkeruh keadaan dan menutup jalan musyawarah.",
        "D": "Skor 4 — menjelaskan bahwa rumah ibadah itu sudah berizin dan setiap warga berhak beribadah itu baik, tetapi tanpa mengambil langkah apa pun untuk mencegah penutupan paksa itu ancaman tetap berjalan.",
        "E": "Skor 5 — menjelaskan dengan tenang bahwa rumah ibadah itu sudah berizin dan setiap warga berhak beribadah, mengajak kelompok itu bermusyawarah dengan umat yang bersangkutan dan tokoh masyarakat, serta melaporkan ancaman penutupan paksa itu kepada atasan dan aparat keamanan."
      },
      "exp": "Jawaban terbaik adalah menjelaskan dengan tenang bahwa rumah ibadah itu sudah berizin dan setiap warga berhak beribadah, mengajak kelompok itu bermusyawarah dengan umat yang bersangkutan dan tokoh masyarakat, serta melaporkan ancaman penutupan paksa itu kepada atasan dan aparat keamanan. Pemaksaan kehendak atas nama mayoritas tidak boleh dipenuhi, dan ancaman penutupan paksa harus dicegah dengan musyawarah sekaligus laporan resmi kepada aparat.",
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
      "code": "SKD2-TKP-38",
      "sec": "TKP",
      "secNo": 38,
      "cat": "Profesionalisme",
      "type": "Komitmen, deadline & prioritas",
      "q": "Anda berjanji kepada seorang warga bahwa surat keterangannya selesai hari ini karena ia harus melamar pekerjaan besok pagi, tetapi sistem pencetakan dokumen tiba-tiba error dan teknisi baru bisa datang besok. Warga itu sudah menunggu sejak pagi dan mulai gelisah. Sikap Anda adalah…",
      "options": [
        "Membiarkan warga itu menunggu tanpa penjelasan sampai sistem kembali normal.",
        "Menyuruh warga itu pulang dan kembali besok setelah teknisi datang, tanpa memberi solusi sementara.",
        "Meminta maaf atas keterlambatan itu, menjelaskan gangguan sistem dengan jujur, menerbitkan surat keterangan sementara yang dibolehkan aturan, dan menghubunginya begitu dokumen aslinya selesai dicetak.",
        "Meminta maaf, menjelaskan gangguan sistem itu, dan memintanya kembali besok setelah teknisi datang tanpa memberi solusi sementara.",
        "Meminta maaf, menjelaskan gangguan itu, dan menerbitkan surat keterangan sementara yang dibolehkan aturan, tetapi tidak menghubunginya begitu dokumen aslinya selesai."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — membiarkan warga itu menunggu tanpa penjelasan sampai sistem kembali normal membiarkannya gelisah tanpa tahu apa yang terjadi.",
        "B": "Skor 2 — menyuruh warga itu pulang dan kembali besok setelah teknisi datang tanpa memberi solusi sementara membuatnya gagal melamar pekerjaan besok pagi.",
        "C": "Skor 5 — meminta maaf atas keterlambatan itu, menjelaskan gangguan sistem dengan jujur, menerbitkan surat keterangan sementara yang dibolehkan aturan, dan menghubunginya begitu dokumen aslinya selesai dicetak.",
        "D": "Skor 3 — meminta maaf, menjelaskan gangguan sistem itu, dan memintanya kembali besok setelah teknisi datang tanpa memberi solusi sementara itu jujur, tetapi tidak menyelesaikan kebutuhan mendesaknya.",
        "E": "Skor 4 — meminta maaf, menjelaskan gangguan itu, dan menerbitkan surat keterangan sementara yang dibolehkan aturan itu baik, tetapi tanpa menghubunginya begitu dokumen aslinya selesai ia harus datang lagi tanpa kabar."
      },
      "exp": "Jawaban terbaik adalah meminta maaf atas keterlambatan itu, menjelaskan gangguan sistem dengan jujur, menerbitkan surat keterangan sementara yang dibolehkan aturan, dan menghubunginya begitu dokumen aslinya selesai dicetak. Janji kepada warga ditepati dengan solusi sementara yang sah ketika sistem bermasalah, dan warga tidak dibiarkan menanggung akibat gangguan itu sendiri.",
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
      "id": 104,
      "code": "SKD2-TKP-39",
      "sec": "TKP",
      "secNo": 39,
      "cat": "Pelayanan Publik",
      "type": "Berkas/syarat tidak lengkap",
      "q": "Seorang ayah mengurus surat keterangan pindah domisili agar anaknya bisa mendaftar ke sekolah negeri di kecamatan Anda sebelum pendaftaran ditutup dua hari lagi. KTP-nya hilang dan ia hanya membawa fotokopi KK serta surat keterangan hilang dari kepolisian, tetapi petugas sebelumnya memberinya informasi berbeda-beda tentang syarat yang harus dipenuhi. Ia tampak bingung dan kesal karena sudah tiga kali datang. Sikap Anda adalah…",
      "options": [
        "Menyuruhnya mengurus KTP baru lebih dulu tanpa menjelaskan urutan dan waktunya.",
        "Menolak pengurusannya karena KTP asli tidak ada.",
        "Memproses surat pindah itu dengan fotokopi KK saja tanpa verifikasi, karena pendaftarannya hampir ditutup.",
        "Meminta maaf atas informasi yang berbeda-beda itu, menjelaskan syarat pengganti yang sah menurut aturan, membantu memverifikasi surat keterangan hilangnya, memproses surat pindah itu dengan dokumen pengganti yang sah, dan mencatat kasusnya agar petugas memberi informasi yang sama.",
        "Menjelaskan syarat pengganti yang sah dan membantu memverifikasi surat keterangan hilangnya, lalu memintanya kembali besok setelah verifikasi selesai."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 2 — menyuruhnya mengurus KTP baru memang benar arahnya, tetapi tanpa menjelaskan urutan dan waktunya ia akan kembali buntu dan pendaftaran anaknya terlewat.",
        "B": "Skor 1 — menolak pengurusan karena KTP asli tidak ada mengabaikan dokumen pengganti yang sah dan hak anak untuk bersekolah.",
        "C": "Skor 3 — memproses surat pindah dengan fotokopi KK saja memang cepat, tetapi tanpa verifikasi dokumen penggantinya surat itu berisiko tidak sah.",
        "D": "Skor 5 — meminta maaf atas informasi yang berbeda-beda itu, menjelaskan syarat pengganti yang sah menurut aturan, membantu memverifikasi surat keterangan hilangnya, memproses surat pindah itu dengan dokumen pengganti yang sah, dan mencatat kasusnya agar petugas memberi informasi yang sama.",
        "E": "Skor 4 — menjelaskan syarat pengganti yang sah dan membantu memverifikasi surat keterangan hilangnya itu baik, tetapi memintanya kembali besok membuang waktu padahal pendaftaran ditutup dua hari lagi."
      },
      "exp": "Jawaban terbaik adalah meminta maaf atas informasi petugas yang berbeda-beda, menjelaskan syarat pengganti yang sah, membantu memverifikasi surat keterangan hilangnya, memproses surat pindah itu dengan dokumen pengganti yang sah, dan mencatat kasusnya. Cara ini melindungi hak anak untuk bersekolah dengan tetap berpegang pada dokumen pengganti yang sah, sekaligus memperbaiki pemberian informasi di loket.",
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
      "id": 105,
      "code": "SKD2-TKP-40",
      "sec": "TKP",
      "secNo": 40,
      "cat": "Adaptasi TIK",
      "type": "Memanfaatkan TIK untuk tugas",
      "q": "Warga mulai menghubungi akun media sosial kantor di luar jam kerja untuk mengurus surat, dan beberapa di antaranya marah ketika pesannya tidak dibalas malam itu juga. Rekan Anda menyarankan agar pesan-pesan itu dibalas kapan pun demi citra kantor, tetapi Anda khawatir membalas di luar jam kerja akan menjadi kebiasaan yang membebani petugas. Sikap Anda adalah…",
      "options": [
        "Membalas semua pesan warga kapan pun, termasuk tengah malam, demi citra kantor.",
        "Mengabaikan semua pesan di luar jam kerja tanpa penjelasan apa pun.",
        "Membalas pesan itu hanya bila Anda sedang tidak sibuk, tanpa aturan yang jelas.",
        "Menetapkan balasan otomatis yang menjelaskan jam layanan dan syarat pengurusan, lalu membalas pesan itu pada jam kerja berikutnya.",
        "Mengusulkan balasan otomatis yang menjelaskan jam layanan dan syarat pengurusan, membalas pesan itu pada jam kerja berikutnya sesuai urutan, dan mencatat pertanyaan yang sering muncul untuk dijadikan panduan layanan daring."
      ],
      "k": "E",
      "expOpts": {
        "A": "Skor 2 — membalas semua pesan warga kapan pun, termasuk tengah malam, memang menjaga citra sesaat, tetapi membebani petugas dan menciptakan harapan yang tidak bisa dipertahankan.",
        "B": "Skor 1 — mengabaikan semua pesan di luar jam kerja tanpa penjelasan apa pun membuat warga merasa diabaikan dan marah.",
        "C": "Skor 3 — membalas pesan itu hanya bila Anda sedang tidak sibuk, tanpa aturan yang jelas, membuat pelayanan tidak menentu dan warga tidak tahu kapan akan dibalas.",
        "D": "Skor 4 — menetapkan balasan otomatis yang menjelaskan jam layanan dan syarat pengurusan, lalu membalas pesan itu pada jam kerja berikutnya itu baik, tetapi tanpa mencatat pertanyaan yang sering muncul panduan layanan daring tidak pernah tersusun.",
        "E": "Skor 5 — mengusulkan balasan otomatis yang menjelaskan jam layanan dan syarat pengurusan, membalas pesan itu pada jam kerja berikutnya sesuai urutan, dan mencatat pertanyaan yang sering muncul untuk dijadikan panduan layanan daring."
      },
      "exp": "Jawaban terbaik adalah mengusulkan balasan otomatis yang menjelaskan jam layanan dan syarat pengurusan, membalas pesan itu pada jam kerja berikutnya sesuai urutan, dan mencatat pertanyaan yang sering muncul untuk dijadikan panduan layanan daring. Layanan daring yang baik memberi kepastian lewat balasan otomatis, menjawab secara tertib pada jam kerja, dan belajar dari pertanyaan warga untuk memperbaiki layanan.",
      "image": null,
      "boss": null,
      "scores": {
        "A": 2,
        "B": 1,
        "C": 3,
        "D": 4,
        "E": 5
      }
    },
    {
      "id": 106,
      "code": "SKD2-TKP-41",
      "sec": "TKP",
      "secNo": 41,
      "cat": "Pelayanan Publik",
      "type": "Sistem error & perbaikan layanan",
      "q": "Listrik padam di seluruh kecamatan saat antrean loket sedang ramai, sehingga sistem pelayanan mati total dan nomor antrean daring tidak bisa dipanggil. Sebagian warga sudah menunggu dua jam dan ada yang harus segera kembali bekerja, sementara sebagian lain baru datang dan menuntut dilayani lebih dulu karena sudah mendaftar daring sejak pagi. Sikap Anda adalah…",
      "options": [
        "Menyuruh seluruh warga pulang dan mendaftar ulang besok setelah listrik menyala.",
        "Melayani warga yang baru datang lebih dulu karena mereka sudah mendaftar daring sejak pagi.",
        "Meminta maaf atas gangguan itu, mencatat urutan kedatangan warga yang sudah menunggu dengan nomor manual, melayani secara bertahap sesuai urutan itu begitu sistem kembali atau dengan pencatatan manual yang sah, memberi perkiraan waktu, dan melaporkan gangguan agar ada cadangan daya.",
        "Meminta warga bersabar tanpa memberi kepastian kapan pelayanan dilanjutkan.",
        "Melayani warga yang sudah menunggu dua jam lebih dulu dengan pencatatan manual, lalu menjelaskan kepada warga yang baru datang urutan giliran mereka."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — menyuruh seluruh warga pulang dan mendaftar ulang besok mengabaikan bahwa sebagian sudah menunggu dua jam dan harus kembali bekerja.",
        "B": "Skor 2 — melayani warga yang baru datang lebih dulu karena sudah mendaftar daring memang menghargai pendaftaran mereka, tetapi mengabaikan warga yang sudah menunggu dua jam di tempat.",
        "C": "Skor 5 — meminta maaf atas gangguan itu, mencatat urutan kedatangan dengan nomor manual, melayani bertahap sesuai urutan itu dengan pencatatan manual yang sah, memberi perkiraan waktu, dan melaporkan gangguan agar ada cadangan daya.",
        "D": "Skor 3 — meminta warga bersabar memang menenangkan sesaat, tetapi tanpa kepastian kapan pelayanan dilanjutkan warga tetap gelisah.",
        "E": "Skor 4 — melayani warga yang sudah menunggu dua jam lebih dulu dengan pencatatan manual dan menjelaskan urutan kepada warga yang baru datang itu baik, tetapi tanpa meminta maaf dan tanpa melaporkan gangguan agar ada cadangan daya."
      },
      "exp": "Jawaban terbaik adalah meminta maaf atas gangguan itu, mencatat urutan kedatangan warga dengan nomor manual, melayani bertahap sesuai urutan dengan pencatatan manual yang sah, memberi perkiraan waktu, dan melaporkan gangguan agar ada cadangan daya. Sikap ini memberi kepastian dan solusi nyata kepada warga yang sudah menunggu, sekaligus memperbaiki akar masalahnya agar gangguan yang sama tidak terulang.",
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
      "id": 107,
      "code": "SKD2-TKP-42",
      "sec": "TKP",
      "secNo": 42,
      "cat": "Jejaring Kerja",
      "type": "Kolaborasi lintas unit/instansi",
      "q": "Banjir melanda tiga desa di kecamatan Anda. BPBD memegang perahu dan tim evakuasi, dinas sosial memegang logistik makanan, dan sekelompok relawan muda memegang daftar warga yang terjebak di rumah. Ketiganya bergerak sendiri-sendiri tanpa koordinasi sehingga ada desa yang mendapat bantuan ganda dan ada desa yang belum tersentuh sama sekali. Anda ditugaskan mengoordinasikan penyaluran bantuan. Sikap Anda adalah…",
      "options": [
        "Segera mengumpulkan perwakilan ketiganya, menyatukan data desa yang sudah dan belum dibantu, membagi wilayah dan tugas masing-masing, dan menetapkan satu posko bersama sebagai pusat informasi.",
        "Meminta masing-masing pihak terus bekerja sendiri karena mereka sudah tahu tugasnya.",
        "Melaporkan kekacauan itu ke bupati dan menunggu perintah tanpa berkoordinasi.",
        "Mengirim pesan kepada ketiganya berisi pembagian wilayah versi Anda dan meminta mereka mengikuti.",
        "Mengumpulkan ketiganya untuk menyatukan data dan membagi wilayah, tetapi tidak menetapkan posko bersama sehingga informasi tetap tersebar."
      ],
      "k": "A",
      "expOpts": {
        "A": "Skor 5 — segera mengumpulkan perwakilan ketiganya, menyatukan data desa yang sudah dan belum dibantu, membagi wilayah dan tugas masing-masing, dan menetapkan satu posko bersama sebagai pusat informasi.",
        "B": "Skor 1 — meminta masing-masing pihak terus bekerja sendiri membiarkan bantuan ganda di satu desa dan desa lain tidak tersentuh sama sekali.",
        "C": "Skor 2 — melaporkan kekacauan itu ke bupati memang benar, tetapi menunggu perintah tanpa berkoordinasi membiarkan warga yang terjebak menunggu lebih lama.",
        "D": "Skor 3 — mengirim pesan berisi pembagian wilayah versi sendiri dan meminta pihak lain mengikuti adalah keputusan sepihak yang belum tentu disepakati dan ditaati.",
        "E": "Skor 4 — mengumpulkan ketiganya untuk menyatukan data dan membagi wilayah itu baik, tetapi tanpa posko bersama informasi tetap tersebar dan koordinasi berikutnya sulit."
      },
      "exp": "Jawaban terbaik adalah segera mengumpulkan perwakilan ketiganya, menyatukan data desa yang sudah dan belum dibantu, membagi wilayah dan tugas masing-masing, dan menetapkan satu posko bersama sebagai pusat informasi. Dalam keadaan darurat, koordinasi langsung dengan data yang disatukan dan satu pusat informasi mencegah bantuan ganda sekaligus memastikan tidak ada desa yang terlewat.",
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
      "code": "SKD2-TKP-43",
      "sec": "TKP",
      "secNo": 43,
      "cat": "Anti Radikalisme",
      "type": "Melaporkan paham radikal sesuai prosedur",
      "q": "Anda menemukan selebaran di musala kantor yang mengajak pegawai mengganti Pancasila dengan ideologi lain dan menyebut Pancasila sudah tidak sesuai dengan zaman. Selebaran itu tidak diketahui siapa yang menaruhnya, dan beberapa pegawai sudah membacanya. Sikap Anda adalah…",
      "options": [
        "Membiarkan selebaran itu karena Anda tidak tahu siapa yang menaruhnya.",
        "Mengamankan selebaran itu, melaporkannya kepada atasan dan petugas keamanan kantor sesuai prosedur, dan mengingatkan rekan-rekan bahwa Pancasila adalah dasar negara yang tidak bisa diganti.",
        "Membuang selebaran itu diam-diam tanpa melapor kepada siapa pun.",
        "Menyebarkan isi selebaran itu ke rekan lain untuk didiskusikan bersama.",
        "Melaporkan selebaran itu kepada atasan, tetapi membiarkannya tetap terpasang di musala sehingga pegawai lain terus membacanya."
      ],
      "k": "B",
      "expOpts": {
        "A": "Skor 1 — membiarkan selebaran itu karena Anda tidak tahu siapa yang menaruhnya membiarkan ajakan mengganti Pancasila terus dibaca pegawai lain.",
        "B": "Skor 5 — mengamankan selebaran itu, melaporkannya kepada atasan dan petugas keamanan kantor sesuai prosedur, dan mengingatkan rekan-rekan bahwa Pancasila adalah dasar negara yang tidak bisa diganti.",
        "C": "Skor 3 — membuang selebaran itu diam-diam tanpa melapor kepada siapa pun memang menghilangkan selebaran itu, tetapi tanpa laporan tidak ada yang menelusuri siapa yang menaruhnya.",
        "D": "Skor 2 — menyebarkan isi selebaran itu ke rekan lain untuk didiskusikan bersama justru memperluas penyebaran ajakan mengganti Pancasila.",
        "E": "Skor 4 — melaporkan selebaran itu kepada atasan itu baik, tetapi membiarkannya tetap terpasang di musala membuat pegawai lain terus membacanya."
      },
      "exp": "Jawaban terbaik adalah mengamankan selebaran itu, melaporkannya kepada atasan dan petugas keamanan kantor sesuai prosedur, dan mengingatkan rekan-rekan bahwa Pancasila adalah dasar negara yang tidak bisa diganti. Materi yang mengajak mengganti dasar negara harus diamankan, dilaporkan lewat prosedur, dan diluruskan kepada rekan — bukan dibiarkan, dibuang diam-diam, atau disebarluaskan untuk didiskusikan.",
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
      "id": 109,
      "code": "SKD2-TKP-44",
      "sec": "TKP",
      "secNo": 44,
      "cat": "Sosial Budaya",
      "type": "Perbedaan pendapat",
      "q": "Musyawarah desa tentang penggunaan dana desa terbelah dua: kelompok petani meminta dana dipakai memperbaiki irigasi, kelompok pemuda meminta dana dipakai membangun lapangan olahraga. Kedua kelompok sama-sama mengklaim kebutuhan mereka lebih mendesak, suara mulai meninggi, dan kepala desa meminta Anda sebagai pendamping memimpin musyawarah itu. Sikap Anda adalah…",
      "options": [
        "Memutuskan sendiri bahwa dana dipakai untuk irigasi karena petani lebih banyak jumlahnya.",
        "Memihak kelompok pemuda karena lapangan olahraga lebih terlihat hasilnya.",
        "Meminta kedua kelompok menyampaikan alasan dan datanya, membandingkan urgensi dan manfaat masing-masing, mengusulkan pembagian dana secara bertahap sesuai prioritas yang disepakati, dan mencatat kesepakatan itu secara tertulis.",
        "Menunda musyawarah itu tanpa kesimpulan agar ketegangan mereda.",
        "Meminta kedua kelompok menyampaikan alasan dan datanya lalu mengusulkan pembagian dana, tetapi tanpa mencatat kesepakatan secara tertulis."
      ],
      "k": "C",
      "expOpts": {
        "A": "Skor 1 — memutuskan sendiri bahwa dana dipakai untuk irigasi karena petani lebih banyak jumlahnya adalah keputusan sepihak yang mengabaikan kelompok pemuda.",
        "B": "Skor 2 — memihak kelompok pemuda karena lapangan olahraga lebih terlihat hasilnya mengabaikan kebutuhan petani yang menyangkut penghidupan mereka.",
        "C": "Skor 5 — meminta kedua kelompok menyampaikan alasan dan datanya, membandingkan urgensi dan manfaat masing-masing, mengusulkan pembagian dana secara bertahap sesuai prioritas yang disepakati, dan mencatat kesepakatan itu secara tertulis.",
        "D": "Skor 3 — menunda musyawarah itu tanpa kesimpulan memang meredakan ketegangan sesaat, tetapi dana desa tetap tidak terpakai dan kedua kelompok tetap berselisih.",
        "E": "Skor 4 — meminta kedua kelompok menyampaikan alasan dan datanya lalu mengusulkan pembagian dana itu baik, tetapi tanpa mencatat kesepakatan secara tertulis pembagian itu bisa dipersoalkan lagi."
      },
      "exp": "Jawaban terbaik adalah meminta kedua kelompok menyampaikan alasan dan datanya, membandingkan urgensi dan manfaat masing-masing, mengusulkan pembagian dana secara bertahap sesuai prioritas yang disepakati, dan mencatat kesepakatan itu secara tertulis. Musyawarah yang baik mendasarkan keputusan pada data dan manfaat, bukan pada jumlah pendukung atau tampilan hasil, dan kesepakatan tertulis mencegah perselisihan berulang.",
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
      "id": 110,
      "code": "SKD2-TKP-45",
      "sec": "TKP",
      "secNo": 45,
      "cat": "Profesionalisme",
      "type": "Rahasia jabatan & etika profesi",
      "q": "Seorang wartawan menghubungi Anda dan meminta data pribadi seorang pegawai yang sedang diperiksa karena dugaan pelanggaran disiplin, dengan alasan masyarakat berhak tahu. Wartawan itu mendesak karena beritanya akan tayang malam ini, dan ia mengancam akan menulis bahwa kantor Anda menutupi kasus itu bila Anda menolak. Sikap Anda adalah…",
      "options": [
        "Memberikan data itu karena masyarakat berhak tahu dan berita akan tayang malam ini.",
        "Memberikan sebagian data itu saja agar wartawan itu tidak menulis tuduhan menutupi kasus.",
        "Menolak dengan kasar dan mengusir wartawan itu.",
        "Menolak memberikan data pribadi pegawai itu dengan sopan, menjelaskan bahwa pemeriksaan masih berjalan dan data pribadi dilindungi aturan, lalu mengarahkannya ke pejabat humas untuk keterangan resmi yang dibolehkan.",
        "Menolak memberikan data itu dan menjelaskan aturannya, tetapi tidak mengarahkannya ke pejabat humas sehingga ia tetap menulis tuduhan menutupi kasus."
      ],
      "k": "D",
      "expOpts": {
        "A": "Skor 1 — memberikan data itu karena masyarakat berhak tahu dan berita akan tayang malam ini berarti membocorkan data pribadi pegawai yang pemeriksaannya masih berjalan.",
        "B": "Skor 2 — memberikan sebagian data itu saja agar wartawan itu tidak menulis tuduhan menutupi kasus tetap membocorkan data pribadi, hanya lebih sedikit.",
        "C": "Skor 3 — menolak dengan kasar dan mengusir wartawan itu memang melindungi data itu, tetapi merusak hubungan dengan pers dan citra kantor.",
        "D": "Skor 5 — menolak memberikan data pribadi pegawai itu dengan sopan, menjelaskan bahwa pemeriksaan masih berjalan dan data pribadi dilindungi aturan, lalu mengarahkannya ke pejabat humas untuk keterangan resmi yang dibolehkan.",
        "E": "Skor 4 — menolak memberikan data itu dan menjelaskan aturannya itu baik, tetapi tanpa mengarahkannya ke pejabat humas wartawan itu tetap menulis tuduhan menutupi kasus."
      },
      "exp": "Jawaban terbaik adalah menolak memberikan data pribadi pegawai itu dengan sopan, menjelaskan bahwa pemeriksaan masih berjalan dan data pribadi dilindungi aturan, lalu mengarahkannya ke pejabat humas untuk keterangan resmi yang dibolehkan. Hak masyarakat untuk tahu dipenuhi lewat keterangan resmi humas, bukan dengan membocorkan data pribadi pegawai yang masih diperiksa — dan ancaman wartawan tidak boleh mengubah keputusan itu.",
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
