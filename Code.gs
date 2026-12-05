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
 * Akun dengan nama pengguna "admin" otomatis menjadi admin: daftarkan akun admin lebih dulu.
 */
const SH_USERS = 'users', SH_SESS = 'sessions', SH_RES = 'results';

function siapkan() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const mk = (n, h) => { let s = ss.getSheetByName(n); if (!s) s = ss.insertSheet(n); if (s.getLastRow() === 0) s.appendRow(h); s.setFrozenRows(1); };
  mk(SH_USERS, ['username', 'nama', 'kelas', 'sekolah', 'salt', 'hash', 'peran', 'dibuat']);
  mk(SH_SESS, ['token', 'username', 'dibuat']);
  mk(SH_RES, ['username', 'waktu', 'jenis', 'mapel', 'paket', 'skor', 'json']);
}

function doGet() { return out({ ok: true, msg: 'Server Latihan OMNAS aktif.' }); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents || '{}');
    const f = { register, login, me, logout, saveResult, results, adminData }[d.action];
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
function findUser(u) { const r = rows(SH_USERS).find(x => String(x[0]) === u); return r ? { username: r[0], nama: r[1], kelas: r[2], sekolah: r[3], salt: r[4], hash: r[5], peran: r[6] } : null; }
function pub(x) { return { username: x.username, nama: x.nama, kelas: x.kelas, sekolah: x.sekolah, peran: x.peran }; }
function userOf(token) {
  if (!token) return null;
  const r = rows(SH_SESS).find(x => String(x[0]) === token);
  return r ? findUser(String(r[1])) : null;
}

function register(d) {
  const u = String(d.username || '').toLowerCase().trim();
  if (!okUser(u)) return { ok: false, msg: 'Nama pengguna 3–30 karakter: huruf kecil, angka, titik, atau garis bawah.' };
  if (!d.nama || String(d.password || '').length < 6) return { ok: false, msg: 'Nama dan kata sandi (minimal 6 karakter) wajib diisi.' };
  if (findUser(u)) return { ok: false, msg: 'Nama pengguna sudah dipakai.' };
  const salt = Utilities.getUuid();
  sh(SH_USERS).appendRow([u, String(d.nama).slice(0, 60), String(d.kelas || '').slice(0, 10), String(d.sekolah || '').slice(0, 60), salt, hash(salt + d.password), u === 'admin' ? 'admin' : 'siswa', new Date()]);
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
  const x = userOf(d.token); if (!x || x.peran !== 'admin') return { ok: false, msg: 'Akun ini bukan admin.' };
  const users = rows(SH_USERS).map(r => ({ username: r[0], nama: r[1], kelas: r[2], sekolah: r[3], peran: r[6] }));
  const res = rows(SH_RES).map(v => Object.assign({ username: String(v[0]) }, JSON.parse(v[6])));
  return { ok: true, users, results: res };
}
