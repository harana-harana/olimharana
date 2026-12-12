/**
 * Server Latihan OMNAS — Google Apps Script + Google Sheets
 * Menyimpan akun siswa dan semua nilai/riwayat "soal ulang".
 *
 * Cara pasang (ringkas):
 * 1. Buat Google Sheet baru, misalnya "Data Latihan OMNAS".
 * 2. Menu Ekstensi → Apps Script. Hapus isi Code.gs, tempel seluruh file ini, simpan.
 * 3. Jalankan fungsi `siapkan` sekali (izinkan akses) → lembar users, sessions, results dibuat.
 * 4. Terapkan → Deployment baru → jenis "Aplikasi web":
 *      Jalankan sebagai: Saya ; Yang memiliki akses: Siapa saja.
 * 5. Salin URL Web App (berakhiran /exec) ke config.js → OMNAS_API_URL.
 * Akun dengan nama pengguna "admin" otomatis menjadi SUPERADMIN: daftarkan akun admin lebih dulu.
 * Peran akun: superadmin (hanya "admin"), admin (admin sekolah), siswa.
 * Superadmin mengatur peran dan sekolah setiap akun lewat halaman Kelola Akun (alamat situs + #kelola).
 * Admin sekolah hanya melihat rekap siswa yang nama sekolahnya sama dengan sekolah di akunnya.
 * Akun baru berstatus "menunggu" sampai disetujui superadmin. Akun lama (kolom status kosong) dianggap aktif.
 * Setelah mengganti file ini, jalankan `siapkan` sekali lagi (menambah kolom status bila belum ada).
 * Setelah mengganti file ini: Terapkan → Kelola deployment → edit (ikon pensil) → Versi: Versi baru → Terapkan.
 */
const SH_USERS = 'users', SH_SESS = 'sessions', SH_RES = 'results', SUPER = 'admin';

function siapkan() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const mk = (n, h) => { let s = ss.getSheetByName(n); if (!s) s = ss.insertSheet(n); if (s.getLastRow() === 0) s.appendRow(h); s.setFrozenRows(1); };
  mk(SH_USERS, ['username', 'nama', 'kelas', 'sekolah', 'salt', 'hash', 'peran', 'dibuat', 'status']);
  const u = ss.getSheetByName(SH_USERS); if (!u.getRange(1, 9).getValue()) u.getRange(1, 9).setValue('status');
  mk(SH_SESS, ['token', 'username', 'dibuat']);
  mk(SH_RES, ['username', 'waktu', 'jenis', 'mapel', 'paket', 'skor', 'json']);
}

function doGet() { return out({ ok: true, msg: 'Server Latihan OMNAS aktif.' }); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents || '{}');
    const f = { register, login, me, logout, saveResult, results, adminData, listUsers, setUser, resetPass, setStatus }[d.action];
    return out(f ? f(d) : { ok: false, msg: 'Aksi tidak dikenal.' });
  } catch (err) {
    return out({ ok: false, msg: 'Kesalahan server: ' + err.message });
  } finally { try { lock.releaseLock(); } catch (x) { } }
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function sh(n) { return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(n); }
function rows(n) { const v = sh(n).getDataRange().getValues(); v.shift(); return v; }
function hash(s) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join(''); }
function okUser(u) { return /^[a-z0-9._]{3,30}$/.test(u); }
function roleOf(u, stored) { return u === SUPER ? 'superadmin' : (stored === 'admin' ? 'admin' : 'siswa'); }
function normSek(s) {
  let t = ' ' + String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').replace(/\s+/g, ' ').trim() + ' ';
  t = t.replace(/ 0+(\d)/g, ' $1');
  t = t.replace(/ negri /g, ' negeri ').replace(/ neg /g, ' negeri ');
  t = t.replace(/ (sd|smp|sma|smk|mts|slb) ?n /g, ' $1 negeri ');
  t = t.replace(/ min /g, ' mi negeri ').replace(/ man /g, ' ma negeri ');
  t = t.replace(/ sekolah dasar /g, ' sd ').replace(/ sekolah menengah pertama /g, ' smp ').replace(/ sekolah menengah atas /g, ' sma ').replace(/ sekolah menengah kejuruan /g, ' smk ');
  t = t.replace(/ madrasah tsanawiyah /g, ' mts ').replace(/ madrasah ibtidaiyah /g, ' mi ').replace(/ madrasah aliyah /g, ' ma ');
  return t.replace(/\s+/g, ' ').trim();
}
function statusOf(u, st) { if (u === SUPER) return 'aktif'; st = String(st || ''); return st === 'menunggu' || st === 'nonaktif' ? st : 'aktif'; }
function findUser(u) { const r = rows(SH_USERS).find(x => String(x[0]) === u); return r ? { username: String(r[0]), nama: r[1], kelas: r[2], sekolah: r[3], salt: r[4], hash: r[5], peran: roleOf(String(r[0]), r[6]), status: statusOf(String(r[0]), r[8]) } : null; }
function rowIndex(u) { const v = sh(SH_USERS).getDataRange().getValues(); for (let i = 1; i < v.length; i++) if (String(v[i][0]) === u) return i + 1; return 0; }
function isSuper(d) { const x = userOf(d.token); return x && x.peran === 'superadmin' ? x : null; }
function pub(x) { return { username: x.username, nama: x.nama, kelas: x.kelas, sekolah: x.sekolah, peran: x.peran, status: x.status }; }
function userOf(token) {
  if (!token) return null;
  const r = rows(SH_SESS).find(x => String(x[0]) === token);
  return r ? findUser(String(r[1])) : null;
}

