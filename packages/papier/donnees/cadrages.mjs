import fs from 'node:fs'; import path from 'node:path'; import { SRC, liste } from '../bin/affiche.mjs';
const cadrages = JSON.parse(fs.readFileSync(new URL('../kit-v15/cadrages.json', import.meta.url), 'utf8'));
export const neufs = new Set();
const FOND = '#00ff00', L = 728, H = 312, POIDS = { subject: 200, detail: 250, light: 170, pale: 130, blue: 150, soft: 110, mid: 90, deep: 120, shadow: 120, shape: 40, ground: 0, field: 0 };
export async function mesure(svg, sharp) {
  const brut = svg.replace(/<!--[\s\S]*?-->/g, ''), sol = brut.match(/<rect (?:x="0" )?y="(\d+)" width="1456" height="\d+" fill="\{\{ground\}\}"\/>/), horizon = sol ? +sol[1] : 0;
  const s = brut.replace(/(<rect width="1456" height="624" fill=")\{\{\w+\}\}("\/>)/, `$1${FOND}$2`).replace(/(<rect (?:x="0" )?y="\d+" width="1456" height="\d+" fill=")\{\{ground\}\}("\/>)/, `$1${FOND}$2`).replace(/\{\{\w+\}\}/g, '#ff0000');
  const { data, info } = await sharp(Buffer.from(s)).resize(L, H).removeAlpha().raw().toBuffer({ resolveWithObject: true }), col = new Int32Array(L), lig = new Int32Array(H);
  for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) { const i = (y * L + x) * info.channels; if (!(data[i] < 90 && data[i + 1] > 165 && data[i + 2] < 90)) { col[x]++; lig[y]++; } }
  let x0 = 0, x1 = L - 1, y0 = 0; while (x0 < L && col[x0] < 2) x0++; while (x1 > 0 && col[x1] < 2) x1--; while (y0 < H && lig[y0] < 2) y0++;
  let fond = true;
  const gris = brut.replace(/<rect[^>]*>/g, (r) => { const v = (k) => +(new RegExp(` ${k}="([\\d.]+)"`).exec(r)?.[1] || 0); if (!fond || v('width') < 1400 || v('height') < 560) return r; fond = false; return r.replace(/\{\{\w+\}\}/, '#000'); }).replace(/\{\{(\w+)\}\}/g, (_, r) => { const v = POIDS[r] ?? 60; return `rgb(${v},${v},${v})`; });
  const g = await sharp(Buffer.from(gris)).resize(L, H).flatten({ background: '#000' }).greyscale().raw().toBuffer({ resolveWithObject: true }), tr = new Float64Array(56);
  for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) tr[Math.floor(x / 13)] += g.data[(y * L + x) * g.info.channels];
  const mx = Math.max(...tr, 1), prof = [...tr].map((v) => Math.round(v / mx * 35).toString(36)).join('');
  return [x0 * 2, x1 * 2 + 2, y0 * 2, horizon, (x0 < 3 ? 1 : 0) + (x1 > L - 4 ? 2 : 0), prof];
}
export async function complete(sharp, dire = console.warn) {
  for (const n of liste()) if (!cadrages[n]) { neufs.add(n); try { cadrages[n] = await mesure(fs.readFileSync(path.join(SRC, `${n}.svg`), 'utf8'), sharp); } catch (x) { cadrages[n] = [0, 1456, 0, 0, 3, 'z'.repeat(56)]; dire(`affiche ${n} : pas mesurée (${x.message})`); } }
  return neufs;
}
export default cadrages;
