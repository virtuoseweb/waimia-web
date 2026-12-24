import { n } from './service-autonome16-gens.mjs';
const SIGNES = [...' !\',.?ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz’éèà:0123456789«»-'], M4 = [25, 25, 24, 27, 28, 53, 70, 64, 70, 70, 59, 56, 72, 72, 35, 54, 66, 55, 87, 73, 77, 61, 77, 63, 61, 64, 67, 68, 93, 65, 62, 60, 55, 59, 55, 59, 57, 34, 56, 57, 24, 27, 55, 26, 87, 58, 60, 59, 59, 40, 51, 34, 58, 55, 81, 56, 55, 50, 27, 57, 57, 55, 28, 61, 42, 56, 58, 60, 57, 59, 54, 59, 59, 54, 54, 40], M8 = [19, 30, 23, 30, 31, 58, 75, 69, 72, 75, 61, 59, 74, 77, 46, 61, 75, 59, 96, 78, 77, 70, 77, 71, 66, 71, 74, 73, 104, 77, 67, 65, 61, 64, 60, 64, 61, 38, 59, 62, 30, 31, 63, 31, 93, 63, 62, 64, 64, 48, 56, 40, 63, 62, 91, 63, 63, 56, 30, 61, 61, 61, 31, 64, 43, 61, 61, 63, 61, 62, 57, 62, 62, 60, 60, 45];
const TAB = new Map(SIGNES.map((c, i) => [c, [M4[i], M8[i]]])), lit = (c) => TAB.get(c === '\u00a0' ? ' ' : c === '\u2011' ? '-' : c) || [58, 62];
export const chasse = (t, g) => [...t].reduce((s, c) => { const [a, b] = lit(c); return s + (a + (b - a) * (g - 400) / 400) / 100; }, 0);
export const net = (t) => t.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, '\u00a0');
const esp = (g) => .254 - .062 * (g - 400) / 400, large = (l, g, c) => l.reduce((s, m) => s + chasse(m, g) * c, 0) + (l.length - 1) * esp(g) * c;
export const coupe = (mots, g, c, max) => { const en = (w) => { const L = [[]]; for (const m of mots) { if (L.at(-1).length && large([...L.at(-1), m], g, c) > w) L.push([]); L.at(-1).push(m); } return L; }; let R = en(max), a = max * .4, b = max; const N = R.length; for (let i = 0; i < 12; i++) { const w = (a + b) / 2, l = en(w); if (l.length === N && l.every((x) => large(x, g, c) <= max)) { b = w; R = l; } else a = w; } return R; };
const PARTITION = {
  'Ah. Bon. C’est pour déplacer l’entretien de ma chaudière.': 'Ah.:.7,500,0,-.03,1.6 Bon.:.92,500,0,-.05,1 C’est:.86,500,0,.04 pour:.86,500,.05,.08 || déplacer:1,700,.1,.17 l’entretien:1.02,700,.19,.13 || de:.9,500,.1,.08 ma:.9,500,.06,.04 chaudière.:1.04,700,.04,-.02',
  'Thiébaut.': 'Thiébaut.:.78,600,.16,-.04',
  'T, H, I, E, B, A, U, T.': 'T,:1,800,.02,.02,.2 H,:1,800,.12,.12,.2 I,:1,800,.02,.02,.2 E,:1,800,.12,.12,.2 B,:1,800,.02,.02,.2 A,:1,800,.12,.12,.2 U,:1,800,.02,.02,.2 T.:1,800,0,0',
  'Mardi. Dites, il y a de l’eau sous la chaudière. C’est normal ?': 'Mardi.:1.2,900,.06,-.03,1.4 | Dites,:.84,500,.03,.06,.4 il:.96,600,.1,.12 y:.96,600,.14,.16 a:1,600,.18,.2 || de:1.1,700,.04,.08 l’eau:1.74,900,.12,.24 || sous:1.02,800,.2,.22 la:1.02,800,.24,.26 chaudière.:1.12,800,.28,.36 || C’est:.9,500,.1,.18,.05 normal:1,600,.24,.5 ?:1.4,800,.6,.76',
};
export const voix = (texte) => { const nu = net(texte).replace(/\u00a0/g, ' '), p = PARTITION[nu]; let R = [[[]]];
  if (p) for (const x of p.split(' ')) { if (x === '||') R.push([[]]); else if (x === '|') R.at(-1).push([]); else { const i = x.lastIndexOf(':'), [k, g, y0, y1, s = 0] = x.slice(i + 1).split(',').map(Number); R.at(-1).at(-1).push({ t: x.slice(0, i), k, g, y0, y1, s }); } }
  if (R.flat(2).map((m) => m.t).join(' ') !== nu) { R = [[[]]]; let l = 0; for (const t of nu.split(' ')) { if (l + t.length > 15) { R.push([[]]); l = 0; } l += t.length + 1; R.at(-1).at(-1).push({ t, k: 1, g: 700, y0: .03, y1: .06, s: 0 }); } }
  return R; };

