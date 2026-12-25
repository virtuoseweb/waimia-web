import * as O from './agence16-objets.mjs'; import * as M from './agence16-mains.mjs'; import * as G from './agence16-gens.mjs';
import { TV } from './agence16-lieux.mjs';
const p = (c, d, x = '') => `<path class="nq-${c}"${x} d="${d}"/>`;
const r = (x, y, l, h) => `M${x} ${y}H${x + l}V${y + h}H${x}Z`;
const clous = (X) => p('mk', X.map((x) => r(x - 3, 0, 6, 22)).join(''));
const X4 = [48, 116, 184, 252], X5 = [38, 95, 152, 209];
const pendue = (x, i, corps) => `<g transform="translate(${x} 20) scale(.386)"><g class="nq-bqe" style="--i:${i}">${corps}</g></g>`;
const lisse = (i) => `<g transform="rotate(90 0 44)">${p('vi0', 'M54 36H216L230 44L216 52H54Z')}${p('vi2', 'M70 41.500H206')}</g>${p('vi0', 'M-46 -14H46A12 12 0 0 1 58 -2V90A12 12 0 0 1 46 102H-46A12 12 0 0 1 -58 90V-2A12 12 0 0 1 -46 -14Z')}${p('vi1', TV[i])}`;
const NICHES = [
  `${p('bq0', r(20, 28, 74, 100))}${p('bq1', r(28, 19, 74, 100))}${p('mk', r(36, 27, 58, 46))}<svg x="40" y="31" width="50" height="38" viewBox="0 0 50 38">${p('bq2', r(0, 0, 50, 38))}<g class="nq-g">${G.comptable({ x: 22, y: 156, e: .72, ma: [26, -96], mr: [20, -96] })}</g></svg>${p('mk', `${r(37, 82, 34, 5)}${r(37, 92, 34, 5)}${r(37, 102, 34, 5)}`)}<circle class="nq-mk" cx="86" cy="94" r="9"/><circle class="nq-bqt" cx="86" cy="94" r="5.500"/>
${['M150 63Q141 73 150 83', 'M137 56Q123 73 137 90', 'M124 49Q105 73 124 97'].map((d, i) => p('vx', d, ` style="--i:${i}"`)).join('')}<g class="nq-g nq-bqs">${G.simon({ x: 214, y: 381, e: 1.68, s: -1, tete: 2, ma: [24, -92], mr: [-20, -92] })}</g>`,
  `${clous(X4)}${X4.map((x, i) => pendue(x, i, lisse(i))).join('')}`,
  `${p('bql', 'M0 0H96L132 132H0Z')}<g transform="translate(108 25) scale(.36)"><g transform="scale(-1 1)">${M.derriere('vous', 520)}</g><g transform="translate(46 66)">${O.trousseau({ r: 80, e: .54, angles: [62, 32, 3, -26] })}</g><g transform="scale(-1 1)">${M.devant()}</g></g><g class="nq-bqm"><g transform="translate(212 40) scale(.36)">${M.derriere('simon', 520)}<g transform="scale(.62)">${O.cle(4)}</g>${M.devant()}</g></g>`,
  `${clous([...X5, 268])}${X5.map((x, i) => pendue(x, i, O.cle(i))).join('')}<g transform="translate(266 22)"><g class="nq-bqe" style="--i:4">${p('bqt', 'M0 -5L24 15V83H-24V15Z')}<circle class="nq-mk" cx="0" cy="11" r="5"/>${p('bqp', 'M13 38A13.500 13.500 0 1 0 13 60M-15 45H5M-15 53H4')}</g></g>`,
];
export const niche = (i) => `<span class="nq-nic nq-ni${i}" aria-hidden="true">${O.svg('0 0 300 132', NICHES[i], '', ' preserveAspectRatio="xMidYMin slice"')}<span class="nq-ptl"><span class="nq-fente"><span class="nq-cla"></span></span><span class="nq-ser"></span></span></span>`;
const MVT = '(max-height:1600px) and (prefers-reduced-motion:no-preference)';
export const css = `
.nq-nic{position:relative;display:block;aspect-ratio:300/132;background:var(--nf);perspective:2400px;perspective-origin:50% 50%}.nq-nic>svg{display:block;width:100%;height:100%;overflow:hidden}
.nq-nic::after{content:"";position:absolute;inset:0;box-shadow:inset -7px 8px 0 var(--ns)}
.nq-ni0{--nf:var(--lum);--ns:var(--m-apps)}.nq-ni0 .nq-g{--ga:var(--lum)}.nq-ni1{--nf:var(--trait);--ns:var(--b64)}.nq-ni2{--nf:var(--c1);--ns:var(--sol);--kc:var(--b76);--kd:var(--papier)}.nq-ni3{--nf:var(--b76);--ns:var(--b52);--kd:var(--b58)}
.nq-bal .nq-mk{fill:var(--nuit)}.nq-bql{fill:var(--b45)}.nq-bq0{fill:var(--m-apps)}.nq-bq1{fill:var(--trait)}.nq-bq2{fill:var(--b90)}.nq-bqt{fill:var(--lum)}.nq-bqp{fill:none;stroke:var(--nuit);stroke-width:5.500;stroke-linecap:round}
/* le portillon : ses gonds sont du côté du mur, il s'ouvre vers vous */
.nq-ptl{position:absolute;z-index:1;inset:0;display:block;background:var(--b52);box-shadow:inset 0 0 0 5px var(--c3);transform-origin:0 50%;transform:rotateY(-92deg)}.nq-bal>li:nth-child(even) .nq-ptl{transform-origin:100% 50%;transform:rotateY(92deg)}
.nq-fente{position:absolute;left:12%;right:12%;top:24%;height:15px;background:var(--sol)}.nq-cla{position:absolute;inset:-5px -6px;background:var(--b64);box-shadow:inset -3px 4px 0 var(--b90)}
.nq-ser{position:absolute;right:9%;bottom:15%;width:18px;height:18px;border-radius:50%;background:linear-gradient(var(--nuit),var(--nuit)) 50% 50%/4px 10px no-repeat var(--b90);box-shadow:0 0 0 4px var(--nuit)}.nq-bal>li:nth-child(even) .nq-ser{right:auto;left:9%}
.nq-bqe{transform-origin:0 0}
@keyframes nq-ptg{0%{transform:rotateY(0deg)}82%{transform:rotateY(-99deg)}100%{transform:rotateY(-92deg)}}@keyframes nq-ptd{0%{transform:rotateY(0deg)}82%{transform:rotateY(99deg)}100%{transform:rotateY(92deg)}}
@media (prefers-reduced-motion:no-preference){
.nq-bqm{transition:transform .5s cubic-bezier(.3,.1,.2,1)}.nq-bo:is(:hover,:focus-visible) .nq-bqm{transform:translate(-45px,9px)}
.nq-bo:is(:hover,:focus-visible) .nq-bqe{animation:nq-branle2 1.100s calc(var(--i)*.07s) both}
.nq-bo:is(:hover,:focus-visible) .nq-bqs{animation:nq-dit 1.200s steps(6) both}.nq-bo:is(:hover,:focus-visible) .nq-vx{animation:nq-onde3 .9s calc(var(--i)*.14s) step-end both}
@keyframes nq-dit{0%,34%,68%,100%{translate:0 0}17%,51%,85%{translate:0 2.500px}}@keyframes nq-onde3{0%{visibility:hidden}30%,100%{visibility:visible}}
}
@supports (animation-timeline:view()){@media ${MVT}{
.nq-bal{view-timeline:--nq-bx block}.nq-ptl{animation:nq-ptg linear both;animation-timeline:--nq-bx;animation-range:entry calc(58% + var(--i)*17%) entry calc(82% + var(--i)*17%)}.nq-bal>li:nth-child(even) .nq-ptl{animation-name:nq-ptd}
}}`;
