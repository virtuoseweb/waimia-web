import { n1, perso } from './liste-dessin.mjs'; import { TEINTES } from '../../kit-v15/teintes.mjs';
export { n1 };
export const rep = (l, fn) => Array.from({ length: l }, (_, i) => fn(i)).join('');
export const deux = (t) => t.replace(/ (et|ou|sur|dans|à|de|du|le|la|un|une|en|par) /g, ' $1&nbsp;').replace(/([a-zà-ÿ]) (?=\d)/g, '$1&nbsp;').replace(/^(.*?(?:&nbsp;|[ \u00a0]):) (.+)$/, '$1 <span class="jf-b">$2</span>');
export const lie = (t) => t.replace(/ ((?:<\w+[^<>]*>)?[^\s<>]{1,16}(?:<\/\w+>)?[.!?»]?)$/, '&nbsp;$1');

export const place = (x) => { const ec = Number(x.ecrit.slice(8, 10)), d = x.annonce ? Math.round((Date.parse(x.ecrit.slice(0, 10)) - Date.parse(x.annonce)) / 864e5) : null; return { ec, an: d === null ? null : ec - d }; };
const N = 31, deg = (j) => `${n1((j / N) * 360)}deg`;
export const aiguilles = ({ ec, an }) => `--ec:${deg(ec)};--an:${deg(an ?? ec)};--ab:${an === null ? 0 : 1}`;
const cadran = rep(N, (i) => { const a = ((i + 1) / N) * 2 * Math.PI, g = !((i + 1) % 5), s = Math.sin(a), c = -Math.cos(a), l = g ? 2.8 : 1.6, r0 = g ? 72 : 78, r1 = 87; return `M${n1(s * r0 - c * l)} ${n1(c * r0 + s * l)}L${n1(s * r1 - c * l)} ${n1(c * r1 + s * l)}L${n1(s * r1 + c * l)} ${n1(c * r1 - s * l)}L${n1(s * r0 + c * l)} ${n1(c * r0 - s * l)}Z`; });
export const horloge = ({ p, classe = '', points = [], chiffres = true }) => `<span class="jh${classe ? ` ${classe}` : ''}" style="${aiguilles(p)}" aria-hidden="true"><svg viewBox="-100 -100 200 200" focusable="false"><path class="jh-t" d="${cadran}"/>${points.map(({ j, a }) => { const t = (j / N) * 2 * Math.PI; return `<circle ${a} cx="${n1(Math.sin(t) * 80)}" cy="${n1(-Math.cos(t) * 80)}" r="6.500"/>`; }).join('')}${chiffres ? `<g class="jh-c">${rep(6, (i) => { const j = (i + 1) * 5, t = (j / N) * 2 * Math.PI; return `<text x="${n1(Math.sin(t) * 56)}" y="${n1(-Math.cos(t) * 56 + 7)}">${j}</text>`; })}</g>` : ''}<path class="jh-a" d="M-7.500 12H7.500V-44L0 -60L-7.500 -44Z"/><path class="jh-e" d="M-3.800 20H3.800V-70L0 -78L-3.800 -70Z"/><circle class="jh-o" r="9"/></svg></span>`;

export const auvent = (n, x0, x1, X0, X1, y0, y1) => { const a = (x1 - x0) / n, b = (X1 - X0) / n, r = n1(b / 2), un = (i) => `M${n1(x0 + i * a)} ${y0}H${n1(x0 + (i + 1) * a)}L${n1(X0 + (i + 1) * b)} ${y1}A${r} ${r} 0 0 1 ${n1(X0 + i * b)} ${y1}Z`; return `<path class="jk-r1" d="${rep(n, (i) => (i % 2 ? '' : un(i)))}"/><path class="jk-r2" d="${rep(n, (i) => (i % 2 ? un(i) : ''))}"/>`; };
export const toile = (n = 14) => auvent(n, 22, 718, -18, 758, 230, 300);
const DOME = 'M66 206C70 150 148 128 236 112C302 100 346 84 354 50H386C394 84 438 100 504 112C592 128 670 150 674 206Z';
export const rideau = `<g class="jk-ri"><path class="jk-c" d="M84 180H656V676H84Z"/><path class="jk-l" d="${rep(22, (i) => `M84 ${191 + i * 21}h572v5h-572Z`)}"/><path class="jk-l2" d="${rep(22, (i) => `M84 ${196 + i * 21}h572v2h-572Z`)}"/><path class="jk-bt" d="M84 654H656V676H84Z"/><path class="jk-p" d="M338 660H402V670H338Z"/></g>`;
export const kiosque = ({ id, dedans = '', devant = '' }) => `<defs><clipPath id="${id}-o"><path d="M84 262H656V676H84Z"/></clipPath></defs>
<path class="jk-m" d="M52 236H688V680H52Z"/><path class="jk-cl" d="M656 236H688V680H656Z"/><path class="jk-e" d="M52 236H60V680H52Z"/><path class="jk-i" d="M84 250H656V676H84Z"/><g clip-path="url(#${id}-o)">${dedans}${rideau}<path class="jk-o" d="M84 262H656V338Q370 312 84 338Z"/></g>
<path class="jk-n" d="M30 676H710V692H30Z"/><path class="jk-t" d="M30 676H710V681H30Z"/>
<path class="jk-m" d="${DOME}"/><path class="jk-e" d="M66 206C70 150 148 128 236 112C302 100 346 84 354 50H362C356 96 214 118 192 206Z"/><path class="jk-cl" d="M674 206C670 150 592 128 504 112C438 100 394 84 386 50H380C388 100 540 122 560 206Z"/>
<path class="jk-q" d="${rep(24, (i) => `M${22 + i * 29} 206a14.500 13 0 0 1 29 0Z`)}"/><path class="jk-n" d="M14 204H726V230H14Z"/><path class="jk-t3" d="M14 204H726V209H14Z"/>
<path class="jk-n" d="M364 2H376V34H364ZM350 44H390V54H350Z"/><circle class="jk-n" cx="370" cy="34" r="13"/>${toile()}
<path class="jk-fr" d="M258 214V158A112 112 0 0 1 482 158V214Z"/>${devant}`;

