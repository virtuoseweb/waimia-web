import { n } from './sous-service16-gens.mjs';
import { lignesDe } from '../../kit-v15/lignes.mjs'; import { nu, riche } from '../../kit-v15/textes.mjs'; import { teinte } from '../../kit-v15/teintes.mjs'; import { bouton } from '../../kit-v15/blocs.mjs';
export { n };
export const jour = (u) => teinte(u?.nom || 'agents', 'jour'), nuit = (u) => teinte(u?.nom || 'agents', 'nuit');
export const paras = (t) => String(t || '').split(/\n\s*\n/).filter((x) => x.trim()).map((p) => `<p>${riche(p.trim())}</p>`).join('');
export const boutons = (b = []) => (b || []).map(([t, h]) => bouton(riche(t), riche(h, true), 1)).join('');
export const tete = (s, plus = '') => `<div class="tm-tt"><h2 class="titre" id="t-${s.id}">${titre(riche(s.h2 || s.titre))}</h2>${s.intro ? `<div class="tm-tp">${paras(s.intro)}</div>` : ''}${plus}</div>`;
export const alea = (g = 7) => { let s = g * 9301 + 49297; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
export const svg = (vb, dedans, classe = '', plus = '') => `<svg class="${classe}" viewBox="${vb}" aria-hidden="true" focusable="false" ${plus}>${dedans}</svg>`;

export const serre = (h) => h.replace(/(?<=^|[\s(>;])(de|du|des|à|au|aux|en|la|le|les|un|une|deux|trois|par|dès|pas|sur|et|ou) (?=[^\s<])/gi, '$1&nbsp;');
export const titre = (h) => h.replace(/ (dès) (?=\d)/gi, ' $1&nbsp;').replace(/ pas (une?) (?=[^\s<])/g, ' pas&nbsp;$1&nbsp;');
const COURT = /^(?:de|du|des|à|au|aux|en|et|ou|la|le|les|un|une|d|l|pour|par|sur|avec|qui|que|sans|dans|être|:|vos|vous|votre|nos|notre|l’agent|se)$/i;
const tient = (t, g) => { let a = 20, b = 6000; while (b - a > 1) { const m = (a + b) / 2; lignesDe(t, 100, m, g) === 1 ? (b = m) : (a = m); } return b / 100; };
export const large = (t, g = 800) => (/ /.test(t.trim()) ? tient(t.trim(), g) : tient(`i ${t.trim()}`, g) - tient('i i', g) + (g >= 800 ? .278 : .29));
// sens : au téléphone, où le titre tient en quatre ou cinq lignes, une ligne finit sur le deux-points et le nom de l'outil reste avec « Agence »
export const coupe = (texte, { l, h, il = 1, max = 120, nmin = 1, nmax = 5, retrait = 0, sens = 0 }) => {
  const M = nu(texte).replace(/ ([:;?!»])/g, '\u00a0$1').split(' '); let best = null;
  const essaie = (k, i, L) => { if (k === 1) { note([...L, M.slice(i).join(' ')]); return; } for (let j = i + 1; j <= M.length - k + 1; j++) essaie(k - 1, j, [...L, M.slice(i, j).join(' ')]); };
  const W = new Map(), w = (x) => { if (!W.has(x)) W.set(x, large(x)); return W.get(x); };
  const note = (L) => { let m = 0, pen = 0; L.forEach((x, i) => { m = Math.max(m, w(x) + (i === L.length - 1 ? retrait : 0)); const fin = x.split(/[ \u00a0]/).at(-1); if (i < L.length - 1 && COURT.test(fin) && !(sens && fin === ':')) pen += .3; if (i < L.length - 1 && !/[ \u00a0]/.test(x)) pen += !i && sens ? sens : .07; if (sens && /[:?!] ./.test(x)) pen += sens; if (i && /^[A-Z]{2,4}\b/.test(x)) pen += .2; }); if (L.at(-1).length < 8) pen += sens ? .3 : .15; if (L.slice(1, -1).some((x) => w(x) < m * .45)) pen += .14; const c = Math.min(max, l / m, h / (L.length * il)), v = c * (1 - pen); if (!best || v > best.v + .01) best = { v, c, L }; };
  for (let k = nmin; k <= Math.min(nmax, M.length); k++) if (k < 4 || M.length < 23) essaie(k, 0, []); else break;
  return { l: best.L, c: Math.floor(best.c * 10) / 10 };
};

export const tamis = ({ cx, cy, rx, ry, h = 44, pas = 24, jaunes = [], rivets = 9, grille = 1 }) => {
  const yt = cy - h, A = (x0, x1, y, s) => `A${rx} ${ry} 0 0 ${s} ${x1} ${y}`, g = cx - rx, d = cx + rx; let v = '', t = '';
  const ef = pas * .085, ej = Math.max(3, pas * .24), dans = (s, e) => { const u = Math.min(1, Math.abs(s) + e); return Math.sqrt(1 - u * u); };
  const nb = Math.round(rx / pas); for (let i = 1 - nb; i < nb; i++) { const s = i / nb, q = ry * dans(s, ef / 2 / rx); v += `M${n(cx + rx * s)} ${n(cy - q)}V${n(cy + q)}`; }
  const nt = Math.max(3, Math.round(ry / (pas * .46))); for (let j = 1 - nt; j < nt; j++) { const s = j / nt, q = rx * dans(s, (ef / 2 + .5) / ry); t += `M${n(cx - q)} ${n(cy + ry * s)}H${n(cx + q)}`; }
  const J = jaunes.map((s) => { const q = ry * dans(s, ej / 2 / rx); return `M${n(cx + rx * s)} ${n(cy - q)}V${n(cy + q)}`; }).join('');
  let r = ''; for (let i = 0; i < rivets; i++) { const a = Math.PI * (.08 + .84 * i / (rivets - 1)), x = cx - rx * Math.cos(a), y = cy - h / 2 + ry * Math.sin(a); r += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(h * .075)}"/>`; }
  return {
    derriere: `<path class="tm-bo2" d="M${g} ${yt}${A(g, d, yt, 1)}V${cy}${A(d, g, cy, 0)}Z"/><path class="tm-vide" d="M${g} ${cy}${A(g, d, cy, 1)}${A(d, g, cy, 1)}Z"/>${grille ? `<path class="tm-fils" style="stroke-width:${n(ef)}" d="${v}${t}"/>` : ''}${J ? `<path class="tm-filj" pathLength="1" style="stroke-width:${n(ej)}" d="${J}"/>` : ''}<path class="tm-lis2" style="stroke-width:${n(h * .1)}" d="M${g} ${yt}${A(g, d, yt, 1)}"/>`,
    devant: `<path class="tm-bo" d="M${g} ${yt}${A(g, d, yt, 0)}V${cy}${A(d, g, cy, 1)}Z"/><path class="tm-bo-o" d="M${g} ${n(yt + h * .72)}${A(g, d, n(yt + h * .72), 0)}V${cy}${A(d, g, cy, 1)}Z"/><g class="tm-riv">${r}</g><path class="tm-lis" style="stroke-width:${n(h * .13)}" d="M${g} ${yt}${A(g, d, yt, 0)}"/>`,
    bord: (s) => [cx + rx * s, yt - ry * Math.sqrt(1 - s * s)],
  };
};
export const chaine = (x, y0, y1, e = 1, x1 = x) => `<path class="tm-ch" style="stroke-width:${n(3 * e)}" d="M${n(x)} ${n(y0)}L${n(x1)} ${n(y1)}"/><path class="tm-ch tm-ch2" style="stroke-width:${n(8.5 * e)};stroke-dasharray:${n(9 * e)} ${n(15 * e)}" d="M${n(x)} ${n(y0)}L${n(x1)} ${n(y1)}"/>`;
export const montant = (x, y0, y1, l = 44, c = '') => { let d = ''; const k = l * 1.05; for (let y = y1; y > y0; y -= k) d += `M${x} ${n(y)}L${x + l} ${n(Math.max(y0, y - k))}M${x + l} ${n(y)}L${x} ${n(Math.max(y0, y - k))}`; return `<g class="tm-mt ${c}"><path d="${d}"/><path class="tm-mt2" d="M${x} ${y0}V${y1}M${x + l} ${y0}V${y1}"/></g>`; };

const FEU = (l, h) => `M${-l / 2} ${-h / 2}H${l / 2}V${h / 2}H${-l / 2}Z`, TR = (l) => l.map(([x, y, w]) => `M${x} ${y}h${w}`).join('');
export const TAILLE = { cv: [78, 102], facture: [80, 104], pub: [112, 78], mot: [104, 62], enveloppe: [100, 68], demande: [112, 142], feuille: [80, 104] };
const PAP = {
  cv: () => `<path class="tm-p" d="${FEU(78, 102)}"/><path class="tm-b76" d="M-30 -42H-4V-8H-30Z"/><circle class="tm-n" cx="-17" cy="-29" r="7"/><path class="tm-n" d="M-29 -8C-29 -17 -24 -20 -17 -20S-5 -17 -5 -8Z"/><text class="tm-tx" x="16" y="-17" text-anchor="middle" font-size="27">CV</text><path class="tm-li" d="${TR([[-30, 6, 60], [-30, 19, 50], [-30, 32, 56], [2, -4, 26]])}"/>`,
  facture: () => `<path class="tm-b90" d="${FEU(80, 104)}"/><path class="tm-c3" d="M-40 -52H40V-37H-40Z"/><path class="tm-li" d="${TR([[-30, -22, 34], [-30, -10, 44], [-30, 2, 38], [18, -22, 12], [18, -10, 12], [18, 2, 12]])}"/><path class="tm-p" d="M-4 13H34V43H-4Z"/><text class="tm-tx" x="15" y="38" text-anchor="middle" font-size="27">€</text>`,
  pub: () => `<path class="tm-c3" d="${FEU(112, 78)}"/><path class="tm-p" d="M-20 -31L-13 -20L-1 -26L-1 -13L12 -11L3 -1L12 9L-1 11L-1 24L-13 18L-20 29L-27 18L-39 24L-39 11L-52 9L-43 -1L-52 -11L-39 -13L-39 -26L-27 -20Z"/><text class="tm-tx" x="-20" y="9" text-anchor="middle" font-size="28">%</text><path class="tm-li tm-lic" d="${TR([[20, -18, 27], [20, -5, 20], [20, 8, 27], [20, 21, 14]])}"/>`,
  mot: () => `<path class="tm-p" d="M-52 -31H52V24L46 31L36 25L24 31L12 25L0 31L-12 25L-24 31L-36 25L-46 31L-52 25Z"/><path class="tm-li" d="${TR([[-38, -12, 58], [-38, 4, 32]])}"/>`,
  enveloppe: () => `<path class="tm-b76" d="${FEU(100, 68)}"/><path class="tm-b90" d="M-50 -34L-5 8Q0 12 5 8L50 -34Z"/><path class="tm-env" d="M-50 34L-13 1M50 34L13 1"/><circle class="tm-c3" cx="0" cy="5" r="8"/>`,
  feuille: () => `<path class="tm-p" d="${FEU(80, 104)}"/><path class="tm-n" d="M-30 -40H4V-32H-30Z"/><path class="tm-li" d="${TR([[-30, -18, 60], [-30, -5, 54], [-30, 8, 60], [-30, 21, 38]])}"/>`,
  demande: (m) => `<path class="tm-p" d="M-56 -71H28L56 -43V71H-56Z"/><path class="tm-lum" d="M28 -71V-43H56Z"/><path class="tm-coin" d="M28 -71V-43H56"/>${m ? `<text class="tm-tx" x="-42" y="-34" font-size="21">${m}</text>` : '<path class="tm-n" d="M-42 -50H6V-41H-42Z"/>'}<path class="tm-li" d="${TR([[-42, -14, 84], [-42, 20, 84], [-42, 54, 48]])}"/><path class="tm-lij" d="${TR([[-42, 3, 62], [-20, 37, 62]])}"/>`,
};
export const dessin = (g) => PAP[g]('');
export const papier = (g, { x = 0, y = 0, e = 1, r = 0, mot = '', cl = '', st = '', om = 1 } = {}) => { const [l, h] = TAILLE[g] || TAILLE.feuille; return `<g transform="translate(${n(x)} ${n(y)})"><g class="${cl}"${st ? ` style="${st}"` : ''}><g transform="rotate(${r}) scale(${e})">${om ? `<path class="tm-om" transform="rotate(${-r}) translate(-7 8) rotate(${r})" d="${g === 'demande' ? 'M-56 -71H28L56 -43V71H-56Z' : FEU(l, h)}"/>` : ''}${(PAP[g] || PAP.feuille)(mot)}</g></g></g>`; };

export const largeCaisse = (t, c = 17) => Math.max(Math.round(c * 5.6), Math.round(large(t || '\u2014') * c + c * 1.9));
export const caisse = (t, { x, y, l = largeCaisse(t), h = 66, jaune = 0, dedans = '', c = 17, pl = c * .4 } = {}) => ({
  derriere: `<path class="tm-ca2" d="M${x + 5} ${y}H${x + l - 5}V${y + 20}H${x + 5}Z"/>${dedans}`,
  devant: `<path class="${jaune ? 'tm-caj' : 'tm-ca'}" d="M${x} ${y + 9}H${x + l}V${y + h}H${x}Z"/><path class="tm-cal" d="M${x} ${n(y + 9 + (h - 9) / 2)}H${x + l}"/><path class="tm-cah" d="M${x} ${y + 9}H${x + l}v3.500H${x}Z"/>${t ? `<path class="tm-p" d="M${n(x + pl)} ${n(y + h / 2 + 4 - c * .82)}H${n(x + l - pl)}V${n(y + h / 2 + 4 + c * .82)}H${n(x + pl)}Z"/><text class="tm-tx" x="${n(x + l / 2)}" y="${n(y + h / 2 + 4 + c * .35)}" text-anchor="middle" font-size="${c}">${t}</text>` : ''}`,
});
export const peniche = ({ x0 = 600, x1 = 1700, y = 742, h = 78, poupe = 0 }) => `${poupe ? `<path class="tm-c3" d="M${x1 - 116} ${y}V${y - 62}H${x1 - 34}V${y}Z"/><path class="tm-co" d="M${x1 - 128} ${y - 72}H${x1 - 22}V${y - 60}H${x1 - 128}Z"/><path class="tm-lum" d="M${x1 - 100} ${y - 48}h26v24h-26Z"/>` : ''}<path class="tm-co" d="M${x0 - 8} ${y - 26}Q${x0 + 20} ${y - 4} ${x0 + 62} ${y - 2}H${x1 - (poupe ? 30 : 0)}${poupe ? `Q${x1 - 6} ${y - 4} ${x1 + 8} ${y - 18}Q${x1 + 4} ${y + h * .7} ${x1 - 40} ${y + h}` : `V${y + h}`}H${x0 + 58}Q${x0 + 14} ${y + h * .55} ${x0 - 8} ${y - 26}Z"/><path class="tm-co2" d="M${x0 + 3} ${y - 8}Q${x0 + 30} ${y + 12} ${x0 + 66} ${y + 13}H${x1 - (poupe ? 4 : 0)}v7H${x0 + 68}Q${x0 + 34} ${y + 18} ${x0 + 8} ${y - 1}Z"/>`;
export const ondes = (x0, x1, y, g = 3, c = 'tm-onde') => { const r = alea(g); let d = ''; for (let x = x0; x < x1;) { const l = 40 + r() * 130; d += `M${n(x)} ${n(y + (r() - .5) * 26)}h${n(l)}`; x += l + 60 + r() * 190; } return `<path class="${c}" d="${d}"/>`; };

export const rive = ({ x0 = 520, x1 = 1500, y = 620, g = 5, nuit = 0, fleche = 1236, pont = [560, 838] }) => {
  const r = alea(g); let f = '', o = '', w = '';
  for (let x = x0; x < x1;) { const l = 38 + Math.round(r() * 34), h = 40 + Math.round(r() * 24); if (x + l > pont[0] && x < pont[1]) { x += l; continue; } f += `M${n(x)} ${y}V${n(y - h)}L${n(x + 5)} ${n(y - h - 13)}H${n(x + l - 6)}L${n(x + l - 1)} ${n(y - h)}V${y}Z`; const k = Math.max(2, Math.round(l / 15)); for (let i = 0; i < k; i++) for (let j = 0; j < 3; j++) { const fx = x + 6 + i * (l - 11) / k, fy = y - h + 7 + j * 14; if (fy > y - 9) continue; const d = `M${n(fx)} ${n(fy)}h4.500v8h-4.500Z`; if (nuit && r() < .3) w += d; else o += d; } x += l; }
  let a = `M${pont[0]} ${y}V${y - 36}H${pont[1]}V${y}`; const m = Math.round((pont[1] - pont[0]) / 46), p = (pont[1] - pont[0]) / m; for (let i = m - 1; i >= 0; i--) { const x = pont[0] + i * p; a += `H${n(x + p - 5)}V${y - 8}A${n(p / 2 - 5)} 18 0 0 0 ${n(x + 5)} ${y - 8}V${y}`; } a += 'Z';
  return `<g class="tm-rive"><path class="tm-loin2" d="M${fleche - 12} ${y}V${y - 96}L${fleche} ${y - 186}L${fleche + 12} ${y - 96}V${y}ZM${fleche - 20} ${y}V${y - 82}L${fleche - 14} ${y - 104}L${fleche - 8} ${y - 82}V${y}ZM${fleche + 8} ${y}V${y - 82}L${fleche + 14} ${y - 104}L${fleche + 20} ${y - 82}V${y}Z"/><path class="tm-loin" d="${f}"/><path class="tm-loin" d="${a}"/><path class="tm-fen" d="${o}"/>${w ? `<path class="tm-lum" d="${w}"/>` : ''}</g>`; };
export const bande = (x, y, l, h, c = 'h3', cl = '') => `<rect class="${cl}" style="fill:var(--${c})" x="${n(x)}" y="${n(y)}" width="${n(l)}" height="${n(h)}" rx="${n(h / 2)}"/>`;

export const arbre = ({ x = 0, y = 0, e = 1, g = 4, sauf = -1 } = {}) => { const r = alea(g), B = [[-150, -196], [-118, -262], [-60, -318], [4, -344], [70, -322], [132, -276], [172, -214], [-92, -168], [110, -176], [-26, -250], [46, -246], [-172, -128], [150, -142]];
  const br = `M-13 0L-7 -150L-10 -190L0 -206L9 -188L10 -150L18 0Z`, lignes = B.map(([a, b], i) => { const p = -120 - (i % 5) * 18; return `M2 ${p}Q${n(a * .45)} ${n(b * .72)} ${a} ${b}`; }).join('');
  const f = B.flatMap(([a, b], i) => [[a, b], [a + 28 * (a > 0 ? -1 : 1), b + 34], [a * .74, b * 1.05 - 12]].map(([u, v], k) => { const q = i * 3 + k; if (q === sauf) return ''; const t = ['tm-b76', 'tm-p', 'tm-b64', 'tm-b90'][Math.floor(r() * 4)], a0 = Math.round((r() - .5) * 60); return `<g transform="translate(${n(u + (r() - .5) * 14)} ${n(v + (r() - .5) * 14)}) rotate(${a0})"><path class="${t}" d="M-18 -12H18V12H-18Z"/><path class="tm-env2" d="M-18 -12L0 3L18 -12"/></g>`; })).join('');
  return `<g transform="translate(${x} ${y}) scale(${e})"><path class="tm-tronc" d="${br}"/><path class="tm-bra" d="${lignes}"/>${f}</g>`; };

export const cssOutils = `
.tm-svg{display:block;overflow:visible;pointer-events:none}
.tm-bo{fill:var(--c3)}.tm-bo-o{fill:var(--nuit);fill-opacity:.26}.tm-bo2{fill:var(--nuit)}.tm-riv circle{fill:var(--b76)}.tm-lis{fill:none;stroke:var(--papier)}.tm-lis2{fill:none;stroke:var(--b64)}.tm-vide{fill:var(--h2);fill-opacity:.5}
.tm-fils{fill:none;stroke:var(--nuit);stroke-opacity:.82}.tm-filj{fill:none;stroke:var(--lum)}
.tm-ch{fill:none;stroke:var(--b64);stroke-linecap:round}.tm-ch2{stroke:var(--b58)}
.tm-mt{fill:none;stroke:var(--mi);stroke-width:5}.tm-mt2{stroke-width:10}
.tm-tx{font-family:var(--titre);font-weight:800;fill:var(--encre);stroke:none;letter-spacing:-.01em}.tm-li{fill:none;stroke:var(--b64);stroke-width:5}.tm-lic{stroke:var(--b90)}.tm-lij{fill:none;stroke:var(--lum);stroke-width:9}.tm-om{fill:var(--nuit);fill-opacity:.2}.tm-env{fill:none;stroke:var(--papier);stroke-width:2.4}.tm-env2{fill:none;stroke:var(--b45);stroke-width:2.4}.tm-coin{fill:none;stroke:var(--encre);stroke-opacity:.35;stroke-width:2}
.tm-ca{fill:var(--b52)}.tm-ca2{fill:var(--nuit)}.tm-caj{fill:var(--lum)}.tm-cal{fill:none;stroke:var(--nuit);stroke-opacity:.35;stroke-width:3}.tm-cah{fill:var(--papier);fill-opacity:.6}
.tm-co{fill:var(--nuit)}.tm-co2{fill:var(--b58)}.tm-onde{fill:none;stroke:var(--papier);stroke-opacity:.75;stroke-width:4;stroke-linecap:round}
.tm-loin{fill:var(--loin)}.tm-loin2{fill:var(--loin);filter:none}.tm-fen{fill:var(--h2)}
.tm-tronc{fill:var(--nuit)}.tm-bra{fill:none;stroke:var(--nuit);stroke-width:7;stroke-linecap:round}
.tm-lum{fill:var(--lum)}.tm-b58{fill:var(--b58)}
`;