function register(d) {
  const u = String(d.username || '').toLowerCase().trim();
  if (!okUser(u)) return { ok: false, msg: 'Nama pengguna 3–30 karakter: huruf kecil, angka, titik, atau garis bawah.' };
  if (!d.nama || String(d.password || '').length < 6) return { ok: false, msg: 'Nama dan kata sandi (minimal 6 karakter) wajib diisi.' };
  if (u !== SUPER && !String(d.sekolah || '').trim()) return { ok: false, msg: 'Nama sekolah wajib diisi.' };
  if (findUser(u)) return { ok: false, msg: 'Nama pengguna sudah dipakai.' };
  const salt = Utilities.getUuid();
  sh(SH_USERS).appendRow([u, String(d.nama).slice(0, 60), String(d.kelas || '').slice(0, 10), String(d.sekolah || '').slice(0, 60), salt, hash(salt + d.password), u === SUPER ? 'superadmin' : 'siswa', new Date(), u === SUPER ? 'aktif' : 'menunggu']);
  return login({ username: u, password: d.password });
}

function login(d) {
  const u = String(d.username || '').toLowerCase().trim(), x = findUser(u);
  if (!x || x.hash !== hash(x.salt + d.password)) return { ok: false, msg: 'Nama pengguna atau kata sandi salah.' };
  const token = Utilities.getUuid() + Utilities.getUuid();
  sh(SH_SESS).appendRow([token, u, new Date()]);
  return { ok: true, token, user: pub(x) };
}

function me(d) { const x = userOf(d.token); return x ? { ok: true, user: pub(x) } : { ok: false }; }

function logout(d) {
  const s = sh(SH_SESS), v = s.getDataRange().getValues();
  for (let i = v.length - 1; i >= 1; i--) if (String(v[i][0]) === d.token) s.deleteRow(i + 1);
  return { ok: true };
}

function saveResult(d) {
  const x = userOf(d.token); if (!x) return { ok: false, msg: 'Sesi habis, silakan masuk lagi.' };
  if (x.status !== 'aktif') return { ok: false, msg: 'Akun belum aktif.' };
  const r = d.result || {};
  const ada = rows(SH_RES).some(v => String(v[0]) === x.username && String(v[6]).indexOf('"id":"' + r.id + '"') >= 0);
  if (!ada) sh(SH_RES).appendRow([x.username, new Date(r.ts || Date.now()), r.kind || 'latihan', r.mapel || r.subj || '', r.paket || r.pack || '', r.kind ? (r.ok ? 'benar' : 'salah') : r.skor, JSON.stringify(r)]);
  return { ok: true };
}

function results(d) {
  const x = userOf(d.token); if (!x) return { ok: false, msg: 'Sesi habis.' };
  return { ok: true, results: rows(SH_RES).filter(v => String(v[0]) === x.username).map(v => JSON.parse(v[6])) };
}