export const LILAS = TEINTES.agents.jour['sol-s'], VERT = TEINTES.conseil.jour['sol-s'];
export const elle = (o) => `<g class="jg-elle">${perso({ t: 'elle', coif: 'carre', haut: 'manteau', ...o })}</g>`;
export const marchande = (o) => `<g class="jg-ma">${perso({ t: 'tech', coif: 'chignon', haut: 'robe', ...o })}</g>`;
export const pantoufles = (x, y) => `<g transform="translate(${x} ${y})"><path class="jg-j" d="M-13 -92H7V-8H-13ZM35 -92H55V-8H35Z"/><path class="jg-p" d="M9 0C15 -20 0 -27 -14 -20C-31 -20 -43 -13 -41 0ZM57 0C63 -20 48 -27 34 -20C17 -20 5 -13 7 0Z"/><path class="jg-s" d="M-43 -4H10V0H-43ZM5 -4H58V0H5Z"/><circle class="jg-o" cx="-27" cy="-20" r="7.500"/><circle class="jg-o" cx="21" cy="-20" r="7.500"/></g>`;

export const paquet = ({ entrees, attrs = () => '', l = 150, hMax = 118, e = 5.400 }) => { const n = entrees.length, h = Math.min(e, hMax / n), H = n * h; return { h: H, svg: `<g class="jp"><path class="jp-o" d="M4 0H${l - 2}V${n1(-H + 1)}H4Z"/>${entrees.map((x, i) => { const g = [0, 3, -2, 4, 1, -3, 2][i % 7], y = -i * h, L = l + [0, -3, 2, -2, 3][i % 5]; return `<path class="jp-j jp-${i % 2}" ${attrs(x)} d="M${n1(g + h / 2)} ${n1(y)}H${n1(L)}V${n1(y - h + .8)}H${n1(g + h / 2)}A${n1((h - .8) / 2)} ${n1((h - .8) / 2)} 0 0 0 ${n1(g + h / 2)} ${n1(y)}Z"/>`; }).join('')}<path class="jp-f" d="M${n1(l * .3)} 1V${n1(-H - 2)}h6V1ZM${n1(l * .3 - 13)} ${n1(-H)}q-8 -13 5 -13q9 1 11 12q3 -12 13 -11q12 2 3 13Z"/></g>` }; };

export const ampoule = `<g class="jo-vi"><path class="jo-v" d="M-7 14H7C8 22 18 27 18 40A18 18 0 1 1 -18 40C-18 27 -8 22 -7 14Z"/><path class="jo-r" d="M-9 32C-8 26 -3 24 -2 19" fill="none"/><path class="jo-i" d="M-4 44L-4 34L4 34L4 44" fill="none"/></g><path class="jo-d" d="M-8 0H8V15H-8Z"/>`;

