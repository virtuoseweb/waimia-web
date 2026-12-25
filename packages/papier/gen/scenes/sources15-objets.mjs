import { n, p, g, neuf, punaise } from './sources15-fil.mjs';
export const RAPPORT = '/_blob/local-pagespeed-mobile';
export const jour = (t) => t.replace(/\d+[ \u00a0][a-zéû]+[ \u00a0]20\d\d/g, '<span class="tf-nw">$&</span>');

const cousu = (d, w) => `${p('co0', d, ` stroke-width="${w + 5}" transform="translate(-3 4)"`)}${p('co1', d, ` stroke-width="${w + 3}"`)}${p('co2', d, ` stroke-width="${w}"`)}${p('co3', d, ` stroke-width="${w - 2}"`)}`;
const zero = (x, y, rx, ry) => `M${n(x + rx * .7)} ${n(y + ry * .72)}C${n(x + rx * 1.12)} ${n(y + ry * .3)} ${n(x + rx * 1.12)} ${n(y - ry * .45)} ${n(x + rx * .62)} ${n(y - ry * .8)}C${n(x + rx * .2)} ${n(y - ry * 1.08)} ${n(x - rx * .4)} ${n(y - ry * 1.06)} ${n(x - rx * .72)} ${n(y - ry * .7)}C${n(x - rx * 1.12)} ${n(y - ry * .25)} ${n(x - rx * 1.12)} ${n(y + ry * .35)} ${n(x - rx * .68)} ${n(y + ry * .75)}C${n(x - rx * .3)} ${n(y + ry * 1.08)} ${n(x + rx * .3)} ${n(y + ry * 1.08)} ${n(x + rx * .7)} ${n(y + ry * .72)}Z`;
export const CENT = ['M-108 -44L-82 -68', 'M-80 -83L-80 32', zero(-14, -20, 30, 47), zero(78, -20, 30, 47)];
export const tambour = ({ chiffre = CENT, mots = 'sur 100', ty = 92, tt = 46, pied = 1, w = 27 } = {}) => { const id = neuf('tf-to'); let toile = ''; for (let q = -150; q <= 150; q += 12) toile += `M${q} -152V152M-152 ${q}H152`;
  return `${pied ? `<ellipse class="tf-om" cx="-34" cy="244" rx="128" ry="17"/>${p('ta1', 'M-13 150H13V232H-13Z')}${p('ta2', 'M3 150H13V232H3Z')}${p('ta1', 'M-104 232C-104 218 104 218 104 232V240C104 256 -104 256 -104 240Z')}<ellipse class="tf-ta3" cx="0" cy="231" rx="104" ry="12"/>` : ''}<circle class="tf-ta1" r="182"/><circle class="tf-ta4" r="179"/>${p('ta5', 'M34 -170A173 173 0 0 1 170 34')}<circle class="tf-ta1" r="161"/><circle class="tf-ta6" r="158"/><circle class="tf-ta1" r="150"/><clipPath id="${id}"><circle r="148"/></clipPath><g clip-path="url(#${id})"><circle class="tf-to1" r="149"/>${p('to2', toile)}${p('to3', 'M-150 0A150 150 0 0 0 40 145A156 156 0 0 1 -150 0Z')}</g>${chiffre.map((d) => cousu(d, w)).join('')}${mots ? `<text class="tf-tm" x="0" y="${ty}" font-size="${tt}">${mots}</text>` : ''}${p('ta1', 'M-30 -206H-6V-172H-30ZM6 -206H30V-172H6Z')}${p('ta4', 'M-27 -203H-9V-175H-27ZM9 -203H27V-175H9Z')}${p('vis', 'M-44 -195H50V-185H-44Z')}${p('ta1', 'M48 -204H62V-176H48Z')}`; };

