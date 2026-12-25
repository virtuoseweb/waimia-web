import { teinte } from '../../kit-v15/teintes.mjs'; import { varsTraits, alea, suivi, SUIVIS } from './manifeste15-peinture.mjs';
export const N = teinte('agents', 'nuit'), J = teinte('agents', 'jour');
export const S = (id, c, corps, o = {}) => `<section class="s ma ${o.jour ? '' : 'sombre '}${c}" id="${id}" aria-labelledby="t-${id}" style="${o.jour ? J : N}">${corps}</section>`;
export const svg = (vb, d, c = '', x = '') => `<svg${c ? ` class="${c}"` : ''} viewBox="${vb}" aria-hidden="true" focusable="false"${x}>${d}</svg>`;
export const p = (c, d, x = '') => `<path class="${c}" d="${d}"${x}/>`;
export const tr = (k, c = '') => SUIVIS.has(k) ? `<span class="ts${c ? ` ${c}` : ''}" aria-hidden="true">${suivi(k)}</span>` : `<span class="tr tr-${k}${c ? ` ${c}` : ''}" aria-hidden="true"></span>`;
export const rail = (c = '') => `<span class="rail${c ? ` ${c}` : ''}" aria-hidden="true"></span>`;
export const btn = (l, prem = true) => l.map(([t, h], i) => `<a class="btn${prem && !i ? '' : ' btn-2'}" href="${h.replace(/&(?!amp;)/g, '&amp;')}">${t}</a>`).join('');

const fil = (g, nb, noeuds) => { const r = alea(g); let d = ''; for (let i = 0; i < nb; i++) { const y0 = 160 * (i + .5) / nb + (r() - .5) * 9, a = 2 + r() * 5, f = r() * 6, de = r() * 260, fin = 1400 - r() * 320; let q = ''; for (let x = de; x <= fin; x += 70) { let y = y0 + a * Math.sin(x / 210 + f); for (const [nx, ny, nr] of noeuds) { const dx = (x - nx) / (nr * 2.6), s = Math.sign(y - ny) || 1; y += s * nr * 1.15 * Math.exp(-dx * dx) * Math.exp(-Math.abs(y - ny) / (nr * 2.4)); } q += `${q ? 'L' : 'M'}${Math.round(x)} ${y.toFixed(1)}`; } d += q; } return d; };
const noeud = ([x, y, r]) => `M${x - r} ${y}a${r} ${(r * .62).toFixed(1)} 0 1 0 ${2 * r} 0a${r} ${(r * .62).toFixed(1)} 0 1 0 ${-2 * r} 0M${x - r * .45} ${y}a${(r * .45).toFixed(1)} ${(r * .3).toFixed(1)} 0 1 0 ${(r * .9).toFixed(1)} 0a${(r * .45).toFixed(1)} ${(r * .3).toFixed(1)} 0 1 0 ${(-r * .9).toFixed(1)} 0`;
const veine = (g, nb, k) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1400 160' preserveAspectRatio='none'%3E%3Cpath fill='none' stroke='%23000' stroke-width='1.7' stroke-linecap='round' d='${fil(g, nb, k)}${k.map(noeud).join('')}'/%3E%3C/svg%3E")`;

