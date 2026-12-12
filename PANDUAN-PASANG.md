# Panduan Memasang Latihan Olimpiade (GitHub sendiri + domain sendiri)

Di setiap link, ganti **NAMAAKUN** dengan nama akun GitHub dan **NAMAREPO** dengan nama repo (contoh: `latihan-omnas`).

## A. Buat akun dan repo GitHub
1. Buat akun GitHub baru (lewati jika sudah punya): https://github.com/signup
2. Buat repo baru: https://github.com/new
   - Repository name: `latihan-omnas`
   - Pilih **Public** (GitHub Pages gratis hanya untuk repo publik)
   - Centang **Add a README file**, lalu klik **Create repository**.

## B. Unggah file aplikasi
1. Ekstrak zip. Buka folder `omnas`.
2. Buka: https://github.com/NAMAAKUN/NAMAREPO/upload/main
3. Pilih semua **isi** folder `omnas` (index.html, config.js, Code.gs, PANDUAN-PASANG.md, dan folder `data`), lalu seret ke kotak unggah.
   Penting: yang diseret isinya, bukan folder `omnas`-nya, supaya `index.html` ada di halaman depan repo.
4. Klik **Commit changes**.

## C. Nyalakan GitHub Pages
1. Buka: https://github.com/NAMAAKUN/NAMAREPO/settings/pages
2. Di bagian **Build and deployment**: Source = **Deploy from a branch**, Branch = **main**, folder **/(root)**, lalu klik **Save**.
3. Tunggu 1–2 menit. Aplikasi bisa dibuka di https://NAMAAKUN.github.io/NAMAREPO/ (masih mode uji coba).

## D. Pasang domain sendiri
1. Beli domain (misalnya di IDwebhost seperti domain TKA).
2. Kembali ke https://github.com/NAMAAKUN/NAMAREPO/settings/pages, isi **Custom domain** dengan nama domain (contoh `omnas-harana.my.id`), lalu klik **Save**. Lakukan langkah ini lebih dulu sebelum mengatur DNS.
3. Masuk ke panel domain (IDwebhost → Domain → Kelola DNS / DNS Management), tambahkan:

| Tipe | Nama/Host | Isi/Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | NAMAAKUN.github.io |

   Hapus dulu A record bawaan yang mengarah ke IP lain (jika ada).
4. Tunggu sampai DNS aktif (bisa beberapa menit sampai 24 jam). Setelah tulisan "DNS check successful" muncul di halaman Pages, centang **Enforce HTTPS**.

## E. Hubungkan ke Google Sheets (akun & nilai siswa)
1. Buat Google Sheet baru: https://sheets.new (beri nama "Data Latihan Olimpiade").
2. Menu **Ekstensi → Apps Script**. Hapus isi `Code.gs`, tempel seluruh isi file `Code.gs` dari folder ini, lalu simpan.
3. Pilih fungsi **siapkan** → **Jalankan** → izinkan akses. Muncul lembar `users`, `sessions`, `results`.
4. **Terapkan → Deployment baru → Aplikasi web**. Jalankan sebagai: **Saya**. Akses: **Siapa saja**. Klik **Terapkan**, lalu salin URL yang berakhiran `/exec`.
5. Edit config: https://github.com/NAMAAKUN/NAMAREPO/edit/main/config.js
   Tempel URL di antara tanda kutip: `window.OMNAS_API_URL = 'https://script.google.com/macros/s/.../exec';`
6. Klik **Commit changes**.
7. Daftarkan akun dengan nama pengguna **admin** lebih dulu (akun ini otomatis bisa membuka Rekap Admin).