export const BAS = 980;
export const TETE = 74;
export const rapport = (bandes = [[0, 246], [660, 1000]], { epingle = [70, 1530], ombre = 1 } = {}) => { let y = 0; const H = bandes.reduce((a, [u, v]) => a + v - u, 0); let r = `${ombre ? p('om', `M-34 ${-TETE + 40}H1566V${H + 40}H-34Z`) : ''}${p('ra0', `M0 ${-TETE}H1600V2H0Z`)}`, plis = '';
  for (const [i, [u, v]] of bandes.entries()) { const id = neuf('tf-ra'), h = v - u; r += `<clipPath id="${id}"><path d="M0 ${y}H1600V${y + h}H0Z"/></clipPath>${p('ra0', `M0 ${y}H1600V${y + h}H0Z`)}<g clip-path="url(#${id})"><image href="${RAPPORT}" x="0" y="${y - u}" width="1600" height="1000" preserveAspectRatio="xMidYMid slice"/></g>`; y += h; if (i < bandes.length - 1) plis += `${p('ra1', `M0 ${y - 3}H1600V${y + 16}H0Z`)}${p('ra3', `M-2 ${y}H1602`)}`; }
  return `${r}${p('ra4', `M0 ${-TETE}H1600V${H}H0Z`)}${plis}${epingle.map((x) => punaise(x, -TETE / 2 + 2, 2)).join('')}`; };

export const fenetre = (x, y, l, h, { col = 2, rang = 2, e = 16 } = {}) => { const a = (l - e * (col + 1)) / col, b = (h - e * (rang + 1)) / rang; let c = '', r = ''; for (let i = 0; i < col; i++) for (let j = 0; j < rang; j++) { const X = x + e + i * (a + e), Y = y + e + j * (b + e); c += `M${n(X)} ${n(Y)}h${n(a)}v${n(b)}h${n(-a)}Z`; r += `M${n(X + a * .42)} ${n(Y)}h${n(a * .24)}L${n(X + a * .2)} ${n(Y + b)}h${n(-a * .2)}V${n(Y + b * .86)}Z`; }
  return `${p('fe0', `M${x - 9} ${y + 10}h${l}v${h}h${-l}Z`)}${p('fe1', `M${x} ${y}h${l}v${h}h${-l}Z`)}${p('fe2', c)}${p('fe3', r)}${p('fe4', `M${x - 26} ${y + h}h${l + 52}v20h${-l - 52}Z`)}`; };

export const cssObjets = `
.tf-co0,.tf-co1,.tf-co2,.tf-co3{fill:none;stroke-linejoin:round}.tf-co0{stroke:var(--nuit);stroke-opacity:.13}.tf-co1{stroke:var(--nuit)}.tf-co2{stroke:var(--champ)}.tf-co3{stroke:var(--b58);stroke-dasharray:1.500 3.100}
.tf-ta1{fill:var(--nuit)}.tf-ta2{fill:var(--b45)}.tf-ta3{fill:var(--b45)}.tf-ta4{fill:var(--b52)}.tf-ta5{fill:none;stroke:var(--b76);stroke-width:7;stroke-linecap:round}.tf-ta6{fill:var(--c3)}.tf-to1{fill:var(--papier)}.tf-to2{fill:none;stroke:var(--b90);stroke-width:1;stroke-opacity:.8}.tf-to3{fill:var(--nuit);fill-opacity:.09}.tf-vis{fill:var(--trait);stroke:var(--nuit);stroke-width:2}
.tf-tm{fill:var(--champ);font-family:var(--titre);font-weight:800;letter-spacing:-.02em;text-anchor:middle}
.tf-ra0{fill:var(--papier)}.tf-ra1{fill:var(--nuit);fill-opacity:.1}.tf-ra3{fill:none;stroke:var(--trait);stroke-width:4}.tf-ra4{fill:none;stroke:var(--b64);stroke-width:4}
.tf-fe0{fill:var(--mi)}.tf-fe1{fill:var(--papier)}.tf-fe2{fill:var(--b76)}.tf-fe3{fill:var(--papier);fill-opacity:.22}.tf-nu{fill:var(--papier)}.tf-fe4{fill:var(--papier);stroke:var(--mi);stroke-width:2}
`;
