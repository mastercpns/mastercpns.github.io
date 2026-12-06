/* Master CPNS 2026 — logika aplikasi (offline penuh; TIU + TWK + TKP).
   Kunci jawaban dipakai HANYA di dalam fungsi gradeFor() untuk menghitung
   nilai; kunci tidak pernah ditulis ke layar mana pun. (v2.8: kartu
   "Materi Belajar" di layar detail tingkat menu Ujian dihapus — materi
   hanya ada di menu Materi; berkas materi.js / materi-twk-tkp.js tidak
   lagi dibaca aplikasi.) */
(function () {
  'use strict';

  /* ================================================================
     OTENTIKASI & AKTIVASI AKUN (Master CPNS)
     ----------------------------------------------------------------
     Sistem login/aktivasi di depan aplikasi. Soal, level, bos, judul,
     dan materi belajar TIDAK disentuh oleh blok ini.
     Alur: buka aplikasi -> ada sesi tersimpan (localStorage key
     "mc_session") -> langsung Beranda (aplikasi bekerja OFFLINE penuh
     setelah login; belajar tidak diblokir bila server tidak
     terjangkau); tidak ada sesi -> layar otentikasi (Masuk / Daftar /
     Lupa Password) dan semua layar belajar disembunyikan.
     TIDAK ada mode bypass/demo yang melewati login.
     Server aktivasi — kontrak endpoint (JSON, timeout 10 detik):
       GET  /                              -> {ok, service, version, testMode}
       POST /api/promo/check   {code}      -> {ok, valid, price} (0/29500/59000)
       POST /api/payment/declare {email, promoCode?}
                                            -> {ok, status:"pending"|"confirmed", amount, message}
       GET  /api/payment/status?email=x    -> {ok, status:"none"|"pending"|"confirmed"|"rejected", amount, promoCode}
       POST /api/register {email, password, promoCode?}
                                            -> {ok, token, email, packages:["TIU"]}
       POST /api/trial/start {email, password, deviceId}
                                            -> {ok, token, email, packages, trial:true, trialExpiresAt}
                                              (trial gratis 1 hari; satu trial per email & per device)
       POST /api/trial/upgrade {token}     -> {ok, trial:false}
                                              (trial yang sudah bayar jadi berbayar, tanpa login ulang)
       POST /api/login {email, password}   -> {ok, token, email, packages, trial, trialExpiresAt}
       POST /api/forgot {email}            -> {ok, message} (kode reset dikirim
                                              manual oleh Bos via DM Instagram
                                              @ardicorianto)
       POST /api/reset {email, code, newPassword} -> {ok}
       POST /api/logout {token}            -> {ok}
       POST /api/session/check {token}     -> {ok, email, packages}
       GET  /api/packages                  -> {ok, packages:[{id:"TIU", name, price}]}
     Error server dipakai apa adanya (BELUM_BAYAR, KUOTA_HABIS,
     EMAIL_SUDAH_TERDAFTAR, KODE_BERBEDA, EMAIL_ATAU_PASSWORD_SALAH,
     AKUN_TIDAK_AKTIF, KODE_RESET_SALAH, SESI_TIDAK_VALID,
     KODE_TIDAK_DIKENAL, AKUN_DIHAPUS, TRIAL_SUDAH_DIGUNAKAN,
     TRIAL_PERANGKAT_SUDAH_DIGUNAKAN, DEVICE_ID_DIBUTUHKAN,
     TRIAL_HABIS) dan diterjemahkan ke Bahasa Indonesia.
     AKUN_DIHAPUS = akun dihapus admin karena tidak ada pembayaran yang
     valid. Pesannya DIKUNCI: "Akun kamu dihapus. Kalau mau pakai aplikasi
     ini, bayar dulu lalu daftar dari awal."
     TRIAL_HABIS = masa trial 1 hari habis. Aplikasi TIDAK auto-logout:
     tampilkan LAYAR TERKUNCI "bayar untuk lanjut" (sesi tetap ada,
     akun tidak dihapus, progres tetap tersimpan); setelah bayar +
     terkonfirmasi, aplikasi langsung terbuka lagi tanpa login ulang.
     ================================================================ */
  // GANTI ke URL server production saat deploy (di APK harus https).
  var SERVER_URL = "https://xgq9h8.bot-keep.xyz";
  var MC_SESSION_KEY = 'mc_session';
  var MC_SERVER_URL_KEY = 'mc_server_url'; // override URL server (untuk pengujian)
  var MC_PRICE_NORMAL = 59000;
  var MC_PRICE_STRIKE = 99000;
  var MC_PAY_WAIT_TEXT = 'Menunggu konfirmasi aktivasi sekitar 1 menit.';
  var MC_PROOF_MAX_BYTES = 2 * 1024 * 1024; // bukti transfer maks 2 MB
  var MC_NET_ERROR = 'Tidak dapat terhubung ke server aktivasi. Periksa internetmu lalu coba lagi.';
  var MC_ERROR_TEXT = {
    'KODE_TIDAK_DIKENAL': 'Kode promo tidak dikenal. Periksa lagi kodenya.',
    'BELUM_BAYAR': 'Pembayaran belum terkonfirmasi. Selesaikan pembayaran dulu, lalu tunggu konfirmasi sekitar 1 menit.',
    'KUOTA_HABIS': 'Kuota untuk kode promo ini sudah habis.',
    'EMAIL_SUDAH_TERDAFTAR': 'Email ini sudah terdaftar. Silakan masuk.',
    'KODE_BERBEDA': 'Kode promo tidak sesuai dengan pembayaran yang dideklarasikan.',
    'EMAIL_ATAU_PASSWORD_SALAH': 'Email atau password salah. Coba lagi.',
    'AKUN_TIDAK_AKTIF': 'Akun ini belum aktif. Selesaikan pembayaran dan aktivasi dulu.',
    'KODE_RESET_SALAH': 'Kode reset salah. Periksa lagi kodenya.',
    'SESI_TIDAK_VALID': 'Sesi sudah tidak berlaku. Silakan masuk lagi.',
    'AKUN_DIHAPUS': 'Akun kamu dihapus. Kalau mau pakai aplikasi ini, bayar dulu lalu daftar dari awal.',
    'TRIAL_SUDAH_DIGUNAKAN': 'Email ini sudah pernah memakai trial gratis 1 hari. Bayar Rp59.000 untuk lanjut.',
    'TRIAL_PERANGKAT_SUDAH_DIGUNAKAN': 'Perangkat ini sudah pernah memakai trial gratis 1 hari. Coba dengan perangkat lain, atau bayar Rp59.000 untuk lanjut.',
    'DEVICE_ID_DIBUTUHKAN': 'Tidak dapat membuat ID perangkat. Coba lagi.',
    'TRIAL_HABIS': 'Trial kamu habis \u2014 bayar Rp59.000 untuk lanjut. Progresmu tetap tersimpan.'
  };

  function mcServerUrl() {
    try {
      var override = localStorage.getItem(MC_SERVER_URL_KEY);
      if (override) return String(override).replace(/\/+$/, '');
    } catch (e) { /* abaikan */ }
    return SERVER_URL;
  }
  /* Satu panggilan API JSON dengan timeout 10 detik (AbortController).
     Gagal jaringan/timeout -> Error berkode 'NETWORK'. Error server
     (ok:false / status HTTP bukan 2xx) -> Error berkode error server. */
  function mcApi(path, method, body) {
    var ctrl = null, timer = null;
    var opts = { method: method || 'GET', headers: { 'Content-Type': 'application/json' } };
    if (body !== undefined && body !== null) opts.body = JSON.stringify(body);
    if (typeof AbortController !== 'undefined') {
      ctrl = new AbortController();
      opts.signal = ctrl.signal;
      timer = setTimeout(function () { ctrl.abort(); }, 10000);
    }
    return fetch(mcServerUrl() + path, opts).then(function (res) {
      if (timer) clearTimeout(timer);
      return res.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
        if (!res.ok || !data || data.ok === false) {
          var code = (data && (data.error || data.code)) || ('HTTP_' + res.status);
          var err = new Error(code);
          err.code = code;
          err.serverMessage = data && (data.message || data.error);
          throw err;
        }
        return data;
      });
    }).catch(function (err) {
      if (timer) clearTimeout(timer);
      if (err && (err.name === 'AbortError' || err.name === 'TimeoutError')) {
        var t = new Error('NETWORK'); t.code = 'NETWORK'; throw t;
      }
      if (err && err.code) throw err;
      var n = new Error('NETWORK'); n.code = 'NETWORK'; throw n;
    });
  }
  function mcErrorText(err) {
    if (!err) return 'Terjadi kesalahan. Coba lagi.';
    if (err.code === 'NETWORK') return MC_NET_ERROR;
    if (err.code && MC_ERROR_TEXT[err.code]) return MC_ERROR_TEXT[err.code];
    if (err.serverMessage) return err.serverMessage;
    return 'Terjadi kesalahan. Coba lagi.';
  }
  function mcValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '');
  }
  function mcFormatRp(n) {
    if (n === 0) return 'Rp0';
    return 'Rp' + Number(n).toLocaleString('id-ID');
  }
  function mcLoadSession() {
    try {
      var raw = localStorage.getItem(MC_SESSION_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (s && s.email && s.token) return s;
    } catch (e) { /* abaikan */ }
    return null;
  }
  function mcSaveSession(s) {
    try { localStorage.setItem(MC_SESSION_KEY, JSON.stringify(s)); } catch (e) { /* abaikan */ }
  }
  function mcClearSession() {
    try { localStorage.removeItem(MC_SESSION_KEY); } catch (e) { /* abaikan */ }
  }
  /* Pesan di bawah form. kind: 'error' | 'ok' | 'info'. Bila retryFn
     diberikan (khusus gagal terhubung ke server), tampilkan tombol
     "Coba Lagi" yang mengulang aksi terakhir. */
  function mcSetMsg(el, text, kind, retryFn) {
    if (!el) return;
    el.className = 'auth-msg' + (kind ? ' ' + kind : '');
    el.innerHTML = '';
    if (!text) { el.style.display = 'none'; return; }
    el.style.display = 'block';
    var span = document.createElement('span');
    span.textContent = text;
    el.appendChild(span);
    if (retryFn) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'auth-retry'; b.textContent = 'Coba Lagi';
      b.addEventListener('click', function () { retryFn(); });
      el.appendChild(b);
    }
  }
  function mcSetBusy(id, busy) {
    var el = document.getElementById(id);
    if (el) el.disabled = !!busy;
  }

  /* Sesi saat ini (null bila belum login). */
  var Auth = {
    session: mcLoadSession(),
    isLoggedIn: function () { return !!Auth.session; }
  };
  /* Status pendaftaran yang sedang berjalan di tab Daftar. */
  var mcReg = { price: MC_PRICE_NORMAL, promoCode: '', payStatus: 'none', payEmail: '', payTimer: null, proofDataUrl: null, proofName: '' };
  var mcForgotEmail = '';
  /* Lupa Password dibuka dari Profil (ganti kata sandi, pengguna sudah
     login): kembali ke Profil bila batal/berhasil, bukan ke Masuk. */
  var mcForgotFromProfile = false;

  function mcUpdatePriceUI() {
    var box = document.getElementById('reg-price');
    if (box) {
      box.innerHTML = '';
      var s = document.createElement('s');
      s.textContent = mcFormatRp(MC_PRICE_STRIKE);
      var b = document.createElement('b');
      b.textContent = mcReg.price === 0 ? 'Rp0 \u2014 GRATIS' : mcFormatRp(mcReg.price);
      box.appendChild(s);
      box.appendChild(document.createTextNode(' '));
      box.appendChild(b);
      /* "untuk selamanya" ikut dibangun ulang di sini — kalau tidak,
         innerHTML = '' di atas akan menghapus <small> statis di HTML. */
      box.appendChild(document.createTextNode(' '));
      var sm = document.createElement('small');
      sm.textContent = 'untuk selamanya';
      box.appendChild(sm);
    }
    var qr = document.getElementById('reg-pay-qr');
    if (qr) qr.style.display = mcReg.price === 0 ? 'none' : 'block';
    var free = document.getElementById('reg-pay-free');
    if (free) free.style.display = mcReg.price === 0 ? 'block' : 'none';
    var proof = document.getElementById('reg-pay-proof');
    if (proof) proof.style.display = mcReg.price === 0 ? 'none' : 'block';
    var declareBtn = document.getElementById('btn-declare');
    if (declareBtn) declareBtn.textContent = mcReg.price === 0 ? 'Aktifkan Pendaftaran Gratis' : 'Saya Sudah Bayar';
  }
  /* Tombol Daftar hanya aktif bila pembayaran sudah "confirmed".
     Saat confirmed, tampilkan banner BESAR "Sudah Aktif" (2026-11-27,
     perintah Bos) supaya pembeli langsung tahu statusnya. */
  function mcUpdateRegisterUI() {
    var btn = document.getElementById('btn-register');
    if (btn) btn.disabled = mcReg.payStatus !== 'confirmed';
    var note = document.getElementById('reg-register-note');
    if (note) note.style.display = mcReg.payStatus === 'confirmed' ? 'none' : 'block';
    var active = document.getElementById('reg-pay-active');
    if (active) {
      active.style.display = mcReg.payStatus === 'confirmed' ? 'block' : 'none';
      if (mcReg.payStatus === 'confirmed') {
        var at = document.getElementById('reg-active-title');
        if (at) at.textContent = mcReg.price === 0 ? 'Pendaftaran Gratis Aktif' : 'Pembayaran Berhasil';
        var as = document.getElementById('reg-active-sub');
        if (as) as.textContent = 'Akun Anda Sudah Aktif';
        /* Mode upgrade: akun sudah ada — tidak ada lagi "Lanjut Daftar".
           Tombol banner jadi "Mulai Belajar" (cadangan bila aktivasi
           otomatis gagal); di mode daftar baru tetap "Lanjut Daftar &
           Mulai Belajar". */
        var ab = document.getElementById('btn-active-continue');
        if (ab) ab.textContent = mcUpgradeMode ? 'Mulai Belajar' : 'Lanjut Daftar & Mulai Belajar';
        var an = document.querySelector('#reg-pay-active .auth-active-note');
        if (an) an.textContent = mcUpgradeMode
          ? 'Pembayaran Anda sudah dikonfirmasi. Akunmu sudah aktif — silakan mulai belajar.'
          : 'Pembayaran Anda sudah dikonfirmasi. Lanjut daftar, lalu mulai belajar.';
      }
    }
    var st = document.getElementById('reg-pay-status');
    if (st) {
      st.textContent = mcReg.payStatus === 'confirmed' ? (mcUpgradeMode ? 'Pembayaran terkonfirmasi. Akunmu sudah aktif.' : 'Pembayaran terkonfirmasi. Silakan daftar.')
        : mcReg.payStatus === 'pending' ? MC_PAY_WAIT_TEXT
        : mcReg.payStatus === 'rejected' ? 'Pembayaran ditolak. Hubungi admin lewat DM Instagram @ardicorianto.'
        : '';
    }
  }
  function mcStopPayPoll() {
    if (mcReg.payTimer) { clearInterval(mcReg.payTimer); mcReg.payTimer = null; }
  }
  /* Cek otomatis tiap 20 detik selama tab Daftar terbuka dan status
     masih pending. */
  function mcStartPayPoll() {
    mcStopPayPoll();
    mcReg.payTimer = setInterval(function () {
      var panel = document.getElementById('auth-panel-register');
      if (!panel || panel.style.display === 'none') { mcStopPayPoll(); return; }
      if (mcReg.payStatus === 'pending') mcCheckPayment(false, true);
    }, 20000);
  }
  function mcCheckPayment(manual, silent) {
    var email = mcPayEmail();
    if (!mcValidEmail(email)) {
      if (manual) mcSetMsg(document.getElementById('reg-msg'), 'Masukkan alamat email yang benar dulu di atas, contoh: nama@gmail.com', 'error');
      return;
    }
    if (manual) mcSetMsg(document.getElementById('reg-msg'), 'Memeriksa status pembayaran...', 'info');
    mcApi('/api/payment/status?email=' + encodeURIComponent(email), 'GET').then(function (d) {
      mcReg.payStatus = d.status || 'none';
      mcReg.payEmail = email;
      if (d.status === 'confirmed') {
        mcStopPayPoll();
        /* Mode upgrade: begitu cek berkala menemukan "confirmed", akun
           langsung diaktifkan otomatis (tanpa ketuk tombol apa pun) —
           perintah Bos 2026-11-30: tidak ada lagi langkah "Lanjut
           Daftar" di Cara Beli upgrade. */
        if (mcUpgradeMode) mcDoTrialUpgrade();
        else mcSetMsg(document.getElementById('reg-msg'), 'Pembayaran terkonfirmasi. Silakan daftar.', 'ok');
      } else if (d.status === 'pending') {
        mcSetMsg(document.getElementById('reg-msg'), MC_PAY_WAIT_TEXT, 'info');
      } else if (d.status === 'rejected') {
        mcStopPayPoll();
        mcSetMsg(document.getElementById('reg-msg'), 'Pembayaran ditolak. Hubungi admin lewat DM Instagram @ardicorianto.', 'error');
      } else {
        mcSetMsg(document.getElementById('reg-msg'), 'Belum ada pembayaran untuk email ini. Bayar dulu dengan QR di atas, lalu tekan "Saya Sudah Bayar".', 'info');
      }
      mcUpdateRegisterUI();
    }).catch(function (err) {
      if (!silent) mcSetMsg(document.getElementById('reg-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? function () { mcCheckPayment(true, false); } : null);
    });
  }
  function mcApplyPromo() {
    var code = (document.getElementById('reg-promo').value || '').trim().toUpperCase();
    if (!code) { mcSetMsg(document.getElementById('reg-msg'), 'Masukkan kode promo dulu.', 'error'); return; }
    mcSetMsg(document.getElementById('reg-msg'), 'Memeriksa kode promo...', 'info');
    mcApi('/api/promo/check', 'POST', { code: code }).then(function (d) {
      if (!d.valid) {
        mcReg.promoCode = ''; mcReg.price = MC_PRICE_NORMAL; mcReg.payStatus = 'none';
        mcStopPayPoll();
        mcUpdatePriceUI(); mcUpdateRegisterUI();
        mcSetMsg(document.getElementById('reg-msg'), 'Kode promo tidak dikenal. Periksa lagi kodenya.', 'error');
        return;
      }
      mcReg.promoCode = code;
      mcReg.price = (typeof d.price === 'number') ? d.price : MC_PRICE_NORMAL;
      mcReg.payStatus = 'none';
      mcStopPayPoll();
      mcUpdatePriceUI(); mcUpdateRegisterUI();
      mcSetMsg(document.getElementById('reg-msg'),
        mcReg.price === 0 ? 'Kode dipakai. Pendaftaran GRATIS \u2014 tidak perlu membayar.'
        : 'Kode dipakai. Harga yang harus dibayar: ' + mcFormatRp(mcReg.price) + '.', 'ok');
    }).catch(function (err) {
      mcSetMsg(document.getElementById('reg-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? mcApplyPromo : null);
    });
  }
  /* Bukti transfer: pilih foto (gambar saja, maks 2 MB), tampilkan
     pratinjau kecil, kirim sebagai base64 bersama declare. Opsional. */
  function mcClearProof() {
    mcReg.proofDataUrl = null;
    mcReg.proofName = '';
    var input = document.getElementById('reg-proof');
    if (input) input.value = '';
    var prev = document.getElementById('reg-proof-preview');
    if (prev) { prev.src = ''; prev.style.display = 'none'; }
    var note = document.getElementById('reg-proof-note');
    if (note) { note.textContent = ''; note.style.display = 'none'; }
  }
  function mcHandleProofFile(file) {
    if (!file) return;
    if (!/^image\//.test(file.type || '')) {
      mcSetMsg(document.getElementById('reg-msg'), 'Bukti harus berupa gambar (foto/screenshot).', 'error');
      mcClearProof();
      return;
    }
    if (file.size > MC_PROOF_MAX_BYTES) {
      mcSetMsg(document.getElementById('reg-msg'), 'Ukuran bukti maksimal 2 MB. Pilih foto yang lebih kecil.', 'error');
      mcClearProof();
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      mcReg.proofDataUrl = String(reader.result || '');
      mcReg.proofName = file.name || 'bukti.png';
      var prev = document.getElementById('reg-proof-preview');
      if (prev) { prev.src = mcReg.proofDataUrl; prev.style.display = 'block'; }
      var note = document.getElementById('reg-proof-note');
      if (note) {
        note.textContent = 'Bukti dipilih: ' + mcReg.proofName + ' (' + Math.round(file.size / 1024) + ' KB).';
        note.style.display = 'block';
      }
    };
    reader.onerror = function () {
      mcSetMsg(document.getElementById('reg-msg'), 'Foto bukti tidak bisa dibaca. Coba pilih lagi.', 'error');
      mcClearProof();
    };
    reader.readAsDataURL(file);
  }
  function mcDeclarePayment() {
    var email = mcPayEmail();
    if (!mcValidEmail(email)) { mcSetMsg(document.getElementById('reg-msg'), 'Masukkan alamat email yang benar dulu di atas, contoh: nama@gmail.com', 'error'); return; }
    mcSetMsg(document.getElementById('reg-msg'), 'Mengirim konfirmasi pembayaran...', 'info');
    var body = { email: email };
    if (mcReg.promoCode) body.promoCode = mcReg.promoCode;
    if (mcReg.proofDataUrl) { body.proof = mcReg.proofDataUrl; body.proofName = mcReg.proofName; }
    mcApi('/api/payment/declare', 'POST', body).then(function (d) {
      mcReg.payEmail = email;
      if (d.status === 'confirmed') {
        mcReg.payStatus = 'confirmed';
        mcStopPayPoll();
        /* Mode upgrade: langsung aktif otomatis, tanpa tombol tambahan. */
        if (mcUpgradeMode) mcDoTrialUpgrade();
        else mcSetMsg(document.getElementById('reg-msg'), 'Pembayaran terkonfirmasi. Silakan daftar.', 'ok');
      } else {
        mcReg.payStatus = 'pending';
        mcSetMsg(document.getElementById('reg-msg'), d.message || MC_PAY_WAIT_TEXT, 'info');
        mcStartPayPoll();
      }
      mcUpdateRegisterUI();
    }).catch(function (err) {
      mcSetMsg(document.getElementById('reg-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? mcDeclarePayment : null);
    });
  }
  function mcDoLogin() {
    var email = (document.getElementById('login-email').value || '').trim().toLowerCase();
    var pass = document.getElementById('login-password').value || '';
    if (!mcValidEmail(email)) { mcSetMsg(document.getElementById('login-msg'), 'Masukkan alamat email yang benar, contoh: nama@gmail.com', 'error'); return; }
    if (!pass) { mcSetMsg(document.getElementById('login-msg'), 'Masukkan password.', 'error'); return; }
    mcSetMsg(document.getElementById('login-msg'), 'Memeriksa...', 'info');
    mcSetBusy('btn-login', true);
    mcApi('/api/login', 'POST', { email: email, password: pass }).then(function (d) {
      Auth.session = { email: d.email || email, token: d.token, packages: d.packages || ['TIU'], trial: d.trial === true, trialExpiresAt: d.trialExpiresAt || null };
      mcSaveSession(Auth.session);
      mcSetMsg(document.getElementById('login-msg'), '', '');
      mcEnterApp();
    }).catch(function (err) {
      if (err && err.code === 'TRIAL_HABIS') {
        /* Trial habis & sedang tidak login: arahkan ke tab Daftar supaya
           bisa bayar + naik kelas (daftar ulang dengan password sama).
           Progres tetap tersimpan di perangkat. */
        var re = document.getElementById('reg-email');
        if (re) re.value = email;
        mcSwitchAuthTab('register');
        mcSetMsg(document.getElementById('login-msg'), 'Trial kamu habis \u2014 bayar Rp59.000 untuk lanjut.', 'error');
        mcSetMsg(document.getElementById('reg-msg'), 'Trial kamu habis \u2014 bayar Rp59.000 untuk lanjut. Progresmu tetap tersimpan.', 'info');
        return;
      }
      mcSetMsg(document.getElementById('login-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? mcDoLogin : null);
    }).then(function () { mcSetBusy('btn-login', false); });
  }
  /* Naik kelas trial -> berbayar TANPA isi password lagi: pakai token
     sesi yang sedang login (endpoint /api/trial/upgrade). Dipakai tombol
     "Daftar" saat mode upgrade; idempotent di server. */
  function mcDoTrialUpgrade() {
    if (!Auth.session || !Auth.session.token) {
      mcSetMsg(document.getElementById('reg-msg'), 'Sesi sudah berakhir. Silakan masuk lagi.', 'error');
      return;
    }
    if (mcReg.payStatus !== 'confirmed') {
      mcSetMsg(document.getElementById('reg-msg'), 'Selesaikan pembayaran dulu, lalu tunggu konfirmasi sekitar 1 menit.', 'error');
      return;
    }
    mcSetMsg(document.getElementById('reg-msg'), 'Mengaktifkan akun berbayar...', 'info');
    mcSetBusy('btn-register', true);
    mcApi('/api/trial/upgrade', 'POST', { token: Auth.session.token }).then(function (d) {
      Auth.session = { email: d.email || Auth.session.email, token: Auth.session.token, packages: d.packages || ['TIU'], trial: false, trialExpiresAt: null };
      mcSaveSession(Auth.session);
      mcSetMsg(document.getElementById('reg-msg'), '', '');
      mcEnterApp();
    }).catch(function (err) {
      mcSetMsg(document.getElementById('reg-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? mcDoTrialUpgrade : null);
    }).then(function () { mcSetBusy('btn-register', false); });
  }
  function mcDoRegister() {
    /* Mode upgrade: akun sudah ada — naik kelas pakai token sesi,
       jangan pakai kolom email/password (disembunyikan). */
    if (mcUpgradeMode) { mcDoTrialUpgrade(); return; }
    var email = (document.getElementById('reg-email').value || '').trim().toLowerCase();
    var pass = document.getElementById('reg-password').value || '';
    var pass2 = document.getElementById('reg-password2').value || '';
    if (!mcValidEmail(email)) { mcSetMsg(document.getElementById('reg-msg'), 'Masukkan alamat email yang benar, contoh: nama@gmail.com', 'error'); return; }
    if (pass.length < 6) { mcSetMsg(document.getElementById('reg-msg'), 'Password minimal 6 karakter.', 'error'); return; }
    if (pass !== pass2) { mcSetMsg(document.getElementById('reg-msg'), 'Konfirmasi password tidak sama.', 'error'); return; }
    if (mcReg.payStatus !== 'confirmed') {
      mcSetMsg(document.getElementById('reg-msg'), 'Selesaikan pembayaran dulu, lalu tunggu konfirmasi sekitar 1 menit.', 'error');
      return;
    }
    mcSetMsg(document.getElementById('reg-msg'), 'Mendaftarkan...', 'info');
    mcSetBusy('btn-register', true);
    var body = { email: email, password: pass };
    if (mcReg.promoCode) body.promoCode = mcReg.promoCode;
    mcApi('/api/register', 'POST', body).then(function (d) {
      Auth.session = { email: d.email || email, token: d.token, packages: d.packages || ['TIU'], trial: d.trial === true, trialExpiresAt: d.trialExpiresAt || null };
      mcSaveSession(Auth.session);
      mcSetMsg(document.getElementById('reg-msg'), '', '');
      mcEnterApp();
    }).catch(function (err) {
      mcSetMsg(document.getElementById('reg-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? mcDoRegister : null);
    }).then(function () { mcSetBusy('btn-register', false); });
  }
  /* ================================================================
     TRIAL GRATIS 1 HARI (dikunci Bos 2026-11-28)
     ----------------------------------------------------------------
     - Tombol "Coba Gratis 1 Hari" di tab Daftar, di BAWAH kotak
       pembayaran, TERPISAH dari tombol Daftar dan SELALU AKTIF
       (tidak menunggu status bayar). Memakai email + password yang
       sudah diisi di form Daftar; daftar akun trial ke server, lalu
       langsung masuk aplikasi.
     - Trial = AKSES PENUH 24 jam sejak daftar (semua jalur, level,
       bos, materi, simulasi CAT, Simulasi SKD + Ranking SKD).
     - Satu trial per email DAN satu trial per perangkat. Device ID:
       ID acak yang menetap, dibuat saat pertama jalan, disimpan di
       localStorage key "mc_device_id", dikirim hanya saat daftar
       trial. IP hanya dicatat server sebagai sinyal (bukan blokir).
       Aturan satu-perangkat HANYA untuk trial — akun berbayar TIDAK
       dikunci ke perangkat (satu akun bisa dipakai Android + iPhone).
     - Saat trial habis (DIKUNCI Bos 2026-11-28): TIDAK auto-logout.
       Aplikasi menampilkan LAYAR TERKUNCI "Trial kamu habis — bayar
       Rp59.000 untuk lanjut", lengkap dengan QRIS + "Saya Sudah
       Bayar" + cek status (alur bayar biasa). Pengguna TIDAK perlu
       login/daftar ulang; progres tetap tersimpan; begitu bayar +
       terkonfirmasi, aplikasi langsung terbuka lagi tanpa login ulang
       (upgrade pakai token sesi: /api/trial/upgrade). Akun TIDAK
       dihapus saat trial habis — hanya terkunci sampai bayar.
     - Pengecekan kedaluwarsa HANYA saat online (cek sesi di startup
       + berkala tiap 60 detik saat online). Kalau HP offline,
       penguncian baru jalan saat online lagi — prinsip yang sama
       dengan AKUN_DIHAPUS. Jam lokal TIDAK PERNAH mengunci aplikasi
       sendiri (banner hanya menampilkan sisa waktu).
     ================================================================ */
  var MC_DEVICE_ID_KEY = 'mc_device_id';
  var mcTrialLocked = false;
  var mcUpgradeMode = false;
  /* MAINTENANCE (Bos, 2026-12-06): true bila flag maintenance di server
     menyala. Default MATI — banner hanya tampil saat flag dinyalakan
     (ketika APK di-update) dan dicabut lagi setelah semuanya live. */
  var mcMaintenanceOn = false;
  var mcTrialTimer = null;
  var mcTrialTick = 0;
  /* Status bayar di layar terkunci (cermin mcReg, tapi memakai email
     dari sesi — pengguna sudah login, tidak perlu isi email lagi). */
  var mcLock = { price: MC_PRICE_NORMAL, promoCode: '', payStatus: 'none', payTimer: null, proofDataUrl: null, proofName: '' };

  /* ID perangkat acak yang menetap (dibuat sekali, disimpan). */
  function mcGetDeviceId() {
    try {
      var id = localStorage.getItem(MC_DEVICE_ID_KEY);
      if (id && /^dev-[0-9a-f]{32}$/.test(id)) return id;
      var hex = '';
      var chars = '0123456789abcdef';
      for (var i = 0; i < 32; i++) hex += chars[Math.floor(Math.random() * 16)];
      id = 'dev-' + hex;
      localStorage.setItem(MC_DEVICE_ID_KEY, id);
      return id;
    } catch (e) {
      return '';
    }
  }
  /* Daftar akun trial dari tab Coba Gratis (email + password yang diisi
     di form trial). Satu trial per email + per perangkat (server-side). */
  function mcDoTrialStart() {
    var email = (document.getElementById('trial-email').value || '').trim().toLowerCase();
    var pass = document.getElementById('trial-password').value || '';
    var pass2 = document.getElementById('trial-password2').value || '';
    if (!mcValidEmail(email)) { mcSetMsg(document.getElementById('trial-msg'), 'Masukkan alamat email yang benar, contoh: nama@gmail.com', 'error'); return; }
    if (pass.length < 6) { mcSetMsg(document.getElementById('trial-msg'), 'Password minimal 6 karakter.', 'error'); return; }
    if (pass !== pass2) { mcSetMsg(document.getElementById('trial-msg'), 'Konfirmasi password tidak sama.', 'error'); return; }
    mcSetMsg(document.getElementById('trial-msg'), 'Mendaftarkan trial gratis 1 hari...', 'info');
    mcSetBusy('btn-trial-start', true);
    mcApi('/api/trial/start', 'POST', { email: email, password: pass, deviceId: mcGetDeviceId() }).then(function (d) {
      Auth.session = { email: d.email || email, token: d.token, packages: d.packages || ['TIU'], trial: d.trial === true, trialExpiresAt: d.trialExpiresAt || null };
      mcSaveSession(Auth.session);
      mcSetMsg(document.getElementById('trial-msg'), '', '');
      mcEnterApp();
    }).catch(function (err) {
      mcSetMsg(document.getElementById('trial-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? mcDoTrialStart : null);
    }).then(function () { mcSetBusy('btn-trial-start', false); });
  }
  /* Teks sisa waktu trial (tampilan saja — tidak mengunci). */
  function mcTrialRemainingText() {
    var exp = Auth.session && Auth.session.trialExpiresAt ? Date.parse(Auth.session.trialExpiresAt) : 0;
    if (!exp || isNaN(exp)) return 'Trial Gratis \u2014 akses penuh 1 hari.';
    var ms = exp - Date.now();
    if (ms <= 0) return 'Trial habis \u2014 sambungkan internet, lalu bayar untuk lanjut.';
    var h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
    return 'Trial Gratis \u2014 sisa ' + (h > 0 ? h + ' jam ' + m + ' mnt' : m + ' mnt') + '.';
  }
  /* Banner trial di Beranda: tampil hanya untuk akun trial. */
  function mcUpdateTrialUI() {
    var banner = document.getElementById('trial-banner');
    if (!banner) return;
    var isTrial = !!(Auth.session && Auth.session.trial);
    banner.style.display = isTrial ? 'flex' : 'none';
    if (!isTrial) return;
    var txt = document.getElementById('trial-banner-text');
    if (txt) txt.textContent = mcTrialRemainingText();
  }
  /* Pengawas trial: tiap 30 detik perbarui teks banner; tiap 60 detik
     (tiap tick genap) cek sesi ke server BILA online — server yang
     memutuskan TRIAL_HABIS. Offline: tidak ada yang dikunci. */
  function mcStartTrialWatch() {
    mcStopTrialWatch();
    mcTrialTick = 0;
    mcTrialTimer = setInterval(function () {
      mcUpdateTrialUI();
      mcTrialTick++;
      if (mcTrialTick % 2 === 0) mcVerifySession();
    }, 30000);
  }
  function mcStopTrialWatch() {
    if (mcTrialTimer) { clearInterval(mcTrialTimer); mcTrialTimer = null; }
  }
  /* Kunci aplikasi saat trial habis: tampilkan layar terkunci, sesi
     TETAP ADA (tidak logout), akun TIDAK dihapus, progres tetap ada. */
  function mcLockTrial() {
    if (!Auth.session || mcTrialLocked) return;
    mcTrialLocked = true;
    mcStopTrialWatch();
    mcStopPayPoll();
    document.body.classList.add('trial-locked');
    mcLockReset();
    showScreen('trial-locked');
  }
  /* --- Alur bayar di layar terkunci (cermin alur tab Daftar) --- */
  function mcLockUpdatePriceUI() {
    var box = document.getElementById('lock-price');
    if (box) {
      box.innerHTML = '';
      var s = document.createElement('s');
      s.textContent = mcFormatRp(MC_PRICE_STRIKE);
      var b = document.createElement('b');
      b.textContent = mcLock.price === 0 ? 'Rp0 \u2014 GRATIS' : mcFormatRp(mcLock.price);
      box.appendChild(s);
      box.appendChild(document.createTextNode(' '));
      box.appendChild(b);
      /* "untuk selamanya" ikut dibangun ulang di sini — kalau tidak,
         innerHTML = '' di atas akan menghapus <small> statis di HTML. */
      box.appendChild(document.createTextNode(' '));
      var sm = document.createElement('small');
      sm.textContent = 'untuk selamanya';
      box.appendChild(sm);
    }
    var qr = document.getElementById('lock-pay-qr');
    if (qr) qr.style.display = mcLock.price === 0 ? 'none' : 'block';
    var free = document.getElementById('lock-pay-free');
    if (free) free.style.display = mcLock.price === 0 ? 'block' : 'none';
    var proof = document.getElementById('lock-pay-proof');
    if (proof) proof.style.display = mcLock.price === 0 ? 'none' : 'block';
    var declareBtn = document.getElementById('btn-lock-declare');
    if (declareBtn) declareBtn.textContent = mcLock.price === 0 ? 'Aktifkan Pendaftaran Gratis' : 'Saya Sudah Bayar';
  }
  function mcLockUpdateStatusUI() {
    var st = document.getElementById('lock-pay-status');
    if (st) {
      st.textContent = mcLock.payStatus === 'confirmed' ? 'Pembayaran terkonfirmasi. Membuka aplikasi...'
        : mcLock.payStatus === 'pending' ? MC_PAY_WAIT_TEXT
        : mcLock.payStatus === 'rejected' ? 'Pembayaran ditolak. Hubungi admin lewat DM Instagram @ardicorianto.'
        : '';
    }
  }
  function mcLockStopPayPoll() {
    if (mcLock.payTimer) { clearInterval(mcLock.payTimer); mcLock.payTimer = null; }
  }
  function mcLockStartPayPoll() {
    mcLockStopPayPoll();
    mcLock.payTimer = setInterval(function () {
      if (!mcTrialLocked || mcLock.payStatus !== 'pending') { mcLockStopPayPoll(); return; }
      mcLockCheckPayment(false, true);
    }, 20000);
  }
  function mcLockCheckPayment(manual, silent) {
    var email = Auth.session && Auth.session.email;
    if (!email) { if (manual) mcSetMsg(document.getElementById('lock-msg'), 'Sesi tidak ditemukan. Silakan masuk lagi.', 'error'); return; }
    if (manual) mcSetMsg(document.getElementById('lock-msg'), 'Memeriksa status pembayaran...', 'info');
    mcApi('/api/payment/status?email=' + encodeURIComponent(email), 'GET').then(function (d) {
      mcLock.payStatus = d.status || 'none';
      if (d.status === 'confirmed') {
        mcLockStopPayPoll();
        mcSetMsg(document.getElementById('lock-msg'), 'Pembayaran terkonfirmasi. Membuka aplikasi...', 'ok');
        mcLockUpdateStatusUI();
        mcTrialUpgrade();
      } else if (d.status === 'pending') {
        mcSetMsg(document.getElementById('lock-msg'), MC_PAY_WAIT_TEXT, 'info');
        mcLockUpdateStatusUI();
      } else if (d.status === 'rejected') {
        mcLockStopPayPoll();
        mcSetMsg(document.getElementById('lock-msg'), 'Pembayaran ditolak. Hubungi admin lewat DM Instagram @ardicorianto.', 'error');
        mcLockUpdateStatusUI();
      } else {
        mcSetMsg(document.getElementById('lock-msg'), 'Belum ada pembayaran untuk email ini. Bayar dulu dengan QR di atas, lalu tekan "Saya Sudah Bayar".', 'info');
        mcLockUpdateStatusUI();
      }
    }).catch(function (err) {
      if (!silent) mcSetMsg(document.getElementById('lock-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? function () { mcLockCheckPayment(true, false); } : null);
    });
  }
  function mcLockApplyPromo() {
    var code = (document.getElementById('lock-promo').value || '').trim().toUpperCase();
    if (!code) { mcSetMsg(document.getElementById('lock-msg'), 'Masukkan kode promo dulu.', 'error'); return; }
    mcSetMsg(document.getElementById('lock-msg'), 'Memeriksa kode promo...', 'info');
    mcApi('/api/promo/check', 'POST', { code: code }).then(function (d) {
      if (!d.valid) {
        mcLock.promoCode = ''; mcLock.price = MC_PRICE_NORMAL; mcLock.payStatus = 'none';
        mcLockStopPayPoll();
        mcLockUpdatePriceUI(); mcLockUpdateStatusUI();
        mcSetMsg(document.getElementById('lock-msg'), 'Kode promo tidak dikenal. Periksa lagi kodenya.', 'error');
        return;
      }
      mcLock.promoCode = code;
      mcLock.price = (typeof d.price === 'number') ? d.price : MC_PRICE_NORMAL;
      mcLock.payStatus = 'none';
      mcLockStopPayPoll();
      mcLockUpdatePriceUI(); mcLockUpdateStatusUI();
      mcSetMsg(document.getElementById('lock-msg'),
        mcLock.price === 0 ? 'Kode dipakai. Pendaftaran GRATIS \u2014 tidak perlu membayar.'
        : 'Kode dipakai. Harga yang harus dibayar: ' + mcFormatRp(mcLock.price) + '.', 'ok');
    }).catch(function (err) {
      mcSetMsg(document.getElementById('lock-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? mcLockApplyPromo : null);
    });
  }
  function mcLockClearProof() {
    mcLock.proofDataUrl = null;
    mcLock.proofName = '';
    var input = document.getElementById('lock-proof');
    if (input) input.value = '';
    var prev = document.getElementById('lock-proof-preview');
    if (prev) { prev.src = ''; prev.style.display = 'none'; }
    var note = document.getElementById('lock-proof-note');
    if (note) { note.textContent = ''; note.style.display = 'none'; }
  }
  function mcLockHandleProofFile(file) {
    if (!file) return;
    if (!/^image\//.test(file.type || '')) {
      mcSetMsg(document.getElementById('lock-msg'), 'Bukti harus berupa gambar (foto/screenshot).', 'error');
      mcLockClearProof();
      return;
    }
    if (file.size > MC_PROOF_MAX_BYTES) {
      mcSetMsg(document.getElementById('lock-msg'), 'Ukuran bukti maksimal 2 MB. Pilih foto yang lebih kecil.', 'error');
      mcLockClearProof();
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      mcLock.proofDataUrl = String(reader.result || '');
      mcLock.proofName = file.name || 'bukti.png';
      var prev = document.getElementById('lock-proof-preview');
      if (prev) { prev.src = mcLock.proofDataUrl; prev.style.display = 'block'; }
      var note = document.getElementById('lock-proof-note');
      if (note) {
        note.textContent = 'Bukti dipilih: ' + mcLock.proofName + ' (' + Math.round(file.size / 1024) + ' KB).';
        note.style.display = 'block';
      }
    };
    reader.onerror = function () {
      mcSetMsg(document.getElementById('lock-msg'), 'Foto bukti tidak bisa dibaca. Coba pilih lagi.', 'error');
      mcLockClearProof();
    };
    reader.readAsDataURL(file);
  }
  function mcLockDeclare() {
    var email = Auth.session && Auth.session.email;
    if (!email) { mcSetMsg(document.getElementById('lock-msg'), 'Sesi tidak ditemukan. Silakan masuk lagi.', 'error'); return; }
    mcSetMsg(document.getElementById('lock-msg'), 'Mengirim konfirmasi pembayaran...', 'info');
    var body = { email: email };
    if (mcLock.promoCode) body.promoCode = mcLock.promoCode;
    if (mcLock.proofDataUrl) { body.proof = mcLock.proofDataUrl; body.proofName = mcLock.proofName; }
    mcApi('/api/payment/declare', 'POST', body).then(function (d) {
      if (d.status === 'confirmed') {
        mcLock.payStatus = 'confirmed';
        mcLockStopPayPoll();
        mcSetMsg(document.getElementById('lock-msg'), 'Pembayaran terkonfirmasi. Membuka aplikasi...', 'ok');
        mcLockUpdateStatusUI();
        mcTrialUpgrade();
      } else {
        mcLock.payStatus = 'pending';
        mcSetMsg(document.getElementById('lock-msg'), d.message || MC_PAY_WAIT_TEXT, 'info');
        mcLockUpdateStatusUI();
        mcLockStartPayPoll();
      }
    }).catch(function (err) {
      mcSetMsg(document.getElementById('lock-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? mcLockDeclare : null);
    });
  }
  /* Naik kelas dari trial jadi berbayar TANPA login ulang: token sesi
     yang masih tersimpan membuktikan kepemilikan akun. */
  function mcTrialUpgrade() {
    if (!Auth.session || !Auth.session.token) return;
    mcApi('/api/trial/upgrade', 'POST', { token: Auth.session.token }).then(function (d) {
      Auth.session.trial = false;
      Auth.session.trialExpiresAt = null;
      if (d.packages) Auth.session.packages = d.packages;
      mcSaveSession(Auth.session);
      mcTrialLocked = false;
      document.body.classList.remove('trial-locked');
      mcLockStopPayPoll();
      mcEnterApp();
    }).catch(function (err) {
      mcSetMsg(document.getElementById('lock-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? mcTrialUpgrade : null);
    });
  }
  function mcLockReset() {
    mcLock.price = MC_PRICE_NORMAL;
    mcLock.promoCode = '';
    mcLock.payStatus = 'none';
    mcLockStopPayPoll();
    mcLockClearProof();
    /* Kode DISKON50 sudah diisi (strategi jualan, Bos 2026-12-06) —
       pengguna tinggal ketuk "Pakai Kode"; harga baru berubah setelah
       server memvalidasi kode (mcLockApplyPromo). */
    var promo = document.getElementById('lock-promo');
    if (promo) promo.value = 'DISKON50';
    mcLockUpdatePriceUI();
    mcLockUpdateStatusUI();
    mcSetMsg(document.getElementById('lock-msg'), '', '');
  }
  /* Mode upgrade: akun trial yang masih aktif membayar lewat tab Daftar
     (tombol "Bayar Sekarang" di banner Beranda). Layar otentikasi
     dibuka khusus untuk ini walau sudah login; tab Masuk disembunyikan
     dan hanya tab Daftar yang dipakai. Naik kelas lewat /api/register
     (password sama) — progres tetap tersimpan. */
  function mcUpdateUpgradeModeUI() {
    var loginTab = document.getElementById('auth-tab-login');
    if (loginTab) loginTab.style.display = mcUpgradeMode ? 'none' : '';
    var note = document.getElementById('reg-upgrade-note');
    if (note) note.style.display = mcUpgradeMode ? 'block' : 'none';
    /* Mode upgrade: pengguna sudah punya akun — sembunyikan HANYA kolom
       email/password/konfirmasi. Kode Promo TETAP tampil di atas area
       pembayaran (sebelum harga), siapa tahu pengguna punya kode.
       Cara Beli diganti versi upgrade (tanpa langkah isi email/password).
       Mode daftar baru tidak berubah. */
    ['reg-email', 'reg-password', 'reg-password2'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.style.display = mcUpgradeMode ? 'none' : '';
      var lb = document.querySelector('label[for="' + id + '"]');
      if (lb) lb.style.display = mcUpgradeMode ? 'none' : '';
    });
    var stepsNormal = document.getElementById('reg-steps-normal');
    if (stepsNormal) stepsNormal.style.display = mcUpgradeMode ? 'none' : '';
    var stepsUp = document.getElementById('reg-steps-upgrade');
    if (stepsUp) stepsUp.style.display = mcUpgradeMode ? 'block' : 'none';
    /* Mode upgrade: tombol "Daftar" di paling bawah DIHILANGKAN (pengguna
       sudah punya akun). Begitu cek berkala menemukan pembayaran
       "confirmed", akun langsung diaktifkan otomatis (mcDoTrialUpgrade)
       tanpa ketuk tombol apa pun. Banner "Pembayaran Berhasil" tetap
       ada sebagai cadangan, tombolnya "Mulai Belajar". */
    var regBtn = document.getElementById('btn-register');
    if (regBtn) regBtn.style.display = mcUpgradeMode ? 'none' : '';
    var waitNote = document.getElementById('reg-upgrade-wait-note');
    if (waitNote) waitNote.style.display = mcUpgradeMode ? 'block' : 'none';
    /* Tombol kembali ke layar Trial Habis: hanya saat Daftar dibuka
       dari layar terkunci (mode upgrade + trial terkunci). */
    var backBtn = document.getElementById('btn-reg-back-locked');
    if (backBtn) backBtn.style.display = (mcUpgradeMode && mcTrialLocked) ? 'block' : 'none';
    if (mcUpgradeMode) mcSwitchAuthTab('register');
  }
  /* Email untuk alur bayar: di mode upgrade pakai email sesi yang sedang
     login (kolom email disembunyikan); di mode daftar baru pakai kolom. */
  function mcPayEmail() {
    if (mcUpgradeMode && Auth.session && Auth.session.email) return String(Auth.session.email).trim().toLowerCase();
    return (document.getElementById('reg-email').value || '').trim().toLowerCase();
  }
  function mcShowPayUpgrade() {
    if (!Auth.session) return;
    mcUpgradeMode = true;
    var em = document.getElementById('reg-email');
    if (em) em.value = Auth.session.email || '';
    mcUpdateUpgradeModeUI();
    showScreen('auth');
    mcSetMsg(document.getElementById('reg-msg'), 'Akun trial \u2014 lanjut tanpa batas waktu. Pakai kode DISKON50, cukup bayar Rp29.500 (harga normal Rp59.000). Progresmu tetap tersimpan.', 'info');
  }
  /* Kembali dari layar Daftar ke layar Trial Habis (hanya ada saat
     Daftar dibuka dari layar terkunci): matikan mode upgrade, lalu
     tampilkan lagi layar terkunci. Sesi tetap ada, tidak logout. */
  function mcLockedBackFromAuth() {
    mcUpgradeMode = false;
    mcUpdateUpgradeModeUI();
    showScreen('trial-locked');
  }
  /* Buka Lupa Password dari Profil (ganti kata sandi): email akun sudah
     terisi otomatis. TIDAK ada endpoint ganti password langsung — dipakai
     ulang alur reset yang sudah ada (kode reset lewat DM). */
  function mcOpenForgotFromProfile() {
    if (!Auth.session) return;
    mcForgotFromProfile = true;
    var em = document.getElementById('forgot-email');
    if (em) em.value = Auth.session.email || '';
    document.getElementById('forgot-reset-box').style.display = 'none';
    document.getElementById('forgot-code').value = '';
    document.getElementById('forgot-newpass').value = '';
    var m = document.getElementById('forgot-msg'); if (m) m.style.display = 'none';
    var back = document.getElementById('btn-forgot-back');
    if (back) back.textContent = '\u2039 Kembali ke Profil';
    showScreen('forgot');
  }
  /* Tombol kembali di layar Lupa Password: ke Profil bila datang dari
     Profil, ke Masuk bila datang dari layar Masuk (perilaku lama). */
  function mcCloseForgotBack() {
    if (mcForgotFromProfile) {
      mcForgotFromProfile = false;
      var back = document.getElementById('btn-forgot-back');
      if (back) back.textContent = 'Kembali ke Masuk';
      showScreen('profile');
    } else {
      showScreen('auth'); mcSwitchAuthTab('login');
    }
  }
  function mcDoForgotRequest() {
    var email = (document.getElementById('forgot-email').value || '').trim().toLowerCase();
    if (!mcValidEmail(email)) { mcSetMsg(document.getElementById('forgot-msg'), 'Masukkan alamat email yang benar, contoh: nama@gmail.com', 'error'); return; }
    mcSetMsg(document.getElementById('forgot-msg'), 'Meminta kode reset...', 'info');
    mcSetBusy('btn-forgot-request', true);
    mcApi('/api/forgot', 'POST', { email: email }).then(function (d) {
      mcForgotEmail = email;
      document.getElementById('forgot-reset-box').style.display = 'block';
      mcSetMsg(document.getElementById('forgot-msg'),
        (d.message || 'Kode reset telah dibuat.'), 'ok');
    }).catch(function (err) {
      mcSetMsg(document.getElementById('forgot-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? mcDoForgotRequest : null);
    }).then(function () { mcSetBusy('btn-forgot-request', false); });
  }
  function mcDoForgotReset() {
    var email = mcForgotEmail || (document.getElementById('forgot-email').value || '').trim().toLowerCase();
    var code = (document.getElementById('forgot-code').value || '').trim();
    var pass = document.getElementById('forgot-newpass').value || '';
    if (!mcValidEmail(email)) { mcSetMsg(document.getElementById('forgot-msg'), 'Masukkan alamat email yang benar dulu di atas.', 'error'); return; }
    if (!/^\d{6}$/.test(code)) { mcSetMsg(document.getElementById('forgot-msg'), 'Masukkan kode reset 6 digit.', 'error'); return; }
    if (pass.length < 6) { mcSetMsg(document.getElementById('forgot-msg'), 'Password baru minimal 6 karakter.', 'error'); return; }
    mcSetMsg(document.getElementById('forgot-msg'), 'Mengubah password...', 'info');
    mcSetBusy('btn-forgot-reset', true);
    mcApi('/api/reset', 'POST', { email: email, code: code, newPassword: pass }).then(function () {
      document.getElementById('forgot-reset-box').style.display = 'none';
      document.getElementById('forgot-code').value = '';
      document.getElementById('forgot-newpass').value = '';
      if (mcForgotFromProfile) {
        mcForgotFromProfile = false;
        var back = document.getElementById('btn-forgot-back');
        if (back) back.textContent = 'Kembali ke Masuk';
        showScreen('profile');
        var pm = document.getElementById('profile-name-msg');
        if (pm) { pm.textContent = 'Password berhasil diubah.'; pm.style.display = 'block'; }
        return;
      }
      mcSwitchAuthTab('login');
      var loginEmail = document.getElementById('login-email');
      if (loginEmail) loginEmail.value = email;
      showScreen('auth');
      mcSetMsg(document.getElementById('login-msg'), 'Password berhasil diubah. Silakan login dengan password baru.', 'ok');
    }).catch(function (err) {
      mcSetMsg(document.getElementById('forgot-msg'), mcErrorText(err), 'error', err.code === 'NETWORK' ? mcDoForgotReset : null);
    }).then(function () { mcSetBusy('btn-forgot-reset', false); });
  }
  function mcDoLogout() {
    var token = Auth.session && Auth.session.token;
    if (token) mcApi('/api/logout', 'POST', { token: token }).catch(function () { /* abaikan gagal */ });
    Auth.session = null;
    mcClearSession();
    mcStopPayPoll();
    mcStopTrialWatch();
    mcLockStopPayPoll();
    mcTrialLocked = false;
    document.body.classList.remove('trial-locked');
    mcUpgradeMode = false;
    mcUpdateUpgradeModeUI();
    mcShowAuth();
    mcSwitchAuthTab('login');
  }
  function mcSwitchAuthTab(tab) {
    var tl = document.getElementById('auth-tab-login');
    var tr = document.getElementById('auth-tab-register');
    var tt = document.getElementById('auth-tab-trial');
    if (tl) tl.classList.toggle('on', tab === 'login');
    if (tr) tr.classList.toggle('on', tab === 'register');
    if (tt) tt.classList.toggle('on', tab === 'trial');
    var pl = document.getElementById('auth-panel-login');
    var pr = document.getElementById('auth-panel-register');
    var pt = document.getElementById('auth-panel-trial');
    if (pl) pl.style.display = tab === 'login' ? 'block' : 'none';
    if (pr) pr.style.display = tab === 'register' ? 'block' : 'none';
    if (pt) pt.style.display = tab === 'trial' ? 'block' : 'none';
    if (tab === 'register' && mcReg.payStatus === 'pending') mcStartPayPoll();
    else mcStopPayPoll();
  }
  /* Masuk ke aplikasi setelah login/daftar: sembunyikan layar
     otentikasi, tampilkan Beranda. Belajar jalan OFFLINE penuh. */
  function mcEnterApp() {
    mcStopPayPoll();
    mcLockStopPayPoll();
    mcTrialLocked = false;
    document.body.classList.remove('trial-locked');
    mcUpgradeMode = false;
    mcUpdateUpgradeModeUI();
    mcStopTrialWatch();
    if (Auth.session && Auth.session.trial) mcStartTrialWatch();
    document.body.classList.remove('auth-locked');
    var ae = document.getElementById('about-email');
    if (ae) ae.textContent = Auth.session ? 'Masuk sebagai ' + Auth.session.email : '';
    showScreen('home');
  }
  /* Keluar ke layar otentikasi: semua layar belajar disembunyikan. */
  function mcShowAuth() {
    mcStopPayPoll();
    mcStopTrialWatch();
    mcLockStopPayPoll();
    document.body.classList.add('auth-locked');
    showScreen('auth');
  }
  /* MAINTENANCE — banner merah di paling atas (Bos, 2026-12-06).
     Hanya pemberitahuan: tidak memblokir belajar, tidak mengunci apa
     pun. Gagal baca server (offline/error) = banner tetap seperti
     semula (default sembunyi). */
  function mcUpdateMaintenanceUI(on) {
    mcMaintenanceOn = on === true;
    var b = document.getElementById('maintenance-banner');
    if (b) b.style.display = mcMaintenanceOn ? 'block' : 'none';
  }
  /* Cek flag maintenance lewat endpoint publik /api/packages (tanpa
     login) — supaya banner juga tampil di layar Daftar untuk pengguna
     yang belum masuk. Dipanggil sekali saat aplikasi dibuka. */
  function mcCheckMaintenance() {
    mcApi('/api/packages', 'GET').then(function (d) {
      if (d && typeof d.maintenance === 'boolean') mcUpdateMaintenanceUI(d.maintenance);
    }).catch(function () { /* abaikan: banner tetap sembunyi */ });
  }
  /* Verifikasi token diam-diam bila online. HANYA kode AKUN_DIHAPUS
     yang mengeluarkan pengguna (akunnya dihapus admin karena tidak ada
     pembayaran yang valid): sesi lokal dihapus, kembali ke layar login
     dengan pesan yang DIKUNCI. TRIAL_HABIS TIDAK mengeluarkan pengguna:
     aplikasi menampilkan LAYAR TERKUNCI "bayar untuk lanjut" (sesi
     tetap tersimpan; setelah bayar langsung terbuka lagi tanpa login
     ulang). Semua kegagalan lain (tidak ada internet, timeout,
     SESI_TIDAK_VALID, error server lain) = abaikan, tetap pakai sesi
     lokal supaya belajar tidak terblokir — pengguna OFFLINE TIDAK
     BOLEH ter-logout dan TIDAK BOLEH terkunci. Jangan pernah logout
     pada kegagalan umum. */
  function mcVerifySession() {
    if (!Auth.session) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    mcApi('/api/session/check', 'POST', { token: Auth.session.token }).then(function (d) {
      if (d && d.packages) {
        Auth.session.packages = d.packages;
        if (d.email) Auth.session.email = d.email;
        if (typeof d.trial !== 'undefined') Auth.session.trial = d.trial === true;
        if (typeof d.trialExpiresAt !== 'undefined') Auth.session.trialExpiresAt = d.trialExpiresAt || null;
        mcSaveSession(Auth.session);
        mcUpdateTrialUI();
        /* Flag maintenance ikut dibaca di sini (pengguna login) — cek
           berkala trial (tiap 60 dtk) ikut memperbaruinya. */
        if (typeof d.maintenance === 'boolean') mcUpdateMaintenanceUI(d.maintenance);
      }
    }).catch(function (err) {
      if (err && err.code === 'AKUN_DIHAPUS') {
        Auth.session = null;
        mcClearSession();
        mcStopPayPoll();
        mcShowAuth();
        mcSwitchAuthTab('login');
        mcSetMsg(document.getElementById('login-msg'),
          'Akun kamu dihapus. Kalau mau pakai aplikasi ini, bayar dulu lalu daftar dari awal.', 'error');
      } else if (err && err.code === 'TRIAL_HABIS') {
        /* Trial habis: KUNCI layar (bayar untuk lanjut) — JANGAN logout.
           Sesi tetap tersimpan supaya setelah bayar aplikasi langsung
           terbuka lagi tanpa login ulang. */
        mcLockTrial();
      }
      /* selain AKUN_DIHAPUS/TRIAL_HABIS: abaikan, tetap pakai sesi lokal */
    });
  }
  /* Gerbang startup — dipanggil di akhir file setelah state aplikasi
     siap (showScreen butuh state). */
  function mcInitAuth() {
    mcSwitchAuthTab('login');
    mcUpdatePriceUI();
    mcUpdateRegisterUI();
    /* Cek maintenance sekali saat dibuka — berlaku untuk semua pengguna
       (belum masuk / trial / berbayar). */
    mcCheckMaintenance();
    if (Auth.session) { mcEnterApp(); mcVerifySession(); }
    else { mcShowAuth(); }
  }
  /* --- Pasang pendengar layar otentikasi (DOM sudah ada: script di akhir body) --- */
  (function mcWireAuth() {
    function on(id, ev, fn) {
      var el = document.getElementById(id);
      if (el) el.addEventListener(ev, fn);
    }
    function enterOn(id, fn) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); fn(); } });
    }
    on('auth-tab-login', 'click', function () { mcSwitchAuthTab('login'); });
    on('auth-tab-register', 'click', function () { mcSwitchAuthTab('register'); });
    on('auth-tab-trial', 'click', function () { mcSwitchAuthTab('trial'); });
    on('btn-login', 'click', mcDoLogin);
    on('btn-register', 'click', mcDoRegister);
    on('btn-trial-start', 'click', mcDoTrialStart);
    on('btn-trial-banner-pay', 'click', mcShowPayUpgrade);
    on('btn-lock-promo', 'click', mcLockApplyPromo);
    on('btn-lock-declare', 'click', mcLockDeclare);
    on('lock-proof', 'change', function (e) { mcLockHandleProofFile(e.target.files && e.target.files[0]); });
    on('btn-lock-check-pay', 'click', function () { mcLockCheckPayment(true, false); });
    on('btn-trial-locked-logout', 'click', mcDoLogout);
    /* Layar Trial Habis -> layar Daftar (mode upgrade) dan kembali. */
    on('btn-lock-go-register', 'click', mcShowPayUpgrade);
    on('btn-reg-back-locked', 'click', mcLockedBackFromAuth);
    on('btn-promo', 'click', mcApplyPromo);
    on('btn-declare', 'click', mcDeclarePayment);
    on('reg-proof', 'change', function (e) { mcHandleProofFile(e.target.files && e.target.files[0]); });
    on('btn-check-pay', 'click', function () { mcCheckPayment(true, false); });
    /* Tombol lanjut di banner "Sudah Aktif" = sama dengan Daftar. */
    on('btn-active-continue', 'click', mcDoRegister);
    /* Email diubah setelah status bayar didapat -> status itu milik email
       lama; reset supaya tombol Daftar tidak aktif untuk email yang belum
       bayar/terkonfirmasi. (Server tetap menolak register tanpa bayar;
       ini menjaga UI tidak menyesatkan.) */
    on('reg-email', 'input', function () {
      var cur = (document.getElementById('reg-email').value || '').trim().toLowerCase();
      if ((mcReg.payStatus === 'confirmed' || mcReg.payStatus === 'pending') && mcReg.payEmail && cur !== mcReg.payEmail) {
        mcReg.payStatus = 'none';
        mcReg.payEmail = '';
        mcStopPayPoll();
        mcClearProof();
        mcUpdateRegisterUI();
        mcSetMsg(document.getElementById('reg-msg'), 'Email diubah. Periksa lagi status pembayaran untuk email ini.', 'info');
      }
    });
    on('link-forgot', 'click', function () { mcForgotFromProfile = false; var back = document.getElementById('btn-forgot-back'); if (back) back.textContent = 'Kembali ke Masuk'; showScreen('forgot'); });
    on('btn-forgot-request', 'click', mcDoForgotRequest);
    on('btn-forgot-reset', 'click', mcDoForgotReset);
    on('btn-forgot-back', 'click', mcCloseForgotBack);
    on('btn-logout', 'click', mcDoLogout);
    enterOn('login-password', mcDoLogin);
    enterOn('login-email', mcDoLogin);
    enterOn('reg-password2', mcDoRegister);
    enterOn('forgot-newpass', mcDoForgotReset);
  })();
  /* Pegangan untuk pengujian/QA (bukan bypass: hanya baca status). */
  window.MC_AUTH = {
    isLoggedIn: function () { return Auth.isLoggedIn(); },
    serverUrl: mcServerUrl,
    trial: function () { return !!(Auth.session && Auth.session.trial); },
    trialExpiresAt: function () { return (Auth.session && Auth.session.trialExpiresAt) || null; },
    trialLocked: function () { return mcTrialLocked; },
    maintenance: function () { return mcMaintenanceOn; },
    deviceId: mcGetDeviceId
  };

  /* Fitur Cek Update DIHAPUS di v2.4 atas permintaan Bos (2026-11-26):
     aplikasi tidak lagi mengambil version.json dan tidak ada lagi
     tombol Cek Update / Update di menu Tentang. Update selanjutnya
     diunduh manual dari halaman penjualan. */

  var LS_KEY = 'tiu_questions_v2';
  var MASTERY_LS_KEY = 'tiu_mastery_v2';
  var HISTORY_LS_KEY = 'tiu_history_v2';
  var TITLE_LS_KEY = 'tiu_title_v2'; // kunci lama (satu gelar) — hanya dibaca untuk migrasi ke daftar gelar
  var TITLES_LS_KEY = 'tiu_titles_v2';
  var BOSS_LS_KEY = 'tiu_boss_v2';
  var WRONG_LS_KEY = 'tiu_wrong_v2';
  var ANSWERS_LS_KEY = 'tiu_answers_v2';
  var HISTORY_MAX = 50; // riwayat per level butuh ruang lebih dari 10 entri
  /* Kuota set campuran (Verbal 10 / Numerik 13 / Figural 7) — dipakai
     buildMixedSet, varian set acak dari bank (bukan set bos). */
  var SIM_QUOTAS = { silogisme: 4, induktif: 3, analitis: 3, berhitung: 3, deret: 4,
    perbandingan: 3, cerita: 3, serial: 3, analogi: 2, matriks: 2 };
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleWith(arr, rnd) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  /* ================================================================
     TIGA JALUR TERPISAH: TIU / TWK / TKP (LOCKED Bos 2026-11-27)
     Tiap jalur punya: bank soal sendiri, level + bos sendiri, progres
     sendiri, bank Soal yang Salah sendiri, riwayat sendiri, dan
     simulasi CAT sendiri. TIDAK PERNAH digabung antar jalur.
     - TIU: 10 level + 5 bos, benar x 5, PG 80, 450 soal (300 level + 150 bos).
     - TWK: 5 level + 5 bos, benar x 5, PG 65, 300 soal.
     - TKP: 6 level + 5 bos, tiap jawaban dinilai skor opsinya 1-5,
       PG 166 HANYA untuk simulasi CAT 45 soal (maks 225); bos TKP
       (30 soal, maks 150) lulus HANYA dengan nilai SEMPURNA 150.
       Bos TIU lulus hanya dengan nilai sempurna (maks 150).
       Bos TWK juga lulus hanya dengan nilai sempurna 150.
     ID soal bertabrakan antar jalur (TIU 1..450, TWK 1..300,
     TKP 1..330), jadi pelacak per-soal memakai kunci gabungan:
     TIU memakai id polos (kompatibel data lama), TWK/TKP memakai
     "TWK:<id>" / "TKP:<id>".
     ================================================================ */
  var TRACKS = {
    TIU: { name: 'TIU', label: 'Tes Intelegensi Umum', passing: 80, scoring: 'correct5', simCount: 30, simMinutes: 30 },
    TWK: { name: 'TWK', label: 'Tes Wawasan Kebangsaan', passing: 65, scoring: 'correct5', simCount: 30, simMinutes: 30 },
    TKP: { name: 'TKP', label: 'Tes Karakteristik Pribadi', passing: 166, scoring: 'tkp', simCount: 45, simMinutes: 45 }
  };
  var TRACK_ORDER = ['TIU', 'TWK', 'TKP'];
  var TWK_ORDER = [
    { key: 'nasionalisme', name: 'Nasionalisme', cat: 'Nasionalisme' },
    { key: 'integritas', name: 'Integritas', cat: 'Integritas' },
    { key: 'bela-negara', name: 'Bela Negara', cat: 'Bela Negara' },
    { key: 'empat-konsensus', name: 'Empat Konsensus Kebangsaan', cat: 'Empat Konsensus Kebangsaan' },
    { key: 'bahasa-indonesia', name: 'Bahasa Indonesia', cat: 'Bahasa Indonesia' }
  ];
  var TKP_ORDER = [
    { key: 'pelayanan-publik', name: 'Pelayanan Publik', cat: 'Pelayanan Publik' },
    { key: 'jejaring-kerja', name: 'Jejaring Kerja', cat: 'Jejaring Kerja' },
    { key: 'sosial-budaya', name: 'Sosial Budaya', cat: 'Sosial Budaya' },
    { key: 'adaptasi-tik', name: 'Adaptasi TIK', cat: 'Adaptasi TIK' },
    { key: 'profesionalisme', name: 'Profesionalisme', cat: 'Profesionalisme' },
    { key: 'anti-radikalisme', name: 'Anti Radikalisme', cat: 'Anti Radikalisme' }
  ];
  /* ---------- Bank Soal Training (menu baru Bos 2026-12-01) ----------
     Bank TERPISAH dari bank level 1.080 (training-questions.js): 1.701 soal
     yang lolos validasi penuh dari 1.867 soal bersih gabungan (166 tidak
     masuk — lihat bank-soal-training/LAPORAN-BANK-SOAL-TRAINING.md).
     Struktur: cakupan (TWK/TIU/TKP) -> sub-materi (21, urutan resmi kisi)
     -> latihan per sub-materi. KOREKSI Bos 2026-12-01: satu sesi berisi
     SEMUA soal sub-materi itu, berapapun jumlahnya (Empat Konsensus 492,
     Silogisme 254, dst.) — JANGAN dipatok 30 soal per sesi, tidak
     dipotong, tidak diganjil-genapkan; soal diacak tiap sesi. Terbuka
     untuk semua pengguna (trial + berbayar) — bukan seperti Ranking
     yang dikunci untuk trial. TIDAK memberi gelar, TIDAK mengubah
     progres level/bos, TIDAK mencatat typeBest (progress level).
     Soal yang salah masuk bank Soal yang Salah dengan scope
     TRAINING / TWK:TRAINING / TKP:TRAINING. */
  var TRAINING_TRACKS = [
    { key: 'TWK', name: 'TWK', label: 'Tes Wawasan Kebangsaan' },
    { key: 'TIU', name: 'TIU', label: 'Tes Intelegensi Umum' },
    { key: 'TKP', name: 'TKP', label: 'Tes Karakteristik Pribadi' }
  ];
  var TRAINING_SUBS = {
    TWK: [
      { key: 'nasionalisme', name: 'Nasionalisme', cat: 'Nasionalisme' },
      { key: 'integritas', name: 'Integritas', cat: 'Integritas' },
      { key: 'bela-negara', name: 'Bela Negara', cat: 'Bela Negara' },
      { key: 'empat-konsensus', name: 'Empat Konsensus Kebangsaan', cat: 'Empat Konsensus Kebangsaan' },
      { key: 'bahasa-indonesia', name: 'Bahasa Indonesia', cat: 'Bahasa Indonesia' }
    ],
    TIU: [
      { key: 'silogisme', name: 'Silogisme', cat: 'Silogisme' },
      { key: 'induktif', name: 'Penalaran Induktif', cat: 'Penalaran Induktif' },
      { key: 'analitis', name: 'Analitis', cat: 'Analitis' },
      { key: 'berhitung', name: 'Berhitung', cat: 'Berhitung' },
      { key: 'deret', name: 'Deret Angka', cat: 'Deret Angka' },
      { key: 'perbandingan', name: 'Perbandingan Kuantitatif', cat: 'Perbandingan Kuantitatif' },
      { key: 'cerita', name: 'Soal Cerita', cat: 'Soal Cerita' },
      { key: 'serial', name: 'Serial', cat: 'Serial' },
      { key: 'analogi', name: 'Analogi Gambar', cat: 'Analogi Gambar' },
      { key: 'matriks', name: 'Penalaran Matriks', cat: 'Penalaran Matriks' }
    ],
    TKP: [
      { key: 'pelayanan-publik', name: 'Pelayanan Publik', cat: 'Pelayanan Publik' },
      { key: 'jejaring-kerja', name: 'Jejaring Kerja', cat: 'Jejaring Kerja' },
      { key: 'sosial-budaya', name: 'Sosial Budaya', cat: 'Sosial Budaya' },
      { key: 'adaptasi-tik', name: 'Adaptasi TIK', cat: 'Adaptasi terhadap perkembangan teknologi informasi dan komunikasi' },
      { key: 'profesionalisme', name: 'Profesionalisme', cat: 'Profesionalisme' },
      { key: 'anti-radikalisme', name: 'Anti Radikalisme', cat: 'Anti Radikalisme' }
    ]
  };
  function trainingScopeOf(track) { return track === 'TIU' ? 'TRAINING' : track + ':TRAINING'; }
  function trainingQuestionsOf(track, cat) {
    return trainingBank().filter(function (q) { return q.sec === track && q.cat === cat; });
  }
  /* Jatah GRATIS Bank Soal Training (Bos 2026-12-01, dikunci): user
     gratis/trial hanya dapat 20% soal per sub-materi, minimal 2 soal,
     maksimal 10 soal. Jatahnya = soal PERTAMA di file (tetap — bukan
     acakan tiap sesi, supaya soal di luar jatah tidak bisa dibuka
     dengan masuk ulang). Pengguna berbayar dapat SEMUA soal. */
  function trainingFreeQuota(n) { return Math.min(10, Math.max(2, Math.round(n * 0.2))); }
  function trainingFreeSet(track, cat) {
    var pool = trainingQuestionsOf(track, cat);
    return pool.slice(0, trainingFreeQuota(pool.length));
  }
  function trainingCountOf(track) {
    return trainingBank().filter(function (q) { return q.sec === track; }).length;
  }
  function trackOrderOf(track) {
    if (track === 'TWK') return TWK_ORDER;
    if (track === 'TKP') return TKP_ORDER;
    return MASTERY_ORDER;
  }
  function trackQuestionsOf(track) {
    if (track === 'TWK') return state.qbank.TWK;
    if (track === 'TKP') return state.qbank.TKP;
    return state.qbank.TIU;
  }
  function trackLevelCat(track, key) {
    if (track === 'TIU') return masteryCat(key);
    var o = trackOrderOf(track).filter(function (m) { return m.key === key; })[0];
    return o ? o.cat : '';
  }
  /* Soal satu level (sub-materi) pada satu jalur: TIU memakai pemetaan
     masteryOf(type); TWK/TKP memakai field cat bank (tiap cat = 30 soal
     level, soal bos disaring). */
  function trackLevelQuestions(track, key) {
    if (track === 'TIU') return masteryQuestionsOf(state.qbank.TIU, key);
    var cat = trackLevelCat(track, key);
    return state.qbank[track].filter(function (q) { return q.cat === cat && !q.boss; })
      .slice().sort(function (a, b) { return a.id - b.id; });
  }
  function trackLevelMax(track, key) { return trackLevelQuestions(track, key).length * 5; }
  /* Kunci pelacak per-soal: TIU id polos (data lama + QA lama), TWK/TKP
     "TRACK:id" supaya id yang sama di jalur lain tidak tertukar. */
  function tbKey(track, id) { return track === 'TIU' ? id : track + ':' + id; }
  function tbIsCorrect(tb, track, id) { return !!(tb && tb.correct && tb.correct[tbKey(track, id)]); }
  function tbIsTried(tb, track, id) { return !!(tb && tb.tried && tb.tried[tbKey(track, id)]); }
  /* Kelompok jenis soal satu level: TIU memakai jenisGroupsOf (khusus
     silogisme); TWK/TKP memakai tiap nilai field `type` sebagai kelompok. */
  function typeGroupsOf(track, key) {
    if (track === 'TIU') return jenisGroupsOf(state.qbank.TIU, key);
    var qs = trackLevelQuestions(track, key);
    var groups = [], byName = {};
    qs.forEach(function (q) {
      var g = byName[q.type];
      if (!g) { g = { name: q.type, count: 0, subs: [] }; byName[q.type] = g; groups.push(g); }
      g.count++;
    });
    return groups;
  }
  /* Set campuran baru: 30 soal dari bank (di luar 30 soal lama, id > 30),
     varian set acak (bukan set bos): soal bos tidak boleh bocor ke dalamnya.
     mengikuti kuota per sub-materi; bila satu sub-materi kurang, dilengkapi
     dari sub-materi lain dalam kemampuan yang sama supaya komposisi 10/13/7
     tetap terjaga. Hasil akhirnya diacak supaya sub-materi tercampur. */
  function buildMixedSet(questions, seed) {
    var rnd = mulberry32(seed || 1);
    // Hanya soal non-bos (id > 30, bukan soal bos B1-B5): set campuran
    // adalah varian acak dari bank, soal bos tidak boleh bocor ke dalamnya.
    var fresh = questions.filter(function (q) { return q.id > 30 && !q.boss; });
    var used = {};
    var set = [];
    Object.keys(SIM_QUOTAS).forEach(function (key) {
      var pool = shuffleWith(masteryQuestionsOf(questions, key).filter(function (q) { return q.id > 30; }), rnd);
      var take = Math.min(SIM_QUOTAS[key], pool.length);
      for (var i = 0; i < take; i++) { set.push(pool[i]); used[pool[i].id] = true; }
    });
    var catQuota = { Verbal: 10, Numerik: 13, Figural: 7 };
    Object.keys(catQuota).forEach(function (cat) {
      var have = set.filter(function (q) { return q.cat === cat; }).length;
      var pool = shuffleWith(fresh.filter(function (q) { return q.cat === cat && !used[q.id]; }), rnd);
      var i = 0;
      while (have < catQuota[cat] && i < pool.length) { set.push(pool[i]); used[pool[i].id] = true; have++; i++; }
    });
    return shuffleWith(set, rnd);
  }
  /* BOS 1 terbuka hanya bila ke-10 level sudah 100% (agregat per jenis
     atau skor terbaik lama — lihat levelPerfect). tb = pelacak per jenis
     (opsional; tanpa tb hanya skor terbaik lama yang dipakai). */
  function bossUnlocked(best, questions, tb, track) {
    track = track || 'TIU';
    /* OPSI 2 (Try Out 350, Bos 2026-12-01): lulus Try Out ≥350
       membuka semua bos sekaligus (hanya berbayar — tryoutUnlocked
       sudah menolak trial). */
    if (tryoutUnlocked()) return true;
    return trackOrderOf(track).every(function (m) {
      return levelPerfect(m.key, questions, best, tb, track);
    });
  }
  /* Gelar bertingkat (DIKUNCI Bos 2026-11-26): satu gelar per bos, hanya
     untuk nilai SEMPURNA (semua soal benar) di bos itu. Tiap bos TIU =
     soal baru (B1/B2/B3/B5 = 24 soal, B4 = 23 soal setelah penghapusan
     6 subtype di luar kisi-kisi 2026-11-30); bos TWK/TKP tetap 30 soal. */
  var BOSS_TITLES = { 1: 'Ahli TIU', 2: 'Spesialis TIU', 3: 'Pakar TIU', 4: 'Guru TIU', 5: 'Master TIU' };
  var BOSS_TITLES_TWK = { 1: 'Ahli TWK', 2: 'Spesialis TWK', 3: 'Pakar TWK', 4: 'Guru TWK', 5: 'Master TWK' };
  var BOSS_TITLES_TKP = { 1: 'Ahli TKP', 2: 'Spesialis TKP', 3: 'Pakar TKP', 4: 'Guru TKP', 5: 'Master TKP' };
  /* Bingkai BERTINGKAT (Bos 2026-12-01, dikunci): dipakai koleksi gelar
     di Profil DAN kotak tingkat/bos di menu Ujian — makin tinggi tingkat,
     makin mewah (garis makin tebal, glow makin kuat, hiasan bertambah).
     LEVEL_FRAME memetakan 10 tingkat ke 5 jenjang bingkai bos (2 tingkat
     per jenjang): tingkat 1-2 perunggu, 3-4 perak, 5-6 emas, 7-8 zamrud,
     9-10 safir. */
  var BOSS_FRAME = { 1: 'frame-bronze', 2: 'frame-silver', 3: 'frame-gold', 4: 'frame-emerald', 5: 'frame-sapphire' };
  var LEVEL_FRAME = { 1: 'frame-bronze', 2: 'frame-bronze', 3: 'frame-silver', 4: 'frame-silver', 5: 'frame-gold', 6: 'frame-gold', 7: 'frame-emerald', 8: 'frame-emerald', 9: 'frame-sapphire', 10: 'frame-sapphire' };
  function bossTitlesFor(track) {
    if (track === 'TWK') return BOSS_TITLES_TWK;
    if (track === 'TKP') return BOSS_TITLES_TKP;
    return BOSS_TITLES;
  }
  function bossTitleFor(a, b) {
    if (typeof a === 'number') return BOSS_TITLES[a] || null; // kompatibel QA lama: bossTitleFor(tier)
    return (bossTitlesFor(a) || {})[b] || null;
  }
  /* Nomor urut soal bos dari code ("B2-24" -> 24). Soal bos di bank JSON
     tidak berurutan per bos, jadi pengurutan set bos memakai code ini,
     bukan id numerik. */
  function bossNumOf(q) {
    var m = /-(\d+)$/.exec(String(q.code || ''));
    return m ? parseInt(m[1], 10) : q.id;
  }
  /* Set soal satu bos, urut B?-01..B?-30. Tiap bos = soal baru
     (field boss = 1..5; jumlah soal per bos mengikuti bank — TIU 23-24). */
  function bossQuestionsOf(questions, tier) {
    return questions.filter(function (q) { return q.boss === tier; })
      .slice().sort(function (a, b) { return bossNumOf(a) - bossNumOf(b); });
  }
  /* Gerbang berurutan SEMPURNA: Bos 1 butuh 10 level nilai 100;
     Bos N (N>1) butuh Bos N-1 sempurna (semua soal benar). bossScores: {tier: skor}. */
  function bossUnlockedTier(tier, best, bossScores, questions, tb, track) {
    track = track || 'TIU';
    /* OPSI 2 (Try Out 350, Bos 2026-12-01): lulus Try Out ≥350
       membuka semua bos sekaligus, tanpa menunggu rantai bos. */
    if (tryoutUnlocked()) return true;
    if (tier === 1) return bossUnlocked(best, questions, tb, track);
    if (tier < 2 || tier > 5) return false;
    var prev = (bossScores || {})[tier - 1];
    // Sempurna = skor maks bos sebelumnya (jumlah soal bos itu x 5;
    // TIU 150, TWK/TKP 150 (angka lama TIU 120/115 historis, sebelum 2026-11-30). Dipakai >= supaya skor sempurna lama
    // (150 dari bos 30 soal sebelum 2026-11-30) tetap membuka bos
    // berikutnya — sama seperti levelPerfect yang memakai >=.
    var prevMax = bossQuestionsOf(questions, tier - 1).length * 5;
    return prevMax > 0 && prev >= prevMax;
  }
  /* Gelar untuk satu hasil bos: hanya bila mode simulasi, nilai sempurna
     (skor = maks set itu), DAN set yang dikerjakan adalah set bos asli
     ('bosN') pada jalur yang benar. PENJAGA simSet (LOCKED): set campuran
     ('campuran') atau simulasi CAT ('sim-TIU' dst.) TIDAK PERNAH memberi
     gelar — nilai sempurna di sana tidak membuka bos dan tidak memberi
     gelar. simSet undefined = pemanggilan lama (QA v3): perilaku lama
     dipertahankan. */
  function titleForBossResult(tier, origin, mode, score, max, simSet, track) {
    if (origin !== 'exam' || mode !== 'exam' || max <= 0 || score !== max) return null;
    if (simSet !== undefined && simSet !== 'bos' + tier) return null;
    if (track !== undefined && TRACK_ORDER.indexOf(track) === -1) return null;
    return bossTitleFor(track || 'TIU', tier);
  }
  /* Urutan pilihan jawaban untuk satu sesi perbaikan ("Soal yang Salah"):
     tiap soal mendapat permutasi A-E baru, dibuat segar tiap sesi supaya
     urutan jawaban tidak bisa dihafal/ditebak dari percobaan sebelumnya.
     Hasil: {idSoal: [indeksAsli...]} — indeks 0..4 dalam urutan tampil. */
  function buildRepairOptionOrderWith(set, rnd) {
    var order = {};
    set.forEach(function (q) { order[q.id] = shuffleWith([0, 1, 2, 3, 4], rnd); });
    return order;
  }
  function buildRepairOptionOrder(set) { return buildRepairOptionOrderWith(set, Math.random); }
  function attachRepairShuffle(exam) {
    if (exam && exam.mode === 'repair') exam.optOrder = buildRepairOptionOrder(exam.set);
    return exam;
  }
  /* Gelar hanya untuk level bos yang diselesaikan SEMPURNA (semua soal benar). */
  function shouldAwardTitle(origin, score, max) {
    return origin === 'exam' && max > 0 && score === max;
  }
  var PASSING = 80;
  var EXAM_SECONDS = 30 * 60;
  /* ---------- Simulasi SKD (110 soal, 100 menit) ----------
     Set soal dari skd-questions.js (SKD_QUESTIONS): TWK 30 (nomor 1-30),
     TIU 35 (31-65), TKP 45 (66-110). id = nomor simulasi 1..110 (unik).
     Gelar Master CPNS lewat simulasi: lulus ketiga PG ATAU total >= 500.
     Bingkai logo Beranda (keputusan Bos 2026-11-28, dikunci): bingkai
     EMAS (laurel + mahkota) HANYA bila total simulasi >= 500; gelar
     Master CPNS lewat Bos 5 (TIU+TWK+TKP) mendapat bingkai SAFIR
     sendiri (boss-frame, biru — bukan emas); bila keduanya tercapai,
     emas yang menang. Penanda jalur bos: flag MASTER_BOSS_LS_KEY,
     diset saat gelar diberikan lewat Bos 5 (lihat finishExam). */
  var SKD_SECONDS = 100 * 60;
  var SKD_BEST_LS_KEY = 'tiu_skd_best_v1';
  var SKD_PG = { TWK: 65, TIU: 80, TKP: 166 };
  function loadSkdBest(pkg) {
    pkg = pkg || 1;
    try {
      var raw = localStorage.getItem(SKD_BEST_KEY[pkg] || SKD_BEST_KEY[1]);
      if (raw) { var o = JSON.parse(raw); if (o && typeof o.total === 'number') return o; }
    } catch (e) { /* abaikan */ }
    return null;
  }
  function saveSkdBest(pkg, b) {
    if (typeof pkg === 'object') { b = pkg; pkg = 1; } // kompatibel pemanggilan lama saveSkdBest(obj)
    try { localStorage.setItem(SKD_BEST_KEY[pkg] || SKD_BEST_KEY[1], JSON.stringify(b || {})); } catch (e) { /* abaikan */ }
  }
  function loadSkdBestAll(pkg) {
    pkg = pkg || 1;
    try {
      var raw = localStorage.getItem(SKD_BEST_ALL_KEY[pkg] || SKD_BEST_ALL_KEY[1]);
      if (raw) { var o = JSON.parse(raw); if (o && typeof o.total === 'number') return o; }
    } catch (e) { /* abaikan */ }
    return null;
  }
  function saveSkdBestAll(pkg, b) {
    try { localStorage.setItem(SKD_BEST_ALL_KEY[pkg] || SKD_BEST_ALL_KEY[1], JSON.stringify(b || {})); } catch (e) { /* abaikan */ }
  }
  /* Rantai buka paket — BARU (Bos 2026-12-01 ~22:07–22:14 WIB, dikunci,
     menggantikan rantai lama "sempurna 550"):
     (1) GERBANG BOS: Simulasi SKD 1 baru terbuka setelah SEMUA bos
     dikalahkan — Bos 1–5 di ketiga jalur (TWK, TIU, TKP), masing-masing
     dengan nilai penuh (skor = maks set bos itu).
     (2) RANTAI PAKET: Paket 2 terbuka bila Paket 1 nilai TERBAIK lintas
     percobaan total minimal 325 DAN ketiga bagian lulus passing grade
     (TWK ≥65, TIU ≥80, TKP ≥166); Paket 3 terbuka bila Paket 2 nilai
     terbaik total minimal 350 DAN ketiga bagian lulus. Boleh mengulang
     (bukan percobaan pertama — Bos mengoreksi sendiri 22:10 WIB).
     (3) OPSI 2 (Try Out 350) tetap mem-bypass gerbang bos dan rantai.
     Gerbang trial tetap di luar (render + startSimSKD menolak trial). */
  function skdSectionsPassed(b) {
    if (!b || typeof b.total !== 'number') return false;
    if (typeof b.twk !== 'number' || typeof b.tiu !== 'number' || typeof b.tkp !== 'number') {
      /* Migrasi best-all LAMA (tanpa skor per bagian): total 550 berarti
         ketiga bagian pasti maksimal (150+175+225), jadi pasti lulus;
         total 325–549 tanpa skor per bagian dianggap BELUM lulus —
         pengguna bisa mengulang, nilai terbaik baru yang dipakai. */
      return b.total >= 550;
    }
    return b.twk >= SKD_PG.TWK && b.tiu >= SKD_PG.TIU && b.tkp >= SKD_PG.TKP;
  }
  function allBossesBeaten() {
    if (typeof state === 'undefined' || !state || !state.qbank) return false;
    var tracks = ['TWK', 'TIU', 'TKP'];
    for (var i = 0; i < tracks.length; i++) {
      var track = tracks[i];
      var tqs = trackQuestionsOf(track);
      var scores = (state.boss && state.boss[track]) || {};
      for (var tier = 1; tier <= 5; tier++) {
        var max = bossQuestionsOf(tqs, tier).length * 5;
        if (max <= 0 || (scores[tier] || 0) < max) return false;
      }
    }
    return true;
  }
  var SKD_CHAIN_MIN = { 2: 325, 3: 350 };
  function skdUnlocked(pkg) {
    /* OPSI 2 (Try Out 350, Bos 2026-12-01): lulus Try Out ≥350
       membuka ketiga paket sekaligus, tanpa menunggu gerbang bos dan
       rantai paket. Gerbang trial tetap di luar. */
    if (tryoutUnlocked()) return true;
    if (!allBossesBeaten()) return false;
    if (pkg <= 1) return true;
    var prev = loadSkdBestAll(pkg - 1);
    return !!(prev && prev.total >= SKD_CHAIN_MIN[pkg] && skdSectionsPassed(prev));
  }
  /* Alasan paket terkunci — ditampilkan di kartu dan saat kartu diklik
     (Bos 2026-12-01 ~22:14: keterangan di bawah tiap ujian). */
  function skdLockReason(pkg) {
    if (tryoutUnlocked()) return '';
    if (!allBossesBeaten()) return 'Kalahkan semua Bos dulu (Bos 1–5 di TWK, TIU, dan TKP).';
    if (pkg === 2) return 'Butuh Simulasi SKD 1 total minimal 325 dan TWK ≥65, TIU ≥80, TKP ≥166 (nilai terbaik).';
    if (pkg === 3) return 'Butuh Simulasi SKD 2 total minimal 350 dan TWK ≥65, TIU ≥80, TKP ≥166 (nilai terbaik).';
    return '';
  }
  function skdGold() {
    /* Bingkai emas logo Beranda: total TERBAIK (ujian pertama) >= 500
       di paket SKD MANA PUN. (Dulu hanya Paket 1 — sebelum Paket 2/3
       ada.) */
    return [1, 2, 3].some(function (pkg) { var b = loadSkdBest(pkg); return !!(b && b.total >= 500); });
  }
  /* ---------- TRY OUT Nasional (110 soal, 100 menit) ----------
     Cermin Simulasi SKD, set soal sendiri dari tryout-questions.js
     (TRYOUT_QUESTIONS). TIDAK DIKUNCI (keputusan Bos 2026-11-30):
     kartu/submenu/startTryout tanpa gate progres apa pun — meniru
     mekanisme tidak-terkunci SKD. TIDAK memberi gelar Master CPNS /
     bingkai emas (keputusan default, BLUEPRINT §10 — gelar tetap
     milik SKD/Bos 5). Best disimpan dengan rincian per cakupan supaya
     tampilan lokal Ranking Try Out (fallback offline Fase 2) bisa
     menampilkannya. */
  var TRYOUT_SECONDS = 100 * 60;
  var TRYOUT_BEST_LS_KEY = 'tiu_tryout_best_v1';
  function loadTryoutBest() {
    try {
      var raw = localStorage.getItem(TRYOUT_BEST_LS_KEY);
      if (raw) { var o = JSON.parse(raw); if (o && typeof o.total === 'number') return o; }
    } catch (e) { /* abaikan */ }
    return null;
  }
  function saveTryoutBest(b) {
    try { localStorage.setItem(TRYOUT_BEST_LS_KEY, JSON.stringify(b || {})); } catch (e) { /* abaikan */ }
  }
  /* OPSI BUKA KUNCI 2 — TRY OUT 350 (Bos 2026-12-01 ~20:30 WIB, dikunci):
     bila pengguna LULUS Try Out Nasional (ketiga bagian lolos passing
     grade TWK ≥65, TIU ≥80, TKP ≥166) DAN total ≥350, SEMUA tingkat +
     SEMUA bos di ketiga jalur + ketiga paket Simulasi SKD terbuka
     sekaligus. Nilai yang dipakai = nilai TERBAIK lintas percobaan
     (bukan hanya percobaan pertama — ranking tetap percobaan pertama
     saja, itu tidak berubah, dan tiu_tryout_best_v1 di atas TIDAK
     disentuh). Yang disimpan di sini hanya percobaan yang LULUS
     (ketiga bagian lolos), dengan total tertinggi — jadi syarat
     "lulus ≥350" cukup tercapai sekali, kapan pun.
     KOREKSI Bos 2026-12-01 ~20:31: opsi ini HANYA untuk pengguna
     BERBAYAR — trial/gratis tetap terkunci walau lulus Try Out ≥350
     (Try Out memang terbuka untuk trial, tapi buka kuncinya tidak
     berlaku untuk mereka; begitu masa trial habis semuanya terkunci
     lagi seperti biasa). */
  var TRYOUT_BEST_ALL_LS_KEY = 'tiu_tryout_best_all_v1';
  var TRYOUT_UNLOCK_TOTAL = 350;
  function loadTryoutBestAll() {
    try {
      var raw = localStorage.getItem(TRYOUT_BEST_ALL_LS_KEY);
      if (raw) { var o = JSON.parse(raw); if (o && typeof o.total === 'number') return o; }
    } catch (e) { /* abaikan */ }
    return null;
  }
  function saveTryoutBestAll(b) {
    try { localStorage.setItem(TRYOUT_BEST_ALL_LS_KEY, JSON.stringify(b || {})); } catch (e) { /* abaikan */ }
  }
  function tryoutUnlockQualifies(best) {
    if (!best || typeof best.total !== 'number') return false;
    return best.total >= TRYOUT_UNLOCK_TOTAL &&
      (best.twk || 0) >= SKD_PG.TWK && (best.tiu || 0) >= SKD_PG.TIU && (best.tkp || 0) >= SKD_PG.TKP;
  }
  function tryoutUnlocked() {
    if (isTrialUser()) return false;
    return tryoutUnlockQualifies(loadTryoutBestAll());
  }
  /* ---------- Bingkai Bos 5 (keputusan Bos 2026-11-28, dikunci) ----------
     Gelar Master CPNS lewat Bos 5 (mengalahkan Bos 5 ketiga jalur
     TIU+TWK+TKP, track 'ALL') mendapat bingkai SAFIR sendiri — JELAS
     BERBEDA dari bingkai emas simulasi (bukan emas/laurel/mahkota).
     Penanda asal jalur bos disimpan di localStorage saat gelar itu
     diberikan (finishExam). Fallback: gelar Master CPNS tersimpan
     dengan track 'ALL' juga berarti jalur bos (gelar yang diraih
     sebelum flag ini ada). Gelar lewat simulasi (track 'SKD') TIDAK
     PERNAH menyetel flag ini, jadi kedua bingkai tidak tertukar.
     Aturan tampil (homeFrame): emas menang bila keduanya tercapai. */
  var MASTER_BOSS_LS_KEY = 'tiu_master_boss_v1';
  function loadMasterBossFlag() {
    try { return localStorage.getItem(MASTER_BOSS_LS_KEY) === '1'; } catch (e) { return false; }
  }
  function saveMasterBossFlag() {
    try { localStorage.setItem(MASTER_BOSS_LS_KEY, '1'); } catch (e) { /* abaikan */ }
  }
  function isMasterBoss() {
    if (loadMasterBossFlag()) return true;
    return loadTitles().some(function (t) { return t.title === 'Master CPNS' && t.track === 'ALL'; });
  }
  function homeFrame() {
    if (skdGold()) return 'gold';
    if (isMasterBoss() && hasMasterCpns(loadTitles())) return 'boss';
    return '';
  }
  function skdBank() {
    try {
      if (typeof SKD_QUESTIONS !== 'undefined') return SKD_QUESTIONS;
    } catch (e) { /* abaikan */ }
    return [];
  }
  function tryoutBank() {
    try {
      if (typeof TRYOUT_QUESTIONS !== 'undefined') return TRYOUT_QUESTIONS;
    } catch (e) { /* abaikan */ }
    return [];
  }
  /* ---------- Simulasi SKD — 3 PAKET (keputusan Bos 2026-12-01, dikunci)
     Paket 1 = skd-questions.js (SKD_QUESTIONS), Paket 2 = skd2-questions.js
     (SKD2_QUESTIONS), Paket 3 = skd3-questions.js (SKD3_QUESTIONS).
     Masing-masing 110 soal BARU (TWK 30 / TIU 35 / TKP 45), 100 menit,
     skor Kepmen maks 550. Kesulitan BERTINGKAT: P2 lebih susah dari P1,
     P3 paling susah. Urutan soal TETAP: diacak sekali saat paket dibuat
     (seed deterministik tercatat di manifest) dan ditulis ke file —
     file = urutan tampil; JANGAN diacak ulang per sesi (lihat
     startSkdLike). Rantai buka (BARU, Bos 2026-12-01 ~22:07–22:14):
     gerbang bos dulu (semua Bos 1–5 di TWK/TIU/TKP dikalahkan) untuk
     membuka Paket 1; P2 bila P1 total minimal 325 DAN ketiga bagian
     lulus passing grade; P3 bila P2 total minimal 350 DAN ketiga
     bagian lulus — memakai skor TERBAIK lintas percobaan (best-all,
     bukan hanya ujian pertama; boleh mengulang). Ketiga paket + ranking KHUSUS BERBAYAR:
     user gratis/trial tidak bisa membuka. Gelar per paket (first
     attempt; syarat lulus SEMUA bagian dulu TWK>=65, TIU>=80, TKP>=166,
     total pas-pasan 311; baru total menentukan gelar):
     P1 >=325 Master CPNS Pemula, P2 >=400 Master CPNS Madya,
     P3 >=450 Master CPNS Utama. */
  function skd2Bank() {
    try {
      if (typeof SKD2_QUESTIONS !== 'undefined') return SKD2_QUESTIONS;
    } catch (e) { /* abaikan */ }
    return [];
  }
  function skd3Bank() {
    try {
      if (typeof SKD3_QUESTIONS !== 'undefined') return SKD3_QUESTIONS;
    } catch (e) { /* abaikan */ }
    return [];
  }
  function skdBankFor(pkg) {
    if (pkg === 2) return skd2Bank();
    if (pkg === 3) return skd3Bank();
    return skdBank();
  }
  function skdPkgName(pkg) { return 'Simulasi SKD ' + pkg; }
  var SKD_TIER = {
    1: { min: 325, title: 'Master CPNS Pemula' },
    2: { min: 400, title: 'Master CPNS Madya' },
    3: { min: 450, title: 'Master CPNS Utama' }
  };
  var SKD_BEST_KEY = { 1: 'tiu_skd_best_v1', 2: 'tiu_skd2_best_v1', 3: 'tiu_skd3_best_v1' };
  var SKD_PENDING_KEY = { 1: 'tiu_skd_pending_v1', 2: 'tiu_skd2_pending_v1', 3: 'tiu_skd3_pending_v1' };
  /* Skor terbaik LINTAS percobaan (termasuk ulangan) — HANYA untuk rantai
     buka paket berikutnya. Nilai/gelar/ranking tetap memakai ujian
     PERTAMA (loadSkdBest). */
  var SKD_BEST_ALL_KEY = { 1: 'tiu_skd_best_all_v1', 2: 'tiu_skd2_best_all_v1', 3: 'tiu_skd3_best_all_v1' };
  function skdPkgOf(exam) { return (exam && exam.skdPkg) || 1; }
  /* Bank Soal Training (menu baru Bos 2026-12-01): bank TERPISAH dari bank
     level 1.080 — training-questions.js, 1.701 soal yang lolos validasi
     penuh dari 1.867 soal bersih gabungan. [] bila file belum dimuat. */
  function trainingBank() {
    try {
      if (typeof TRAINING_QUESTIONS !== 'undefined') return TRAINING_QUESTIONS;
    } catch (e) { /* abaikan */ }
    return [];
  }
  /* ---------- Pengacakan urutan soal per peserta — SKD + Try Out
     TRY OUT Nasional (keputusan Bos 2026-11-30, dikunci): soal diacak
     DI DALAM tiap cakupan (TWK sesama TWK, TIU sesama TIU, TKP sesama
     TKP); urutan cakupan TETAP TWK -> TIU -> TKP (seperti ujian asli).
     Pilihan jawaban (A-E) TIDAK diacak. Pengacakan dibuat SEKALI saat
     ujian dimulai (seed = hash email peserta + waktu mulai) dan
     urutannya disimpan di localStorage untuk attempt itu, supaya
     Prev/Next, Grid/LJK, dan pindah soal TIDAK PERNAH mengacak ulang.
     SIMULASI SKD — BERUBAH (keputusan Bos 2026-12-01 ~18:45 WIB,
     dikunci): urutan soal diacak SEKALI saat paket dibuat dan TETAP
     (file paket = urutan tampil); keluar-masuk tidak berubah. Kode
     lama (seed waktu mulai) SUDAH diganti di startSkdLike — Paket 1
     ikut diperbaiki. Jawaban dipetakan berdasarkan ID soal (bukan
     posisi), jadi nilai, passing grade, first-attempt-only, gelar,
     bank Soal yang Salah, dan pengiriman skor/ranking TIDAK berubah.
     Sesi perbaikan ("Lihat Soal yang Salah") TIDAK diacak — ia memakai
     urutan bank soal yang salah itu sendiri. */
  var SKD_ORDER_LS_KEY = 'tiu_skd_order_v1';
  var TRYOUT_ORDER_LS_KEY = 'tiu_tryout_order_v1';
  function examHashSeed(str) {
    var h = 2166136261 >>> 0;
    var s = String(str || '');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function shuffleSkdLikeOrder(bank, seed) {
    /* Murni (tidak mengubah bank): kembalikan array ID soal, diacak
       di dalam tiap cakupan, cakupan tetap TWK -> TIU -> TKP. */
    var rnd = mulberry32((seed >>> 0) || 1);
    var order = [];
    ['TWK', 'TIU', 'TKP'].forEach(function (sec) {
      var ids = bank.filter(function (q) { return q.sec === sec; }).map(function (q) { return q.id; });
      order = order.concat(shuffleWith(ids, rnd));
    });
    return order;
  }
  function buildShuffledSet(bank, order) {
    var byId = {};
    bank.forEach(function (q) { byId[q.id] = q; });
    return order.map(function (id) { return byId[id]; }).filter(function (q) { return !!q; });
  }
  function examOrderKey(origin) { return origin === 'tryout' ? TRYOUT_ORDER_LS_KEY : SKD_ORDER_LS_KEY; }
  function saveExamOrder(origin, rec) {
    try { localStorage.setItem(examOrderKey(origin), JSON.stringify(rec || {})); } catch (e) { /* abaikan */ }
  }
  function loadExamOrder(origin) {
    try {
      var raw = localStorage.getItem(examOrderKey(origin));
      if (raw) { var o = JSON.parse(raw); if (o && Array.isArray(o.order)) return o; }
    } catch (e) { /* abaikan */ }
    return null;
  }
  function clearExamOrder(origin) {
    try { localStorage.removeItem(examOrderKey(origin)); } catch (e) { /* abaikan */ }
  }
  function startSkdLike(bank, origin, extra) {
    /* Satu pintu masuk ujian SKD-like (SKD + Try Out).
       SIMULASI SKD (origin 'skd') — URUTAN TETAP (Bos 2026-12-01,
       dikunci): urutan soal di file paket = urutan tampil; JANGAN
       diacak ulang per sesi. File paket 1/2/3 sudah diacak sekali
       saat dibuat (di dalam tiap cakupan; cakupan tetap TWK->TIU->TKP).
       Keluar lalu masuk lagi urutannya sama persis.
       TRY OUT (origin 'tryout') — tetap seperti sebelumnya: acak per
       cakupan sekali saat ujian dimulai (seed = hash email + waktu
       mulai), urutan disimpan di localStorage untuk attempt itu. */
    if (origin === 'skd') {
      var qs = bank.slice();
      startSession(qs, qs, 'exam', origin, extra);
      return;
    }
    var email = (typeof Auth !== 'undefined' && Auth.session && Auth.session.email) ? Auth.session.email : '';
    var startedAt = Date.now();
    var seed = examHashSeed(email + '|' + startedAt);
    var order = shuffleSkdLikeOrder(bank, seed);
    saveExamOrder(origin, { seed: seed, startedAt: startedAt, email: email, order: order });
    var qs2 = buildShuffledSet(bank, order);
    startSession(qs2, qs2, 'exam', origin, extra);
  }
  /* ---------- Ranking SKD (server-side) ----------
     Nilai dikirim ke server setelah simulasi selesai; server yang
     menilai dari 110 jawaban (bukan klaim klien). Nama tampil = email
     TERSAMAR (huruf pertama + *** + domain) untuk peserta LAIN.
     PENGECUALIAN (keputusan Bos 2026-11-28, dikunci): baris SENDIRI
     menampilkan email LENGKAP (tidak disamarkan), disorot (class
     'mine'), plus peringkatnya langsung ("Peringkat #X dari N
     peserta"). Email lengkap peserta lain TIDAK PERNAH tampil.
     Bila offline: nilai disimpan sebagai tertunda dan dikirim saat
     Ranking SKD dibuka dalam keadaan online; layar hasil tidak
     pernah diblokir, dan layar hasil TIDAK menampilkan angka
     peringkat (peringkat hanya di layar Ranking SKD). */
  var SKD_PENDING_LS_KEY = 'tiu_skd_pending_v1';
  var skdRankingReturn = 'mastery'; // layar kembali dari Ranking SKD
  function skdMaskEmail(email) {
    var e = String(email || '');
    var at = e.indexOf('@');
    if (at <= 0) return '***';
    return e.charAt(0) + '***@' + e.slice(at + 1);
  }
  function skdLoadPending(pkg) {
    pkg = pkg || 1;
    try {
      var raw = localStorage.getItem(SKD_PENDING_KEY[pkg] || SKD_PENDING_KEY[1]);
      if (raw) { var o = JSON.parse(raw); if (o && typeof o === 'object') return o; }
    } catch (e) { /* abaikan */ }
    return null;
  }
  function skdSavePending(pkg, answers) {
    if (typeof pkg === 'object') { answers = pkg; pkg = 1; } // kompatibel pemanggilan lama
    pkg = pkg || 1;
    /* Hanya jawaban ujian PERTAMA yang boleh tertunda; jangan timpa
       jawaban pertama yang sedang menunggu dikirim. */
    try {
      if (localStorage.getItem(SKD_PENDING_KEY[pkg] || SKD_PENDING_KEY[1])) return;
      localStorage.setItem(SKD_PENDING_KEY[pkg] || SKD_PENDING_KEY[1], JSON.stringify(answers || {}));
    } catch (e) { /* abaikan */ }
  }
  function skdClearPending(pkg) {
    pkg = pkg || 1;
    try { localStorage.removeItem(SKD_PENDING_KEY[pkg] || SKD_PENDING_KEY[1]); } catch (e) { /* abaikan */ }
  }
  function skdSubmitEndpoint(pkg) { return pkg > 1 ? '/api/skd' + pkg + '/submit' : '/api/skd/submit'; }
  function skdRankingEndpoint(pkg) { return pkg > 1 ? '/api/skd' + pkg + '/ranking' : '/api/skd/ranking'; }
  function mcSubmitSkd(pkg, answers) {
    if (typeof pkg === 'object') { answers = pkg; pkg = 1; } // kompatibel pemanggilan lama
    pkg = pkg || 1;
    var note = $('skd-submit-note');
    function setNote(t) { if (note) note.textContent = t; }
    if (!Auth.session || !Auth.session.token) {
      setNote('Login diperlukan untuk mengirim nilai ke Ranking SKD' + (' ' + pkg) + '.');
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      skdSavePending(pkg, answers);
      setNote('Kamu sedang offline \u2014 nilai belum terkirim ke Ranking SKD' + (' ' + pkg) + '. Buka Ranking SKD' + (' ' + pkg) + ' saat online untuk mengirimnya.');
      return;
    }
    mcApi(skdSubmitEndpoint(pkg), 'POST', { token: Auth.session.token, answers: answers || {} }).then(function (d) {
      skdClearPending(pkg);
      setNote('Nilai terkirim ke Ranking SKD' + (' ' + pkg) + '. Lihat peringkatmu di menu Ujian.');
    }).catch(function (err) {
      if (err && err.code === 'SESI_TIDAK_VALID') {
        skdClearPending(pkg);
        setNote('Sesi berakhir \u2014 login ulang untuk mengirim nilai ke Ranking SKD' + (' ' + pkg) + '.');
      } else if (err && err.code === 'NETWORK') {
        skdSavePending(pkg, answers);
        setNote('Tidak dapat terhubung ke server ranking \u2014 nilai belum terkirim. Buka Ranking SKD' + (' ' + pkg) + ' saat online untuk mengirimnya.');
      } else {
        skdSavePending(pkg, answers);
        setNote('Ranking SKD' + (' ' + pkg) + ' belum tersedia \u2014 nilai akan dikirim saat kamu membuka Ranking SKD' + (' ' + pkg) + '.');
      }
    });
  }
  function mcSubmitTryout(answers) {
    /* FASE 2: cermin mcSubmitSkd dengan endpoint /api/tryout/submit.
       Hanya dipanggil untuk ujian PERTAMA Try Out (isFirstTryout).
       Jawaban ujian pertama Fase 1 yang tersimpan lokal dikirim lewat
       loadTryoutRanking (saat ranking dibuka), bukan dari sini. */
    var note = $('skd-submit-note');
    function setNote(t) { if (note) note.textContent = t; }
    if (!Auth.session || !Auth.session.token) {
      setNote('Login diperlukan untuk mengirim nilai ke Ranking Try Out.');
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      tryoutSavePending(answers);
      setNote('Kamu sedang offline \u2014 nilai belum terkirim ke Ranking Try Out. Buka Ranking Try Out saat online untuk mengirimnya.');
      return;
    }
    mcApi('/api/tryout/submit', 'POST', { token: Auth.session.token, answers: answers || {} }).then(function (d) {
      tryoutClearPending();
      setNote('Nilai terkirim ke Ranking Try Out. Lihat peringkatmu di menu Ujian.');
    }).catch(function (err) {
      if (err && err.code === 'SESI_TIDAK_VALID') {
        tryoutClearPending();
        setNote('Sesi berakhir \u2014 login ulang untuk mengirim nilai ke Ranking Try Out.');
      } else if (err && err.code === 'NETWORK') {
        tryoutSavePending(answers);
        setNote('Tidak dapat terhubung ke server ranking \u2014 nilai belum terkirim. Buka Ranking Try Out saat online untuk mengirimnya.');
      } else {
        tryoutSavePending(answers);
        setNote('Ranking Try Out belum tersedia \u2014 nilai akan dikirim saat kamu membuka Ranking Try Out.');
      }
    });
  }
  /* ---------- Ranking KHUSUS PENGGUNA BERBAYAR (keputusan Bos
     2026-11-30, dikunci): akun TRIAL gratis 1 hari TIDAK BISA
     membuka Ranking SKD / Ranking Try Out — mengetuk kartunya
     menampilkan layar terkunci yang sopan + ajakan beralih ke
     berbayar (Rp59.000 sekali bayar untuk selamanya). Yang dikunci
     hanya MELIHAT ranking: skor trial TETAP tercatat dan dihitung
     dalam peringkat (endpoint submit SKD + Try Out menerima token
     trial aktif — hanya trial HABIS yang ditolak).
     Akun berbayar membuka ranking seperti biasa, tanpa label/gembok. */
  function isTrialUser() { return !!(Auth.session && Auth.session.trial); }
  var rankingLockedKind = 'skd'; // 'skd' | 'skd2' | 'skd3' | 'tryout'
  var rankingLockedReturn = 'mastery'; // layar kembali dari layar terkunci
  function showRankingLocked(kind, ret) {
    rankingLockedKind = (kind === 'tryout' || kind === 'skd2' || kind === 'skd3') ? kind : 'skd';
    rankingLockedReturn = ret || 'mastery';
    var t = $('ranking-locked-text');
    if (t) t.textContent = (rankingLockedKind === 'tryout' ? 'Ranking Try Out' : 'Ranking SKD ' + (rankingLockedKind === 'skd' ? '1' : rankingLockedKind.slice(3))) +
      ' hanya bisa dilihat oleh pengguna berbayar (Rp59.000 sekali bayar untuk selamanya). Akun trial gratis 1 hari tetap bisa mengerjakan ujian — dan skormu tetap tercatat serta dihitung dalam peringkat nasional — tapi daftar peringkatnya baru bisa dilihat setelah kamu beralih ke akun berbayar.';
    showScreen('ranking-locked');
  }
  /* Ranking SKD per paket (Bos 2026-12-01, dikunci): tiap paket punya
     ranking SENDIRI (Ranking SKD 1/2/3, tidak digabung). pkg 1 memakai
     layar + endpoint lama (/api/skd/ranking); pkg 2/3 memakai layar
     ranking-skd2/ranking-skd3 + endpoint /api/skd2/ranking,
     /api/skd3/ranking. Aturan lama berlaku per paket: hanya ujian
     PERTAMA masuk ranking; trial tidak bisa melihat (layar terkunci). */
  function loadSkdRanking(pkg) {
    pkg = pkg || 1;
    var suffix = pkg > 1 ? '-skd' + pkg : '';
    var label = 'Ranking SKD' + (' ' + pkg);
    /* Trial: jangan muat daftar — tampilkan layar terkunci. Nilai yang
       tertunda TETAP dikirim dulu (skor trial tetap tercatat dan dihitung
       dalam peringkat), tanpa memuat daftar peringkatnya. */
    if (isTrialUser()) { flushSkdPending(pkg); showRankingLocked(pkg > 1 ? 'skd' + pkg : 'skd', skdRankingReturn); return; }
    var list = $('ranking' + suffix + '-list');
    var totalEl = $('ranking' + suffix + '-total');
    var note = $('ranking' + suffix + '-note');
    if (!list) return;
    function setNote(t) {
      if (!note) return;
      note.style.display = t ? 'block' : 'none';
      note.textContent = t || '';
    }
    list.innerHTML = '<p class="muted">Memuat ranking\u2026</p>';
    if (totalEl) totalEl.textContent = '';
    setNote('');
    function fetchRanking() {
      return mcApi(skdRankingEndpoint(pkg), 'GET').then(function (d) {
        var rows = d.ranking || [];
        if (totalEl) totalEl.textContent = d.total + ' peserta sudah mengikuti ' + skdPkgName(pkg);
        list.innerHTML = '';
        if (rows.length === 0) {
          list.innerHTML = '<p class="muted">Belum ada peserta ranking. Jadilah yang pertama!</p>';
          return;
        }
        var mine = Auth.session ? skdMaskEmail(Auth.session.email) : '';
        var totalPeserta = d.total;
        rows.forEach(function (r) {
          var isMine = r.name === mine;
          var div = document.createElement('div');
          div.className = 'rank-row' + (isMine ? ' mine' : '');
          /* Baris sendiri: email LENGKAP (tidak disamarkan) + peringkat
             langsung. Baris orang lain: tetap nama tersamar dari server. */
          var who = isMine && Auth.session ? esc(Auth.session.email) : esc(r.name);
          div.innerHTML = '<span class="rank-pos">#' + r.rank + '</span>' +
            '<span class="rank-who"><b>' + who + '</b>' + (isMine ? ' (kamu)' : '') +
            '<span>TWK ' + r.twk + ' &middot; TIU ' + r.tiu + ' &middot; TKP ' + r.tkp + '</span>' +
            (isMine ? '<span class="rank-mine">Peringkat #' + r.rank + ' dari ' + totalPeserta + ' peserta</span>' : '') + '</span>' +
            '<span class="rank-score">' + r.total + '</span>';
          list.appendChild(div);
        });
      });
    }
    function failNote(err) {
      if (err && err.code === 'NETWORK') setNote('Ranking butuh internet. Periksa koneksimu lalu tekan Muat Ulang Ranking.');
      else setNote(label + ' belum tersedia di server. Coba lagi nanti.');
      list.innerHTML = '';
      /* Jujur: jumlah peserta nasional tidak diketahui saat offline —
         jangan tampilkan angka atau kosong tanpa keterangan. */
      if (totalEl) totalEl.textContent = 'Jumlah peserta nasional belum dapat dimuat — perlu internet.';
    }
    // Kirim dulu nilai yang tertunda (bila ada), baru muat ranking.
    var pending = skdLoadPending(pkg);
    var online = typeof navigator === 'undefined' || navigator.onLine !== false;
    if (pending && Auth.session && Auth.session.token && online) {
      mcApi(skdSubmitEndpoint(pkg), 'POST', { token: Auth.session.token, answers: pending }).then(function () {
        skdClearPending(pkg);
        return fetchRanking();
      }).catch(function (err) {
        if (err && err.code === 'SESI_TIDAK_VALID') skdClearPending(pkg);
        return fetchRanking();
      }).catch(failNote);
    } else {
      fetchRanking().catch(failNote);
    }
  }

  /* Kirim nilai SKD tertunda (offline) ke server tanpa memuat daftar
     ranking — dipakai untuk akun trial: skornya tetap tercatat meski
     daftar peringkatnya terkunci. (Didefinisikan di sini, sesudah
     loadSkdRanking, supaya irisan statis mcSubmitTryout→loadSkdRanking
     di QA Fase 2 tetap bebas '/api/skd/'.) */
  function flushSkdPending(pkg) {
    pkg = pkg || 1;
    var pending = skdLoadPending(pkg);
    var online = typeof navigator === 'undefined' || navigator.onLine !== false;
    if (pending && Auth.session && Auth.session.token && online) {
      mcApi(skdSubmitEndpoint(pkg), 'POST', { token: Auth.session.token, answers: pending }).then(function () {
        skdClearPending(pkg);
      }).catch(function (err) {
        if (err && err.code === 'SESI_TIDAK_VALID') skdClearPending(pkg);
      });
    }
  }

  /* ---------- Ranking TRY OUT Nasional — FASE 2 (server) ----------
     Cermin loadSkdRanking: kirim dulu jawaban pertama yang tertunda
     (tiu_tryout_pending_v1 — termasuk jawaban pertama dari Fase 1,
     supaya peserta awal tidak hilang), baru GET /api/tryout/ranking.
     Daftar nasional TERPISAH dari Ranking SKD; baris sendiri email
     lengkap + "Peringkat #X dari N peserta", orang lain tersamar.
     Bila OFFLINE / server tidak terjangkau: tampilkan tampilan Fase 1
     (skor terbaik sendiri dari localStorage) dengan catatan jujur —
     JANGAN menampilkan angka peringkat palsu. */
  var TRYOUT_PENDING_LS_KEY = 'tiu_tryout_pending_v1';
  var tryoutRankingReturn = 'mastery'; // layar kembali dari Ranking Try Out
  function tryoutLoadPending() {
    try {
      var raw = localStorage.getItem(TRYOUT_PENDING_LS_KEY);
      if (raw) { var o = JSON.parse(raw); if (o && typeof o === 'object') return o; }
    } catch (e) { /* abaikan */ }
    return null;
  }
  function tryoutSavePending(answers) {
    /* Hanya jawaban ujian PERTAMA yang boleh tertunda; jangan timpa
       jawaban pertama yang sedang menunggu (bekal Fase 2). */
    try {
      if (localStorage.getItem(TRYOUT_PENDING_LS_KEY)) return;
      localStorage.setItem(TRYOUT_PENDING_LS_KEY, JSON.stringify(answers || {}));
    } catch (e) { /* abaikan */ }
  }
  function tryoutClearPending() {
    try { localStorage.removeItem(TRYOUT_PENDING_LS_KEY); } catch (e) { /* abaikan */ }
  }
  function loadTryoutRanking() {
    /* Trial: jangan muat daftar — tampilkan layar terkunci. Nilai yang
       tertunda TETAP dikirim dulu (skor trial tetap tercatat dan dihitung
       dalam peringkat), tanpa memuat daftar peringkatnya. */
    if (isTrialUser()) { flushTryoutPending(); showRankingLocked('tryout', tryoutRankingReturn); return; }
    var list = $('ranking-tryout-list');
    var totalEl = $('ranking-tryout-total');
    var note = $('ranking-tryout-note');
    if (!list) return;
    function setNote(t) {
      if (!note) return;
      note.style.display = t ? 'block' : 'none';
      note.textContent = t || '';
    }
    /* Tampilan lokal (Fase 1) — dipakai bila ranking server tidak bisa
       dimuat (offline / server tidak terjangkau): skor terbaik sendiri
       + catatan jujur, tanpa angka peringkat. */
    function renderLocalBest(noteText) {
      var best = loadTryoutBest();
      if (totalEl) totalEl.textContent = '';
      list.innerHTML = '';
      setNote(noteText);
      if (!best) return false;
      var twk = (typeof best.twk === 'number') ? best.twk : null;
      var tiu = (typeof best.tiu === 'number') ? best.tiu : null;
      var tkp = (typeof best.tkp === 'number') ? best.tkp : null;
      var div = document.createElement('div');
      div.className = 'rank-row mine';
      var who = (Auth.session && Auth.session.email) ? esc(Auth.session.email) : 'Kamu';
      div.innerHTML = '<span class="rank-pos">&#127942;</span>' +
        '<span class="rank-who"><b>' + who + '</b> (kamu)' +
        ((twk !== null && tiu !== null && tkp !== null)
          ? '<span>TWK ' + twk + ' &middot; TIU ' + tiu + ' &middot; TKP ' + tkp + '</span>'
          : '<span>Try Out Nasional &middot; 110 soal</span>') +
        '<span class="rank-mine">Skor terbaik Try Out Nasional</span></span>' +
        '<span class="rank-score">' + best.total + '</span>';
      list.appendChild(div);
      /* Jujur: yang diketahui lokal hanya peserta di perangkat ini
         (kamu sendiri) — peringkat nasional belum dapat dimuat. */
      if (totalEl) totalEl.textContent = '1 peserta tercatat di perangkat ini (kamu). Peringkat nasional belum dapat dimuat.';
      return true;
    }
    list.innerHTML = '<p class="muted">Memuat ranking\u2026</p>';
    if (totalEl) totalEl.textContent = '';
    setNote('');
    function fetchRanking() {
      return mcApi('/api/tryout/ranking', 'GET').then(function (d) {
        var rows = d.ranking || [];
        if (totalEl) totalEl.textContent = d.total + ' peserta sudah mengikuti Try Out Nasional';
        list.innerHTML = '';
        if (rows.length === 0) {
          list.innerHTML = '<p class="muted">Belum ada peserta ranking. Jadilah yang pertama!</p>';
          return;
        }
        var mine = Auth.session ? skdMaskEmail(Auth.session.email) : '';
        var totalPeserta = d.total;
        rows.forEach(function (r) {
          var isMine = r.name === mine;
          var div = document.createElement('div');
          div.className = 'rank-row' + (isMine ? ' mine' : '');
          /* Baris sendiri: email LENGKAP (tidak disamarkan) + peringkat
             langsung. Baris orang lain: tetap nama tersamar dari server. */
          var who = isMine && Auth.session ? esc(Auth.session.email) : esc(r.name);
          div.innerHTML = '<span class="rank-pos">#' + r.rank + '</span>' +
            '<span class="rank-who"><b>' + who + '</b>' + (isMine ? ' (kamu)' : '') +
            '<span>TWK ' + r.twk + ' &middot; TIU ' + r.tiu + ' &middot; TKP ' + r.tkp + '</span>' +
            (isMine ? '<span class="rank-mine">Peringkat #' + r.rank + ' dari ' + totalPeserta + ' peserta</span>' : '') + '</span>' +
            '<span class="rank-score">' + r.total + '</span>';
          list.appendChild(div);
        });
      });
    }
    function failNote(err) {
      if (err && err.code === 'NETWORK') {
        if (!renderLocalBest('Ranking butuh internet. Periksa koneksimu lalu tekan Muat Ulang Ranking. Di bawah ini skor terbaikmu yang tersimpan di perangkat ini.')) {
          setNote('Ranking butuh internet. Periksa koneksimu lalu tekan Muat Ulang Ranking. Belum ada skor Try Out. Kerjakan Try Out dulu!');
        }
      } else {
        if (!renderLocalBest('Ranking Try Out belum tersedia di server. Coba lagi nanti. Di bawah ini skor terbaikmu yang tersimpan di perangkat ini.')) {
          setNote('Ranking Try Out belum tersedia di server. Coba lagi nanti. Belum ada skor Try Out. Kerjakan Try Out dulu!');
        }
      }
      if (totalEl && !list.innerHTML) totalEl.textContent = '';
    }
    // Kirim dulu nilai yang tertunda (bila ada — termasuk jawaban
    // pertama Fase 1), baru muat ranking.
    var pending = tryoutLoadPending();
    var online = typeof navigator === 'undefined' || navigator.onLine !== false;
    if (pending && Auth.session && Auth.session.token && online) {
      mcApi('/api/tryout/submit', 'POST', { token: Auth.session.token, answers: pending }).then(function () {
        tryoutClearPending();
        return fetchRanking();
      }).catch(function (err) {
        if (err && err.code === 'SESI_TIDAK_VALID') tryoutClearPending();
        return fetchRanking();
      }).catch(failNote);
    } else {
      fetchRanking().catch(failNote);
    }
  }

  /* Kirim nilai Try Out tertunda (offline) ke server tanpa memuat daftar
     ranking — dipakai untuk akun trial: skornya tetap tercatat meski
     daftar peringkatnya terkunci. */
  function flushTryoutPending() {
    var pending = tryoutLoadPending();
    var online = typeof navigator === 'undefined' || navigator.onLine !== false;
    if (pending && Auth.session && Auth.session.token && online) {
      mcApi('/api/tryout/submit', 'POST', { token: Auth.session.token, answers: pending }).then(function () {
        tryoutClearPending();
      }).catch(function (err) {
        if (err && err.code === 'SESI_TIDAK_VALID') tryoutClearPending();
      });
    }
  }

  /* ---------- Jalur Penguasaan: 10 sub-materi (KepmenPANRB 674/2026) ---------- */
  var MASTERY_ORDER = [
    { key: 'silogisme', name: 'Silogisme' },
    { key: 'induktif', name: 'Penalaran Induktif' },
    { key: 'analitis', name: 'Analitis' },
    { key: 'berhitung', name: 'Berhitung' },
    { key: 'deret', name: 'Deret Angka' },
    { key: 'perbandingan', name: 'Perbandingan Kuantitatif' },
    { key: 'cerita', name: 'Soal Cerita' },
    { key: 'serial', name: 'Serial' },
    { key: 'analogi', name: 'Analogi Gambar' },
    { key: 'matriks', name: 'Penalaran Matriks' }
  ];

  /* Pemetaan subtype soal (field `type`) ke sub-materi jalur penguasaan.
     Sengaja toleran terhadap label lama v1 (mis. 'Silogisme', 'Deret Angka',
     'Analogi Gambar') dan label baru dari JSON ('Silogisme: Semua + Semua',
     'Deret angka bertingkat'). Enam subtype di luar kisi-kisi Kepmen 674/2026
     dihapus dari bank 2026-11-30 (daftarnya di REMOVAL-6-TIPE-DI-LUAR-KISI.md),
     jadi tidak ada lagi pemetaan untuk keenamnya di bawah ini. */
  function masteryOf(type) {
    var t = String(type == null ? '' : type).toLowerCase();
    if (t.indexOf('silogisme') === 0) return 'silogisme';
    if (t === 'penalaran induktif') return 'induktif';
    if (t === 'analitis') return 'analitis';
    if (t.indexOf('berhitung') === 0) return 'berhitung';
    if (t.indexOf('deret angka') === 0 || t === 'deret fibonacci' ||
        t === 'deret/pola dalam tabel') return 'deret';
    if (t === 'perbandingan kuantitatif') return 'perbandingan';
    if (t.indexOf('soal cerita') === 0) return 'cerita';
    if (t === 'serial') return 'serial';
    if (t === 'analogi gambar') return 'analogi';
    if (t === 'penalaran matriks') return 'matriks';
    return null;
  }
  /* Kelompok jenis soal tingkat atas dalam satu sub-materi, untuk daftar
     jenis di detail sub-materi. Silogisme: 7 bentuk baku — 'Jika–Maka'
     menampung 5 sub-bentuknya. Sub-materi lain: tiap subtype jadi 1 kelompok. */
  function jenisGroupsOf(questions, key) {
    var qs = masteryQuestionsOf(questions, key);
    var groups = [], byName = {};
    qs.forEach(function (q) {
      var top = q.type, sub = null;
      if (key === 'silogisme') {
        var rest = q.type.replace(/^Silogisme:\s*/, '');
        var parts = rest.split(' \u2014 ');
        top = parts[0];
        sub = parts.length > 1 ? parts.slice(1).join(' \u2014 ') : null;
      }
      var g = byName[top];
      if (!g) { g = { name: top, count: 0, subs: [], bySub: {} }; byName[top] = g; groups.push(g); }
      g.count++;
      if (sub) {
        if (!g.bySub[sub]) { g.bySub[sub] = { name: sub, count: 0 }; g.subs.push(g.bySub[sub]); }
        g.bySub[sub].count++;
      }
    });
    groups.forEach(function (g) { delete g.bySub; });
    if (key === 'silogisme') {
      // Urutan kanonik 7 bentuk baku (bukan urutan kemunculan di bank)
      var order = ['Semua + Semua', 'Semua + Sebagian', 'Sebagian + Semua',
        'Sebagian + Sebagian', 'Tidak ada + Semua', 'Jika\u2013Maka', 'Disjungtif / Atau'];
      var subOrder = ['Modus Ponens', 'Modus Tollens', 'Silogisme Hipotetis',
        'Menegaskan Akibat (jebakan)', 'Menyangkal Sebab (jebakan)'];
      groups.sort(function (a, b) { return order.indexOf(a.name) - order.indexOf(b.name); });
      groups.forEach(function (g) {
        g.subs.sort(function (a, b) { return subOrder.indexOf(a.name) - subOrder.indexOf(b.name); });
      });
    }
    return groups;
  }
  function masteryQuestionsOf(questions, key) {
    // Soal bos (boss = 1..5) TIDAK masuk jalur penguasaan. Skor maks tiap
    // level = jumlah soal level itu x 5 (30 soal per level).
    return questions.filter(function (q) { return masteryOf(q.type) === key && !q.boss; })
      .slice().sort(function (a, b) { return a.id - b.id; });
  }
  function masteryMaxOf(questions, key) {
    return masteryQuestionsOf(questions, key).length * 5;
  }
  /* Level berikutnya terbuka otomatis begitu level sebelumnya 100%
     (agregat per jenis atau skor terbaik lama — lihat levelPerfect). */
  function masteryUnlocked(best, idx, questions, tb, track) {
    track = track || 'TIU';
    /* OPSI 2 (Try Out 350, Bos 2026-12-01): lulus Try Out ≥350
       membuka semua tingkat sekaligus (hanya berbayar). */
    if (tryoutUnlocked()) return true;
    if (idx === 0) return true;
    var prev = trackOrderOf(track)[idx - 1].key;
    return levelPerfect(prev, questions, best, tb, track);
  }

  /* ---------- Data soal: bawaan atau simpanan pengguna ---------- */
  function loadQuestions() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length > 0) return arr;
      }
    } catch (e) { /* abaikan, pakai bawaan */ }
    return JSON.parse(JSON.stringify(TIU_QUESTIONS));
  }
  /* Bank satu jalur dari global file data (TWK/TKP dimuat index.html
     sebelum app.js). [] bila file belum dimuat (mis. harness QA lama
     yang hanya memuat questions.js) — jalur itu lalu kosong, bukan crash. */
  function trackBank(track) {
    try {
      if (track === 'TWK' && typeof TWK_QUESTIONS !== 'undefined') return TWK_QUESTIONS;
      if (track === 'TKP' && typeof TKP_QUESTIONS !== 'undefined') return TKP_QUESTIONS;
    } catch (e) { /* abaikan */ }
    return [];
  }

  /* ---------- Skor terbaik Jalur Penguasaan ---------- */
  function loadBest() {
    try {
      var raw = localStorage.getItem(MASTERY_LS_KEY);
      if (raw) {
        var obj = JSON.parse(raw);
        if (obj && typeof obj.best === 'object' && obj.best) return obj.best;
      }
    } catch (e) { /* abaikan */ }
    return {};
  }
  /* Daftar gelar yang sudah diraih: [{title, boss, t}]. Gelar lama (satu
     gelar di tiu_title_v2, dari sistem sebelum 5 bos) dimigrasikan apa
     adanya supaya gelar yang sudah diraih tidak hilang. */
  function loadTitles() {
    try {
      var raw = localStorage.getItem(TITLES_LS_KEY);
      if (raw) { var obj = JSON.parse(raw); if (obj && Array.isArray(obj.titles)) return obj.titles; }
      var old = localStorage.getItem(TITLE_LS_KEY);
      if (old) {
        var o = JSON.parse(old);
        if (o && o.title) {
          var migrated = [{ title: o.title, boss: null, t: o.t || Date.now() }];
          saveTitles(migrated);
          return migrated;
        }
      }
    } catch (e) { /* abaikan */ }
    return [];
  }
  function saveTitles(titles) {
    try { localStorage.setItem(TITLES_LS_KEY, JSON.stringify({ titles: titles })); } catch (e) { /* abaikan */ }
  }
  function hasTitle(titles, tier, track) {
    var name = bossTitleFor(track || 'TIU', tier);
    return (titles || []).some(function (t) { return t.title === name; });
  }
  function hasMasterCpns(titles) {
    return (titles || []).some(function (t) { return t.title === 'Master CPNS'; });
  }
  /* Skor terbaik per bos: {1: skor, 2: skor, ...} — hanya dari sesi
     simulasi bos (mode exam), dipakai gerbang Bos 2-5. */
  /* Skor terbaik per bos, per jalur: {TIU:{1:skor,...}, TWK:{...}, TKP:{...}}.
     Data lama {1:skor,...} (TIU saja) dimigrasikan ke {TIU:{...}}. */
  function loadBossScores() {
    try {
      var raw = localStorage.getItem(BOSS_LS_KEY);
      if (raw) {
        var obj = JSON.parse(raw);
        if (obj && typeof obj === 'object') {
          if (obj.TIU || obj.TWK || obj.TKP) {
            return { TIU: obj.TIU || {}, TWK: obj.TWK || {}, TKP: obj.TKP || {} };
          }
          return { TIU: obj, TWK: {}, TKP: {} };
        }
      }
    } catch (e) { /* abaikan */ }
    return { TIU: {}, TWK: {}, TKP: {} };
  }
  function saveBossScores(scores) {
    try { localStorage.setItem(BOSS_LS_KEY, JSON.stringify(scores || {})); } catch (e) { /* abaikan */ }
  }
  function saveBest(best) {
    try { localStorage.setItem(MASTERY_LS_KEY, JSON.stringify({ best: best })); } catch (e) { /* penuh */ }
  }

  /* ---------- Jawaban benar TERBAIK per JENIS soal (progress kartu jenis) ----------
     Disimpan per id soal (bukan per sesi): correct = soal pernah dijawab
     benar, tried = soal pernah masuk sesi yang dinilai. KUNCI JAWABAN TIDAK
     PERNAH disimpan — hanya status pernah-benar / pernah-dikerjakan per id.
     Dicatat dari SEMUA mode yang dinilai (latihan jenis, level penuh,
     perbaikan Soal yang Salah, simulasi campuran): soal yang tidak dijawab
     dihitung bukan benar. Dipakai: persentase di kartu jenis + kartu level,
     dan buka level otomatis (level 100% = semua soal level itu pernah
     benar, lewat latihan jenis + perbaikan soal salah). */
  var TYPEBEST_LS_KEY = 'tiu_type_best_v1';
  function loadTypeBest() {
    try {
      var raw = localStorage.getItem(TYPEBEST_LS_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && typeof o === 'object') return { correct: o.correct || {}, tried: o.tried || {} };
      }
    } catch (e) { /* abaikan */ }
    return { correct: {}, tried: {} };
  }
  function saveTypeBest(tb) {
    try { localStorage.setItem(TYPEBEST_LS_KEY, JSON.stringify(tb || { correct: {}, tried: {} })); } catch (e) { /* abaikan */ }
  }
  /* Catat hasil satu sesi yang dinilai ke pelacak per jenis. fullSet =
     soal yang dinilai; answers = jawaban akhir sesi (sudah digabung untuk
     mode repair). Mengembalikan pelacak terbaru. */
  function recordTypeBest(fullSet, answers, tb, track) {
    tb = tb || loadTypeBest();
    track = track || 'TIU';
    (fullSet || []).forEach(function (q) {
      var key = tbKey(track, q.id);
      tb.tried[key] = 1;
      if (answers && answers[q.id] === q.k) tb.correct[key] = 1;
    });
    saveTypeBest(tb);
    return tb;
  }

  /* Nama kelompok tingkat atas satu soal (sama seperti jenisGroupsOf):
     silogisme -> 'Semua + Semua', 'Jika–Maka', dst.; lainnya -> q.type. */
  function typeGroupNameOf(q) {
    if (masteryOf(q.type) === 'silogisme') {
      var rest = q.type.replace(/^Silogisme:\s*/, '');
      return rest.split(' \u2014 ')[0];
    }
    return q.type;
  }
  /* Soal-soal dalam satu kelompok jenis di satu sub-materi. */
  function groupQuestionsOf(questions, key, groupName) {
    return masteryQuestionsOf(questions, key).filter(function (q) {
      return typeGroupNameOf(q) === groupName;
    });
  }
  /* Progress satu kelompok jenis: {correct, total, tried, pct}.
     correct = jumlah soal kelompok yang PERNAH dijawab benar. */
  function groupProgress(key, groupName, questions, tb, track) {
    track = track || 'TIU';
    var qs = track === 'TIU' ? groupQuestionsOf(questions, key, groupName)
      : trackLevelQuestions(track, key).filter(function (q) { return q.type === groupName; });
    var correct = 0, tried = 0;
    qs.forEach(function (q) {
      if (tbIsCorrect(tb, track, q.id)) correct++;
      if (tbIsTried(tb, track, q.id)) tried++;
    });
    return { correct: correct, total: qs.length, tried: tried,
             pct: qs.length > 0 ? Math.round(correct / qs.length * 100) : 0 };
  }
  /* Progress satu sub-kelompok (mis. 'Modus Ponens' di Jika–Maka),
     dicocokkan dari type lengkap soal. */
  function subProgress(fullType, questions, tb, track) {
    track = track || 'TIU';
    var qs = questions.filter(function (q) { return q.type === fullType && !q.boss; });
    var correct = 0, tried = 0;
    qs.forEach(function (q) {
      if (tbIsCorrect(tb, track, q.id)) correct++;
      if (tbIsTried(tb, track, q.id)) tried++;
    });
    return { correct: correct, total: qs.length, tried: tried,
             pct: qs.length > 0 ? Math.round(correct / qs.length * 100) : 0 };
  }
  /* Progress satu level (agregat semua jenis): {correct, total, tried, pct}. */
  function levelProgress(key, questions, tb, track) {
    track = track || 'TIU';
    var qs = track === 'TIU' ? masteryQuestionsOf(questions, key) : trackLevelQuestions(track, key);
    var correct = 0, tried = 0;
    qs.forEach(function (q) {
      if (tbIsCorrect(tb, track, q.id)) correct++;
      if (tbIsTried(tb, track, q.id)) tried++;
    });
    return { correct: correct, total: qs.length, tried: tried,
             pct: qs.length > 0 ? Math.round(correct / qs.length * 100) : 0 };
  }
  /* Level sempurna (100%) menurut agregat per jenis ATAU skor terbaik lama.
     Skor terbaik lama dipertahankan supaya pengguna yang sudah lulus 100
     sebelum v2.4 tidak kehilangan bukaannya. */
  function levelPerfect(key, questions, best, tb, track) {
    track = track || 'TIU';
    var max = track === 'TIU' ? masteryMaxOf(questions, key) : trackLevelMax(track, key);
    if (max > 0 && (best[key] || 0) >= max) return true;
    var p = levelProgress(key, questions, tb || loadTypeBest(), track);
    return p.total > 0 && p.correct >= p.total;
  }

  /* ---------- Penilaian murni (bisa diuji di luar browser) ---------- */
  /* Penilaian per jalur. TIU/TWK: benar x 5, salah/kosong 0, lulus bila
     skor >= PG jalur (TIU 80, TWK 65). TKP: tiap jawaban dinilai skor
     opsinya 1-5 (field scores), kosong 0; "benar" = opsi terbaik (k,
     skor 5); lulus simulasi CAT bila skor >= 166 (hanya bermakna untuk
     45 soal, maks 225). Lulus BOS tidak memakai pass ini — bos lulus
     hanya dengan nilai SEMPURNA (semua soal benar; diatur di submitExam). */
  function gradeFor(track, questions, answers) {
    var correct = 0, wrong = 0, blank = 0, wrongIds = [];
    var score = 0;
    var tkp = track === 'TKP';
    questions.forEach(function (q) {
      var a = answers[q.id];
      if (a === undefined || a === null || a === '') { blank++; wrongIds.push(q.id); }
      else if (tkp) {
        var s = (q.scores && typeof q.scores[a] === 'number') ? q.scores[a] : 0;
        score += s;
        if (a === q.k) { correct++; } else { wrong++; wrongIds.push(q.id); }
      }
      else if (a === q.k) { correct++; }
      else { wrong++; wrongIds.push(q.id); }
    });
    if (!tkp) score = correct * 5;
    var passing = (TRACKS[track] || TRACKS.TIU).passing;
    return { score: score, max: questions.length * 5, correct: correct, wrong: wrong,
             blank: blank, wrongIds: wrongIds, pass: score >= passing };
  }
  function grade(questions, answers) { return gradeFor('TIU', questions, answers); }
  /* Penilaian Simulasi SKD (murni): tiap cakupan dinilai
     sendiri (TWK/TIU benar x 5, TKP jumlah skor opsi), lalu dijumlah.
     Lulus SKD hanya bila KETIGA cakupan mencapai passing grade-nya
     (TWK 65, TIU 80, TKP 166); total maks 550. */
  function gradeSkd(set, answers) {
    var twk = gradeFor('TWK', set.filter(function (q) { return q.sec === 'TWK'; }), answers);
    var tiu = gradeFor('TIU', set.filter(function (q) { return q.sec === 'TIU'; }), answers);
    var tkp = gradeFor('TKP', set.filter(function (q) { return q.sec === 'TKP'; }), answers);
    /* Maks dihitung dari set yang dinilai: 550 untuk 110 soal penuh,
       lebih kecil untuk perbaikan sebagian soal (bank Soal yang Salah). */
    return { score: twk.score + tiu.score + tkp.score, max: twk.max + tiu.max + tkp.max,
             correct: twk.correct + tiu.correct + tkp.correct,
             wrong: twk.wrong + tiu.wrong + tkp.wrong,
             blank: twk.blank + tiu.blank + tkp.blank,
             wrongIds: twk.wrongIds.concat(tiu.wrongIds).concat(tkp.wrongIds),
             pass: twk.pass && tiu.pass && tkp.pass, twk: twk, tiu: tiu, tkp: tkp };
  }
  /* ---------- Bank "Soal yang Salah" (murni, bisa diuji di luar browser) ----------
     scope: kunci sub-materi ('silogisme', dst.), 'BOS' untuk simulasi,
     'latihan' untuk latihan per jenis soal. Aturan: soal yang salah masuk
     bank cakupannya; soal yang sudah dijawab benar keluar dari bank. */
  function wrongBankScopeOf(origin, masteryKey, track) {
    var scope;
    if (origin === 'mastery' && masteryKey) scope = masteryKey;
    else if (origin === 'exam') scope = 'BOS';
    else if (origin === 'sim') scope = 'simulasi';
    else scope = 'latihan';
    // TIU memakai scope polos (kompatibel data lama + QA lama);
    // TWK/TKP memakai awalan jalur supaya bank tidak tercampur.
    if (track && track !== 'TIU') return track + ':' + scope;
    return scope;
  }
  function updateWrongBank(bank, scope, fullSetIds, wrongIds) {
    bank = bank || {};
    // Soal di luar set ini tidak disentuh; soal di set ini diganti statusnya
    // dengan hasil terbaru (salah -> tetap di bank, benar -> keluar).
    var cur = (bank[scope] || []).filter(function (id) { return fullSetIds.indexOf(id) === -1; });
    wrongIds.forEach(function (id) { if (cur.indexOf(id) === -1) cur.push(id); });
    cur.sort(function (a, b) { return a - b; });
    if (cur.length === 0) delete bank[scope]; else bank[scope] = cur;
    return bank;
  }
  // Untuk pengujian otomatis (Node): module.exports
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { grade: grade, PASSING: PASSING, EXAM_SECONDS: EXAM_SECONDS,
      MASTERY_ORDER: MASTERY_ORDER, masteryOf: masteryOf,
      masteryQuestionsOf: masteryQuestionsOf, masteryMaxOf: masteryMaxOf,
      masteryUnlocked: masteryUnlocked, jenisGroupsOf: jenisGroupsOf,
      buildMixedSet: buildMixedSet, bossUnlocked: bossUnlocked,
      bossQuestionsOf: bossQuestionsOf, bossTitleFor: bossTitleFor,
      bossUnlockedTier: bossUnlockedTier, titleForBossResult: titleForBossResult,
      bossNumOf: bossNumOf, buildRepairOptionOrder: buildRepairOptionOrder,
      buildRepairOptionOrderWith: buildRepairOptionOrderWith, BOSS_TITLES: BOSS_TITLES,
      shouldAwardTitle: shouldAwardTitle, SIM_QUOTAS: SIM_QUOTAS,
      wrongBankScopeOf: wrongBankScopeOf, updateWrongBank: updateWrongBank,
      typeGroupNameOf: typeGroupNameOf, groupQuestionsOf: groupQuestionsOf,
      groupProgress: groupProgress, subProgress: subProgress,
      levelProgress: levelProgress, levelPerfect: levelPerfect,
      gradeFor: gradeFor, TRACKS: TRACKS, TRACK_ORDER: TRACK_ORDER,
      TWK_ORDER: TWK_ORDER, TKP_ORDER: TKP_ORDER, trackOrderOf: trackOrderOf,
      trackLevelQuestions: trackLevelQuestions, trackLevelMax: trackLevelMax,
      typeGroupsOf: typeGroupsOf, tbKey: tbKey, bossTitlesFor: bossTitlesFor,
      hasTitle: hasTitle, hasMasterCpns: hasMasterCpns, wrongBankTrackOf: wrongBankTrackOf,
      isMasterBoss: isMasterBoss, homeFrame: homeFrame, skdGold: skdGold, skdMaskEmail: skdMaskEmail,
      trackBank: trackBank, gradeSkd: gradeSkd, SKD_SECONDS: SKD_SECONDS, SKD_PG: SKD_PG,
      TRYOUT_SECONDS: TRYOUT_SECONDS, examHashSeed: examHashSeed,
      shuffleSkdLikeOrder: shuffleSkdLikeOrder, buildShuffledSet: buildShuffledSet,
      WRONG_LS_KEY: WRONG_LS_KEY, TYPEBEST_LS_KEY: TYPEBEST_LS_KEY,
      tryoutUnlockQualifies: tryoutUnlockQualifies, tryoutUnlocked: tryoutUnlocked,
      loadTryoutBestAll: loadTryoutBestAll, saveTryoutBestAll: saveTryoutBestAll,
      TRYOUT_UNLOCK_TOTAL: TRYOUT_UNLOCK_TOTAL, TRYOUT_BEST_ALL_LS_KEY: TRYOUT_BEST_ALL_LS_KEY };
  }

  /* ---------- State ---------- */
  var state = {
    questions: loadQuestions(),
    qbank: { TIU: loadQuestions(), TWK: trackBank('TWK'), TKP: trackBank('TKP') },
    track: 'TIU',      // jalur yang sedang dibuka di menu Ujian
    trackSel: null,    // null = tampilkan pemilih jalur (TIU/TWK/TKP)
    best: loadBest(),
    typeBest: loadTypeBest(),
    titles: loadTitles(),
    boss: loadBossScores(),
    screen: 'home',
    exam: null,      // { answers:{}, current:0, secondsLeft, timerId,
                     //   mode:'exam'|'practice'|'mastery'|'repair',
                     //   origin:'exam'|'practice'|'mastery',
                     //   bossTier: 1..5 (hanya untuk origin exam),
                     //   optOrder: {idSoal: [indeksAsli...]} (hanya mode repair),
                     //   set:[soal yang dikerjakan], fullSet:[soal yang dinilai],
                     //   masteryKey, practiceKey:{cat, subtype},
                     //   baseAnswers, prevScore, running, lastResult }
  };

  /* ---------- Util ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function letters() { return ['A', 'B', 'C', 'D', 'E']; }
  function masteryQuestions(key) { return masteryQuestionsOf(state.questions, key); }
  function masteryCat(key) {
    var qs = masteryQuestions(key);
    return qs.length ? qs[0].cat : 'Verbal';
  }
  function masteryMax(key) { return masteryMaxOf(state.questions, key); }

  /* ---------- Riwayat latihan (label, skor, TANGGAL + JAM, per level) ---------- */
  function loadHistory() {
    try {
      var raw = localStorage.getItem(HISTORY_LS_KEY);
      if (raw) { var arr = JSON.parse(raw); if (Array.isArray(arr)) return arr; }
    } catch (e) { /* abaikan */ }
    return [];
  }
  function recordHistory(label, res, level) {
    try {
      var h = loadHistory();
      h.unshift({ t: Date.now(), label: label, score: res.score, max: res.max, correct: res.correct, wrong: res.wrong, level: level || '' });
      if (h.length > HISTORY_MAX) h.length = HISTORY_MAX;
      localStorage.setItem(HISTORY_LS_KEY, JSON.stringify(h));
    } catch (e) { /* abaikan */ }
  }
  function historyGroupName(level) {
    if (!level) return 'Lainnya';
    if (level === 'SKD') return 'Simulasi SKD 1 (110 soal)';
    if (level === 'SKD2') return 'Simulasi SKD 2 (110 soal)';
    if (level === 'SKD3') return 'Simulasi SKD 3 (110 soal)';
    var track = 'TIU', key = level;
    var parts = String(level).split(':');
    if (parts.length > 1 && TRACK_ORDER.indexOf(parts[0]) !== -1) { track = parts[0]; key = parts.slice(1).join(':'); }
    if (key === 'BOS') return track + ' · BOS — 5 Level Bos';
    if (key === 'latihan') return track + ' · Latihan per jenis soal';
    if (key === 'simulasi') return track + ' · Simulasi CAT';
    /* Bank Soal Training (2026-12-01): scope TRAINING / TWK:TRAINING /
       TKP:TRAINING — tampil dengan nama itu di Riwayat Latihan. */
    if (key === 'TRAINING') return 'Bank Soal Training · ' + track;
    var order = trackOrderOf(track);
    var m = order.filter(function (x) { return x.key === key; })[0];
    if (m) return track + ' · Tingkat ' + (order.indexOf(m) + 1) + ' · ' + m.name;
    return level;
  }
  function renderHistory() {
    var box = $('riwayat-list');
    if (!box) return;
    var h = loadHistory();
    if (h.length === 0) {
      box.innerHTML = '<p class="muted">Belum ada riwayat latihan.</p>';
      return;
    }
    box.innerHTML = '';
    // Dikelompokkan per level (urutan: 10 level, BOS, latihan jenis soal).
    var order = [];
    TRACK_ORDER.forEach(function (tr) {
      trackOrderOf(tr).forEach(function (m) { order.push(tr === 'TIU' ? m.key : tr + ':' + m.key); });
      order.push(tr === 'TIU' ? 'BOS' : tr + ':BOS');
      order.push(tr === 'TIU' ? 'latihan' : tr + ':latihan');
      order.push(tr === 'TIU' ? 'simulasi' : tr + ':simulasi');
    });
    order.push('SKD');
    order.push('SKD2');
    order.push('SKD3');
    order.push('');
    order.forEach(function (lv) {
      var items = h.filter(function (e) { return (e.level || '') === lv; });
      if (items.length === 0) return;
      var head = document.createElement('div');
      head.className = 'rgroup';
      head.textContent = historyGroupName(lv) + ' \u00b7 ' + items.length + ' percobaan';
      box.appendChild(head);
      items.forEach(function (e) {
        var d = new Date(e.t);
        var div = document.createElement('div');
        div.className = 'ritem';
        div.innerHTML = '<div class="rbody"><div class="rt">' + esc(e.label) + '</div>' +
          '<div class="rmeta">' + esc(d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })) +
          ' \u00b7 ' + esc(d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })) +
          ' &middot; Benar ' + e.correct + ' &middot; Salah ' + e.wrong + '</div></div>' +
          '<div class="rscore">' + e.score + ' / ' + e.max + '</div>';
        box.appendChild(div);
      });
    });
  }

  /* ---------- Bank "Soal yang Salah" (persisten di localStorage) ---------- */
  function loadWrongBank() {
    try {
      var raw = localStorage.getItem(WRONG_LS_KEY);
      if (raw) { var o = JSON.parse(raw); if (o && typeof o === 'object') return o; }
    } catch (e) { /* abaikan */ }
    return {};
  }
  function saveWrongBank(b) {
    try { localStorage.setItem(WRONG_LS_KEY, JSON.stringify(b)); } catch (e) { /* abaikan */ }
  }
  function loadAnswers() {
    try {
      var raw = localStorage.getItem(ANSWERS_LS_KEY);
      if (raw) { var o = JSON.parse(raw); if (o && typeof o === 'object') return o; }
    } catch (e) { /* abaikan */ }
    return {};
  }
  function saveAnswersFor(key, answers) {
    try {
      var all = loadAnswers();
      all[key] = answers || {};
      localStorage.setItem(ANSWERS_LS_KEY, JSON.stringify(all));
    } catch (e) { /* abaikan */ }
  }
  function wrongBankTotal() {
    var wb = loadWrongBank(), n = 0;
    Object.keys(wb).forEach(function (k) { n += (wb[k] || []).length; });
    return n;
  }
  function renderWrongCount() {
    var el = $('wrong-count');
    if (!el) return;
    var n = wrongBankTotal();
    el.textContent = n === 0 ? 'Belum ada soal yang salah. Bagus sekali!' : n + ' soal salah menunggu diperbaiki.';
  }
  function renderWrongBank() {
    var box = $('wrongbank-list');
    if (!box) return;
    var wb = loadWrongBank();
    var total = wrongBankTotal();
    $('wrongbank-total').textContent = total === 0
      ? 'Belum ada soal yang salah. Bagus sekali!'
      : total + ' soal salah dari berbagai latihan. Perbaiki sampai semua benar \u2014 soal yang sudah benar keluar dari daftar.';
    box.innerHTML = '';
    var scopes = [];
    TRACK_ORDER.forEach(function (tr) {
      trackOrderOf(tr).forEach(function (m, i) {
        scopes.push({ key: tr === 'TIU' ? m.key : tr + ':' + m.key,
                      name: tr + ' · Tingkat ' + (i + 1) + ' · ' + m.name });
      });
      scopes.push({ key: tr === 'TIU' ? 'BOS' : tr + ':BOS', name: tr + ' · BOS — 5 Level Bos' });
      scopes.push({ key: tr === 'TIU' ? 'latihan' : tr + ':latihan', name: tr + ' · Latihan per jenis soal' });
      scopes.push({ key: tr === 'TIU' ? 'simulasi' : tr + ':simulasi', name: tr + ' · Simulasi CAT ' + tr });
    });
    scopes.push({ key: 'SKD', name: 'Simulasi SKD 1 (110 soal)' });
    scopes.push({ key: 'SKD2', name: 'Simulasi SKD 2 (110 soal)' });
    scopes.push({ key: 'SKD3', name: 'Simulasi SKD 3 (110 soal)' });
    scopes.push({ key: 'TRYOUT', name: 'Try Out Nasional (110 soal)' });
    /* Bank Soal Training (2026-12-01): soal yang salah dari latihan
       training masuk dengan scope sendiri, per cakupan. */
    scopes.push({ key: 'TRAINING', name: 'Bank Soal Training · TIU' });
    scopes.push({ key: 'TWK:TRAINING', name: 'Bank Soal Training · TWK' });
    scopes.push({ key: 'TKP:TRAINING', name: 'Bank Soal Training · TKP' });
    scopes.forEach(function (s) {
      var ids = wb[s.key] || [];
      if (ids.length === 0) return;
      var card = document.createElement('button');
      card.className = 'menu-card';
      card.setAttribute('data-wrongbank', s.key);
      card.innerHTML = '<span class="ic">&#10060;</span><span class="tx"><b>' + esc(s.name) + '</b>' +
        '<span>' + ids.length + ' soal salah &middot; ketuk untuk berlatih</span></span>' +
        '<span class="chev">&#8250;</span>';
      card.addEventListener('click', function () { startWrongBank(s.key); });
      box.appendChild(card);
    });
  }
  function wrongBankTrackOf(scope) {
    var p = String(scope || '').split(':');
    if (p.length > 1 && TRACK_ORDER.indexOf(p[0]) !== -1) return { track: p[0], key: p.slice(1).join(':') };
    return { track: 'TIU', key: scope };
  }
  function startWrongBank(scope) {
    var parsed = wrongBankTrackOf(scope);
    var track = parsed.track, skey = parsed.key;
    var wb = loadWrongBank();
    var ids = wb[scope] || [];
    if (ids.length === 0) return;
    /* Simulasi SKD: soalnya bukan dari bank TIU/TWK/TKP, tapi dari bank
       SKD sendiri (nomor 1-110). Perbaikan memakai sesi repair asal skd
       supaya dinilai dengan gradeSkd, bukan gradeFor satu jalur. */
    if (scope === 'SKD') {
      var skdQs = skdBank().filter(function (q) { return ids.indexOf(q.id) !== -1; });
      if (skdQs.length === 0) return;
      startSession(skdQs, skdQs, 'repair', 'skd', { track: 'TIU', skdPkg: 1 });
      return;
    }
    /* Simulasi SKD Paket 2 / 3: bank sendiri (id 1-110 bertabrakan antar
       paket, seperti Try Out) — scope terpisah SKD2 / SKD3. */
    if (scope === 'SKD2' || scope === 'SKD3') {
      var pkg = scope === 'SKD2' ? 2 : 3;
      var skdPQ = skdBankFor(pkg).filter(function (q) { return ids.indexOf(q.id) !== -1; });
      if (skdPQ.length === 0) return;
      startSession(skdPQ, skdPQ, 'repair', 'skd', { track: 'SKD', skdPkg: pkg });
      return;
    }
    /* Try Out Nasional: soalnya dari bank Try Out sendiri (nomor
       1-110) — scope terpisah dari SKD supaya perbaikan Try Out tidak
       memakai soal SKD (id keduanya 1-110 dan bertabrakan). */
    if (scope === 'TRYOUT') {
      var toQs = tryoutBank().filter(function (q) { return ids.indexOf(q.id) !== -1; });
      if (toQs.length === 0) return;
      startSession(toQs, toQs, 'repair', 'tryout', { track: 'TRYOUT' });
      return;
    }
    /* Bank Soal Training: soalnya dari bank training sendiri (id 1-1588),
       bukan dari bank level TIU/TWK/TKP. Perbaikan memakai sesi repair
       asal training supaya dinilai dengan gradeFor jalur itu. */
    if (scope === 'TRAINING' || scope === 'TWK:TRAINING' || scope === 'TKP:TRAINING') {
      var trk = scope === 'TRAINING' ? 'TIU' : scope.split(':')[0];
      var tQs = trainingBank().filter(function (q) { return q.sec === trk && ids.indexOf(q.id) !== -1; });
      if (tQs.length === 0) return;
      startSession(tQs, tQs, 'repair', 'training', { track: trk });
      return;
    }
    var bank = trackQuestionsOf(track);
    var qs = ids.map(function (id) {
      return bank.filter(function (q) { return q.id === id; })[0];
    }).filter(function (q) { return !!q; });
    if (qs.length === 0) return;
    if (trackOrderOf(track).some(function (m) { return m.key === skey; })) {
      // Perbaiki di bank sub-materi: nilai penuh (semua soal sub-materi)
      // dihitung dari jawaban awal yang tersimpan + perbaikan di bank ini.
      var full = trackLevelQuestions(track, skey);
      var base = (loadAnswers()[scope]) || (loadAnswers()[skey]) || {};
      if (Object.keys(base).length === 0) {
        // Tanpa jawaban awal tersimpan, nilai hanya soal-soal di bank ini.
        startSession(qs, qs, 'repair', 'mastery', { masteryKey: skey, track: track });
        return;
      }
      state.exam = { answers: {}, current: 0, secondsLeft: null, timerId: null,
                     mode: 'repair', origin: 'mastery', set: qs, fullSet: full,
                     masteryKey: skey, practiceKey: null, simSet: null, bossTier: null, optOrder: null,
                     baseAnswers: base, prevScore: (state.best[skey] === undefined ? null : state.best[skey]),
                     running: true, lastResult: null, newlyTitled: false, newTitle: null, track: track };
      attachRepairShuffle(state.exam);
      $('exam-intro').style.display = 'none';
      $('exam-result').style.display = 'none';
      $('exam-run').style.display = 'block';
      showScreen('exam');
      renderQuestion();
    } else if (skey === 'BOS') {
      startSession(qs, qs, 'repair', 'exam', { simSet: 'bos', track: track });
    } else {
      startSession(qs, qs, 'repair', 'practice', { practiceKey: { cat: qs[0].cat, subtype: 'Soal yang salah', prefix: null }, track: track });
    }
  }

  /* ---------- Navigasi layar ---------- */
  function showScreen(name) {
    /* Gerbang otentikasi: sebelum login hanya layar Masuk/Daftar dan
       Lupa Password yang boleh tampil; sesudah login layar otentikasi
       tidak bisa dibuka lagi (kecuali lewat Keluar). */
    if (!Auth.isLoggedIn() && name !== 'auth' && name !== 'forgot') name = 'auth';
    /* Lupa Password boleh tampil saat login HANYA bila dibuka dari Profil
       (ganti kata sandi) — kalau tidak, pengguna login diarahkan ke Beranda. */
    if (Auth.isLoggedIn() && (name === 'auth' || (name === 'forgot' && !mcForgotFromProfile)) && !mcUpgradeMode) name = 'home';
    /* Saat trial terkunci, semua navigasi tetap di layar terkunci
       sampai bayar + terkonfirmasi (dibuka lewat mcTrialUpgrade).
       PENGECUALIAN SEMPIT (strategi jualan, Bos 2026-12-06): layar
       Daftar BOLEH dibuka dari layar terkunci lewat tombol "Lihat Cara
       Daftar" (mode upgrade) — di sana hanya ada alur bayar, tidak ada
       konten belajar, jadi kunci belajar tetap terjaga. */
    if (mcTrialLocked && name !== 'trial-locked' && !(mcUpgradeMode && name === 'auth')) name = 'trial-locked';
    if (name !== 'auth' && mcUpgradeMode) { mcUpgradeMode = false; mcUpdateUpgradeModeUI(); }
    state.screen = name;
    document.querySelectorAll('.screen').forEach(function (el) { el.classList.remove('active'); });
    $('screen-' + name).classList.add('active');
    document.querySelectorAll('#tabbar button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-tab') === name);
    });
    var inExam = name === 'exam' && state.exam && state.exam.running;
    var showTimer = inExam && state.exam.mode !== 'repair'; // semua mode latihan pakai timer; perbaikan tanpa timer
    $('tabbar').classList.toggle('hidden', inExam);
    $('main').classList.toggle('exam-mode', inExam);
    $('exam-footer').classList.toggle('show', inExam);
    var eb = $('btn-exam-back');
    if (eb) eb.style.display = inExam ? 'inline-block' : 'none';
    $('timer').classList.toggle('hidden', !showTimer);
    window.scrollTo(0, 0);
    if (name === 'exam' && state.exam && state.exam.running) renderQuestion();
    if (name === 'home') { renderTitleBadge(); mcUpdateTrialUI(); renderAvatar(); }
    if (name === 'profile') renderProfile();
    if (name === 'mastery') renderMasteryList();
    if (name === 'guide') { showGuidePicker(); }
    if (name === 'ranking') loadSkdRanking(1);
    if (name === 'ranking-skd2') loadSkdRanking(2);
    if (name === 'ranking-skd3') loadSkdRanking(3);
    if (name === 'ranking-tryout') loadTryoutRanking();
    if (name === 'wrongbank') renderWrongBank();
    if (name === 'riwayat') renderHistory();
  }

  /* Ketuk tab/kartu menu Ujian atau Materi: selalu kembali ke daftar
     awal menu itu (dikunci Bos 2026-11-30) — Ujian: 7 kartu (TWK/TIU/
     TKP/SKD/TRY OUT/Riwayat/Soal yang Salah); Materi: 3 kartu jalur. Berlaku
     juga saat sudah jauh di dalam (mis. di Ujian TIU): ketuk Ujian
     langsung tampil daftar awal lagi. Tombol kembali tetap ada dan
     tetap jalan seperti biasa. */
  function gotoTopMenu(name) {
    if (name === 'mastery') state.trackSel = null;
    if (name === 'guide') guideCurrent = null;
    showScreen(name);
  }
  document.querySelectorAll('#tabbar button').forEach(function (b) {
    b.addEventListener('click', function () { gotoTopMenu(b.getAttribute('data-tab')); });
  });
  document.querySelectorAll('.menu-card[data-goto]').forEach(function (b) {
    b.addEventListener('click', function () { gotoTopMenu(b.getAttribute('data-goto')); });
  });
  /* ---------- Panduan (Materi TIU / TWK / TKP) — MENU BERLAPIS KARTU ----------
     Dulu: ketuk kartu jalur langsung menampilkan SELURUH panduan panjang
     (mis. guide-twk.html 347 baris menumpuk). Sekarang: Level 1 tiga kartu
     jalur, Level 2 kartu per sub-materi (TWK 5, TKP 6) + kartu Panduan Umum;
     TIU beda satu lapis lagi — Level 2 tiga kartu kemampuan (Verbal, Numerik,
     Figural, sesuai KepmenPANRB 674/2026), Level 3 kartu sub-materi dalam
     satu kemampuan, Level 4 HANYA isi sub-materi yang diketuk.
     ISI TIDAK DIUBAH — parser di bawah hanya memotong berkas panduan
     menjadi potongan per heading (h2/h3); teks, tabel, dan contoh tetap
     sama persis. Kunci jawaban soal latihan TIDAK ada di file-file ini
     (bagian Kunci Jawaban dibuang saat build); jawaban contoh di dalam
     materi BOLEH tampil — itu konten pengajaran. */
  var GUIDE_FILES = { 'guide.html': 'Materi TIU', 'guide-twk.html': 'Materi TWK', 'guide-tkp.html': 'Materi TKP' };
  var GUIDE_TRACK = { 'guide.html': 'TIU', 'guide-twk.html': 'TWK', 'guide-tkp.html': 'TKP' };
  /* Tiga kemampuan TIU menurut KepmenPANRB 674/2026 — urutan kartu di
     Level 2 menu Materi TIU (perintah Bos 2026-11-30): Verbal (3 sub-materi),
     Numerik (4), Figural (3). */
  var TIU_ABILITIES = [
    { key: 'Verbal', title: 'Kemampuan Verbal' },
    { key: 'Numerik', title: 'Kemampuan Numerik' },
    { key: 'Figural', title: 'Kemampuan Figural' }
  ];
  var guideCache = {}; /* file -> { title, desc, subs, general } (sudah diurai) */
  var guideCurrent = null; /* { file, sec } — panduan + potongan yang dibuka */
  function guideLevelNames(track) {
    if (track === 'TWK') return ['Nasionalisme', 'Integritas', 'Bela Negara', 'Empat Konsensus Kebangsaan', 'Bahasa Indonesia'];
    if (track === 'TKP') return ['Pelayanan Publik', 'Jejaring Kerja', 'Sosial Budaya', 'Adaptasi TIK', 'Profesionalisme', 'Anti Radikalisme'];
    return ['Silogisme', 'Penalaran Induktif', 'Analitis', 'Berhitung', 'Deret Angka', 'Perbandingan Kuantitatif', 'Soal Cerita', 'Serial', 'Analogi Gambar', 'Penalaran Matriks'];
  }
  function guideTitleCase(t) {
    t = String(t || '').toLowerCase();
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function guideLevelIndex(track, text) {
    var names = guideLevelNames(track);
    var t = String(text || '').toLowerCase();
    for (var i = 0; i < names.length; i++) {
      if (t.indexOf(names[i].toLowerCase()) !== -1) return i;
    }
    return -1;
  }
  function guideSectionHtml(nodes) {
    var d = document.createElement('div');
    nodes.forEach(function (n) { d.appendChild(n.cloneNode(true)); });
    return d.innerHTML;
  }
  /* Potong berkas panduan menjadi potongan per sub-materi + potongan umum.
     Aturan: TIU dipecah per h3 bernomor (2.1–4.4); TWK/TKP dipecah per h2
     yang namanya cocok dengan nama level. Judul kemampuan TIU (h2 VERBAL /
     NUMERIK / FIGURAL) beserta pengantarnya menempel ke sub-materi pertama
     di bawahnya; h3 tanpa nama level (bagian figural tambahan di akhir) menempel
     ke potongan sub-materi yang sedang berjalan (Penalaran Matriks). */
  function parseGuideSections(file, html) {
    var track = GUIDE_TRACK[file] || 'TIU';
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var title = '', desc = '';
    var h1 = doc.querySelector('h1');
    if (h1) title = h1.textContent.replace(/\s+/g, ' ').trim();
    var subs = [], general = [];
    var cur = null, lead = [], ability = '';
    function cleanTitle(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
    function flush() {
      if (!cur) return;
      cur.html = guideSectionHtml(cur.nodes);
      delete cur.nodes;
      (cur.kind === 'sub' ? subs : general).push(cur);
      cur = null;
    }
    Array.prototype.slice.call(doc.body.childNodes).forEach(function (n) {
      if (n.nodeType === 1 && n.tagName === 'H1') return;
      if (n.nodeType === 1 && n.tagName === 'H2') {
        var ht = cleanTitle(n.textContent);
        if (/^SKD CPNS 2026/i.test(ht)) { desc = ht; return; }
        if (track === 'TIU' && /KEMAMPUAN/.test(ht)) {
          flush();
          ability = guideTitleCase(ht.replace(/^\d+\.\s*KEMAMPUAN\s*/i, ''));
          lead = [n];
          return;
        }
        var li = guideLevelIndex(track, ht);
        if (li !== -1) {
          flush();
          cur = { kind: 'sub', idx: li, id: 'sub-' + li, title: guideLevelNames(track)[li],
            sub: track === 'TIU' ? '' : 'Kisi-kisi resmi KepmenPANRB 674/2026', nodes: lead.concat([n]) };
          lead = [];
          return;
        }
        flush();
        ability = '';
        cur = { kind: 'gen', id: 'gen-' + general.length, title: ht, sub: 'Panduan umum', nodes: lead.concat([n]) };
        lead = [];
        return;
      }
      if (track === 'TIU' && n.nodeType === 1 && n.tagName === 'H3') {
        var h3t = cleanTitle(n.textContent);
        var li3 = guideLevelIndex(track, h3t);
        if (li3 !== -1) {
          flush();
          cur = { kind: 'sub', idx: li3, id: 'sub-' + li3, title: guideLevelNames(track)[li3],
            sub: ability ? 'Kemampuan ' + ability : '', ability: ability || '', nodes: lead.concat([n]) };
          lead = [];
          return;
        }
        if (!cur) { lead.push(n); return; }
        cur.nodes.push(n);
        return;
      }
      if (!cur) { lead.push(n); return; }
      cur.nodes.push(n);
    });
    flush();
    subs.sort(function (a, b) { return a.idx - b.idx; });
    return { title: title || GUIDE_FILES[file], desc: desc, subs: subs, general: general };
  }
  function showGuidePicker() {
    guideCurrent = null;
    $('guide-picker').classList.remove('hidden');
    $('guide-sub').classList.add('hidden');
    $('guide-view').classList.add('hidden');
    $('guide-trick').classList.add('hidden');
    $('guide-trick-view').classList.add('hidden');
  }
  function showGuideSubs(file, ability) {
    var data = guideCache[file];
    if (!data) { loadGuide(file); return; }
    var track = GUIDE_TRACK[file] || 'TIU';
    guideCurrent = { file: file, ability: ability || null };
    $('guide-picker').classList.add('hidden');
    $('guide-view').classList.add('hidden');
    $('guide-trick').classList.add('hidden');
    $('guide-trick-view').classList.add('hidden');
    var list = $('guide-sub-list');
    list.innerHTML = '';
    function subCard(sec, num) {
      var b = document.createElement('button');
      b.className = 'menu-card mastery-card trk-' + track.toLowerCase();
      b.innerHTML = '<span class="mnum">' + num + '</span>' +
        '<span class="tx"><b>' + esc(sec.title) + '</b>' +
        (sec.sub ? '<span>' + esc(sec.sub) + '</span>' : '') + '</span>' +
        '<span class="chev">›</span>';
      b.addEventListener('click', function () { showGuideSection(file, sec.id); });
      return b;
    }
    /* Kartu kemampuan TIU: judul + jumlah isi ("3 sub-materi", dst.)
       supaya langsung ketahuan ada berapa di dalamnya (perintah Bos). */
    function abilityCard(ab, subs, num) {
      var b = document.createElement('button');
      b.className = 'menu-card mastery-card trk-' + track.toLowerCase();
      b.innerHTML = '<span class="mnum">' + num + '</span>' +
        '<span class="tx"><b>' + esc(ab.title) + '</b>' +
        '<span>' + subs.length + ' sub-materi: ' + esc(subs.map(function (s) { return s.title; }).join(', ')) + '</span></span>' +
        '<span class="chev">›</span>';
      b.addEventListener('click', function () { showGuideSubs(file, ab.key); });
      return b;
    }
    function generalGroup() {
      var h2 = document.createElement('p');
      h2.className = 'sub-group';
      h2.textContent = 'Panduan Umum';
      list.appendChild(h2);
      data.general.forEach(function (g) { list.appendChild(subCard(g, '§')); });
    }
    if (track === 'TIU' && !ability) {
      /* Level 2 TIU: 3 kartu kemampuan (Kepmen 674/2026) + Panduan Umum. */
      $('guide-sub-title').textContent = data.title;
      $('guide-sub-desc').textContent = (data.desc ? data.desc + ' — ' : '') + 'Pilih satu kemampuan untuk membuka sub-materinya.';
      $('guide-sub-back').innerHTML = '&lsaquo; Kembali ke Materi';
      var h0 = document.createElement('p');
      h0.className = 'sub-group';
      h0.textContent = 'Kemampuan';
      list.appendChild(h0);
      TIU_ABILITIES.forEach(function (ab, i) {
        var subs = data.subs.filter(function (s) { return s.ability === ab.key; });
        if (subs.length) list.appendChild(abilityCard(ab, subs, i + 1));
      });
      /* Jaga-jaga: sub-materi tanpa kemampuan (bila panduan berubah)
         tetap tampil apa adanya, tidak hilang. */
      var orphan = data.subs.filter(function (s) { return !s.ability; });
      if (orphan.length) {
        var hOr = document.createElement('p');
        hOr.className = 'sub-group';
        hOr.textContent = 'Sub-Materi';
        list.appendChild(hOr);
        orphan.forEach(function (s, i) { list.appendChild(subCard(s, i + 1)); });
      }
      generalGroup();
    } else if (track === 'TIU' && ability) {
      /* Level 3 TIU: hanya kartu sub-materi dalam satu kemampuan. */
      var ab = null;
      TIU_ABILITIES.forEach(function (a) { if (a.key === ability) ab = a; });
      if (!ab) ab = { key: ability, title: 'Kemampuan ' + ability };
      var subs = data.subs.filter(function (s) { return s.ability === ability; });
      $('guide-sub-title').textContent = ab.title;
      $('guide-sub-desc').textContent = 'Pilih satu sub-materi untuk membuka isinya.';
      $('guide-sub-back').innerHTML = '&lsaquo; Kembali ke Materi TIU';
      var h1 = document.createElement('p');
      h1.className = 'sub-group';
      h1.textContent = ab.title;
      list.appendChild(h1);
      subs.forEach(function (s, i) { list.appendChild(subCard(s, i + 1)); });
    } else {
      /* TWK/TKP: seperti sebelumnya — daftar sub-materi + Panduan Umum. */
      $('guide-sub-title').textContent = data.title;
      $('guide-sub-desc').textContent = (data.desc ? data.desc + ' — ' : '') + 'Pilih satu sub-materi untuk membuka isinya.';
      $('guide-sub-back').innerHTML = '&lsaquo; Kembali ke Materi';
      var h1b = document.createElement('p');
      h1b.className = 'sub-group';
      h1b.textContent = 'Sub-Materi';
      list.appendChild(h1b);
      data.subs.forEach(function (s, i) { list.appendChild(subCard(s, i + 1)); });
      generalGroup();
    }
    $('guide-sub').classList.remove('hidden');
    window.scrollTo(0, 0);
  }
  function showGuideSection(file, secId) {
    var data = guideCache[file];
    if (!data) return;
    var sec = null;
    data.subs.concat(data.general).forEach(function (s) { if (s.id === secId) sec = s; });
    if (!sec) return;
    guideCurrent = { file: file, sec: secId, ability: sec.ability || null };
    $('guide-picker').classList.add('hidden');
    $('guide-sub').classList.add('hidden');
    $('guide-trick').classList.add('hidden');
    $('guide-trick-view').classList.add('hidden');
    $('guide-view').classList.remove('hidden');
    $('guide-content').innerHTML = sec.html;
    $('guide-back').innerHTML = sec.ability
      ? '&lsaquo; Kembali ke Kemampuan ' + esc(sec.ability)
      : '&lsaquo; Kembali ke Daftar Sub-Materi ' + esc(GUIDE_TRACK[file] || '');
    window.scrollTo(0, 0);
  }
  function loadGuide(file) {
    if (!GUIDE_FILES[file]) file = 'guide.html';
    if (guideCache[file]) { showGuideSubs(file); return; }
    guideCurrent = { file: file };
    $('guide-picker').classList.add('hidden');
    $('guide-view').classList.add('hidden');
    $('guide-trick').classList.add('hidden');
    $('guide-trick-view').classList.add('hidden');
    $('guide-sub-title').textContent = GUIDE_FILES[file];
    $('guide-sub-desc').textContent = 'Memuat materi…';
    $('guide-sub-list').innerHTML = '';
    $('guide-sub').classList.remove('hidden');
    fetch(file).then(function (r) { return r.text(); }).then(function (html) {
      guideCache[file] = parseGuideSections(file, html);
      showGuideSubs(file);
    }).catch(function () {
      $('guide-sub-desc').textContent = 'Materi tidak dapat dimuat.';
    });
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('#guide-picker [data-guide]').forEach(function (b) {
    b.addEventListener('click', function () { loadGuide(b.getAttribute('data-guide')); });
  });
  $('guide-sub-back').addEventListener('click', function () {
    /* Level 3 TIU: kembali ke daftar 3 kemampuan; Level 2 / TWK / TKP:
       kembali ke pemilih Materi. */
    if (guideCurrent && guideCurrent.ability) showGuideSubs(guideCurrent.file);
    else showGuidePicker();
  });
  $('guide-back').addEventListener('click', function () {
    if (guideCurrent) showGuideSubs(guideCurrent.file, guideCurrent.ability); else showGuidePicker();
  });

  /* ---------- Menu Trik Cepat (rangkuman trik per jalur) ----------
     Kartu ke-4 di menu Materi, sejajar Materi TIU/TWK/TKP (perintah Bos
     2026-11-30). Isi: 3 infografis SKD CPNS 2026 yang dikirim Bos,
     ditampilkan LANGSUNG sebagai gambar, tanpa diubah apa pun —
     www/img/trik-cepat-tiu.jpg, trik-cepat-twk.jpg, trik-cepat-tkp.jpg.
     Gambar tampil utuh (lebar penuh, tinggi proporsional); ketuk gambar
     membuka penampil layar penuh dengan tombol zoom + / −, reset 1x,
     tutup, pinch dua jari, geser, dan ketuk dua kali (perintah Bos
     2026-11-30). Tabel Trik Cepat di tiap sub-materi TETAP — kartu ini
     hanya rangkuman. */
  var TRICK_HTML = {};
  TRICK_HTML.TIU =
    '<h2>Trik TIU</h2>' +
    '<p>Ketuk gambar untuk membuka tampilan besar — ada tombol zoom + / &minus;.</p>' +
    '<div class="trick-img"><img src="img/trik-cepat-tiu.jpg" alt="Infografis Trik Cepat TIU — SKD CPNS 2026"></div>';
  TRICK_HTML.TWK =
    '<h2>Trik TWK</h2>' +
    '<p>Ketuk gambar untuk membuka tampilan besar — ada tombol zoom + / &minus;.</p>' +
    '<div class="trick-img"><img src="img/trik-cepat-twk.jpg" alt="Infografis Trik Cepat TWK — SKD CPNS 2026"></div>';
  TRICK_HTML.TKP =
    '<h2>Trik TKP</h2>' +
    '<p>Ketuk gambar untuk membuka tampilan besar — ada tombol zoom + / &minus;.</p>' +
    '<div class="trick-img"><img src="img/trik-cepat-tkp.jpg" alt="Infografis Trik Cepat TKP — SKD CPNS 2026"></div>';
  function showTrickPicker() {
    guideCurrent = null;
    $('guide-picker').classList.add('hidden');
    $('guide-sub').classList.add('hidden');
    $('guide-view').classList.add('hidden');
    $('guide-trick-view').classList.add('hidden');
    var list = $('guide-trick-list');
    list.innerHTML = '';
    [['TIU', 'Trik TIU', 'Verbal, Numerik, Figural — trik cepat + rumus penting'],
     ['TWK', 'Trik TWK', '8 topik — kata kunci + trik cepat tiap topik'],
     ['TKP', 'Trik TKP', '6 topik — situasi umum + trik cepat tiap topik']].forEach(function (g, i) {
      var b = document.createElement('button');
      b.className = 'menu-card mastery-card trk-' + g[0].toLowerCase();
      b.innerHTML = '<span class="mnum">' + (i + 1) + '</span>' +
        '<span class="tx"><b>' + esc(g[1]) + '</b><span>' + esc(g[2]) + '</span></span>' +
        '<span class="chev">›</span>';
      b.addEventListener('click', function () { showTrickGroup(g[0]); });
      list.appendChild(b);
    });
    $('guide-trick').classList.remove('hidden');
    window.scrollTo(0, 0);
  }
  function showTrickGroup(track) {
    var html = TRICK_HTML[track];
    if (!html) return;
    $('guide-picker').classList.add('hidden');
    $('guide-sub').classList.add('hidden');
    $('guide-view').classList.add('hidden');
    $('guide-trick').classList.add('hidden');
    $('guide-trick-content').innerHTML = html;
    $('guide-trick-view-back').innerHTML = '&lsaquo; Kembali ke Trik Cepat';
    $('guide-trick-view').classList.remove('hidden');
    window.scrollTo(0, 0);
  }
  $('btn-guide-trick').addEventListener('click', showTrickPicker);
  $('guide-trick-back').addEventListener('click', showGuidePicker);
  $('guide-trick-view-back').addEventListener('click', showTrickPicker);
  /* Ketuk gambar trik cepat -> buka penampil layar penuh (zoom + / −,
     reset 1x, tutup, pinch dua jari, geser, ketuk dua kali).
     Perintah Bos 2026-11-30: tulisan infografis kecil, harus bisa dibaca. */
  $('guide-trick-content').addEventListener('click', function (e) {
    if (e.target && e.target.tagName === 'IMG') openTrickViewer(e.target);
  });

  /* ---------- Penampil zoom gambar Trik Cepat ---------- */
  var TRICK_ZOOM_MIN = 1, TRICK_ZOOM_MAX = 4, TRICK_ZOOM_STEP = 0.5;
  var trickZoom = { scale: 1, x: 0, y: 0 };
  var trickPointers = {}; /* pointerId -> {x, y} */
  var trickPinch = null; /* {dist, scale} saat dua jari */
  var trickDrag = null; /* {x, y, startX, startY, moved, t} saat satu jari */
  var trickLastTap = 0;
  function trickViewerEls() {
    return {
      viewer: $('trick-viewer'), stage: $('trick-viewer-stage'),
      img: $('trick-viewer-img'), scale: $('trick-viewer-scale')
    };
  }
  function trickApply() {
    var v = trickViewerEls();
    v.img.style.transform = 'translate(' + trickZoom.x + 'px,' + trickZoom.y + 'px) scale(' + trickZoom.scale + ')';
    v.scale.textContent = Math.round(trickZoom.scale * 100) + '%';
  }
  function trickClamp() {
    var v = trickViewerEls();
    var stageW = v.stage.clientWidth || 0, stageH = v.stage.clientHeight || 0;
    var dispW = v.img.clientWidth || 0, dispH = v.img.clientHeight || 0;
    if (!stageW || !stageH || !dispW || !dispH) return; /* tanpa layout (jsdom), biarkan bebas */
    var maxX = Math.max(0, (dispW * trickZoom.scale - stageW) / 2);
    var maxY = Math.max(0, (dispH * trickZoom.scale - stageH) / 2);
    trickZoom.x = Math.max(-maxX, Math.min(maxX, trickZoom.x));
    trickZoom.y = Math.max(-maxY, Math.min(maxY, trickZoom.y));
  }
  function trickSetScale(s, cx, cy) {
    /* Zoom ke s; titik (cx, cy) relatif ke tengah stage tetap di bawah
       jari. cx/cy = 0,0 berarti zoom dari tengah. */
    var old = trickZoom.scale;
    var ns = Math.max(TRICK_ZOOM_MIN, Math.min(TRICK_ZOOM_MAX, s));
    if (ns === old) { trickApply(); return; }
    var f = ns / old;
    trickZoom.x = cx - (cx - trickZoom.x) * f;
    trickZoom.y = cy - (cy - trickZoom.y) * f;
    trickZoom.scale = ns;
    if (ns === TRICK_ZOOM_MIN) { trickZoom.x = 0; trickZoom.y = 0; }
    trickClamp();
    trickApply();
  }
  function openTrickViewer(img) {
    var v = trickViewerEls();
    trickZoom = { scale: 1, x: 0, y: 0 };
    v.img.setAttribute('src', img.getAttribute('src') || '');
    v.img.setAttribute('alt', img.getAttribute('alt') || '');
    v.img.style.transform = '';
    v.viewer.classList.remove('hidden');
    try { document.body.style.overflow = 'hidden'; } catch (e) { /* abaikan */ }
    trickApply();
  }
  function closeTrickViewer() {
    var v = trickViewerEls();
    v.viewer.classList.add('hidden');
    try { document.body.style.overflow = ''; } catch (e) { /* abaikan */ }
    trickPointers = {}; trickPinch = null; trickDrag = null;
  }
  function trickStageCenter(v) {
    var r = v.stage.getBoundingClientRect ? v.stage.getBoundingClientRect() : null;
    if (!r) return { cx: 0, cy: 0 };
    return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
  }
  function trickOnPointerDown(e) {
    var v = trickViewerEls();
    if (v.viewer.classList.contains('hidden')) return;
    if (e.preventDefault) e.preventDefault();
    trickPointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (v.stage.setPointerCapture) { try { v.stage.setPointerCapture(e.pointerId); } catch (err) { /* abaikan */ } }
    var ids = Object.keys(trickPointers);
    if (ids.length === 2) {
      var a = trickPointers[ids[0]], b = trickPointers[ids[1]];
      trickPinch = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale: trickZoom.scale };
      trickDrag = null;
    } else if (ids.length === 1) {
      trickDrag = { x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY, moved: false, t: Date.now() };
      v.img.classList.add('no-anim');
    }
  }
  function trickOnPointerMove(e) {
    var v = trickViewerEls();
    if (!trickPointers[e.pointerId]) return;
    if (e.preventDefault) e.preventDefault();
    trickPointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(trickPointers);
    if (ids.length === 2 && trickPinch) {
      var a = trickPointers[ids[0]], b = trickPointers[ids[1]];
      var dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist > 0 && trickPinch.dist > 0) {
        var c = trickStageCenter(v);
        var mx = (a.x + b.x) / 2 - c.cx, my = (a.y + b.y) / 2 - c.cy;
        trickSetScale(trickPinch.scale * dist / trickPinch.dist, mx, my);
      }
    } else if (ids.length === 1 && trickDrag) {
      var dx = e.clientX - trickDrag.x, dy = e.clientY - trickDrag.y;
      if (Math.abs(e.clientX - trickDrag.startX) > 10 || Math.abs(e.clientY - trickDrag.startY) > 10) trickDrag.moved = true;
      trickDrag.x = e.clientX; trickDrag.y = e.clientY;
      if (trickZoom.scale > TRICK_ZOOM_MIN) {
        trickZoom.x += dx; trickZoom.y += dy;
        trickClamp(); trickApply();
      }
    }
  }
  function trickOnPointerUp(e) {
    var v = trickViewerEls();
    var wasTap = trickDrag && !trickDrag.moved && (Date.now() - trickDrag.t) < 500;
    delete trickPointers[e.pointerId];
    var ids = Object.keys(trickPointers);
    if (ids.length === 1) {
      /* Satu jari tersisa setelah pinch: lanjutkan sebagai drag. */
      var p = trickPointers[ids[0]];
      trickDrag = { x: p.x, y: p.y, startX: p.x, startY: p.y, moved: true, t: Date.now() };
      trickPinch = null;
    } else {
      trickDrag = null; trickPinch = null;
    }
    v.img.classList.remove('no-anim');
    if (wasTap) {
      var now = Date.now();
      if (now - trickLastTap < 300) {
        /* Ketuk dua kali: toggle 1x <-> 2x. */
        trickLastTap = 0;
        if (trickZoom.scale < 1.5) trickSetScale(2, 0, 0); else trickSetScale(1, 0, 0);
      } else {
        trickLastTap = now;
      }
    }
  }
  $('trick-viewer-zoom-in').addEventListener('click', function () { trickSetScale(trickZoom.scale + TRICK_ZOOM_STEP, 0, 0); });
  $('trick-viewer-zoom-out').addEventListener('click', function () { trickSetScale(trickZoom.scale - TRICK_ZOOM_STEP, 0, 0); });
  $('trick-viewer-reset').addEventListener('click', function () { trickSetScale(TRICK_ZOOM_MIN, 0, 0); });
  $('trick-viewer-close').addEventListener('click', closeTrickViewer);
  $('trick-viewer-stage').addEventListener('pointerdown', trickOnPointerDown);
  $('trick-viewer-stage').addEventListener('pointermove', trickOnPointerMove);
  $('trick-viewer-stage').addEventListener('pointerup', trickOnPointerUp);
  $('trick-viewer-stage').addEventListener('pointercancel', trickOnPointerUp);
  /* Pindah tab saat penampil terbuka: tutup penampil supaya tidak
     menutupi layar lain. */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-tab]') : null;
    if (t) closeTrickViewer();
  });

  function renderTitleBadge() {
    var badge = $('title-badge');
    /* Bingkai Beranda (keputusan Bos 2026-11-28, dikunci): emas HANYA
       bila simulasi SKD >= 500; bila tidak, bingkai safir bila gelar
       Master CPNS berasal dari jalur Bos 5; emas menang bila keduanya
       tercapai; bila belum ada keduanya, tanpa bingkai. Kedua class
       tidak pernah aktif bersamaan. */
    var hero = document.querySelector('.hero');
    var frame = homeFrame();
    var gold = frame === 'gold';
    var boss = frame === 'boss';
    if (hero) { hero.classList.toggle('gold-frame', gold); hero.classList.toggle('boss-frame', boss); }
    if (!badge) return;
    if (state.titles.length > 0) {
      badge.style.display = 'block';
      badge.innerHTML = '&#127942; Gelar: <b>' + esc(state.titles.map(function (t) { return t.title; }).join(' · ')) + '</b>';
      /* Bingkai lencana gelar Master CPNS di Beranda — aturan sama
         seperti logo: emas bila simulasi >= 500, safir bila Master
         berasal dari jalur Bos 5 (dan emas belum tercapai). */
      badge.classList.toggle('gold-frame', gold && hasMasterCpns(state.titles));
      badge.classList.toggle('boss-frame', boss && hasMasterCpns(state.titles));
    } else {
      badge.style.display = 'none';
      badge.classList.remove('gold-frame');
      badge.classList.remove('boss-frame');
    }
  }

  /* ---------- Profil (menu Profil, dikunci Bos 2026-11-30) ----------
     Avatar bulat di pojok kanan atas hero Beranda; ketuk -> layar Profil.
     Isi: nama akun (dari sesi login), pengingat belajar (pengaturan lokal
     saja — bukan notifikasi sistem), gelar yang didapatkan (data gelar
     yang sudah ada). Foto profil disimpan per perangkat di localStorage
     sebagai data URL, dikecilkan dulu max 256px. Aturan gelar TIDAK
     diubah di sini — hanya dibaca dan ditampilkan. */
  var PROFILE_PHOTO_KEY = 'mc_profile_photo_v1';
  var PROFILE_NAME_KEY = 'mc_profile_name_v1';
  var PROFILE_REMINDER_KEY = 'mc_profile_reminder_v1';
  function loadProfilePhoto() { try { return localStorage.getItem(PROFILE_PHOTO_KEY) || ''; } catch (e) { return ''; } }
  function loadProfileName() { try { return localStorage.getItem(PROFILE_NAME_KEY) || ''; } catch (e) { return ''; } }
  function saveProfileName(v) { try { localStorage.setItem(PROFILE_NAME_KEY, v); } catch (e) { /* abaikan */ } }
  function loadReminder() {
    try { var o = JSON.parse(localStorage.getItem(PROFILE_REMINDER_KEY) || 'null'); if (o && typeof o === 'object') return { on: !!o.on, time: o.time || '19:00' }; } catch (e) { /* abaikan */ }
    return { on: false, time: '19:00' };
  }
  function saveReminder(r) { try { localStorage.setItem(PROFILE_REMINDER_KEY, JSON.stringify(r)); } catch (e) { /* abaikan */ } applyReminderSchedule(r); }
  /* ---------- Penjadwalan pengingat belajar ----------
     APK (native): bridge AndroidReminder di MainActivity menjadwalkan
     alarm harian lewat AlarmManager — notifikasi sistem muncul walau
     aplikasi tertutup (dijadwalkan ulang otomatis tiap hari + setelah
     HP di-restart). Web/preview: Notifications API bila diizinkan;
     bila tidak tersedia/ditolak, pengingat muncul di dalam aplikasi
     saat halaman sedang dibuka. */
  var REMINDER_SHOWN_KEY = 'mc_profile_reminder_shown_v1';
  var REMINDER_TITLE = 'Master CPNS — Waktunya Belajar';
  var REMINDER_BODY = 'Saatnya latihan soal CPNS hari ini. Buka aplikasi dan lanjutkan progresmu!';
  var reminderWebTimer = null;
  var reminderWebInterval = null;
  function reminderParseTime(time) {
    var m = /^(\d{1,2}):(\d{2})$/.exec(time || '');
    if (!m) return null;
    var h = parseInt(m[1], 10), mn = parseInt(m[2], 10);
    if (h < 0 || h > 23 || mn < 0 || mn > 59) return null;
    return { h: h, m: mn };
  }
  /* Milidetik sampai kemunculan berikutnya dari jam "HH:MM" (hari ini
     bila belum lewat, besok bila sudah lewat). */
  function reminderNextTriggerMs(time) {
    var p = reminderParseTime(time) || { h: 19, m: 0 };
    var now = new Date();
    var t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), p.h, p.m, 0, 0);
    if (t.getTime() <= now.getTime()) t.setDate(t.getDate() + 1);
    return t.getTime() - now.getTime();
  }
  function reminderShowBanner() {
    var b = $('reminder-banner');
    if (b) b.style.display = 'flex';
  }
  /* Pengingat di dalam aplikasi (fallback web): tampil sekali per hari. */
  function reminderFireInApp() {
    var today = new Date().toDateString();
    var shown = '';
    try { shown = localStorage.getItem(REMINDER_SHOWN_KEY) || ''; } catch (e) { /* abaikan */ }
    if (shown === today) return;
    try { localStorage.setItem(REMINDER_SHOWN_KEY, today); } catch (e) { /* abaikan */ }
    reminderShowBanner();
  }
  /* Jalur web/preview: Notifications API bila diizinkan, kalau tidak
     pengingat di dalam aplikasi (cek tiap 20 detik, hanya saat halaman
     sedang dibuka). */
  function reminderArmWeb(r) {
    if (reminderWebTimer) { clearTimeout(reminderWebTimer); reminderWebTimer = null; }
    if (reminderWebInterval) { clearInterval(reminderWebInterval); reminderWebInterval = null; }
    if (!r.on) return;
    if (typeof window.Notification !== 'undefined' && window.Notification) {
      if (window.Notification.permission === 'granted') {
        reminderWebTimer = setTimeout(function () {
          try { new window.Notification(REMINDER_TITLE, { body: REMINDER_BODY }); }
          catch (e) { reminderFireInApp(); }
          reminderArmWeb(r); // persenjatai lagi untuk besok
        }, Math.max(1000, reminderNextTriggerMs(r.time)));
        return;
      }
      if (window.Notification.permission === 'default') {
        try {
          var pr = window.Notification.requestPermission();
          if (pr && pr.then) pr.then(function () { reminderArmWeb(r); }).catch(function () { reminderArmWeb(r); });
        } catch (e) { /* lanjut ke fallback di bawah */ }
      }
    }
    reminderWebInterval = setInterval(function () {
      var now = new Date();
      var hh = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
      if (hh === (r.time || '19:00')) reminderFireInApp();
    }, 20000);
  }
  /* Terapkan jadwal pengingat: native bila ada bridge AndroidReminder
     (APK), kalau tidak jalur web. Dipanggil tiap kali pengaturan diubah
     dan sekali saat aplikasi dibuka. */
  function applyReminderSchedule(r) {
    try {
      if (typeof window.AndroidReminder !== 'undefined' && window.AndroidReminder) {
        if (r.on) window.AndroidReminder.schedule(r.time || '19:00');
        else window.AndroidReminder.cancel();
        return;
      }
    } catch (e) { /* jatuh ke jalur web */ }
    reminderArmWeb(r);
  }
  function profileAccountEmail() { return (Auth.session && Auth.session.email) || ''; }
  function profileDisplayName() {
    var n = loadProfileName();
    if (n) return n;
    var em = profileAccountEmail();
    return em ? em.split('@')[0] : 'Peserta CPNS';
  }
  function profileInitial() { return (profileDisplayName() || '?').charAt(0).toUpperCase(); }
  /* Gambar avatar di Beranda + layar Profil (foto bila ada, huruf awal bila belum). */
  function renderAvatar() {
    var photo = loadProfilePhoto();
    var initial = profileInitial();
    [['avatar-img', 'avatar-initial'], ['profile-avatar-img', 'profile-avatar-initial']].forEach(function (pair) {
      var img = $(pair[0]), ini = $(pair[1]);
      if (!img || !ini) return;
      if (photo) { img.src = photo; img.style.display = 'block'; ini.style.display = 'none'; }
      else { img.removeAttribute('src'); img.style.display = 'none'; ini.textContent = initial; ini.style.display = 'flex'; }
    });
  }
  function handleProfilePhotoFile(file) {
    if (!file || !file.type || file.type.indexOf('image/') !== 0) return;
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 256, w = img.width, h = img.height;
        var scale = Math.min(1, max / Math.max(w, h));
        var cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(w * scale));
        cv.height = Math.max(1, Math.round(h * scale));
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        try { localStorage.setItem(PROFILE_PHOTO_KEY, cv.toDataURL('image/jpeg', 0.85)); } catch (e) { /* abaikan: penyimpanan penuh */ }
        renderAvatar();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }
  /* Isi layar Profil: nama akun, pengingat, daftar gelar (diraih / terkunci + cara meraihnya). */
  function renderProfile() {
    var em = profileAccountEmail();
    var nameEl = $('profile-name'); if (nameEl) nameEl.textContent = profileDisplayName();
    var emEl = $('profile-email'); if (emEl) emEl.textContent = em ? 'Masuk sebagai ' + em : '';
    var inp = $('profile-display-name'); if (inp && document.activeElement !== inp) inp.value = loadProfileName();
    var r = loadReminder();
    var on = $('profile-reminder-on'); if (on) on.checked = r.on;
    var tm = $('profile-reminder-time'); if (tm) tm.value = r.time;
    var list = $('profile-titles');
    if (list) {
      var earned = {};
      state.titles.forEach(function (t) { earned[t.title] = t; });
      var html = '';
      /* Bingkai koleksi gelar di Profil (Bos 2026-12-01, dikunci):
         bingkai BERTINGKAT — makin tinggi tingkatannya, makin mewah
         (garis makin tebal, glow makin kuat, hiasan bertambah: B3/B4
         bintang, B5 berlian; SKD: Pemula polos, Madya garis ganda +
         bintang, Utama mahkota + glow kuat, Master CPNS paling wow).
         Yang belum diraih tetap menampilkan jenjangnya, tapi redup
         + gembok (CSS .title-item:not(.earned)). BOSS_FRAME dipakai
         bersama menu Ujian (lihat LEVEL_FRAME di atas). */
      TRACK_ORDER.forEach(function (tr) {
        for (var tier = 1; tier <= 5; tier++) {
          var nm = bossTitleFor(tr, tier);
          var got = earned[nm];
          html += '<li class="title-item ' + BOSS_FRAME[tier] + (got ? ' earned' : '') + '"><span class="title-ico">' + (got ? '&#10003;' : '&#128274;') + '</span><span class="title-tx"><b>' + esc(nm) + '</b><small>' + (got ? 'Diraih ' + new Date(got.t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Kalahkan Bos ' + tier + ' ' + tr + ' dengan nilai sempurna') + '</small></span><span class="title-pin">' + tier + '</span></li>';
        }
      });
      /* Gelar tingkat SKD — di bawah gelar bos, sebelum Master CPNS. */
      [1, 2, 3].forEach(function (pkg) {
        var st = SKD_TIER[pkg];
        var got = earned[st.title];
        var ico = got ? (pkg === 1 ? '&#10003;' : pkg === 2 ? '&#11088;' : '&#128081;') : '&#128274;';
        html += '<li class="title-item frame-skd' + pkg + (got ? ' earned' : '') + '"><span class="title-ico">' + ico + '</span><span class="title-tx"><b>' + esc(st.title) + '</b><small>' + (got ? 'Diraih ' + new Date(got.t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Lulus Simulasi SKD Paket ' + pkg + ' (ketiga passing grade) dengan total \u2265 ' + st.min) + '</small></span><span class="title-pin">' + ['I', 'II', 'III'][pkg - 1] + '</span></li>';
      });
      var mc = earned['Master CPNS'];
      /* Bingkai Master CPNS memakai yang SUDAH ADA: gold-frame bila via
         SKD >= 500, boss-frame bila via Bos 5 — paling wow di koleksi.
         (Aturan lama "bila LULUS" sudah dihapus Bos 2026-12-01;
         teks usang "atau lulus Simulasi SKD" di bawah ini juga diperbaiki.) */
      /* Bila belum diraih, tampilkan bingkai emas (redup) supaya latar
         emasnya kelihatan — Bos 2026-12-01: latar jangan menyatu dengan
         halaman seperti transparan. */
      var mcFrame = mc ? homeFrame() : 'gold';
      html += '<li class="title-item master' + (mc ? ' earned' : '') + (mcFrame === 'gold' ? ' gold-frame' : mcFrame === 'boss' ? ' boss-frame' : '') + '"><span class="title-ico">' + (mc ? '&#127942;' : '&#128274;') + '</span><span class="title-tx"><b>Master CPNS</b><small>' + (mc ? 'Diraih ' + new Date(mc.t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Kalahkan Bos 5 ketiga jalur, atau total Simulasi SKD \u2265 500') + '</small></span><span class="title-pin">&#128081;</span></li>';
      list.innerHTML = html;
      var emp = $('profile-titles-empty');
      if (emp) emp.style.display = state.titles.length ? 'none' : 'block';
    }
    renderAvatar();
  }

  /* ---------- Jalur Penguasaan (Level 1-10 + BOS) ---------- */
  function renderMasteryList() {
    var box = $('mastery-list');
    box.innerHTML = '';
    var mpEl = $('mastery-progress');
    if (mpEl) mpEl.style.display = '';
    var trackBack = $('btn-mastery-track-back');
    /* Pemilih menu: kartu berlapis (TWK / TIU / TKP / Ujian Simulasi SKD),
       lalu Riwayat Latihan dan Soal yang Salah. TWK, TIU dan TKP punya
       tingkat, bos, dan simulasi sendiri — tidak pernah digabung.
       Ujian Simulasi SKD berisi Simulasi SKD dan Ranking SKD. */
    if (!state.trackSel) {
      if (trackBack) trackBack.style.display = 'none';
      /* Teks pengantar "Pilih satu menu ..." DIHAPUS (Bos 2026-12-01 ~21:00):
         terlalu ramai di atas menu Ujian. Elemen disembunyikan di menu
         utama; di submenu teks kontekstualnya tetap tampil (display
         direset di awal renderMasteryList). Keterangan merah 2 opsi
         buka kunci (unlock-note) TIDAK dihapus — itu elemen terpisah. */
      $('mastery-progress').style.display = 'none';
      /* URUTAN BARU menu Ujian (dikunci Bos 2026-11-30, "Iya tata ulang",
         ditambah Bank Soal Training paling atas oleh Bos 2026-12-01):
         Bank Soal Training, TWK, TIU, TKP, Ujian Simulasi SKD,
         TRY OUT Nasional, Riwayat Latihan, Soal yang Salah (PALING
         TERAKHIR). Menggantikan aturan 2026-11-28 yang menaruh Soal
         yang Salah & Riwayat paling atas. TRY OUT Nasional ditambah
         2026-11-30 tepat di bawah kartu SKD. Hanya urutan tampilan
         kartu; aturan main dan urutan soal SKD TIDAK berubah. */
      var wbTotal = wrongBankTotal();
      var wbCard = document.createElement('button');
      wbCard.className = 'menu-card mastery-card';
      wbCard.innerHTML =
        '<span class="mnum">✘</span>' +
        '<span class="tx"><b>Soal yang Salah</b>' +
        '<span>' + (wbTotal === 0 ? 'Belum ada soal yang salah. Bagus sekali!' : wbTotal + ' soal salah menunggu diperbaiki') + '</span>' +
        '<span class="prog">Perbaiki sampai semua benar — soal yang sudah benar keluar dari daftar.</span></span>' +
        '<span class="chev">›</span>';
      wbCard.addEventListener('click', function () { showScreen('wrongbank'); });
      var histTotal = loadHistory().length;
      var histCard = document.createElement('button');
      histCard.className = 'menu-card mastery-card';
      histCard.innerHTML =
        '<span class="mnum">&#128344;</span>' +
        '<span class="tx"><b>Riwayat Latihan</b>' +
        '<span>' + (histTotal === 0 ? 'Belum ada riwayat latihan.' : histTotal + ' percobaan tercatat') + '</span>' +
        '<span class="prog">Semua percobaan latihan, simulasi, dan bos — dikelompokkan per tingkat, lengkap dengan skor dan tanggal.</span></span>' +
        '<span class="chev">›</span>';
      histCard.addEventListener('click', function () { showScreen('riwayat'); });
      /* Kartu Bank Soal Training (menu baru Bos 2026-12-01): PALING ATAS
         di menu Ujian, di atas kartu TWK. Diklik membuka daftar cakupan
         (TWK/TIU/TKP) lalu sub-materi — bukan langsung mulai ujian.
         Terbuka untuk semua pengguna (trial + berbayar). */
      var trTotal = trainingBank().length;
      var trainingCard = document.createElement('button');
      trainingCard.className = 'menu-card mastery-card trk-training';
      trainingCard.innerHTML =
        '<span class="mnum">&#128218;</span>' +
        '<span class="tx"><b>Bank Soal Training</b>' +
        '<span>' + trTotal.toLocaleString('id-ID') + ' soal &middot; TWK ' + trainingCountOf('TWK') + ' + TIU ' + trainingCountOf('TIU') + ' + TKP ' + trainingCountOf('TKP') + '</span>' +
        '<span class="prog">Latihan per sub-materi &middot; soal diacak tiap sesi &middot; ada pembahasan sesudah selesai.</span></span>' +
        '<span class="chev">›</span>';
      trainingCard.addEventListener('click', function () {
        state.trackSel = 'TRAINING'; renderMasteryList();
      });
      /* Keterangan 2 opsi buka kunci (Bos 2026-12-01 ~20:32, dikunci):
         di ATAS menu Ujian, sebelum kartu Bank Soal Training. Tampil
         untuk SEMUA pengguna (penjelasan aturan); bila sudah terbuka
         lewat opsi 2, berubah jadi penanda sukses. */
      var unlockNote = document.createElement('div');
      unlockNote.className = 'unlock-note' + (tryoutUnlocked() ? ' unlocked' : '');
      unlockNote.textContent = tryoutUnlocked()
        ? '✅ Semua kunci terbuka — lulus Try Out ≥350'
        : '🔓 Cara membuka semua kunci — ada 2 opsi: Opsi 1: tiap tingkat nilainya harus 100 untuk membuka tingkat berikutnya. Setelah semua Bos (Bos 1–5 di TWK, TIU, TKP) dikalahkan, Simulasi SKD terbuka. Opsi 2: lulus Try Out Nasional (TWK ≥65, TIU ≥80, TKP ≥166) dengan total minimal 350 — semua tingkat, bos, dan paket Simulasi SKD langsung terbuka. Opsi 2 khusus pengguna berbayar.';
      box.appendChild(unlockNote);
      box.appendChild(trainingCard);
      ['TWK', 'TIU', 'TKP'].forEach(function (tr) {
        var order = trackOrderOf(tr);
        var qs = trackQuestionsOf(tr);
        var done = order.filter(function (m) { return levelPerfect(m.key, qs, state.best, state.typeBest, tr); }).length;
        var bosses = [1, 2, 3, 4, 5].filter(function (t) { return hasTitle(state.titles, t, tr); }).length;
        var card = document.createElement('button');
        card.className = 'menu-card mastery-card trk-' + tr.toLowerCase();
        card.innerHTML =
          '<span class="mnum">' + esc(tr) + '</span>' +
          '<span class="tx"><b>Ujian ' + esc(tr) + '</b>' +
          '<span>' + esc(TRACKS[tr].label) + ' · ' + qs.length + ' soal · ' + order.length + ' tingkat · 5 bos</span>' +
          '<span class="prog' + (done === order.length ? ' done' : '') + '">Progress: ' + done + ' dari ' + order.length + ' tingkat lulus 100 · ' + bosses + ' dari 5 bos dikalahkan</span></span>' +
          '<span class="chev">›</span>';
        card.addEventListener('click', function () {
          state.trackSel = tr; state.track = tr; renderMasteryList();
        });
        box.appendChild(card);
        if (tr === 'TKP') {
          /* Kartu Ujian Simulasi SKD (urutan baru Bos 2026-11-30): kartu
             sendiri sejajar TWK/TIU/TKP, tepat di bawah TKP. Diklik
             membuka submenu (Simulasi SKD + Ranking SKD) — bukan
             langsung mulai ujian. Nama lengkap "Ujian Simulasi SKD"
             dikoreksi Bos 2026-11-30 (bukan sekadar "SKD"). */
          var skdMenuCard = document.createElement('button');
          skdMenuCard.className = 'menu-card mastery-card skd-card trk-skd';
          skdMenuCard.innerHTML =
            '<span class="mnum">SKD</span>' +
            '<span class="tx"><b>Ujian Simulasi SKD</b>' +
            '<span>110 soal &middot; 100 menit &middot; TWK 30 + TIU 35 + TKP 45</span>' +
            '<span class="prog">Passing grade: TWK 65 &middot; TIU 80 &middot; TKP 166</span></span>' +
            '<span class="chev">›</span>';
          skdMenuCard.addEventListener('click', function () {
            state.trackSel = 'SKD'; renderMasteryList();
          });
          box.appendChild(skdMenuCard);
          /* Kartu TRY OUT Nasional (2026-11-30, tepat di bawah kartu
             SKD): TIDAK DIKUNCI — tanpa class 'locked', tanpa badge,
             tanpa pemanggilan masteryUnlocked / bossUnlockedTier /
             hasTitle (meniru kartu SKD). Diklik membuka submenu
             Try Out (Try Out + Ranking Try Out), bukan langsung ujian. */
          var tryoutMenuCard = document.createElement('button');
          tryoutMenuCard.className = 'menu-card mastery-card tryout-card trk-tryout';
          tryoutMenuCard.innerHTML =
            '<span class="mnum">TO</span>' +
            '<span class="tx"><b>TRY OUT Nasional</b>' +
            '<span>110 soal &middot; 100 menit &middot; TWK 30 + TIU 35 + TKP 45</span>' +
            '<span class="prog">Passing grade: TWK 65 &middot; TIU 80 &middot; TKP 166</span></span>' +
            '<span class="chev">›</span>';
          tryoutMenuCard.addEventListener('click', function () {
            state.trackSel = 'TRYOUT'; renderMasteryList();
          });
          box.appendChild(tryoutMenuCard);
        }
      });
      /* 5. TRY OUT Nasional (di atas, setelah kartu SKD), 6. Riwayat
         Latihan, 7. Soal yang Salah (PALING TERAKHIR — Bos
         2026-11-30). Kartu Simulasi SKD dan Ranking SKD TIDAK lagi di
         sini — keduanya ada di dalam submenu Ujian Simulasi SKD
         (klik kartu SKD di atas). */
      box.appendChild(histCard);
      box.appendChild(wbCard);
      return;
    }
    var track = state.trackSel;
    var order = trackOrderOf(track);
    var tqs = trackQuestionsOf(track);
    if (trackBack) {
      trackBack.style.display = 'block';
      trackBack.onclick = function () { state.trackSel = null; renderMasteryList(); };
    }
    if (track === 'SKD') {
      /* Submenu Ujian Simulasi SKD — 3 PAKET (Bos 2026-12-01, dikunci):
         Paket 1/2/3 (kesulitan bertingkat), lalu Ranking SKD 1/2/3
         (terpisah, tidak digabung). Ketiga paket + ranking KHUSUS
         BERBAYAR (trial tidak bisa membuka). Rantai buka (BARU, Bos
         2026-12-01 ~22:07–22:14): gerbang bos dulu (semua Bos 1–5 di
         TWK/TIU/TKP) untuk Paket 1; Paket 2 bila Paket 1 total minimal
         325 + ketiga bagian lulus; Paket 3 bila Paket 2 total minimal
         350 + ketiga bagian lulus (nilai terbaik, boleh mengulang).
         Keterangan di bawah tiap paket: syarat buka + syarat lulus
         tiap bagian + total minimal gelarnya. */
      $('mastery-progress').textContent = 'Ujian Simulasi SKD: 3 paket, 110 soal tiap paket, 100 menit. Nilai dihitung server. Simulasi SKD terbuka setelah semua Bos (Bos 1–5 di TWK, TIU, dan TKP) dikalahkan. Paket 2 terbuka bila Paket 1 total minimal 325 dan ketiga bagian lulus; Paket 3 terbuka bila Paket 2 total minimal 350 dan ketiga bagian lulus (nilai terbaik, boleh mengulang). Atau ketiganya sekaligus bila lulus Try Out Nasional dengan total ≥350 (khusus berbayar).' + (tryoutUnlocked() ? ' Ketiga paket sudah terbuka — lulus Try Out ≥350.' : '');
      var SKD_PKG_INFO = [
        { pkg: 1, diff: '', gelar: 'Total \u2265325 = gelar Master CPNS Pemula.', rantai: 'Terbuka setelah semua Bos (Bos 1–5 di TWK, TIU, TKP) dikalahkan.' },
        { pkg: 2, diff: ' · lebih susah dari Paket 1', gelar: 'Total \u2265400 = gelar Master CPNS Madya.', rantai: 'Terbuka bila Simulasi SKD 1 total minimal 325 dan TWK \u226565, TIU \u226580, TKP \u2265166 lulus (nilai terbaik), atau lulus Try Out Nasional total \u2265350.' },
        { pkg: 3, diff: ' · paling susah', gelar: 'Total \u2265450 = gelar Master CPNS Utama.', rantai: 'Terbuka bila Simulasi SKD 2 total minimal 350 dan TWK \u226565, TIU \u226580, TKP \u2265166 lulus (nilai terbaik), atau lulus Try Out Nasional total \u2265350.' }
      ];
      SKD_PKG_INFO.forEach(function (info) {
        var pkg = info.pkg;
        var trial = isTrialUser();
        var chainLocked = !trial && !skdUnlocked(pkg);
        var locked = trial || chainLocked;
        /* Pin lencana kartu SKD (Bos 2026-12-01 ~21:06, dikunci; tempat
           SELALU ada sejak ~21:21): slot pin selalu dirender — menyala
           penuh bila gelar paket itu sudah diraih (lulus: ketiga passing
           grade + total ≥ minimum gelarnya), redup (class dim) bila
           belum. Isi angka Romawi paket. */
        var skdTitleEarned = (state.titles || []).some(function (t) { return t.title === SKD_TIER[pkg].title; });
        var card = document.createElement('button');
        card.className = 'menu-card mastery-card skd-card trk-skd' + (locked ? ' locked' : '');
        card.innerHTML =
          '<span class="mnum">SKD</span>' +
          '<span class="tx"><b>' + skdPkgName(pkg) + '</b>' +
          '<span>110 soal baru &middot; 100 menit &middot; TWK 1&ndash;30, TIU 31&ndash;65, TKP 66&ndash;110' + info.diff + '</span>' +
          '<span class="prog">Passing grade: TWK 65 &middot; TIU 80 &middot; TKP 166</span>' +
          '<span class="prog">Lulus bila ketiga materi mencapai passing grade-nya. ' + info.gelar + (info.rantai ? ' ' + info.rantai : '') + '</span>' +
          (chainLocked ? '<span class="prog lock-reason">' + esc(skdLockReason(pkg)) + '</span>' : '') +
          (trial ? '<span class="paid-badge">&#128274; Khusus Berbayar &middot; Rp59.000 sekali bayar untuk selamanya</span>' : '') +
          (chainLocked ? '<span class="badge lock">Terkunci</span>' : '') + '</span>' +
          '<span class="card-pin skd-pin' + (skdTitleEarned ? '' : ' dim') + '">' + ['I', 'II', 'III'][pkg - 1] + '</span>' +
          '<span class="chev">›</span>';
        card.addEventListener('click', function () {
          if (isTrialUser()) { mcShowPayUpgrade(); return; }
          if (!skdUnlocked(pkg)) {
            $('mastery-progress').textContent = skdPkgName(pkg) + ' masih terkunci — ' + skdLockReason(pkg);
            return;
          }
          startSimSKD(pkg);
        });
        box.appendChild(card);
      });
      [1, 2, 3].forEach(function (pkg) {
        var rankCard = document.createElement('button');
        var rankTrial = isTrialUser();
        rankCard.className = 'menu-card mastery-card trk-skd' + (rankTrial ? ' locked' : '');
        rankCard.innerHTML =
          '<span class="mnum">&#127942;</span>' +
          '<span class="tx"><b>Ranking SKD' + (' ' + pkg) + '</b>' +
          '<span>Peringkat semua peserta ' + skdPkgName(pkg) + '</span>' +
          '<span class="prog">Butuh internet &middot; nilai dihitung server dari jawaban.</span>' +
          (rankTrial ? '<span class="paid-badge">&#128274; Khusus Berbayar &middot; Rp59.000 sekali bayar untuk selamanya</span>' : '') + '</span>' +
          '<span class="chev">›</span>';
        rankCard.addEventListener('click', function () { skdRankingReturn = 'mastery'; showScreen(pkg > 1 ? 'ranking-skd' + pkg : 'ranking'); });
        box.appendChild(rankCard);
      });
      return;
    }
    if (track === 'TRYOUT') {
      /* Submenu TRY OUT Nasional: isinya dua kartu — Try Out Nasional,
         lalu Ranking Try Out PALING BAWAH. Tombol kembali ke pilihan
         menu. TANPA gate apa pun (§8 BLUEPRINT — tidak dikunci). */
      $('mastery-progress').textContent = 'TRY OUT Nasional: Try Out 110 soal, 100 menit. Nilai dihitung dari jawabanmu. Lulus Try Out dengan total ≥350 (ketiga bagian lolos passing grade) membuka semua tingkat, bos, dan ketiga paket Simulasi SKD sekaligus — khusus pengguna berbayar.' + (tryoutUnlocked() ? ' Syarat sudah tercapai — semua kunci sudah terbuka.' : '');
      var tryoutCard = document.createElement('button');
      tryoutCard.className = 'menu-card mastery-card tryout-card trk-tryout';
      tryoutCard.innerHTML =
        '<span class="mnum">TO</span>' +
        '<span class="tx"><b>Try Out Nasional</b>' +
        '<span>110 soal baru &middot; 100 menit &middot; TWK 1&ndash;30, TIU 31&ndash;65, TKP 66&ndash;110</span>' +
        '<span class="prog">Passing grade: TWK 65 &middot; TIU 80 &middot; TKP 166</span></span>' +
        '<span class="chev">›</span>';
      tryoutCard.addEventListener('click', function () { startTryout(); });
      box.appendChild(tryoutCard);
      var rankTryoutCard = document.createElement('button');
      var toRankTrial = isTrialUser();
      rankTryoutCard.className = 'menu-card mastery-card trk-tryout' + (toRankTrial ? ' locked' : '');
      rankTryoutCard.innerHTML =
        '<span class="mnum">&#127942;</span>' +
        '<span class="tx"><b>Ranking Try Out</b>' +
        '<span>Peringkat nasional peserta Try Out Nasional</span>' +
        '<span class="prog">Terpisah dari Ranking SKD &middot; butuh internet untuk peringkat nasional.</span>' +
        (toRankTrial ? '<span class="paid-badge">&#128274; Khusus Berbayar &middot; Rp59.000 sekali bayar untuk selamanya</span>' : '') + '</span>' +
        '<span class="chev">›</span>';
      rankTryoutCard.addEventListener('click', function () { tryoutRankingReturn = 'mastery'; showScreen('ranking-tryout'); });
      box.appendChild(rankTryoutCard);
      return;
    }
    if (track === 'TRAINING') {
      /* Bank Soal Training: pilih cakupan (TWK/TIU/TKP). */
      $('mastery-progress').textContent = 'Bank Soal Training: pilih satu cakupan — TWK, TIU, atau TKP — lalu pilih sub-materi untuk berlatih.';
      TRAINING_TRACKS.forEach(function (tr) {
        var n = trainingCountOf(tr.key);
        var card = document.createElement('button');
        card.className = 'menu-card mastery-card trk-' + tr.key.toLowerCase();
        card.innerHTML =
          '<span class="mnum">' + esc(tr.key) + '</span>' +
          '<span class="tx"><b>Bank Soal Training &middot; ' + esc(tr.key) + '</b>' +
          '<span>' + esc(tr.label) + ' &middot; ' + n + ' soal</span>' +
          '<span class="prog">Latihan per sub-materi &middot; soal diacak tiap sesi.</span></span>' +
          '<span class="chev">›</span>';
        card.addEventListener('click', function () { state.trackSel = 'TRAINING-' + tr.key; renderMasteryList(); });
        box.appendChild(card);
      });
      return;
    }
    if (track === 'TRAINING-TWK' || track === 'TRAINING-TIU' || track === 'TRAINING-TKP') {
      /* Bank Soal Training: daftar sub-materi satu cakupan. Tombol
         kembali mengarah ke daftar cakupan (bukan ke menu Ujian). */
      var trk = track.split('-')[1];
      var subs = TRAINING_SUBS[trk];
      $('mastery-progress').textContent = 'Bank Soal Training · ' + trk + ': pilih satu sub-materi untuk berlatih.';
      if (trackBack) {
        trackBack.style.display = 'block';
        trackBack.onclick = function () { state.trackSel = 'TRAINING'; renderMasteryList(); };
      }
      subs.forEach(function (s, idx) {
        var qs = trainingQuestionsOf(trk, s.cat);
        var free = isTrialUser();
        var quota = free ? trainingFreeQuota(qs.length) : qs.length;
        var card = document.createElement('button');
        card.className = 'menu-card mastery-card trk-' + trk.toLowerCase();
        card.innerHTML =
          '<span class="mnum">' + (idx + 1) + '</span>' +
          '<span class="tx"><b>' + esc(s.name) + '</b>' +
          (free
            ? '<span>' + qs.length + ' soal &middot; paket gratis ' + quota + ' soal &middot; 1 menit per soal</span>' +
              '<span class="prog">Paket gratis ' + quota + ' soal pertama &middot; sisanya terkunci (khusus berbayar) &middot; diacak tiap sesi.</span>'
            : '<span>' + qs.length + ' soal &middot; 1 menit per soal</span>' +
              '<span class="prog">Sesi latihan ' + qs.length + ' soal (semua soal sub-materi ini) &middot; diacak tiap sesi.</span>') + '</span>' +
          '<span class="chev">›</span>';
        card.addEventListener('click', function () { showTrainingDetail(trk, s.key); });
        box.appendChild(card);
      });
      return;
    }
    order.forEach(function (m, idx) {
      var qs = trackLevelQuestions(track, m.key);
      var max = qs.length * 5;
      var best = state.best[m.key];
      var lp = levelProgress(m.key, tqs, state.typeBest, track);
      var unlocked = masteryUnlocked(state.best, idx, tqs, state.typeBest, track);
      var done100 = levelPerfect(m.key, tqs, state.best, state.typeBest, track);
      var status = done100 ? 'Lulus 100' : (lp.tried === 0 ? 'Belum dikerjakan' : 'Belum lulus');
      var progText = lp.tried === 0 ? 'Progress: Belum dikerjakan'
        : 'Progress: ' + lp.pct + '% — benar ' + lp.correct + ' dari ' + lp.total + ' soal';
      var card = document.createElement('button');
      /* Bingkai kotak tingkat (Bos 2026-12-01 19:50, dikunci): HANYA bila
         tingkat itu sudah selesai dengan nilai sempurna (done100, skor
         terbaik 100). Bingkai makin mewah seiring tingkat (LEVEL_FRAME:
         1-2 perunggu … 9-10 safir). Kotak yang belum sempurna tanpa
         bingkai. Logika unlock/skor tidak diubah. */
      card.className = 'menu-card mastery-card trk-' + track.toLowerCase() + (unlocked ? '' : ' locked') + (done100 ? ' ' + LEVEL_FRAME[idx + 1] : '');
      card.innerHTML =
        '<span class="mnum">' + (idx + 1) + '</span>' +
        '<span class="tx"><b>Tingkat ' + (idx + 1) + ' · ' + esc(m.name) + '</b>' +
        '<span>' + qs.length + ' soal · Skor terbaik: ' +
        (best === undefined || best === null ? '—' : best + ' / ' + max + ' (' + Math.round(best / max * 100) + '%)') + '</span>' +
        '<span class="prog' + (lp.pct === 100 ? ' done' : '') + '">' + progText + '</span></span>' +
        /* Pin lencana kartu tingkat (Bos 2026-12-01 ~21:03, dikunci;
           tempat SELALU ada sejak ~21:21): slot pin selalu dirender —
           menyala penuh bila tingkat itu lolos nilai 100 (sama syaratnya
           dengan bingkai), redup (class dim) bila belum. Di kanan dalam
           kartu, sebelum label status. */
        '<span class="card-pin' + (done100 ? '' : ' dim') + '">' + (idx + 1) + '</span>' +
        '<span class="badge ' + (done100 ? 'pass' : (unlocked ? 'open' : 'lock')) + '">' +
        (unlocked ? status : 'Terkunci') + '</span>';
      card.addEventListener('click', function () { showMasteryDetail(m.key); });
      box.appendChild(card);
    });
    /* Simulasi CAT jalur ini (bukan bos, tanpa gelar). */
    var sim = TRACKS[track];
    var simCard = document.createElement('button');
    simCard.className = 'menu-card mastery-card trk-' + track.toLowerCase();
    simCard.innerHTML =
      '<span class="mnum">✎</span>' +
      '<span class="tx"><b>Simulasi CAT ' + esc(track) + '</b>' +
      '<span>' + sim.simCount + ' soal acak (bukan soal bos) · ' + sim.simMinutes + ' menit · Passing grade ' + sim.passing + (track === 'TKP' ? ' (maks 225)' : ' (maks 150)') + '</span>' +
      '<span class="prog">Tanpa gelar — gelar hanya dari bos dengan nilai sempurna.</span></span>' +
      '<span class="chev">›</span>';
    simCard.addEventListener('click', function () { startSim(track); });
    box.appendChild(simCard);
    /* 5 BOS bertingkat — Bos 1 terbuka setelah semua level jalur ini
       mencapai 100; Bos 2-5 terbuka berurutan setelah bos sebelumnya
       diselesaikan SEMPURNA (semua soal benar). Tiap bos TIU kini 23-24
       soal baru (B4 = 23); bos TWK/TKP tetap 30 soal baru. */
    var bossDesc = track === 'TIU' ? 'soal baru · 30 menit · Passing grade 80'
      : track === 'TWK' ? '30 soal baru · 30 menit · Passing grade 65 · 6 soal per sub-materi'
      : '30 soal baru · 30 menit · Lulus hanya bila nilainya 100 (150) · 5 soal per sub-materi';
    [1, 2, 3, 4, 5].forEach(function (tier) {
      var bossOpen = bossUnlockedTier(tier, state.best, (state.boss[track] || {}), tqs, state.typeBest, track);
      var earned = hasTitle(state.titles, tier, track);
      var bossScore = (state.boss[track] || {})[tier];
      var bossDescTier = bossDesc, bossMax = 150;
      if (track === 'TIU') {
        // Deskripsi + skor maks mengikuti jumlah soal bos itu (24 soal,
        // B4 23 soal — setelah penghapusan 6 subtype di luar kisi-kisi).
        var bqs = bossQuestionsOf(tqs, tier);
        var bv = 0, bn = 0, bf = 0;
        bqs.forEach(function (q) { if (q.cat === 'Verbal') bv++; else if (q.cat === 'Numerik') bn++; else if (q.cat === 'Figural') bf++; });
        bossMax = bqs.length * 5;
        bossDescTier = bqs.length + ' soal baru · 30 menit · Passing grade 80 · Verbal ' + bv + ' / Numerik ' + bn + ' / Figural ' + bf;
      }
      var card = document.createElement('button');
      /* Bingkai kotak BOS (Bos 2026-12-01 19:50, dikunci): HANYA bila bos
         itu sudah dikalahkan (gelar diraih, earned). Warna/ornamen per
         tingkat bos sama seperti koleksi gelar di Profil (BOSS_FRAME:
         B1 perunggu … B5 safir, makin tinggi makin mewah). */
      card.className = 'menu-card mastery-card boss-card trk-' + track.toLowerCase() + (bossOpen ? '' : ' locked') + (earned ? ' ' + BOSS_FRAME[tier] : '');
      card.innerHTML =
        '<span class="mnum boss">🏆</span>' +
        '<span class="tx"><b>BOS ' + tier + ' · Tingkat ' + tier + '</b>' +
        '<span>' + bossDescTier + (bossScore !== undefined && bossScore !== null ? ' · Skor terbaik: ' + bossScore + ' / ' + bossMax : '') + '</span></span>' +
        /* Pin lencana kartu bos (Bos 2026-12-01 ~21:03, dikunci; tempat
           SELALU ada sejak ~21:21): slot pin selalu dirender — menyala
           penuh bila bos itu sudah dikalahkan (gelar diraih, sama
           syaratnya dengan bingkai), redup (class dim) bila belum.
           Di kanan dalam kartu, sebelum label status. */
        '<span class="card-pin' + (earned ? '' : ' dim') + '">' + tier + '</span>' +
        '<span class="badge ' + (earned ? 'pass' : (bossOpen ? 'open' : 'lock')) + '">' +
        (earned ? '👑 ' + esc(bossTitlesFor(track)[tier]) : (bossOpen ? 'Terbuka' : 'Terkunci')) + '</span>';
      if (bossOpen) {
        // Ketuk kartu BOS langsung masuk ujian penuh soal bos itu —
        // tanpa layar intro perantara.
        card.addEventListener('click', function () {
          if (tier > 1) startBoss(track, tier);
          else startExam(track);
        });
      }
      box.appendChild(card);
    });
    var done = order.filter(function (m) {
      return levelPerfect(m.key, tqs, state.best, state.typeBest, track);
    }).length;
    $('mastery-progress').textContent = track + ': ' + done + ' dari ' + order.length + ' level lulus 100.' +
      (bossUnlockedTier(1, state.best, (state.boss[track] || {}), tqs, state.typeBest, track) ? ' Level BOS 1 sudah terbuka!' : ' Selesaikan semua level sampai 100 untuk membuka level BOS 1.') +
      (tryoutUnlocked() ? ' Semua tingkat dan bos di jalur ini sudah terbuka — lulus Try Out Nasional total ≥350.' : '') +
      ' Setiap bos yang dikalahkan dengan nilai sempurna memberi gelar (BOS 1: ' + bossTitlesFor(track)[1] + ', BOS 2: ' + bossTitlesFor(track)[2] + ', BOS 3: ' + bossTitlesFor(track)[3] + ', BOS 4: ' + bossTitlesFor(track)[4] + ', BOS 5: ' + bossTitlesFor(track)[5] + ').';
  }

  function showMasteryDetail(key) {
    var track = state.track || 'TIU';
    var order = trackOrderOf(track);
    var m = order.filter(function (x) { return x.key === key; })[0];
    if (!m) return;
    var idx = order.indexOf(m);
    var tqs = trackQuestionsOf(track);
    var unlocked = masteryUnlocked(state.best, idx, tqs, state.typeBest, track);
    if (!unlocked) {
      var qsL = trackLevelQuestions(track, key);
      var groupsL = typeGroupsOf(track, key);
      var htmlL = '<div class="card"><h2>' + esc(track) + ' · Tingkat ' + (idx + 1) + ' · ' + esc(m.name) + ' 🔒</h2>' +
        '<p class="muted">Level ini masih terkunci. Selesaikan Tingkat ' + idx + ' (' + esc(order[idx - 1].name) + ') dengan nilai 100 untuk membukanya.</p>' +
        '<p class="muted">Atau: lulus Try Out Nasional dengan total ≥350 (ketiga bagian lolos passing grade) untuk membuka semua tingkat sekaligus (khusus berbayar).</p>' +
        '<p class="muted">' + qsL.length + ' soal latihan · 1 menit per soal.</p></div>' +
        '<div class="card"><h2>Jenis Soal di Level Ini</h2>' +
        '<p class="muted">Yang akan dipelajari di level ini:</p>';
      groupsL.forEach(function (g) {
        htmlL += '<p class="muted">• ' + esc(g.name) + ' — ' + g.count + ' soal</p>';
        g.subs.forEach(function (sub) {
          htmlL += '<p class="muted" style="margin-left:18px">• ' + esc(sub.name) + ' — ' + sub.count + ' soal</p>';
        });
      });
      htmlL += '</div>';
      $('mastery-detail-content').innerHTML = htmlL;
      $('btn-start-mastery').style.display = 'none';
      $('btn-mastery-back').onclick = function () { showScreen('mastery'); };
      showScreen('mastery-detail');
      return;
    }
    var qs = trackLevelQuestions(track, key);
    var max = qs.length * 5;
    var best = state.best[key];
    var lp = levelProgress(key, tqs, state.typeBest, track);
    var lpText = lp.tried === 0 ? 'Belum dikerjakan'
      : lp.pct + '% — benar ' + lp.correct + ' dari ' + lp.total + ' soal';
    var box = $('mastery-detail-content');
    var html = '<div class="card"><h2>' + esc(track) + ' · ' + esc(m.name) + '</h2>' +
      '<p class="muted">' + qs.length + ' soal latihan · 1 menit per soal · nilai 100 (semua benar) membuka sub-materi berikutnya.</p>' +
      '<p class="muted">Skor terbaik: <b>' + (best === undefined || best === null ? '—' : best + ' / ' + max) + '</b></p>' +
      '<p class="muted">Progress: <b>' + lpText + '</b></p></div>';
    html += '<div class="card"><h2>Jenis Soal di Sub-Materi Ini</h2>' +
      '<p class="muted">Ketuk satu jenis untuk berlatih jenis itu saja (1 menit per soal).</p></div>';
    var groups = typeGroupsOf(track, key);
    groups.forEach(function (g) {
      var subCount = g.count;
      var gp = groupProgress(key, g.name, tqs, state.typeBest, track);
      var gProg = gp.tried === 0 ? 'Belum dikerjakan'
        : 'Progress: ' + gp.pct + '% — benar ' + gp.correct + ' dari ' + gp.total + ' soal';
      html += '<button class="menu-card sub-btn" data-jenis="' + esc(g.name) + '">' +
        '<span class="ic">✎</span><span class="tx"><b>' + esc(g.name) + '</b>' +
        '<span>' + subCount + ' soal · 1 menit per soal</span>' +
        '<span class="prog' + (gp.pct === 100 ? ' done' : '') + '">' + gProg + '</span></span>' +
        '<span class="chev">›</span></button>';
      g.subs.forEach(function (sub) {
        var sp = subProgress('Silogisme: ' + g.name + ' — ' + sub.name, tqs, state.typeBest, track);
        var sProg = sp.tried === 0 ? 'Belum dikerjakan'
          : 'Progress: ' + sp.pct + '% — benar ' + sp.correct + ' dari ' + sp.total + ' soal';
        html += '<button class="menu-card sub-btn sub-indent" data-subjenis="' + esc(g.name + ' — ' + sub.name) + '">' +
          '<span class="ic">↩</span><span class="tx"><b>' + esc(sub.name) + '</b>' +
          '<span>' + sub.count + ' soal · 1 menit per soal</span>' +
          '<span class="prog' + (sp.pct === 100 ? ' done' : '') + '">' + sProg + '</span></span>' +
          '<span class="chev">›</span></button>';
      });
    });
    var wbScopeKey = track === 'TIU' ? key : track + ':' + key;
    var wbIds = (loadWrongBank()[wbScopeKey]) || [];
    if (wbIds.length > 0) {
      var lvlCount = (track === 'TIU' ? masteryQuestionsOf(tqs, key) : trackLevelQuestions(track, key)).length;
      html += '<div class="card"><h2>Soal yang Salah</h2>' +
        '<p class="muted">' + wbIds.length + ' soal dari sub-materi ini masih salah. Perbaiki di bank ini sampai semua benar — nilai sub-materi menjadi 100 kalau semua ' + lvlCount + ' soal benar.</p>' +
        '<button class="btn secondary" id="btn-wrongbank-level">Perbaiki ' + wbIds.length + ' Soal yang Salah</button></div>';
    }
    box.innerHTML = html;
    $('btn-start-mastery').style.display = 'block';
    var wbBtn = $('btn-wrongbank-level');
    if (wbBtn) wbBtn.addEventListener('click', function () { startWrongBank(wbScopeKey); });
    box.querySelectorAll('[data-jenis]').forEach(function (b) {
      b.addEventListener('click', function () {
        var name = b.getAttribute('data-jenis');
        if (track !== 'TIU') { startPractice(track, trackLevelCat(track, key), name); return; }
        if (key === 'silogisme' && name === 'Jika–Maka') {
          startPractice('Verbal', 'Jika–Maka', 'Silogisme: Jika–Maka');
        } else if (key === 'silogisme') {
          startPractice('Verbal', name, 'Silogisme: ' + name);
        } else {
          startPractice(masteryCat(key), name);
        }
      });
    });
    box.querySelectorAll('[data-subjenis]').forEach(function (b) {
      b.addEventListener('click', function () {
        var full = b.getAttribute('data-subjenis');
        var q0 = state.questions.filter(function (q) { return q.type === 'Silogisme: ' + full; })[0];
        if (q0) startPractice(q0.cat, q0.type);
      });
    });
    $('btn-start-mastery').textContent = 'Mulai Latihan Sub-Materi Ini';
    $('btn-start-mastery').onclick = function () { startMastery(track, key); };
    $('btn-mastery-back').onclick = function () { showScreen('mastery'); };
    showScreen('mastery-detail');
  }

  /* ---------- Bank Soal Training: detail sub-materi + mulai latihan ----------
     Memakai layar detail yang sama dengan level (screen-mastery-detail)
     tapi TANPA kunci/gerbang level: semua sub-materi selalu terbuka. */
  function showTrainingDetail(track, subKey) {
    var sub = TRAINING_SUBS[track].filter(function (s) { return s.key === subKey; })[0];
    if (!sub) return;
    var qs = trainingQuestionsOf(track, sub.cat);
    var n = qs.length;
    var withExp = qs.filter(function (q) { return q.exp; }).length;
    var free = isTrialUser();
    var quota = free ? trainingFreeQuota(n) : n;
    var box = $('mastery-detail-content');
    var html = '<div class="card"><h2>Bank Soal Training &middot; ' + esc(track) + ' &middot; ' + esc(sub.name) + '</h2>' +
      (free
        ? '<p class="muted">Paket gratis: ' + quota + ' soal pertama dari ' + n + ' soal sub-materi ini &middot; 1 menit per soal &middot; soal diacak tiap sesi.</p>' +
          '<p class="muted">Sisa ' + (n - quota) + ' soal sub-materi ini terkunci untuk akun trial. Beralih ke berbayar (Rp59.000 sekali bayar untuk selamanya) untuk membuka semua soal.</p>'
        : '<p class="muted">' + qs.length + ' soal &middot; satu sesi berisi SEMUA ' + n + ' soal sub-materi ini &middot; 1 menit per soal &middot; soal diacak tiap sesi.</p>') +
      '<p class="muted">Kunci jawaban tidak ditampilkan saat latihan. Sesudah selesai, tampil pembahasan untuk soal yang salah' +
      (withExp === qs.length ? '.' : ' (' + withExp + ' dari ' + qs.length + ' soal punya pembahasan; sisanya menampilkan jawaban benar tanpa penjelasan).') + '</p>' +
      '<p class="muted">Soal yang salah otomatis masuk bank Soal yang Salah.</p></div>';
    box.innerHTML = html;
    $('btn-start-mastery').style.display = 'block';
    $('btn-start-mastery').textContent = 'Mulai Latihan ' + sub.name;
    $('btn-start-mastery').onclick = function () { startTraining(track, subKey); };
    $('btn-mastery-back').onclick = function () { state.trackSel = 'TRAINING-' + track; showScreen('mastery'); };
    showScreen('mastery-detail');
  }

  function startTraining(track, subKey) {
    var sub = TRAINING_SUBS[track].filter(function (s) { return s.key === subKey; })[0];
    if (!sub) return;
    var pool = trainingQuestionsOf(track, sub.cat);
    if (pool.length === 0) return;
    /* Jatah gratis (Bos 2026-12-01): trial hanya memainkan jatah
       gratisnya (soal pertama di file, jumlah 20%/min 2/maks 10) —
       soal di luar jatah TIDAK masuk sesi. Berbayar memainkan semua. */
    var free = isTrialUser();
    var subset = free ? pool.slice(0, trainingFreeQuota(pool.length)) : pool;
    var rnd = mulberry32((Date.now() % 2147483647) || 1);
    /* Koreksi Bos 2026-12-01: JANGAN mematok 30 soal per sesi — satu sesi
       berisi SEMUA soal sub-materi itu (atau semua soal jatah gratis
       untuk trial), berapapun jumlahnya; soal diacak tiap sesi, tidak
       dipotong, tidak diganjil-genapkan. */
    var set = shuffleWith(subset, rnd);
    startSession(set, set, 'practice', 'training', { practiceKey: { cat: sub.cat, subtype: sub.name, prefix: null }, track: track });
  }

  /* ---------- Ujian (satu mesin untuk CAT, latihan jenis, penguasaan, perbaikan) ---------- */
  function examQuestions() {
    return state.exam.set;
  }

  function startSession(set, fullSet, mode, origin, extra) {
    stopTimer();
    state.exam = { answers: {}, current: 0, secondsLeft: null, timerId: null,
                   mode: mode, origin: origin, set: set, fullSet: fullSet,
                   masteryKey: null, practiceKey: null, simSet: null, bossTier: null, optOrder: null,
                   baseAnswers: null, track: 'TIU',
                   prevScore: null, running: true, lastResult: null, newlyTitled: false, newTitle: null };
    if (extra) {
      if (extra.masteryKey) state.exam.masteryKey = extra.masteryKey;
      if (extra.practiceKey) state.exam.practiceKey = extra.practiceKey;
      if (extra.simSet) state.exam.simSet = extra.simSet;
      if (extra.bossTier) state.exam.bossTier = extra.bossTier;
      if (extra.skdPkg) state.exam.skdPkg = extra.skdPkg;
      if (extra.track) state.exam.track = extra.track;
      if (extra.seconds) state.exam.secondsLeft = extra.seconds;
    }
    if (mode === 'repair') attachRepairShuffle(state.exam);
    $('exam-intro').style.display = 'none';
    $('exam-result').style.display = 'none';
    $('exam-run').style.display = 'block';
    showScreen('exam');
    if (mode === 'exam') { if (!state.exam.secondsLeft) state.exam.secondsLeft = EXAM_SECONDS; startTimer(); }
    else if (mode === 'practice' || mode === 'mastery') {
      state.exam.secondsLeft = set.length * 60; // 1 menit per soal
      startTimer();
    }
    renderQuestion();
  }

  /* Level BOS 1: hanya terbuka setelah 10 level mencapai 100.
     Bos 1 = soal baru (jumlah mengikuti bank; TIU 24, TWK/TKP 30). */
  /* Level BOS 1: hanya terbuka setelah semua level jalur itu mencapai 100.
     Bos 1 = soal baru (sama seperti bos lain). */
  function startExam(track) {
    track = track || 'TIU';
    if (!bossUnlocked(state.best, trackQuestionsOf(track), state.typeBest, track)) return;
    var qs = bossQuestionsOf(trackQuestionsOf(track), 1);
    startSession(qs, qs, 'exam', 'exam', { simSet: 'bos1', bossTier: 1, track: track });
  }
  /* Set campuran TIU (30 soal acak non-bos). TIDAK PERNAH memberi gelar:
     simSet 'campuran' + bossTier null — penjaga di titleForBossResult
     dan submitExam menolak gelar dari set ini. */
  function startExamMixed() {
    if (!bossUnlocked(state.best, state.questions, state.typeBest)) return;
    var qs = buildMixedSet(state.questions, (Date.now() % 2147483647) || 1);
    if (qs.length < 30) return;
    startSession(qs, qs, 'exam', 'exam', { simSet: 'campuran', bossTier: null, track: 'TIU' });
  }
  /* Level BOS 2-5: soal baru tiap bos, gerbang berurutan sempurna. */
  function startBoss(track, tier) {
    if (typeof track === 'number') { tier = track; track = 'TIU'; } // kompatibel pemanggilan lama startBoss(tier)
    track = track || 'TIU';
    if (!bossUnlockedTier(tier, state.best, (state.boss[track] || {}), trackQuestionsOf(track), state.typeBest, track)) return;
    var qs = bossQuestionsOf(trackQuestionsOf(track), tier);
    if (qs.length === 0) return; // Bos TIU kini 23-24 soal (bukan 30) setelah penghapusan 2026-11-30.
    startSession(qs, qs, 'exam', 'exam', { simSet: 'bos' + tier, bossTier: tier, track: track });
  }
  /* Simulasi CAT per jalur (bukan bos, tanpa gelar): TIU/TWK 30 soal
     campuran non-bos, TKP 45 soal acak non-bos. PG TKP 166 hanya berlaku
     di sini (maks 225); bos TKP tetap lulus sempurna 150. */
  function startSim(track) {
    track = track || 'TIU';
    var n = TRACKS[track].simCount;
    var qs;
    if (track === 'TIU') {
      qs = buildMixedSet(state.questions, (Date.now() % 2147483647) || 1);
    } else {
      var bank = trackQuestionsOf(track).filter(function (q) { return !q.boss; });
      var rnd = mulberry32((Date.now() % 2147483647) || 1);
      qs = shuffleWith(bank, rnd).slice(0, n);
    }
    if (qs.length < n) return;
    startSession(qs, qs, 'exam', 'sim', { simSet: 'sim-' + track, bossTier: null, track: track, seconds: TRACKS[track].simMinutes * 60 });
  }

  /* Simulasi SKD (110 soal baru, 100 menit): TWK 1-30, TIU
     31-65, TKP 66-110, sesuai ujian asli. Langsung masuk ujian seperti
     kartu BOS / simulasi CAT — tanpa layar intro perantara.
     3 PAKET (Bos 2026-12-01): pkg 1/2/3 memakai bank sendiri
     (skd/skd2/skd3-questions.js) dengan urutan file tetap. KHUSUS
     BERBAYAR: trial tidak bisa mulai (gerbang di sini + di kartu). */
  function startSimSKD(pkg) {
    pkg = pkg || 1;
    if (isTrialUser()) { mcShowPayUpgrade(); return; }
    /* Penjaga rantai (gerbang bos + 325/350 + lulus bagian): kartu
       sudah memeriksa skdUnlocked, tapi start langsung juga dijaga. */
    if (!skdUnlocked(pkg)) return;
    var qs = skdBankFor(pkg).slice();
    if (qs.length < 110) return;
    startSkdLike(qs, 'skd', { simSet: 'skd' + pkg, bossTier: null, track: 'SKD', skdPkg: pkg, seconds: SKD_SECONDS });
  }

  /* TRY OUT Nasional (110 soal baru, 100 menit): TWK 1-30, TIU
     31-65, TKP 66-110, sesuai ujian asli. Langsung masuk ujian seperti
     Simulasi SKD — tanpa layar intro perantara. TIDAK DIKUNCI: satu-
     satunya guard adalah jumlah soal (bukan guard progres). */
  function startTryout() {
    var qs = tryoutBank().slice();
    if (qs.length < 110) return;
    startSkdLike(qs, 'tryout', { simSet: 'tryout', bossTier: null, track: 'TRYOUT', seconds: TRYOUT_SECONDS });
  }

  function startPractice(a, b, c, d) {
    // Panggilan lama: startPractice(cat, subtype, prefix) = TIU.
    // Panggilan baru: startPractice(track, cat, subtype, prefix).
    var track = 'TIU', cat = a, subtype = b, prefix = c;
    if (TRACK_ORDER.indexOf(a) !== -1 && typeof b === 'string') { track = a; cat = b; subtype = c; prefix = d; }
    var qs = trackQuestionsOf(track).filter(function (q) {
      if (q.cat !== cat || q.boss) return false;
      if (prefix) return q.type.indexOf(prefix) === 0;
      return q.type === subtype;
    }).slice().sort(function (a, b) { return a.id - b.id; });
    if (qs.length === 0) return;
    startSession(qs, qs, 'practice', 'practice', { practiceKey: { cat: cat, subtype: subtype, prefix: prefix || null }, track: track });
  }

  function startMastery(a, b) {
    // Panggilan lama: startMastery(key) = TIU. Baru: startMastery(track, key).
    var track = 'TIU', key = a;
    if (b !== undefined) { track = a; key = b; }
    var order = trackOrderOf(track);
    var idx = order.findIndex(function (m) { return m.key === key; });
    if (idx < 0 || !masteryUnlocked(state.best, idx, trackQuestionsOf(track), state.typeBest, track)) return;
    var qs = trackLevelQuestions(track, key);
    if (qs.length === 0) return;
    startSession(qs, qs, 'mastery', 'mastery', { masteryKey: key, track: track });
  }

  function startTimer() {
    updateTimerUI();
    state.exam.timerId = setInterval(function () {
      state.exam.secondsLeft--;
      if (state.exam.secondsLeft <= 0) {
        state.exam.secondsLeft = 0;
        updateTimerUI();
        submitExam(true); // waktu habis -> kumpulkan otomatis
      } else {
        updateTimerUI();
      }
    }, 1000);
  }
  function stopTimer() {
    if (state.exam && state.exam.timerId) { clearInterval(state.exam.timerId); state.exam.timerId = null; }
  }
  function updateTimerUI() {
    var s = state.exam.secondsLeft;
    var mm = String(Math.floor(s / 60)).padStart(2, '0');
    var ss = String(s % 60).padStart(2, '0');
    var t = $('timer');
    t.textContent = mm + ':' + ss;
    t.classList.toggle('warn', s <= 300 && s > 60);
    t.classList.toggle('critical', s <= 60);
  }

  function renderQuestion() {
    var qs = examQuestions();
    var q = qs[state.exam.current];
    if (!q) { submitExam(false); return; }
    $('qpos').textContent = 'Soal ' + (state.exam.current + 1) + ' dari ' + qs.length;
    $('qcat').textContent = ((state.exam.origin === 'skd' || state.exam.origin === 'tryout') && q.sec)
      ? q.sec + ' \u00b7 ' + q.cat + ' \u00b7 ' + q.type
      : q.cat + ' \u00b7 ' + q.type;
    $('qtext').textContent = q.q;
    // Soal figural wajib bergambar: tampilkan SVG sebagai bagian dari soal.
    var iw = $('qimg-wrap'), im = $('qimg');
    if (q.image) { im.src = q.image; im.alt = 'Gambar soal'; iw.style.display = 'block'; }
    else { im.removeAttribute('src'); iw.style.display = 'none'; }
    var box = $('opts');
    box.innerHTML = '';
    // Mode perbaikan ("Soal yang Salah"): urutan pilihan diacak per soal
    // (optOrder dibuat segar tiap sesi perbaikan). Huruf yang disimpan
    // tetap huruf ASLI pilihannya, supaya penilaian (grade) tidak berubah.
    var order = (state.exam.optOrder && state.exam.optOrder[q.id]) || [0, 1, 2, 3, 4];
    order.forEach(function (origIdx, dispIdx) {
      var L = letters()[dispIdx];
      var origL = letters()[origIdx];
      var b = document.createElement('button');
      b.className = 'opt' + (state.exam.answers[q.id] === origL ? ' sel' : '');
      // Soal figural training: tiap opsi punya gambar SVG sendiri (optImages,
      // indeks huruf ASLI). Teks opsi tetap tampil di samping gambar — untuk
      // TR-F07 opsi D dan A hampir sama, teks yang membedakannya.
      var optImg = (q.optImages && q.optImages[origIdx]) ? '<img class="opt-img" src="' + esc(q.optImages[origIdx]) + '" alt="Gambar opsi ' + origL + '">' : '';
      b.innerHTML = '<span class="letter">' + L + '</span><span class="otx">' + esc(q.options[origIdx]) + optImg + '</span>';
      b.addEventListener('click', function () {
        if (!state.exam.running) return;
        state.exam.answers[q.id] = origL;
        renderQuestion();
      });
      box.appendChild(b);
    });
    $('btn-prev').disabled = state.exam.current === 0;
    $('btn-prev').style.opacity = state.exam.current === 0 ? '0.45' : '1';
    $('btn-next').textContent = state.exam.current === qs.length - 1 ? 'Soal Terakhir \u203a' : 'Berikutnya \u203a';
    renderGrid();
    /* Simulasi SKD (DIUBAH Bos 2026-11-28): tombol Sebelumnya/Berikutnya
       TAMPIL di footer tetap di bawah pilihan jawaban, supaya pindah soal
       tidak harus mengetuk nomor di LJK (keluhan Bos: mengetuk nomor LJK
       itu lama). Grid Nomor tetap tidak ada di SKD — LJK-nya sendiri yang
       jadi grid nomor. */
    /* LJK hanya untuk ujian SKD / Try Out asli; sesi perbaikan soal
       salah memakai navigasi biasa (Sebelumnya/Berikutnya + Grid Nomor). */
    var isSkdLike = (state.exam.origin === 'skd' || state.exam.origin === 'tryout') && state.exam.mode !== 'repair';
    $('btn-prev').style.display = '';
    $('btn-next').style.display = '';
    $('btn-finish').textContent = isSkdLike ? 'Kumpulkan Jawaban' : 'Selesai';
    var bg = $('btn-grid');
    if (bg) bg.style.display = isSkdLike ? 'none' : '';
    var ljk = $('skd-ljk');
    if (ljk) {
      ljk.style.display = isSkdLike ? 'block' : 'none';
      if (isSkdLike) renderSkdLjk();
    }
  }

  /* LJK Simulasi SKD: 110 nomor dalam 3 blok (TWK 1-30 / TIU 31-65 /
     TKP 66-110); tiap nomor ada bulatan A-E yang bisa diklik; nomor yang
     belum dijawab tampak kosong; jawaban bisa diganti selama belum
     dikumpulkan. Satu pendengar delegasi (bukan 660 pendengar). */
  function renderSkdLjk() {
    var box = $('skd-ljk');
    if (!box || !state.exam) return;
    var secs = [{ name: 'TWK', from: 0, to: 30 }, { name: 'TIU', from: 30, to: 65 }, { name: 'TKP', from: 65, to: 110 }];
    var html = '<div class="ljk-title">Lembar Jawaban (LJK) &mdash; ketuk nomor untuk pindah soal, atau pakai tombol Sebelumnya/Berikutnya di bawah; ketuk bulatan A&ndash;E untuk menjawab</div>';
    secs.forEach(function (s) {
      html += '<div class="ljk-block"><div class="ljk-head">' + s.name + ' &middot; ' + (s.from + 1) + '&ndash;' + s.to + '</div><div class="ljk-cells">';
      for (var i = s.from; i < s.to; i++) {
        var q = examQuestions()[i];
        if (!q) continue;
        var a = state.exam.answers[q.id];
        html += '<div class="ljk-cell' + (i === state.exam.current ? ' cur' : '') + (a ? ' done' : '') + '" data-i="' + i + '">' +
          '<span class="ljk-num">' + (i + 1) + '</span><span class="ljk-bubbles">';
        letters().forEach(function (L) {
          html += '<button type="button" class="ljk-b" data-i="' + i + '" data-a="' + L + '"' +
            (a === L ? ' data-sel="1"' : '') + '>' + L + '</button>';
        });
        html += '</span></div>';
      }
      html += '</div></div>';
    });
    box.innerHTML = html;
  }

  function renderGrid() {
    var qs = examQuestions();
    var cells = $('qgrid-cells');
    cells.innerHTML = '';
    qs.forEach(function (q, i) {
      var b = document.createElement('button');
      var answered = state.exam.answers[q.id] !== undefined && state.exam.answers[q.id] !== '';
      b.textContent = (state.exam.mode === 'repair') ? (q.code || q.id) : (i + 1);
      b.className = (answered ? 'done ' : '') + (i === state.exam.current ? 'current' : '');
      b.addEventListener('click', function () {
        state.exam.current = i;
        $('qgrid').classList.remove('open');
        renderQuestion();
      });
      cells.appendChild(b);
    });
  }

  $('btn-grid').addEventListener('click', function () { $('qgrid').classList.toggle('open'); });
  /* LJK: ketuk bulatan = jawab + lompat ke soal itu; ketuk nomor = lompat
     saja. Setelah dikumpulkan (running=false) LJK terkunci total. */
  $('skd-ljk').addEventListener('click', function (e) {
    if (!state.exam || !state.exam.running || (state.exam.origin !== 'skd' && state.exam.origin !== 'tryout')) return;
    var t = e.target;
    if (!t || !t.closest) return;
    var b = t.closest('.ljk-b');
    var cell = t.closest('.ljk-cell');
    if (b) {
      var i = parseInt(b.getAttribute('data-i'), 10);
      var q = examQuestions()[i];
      if (!q) return;
      state.exam.answers[q.id] = b.getAttribute('data-a');
      state.exam.current = i;
      renderQuestion();
    } else if (cell) {
      state.exam.current = parseInt(cell.getAttribute('data-i'), 10);
      renderQuestion();
    }
  });
  /* Tombol Kembali di layar ujian (LOCKED: semua layar punya jalan
     kembali). Keluar di tengah ujian = percobaan ditinggalkan, jawaban
     pada percobaan ini hilang — konsisten dengan aturan progres hilang
     bila keluar di tengah percobaan. Kembali ke daftar bos/level jalur
     yang sedang dikerjakan; untuk training kembali ke daftar sub-materi
     cakupan yang sama (trackSel 'TRAINING-<cakupan>' dipertahankan
     selama sesi — satu tingkat ke belakang, bukan Beranda). */
  $('btn-exam-back').addEventListener('click', function () {
    if (!state.exam || !state.exam.running) return;
    if (!window.confirm('Keluar dari ujian? Jawaban pada percobaan ini hilang dan tidak disimpan.')) return;
    stopTimer();
    state.exam = null;
    $('exam-run').style.display = 'none';
    $('exam-intro').style.display = 'block';
    showScreen('mastery');
  });
  $('btn-exam-intro-back').addEventListener('click', function () { showScreen('mastery'); });
  // Kalau gambar soal gagal dimuat, sembunyikan wadahnya (jangan tampilkan ikon rusak).
  $('qimg').addEventListener('error', function () { $('qimg-wrap').style.display = 'none'; });
  $('btn-prev').addEventListener('click', function () {
    if (!state.exam || !state.exam.running) return;
    if (state.exam.current > 0) { state.exam.current--; renderQuestion(); }
  });
  $('btn-next').addEventListener('click', function () {
    if (!state.exam || !state.exam.running) return;
    var qs = examQuestions();
    if (state.exam.current < qs.length - 1) { state.exam.current++; renderQuestion(); }
  });
  $('btn-finish').addEventListener('click', function () {
    if (!state.exam || !state.exam.running) return;
    var qs = examQuestions();
    var unanswered = qs.filter(function (q) {
      var a = state.exam.answers[q.id];
      return a === undefined || a === '';
    }).length;
    var msg = unanswered > 0
      ? 'Masih ada ' + unanswered + ' soal belum dijawab. Kumpulkan sekarang?'
      : 'Kumpulkan semua jawaban sekarang?';
    if (window.confirm(msg)) submitExam(false);
  });
  // (Tombol "Mulai" di layar intro dihapus di v2.4: kartu BOS langsung
  //  masuk ujian — lihat renderMasteryList. startExamMixed/startSim
  //  dipakai btn-retry untuk sesi simulasi CAT yang sedang berjalan.)
  $('btn-resume').addEventListener('click', function () {
    if (state.exam && state.exam.running) {
      $('exam-intro').style.display = 'none';
      $('exam-result').style.display = 'none';
      $('exam-run').style.display = 'block';
      showScreen('exam');
    }
  });

  function submitExam(auto) {
    stopTimer();
    var res;
    if ((state.exam.origin === 'skd' || state.exam.origin === 'tryout') && state.exam.mode !== 'repair') {
      res = gradeSkd(state.exam.fullSet, state.exam.answers);
    } else if (state.exam.mode === 'repair') {
      // Gabungkan jawaban perbaikan dengan jawaban sebelumnya, lalu nilai
      // ulang SELURUH set soal sesi itu (bukan hanya yang diperbaiki).
      // baseAnswers bisa kosong (null) bila perbaikan dimulai dari bank
      // "Soal yang Salah" lewat startSession — saat itu set yang dinilai
      // memang hanya soal-soal yang diperbaiki itu sendiri.
      var base = state.exam.baseAnswers || {};
      var merged = {};
      state.exam.fullSet.forEach(function (q) { merged[q.id] = base[q.id]; });
      Object.keys(state.exam.answers).forEach(function (id) { merged[id] = state.exam.answers[id]; });
      res = (state.exam.origin === 'skd' || state.exam.origin === 'tryout')
        ? gradeSkd(state.exam.fullSet, merged)
        : gradeFor(state.exam.track || 'TIU', state.exam.fullSet, merged);
      state.exam.answers = merged;
    } else {
      res = gradeFor(state.exam.track || 'TIU', state.exam.fullSet, state.exam.answers);
    }
    state.exam.running = false;
    state.exam.lastResult = res;
    /* Gelar Simulasi SKD — 3 PAKET (Bos 2026-12-01, dikunci).
       REKONSILIASI DENGAN ATURAN LAMA (lihat LAPORAN-SIMULASI-3-PAKET.md
       §5 — Bos menilai di preview): aturan lama "Master CPNS bila LULUS
       atau total >= 500" DISESUAIKAN — cabang LULUS digantikan tangga
       gelar tingkat (Pemula/Madya/Utama), karena bila LULUS saja sudah
       memberi gelar "Master CPNS" (nama tertinggi), tangga gelar jadi
       tidak bermakna. Yang dipertahankan dari aturan lama: "Master
       CPNS" bila total >= 500 (first attempt, paket mana pun) + bingkai
       emas logo bila total terbaik >= 500. Bila Bos ingin cabang LULUS
       kembali, kembalikan kondisi (res.pass || res.score >= 500) di
       bawah — satu baris.
       KUNCI (Bos 2026-11-28): hanya ujian PERTAMA yang dipakai — nilai
       terbaik, gelar, dan ranking. Pengulangan tidak mengubah apa pun,
       supaya murni dan tidak ada kecurangan. Sesi perbaikan juga tidak.
       PENGECUALIAN: skor terbaik LINTAS percobaan (best-all) dicatat
       terpisah HANYA untuk rantai buka paket berikutnya (P2 butuh P1
       total minimal 325 + ketiga bagian lulus, P3 butuh P2 total
       minimal 350 + ketiga bagian lulus) — meniru sistem level/bos
       yang bisa diulang sampai 100. */
    if (state.exam.origin === 'skd' && state.exam.mode !== 'repair') {
      var pkg = skdPkgOf(state.exam);
      var prevBest = loadSkdBest(pkg);
      state.exam.isFirstSkd = !prevBest;
      if (!prevBest) saveSkdBest(pkg, { total: res.score, t: Date.now() });
      var prevAll = loadSkdBestAll(pkg);
      /* Best-all menyimpan juga skor per bagian (dipakai rantai buka:
         P2/P3 butuh total minimal + ketiga bagian lulus passing
         grade). res di sini hasil gradeSkd, jadi res.twk/tiu/tkp
         selalu ada (skor per bagian). */
      if (!prevAll || res.score > prevAll.total) saveSkdBestAll(pkg, { total: res.score, twk: res.twk.score, tiu: res.tiu.score, tkp: res.tkp.score, t: Date.now() });
      /* Gelar tingkat per paket: hanya ujian PERTAMA; syarat lulus
         SEMUA bagian dulu (res.pass: TWK>=65, TIU>=80, TKP>=166), baru
         total menentukan gelar (P1>=325 Pemula, P2>=400 Madya,
         P3>=450 Utama). */
      if (state.exam.isFirstSkd && res.pass) {
        var tier = SKD_TIER[pkg];
        if (tier && res.score >= tier.min && !state.titles.some(function (t) { return t.title === tier.title; })) {
          state.titles.push({ title: tier.title, boss: 5, track: 'SKD' + pkg, t: Date.now() });
          saveTitles(state.titles);
          state.exam.newlyTitled = true;
          state.exam.newTitle = { title: tier.title, boss: 5, track: 'SKD' + pkg };
        }
      }
      /* Gelar Master CPNS lewat simulasi: HANYA bila total >= 500
         (first attempt, paket mana pun). Jalur simulasi: TIDAK
         menyetel flag jalur bos — bingkai safir hanya untuk Master
         CPNS lewat Bos 5. Bila gelar tingkat + Master CPNS diraih
         sekaligus, yang ditampilkan di layar perayaan = Master CPNS. */
      if (state.exam.isFirstSkd && res.score >= 500 && !hasMasterCpns(state.titles)) {
        state.titles.push({ title: 'Master CPNS', boss: 5, track: 'SKD', t: Date.now() });
        saveTitles(state.titles);
        state.exam.newlyTitled = true;
        state.exam.newTitle = { title: 'Master CPNS', boss: 5, track: 'SKD' };
      }
      /* Urutan SKD kini TETAP dari file — tidak ada lagi urutan attempt
         yang disimpan/dihapus (clearExamOrder('skd') dihapus; Try Out
         tetap memakai mekanisme urutan attempt). */
    }
    /* TRY OUT Nasional — first-attempt-only (cermin SKD): hanya ujian
       PERTAMA yang disimpan sebagai best (dengan rincian per cakupan,
       untuk tampilan lokal Ranking Try Out / fallback offline). TIDAK
       memberi gelar Master CPNS / bingkai emas (keputusan default
       BLUEPRINT §10). Jawaban pertama disimpan lokal sebagai pending —
       dikirim ke /api/tryout/submit saat hasil tampil (mcSubmitTryout)
       atau saat Ranking Try Out dibuka; JANGAN dikirim ke endpoint
       SKD mana pun. */
    if (state.exam.origin === 'tryout' && state.exam.mode !== 'repair') {
      var prevTryoutBest = loadTryoutBest();
      state.exam.isFirstTryout = !prevTryoutBest;
      if (!prevTryoutBest) {
        saveTryoutBest({ total: res.score, twk: res.twk.score, tiu: res.tiu.score, tkp: res.tkp.score, t: Date.now() });
        tryoutSavePending(state.exam.answers);
      }
      /* OPSI BUKA KUNCI 2 (Bos 2026-12-01): simpan percobaan LULUS
         TERBAIK lintas percobaan — hanya percobaan yang lolos ketiga
         passing grade yang dicatat, dengan total tertinggi. Ranking
         tetap memakai ujian pertama (saveTryoutBest di atas tidak
         berubah). */
      if (res.pass) {
        var prevToAll = loadTryoutBestAll();
        if (!prevToAll || res.score > prevToAll.total) {
          saveTryoutBestAll({ total: res.score, twk: res.twk.score, tiu: res.tiu.score, tkp: res.tkp.score, t: Date.now() });
        }
      }
      /* Attempt selesai: urutan acak attempt ini dihapus (attempt
         berikutnya diacak baru). */
      clearExamOrder('tryout');
    }
    var isBoss = state.exam.origin === 'exam' && state.exam.mode === 'exam' && state.exam.bossTier;
    // LULUS BOS = nilai SEMPURNA (semua soal benar) di semua jalur
    // (PG tidak berlaku untuk bos; PG 166 TKP hanya untuk simulasi CAT 45 soal).
    if (isBoss) res.pass = (res.max > 0 && res.score === res.max);
    // Skor bos + gelar bertingkat: hanya dari sesi simulasi bos (mode exam).
    // Gelar hanya bila bos itu diselesaikan SEMPURNA (semua soal benar);
    // sesi perbaikan tidak memberi gelar dan tidak mengubah skor bos.
    // Skor bos + gelar bertingkat: hanya dari sesi simulasi bos ASLI
    // (simSet 'bosN' pada jalur yang benar, mode exam). Gelar hanya bila
    // bos itu diselesaikan SEMPURNA (semua soal benar); sesi perbaikan,
    // set campuran, dan simulasi CAT tidak memberi gelar dan tidak
    // mengubah skor bos.
    if (isBoss && state.exam.simSet === 'bos' + state.exam.bossTier) {
      var tier = state.exam.bossTier;
      var trk = state.exam.track || 'TIU';
      if (!state.boss[trk]) state.boss[trk] = {};
      if ((state.boss[trk][tier] || 0) < res.score) {
        state.boss[trk][tier] = res.score;
        saveBossScores(state.boss);
      }
      var newTitle = titleForBossResult(tier, state.exam.origin, state.exam.mode, res.score, res.max, state.exam.simSet, trk);
      if (newTitle && !hasTitle(state.titles, tier, trk)) {
        state.titles.push({ title: newTitle, boss: tier, track: trk, t: Date.now() });
        saveTitles(state.titles);
        state.exam.newlyTitled = true;
        state.exam.newTitle = { title: newTitle, boss: tier, track: trk };
      }
      // Gelar tertinggi "Master CPNS": BOS 5 ketiga jalur dikalahkan.
      if (tier === 5 && newTitle && TRACK_ORDER.every(function (tr) { return hasTitle(state.titles, 5, tr); })) {
        if (!hasMasterCpns(state.titles)) {
          state.titles.push({ title: 'Master CPNS', boss: 5, track: 'ALL', t: Date.now() });
          saveTitles(state.titles);
          /* Penanda asal jalur bos (keputusan Bos 2026-11-28, dikunci):
             gelar ini memberi bingkai safir Bos 5 di Beranda. */
          saveMasterBossFlag();
          state.exam.newlyTitled = true;
          state.exam.newTitle = { title: 'Master CPNS', boss: 5, track: 'ALL' };
        }
      }
    }
    // Skor terbaik Jalur Penguasaan (hanya dari sesi penguasaan, bukan latihan jenis/CAT)
    if (state.exam.origin === 'mastery' && state.exam.masteryKey) {
      var k = state.exam.masteryKey;
      if ((state.best[k] || 0) < res.score) {
        state.best[k] = res.score;
        saveBest(state.best);
      }
      // Simpan jawaban terakhir sub-materi (dipakai perbaikan lewat bank Soal yang Salah)
      saveAnswersFor(k, state.exam.answers);
    }
    // Soal yang salah otomatis masuk bank "Soal yang Salah" (per cakupan);
    // soal yang sudah benar keluar dari bank. Simulasi SKD memakai
    // cakupan 'SKD' sendiri (bukan bagian level mana pun) — tombol
    // "Lihat Soal yang Salah" di layar hasil SKD membukanya untuk belajar.
    // Nilai SKD tetap dari ujian pertama; bank hanya untuk belajar.
    var wbScope = state.exam.origin === 'skd' ? (skdPkgOf(state.exam) > 1 ? 'SKD' + skdPkgOf(state.exam) : 'SKD')
      : state.exam.origin === 'tryout' ? 'TRYOUT'
      : state.exam.origin === 'training' ? trainingScopeOf(state.exam.track || 'TIU')
      : wrongBankScopeOf(state.exam.origin, state.exam.masteryKey, state.exam.track || 'TIU');
    var wb = loadWrongBank();
    updateWrongBank(wb, wbScope, state.exam.fullSet.map(function (q) { return q.id; }), res.wrongIds);
    saveWrongBank(wb);
    // Pelacak jawaban benar terbaik per JENIS soal (progress kartu jenis +
    // buka level otomatis): dicatat dari SEMUA mode yang dinilai — latihan
    // jenis, level penuh, perbaikan soal salah, simulasi campuran.
    // KECUALI Simulasi SKD, Try Out Nasional, dan Bank Soal Training:
    // soal simulasi/try out bukan soal level/bank mana pun, dan soal
    // training adalah bank terpisah yang tidak boleh mengubah progres level.
    if (state.exam.origin !== 'skd' && state.exam.origin !== 'tryout' && state.exam.origin !== 'training') {
      state.typeBest = recordTypeBest(state.exam.fullSet, state.exam.answers, state.typeBest, state.exam.track || 'TIU');
    }
    var trkLabel = state.exam.track || 'TIU';
    var label = state.exam.origin === 'skd' ? skdPkgName(skdPkgOf(state.exam)) + ' (110 soal)'
      : state.exam.origin === 'tryout' ? 'Try Out Nasional (110 soal)'
      : state.exam.origin === 'exam' ? trkLabel + ' Simulasi BOS ' + (state.exam.bossTier || 1) + ' (Set Soal Baru)'
      : state.exam.origin === 'sim' ? trkLabel + ' Simulasi CAT ' + trkLabel + ' (' + state.exam.fullSet.length + ' soal)'
      : state.exam.origin === 'training' ? 'Bank Soal Training · ' + trkLabel + ' · ' + (state.exam.practiceKey ? state.exam.practiceKey.subtype : '')
      : state.exam.origin === 'practice' ? trkLabel + ' Latihan: ' + (state.exam.practiceKey ? state.exam.practiceKey.subtype : '')
      : trkLabel + ' Ujian: ' + (trackOrderOf(trkLabel).filter(function (x) { return x.key === state.exam.masteryKey; })[0] || {}).name;
    if (state.exam.mode === 'repair') label += ' (perbaiki soal salah)';
    recordHistory(label, res, wbScope);
    $('exam-run').style.display = 'none';
    $('exam-intro').style.display = 'none';
    showResult(res, auto);
  }

  /* HTML rincian hasil Simulasi SKD / Try Out: nilai tiap materi (maks + PG kecil)
     dengan LULUS / TIDAK LULUS, nilai total, dan pernyataan lulus. */
  function skdResultHtml(res, label) {
    label = label || 'SKD';
    function row(name, r, max, pg) {
      return '<div class="skd-row"><span class="skd-sec">' + name + '</span>' +
        '<span class="skd-nums"><b>' + r.score + ' / ' + max + '</b>' +
        '<span>Passing grade ' + pg + ' &middot; benar ' + r.correct + ' &middot; salah ' + r.wrong + ' &middot; kosong ' + r.blank + '</span></span>' +
        '<span class="skd-pass ' + (r.pass ? 'ok' : 'no') + '">' + (r.pass ? 'LULUS' : 'TIDAK LULUS') + '</span></div>';
    }
    return '<div class="skd-rows">' +
      row('TWK', res.twk, 150, 65) + row('TIU', res.tiu, 175, 80) + row('TKP', res.tkp, 225, 166) +
      '</div>' +
      '<div class="skd-total">Nilai total: <b>' + res.score + ' / 550</b></div>' +
      '<div class="skd-overall">' + (res.pass
        ? 'Lulus ' + label + ' keseluruhan \u2014 ketiga materi mencapai passing grade.'
        : 'Belum lulus ' + label + ' keseluruhan \u2014 lulus hanya bila ketiga materi mencapai passing grade-nya.') + '</div>';
  }

  function showResult(res, auto) {
    $('exam-result').style.display = 'block';
    $('res-score').textContent = res.score;
    $('res-max').textContent = res.max;
    var v = $('res-verdict');
    var origin = state.exam.origin;
    var perfect = res.score === res.max && res.max > 0;
    if (origin === 'mastery') {
      v.textContent = perfect ? 'LULUS 100' : 'BELUM 100';
      v.className = 'verdict ' + (perfect ? 'pass' : 'fail');
    } else if (origin === 'practice') {
      v.textContent = 'SELESAI';
      v.className = 'verdict neutral';
    } else if (origin === 'training') {
      v.textContent = 'SELESAI';
      v.className = 'verdict neutral';
    } else if (origin === 'skd') {
      if (state.exam.mode === 'repair') {
        v.textContent = 'SELESAI';
        v.className = 'verdict neutral';
      } else {
        v.textContent = res.pass ? 'LULUS SKD' : 'BELUM LULUS';
        v.className = 'verdict ' + (res.pass ? 'pass' : 'fail');
      }
    } else if (origin === 'tryout') {
      if (state.exam.mode === 'repair') {
        v.textContent = 'SELESAI';
        v.className = 'verdict neutral';
      } else {
        v.textContent = res.pass ? 'LULUS TRY OUT' : 'BELUM LULUS';
        v.className = 'verdict ' + (res.pass ? 'pass' : 'fail');
      }
    } else {
      v.textContent = res.pass ? 'LULUS' : 'BELUM LULUS';
      v.className = 'verdict ' + (res.pass ? 'pass' : 'fail');
    }
    var note;
    if (origin === 'tryout') {
      if (state.exam.mode === 'repair') {
        note = 'Perbaikan soal salah Try Out Nasional \u2014 untuk belajar dari soal yang keliru. Nilai dan ranking tetap memakai ujian pertama; perbaikan ini tidak mengubahnya.';
      } else {
        note = 'Try Out Nasional \u2014 110 soal, 100 menit. Lulus Try Out hanya bila ketiga materi mencapai passing grade-nya (TWK \u2265 65, TIU \u2265 80, TKP \u2265 166). ' +
          (res.pass ? 'Ketiga passing grade tercapai \u2014 lulus Try Out!' : 'Belum lulus Try Out \u2014 ada materi yang belum mencapai passing grade-nya.');
        if (!state.exam.isFirstTryout) note += ' Ini percobaan ulang \u2014 nilai yang dipakai untuk ranking tetap dari ujian pertama.';
        if (res.pass && res.score >= TRYOUT_UNLOCK_TOTAL && !isTrialUser()) note += ' Semua tingkat, bos, dan ketiga paket Simulasi SKD kini terbuka \u2014 lulus Try Out total \u2265 350!';
      }
    } else if (origin === 'skd') {
      if (state.exam.mode === 'repair') {
        note = 'Perbaikan soal salah ' + skdPkgName(skdPkgOf(state.exam)) + ' \u2014 untuk belajar dari soal yang keliru. Nilai, gelar, dan ranking tetap memakai ujian pertama; perbaikan ini tidak mengubahnya.';
      } else {
        note = skdPkgName(skdPkgOf(state.exam)) + ' \u2014 110 soal, 100 menit. Lulus SKD hanya bila ketiga materi mencapai passing grade-nya (TWK \u2265 65, TIU \u2265 80, TKP \u2265 166). ' +
          (res.pass ? 'Ketiga passing grade tercapai \u2014 lulus SKD!' : 'Belum lulus SKD \u2014 ada materi yang belum mencapai passing grade-nya.');
        if (state.exam.newlyTitled && state.exam.newTitle) note += ' Gelar \u2018' + state.exam.newTitle.title + '\u2019 diraih!';
        if (res.score >= 500 && state.exam.isFirstSkd) note += ' Nilai 500 ke atas: logo Beranda kini berbingkai emas.';
        if (!state.exam.isFirstSkd) note += ' Ini percobaan ulang \u2014 nilai yang dipakai untuk ranking tetap dari ujian pertama.';
      }
    } else if (origin === 'mastery') {
      var trkM = state.exam.track || 'TIU';
      var m = trackOrderOf(trkM).filter(function (x) { return x.key === state.exam.masteryKey; })[0];
      var idx = trackOrderOf(trkM).indexOf(m);
      var best = state.best[state.exam.masteryKey];
      note = 'Skor terbaik sub-materi ini: ' + best + ' / ' + res.max + '. ';
      if (perfect) {
        note += idx < MASTERY_ORDER.length - 1
          ? 'Nilai 100! Sub-materi berikutnya (' + trackOrderOf(trkM)[idx + 1].name + ') sudah terbuka.'
          : 'Nilai 100! Semua tingkat ' + trkM + ' sudah terbuka.';
      } else {
        note += 'Nilai 100 (semua benar) membuka sub-materi berikutnya. Soal yang salah sudah masuk bank Soal yang Salah \u2014 perbaiki di sana sampai semua benar.';
      }
    } else if (origin === 'practice') {
      note = 'Latihan per jenis soal \u2014 1 menit per soal, tanpa passing grade. Ulangi sampai semua benar.';
      // Tampilkan progress jenis ini sekarang (dari pelacak per jenis).
      var pq0 = state.exam.fullSet && state.exam.fullSet[0];
      if (pq0) {
        var trkP = state.exam.track || 'TIU';
        if (trkP === 'TIU') {
          var pmk = masteryOf(pq0.type);
          if (pmk) {
            var pg = groupProgress(pmk, typeGroupNameOf(pq0), state.questions, state.typeBest, trkP);
            note += ' Progress jenis ini sekarang: ' + pg.pct + '% (benar ' + pg.correct + ' dari ' + pg.total + ' soal).';
          }
        } else {
          var op = trackOrderOf(trkP).filter(function (mm) { return mm.cat === pq0.cat; })[0];
          if (op) {
            var pg2 = groupProgress(op.key, pq0.type, trackQuestionsOf(trkP), state.typeBest, trkP);
            note += ' Progress jenis ini sekarang: ' + pg2.pct + '% (benar ' + pg2.correct + ' dari ' + pg2.total + ' soal).';
          }
        }
      }
    } else if (origin === 'training') {
      /* Kartu hasil menyebut cakupan + sub-materi sesi ini (2026-12-01,
         UX navigasi) supaya hasil tidak terasa generik. */
      note = 'Bank Soal Training · ' + (state.exam.track || 'TIU') +
        (state.exam.practiceKey && state.exam.practiceKey.subtype ? ' · ' + state.exam.practiceKey.subtype : '') +
        ' — latihan per sub-materi, 1 menit per soal, tanpa passing grade. Soal diacak tiap sesi; ulangi untuk urutan baru. Soal yang salah masuk bank Soal yang Salah.';
    } else if (origin === 'sim') {
      var trkSim = state.exam.track || 'TIU';
      note = 'Simulasi CAT ' + trkSim + ' — ' + state.exam.fullSet.length + ' soal. Passing grade ' + trkSim + ': ' + TRACKS[trkSim].passing + ' (maks ' + res.max + ').';
      note += res.pass ? ' Lulus passing grade.' : ' Belum lulus passing grade — bisa diulang.';
    } else {
      var trkBoss = state.exam.track || 'TIU';
      var pgText = trkBoss === 'TKP' ? 'Bos TKP lulus hanya dengan nilai sempurna ' + res.max + '.'
        : 'Passing grade ' + trkBoss + ': ' + TRACKS[trkBoss].passing + ' (minimal ' + (TRACKS[trkBoss].passing / 5) + ' soal benar); lulus bos hanya dengan nilai sempurna ' + res.max + '.';
      note = 'BOS ' + (state.exam.bossTier || 1) + ' ' + trkBoss + ' — Set Soal Baru. ' + pgText;
      if (perfect) {
        var earnedTitle = bossTitlesFor(trkBoss)[state.exam.bossTier || 1];
        note += ' Nilai sempurna! Gelar ‘' + earnedTitle + '’ diraih' +
          ((state.exam.bossTier || 1) < 5 ? ' dan BOS ' + ((state.exam.bossTier || 1) + 1) + ' sudah terbuka.' : ' — semua bos ' + trkBoss + ' sudah ditaklukkan!');
      } else {
        note += ' Gelar ‘' + bossTitlesFor(trkBoss)[state.exam.bossTier || 1] + '’ hanya untuk nilai sempurna. Bisa diulang sampai sempurna.';
      }
    }
    if (state.exam.prevScore !== null && state.exam.prevScore !== undefined && !((origin === 'skd' || origin === 'tryout') && state.exam.mode === 'repair')) {
      note = 'Nilai diperbarui dari ' + state.exam.prevScore + ' menjadi ' + res.score + '. ' + note;
    } else if (auto) {
      note = 'Waktu habis \u2014 jawaban otomatis dikumpulkan dan dinilai. ' + note;
    }
    $('res-note').textContent = note;
    $('res-correct').textContent = res.correct;
    $('res-wrong').textContent = res.wrong;
    $('res-blank').textContent = res.blank;
    /* Rincian nilai Simulasi SKD / Try Out per materi + total + pernyataan lulus. */
    var skdBox = $('skd-result');
    if (skdBox) {
      /* Rincian per materi hanya untuk ujian SKD / Try Out asli;
         perbaikan soal salah menampilkan skornya saja (maks bisa
         kurang dari 550). */
      if ((origin === 'skd' || origin === 'tryout') && state.exam.mode !== 'repair' && res.twk && res.tiu && res.tkp) {
        skdBox.style.display = 'block';
        skdBox.innerHTML = skdResultHtml(res, origin === 'tryout' ? 'Try Out' : (skdPkgOf(state.exam) > 1 ? 'SKD ' + skdPkgOf(state.exam) : 'SKD'));
      } else {
        skdBox.style.display = 'none';
        skdBox.innerHTML = '';
      }
    }
    /* Ranking SKD: kirim nilai ke server setelah hasil tampil. Ranking HANYA
       dibuka dari kartu di menu Ujian (keputusan Bos item 9) — tidak ada
       tombol ranking di layar hasil. Bila offline, nilai disimpan tertunda
       — layar hasil tidak diblokir. */
    var skdNote = $('skd-submit-note');
    if (origin === 'skd' && state.exam.mode !== 'repair' && state.exam.isFirstSkd) {
      if (skdNote) { skdNote.style.display = 'block'; skdNote.textContent = 'Mengirim nilai ke Ranking SKD' + (skdPkgOf(state.exam) > 1 ? ' ' + skdPkgOf(state.exam) : '') + '\u2026'; }
      mcSubmitSkd(skdPkgOf(state.exam), state.exam.answers);
    } else if (origin === 'skd' && state.exam.mode !== 'repair' && !state.exam.isFirstSkd) {
      if (skdNote) { skdNote.style.display = 'block'; skdNote.textContent = 'Percobaan ulang \u2014 nilai tidak dikirim ke Ranking SKD' + (skdPkgOf(state.exam) > 1 ? ' ' + skdPkgOf(state.exam) : '') + '; yang dipakai tetap ujian pertama.'; }
    } else if (origin === 'tryout' && state.exam.mode !== 'repair' && state.exam.isFirstTryout) {
      /* FASE 2: kirim jawaban pertama ke Ranking Try Out (server).
         Bila offline/gagal, mcSubmitTryout menyimpan sebagai tertunda
         dan akan dikirim saat Ranking Try Out dibuka dalam keadaan online. */
      if (skdNote) { skdNote.style.display = 'block'; skdNote.textContent = 'Mengirim nilai ke Ranking Try Out\u2026'; }
      mcSubmitTryout(state.exam.answers);
    } else if (origin === 'tryout' && state.exam.mode !== 'repair' && !state.exam.isFirstTryout) {
      if (skdNote) { skdNote.style.display = 'block'; skdNote.textContent = 'Percobaan ulang \u2014 nilai tidak dikirim ke Ranking Try Out; yang dipakai tetap ujian pertama.'; }
    } else {
      if (skdNote) { skdNote.style.display = 'none'; skdNote.textContent = ''; }
    }
    /* Nomor chip = NOMOR POSISI SESI (1..N — posisi soal di set sesi
       yang sudah diacak + 1), SAMA dengan nomor "Soal N" di layar
       Pembahasan (showReview: posById dari fullSet). Dulu memakai id
       bank ('No. ' + id) yang membingungkan: untuk training itu
       1..1704, bukan nomor soal yang baru dikerjakan. */
    var posById = {};
    (state.exam.fullSet || []).forEach(function (q, i) { posById[q.id] = i + 1; });
    var list = $('res-wrong-list');
    list.innerHTML = '';
    if (res.wrongIds.length === 0) {
      var s = document.createElement('span');
      s.className = 'none';
      s.textContent = 'Tidak ada soal yang salah. Bagus sekali!';
      list.appendChild(s);
    } else {
      res.wrongIds.forEach(function (id) {
        var chip = document.createElement('span');
        chip.textContent = 'No. ' + (posById[id] || id);
        list.appendChild(chip);
      });
    }
    /* Tombol soal yang salah: tampil bila ada soal salah, termasuk
       Simulasi SKD (keputusan Bos 2026-11-28) — untuk belajar dari
       soal yang keliru. Nilai ujian pertama tidak berubah. */
    $('btn-repair').style.display = res.wrongIds.length > 0 ? 'block' : 'none';
    /* Label training: "Jawab ulang soal yang salah" — kata biasa, tanpa
       jargon "perbaiki". SKD / Try Out / bank lama TIDAK berubah. */
    $('btn-repair').textContent = (origin === 'skd' || origin === 'tryout') ? 'Lihat Soal yang Salah'
      : origin === 'training' ? 'Jawab ulang soal yang salah' : 'Perbaiki soal yang salah';
    /* Pembahasan (keputusan Bos 2026-11-30, diperluas 2026-12-01): untuk
       hasil ujian SKD / Try Out / Bank Soal Training DAN bank lama
       (mastery/practice/exam) — mengesampingkan aturan lama "kunci tidak
       pernah ditampilkan", khusus layar pembahasan ini. Tampil begitu
       pengerjaan SELESAI (submit), walau 0 soal salah — isinya SEMUA soal
       yang baru dikerjakan (bukan hanya yang salah), supaya peserta bisa
       melihat mana benar mana salah + alasan tiap opsi. Simulasi CAT
       (sim) DICABUT dari pembahasan (keputusan Bos 2026-12-01 ~15:41).
       ATURAN BARU (keputusan Bos 2026-12-01 ~16:14, diperluas ke bank
       lama 2026-12-01 butir 9): untuk Training / SKD / Try Out DAN bank
       lama (mastery/practice/exam), tombol HANYA tampil bila SEMUA soal
       sesi itu sudah dijawab (res.blank === 0 — blank dihitung
       gradeFor/gradeSkd dari jawaban yang kosong/undefined/''). Bila
       dikumpulkan dengan soal kosong, layar hasil tetap tampil normal
       (nilai, chip soal salah, tombol lain) — hanya tombol pembahasan
       yang disembunyikan. Pengumpulan TIDAK diblokir. Nilai sempurna
       (0 salah, semua dijawab) tetap menampilkan tombol karena
       blank === 0. Aturan ini TIDAK berlaku untuk sesi PERBAIKAN (mode
       repair — tombol tetap tampil bila ada set perbaikan, karena yang
       dinilai jawaban gabungan).
       Di SESI PERBAIKAN tombol tetap tampil bila ada set perbaikan,
       supaya peserta bisa melihat soal yang diperbaikinya tampil HIJAU
       di pembahasan — pembahasan perbaikan tidak boleh menampilkan
       jawaban lama yang sudah diganti (lihat showReview: jawaban
       gabungan + fullSet). */
    var rvBtn = $('btn-review');
    var gated = origin === 'skd' || origin === 'tryout' || origin === 'training' ||
                origin === 'mastery' || origin === 'practice' || origin === 'exam';
    var rvShow = gated &&
                 (state.exam.mode !== 'repair'
                   ? res.blank === 0
                   : (state.exam.set && state.exam.set.length > 0));
    if (rvBtn) rvBtn.style.display = rvShow ? 'block' : 'none';
    if (origin === 'exam') {
      $('btn-retry').textContent = state.exam.bossTier ? 'Ulangi BOS ' + state.exam.bossTier : 'Ulangi simulasi dari awal';
    } else if (origin === 'skd') {
      $('btn-retry').textContent = 'Ulangi ' + skdPkgName(skdPkgOf(state.exam));
    } else if (origin === 'tryout') {
      $('btn-retry').textContent = 'Ulangi Try Out Nasional';
    } else if (origin === 'sim') {
      $('btn-retry').textContent = 'Ulangi Simulasi CAT ' + (state.exam.track || 'TIU');
    } else if (origin === 'practice') {
      $('btn-retry').textContent = 'Ulangi latihan ini';
    } else if (origin === 'training') {
      $('btn-retry').textContent = 'Ulangi latihan ini (soal diacak baru)';
    } else {
      $('btn-retry').textContent = 'Ulangi latihan sub-materi ini';
    }
    /* Tujuan + label kembali KHUSUS training: ke daftar sub-materi
       cakupan yang sama (bukan Beranda) — lihat handler btn-back-home.
       Sesi perbaikan training dari bank Soal yang Salah (tanpa
       sub-materi) kembali ke bank itu. SKD / Try Out / bank lama
       TIDAK berubah. */
    $('btn-back-home').textContent = origin === 'training'
      ? (state.exam.practiceKey ? 'Kembali ke daftar sub-materi' : 'Kembali ke Soal yang Salah')
      : ((origin === 'mastery' || origin === 'exam' || origin === 'practice') ? 'Kembali ke Ujian' : 'Kembali ke Beranda');
    /* Kelompok menu hasil (satu kartu #result-menu, lihat index.html):
       class 'training' HANYA untuk origin training — CSS mengurutkan
       ulang tombolnya (Pembahasan, Jawab ulang, Ulangi, Kembali) dan
       Pembahasan jadi tombol UTAMA (paling menonjol, class 'btn'),
       sedangkan Ulangi jadi sekunder. Origin lain memakai urutan +
       penekanan seperti sebelumnya. */
    var rmenu = $('result-menu');
    if (rmenu) rmenu.classList.toggle('training', origin === 'training');
    var retryBtn = $('btn-retry');
    if (origin === 'training') {
      retryBtn.className = 'btn secondary';
      $('btn-review').className = 'btn';
      /* Ulangi latihan di sesi training tanpa sub-materi (perbaikan
         dari bank Soal yang Salah) tidak ada yang bisa diulang —
         sembunyikan tombolnya di situ. */
      if (!state.exam.practiceKey) retryBtn.style.display = 'none';
    } else {
      retryBtn.className = 'btn';
      $('btn-review').className = 'btn secondary';
      retryBtn.style.display = 'block';
    }
    var tb = $('res-title');
    if (tb) {
      /* Lencana di layar hasil simulasi yang memberi gelar: HANYA
         tulisan gelar baru dengan mahkota — tanpa kata lain. Bingkai
         emas HANYA bila gelar barunya "Master CPNS" (total >= 500);
         gelar tingkat (Pemula/Madya/Utama) tampil tanpa bingkai emas. */
      if (origin === 'skd' && state.exam.newlyTitled && state.exam.newTitle) {
        tb.style.display = 'block';
        tb.innerHTML = '&#128081; ' + esc(state.exam.newTitle.title);
        tb.classList.toggle('gold-frame', state.exam.newTitle.title === 'Master CPNS');
        tb.classList.remove('boss-frame');
      } else if (state.titles.length > 0) { tb.style.display = 'block'; tb.innerHTML = '&#127942; Gelar: <b>' + esc(state.titles.map(function (t) { return t.title; }).join(' · ')) + '</b>';
        /* Bingkai lencana hasil: emas bila simulasi >= 500 (menang bila
           keduanya tercapai), safir bila Master berasal dari jalur
           Bos 5; bila belum ada keduanya, tanpa bingkai. */
        var resGold = skdGold() && hasMasterCpns(state.titles);
        tb.classList.toggle('gold-frame', resGold);
        tb.classList.toggle('boss-frame', !resGold && hasMasterCpns(state.titles) && isMasterBoss());
      }
      else { tb.style.display = 'none'; tb.classList.remove('gold-frame'); tb.classList.remove('boss-frame'); }
    }
    renderMasteryList();
    if (state.exam.newlyTitled) { showCelebration(res); return; }
    showScreen('exam');
  }

  /* Layar Pembahasan (SKD / Try Out / Bank Soal Training / bank lama,
     sesudah submit): daftar SEMUA soal yang baru dikerjakan, diurutkan
     mengikuti nomor tampil peserta (posisi di set ujian yang sudah
     diacak + 1). Pilihan peserta yang salah = MERAH, jawaban benar =
     HIJAU, penjelasan singkat di bawah jawaban benar + alasan tiap opsi
     (expOpts). Soal kosong (tidak dijawab) tampil tanpa pilihan merah.
     Hanya bisa dibuka dari layar hasil — tidak pernah saat ujian
     berjalan. Simulasi CAT (sim) TIDAK punya pembahasan (keputusan Bos
     2026-12-01 ~15:41).
     SESI PERBAIKAN (2026-12-01, temuan Bos): daftarnya = soal-soal yang
     diperbaiki (set perbaikan) + soal yang masih salah, dinilai dari
     JAWABAN GABUNGAN (state.exam.answers sudah digabung di submitExam:
     jawaban perbaikan menimpa jawaban lama) dan posisi/nomor dari
     fullSet — jadi soal yang sudah diperbaiki jadi benar tampil HIJAU
     ("sudah diperbaiki"), tanpa merah untuk jawaban lama yang sudah
     diganti; soal yang masih salah tetap MERAH.
     ALASAN PER OPSI (2026-12-01): bila soal punya q.expOpts {A..E},
     alasan tiap opsi tampil di bawah opsi itu; bila tidak ada, tampilkan
     `exp` lama seperti sebelumnya. */
  function showReview() {
    if (!state.exam || !state.exam.lastResult) return;
    var res = state.exam.lastResult;
    var origin = state.exam.origin;
    if (origin !== 'skd' && origin !== 'tryout' && origin !== 'training' &&
        origin !== 'mastery' && origin !== 'practice' && origin !== 'exam') return;
    var isRepair = state.exam.mode === 'repair';
    /* 2026-12-01 (keputusan Bos ~15:41): pembahasan tampil walau 0 soal
       salah — isinya semua soal sesi, bukan hanya yang salah. */
    var list = $('review-list');
    var sub = $('review-sub');
    /* fullSet = seluruh soal yang dinilai (di sesi perbaikan LEBIH BESAR
       dari set yang dikerjakan: set hanya soal yang diperbaiki). Posisi
       dan lookup soal selalu dari fullSet supaya nomor tampil sama
       dengan nomor di sesi asal dan soal yang masih salah di luar set
       perbaikan (mis. jawaban awal hilang) tidak hilang dari daftar. */
    var fullSet = state.exam.fullSet || state.exam.set || [];
    var posById = {};
    var byId = {};
    fullSet.forEach(function (q, i) { posById[q.id] = i + 1; byId[q.id] = q; });
    var ids;
    if (isRepair) {
      /* Gabungan: semua soal yang diperbaiki di sesi ini + soal yang
         masih salah sesudah perbaikan (keduanya dari jawaban gabungan).
         Soal yang sudah diperbaiki jadi benar ikut tampil — HIJAU. */
      var seen = {};
      ids = [];
      (state.exam.set || []).forEach(function (q) { if (!seen[q.id]) { seen[q.id] = true; ids.push(q.id); } });
      (res.wrongIds || []).forEach(function (id) { if (!seen[id]) { seen[id] = true; ids.push(id); } });
    } else {
      /* 2026-12-01 (keputusan Bos ~15:41): SEMUA soal sesi (fullSet,
         urutan sesi), bukan hanya yang salah. */
      ids = fullSet.map(function (q) { return q.id; });
    }
    ids = ids.sort(function (a, b) { return (posById[a] || 0) - (posById[b] || 0); });
    if (ids.length === 0) return;
    var originLabel = origin === 'tryout' ? 'Try Out Nasional'
      : origin === 'training' ? 'Bank Soal Training'
      : origin === 'skd' ? skdPkgName(skdPkgOf(state.exam))
      : origin === 'mastery' ? (state.exam.track || 'TIU') + ' Ujian'
      : origin === 'practice' ? (state.exam.track || 'TIU') + ' Latihan'
      : origin === 'exam' ? 'BOS ' + (state.exam.track || 'TIU')
      : 'Latihan';
    if (sub) sub.textContent = isRepair
      ? originLabel + ' — ' + ids.length + ' soal diperbaiki dari ' + fullSet.length + ' soal. Hijau = jawaban benar (termasuk yang sudah diperbaiki), merah = jawabanmu yang masih salah.'
      : originLabel + ' — ' + fullSet.length + ' soal. Hijau = jawaban benar, merah = jawabanmu yang salah.';
    list.innerHTML = '';
    ids.forEach(function (id) {
      var q = byId[id];
      if (!q) return;
      /* state.exam.answers di sesi perbaikan SUDAH jawaban gabungan
         (submitExam menimpanya dengan merged) — jangan pernah memakai
         baseAnswers / jawaban sesi asal di sini. */
      var picked = state.exam.answers[q.id];
      var fixed = isRepair && picked && picked === q.k;
      var item = document.createElement('div');
      item.className = 'card rev-item';
      var h = '<div class="rev-head"><b>Soal ' + posById[id] + '</b><span class="muted">' + esc(q.sec) + ' &middot; ' + esc(q.cat) + '</span>' + (picked ? (fixed ? '<span class="rev-blank">sudah diperbaiki</span>' : '') : '<span class="rev-blank">tidak dijawab</span>') + '</div>' +
        '<p class="rev-q">' + esc(q.q) + '</p>';
      if (q.image) h += '<div class="rev-img"><img src="' + esc(q.image) + '" alt="Gambar soal"></div>';
      h += '<div class="rev-opts">';
      q.options.forEach(function (opt, i) {
        var L = letters()[i];
        var cls = 'rev-opt';
        var tag = '';
        if (L === q.k) { cls += ' rev-correct'; tag = '<span class="rev-tag">Jawaban benar</span>'; }
        else if (picked && L === picked) { cls += ' rev-wrong'; tag = '<span class="rev-tag">Jawabanmu</span>'; }
        /* Alasan per opsi (hanya bila expOpts ada untuk soal ini):
           tampil di bawah teks opsi itu; tanpa expOpts tidak ada
           tambahan apa pun di sini (pembahasan umum di bawah tetap
           memakai `exp` lama). Gaya inline supaya tidak perlu
           mengubah style.css — tampilan hanya ada di layar pembahasan,
           tidak pernah saat ujian berjalan. */
        var reason = '';
        if (q.expOpts && typeof q.expOpts[L] === 'string' && q.expOpts[L].trim()) {
          reason = '<span class="rev-opt-reason" style="display:block;margin-top:6px;font-size:14px;line-height:1.5;"><b>Alasan:</b> ' + esc(q.expOpts[L]) + '</span>';
        }
        h += '<div class="' + cls + '"><span class="letter">' + L + '</span><span class="otx">' + esc(opt) + ((q.optImages && q.optImages[i]) ? '<img class="opt-img" src="' + esc(q.optImages[i]) + '" alt="Gambar opsi ' + L + '">' : '') + reason + '</span>' + tag + '</div>';
      });
      h += '</div>';
      h += '<div class="rev-exp"><b>Pembahasan:</b> ' + esc(q.exp || 'Pembahasan belum tersedia untuk soal ini.') + '</div>';
      item.innerHTML = h;
      list.appendChild(item);
    });
    showScreen('review');
  }

  function showCelebration(res) {
    $('cel-score').textContent = res.score + ' / ' + res.max;
    var nt = state.exam.newTitle;
    var ct = $('cel-title');
    if (ct) ct.textContent = nt ? nt.title : 'Master TIU';
    var cs = $('cel-sub');
    if (cs) cs.textContent = nt ? ((nt.track === 'SKD' || (nt.track || '').indexOf('SKD') === 0) ? (nt.title === 'Master CPNS' ? 'Kamu meraih gelar Master CPNS lewat Simulasi SKD!' : 'Kamu meraih gelar ' + nt.title + ' lewat ' + (nt.track === 'SKD' ? 'Simulasi SKD 1' : 'Simulasi SKD ' + nt.track.replace('SKD', '')) + '!') : (nt.title === 'Master CPNS' ? 'Kamu menaklukkan BOS 5 di TIU, TWK, dan TKP dengan nilai sempurna!' : 'Kamu mengalahkan BOS ' + nt.boss + ' (' + (nt.track || 'TIU') + ') dengan nilai sempurna!')) : 'Kamu mengalahkan level BOS dengan nilai sempurna!';
    $('cel-date').textContent = nt
      ? new Date(state.titles.filter(function (t) { return t.title === nt.title; })[0].t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
      : '';
    showScreen('celebration');
  }

  $('btn-cel-result').addEventListener('click', function () { showScreen('exam'); });
  $('btn-cel-jalur').addEventListener('click', function () {
    $('exam-result').style.display = 'none';
    $('exam-intro').style.display = 'block';
    state.exam = null;
    showScreen('mastery');
  });
  $('btn-retry').addEventListener('click', function () {
    var o = state.exam ? state.exam.origin : 'exam';
    if (o === 'skd') {
      startSimSKD(state.exam.skdPkg || 1);
    } else if (o === 'tryout') {
      startTryout();
    } else if (o === 'training' && state.exam.practiceKey) {
      /* Ulangi latihan training (2026-12-01, UX navigasi): mulai lagi
         sub-materi yang sama dengan acakan BARU (startTraining
         mengacak ulang seluruh pool). Dulu tidak ada cabang training di
         sini — tombol jatuh ke startExam (BOS 1) yang diam-diam tidak
         jalan bila bos belum terbuka. */
      var trk = state.exam.track || 'TIU';
      var sub = TRAINING_SUBS[trk].filter(function (s) { return s.cat === state.exam.practiceKey.cat; })[0];
      if (sub) startTraining(trk, sub.key);
    } else if (o === 'practice' && state.exam.practiceKey) {
      startPractice(state.exam.track || 'TIU', state.exam.practiceKey.cat, state.exam.practiceKey.subtype, state.exam.practiceKey.prefix);
    } else if (o === 'mastery' && state.exam.masteryKey) {
      startMastery(state.exam.track || 'TIU', state.exam.masteryKey);
    } else if (o === 'sim') {
      startSim(state.exam.track || 'TIU');
    } else if (state.exam && state.exam.bossTier > 1) {
      startBoss(state.exam.track || 'TIU', state.exam.bossTier);
    } else if (state.exam && state.exam.simSet === 'campuran') {
      startExamMixed();
    } else {
      startExam(state.exam ? state.exam.track || 'TIU' : 'TIU');
    }
  });
  $('btn-back-home').addEventListener('click', function () {
    /* Tujuan kembali SATU tingkat (2026-12-01, UX navigasi training):
       training -> daftar sub-materi cakupan yang sama (trackSel
       'TRAINING-<cakupan>'); perbaikan training dari bank Soal yang
       Salah (tanpa sub-materi) -> bank itu. Dulu training jatuh ke
       Beranda karena backToMastery tidak mencakup origin training. */
    var ex = state.exam;
    var backToMastery = ex && (ex.origin === 'mastery' || ex.origin === 'exam' || ex.origin === 'practice');
    var backToTrainingList = ex && ex.origin === 'training' && ex.practiceKey;
    var backToWrongBank = ex && ex.origin === 'training' && !ex.practiceKey;
    if (backToTrainingList) state.trackSel = 'TRAINING-' + (ex.track || 'TIU');
    $('exam-result').style.display = 'none';
    $('exam-intro').style.display = 'block';
    state.exam = null;
    showScreen(backToWrongBank ? 'wrongbank' : (backToMastery || backToTrainingList ? 'mastery' : 'home'));
  });
  $('btn-repair').addEventListener('click', function () {
    /* SKD boleh diperbaiki untuk BELAJAR (asal skd): sesi repair asal
       skd; jawaban ujian yang sudah dikumpulkan tetap terkunci dan
       nilai ujian pertama tidak berubah. */
    var res = state.exam.lastResult;
    if (!res || res.wrongIds.length === 0) return;
    var baseAnswers = state.exam.answers;
    var fullSet = state.exam.fullSet;
    var repairSet = fullSet.filter(function (q) { return res.wrongIds.indexOf(q.id) !== -1; });
    state.exam = { answers: {}, current: 0, secondsLeft: null, timerId: null,
                   mode: 'repair', origin: state.exam.origin, set: repairSet, fullSet: fullSet,
                   masteryKey: state.exam.masteryKey, practiceKey: state.exam.practiceKey,
                   simSet: state.exam.simSet, bossTier: state.exam.bossTier, optOrder: null,
                   baseAnswers: baseAnswers, prevScore: res.score, running: true, lastResult: null,
                   newlyTitled: false, newTitle: null, track: state.exam.track || 'TIU',
                   skdPkg: state.exam.skdPkg || 1 };
    attachRepairShuffle(state.exam);
    $('exam-result').style.display = 'none';
    $('exam-run').style.display = 'block';
    showScreen('exam'); // timer disembunyikan otomatis (bukan mode simulasi)
    renderQuestion();
  });
  $('btn-review').addEventListener('click', function () { showReview(); });
  $('btn-review-back').addEventListener('click', function () { showScreen('exam'); });

  // Tampilkan intro ujian saat pertama kali membuka tab Latihan
  if (!state.exam) { $('exam-intro').style.display = 'block'; }
  // Tampilkan gelar sejak awal (bukan hanya saat pindah tab):
  // layar beranda aktif lewat HTML, tapi showScreen('home') tidak dipanggil
  // saat muat pertama, jadi tanpa ini badge gelar tersembunyi.
  // (Riwayat latihan dan jumlah soal salah tidak lagi ditampilkan di Beranda.)
  renderTitleBadge();
  /* Menu Profil: avatar bulat di hero Beranda -> layar Profil. */
  renderAvatar();
  /* Pengingat belajar: tegaskan jadwal saat aplikasi dibuka — alarm
     native bisa hilang bila aplikasi dipaksa berhenti; jadwal web
     dipersenjatai ulang tiap kali halaman dibuka. */
  applyReminderSchedule(loadReminder());
  var rbClose = $('btn-reminder-banner-close');
  if (rbClose) rbClose.addEventListener('click', function () { var b = $('reminder-banner'); if (b) b.style.display = 'none'; });
  var rbGo = $('btn-reminder-banner-go');
  if (rbGo) rbGo.addEventListener('click', function () { var b = $('reminder-banner'); if (b) b.style.display = 'none'; showScreen('mastery'); });
  $('btn-avatar').addEventListener('click', function () { showScreen('profile'); });
  $('btn-profile-back').addEventListener('click', function () { showScreen('home'); });
  $('btn-profile-change-pass').addEventListener('click', mcOpenForgotFromProfile);
  $('btn-profile-avatar').addEventListener('click', function () { $('profile-file').click(); });
  $('profile-file').addEventListener('change', function () { if (this.files && this.files[0]) handleProfilePhotoFile(this.files[0]); this.value = ''; });
  $('btn-profile-save-name').addEventListener('click', function () {
    var v = ($('profile-display-name').value || '').trim().slice(0, 30);
    saveProfileName(v);
    var m = $('profile-name-msg');
    if (m) { m.textContent = 'Nama tampilan disimpan.'; m.style.display = 'block'; }
    renderProfile();
  });
  $('profile-reminder-on').addEventListener('change', function () { var r = loadReminder(); r.on = this.checked; saveReminder(r); });
  $('profile-reminder-time').addEventListener('change', function () { var r = loadReminder(); r.time = this.value || '19:00'; saveReminder(r); });
  $('btn-wrongbank-back').addEventListener('click', function () { showScreen('mastery'); });
  $('btn-riwayat-back').addEventListener('click', function () { showScreen('mastery'); });
  /* Ranking SKD: hanya dari kartu di menu Ujian (keputusan Bos item 9). */
  $('btn-ranking-back').addEventListener('click', function () { showScreen(skdRankingReturn); });
  $('btn-ranking-refresh').addEventListener('click', function () { loadSkdRanking(1); });
  /* Ranking SKD 2 / SKD 3 — layar terpisah per paket (Bos 2026-12-01). */
  $('btn-ranking-skd2-back').addEventListener('click', function () { showScreen(skdRankingReturn); });
  $('btn-ranking-skd2-refresh').addEventListener('click', function () { loadSkdRanking(2); });
  $('btn-ranking-skd3-back').addEventListener('click', function () { showScreen(skdRankingReturn); });
  $('btn-ranking-skd3-refresh').addEventListener('click', function () { loadSkdRanking(3); });
  /* Ranking Try Out: hanya dari kartu di submenu Try Out; kembali ke
     submenu Try Out (bukan ke Ranking SKD / pemilih menu). */
  $('btn-ranking-tryout-back').addEventListener('click', function () { showScreen(tryoutRankingReturn); });
  $('btn-ranking-tryout-refresh').addEventListener('click', function () { loadTryoutRanking(); });
  /* Ranking terkunci (trial): tombol ke Daftar/pembayaran memakai alur
     upgrade yang sudah ada (tab Daftar + email terisi); kembali ke
     submenu asal (SKD / Try Out). */
  $('btn-ranking-locked-upgrade').addEventListener('click', function () { mcShowPayUpgrade(); });
  $('btn-ranking-locked-back').addEventListener('click', function () { showScreen(rankingLockedReturn); });
  /* Gerbang otentikasi di startup: ada sesi -> Beranda, tidak ada -> layar Masuk/Daftar. */
  mcInitAuth();
})();