## Lain-lain
- Lama waktu per paket: ubah `window.OMNAS_DURASI_MENIT = 60;` di `config.js`.
- Bank soal baru (misalnya Bahasa Inggris Level 4): unggah file datanya ke folder `data` (https://github.com/NAMAAKUN/NAMAREPO/upload/main/data), lalu tambahkan satu baris `<script src="data/nama-file.js"></script>` di `index.html` di bawah baris data matematika.
- Kelompok soal baru (selain Soal OMNAS, misalnya Soal OSN): tambahkan kelompoknya di bagian `KELOMPOK` dalam `data/bank.js`, daftarkan mapelnya di `MAPEL` dengan `grp: 'kode-kelompok'`, lalu unggah file soalnya seperti di atas. Petunjuknya juga tertulis di baris paling atas `data/bank.js`.

## F. Memasang di HP (jadi aplikasi dengan ikon)
Setelah situs bisa dibuka lewat domain mbak (https), aplikasi bisa dipasang di HP tanpa Play Store:
- Android (Chrome): buka alamat situs → ketuk menu ⋮ di kanan atas → "Instal aplikasi" atau "Tambahkan ke layar utama".
- iPhone/iPad (Safari): buka alamat situs → ketuk tombol Bagikan (kotak dengan panah ke atas) → "Tambah ke Layar Utama".
Ikon medali emas "Olimpiade" akan muncul di layar HP, dan aplikasi terbuka penuh layar seperti aplikasi biasa. Di Beranda juga ada tombol "Pasang di HP" yang menampilkan petunjuk ini.
File yang dibutuhkan untuk fitur ini: manifest.webmanifest, sw.js, dan folder icons (semuanya sudah ada di zip, unggah ke root repo).

## G. Peran akun: superadmin, admin sekolah, siswa

- **Superadmin** = akun dengan nama pengguna `admin` (otomatis). Halaman pengelolaannya: alamat situs + `#kelola`, misalnya `https://olimharana.my.id/#kelola`. Bisa juga lewat menu **Kelola Akun** setelah masuk.
- Di **Kelola Akun**, superadmin bisa:
  - mengubah peran tiap akun menjadi **Siswa** atau **Admin sekolah**;
  - merapikan nama sekolah (supaya siswa satu sekolah tergabung);
  - mereset kata sandi akun yang lupa.
- **Admin sekolah** melihat menu **Rekap Sekolah**: nilai semua siswa yang nama sekolahnya sama dengan sekolah di akunnya (huruf besar/kecil dan tanda baca diabaikan), lengkap dengan detail tiap siswa dan unduhan CSV, Excel (dua lembar: Ringkasan dan Detail nilai), atau PDF (lewat jendela cetak → Simpan sebagai PDF).
- **Superadmin** melihat **Rekap Siswa** semua sekolah dan bisa menyaringnya per sekolah.
- Saat mendaftar, kolom **Sekolah** sekarang wajib diisi.

**Setelah mengganti Code.gs** (wajib agar fitur ini jalan di server):
1. Buka Google Sheet → Ekstensi → Apps Script, ganti seluruh isi Code.gs dengan versi baru, simpan.
2. Terapkan → **Kelola deployment** → klik ikon pensil → Versi: **Versi baru** → Terapkan.
   URL /exec tetap sama, jadi config.js tidak perlu diubah.

## H. Persetujuan akun baru

- Setiap akun yang baru mendaftar berstatus **menunggu**. Pemiliknya bisa masuk, tetapi hanya melihat pesan "Menunggu persetujuan" dan belum bisa membuka soal.
- Superadmin menyetujui akun di **Kelola Akun → Menunggu persetujuan**: tombol **Setujui**, **Tolak** (akun dihapus), atau **Setujui semua**. Jumlah akun yang menunggu tampil sebagai angka di menu Kelola Akun.
- Akun yang sudah aktif bisa **dinonaktifkan** (soal terkunci, riwayat nilai tetap ada) dan **diaktifkan** lagi kapan saja.
- Hanya superadmin yang bisa menyetujui. Admin sekolah tidak bisa.
- Akun yang sudah ada sebelum fitur ini dipasang otomatis dianggap aktif.

Setelah mengganti Code.gs dengan versi ini: jalankan fungsi `siapkan` sekali lagi (menambah kolom **status** di lembar users), lalu Terapkan → Kelola deployment → pensil → Versi baru → Terapkan.
