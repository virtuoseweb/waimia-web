const n = (x) => +x.toFixed(1);
const L = (d, l = 1.2, o = .16, c = '#fff') => `<path d="${d}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${l}"/>`;
const motif = (id, l, h, contenu, t = '') => `<pattern id="m-${id}" width="${l}" height="${h}" patternUnits="userSpaceOnUse"${t ? ` patternTransform="${t}"` : ''}>${contenu}</pattern>`;
const deux = (f) => f('', '#fff', 1) + f('b', '#18368D', 1.5);
export const MOTIFS = {
  hachure: deux((s, c, k) => motif(`hachure${s}`, 9, 9, L('M-1 10L10 -1', 2, .13 * k, c), '')),
  croise: deux((s, c, k) => motif(`croise${s}`, 12, 12, L('M0 0L12 12M12 0L0 12', 1.3, .15 * k, c))),
  vague: deux((s, c, k) => motif(`vague${s}`, 24, 10, L('M-6 5Q0 0 6 5T18 5T30 5', 1.5, .17 * k, c))),
  ecaille: deux((s, c, k) => motif(`ecaille${s}`, 22, 22, L('M0 11a11 11 0 0 1 22 0M-11 22a11 11 0 0 1 22 0a11 11 0 0 1 22 0M4.5 11a6.5 6.5 0 0 1 13 0M-6.5 22a6.5 6.5 0 0 1 13 0M15.5 22a6.5 6.5 0 0 1 13 0', 1.2, .15 * k, c))),
  grain: deux((s, c, k) => motif(`grain${s}`, 14, 14, `<g fill="${c}" fill-opacity="${.16 * k}"><rect x="1" y="2" width="5" height="1.6"/><rect x="8" y="5.4" width="5" height="1.6"/><rect x="3" y="9" width="5" height="1.6"/><rect x="10" y="12" width="4" height="1.6"/></g>`)),
  w: deux((s, c, k) => motif(`w${s}`, 34, 26, L('M4 4l4 10l4 -8l4 8l4 -10M21 17l3 7l3 -5l3 5l3 -7', 1.7, .15 * k, c))),
  seyes: deux((s, c, k) => motif(`seyes${s}`, 32, 32, L('M0 31.4H32M.6 0V32', 1.2, .2 * k, c) + L('M0 8H32M0 16H32M0 24H32', .7, .13 * k, c))),
  milli: deux((s, c, k) => motif(`milli${s}`, 40, 40, L('M8 0V40M16 0V40M24 0V40M32 0V40M0 8H40M0 16H40M0 24H40M0 32H40', .6, .13 * k, c) + L('M.5 0V40M0 .5H40', 1.2, .2 * k, c))),
  listing: deux((s, c, k) => motif(`listing${s}`, 40, 44, `<rect width="40" height="22" fill="${c}" fill-opacity="${.07 * k}"/>`)),
  carbone: motif('carbone', 320, 320, `<g fill="#fff"><path d="M0 0H56L0 56ZM320 0V56L56 320H0V264L264 0Z" fill-opacity=".022"/></g><g fill="#fff" fill-opacity=".09"><circle cx="38" cy="70" r="1"/><circle cx="121" cy="22" r=".8"/><circle cx="214" cy="96" r="1.1"/><circle cx="287" cy="161" r=".8"/><circle cx="70" cy="190" r="1"/><circle cx="161" cy="247" r=".9"/><circle cx="252" cy="283" r="1"/><circle cx="19" cy="301" r=".8"/></g>`),
};
export const reserve = (noms = Object.keys(MOTIFS), defs = '') => `<svg class="reserve" width="0" height="0" aria-hidden="true" focusable="false"><defs>${noms.map((x) => MOTIFS[x]).join('')}${defs}</defs></svg>`;
export const decoupe = (id, d, { z = 8, fond = 'var(--f)', tr = 'var(--tr)', motif: m = '', ombre = true, classe = '', dedans = '' } = {}) => `<g class="dec${classe ? ` ${classe}` : ''}"><defs><path id="${id}" d="${d}"/></defs>${ombre ? `<use class="om" href="#${id}" style="--z:${z}"/>` : ''}${tr ? `<use class="tr" href="#${id}" style="fill:${tr}"/>` : ''}<use href="#${id}" style="fill:${fond}"/>${m ? `<use href="#${id}" fill="url(#m-${m})"/>` : ''}${dedans}</g>`;
export const feuille = (l = 34, genre = 0) => { const h = l * 1.36, u = l / 34, li = (y, w) => `M${n(6 * u)} ${n(y * u)}h${n(w * u)}`;
  const t = [`${li(11, 13)}${li(20, 22)}${li(26, 22)}${li(32, 15)}`, `${li(9, 9)}${li(17, 22)}${li(22, 22)}${li(27, 22)}${li(32, 22)}`, `${li(24, 22)}${li(30, 18)}${li(36, 22)}`][genre % 3];
  return `<path class="fe-om" d="M0 0H${n(l)}V${n(h)}H0Z"/><path class="fe-f" d="M0 0H${n(l - 8 * u)}L${n(l)} ${n(8 * u)}V${n(h)}H0Z"/><path class="fe-p" d="M${n(l - 8 * u)} 0V${n(8 * u)}H${n(l)}Z"/><path class="fe-l" stroke-width="${n(1.9 * u)}" d="${t}"/>${genre % 3 === 0 ? `<rect class="fe-t" x="${n(20 * u)}" y="${n(37 * u)}" width="${n(8 * u)}" height="${n(4.4 * u)}"/>` : genre % 3 === 2 ? `<rect class="fe-b" x="${n(6 * u)}" y="${n(7 * u)}" width="${n(14 * u)}" height="${n(11 * u)}"/>` : ''}`; };
