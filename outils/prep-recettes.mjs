// Découpe la partie photo des cartes recettes du site actuel (colonne gauche), et détoure le logo.
import sharp from 'sharp';
import fs from 'node:fs';
const R = 'recu/site/naturomana-recu', S = 'recu/prepare';
fs.mkdirSync(S, { recursive: true });
// Frontière photo / texte : première colonne où la couleur devient uniforme sur toute la hauteur.
async function frontiere(f) {
  const { data, info } = await sharp(f).resize(400).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  for (let x = Math.round(W * 0.3); x < W * 0.75; x++) {
    let s = 0, s2 = 0, n = 0;
    for (let y = Math.round(H * .1); y < H * .9; y++) { const i = (y * W + x) * 3; const l = data[i] + data[i + 1] + data[i + 2]; s += l; s2 += l * l; n++; }
    const v = s2 / n - (s / n) ** 2;
    if (v < 60) return x / W;
  }
  return 0.46;
}
const cartes = process.argv.slice(2);
for (const c of cartes) {
  const f = `${R}/${c}`; const m = await sharp(f).metadata();
  const fr = await frontiere(f); const w = Math.round(m.width * fr) - 6;
  await sharp(f).extract({ left: 0, top: 0, width: w, height: m.height }).jpeg({ quality: 92 }).toFile(`${S}/${c.replace(/\.(png|jpg)$/, '')}-photo.jpg`);
  console.log(c, 'frontière', fr.toFixed(2), w, m.height);
}
// Logo : alpha tiré de l'écart au blanc, couleur rétablie.
const { data, info } = await sharp(`${R}/logo-clair.png`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const out = Buffer.alloc(info.width * info.height * 4);
for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
  const a = Math.max(255 - data[i], 255 - data[i + 1], 255 - data[i + 2]) / 255;
  const al = a < 0.04 ? 0 : Math.min(1, a * 1.08);
  for (let k = 0; k < 3; k++) out[j + k] = al ? Math.max(0, Math.min(255, Math.round((data[i + k] - (1 - al) * 255) / al))) : 0;
  out[j + 3] = Math.round(al * 255);
}
await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).trim().png().toFile(`${S}/logo-transparent.png`);
console.log('logo ok', await sharp(`${S}/logo-transparent.png`).metadata().then(m => m.width + 'x' + m.height));
