import { bouton } from '../../kit-v15/blocs.mjs'; import { riche } from '../../kit-v15/textes.mjs';
export const btns = (l = []) => l.map(([t, h], i) => bouton(riche(t), riche(h, true), i)).join('');
export const nommee = (x) => /^\*\*(.+?)\s*[:.]?\*\*\s*[:.]?\s*(.*)$/s.exec(x);
export const texteDe = (s) => (s?.corps || []).map((b) => b.p || '').filter(Boolean).join('\n\n');
export const paras = (t, c = '') => t.split(/\n{2,}/).filter(Boolean).map((x) => `<p${c ? ` class="${c}"` : ''}>${riche(x)}</p>`).join('');
export const soude = (h) => h.split(/(<[^>]+>)/).map((x, i) => (i % 2 ? x : x.replace(/\(?\p{L}+-\p{L}[\p{L}-]*\)?/gu, (m) => `<span class="ve-nc">${m}</span>`))).join('');
export const entier = (h) => h.replace(/(?<=^|\s)\S{3,8} \S{2,8}&nbsp;:|\d(?:\d|&nbsp;)*€(?:&nbsp;HT)? les \d+&nbsp;heures,?/g, (m) => `<span class="ve-nc">${m}</span>`);