export const enveloppes = ({ de = -2400, a = 3840, sol = 820, l = [70, 130], h = [60, 130], rabat = .42, ouvert = .62, graine = 7, sauf = [] } = {}) => {
  let g = graine >>> 0; const al = () => ((g = (g * 1664525 + 1013904223) >>> 0) / 4294967296); let x = de, d = `M${de} ${sol + 80}`;
  while (x < a) { const w = Math.round(l[0] + al() * (l[1] - l[0])), t = al(), haut = Math.round(h[0] + al() * (h[1] - h[0])), trou = sauf.some(([p, q]) => x + w > p && x < q), y = trou ? sol + 30 : sol - haut;
    d += `V${y}`; if (!trou && t < ouvert) { const r = w * rabat; d += `L${n(x + w * .43)} ${n(y - r)}Q${n(x + w * .5)} ${n(y - r - w * .07)} ${n(x + w * .57)} ${n(y - r)}L${x + w} ${y}`; } else d += `H${x + w}`; x += w; }
  return `${d}V${sol + 80}Z`; };
export const enveloppe = (id, { x, sol = 820, l = 300, h = 190, rabat = 120, motif: m = 'hachure', z = 14, contenu = '', dedans = '', timbre = true, barres = true, fond = 'var(--env)', clair = 'var(--env-c)', int = 'var(--env-i)' } = {}) => { const y = sol - h, cx = x + l / 2;
  const R = `M${x + 3} ${y + 4}L${n(cx - l * .055)} ${n(y - rabat + l * .03)}Q${n(cx)} ${n(y - rabat - l * .028)} ${n(cx + l * .055)} ${n(y - rabat + l * .03)}L${x + l - 3} ${y + 4}Z`;
  const gomme = `M${n(x + l * .09)} ${n(y - rabat * .1)}L${n(cx)} ${n(y - rabat * .93)}L${n(x + l * .91)} ${n(y - rabat * .1)}`;
  const C = `M${x} ${y}L${n(cx)} ${n(y + l * .075)}L${x + l} ${y}V${sol}H${x}Z`;
  return { derriere: `${decoupe(`${id}-r`, R, { z: z * 1.4, fond: int, motif: m })}<path d="${gomme}" fill="none" class="env-g" stroke-width="${n(l * .02)}"/><path class="env-o" d="M${x} ${y}L${n(cx)} ${n(y + l * .075)}L${x + l} ${y}V${y + 5}H${x}Z"/>${contenu}`,
    devant: `${decoupe(`${id}-c`, C, { z, fond, tr: clair })}<path class="env-p" d="M${x} ${sol}L${n(cx - l * .1)} ${n(y + l * .3)}M${x + l} ${sol}L${n(cx + l * .1)} ${n(y + l * .3)}"/>${timbre ? leTimbre(x + l - l * .15 - 14, y + l * .1, l * .13) : ''}${barres ? indexation(x + l * .52, sol - 15, l * .4, id.length + l) : ''}${dedans}` }; };