function adminData(d) {
  const x = userOf(d.token); if (!x || (x.peran !== 'admin' && x.peran !== 'superadmin')) return { ok: false, msg: 'Akun ini bukan admin.' };
  let users = rows(SH_USERS).map(r => ({ username: String(r[0]), nama: r[1], kelas: r[2], sekolah: r[3], peran: roleOf(String(r[0]), r[6]), status: statusOf(String(r[0]), r[8]) })).filter(u => u.peran === 'siswa' && u.status !== 'menunggu');
  if (x.peran === 'admin') {
    const ks = normSek(x.sekolah);
    if (!ks) return { ok: false, msg: 'Akun admin sekolah ini belum punya nama sekolah. Minta superadmin mengisinya di Kelola Akun.' };
    users = users.filter(u => normSek(u.sekolah) === ks);
  }
  const ids = new Set(users.map(u => u.username));
  const res = rows(SH_RES).filter(v => ids.has(String(v[0]))).map(v => Object.assign({ username: String(v[0]) }, JSON.parse(v[6])));
  return { ok: true, scope: x.peran === 'admin' ? 'sekolah' : 'semua', sekolah: x.sekolah, users, results: res };
}

/* ===== Khusus superadmin ===== */
function listUsers(d) {
  if (!isSuper(d)) return { ok: false, msg: 'Halaman ini khusus superadmin.' };
  return { ok: true, users: rows(SH_USERS).map(r => ({ username: String(r[0]), nama: r[1], kelas: r[2], sekolah: r[3], peran: roleOf(String(r[0]), r[6]), dibuat: r[7] ? new Date(r[7]).getTime() : 0, status: statusOf(String(r[0]), r[8]) })) };
}

function setUser(d) {
  if (!isSuper(d)) return { ok: false, msg: 'Halaman ini khusus superadmin.' };
  const t = String(d.target || ''), i = rowIndex(t);
  if (!i) return { ok: false, msg: 'Akun tidak ditemukan.' };
  if (t === SUPER) return { ok: false, msg: 'Akun superadmin tidak bisa diubah dari sini.' };
  const peran = d.peran === 'admin' ? 'admin' : 'siswa', s = sh(SH_USERS);
  if (d.sekolah !== undefined) s.getRange(i, 4).setValue(String(d.sekolah).slice(0, 60));
  if (d.kelas !== undefined) s.getRange(i, 3).setValue(String(d.kelas).slice(0, 10));
  if (d.nama) s.getRange(i, 2).setValue(String(d.nama).slice(0, 60));
  if (peran === 'admin' && !normSek(d.sekolah !== undefined ? d.sekolah : s.getRange(i, 4).getValue())) return { ok: false, msg: 'Isi nama sekolah dulu sebelum menjadikannya admin sekolah.' };
  s.getRange(i, 7).setValue(peran);
  return { ok: true, user: pub(findUser(t)) };
}

function resetPass(d) {
  if (!isSuper(d)) return { ok: false, msg: 'Halaman ini khusus superadmin.' };
  const t = String(d.target || ''), i = rowIndex(t);
  if (!i) return { ok: false, msg: 'Akun tidak ditemukan.' };
  if (String(d.password || '').length < 6) return { ok: false, msg: 'Kata sandi baru minimal 6 karakter.' };
  const salt = Utilities.getUuid(), s = sh(SH_USERS);
  s.getRange(i, 5, 1, 2).setValues([[salt, hash(salt + d.password)]]);
  const ss = sh(SH_SESS), v = ss.getDataRange().getValues();
  for (let k = v.length - 1; k >= 1; k--) if (String(v[k][1]) === t) ss.deleteRow(k + 1);
  return { ok: true };
}

function setStatus(d) {
  if (!isSuper(d)) return { ok: false, msg: 'Halaman ini khusus superadmin.' };
  const list = (Array.isArray(d.targets) ? d.targets : [d.target]).map(String).filter(t => t && t !== SUPER);
  if (!list.length) return { ok: false, msg: 'Tidak ada akun yang dipilih.' };
  const s = sh(SH_USERS), v = s.getDataRange().getValues(), ss = sh(SH_SESS);
  const dropSess = t => { const w = ss.getDataRange().getValues(); for (let k = w.length - 1; k >= 1; k--) if (String(w[k][1]) === t) ss.deleteRow(k + 1); };
  if (d.status === 'tolak') {
    for (let i = v.length - 1; i >= 1; i--) if (list.indexOf(String(v[i][0])) >= 0 && statusOf(String(v[i][0]), v[i][8]) === 'menunggu') { s.deleteRow(i + 1); dropSess(String(v[i][0])); }
    return { ok: true };
  }
  const st = d.status === 'nonaktif' ? 'nonaktif' : 'aktif';
  for (let i = 1; i < v.length; i++) if (list.indexOf(String(v[i][0])) >= 0) { s.getRange(i + 1, 9).setValue(st); if (st === 'nonaktif') dropSess(String(v[i][0])); }
  return { ok: true };
}