export const cssBois = `
.page{${varsTraits};--bois1:${veine(3, 9, [[310, 62, 15], [1120, 104, 11]])};--bois2:${veine(8, 8, [[760, 96, 17]])}}
.ma{--bo:color-mix(in oklab,var(--objet) 58%,var(--objet-2));--bo1:color-mix(in oklab,var(--objet) 44%,var(--objet-2));--bo2:color-mix(in oklab,var(--objet) 72%,var(--objet-2));--ve:color-mix(in oklab,var(--objet) 86%,var(--objet-2));--ar:color-mix(in oklab,var(--objet-2) 74%,var(--clair));--fe:var(--sol-s);--cl:var(--mi);--pe:var(--avant);
--tt:calc(clamp(35px,5.15vw,82px)*var(--ech));--v:min((100vw - 2*var(--m0))/1312,1.12px);--fl:max(4px,6*var(--v));--rw:clamp(9px,1.7vw,25px);--rl:calc(var(--marge) - var(--rw) - clamp(5px,1.1vw,16px));
position:relative;isolation:isolate;overflow:clip;background-color:var(--bo);color:var(--t)}
/* une planche */
.pl{position:relative;padding-inline:var(--marge);border-bottom:var(--fl) solid var(--fe);background:radial-gradient(circle,var(--cl) 0 3.4px,#0000 4px) 1% 18%/9px 9px no-repeat,radial-gradient(circle,var(--cl) 0 3.4px,#0000 4px) 1% 82%/9px 9px no-repeat,radial-gradient(circle,var(--cl) 0 3.4px,#0000 4px) var(--cm,51%) 18%/9px 9px no-repeat,radial-gradient(circle,var(--cl) 0 3.4px,#0000 4px) var(--cm,51%) 82%/9px 9px no-repeat,radial-gradient(circle,var(--cl) 0 3.4px,#0000 4px) 97.500% 18%/9px 9px no-repeat,radial-gradient(circle,var(--cl) 0 3.4px,#0000 4px) 97.500% 82%/9px 9px no-repeat,var(--pb,var(--bo));box-shadow:inset 0 2px 0 var(--ar)}
.pl::before{content:"";position:absolute;z-index:0;inset:0;background:var(--ve);-webkit-mask:var(--bs,var(--bois1)) var(--bx,0) 0/1400px 100%;mask:var(--bs,var(--bois1)) var(--bx,0) 0/1400px 100%;pointer-events:none}
.pl>*{position:relative}.pl.b{--pb:var(--bo1);--bs:var(--bois2);--bx:-300px}.pl.c{--pb:var(--bo2);--bx:-620px}
.mt-l{display:block}
/* un titre : une planche par ligne, quel que soit le nombre de lignes */
.page .ma{padding:0}.page .ma .mt{position:relative;max-width:none;padding:0 var(--marge);font-size:var(--tt);line-height:1.24;isolation:isolate;color:var(--t);background:repeating-linear-gradient(var(--ar) 0 2px,var(--pb,var(--bo)) 0 calc(1lh - var(--fl)),var(--fe) 0 1lh)}
.mt::before{content:"";position:absolute;z-index:-1;inset:0;background:var(--ve);-webkit-mask:var(--bois1) -90px 0/1400px 1lh repeat;mask:var(--bois1) -90px 0/1400px 1lh repeat;pointer-events:none}
.ma .pl p{color:var(--t)}.ma a{text-underline-offset:4px;text-decoration-thickness:2px}
/* la peinture */
.tr{position:absolute;pointer-events:none;background:var(--pe)}${['t1', 'ta', 'tb', 't2', 't3', 't4', 't5', 'tv', 'tx', 'ty', 'tg', 'th'].map((k) => `.tr-${k}{-webkit-mask:var(--k-${k}) 0 0/100% 100% no-repeat;mask:var(--k-${k}) 0 0/100% 100% no-repeat}`).join('')}
.ts{position:absolute;pointer-events:none;view-timeline-name:--mf-t;view-timeline-axis:block;view-timeline-inset:0% 38%}.tc{display:block;width:100%;height:100%;overflow:visible}.tc-p{fill:var(--pe)}.tc-m{fill:none;stroke:var(--papier);stroke-dasharray:1 1.4;stroke-dashoffset:0}
.ma s{text-decoration:none}
/* la marge : elle descend toute la page. L'intérieur glisse, son bout rond passe sous la section suivante */
.rail{position:absolute;z-index:1;left:var(--rl);width:var(--rw);top:0;bottom:0;overflow:clip;pointer-events:none;view-timeline-name:--mf-r;view-timeline-axis:block;view-timeline-inset:61% 38%}.rail::before{content:"";position:absolute;inset:0 0 -34px;background:var(--pe);-webkit-mask:var(--k-tv) 0 0/100% 100% no-repeat;mask:var(--k-tv) 0 0/100% 100% no-repeat}
@media (max-width:1200px){.pl{background:radial-gradient(circle,var(--cl) 0 2.4px,#0000 3px) 2.200% 50%/7px 7px no-repeat,radial-gradient(circle,var(--cl) 0 2.4px,#0000 3px) 97.800% 50%/7px 7px no-repeat,var(--pb,var(--bo))}}
@media (max-width:900px){.ma{--tt:clamp(33px,8.9vw,60px)}.ma:not(.me) .mt-l{display:inline}.page .ma .mt{line-height:1.22}}
`;