export const plaque = `<path class="jo-ob" d="M-12 14V234H138L150 220V0Z"/><path class="jo-pl" d="M0 0H150V220H0Z"/><path class="jo-pl2" d="M150 0V220H143V7H0V0Z"/><path class="jo-vis" d="M12 14h9v9h-9ZM122 14h9v9h-9ZM12 197h9v9h-9ZM122 197h9v9h-9Z"/><path class="jo-un" d="M112 48h8v30h-8Z"/><circle class="jo-ze" cx="116" cy="158" r="12"/><path class="jo-fe" d="M52 32H84V188H52Z"/>`;
export const poignee = `<path class="jo-ti" d="M60 44H76V74H60Z"/><path class="jo-po2" d="M34 40a12 12 0 0 1 12 -12H90a12 12 0 0 1 12 12V66a12 12 0 0 1 -12 12H46a12 12 0 0 1 -12 -12Z"/><path class="jo-po" d="M34 40a12 12 0 0 1 12 -12H90a12 12 0 0 1 12 12V52H34Z"/>`;
export const main = `<path class="jo-br" d="M196 30L2400 34V112L196 100Z"/><path class="jo-br2" d="M196 80L2400 88V112L196 100Z"/><path class="jo-mn" d="M176 24H206V106H176Z"/><path class="jo-pc" d="M182 38C156 28 128 20 96 18Q34 14 30 28Q29 40 44 41Q28 42 28 53Q29 64 45 64Q31 66 32 76Q34 86 50 85Q42 88 45 95Q50 103 68 100C104 98 150 98 182 94Z"/><path class="jo-dg" d="M44 41H92M45 64H94M50 85H92" fill="none"/><path class="jo-pc2" d="M150 92C128 104 104 108 86 104Q72 100 76 90Q82 82 98 85C116 88 130 84 142 74Z"/>`;

export const cssFormes = `
@property --an{syntax:'<angle>';inherits:true;initial-value:0deg}@property --ec{syntax:'<angle>';inherits:true;initial-value:0deg}
.jh{position:relative;display:block;aspect-ratio:1;border-radius:50%;background:var(--jh-f,var(--nuit));box-shadow:0 0 0 var(--jh-b,8px) var(--jh-c,var(--papier))}.jh::before{content:"";position:absolute;inset:12%;border-radius:50%;background:conic-gradient(from var(--an),var(--lum) calc(var(--ec) - var(--an)),transparent 0);opacity:var(--ab)}.jh svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.jh-t{fill:var(--b76)}.jh-c{fill:var(--b90);font:700 19px var(--texte);text-anchor:middle}.jh-a{fill:var(--b76);rotate:var(--an);opacity:var(--ab)}.jh-e{fill:var(--papier);rotate:var(--ec)}.jh-o{fill:var(--papier)}
.jk-m{fill:var(--champ)}.jk-cl{fill:var(--c3)}.jk-e{fill:var(--c1)}.jk-i{fill:var(--ki,var(--lum))}.jk-c{fill:var(--b45)}.jk-l{fill:var(--c1)}.jk-l2{fill:var(--b52)}.jk-bt{fill:var(--c1)}.jk-p{fill:var(--papier)}.jk-o{fill:var(--nuit);opacity:.5}.jk-n{fill:var(--nuit)}.jk-t{fill:var(--b52)}.jk-t3{fill:var(--b64)}.jk-q{fill:var(--b45)}.jk-r1{fill:var(--papier)}.jk-r2{fill:var(--b45)}.jk-fr{fill:var(--nuit)}
.jg-elle .bp-elle{--ha:${LILAS};--ma:${LILAS};--ma2:var(--b45);--ba:var(--nuit);--ba2:var(--avant)}.jg-ma .bp-tech{--ha:${VERT};--ma:${VERT};--ma2:${VERT};--ba:var(--nuit);--ba2:var(--avant)}.jg-j{fill:var(--c1)}.jg-p{fill:${VERT}}.jg-s{fill:var(--nuit)}.jg-o{fill:var(--papier)}
.jp-o{fill:var(--b64)}.jp-0{fill:var(--papier)}.jp-1{fill:var(--b90)}.jp-f{fill:var(--b45)}
.jo-d{fill:var(--jo-d,var(--avant))}.jo-v{fill:var(--jo-v,var(--h3))}.jo-r{stroke:var(--jo-r,var(--bord));stroke-width:3;stroke-linecap:round}.jo-i{stroke:var(--jo-i,var(--bord));stroke-width:2.500;stroke-linejoin:round}
.jo-ob{fill:var(--avant)}.jo-pl{fill:var(--b90)}.jo-pl2{fill:var(--papier)}.jo-vis{fill:var(--b76)}.jo-fe{fill:var(--avant)}.jo-un{fill:var(--b45)}.jo-ze{fill:none;stroke:var(--b45);stroke-width:6}.jo-ti{fill:var(--b64)}.jo-po{fill:var(--b52)}.jo-po2{fill:var(--c1)}
.jo-br{fill:var(--b76)}.jo-br2{fill:var(--b64)}.jo-mn{fill:var(--papier)}.jo-pc,.jo-pc2{fill:#F3C9A8}.jo-pc2{stroke:#DBA883;stroke-width:3}.jo-dg{stroke:#DBA883;stroke-width:4;stroke-linecap:round}
`;