export const leTimbre = (x, y, l = 40) => { const h = l * 1.2, nx = 7, ny = 8, px = l / nx, py = h / ny, a = .3, m = (p) => n(p * a), v = (p) => n(p * (1 - a) / 2); let d = `M${n(x)} ${n(y)}`;
  for (let i = 0; i < nx; i++) d += `h${v(px)}a${m(px) / 2} ${m(px) / 2} 0 0 0 ${m(px)} 0h${v(px)}`; for (let i = 0; i < ny; i++) d += `v${v(py)}a${m(py) / 2} ${m(py) / 2} 0 0 0 0 ${m(py)}v${v(py)}`; for (let i = 0; i < nx; i++) d += `h${-v(px)}a${m(px) / 2} ${m(px) / 2} 0 0 0 ${-m(px)} 0h${-v(px)}`; for (let i = 0; i < ny; i++) d += `v${-v(py)}a${m(py) / 2} ${m(py) / 2} 0 0 0 0 ${-m(py)}v${-v(py)}`;
  return `<path class="ti-f" d="${d}Z"/><rect class="ti-i" x="${n(x + l * .15)}" y="${n(y + l * .15)}" width="${n(l * .7)}" height="${n(h - l * .3)}"/><path class="ti-w" fill="none" stroke-width="${n(l * .085)}" d="M${n(x + l * .27)} ${n(y + h * .37)}l${n(l * .115)} ${n(h * .27)}l${n(l * .115)} ${n(-h * .2)}l${n(l * .115)} ${n(h * .2)}l${n(l * .115)} ${n(-h * .27)}"/>`; };
export const indexation = (x, y, l, graine = 3) => { let d = '', g = graine >>> 0; for (let i = 0; i < l / 6; i++) { g = (g * 1664525 + 1013904223) >>> 0; if (g % 5 > 1) d += `M${n(x + i * 6)} ${n(y)}v7`; } return `<path class="env-b" d="${d}" fill="none" stroke-width="2.2"/>`; };
export const cachet = (id, cx, cy, r, { haut = 'BORDEAUX', bas = 'GIRONDE', centre = '', ondes = 5, vers = 1 } = {}) => { const a = r * .775; let o = ''; for (let i = 0; i < ondes; i++) { const y = cy + (i - (ondes - 1) / 2) * r * .34, x0 = cx + vers * (Math.sqrt(Math.max(0, r * r - (y - cy) ** 2)) + r * .1); o += `M${n(x0)} ${n(y)}`; for (let k = 0; k < 9; k++) o += `q${n(vers * r * .16)} ${n((k % 2 ? 1 : -1) * r * .17)} ${n(vers * r * .32)} 0`; }
  return `<g class="cachet"><circle class="ca-f" cx="${cx}" cy="${cy}" r="${r}"/><g fill="none" class="ca-t"><circle cx="${cx}" cy="${cy}" r="${n(r - r * .03)}" stroke-width="${n(r * .038)}"/><circle cx="${cx}" cy="${cy}" r="${n(r * .62)}" stroke-width="${n(r * .02)}"/><path d="${o}" stroke-width="${n(r * .038)}" stroke-linecap="round"/></g><path id="${id}-h" d="M${n(cx - a + r * .06)} ${cy}a${n(a - r * .06)} ${n(a - r * .06)} 0 0 1 ${n(2 * (a - r * .06))} 0" fill="none"/><path id="${id}-b" d="M${n(cx - a - r * .055)} ${cy}a${n(a + r * .055)} ${n(a + r * .055)} 0 0 0 ${n(2 * (a + r * .055))} 0" fill="none"/><g class="ca-l" font-size="${n(r * .19)}" text-anchor="middle"><text><textPath href="#${id}-h" startOffset="50%">${haut}</textPath></text><text><textPath href="#${id}-b" startOffset="50%">${bas}</textPath></text></g>${centre}</g>`; };
export const cssPapier = `
.reserve{position:absolute}
.dec .om{fill:var(--om,#03092D);fill-opacity:var(--om-o,.34);transform:translate(calc(var(--z)*var(--ox,-.55)*1px),calc(var(--z)*var(--oy,.8)*1px))}
.dec .tr{transform:translate(var(--tx,-1.4px),var(--ty,-2.2px))}
.fe-om{fill:var(--om,#03092D);fill-opacity:var(--om-o,.34);transform:translate(-5px,7px)}.fe-f{fill:var(--fe,#FDFDFB)}.fe-p{fill:var(--fe-p,#CFDFF1)}.fe-l{fill:none;stroke:var(--fe-l,#8FB3E0)}.fe-t{fill:var(--fe-t,#D2EE4A)}.fe-b{fill:var(--fe-l,#8FB3E0)}
.env-g{stroke:var(--env-g,#fff);stroke-opacity:.2;stroke-linejoin:round}.env-o{fill:var(--env-o,#03092D)}.env-p{fill:none;stroke:var(--env-pl,#03092D);stroke-opacity:.22;stroke-width:2.4}.env-b{stroke:var(--env-ba,#628BD5)}
.ti-f{fill:var(--ti,#CFDFF1)}.ti-i{fill:var(--ti-i,#3B64BC)}.ti-w{stroke:var(--ti,#CFDFF1);stroke-linejoin:round;stroke-linecap:round}
.ca-f{fill:var(--ca-f,transparent)}.ca-t{stroke:var(--ca,#8FB3E0)}.ca-l{fill:var(--ca,#8FB3E0);font-weight:800;letter-spacing:.12em}
`;
