/* Bank soal Latihan Olimpiade — fungsi bantu.
   Susunan: KELOMPOK (mis. Soal OMNAS) → MAPEL (mis. Matematika Level 3) → PAKET (Latihan 1, 2, ...).
   Cara menambah kelompok baru (mis. Soal OSN):
   1. Tambahkan kelompoknya di KELOMPOK (di bawah).
   2. Daftarkan mapelnya di MAPEL dengan grp: 'kode-kelompok' (kode mapel harus beda dari yang sudah ada).
   3. Buat file data baru, isi dengan PAKET('kode-mapel', {...}).
   4. Tambahkan <script src="data/nama-file.js"> di index.html. */
window.KELOMPOK = {
  omnas: { name: 'Soal OMNAS', ic: '★', col: '#0b6e4f', desc: 'Dari Buku Panduan OMNAS (Emerald Education Centre)' },
  cosmii: { name: 'Soal COSMII', ic: '◆', col: '#c2255c', desc: 'Kompetisi Olimpiade Sains, Matematika, Bahasa Inggris, dan Bahasa Indonesia (Yayasan Parenting Asyik Indonesia)' }
};
window.MAPEL = {
  mtk3: { grp: 'omnas', name: 'Matematika Level 3', short: 'MTK L3', ic: '∑', col: '#2f7fd1', kelas: 'Kelas 5–6 SD/MI', packs: [] },
  bind56: { grp: 'cosmii', name: 'Bahasa Indonesia Kelas 5–6', short: 'B.Ind 5–6', ic: 'Ab', col: '#c2255c', kelas: 'Level 3 · SD/MI kelas 5–6', packs: [] },
  big4: { grp: 'omnas', name: 'Bahasa Inggris Level 4', short: 'B.Ing L4', ic: 'Aa', col: '#e07a00', kelas: 'Bank soal menyusul', packs: [] }
};
function PAKET(k, p) { window.MAPEL[k].packs.push(p); }

/* ---------- penulisan matematika ---------- */
const F = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const MX = (w, a, b) => `${w}${F(a, b)}`;
const AKAR = x => `√<span class="ov">${x}</span>`;
const AKAR3 = x => `<sup class="ix">3</sup>√<span class="ov">${x}</span>`;
const pg = (q, o, a, exp, x) => Object.assign({ t: 'pg', q, o, a, exp }, x || {});
const bs = (q, a, exp, x) => Object.assign({ t: 'pg', q, o: ['Benar', 'Salah'], a, exp, bs: 1 }, x || {});
/* isian: parts = [[label, [jawaban yang diterima...], satuan]] ; satu bagian boleh ditulis ['', ['12']] */
const isi = (q, parts, exp, x) => Object.assign({ t: 'isi', q, parts: parts.map(p => ({ l: p[0] || '', a: p[1], u: p[2] || '' })), exp }, x || {});