export const B = { W: 910, E: 56, A: 28, x0: 150, bx: 150, max: 672, r: 26, ep: 8, gs: 25, gn: 42, et: 0, li: 36, is: 9, mb: 17, mc: 24, nt: 42 }, T = { W: 350, E: 28, A: 18, x0: 14, bx: 12, max: 304, r: 13, ep: 5.6, gs: 8, gn: 12, et: 28, li: 24, is: 5, mb: 10, mc: 11, nt: 26 };
const amp = (m, E) => E * .078 * m.k ** 1.6 * (m.g / 660), pose = (c) => c.ep / 2 + 1.5;
const onde = (mots, c, a, b) => { const E = c.E; let x = c.x0, d = `M${n(a)} 0`, px = a, py = 0; const va = (X, Y) => { const h = (X - px) * .5; d += `C${n(px + h)} ${n(py)} ${n(X - h)} ${n(Y)} ${n(X)} ${n(Y)}`; px = X; py = Y; }, pos = [];
  for (const m of mots) { const w = chasse(m.t, m.g) * m.k * E, am = amp(m, E), y0 = -m.y0 * E + am, y1 = -m.y1 * E + am, v = Math.max(2, Math.round(w / (E * .66 * (.62 + .38 * m.k))) * 2); pos.push(x); va(Math.max(px + 1, x - E * .03), y0); const X0 = px, L = x + w - X0;
    for (let i = 0; i < v; i++) { const t = (i + 1) / v, u = (i + .5) / v, X = X0 + L * t, Y = y0 + (y1 - y0) * t; d += `Q${n(X0 + L * u)} ${n(y0 + (y1 - y0) * u + (i % 2 ? -1 : 1) * am * 2 * Math.sin(Math.PI * u))} ${n(X)} ${n(Y)}`; px = X; py = Y; } x += w + esp(m.g) * m.k * E + m.s * E; }
  va(Math.min(b, px + Math.max(E, Math.abs(py) * 2.4)), 0); return { d: d + `H${n(b)}`, pos }; };
const droit = (a, b) => `M${n(a)} 0H${n(b)}`;
const mesure = (l, c) => (l.gens ? { haut: pose(c) + Math.max(...l.mots.map((m) => (m.k * .75 + Math.max(m.y0, m.y1)) * c.E)), bas: c.ep / 2 + Math.max(...l.mots.map((m) => 2 * amp(m, c.E) - Math.min(m.y0, m.y1, 0) * c.E)) } : l.vide ? { haut: 4, bas: c.ep / 2 } : { haut: l.demi, bas: l.demi + (l.note ? c.nt : 0) });
export const portee = (lignes, c) => { const R = lignes.map((l) => ({ ...l })); if (R.length % 2 === 0) R.push({ vide: 1, premier: 1 });
  R.forEach((l, i) => { Object.assign(l, mesure(l, c)); const p = R[i - 1]; l.h = i ? Math.max(2 * c.r + 2, p.bas + l.haut + (l.vide ? c.gn * 1.1 : l.premier ? c.gn : c.gs) + (l.nomme ? c.et : 0)) : l.haut + (l.nomme ? c.et : 0) + 6; });
  R.forEach((l, i) => { const g = c.ep / 2, D = c.W - g, a = i ? c.r + g : 0, b = c.W - c.r - g, { d, pos } = l.gens ? onde(l.mots, c, a, b) : { d: droit(a, b), pos: [] }, r = c.r, v = i % 2 ? '' : `${i ? `M${n(a)} 0q${-r} 0 ${-r} ${-r}V${n(r - l.h)}q0 ${-r} ${r} ${-r}` : ''}${R[i + 1] ? `M${n(b)} 0q${r} 0 ${r} ${r}V${n(R[i + 1].h - r)}q0 ${r} ${-r} ${r}` : c === B ? `M${n(b)} 0H${n(c.W + 2)}` : `M${n(b)} 0q${r} 0 ${r} ${r}V420`}`;
    l.pos = pos.map((x) => +(x / c.W).toFixed(3)); l.off = +(.1405 * c.E * (l.gens ? Math.max(1, ...l.mots.map((m) => m.k)) : 1)).toFixed(2); const vib = l.gens ? 'sa-vi' : '', C = `${c === B ? 'sa-o1' : 'sa-o2'} ${l.gens || l.vide ? 'sa-og' : ''}`, tr = (k) => `<path class="${k} ${vib}" d="${d}"/>${v ? `<path class="${k}" d="${v}"/>` : ''}`;
    l.svg = `<svg class="sa-on ${C}" viewBox="0 0 ${c.W} 10" aria-hidden="true">${tr('sa-fg')}${tr('sa-fm')}</svg><svg class="sa-on sa-lu ${C}" viewBox="0 0 ${c.W} 10" aria-hidden="true">${tr('sa-fl')}</svg>`; });
  return R; };
export { esp, amp };
export const droite = (texte) => { const t = net(texte), p = t.split(/(?<=[.?!])\s+(?=[A-ZÀÉÈ])/).reduce((s, x) => { if (s.length && s.at(-1).length < 9) s[s.length - 1] += ` ${x}`; else s.push(x); return s; }, []), G = chasse(t, 600) * B.A <= B.max ? [p.join(' ')] : p;
  const L = G.map((g) => { const m = g.split(' '), [b, q] = [B, T].map((c) => coupe(m, 600, c.A, c.max).map((l) => l.length)); return { m, b, q }; });
  const demi = (c, k) => (L.reduce((s, l) => s + l[k].length, 0) * c.li + (L.length - 1) * c.is) / 2 + c.mb, larg = (c, k) => Math.max(...L.flatMap((l) => { let i = 0; return l[k].map((x) => large(l.m.slice(i, i += x), 600, c.A)); })) + 2 * c.mc;
  const fins = (l) => { const s = new Set(); let i = 0; for (const x of l) s.add(i += x); return s; };
  return { html: L.map((l) => { const b = fins(l.b), q = fins(l.q); return `<span class="sa-ph">${l.m.map((w, i) => `${w.replace(/\u00a0/g, '&nbsp;')}${i === l.m.length - 1 ? '' : ` ${b.has(i + 1) ? (q.has(i + 1) ? '<br>' : '<br class="sa-b1">') : q.has(i + 1) ? '<br class="sa-b2">' : ''}`}`).join('')}</span>`; }).join(' '), d1: demi(B, 'b'), d2: demi(T, 'q'), w1: larg(B, 'b'), w2: larg(T, 'q') }; };
