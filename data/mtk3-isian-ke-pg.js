/* Matematika Level 3 (OMNAS) — semua soal isian diubah menjadi pilihan ganda.
   Pilihan pertama di daftar = jawaban benar (sama dengan kunci isian semula); letaknya lalu diacak merata.
   Pembahasan isian semula tetap dipakai; beberapa dilengkapi agar lebih rinci. */
(function () {
  const L = (...s) => `<ol>${s.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const P = (o, exp) => ({ o, exp });
  const V = {
    l02: {
      26: P(['3,0301%', '3%', '30,301%', '1,0301%']),
      27: P(['40 tahun', '42 tahun', '36 tahun', '45 tahun']),
      28: P(['54 students', '84 students', '162 students', '18 students']),
      29: P(['8 buah', '2 buah', '4 buah', '16 buah']),
      30: P(['7 : 6', '2 : 3', '5 : 3', '1 : 1'])
    },
    l03: {
      1: P(['−16', '16', '−32', '32']),
      2: P(['2.248,8664', '2.248,8644', '2.248,6664', '2.249,8664']),
      3: P(['106,25 km', '10,625 km', '1.062,5 km', '106.250 km']),
      4: P(['68%', '65%', '95%', '12%']),
      5: P(['1 atau 3', '1 saja', '3 saja', '2 atau 5']),
      6: P(['Rp6.792.500,00', 'Rp6.825.000,00', 'Rp7.150.000,00', 'Rp6.500.000,00']),
      7: P(['15,4 liter', '46,2 liter', '61,6 liter', '154 liter']),
      8: P(['pukul 12.24', 'pukul 12.06', 'pukul 12.30', 'pukul 11.54']),
      9: P(['48 cara', '24 cara', '120 cara', '12 cara']),
      10: P(['24 cara', '8 cara', '19 cara', '30 cara']),
      11: P(['Rp10.000,00', 'Rp6.500,00', 'Rp3.500,00', 'Rp13.000,00']),
      12: P(['58', '10', '49', '100']),
      13: P(['35°', '10°', '25°', '45°']),
      14: P(['9 : 2', '2 : 9', '6 : 1', '4 : 1']),
      15: P(['115 cm²', '85 cm²', '100 cm²', '130 cm²'])
    },
    l07: {
      26: P(['1 : 2.000.000', '1 : 200.000', '1 : 20.000.000', '1 : 20.000'],
        L('Samakan satuan dulu: 260 km = 260 × 100.000 cm = 26.000.000 cm.', 'Skala = jarak pada peta : jarak sebenarnya = 13 : 26.000.000.', 'Bagi keduanya dengan 13: 26.000.000 : 13 = 2.000.000, jadi skalanya <b>1 : 2.000.000</b>.')),
      27: P(['0,36 jam', '2,78 jam', '0,9 jam', '3,6 jam'],
        L('Rumus waktu = jarak : kecepatan.', 'Waktu = 18 km : 50 km/jam = <b>0,36 jam</b>.', 'Kalau diubah ke menit: 0,36 × 60 = 21,6 menit. (Jangan terbalik 50 : 18 = 2,78 jam.)')),
      28: P(['0,9 km/menit', '1,5 km/menit', '3.240 km/menit', '9 km/menit'],
        L('54 km/jam artinya 54 km ditempuh dalam 1 jam = 60 menit.', 'Dalam 1 menit ditempuh 54 : 60 = <b>0,9 km</b>, jadi 0,9 km/menit.', '(Dari jam ke menit, jaraknya dibagi 60, bukan dikali 60.)')),
      29: P(['840 menit', '140 menit', '600 menit', '1.400 menit'],
        L('1 jam = 60 menit.', '14 jam = 14 × 60 menit = 10 × 60 + 4 × 60 = 600 + 240 = <b>840 menit</b>.')),
      30: P(['8 tabung', '4 tabung', '2 tabung', '16 tabung']),
      31: P(['2.492', '1.110', '2.508', '492'],
        L('Urutan pengerjaan: perkalian dan pembagian dulu, baru penjumlahan dan pengurangan.', '400 : 50 = 8 dan 200 × 5 = 1.000.', '1.500 − 8 + 1.000 = 1.492 + 1.000 = <b>2.492</b>.', '(Jika dikerjakan urut dari kiri tanpa aturan, hasilnya keliru 1.110.)')),
      32: P(['19', '17', '29', '23'],
        L('6.859 terletak di antara 10³ = 1.000 dan 20³ = 8.000, jadi akarnya antara 10 dan 20.', 'Angka satuan 6.859 adalah 9. Bilangan yang dipangkatkan tiga berakhiran 9 hanyalah bilangan berakhiran 9 (9³ = 729).', 'Jadi tebakannya 19. Cek: 19 × 19 = 361; 361 × 19 = 6.859 ✓. Hasilnya <b>19</b>.')),
      33: P(['33 kg', '32 kg', '31 kg', '30 kg']),
      34: P(['7.500 ubin', '750 ubin', '75.000 ubin', '15.000 ubin']),
      35: P(['Rp60.800.000,00', 'Rp121.600.000,00', 'Rp30.400.000,00', 'Rp15.200.000,00'])
    },
    l05: {
      26: P(['16.200.000 liter', '16.200 liter', '270.000 liter', '3.240.000 liter']),
      27: P(['500 keramik', '600 keramik', '125 keramik', '100 keramik']),
      28: P(['2 jam', '20 jam', '1 jam', '4 jam']),
      29: P(['16 tahun', '8 tahun', '24 tahun', '64 tahun']),
      30: P(['486 buah', '216 buah', '1.944 buah', '648 buah'])
    },
    l12: {
      25: P(['2.744 cm³', '1.400 cm³', '2.400 cm³', '1.440 cm³']),
      26: P(['36 years', '40 years', '56 years', '20 years']),
      27: P(['3.375 cm³', '1.500 cm³', '2.500 cm³', '1.250 cm³'],
        L('Sisi kubus = ∛1.000 = 10 cm (karena 10 × 10 × 10 = 1.000).', 'Naik 50%: 10 + 50% × 10 = 10 + 5 = 15 cm.', 'Volume baru = 15 × 15 × 15 = 225 × 15 = <b>3.375 cm³</b>.', '(Volume tidak naik 50%, karena ketiga rusuk sama-sama bertambah.)')),
      28: P(['90 kelereng', '180 kelereng', '60 kelereng', '120 kelereng']),
      29: P(['5.000 books', '1.000 books', '5.500 books', '4.800 books'],
        L(`${F(1, 6)} dari 6.000 = 6.000 : 6 = 1.000 buku.`, `${F(5, 6)} dari 6.000 = 5 × 1.000 = <b>5.000 buku</b>.`))
    },
    l08: {
      26: P(['18', '9', '12', '24']),
      27: P(['300 km²', '30 km²', '3.000 km²', '3 km²']),
      28: P(['12 dewasa dan 58 anak-anak', '58 dewasa dan 12 anak-anak', '20 dewasa dan 50 anak-anak', '24 dewasa dan 46 anak-anak']),
      29: P(['99 cm', '100 cm', '90 cm', '101 cm']),
      30: P(['243.000 cm³', '81.000 cm³', '27.000 cm³', '729.000 cm³'])
    },
    l09: {
      26: P(['15,6', '15,9', '15,06', '15,15']),
      27: P(['3.375 cm³', '1.500 cm³', '2.500 cm³', '1.250 cm³']),
      28: P(['90 kelereng', '180 kelereng', '60 kelereng', '120 kelereng']),
      29: P(['900', '500', '1.400', '1.000']),
      30: P(['54 menit', '75 menit', '37,5 menit', '225 menit'])
    },
    l10: {
      26: P(['80', '76', '77', '70']),
      27: P(['37 years', '50 years', '62 years', '25 years']),
      28: P([`${MX(53, 1, 3)}%`, `${MX(46, 2, 3)}%`, '8%', '47%']),
      29: P(['715 kg', '885 kg', '4.715 kg', '800 kg']),
      30: P(['70°', '10°', '110°', '170°'])
    },
    l13: {
      1: P([F(1, 180), F(1, 108), F(1, 270), F(1, 162)]),
      2: P(['86', '14', '85', '93']),
      3: P([`7${AKAR('3')} cm²`, `8${AKAR('3')} cm²`, `6${AKAR('3')} cm²`, '7 cm²']),
      4: P(['715 kg', '885 kg', '4.715 kg', '800 kg'],
        L('Samakan satuan ke kilogram: 5 ton = 5.000 kg; 42 kuintal = 42 × 100 = 4.200 kg.', 'Sisa = 5.000 − 4.200 − 85 = 800 − 85 = <b>715 kg</b>.', '(1 ton = 1.000 kg, 1 kuintal = 100 kg.)')),
      5: P(['20', '10', '30', '40']),
      6: P(['54 menit', '75 menit', '37,5 menit', '225 menit'],
        L('Cari waktu yang mudah dibagi: KPK(30, 45) = 90 menit.', 'Dalam 90 menit Andi merakit 90 : 30 = 3 sepeda, Budi 90 : 45 = 2 sepeda. Bersama: 5 sepeda per 90 menit.', 'Jadi 1 sepeda (bekerja bersama) = 90 : 5 = 18 menit.', '3 sepeda = 3 × 18 = <b>54 menit</b>.')),
      7: P(['1', '2', '3', '5']),
      8: P(['26', '27', '22', '17']),
      9: P(['35 siswa', '28 siswa', '42 siswa', '30 siswa']),
      10: P(['70°', '10°', '110°', '170°'],
        L('Jumlah semua sudut luar segi banyak apa pun = 360°.', 'Jumlah bagian rasio = 1 + 3 + 5 + 7 + 9 + 11 = 36, jadi 1 bagian = 360° : 36 = 10°. Sudut-sudut luarnya 10°, 30°, 50°, 70°, 90°, 110°.', 'Sudut dalam = 180° − sudut luar. Sudut dalam terkecil berpasangan dengan sudut luar terbesar (110°).', 'Sudut dalam terkecil = 180° − 110° = <b>70°</b>.')),
      11: P(['Rp550.000,00', 'Rp365.000,00', 'Rp730.000,00', 'Rp525.000,00']),
      12: P(['20 cm', '5 cm', '25 cm', '30 cm']),
      13: P(['26 permen dan 11 anak', '24 permen dan 10 anak', '28 permen dan 12 anak', '30 permen dan 13 anak']),
      14: P(['8 gram', '14 gram', '4 gram', '6 gram']),
      15: P(['2.084', '2.916', '2.000', '1.800'])
    },
    l15: {
      26: P(['pukul 10.10', 'pukul 09.55', 'pukul 10.00', 'pukul 11.10']),
      27: P(['8 Agustus 2018', '27 Juli 2018', '6 Agustus 2018', '20 Agustus 2018']),
      28: P(['96', '120', '72', '300']),
      29: P(['65 kg', '48 kg', '64 kg', '66 kg']),
      30: P(['52', '56', '48', '144'])
    },
    l17: {
      26: P(['−7', '14', '49', '−10']),
      27: P(['1.470 detik', '1.380 detik', '1.560 detik', '1.290 detik'],
        L(`${F(1, 4)} jam = ${F(1, 4)} × 3.600 detik = 900 detik (1 jam = 3.600 detik).`, '8 menit = 8 × 60 = 480 detik.', 'Jumlah = 900 + 480 + 90 = <b>1.470 detik</b>.')),
      28: P(['(3, 3)', '(−2, 3)', '(3, −3)', '(−4, −3)']),
      29: P(['3 m³', '4,5 m³', '30 m³', '300 m³'],
        L('Volume balok = panjang × lebar × tinggi.', 'V = 2 × 1,5 × 1 = 3 × 1 = <b>3 m³</b> (= 3.000 liter).')),
      30: P(['210 cm', '200 cm', '220 cm', '211 cm'])
    }
  };

  for (const p of window.MAPEL.mtk3.packs) {
    const map = V[p.id]; if (!map) continue;
    const conv = [];
    if (p.note) p.note = p.note.replace(/Isian singkat( dan uraian)?/, 'Pilihan ganda (diubah dari isian)');
    p.qs.forEach((q, i) => {
      const v = map[i + 1]; if (!v) return;
      if (q.t !== 'isi') { console.warn('Bukan isian:', p.id, i + 1); return; }
      q.t = 'pg'; q.o = v.o.slice(); q.a = 0; if (v.exp) q.exp = v.exp; delete q.parts;
      conv.push(q);
    });
    // sebar letak jawaban benar ke A–D secara merata
    let s = 11; for (const c of p.id + 'isi') s = (s * 31 + c.charCodeAt(0)) >>> 0;
    const rnd = () => (s = (s * 1103515245 + 12345) >>> 0) / 4294967296;
    const tg = conv.map((_, i) => i % 4);
    for (let i = tg.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [tg[i], tg[j]] = [tg[j], tg[i]]; }
    conv.forEach((q, i) => { const ok = q.o[0], rest = q.o.slice(1); rest.splice(tg[i], 0, ok); q.o = rest; q.a = tg[i]; });
  }
})();