/* ---------- gambar SVG ---------- */
const INK = 'currentColor';
function svgWrap(w, h, body, maxw) {
  w += 44; return `<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:${(maxw || w - 44) + 44}px" font-family="Lexend,system-ui,sans-serif" font-size="13" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}
/* Diagram batang. o={cats,series:[{name,vals,col}],ymax,step,xl,yl,w,h,labels} */
function BAR(o) {
  const W = o.w || 460, H = o.h || 260, l = 44, r = o.series.length > 1 ? 110 : 14, t = 16, b = 46;
  const ymax = o.ymax, step = o.step || 2, n = o.cats.length, S = o.series.length;
  const X = i => l + (W - l - r) * (i + .5) / n, Y = v => t + (H - t - b) * (1 - v / ymax);
  let g = '';
  for (let v = 0; v <= ymax + 1e-9; v += step) g += `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${INK}" stroke-opacity=".18"/><text x="${l - 6}" y="${Y(v) + 4}" text-anchor="end" fill="${INK}">${v}</text>`;
  const bw = Math.min(34, (W - l - r) / n * .7 / S);
  o.series.forEach((s, si) => s.vals.forEach((v, i) => {
    if (!v) return; const x = X(i) - bw * S / 2 + bw * si;
    g += `<rect x="${x}" y="${Y(v)}" width="${bw - 2}" height="${Y(0) - Y(v)}" fill="${s.col}" rx="2"/>`;
    if (o.labels) g += `<text x="${x + bw / 2 - 1}" y="${Y(v) - 4}" text-anchor="middle" font-size="11" fill="${INK}">${String(v).replace('.', ',')}</text>`;
  }));
  o.cats.forEach((c, i) => g += `<text x="${X(i)}" y="${H - b + 18}" text-anchor="middle" fill="${INK}">${c}</text>`);
  g += `<line x1="${l}" x2="${W - r}" y1="${Y(0)}" y2="${Y(0)}" stroke="${INK}"/><line x1="${l}" x2="${l}" y1="${t - 4}" y2="${Y(0)}" stroke="${INK}"/>`;
  if (o.xl) g += `<text x="${(l + W - r) / 2}" y="${H - 6}" text-anchor="middle" fill="${INK}" font-size="12">${o.xl}</text>`;
  if (o.yl) g += `<text transform="translate(12 ${(t + H - b) / 2}) rotate(-90)" text-anchor="middle" fill="${INK}" font-size="12">${o.yl}</text>`;
  if (S > 1) o.series.forEach((s, si) => g += `<rect x="${W - r + 14}" y="${t + 10 + si * 22}" width="12" height="12" fill="${s.col}"/><text x="${W - r + 32}" y="${t + 21 + si * 22}" fill="${INK}">${s.name}</text>`);
  if (o.title) g += `<text x="${(l + W - r) / 2}" y="12" text-anchor="middle" font-weight="600" fill="${INK}">${o.title}</text>`;
  return svgWrap(W, H, g);
}
/* Diagram garis. o={cats,vals,ymax,step,xl,yl,labels,gap:[indeks yang kosong]} */
function LINE(o) {
  const W = o.w || 460, H = o.h || 250, l = 44, r = 16, t = 16, b = 46, ymax = o.ymax, step = o.step || 5, n = o.cats.length;
  const X = i => l + (W - l - r) * (i + .5) / n, Y = v => t + (H - t - b) * (1 - v / ymax);
  let g = '';
  for (let v = 0; v <= ymax + 1e-9; v += step) g += `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${INK}" stroke-opacity=".18"/><text x="${l - 6}" y="${Y(v) + 4}" text-anchor="end" fill="${INK}">${v}</text>`;
  let d = '', pen = false;
  o.vals.forEach((v, i) => { if (v == null) { pen = false; return } d += (pen ? 'L' : 'M') + X(i) + ' ' + Y(v); pen = true });
  g += `<path d="${d}" fill="none" stroke="#2f7fd1" stroke-width="2.5"/>`;
  o.vals.forEach((v, i) => { if (v == null) return; g += `<circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="#2f7fd1"/>`; if (o.labels) g += `<text x="${X(i)}" y="${Y(v) - 8}" text-anchor="middle" font-size="11" fill="${INK}">${String(v).replace('.', ',')}</text>` });
  o.cats.forEach((c, i) => g += `<text x="${X(i)}" y="${H - b + 18}" text-anchor="middle" fill="${INK}" font-size="12">${c}</text>`);
  g += `<line x1="${l}" x2="${W - r}" y1="${Y(0)}" y2="${Y(0)}" stroke="${INK}"/><line x1="${l}" x2="${l}" y1="${t - 4}" y2="${Y(0)}" stroke="${INK}"/>`;
  if (o.xl) g += `<text x="${(l + W - r) / 2}" y="${H - 6}" text-anchor="middle" fill="${INK}" font-size="12">${o.xl}</text>`;
  if (o.yl) g += `<text transform="translate(12 ${(t + H - b) / 2}) rotate(-90)" text-anchor="middle" fill="${INK}" font-size="12">${o.yl}</text>`;
  return svgWrap(W, H, g);
}
/* Diagram lingkaran. slices=[{l,deg,col,txt}] mulai dari arah jam 12 searah jarum jam */
function PIE(slices, o) {
  o = o || {}; const W = o.w || 360, H = o.h || 260, cx = 130, cy = 130, R = 110; let a0 = -90, g = '';
  const pt = (a, r) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  slices.forEach(s => {
    const a1 = a0 + s.deg, [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R), big = s.deg > 180 ? 1 : 0;
    g += `<path d="M${cx} ${cy}L${x0} ${y0}A${R} ${R} 0 ${big} 1 ${x1} ${y1}Z" fill="${s.col}" stroke="#fff" stroke-width="2"/>`;
    const [tx, ty] = pt(a0 + s.deg / 2, R * .62);
    g += `<text x="${tx}" y="${ty}" text-anchor="middle" fill="#13233a" font-size="12" font-weight="600">${s.l}</text>`;
    if (s.txt) g += `<text x="${tx}" y="${ty + 15}" text-anchor="middle" fill="#13233a" font-size="12">${s.txt}</text>`;
    if (s.siku) { const [p1x, p1y] = pt(a0, 16), [p2x, p2y] = pt(a0 + 45, 22.6), [p3x, p3y] = pt(a0 + 90, 16); g += `<path d="M${p1x} ${p1y}L${p2x} ${p2y}L${p3x} ${p3y}" fill="none" stroke="#13233a"/>` }
    a0 = a1;
  });
  return svgWrap(W, H, g, o.maxw || 300);
}
/* Bidang koordinat. o={x0,x1,y0,y1,pts:[[x,y,'A',dx,dy]],poly:[[x,y]...],close,u} */
function KOOR(o) {
  const u = o.u || 26, x0 = o.x0, x1 = o.x1, y0 = o.y0, y1 = o.y1, pad = 22;
  const W = (x1 - x0) * u + pad * 2, H = (y1 - y0) * u + pad * 2;
  const X = x => pad + (x - x0) * u, Y = y => pad + (y1 - y) * u;
  let g = '';
  for (let x = x0; x <= x1; x++) g += `<line x1="${X(x)}" x2="${X(x)}" y1="${Y(y0)}" y2="${Y(y1)}" stroke="${INK}" stroke-opacity=".15"/>`;
  for (let y = y0; y <= y1; y++) g += `<line x1="${X(x0)}" x2="${X(x1)}" y1="${Y(y)}" y2="${Y(y)}" stroke="${INK}" stroke-opacity=".15"/>`;
  if (y0 <= 0 && y1 >= 0) g += `<line x1="${X(x0)}" x2="${X(x1)}" y1="${Y(0)}" y2="${Y(0)}" stroke="${INK}" stroke-width="1.4"/><text x="${X(x1) + 4}" y="${Y(0) + 4}" fill="${INK}" font-size="12">x</text>`;
  if (x0 <= 0 && x1 >= 0) g += `<line x1="${X(0)}" x2="${X(0)}" y1="${Y(y0)}" y2="${Y(y1)}" stroke="${INK}" stroke-width="1.4"/><text x="${X(0) - 4}" y="${Y(y1) - 6}" fill="${INK}" font-size="12">y</text>`;
  const ax = o.axisLabels !== false;
  if (ax) { for (let x = x0; x <= x1; x++) if (x) g += `<text x="${X(x)}" y="${(y0 <= 0 && y1 >= 0 ? Y(0) : Y(y0)) + 14}" text-anchor="middle" font-size="10" fill="${INK}" fill-opacity=".75">${x}</text>`; for (let y = y0; y <= y1; y++) if (y) g += `<text x="${(x0 <= 0 && x1 >= 0 ? X(0) : X(x0)) - 5}" y="${Y(y) + 4}" text-anchor="end" font-size="10" fill="${INK}" fill-opacity=".75">${y}</text>`; }
  if (o.poly) g += `<path d="${o.poly.map((p, i) => (i ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1])).join('') + (o.close === false ? '' : 'Z')}" fill="#d3f9d8" stroke="#2b8a3e" stroke-width="2"/>`;
  (o.segs || []).forEach(s => g += `<line x1="${X(s[0])}" y1="${Y(s[1])}" x2="${X(s[2])}" y2="${Y(s[3])}" stroke="#2b8a3e" stroke-width="2"/>`);
  (o.pts || []).forEach(p => g += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="#e03131"/><text x="${X(p[0]) + (p[3] ?? 6)}" y="${Y(p[1]) + (p[4] ?? -6)}" font-weight="600" fill="${INK}">${p[2]}</text>`);
  return svgWrap(W, H, g, o.maxw || W);
}
function TABEL(head, rows, cls) {
  return `<table class="tb ${cls || ''}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
const SH = '#1c7ed6', SHL = '#d0ebff', ARS = '#ff922b';
