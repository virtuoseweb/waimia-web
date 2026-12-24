import { teinte } from '../../kit-v15/teintes.mjs'; import { riche } from '../../kit-v15/textes.mjs'; import { btns, paras } from './formation15-outils.mjs';
import { F, T, n, GENS, cycliste } from './formation15-gens.mjs'; import { ombre } from './formation15-cour.mjs'; import { images } from './formation15-ouverture.mjs';
const cone = (x, y, k) => `<g transform="translate(${n(x)} ${n(y)})">${F('ob', 'M-62 6L20 -3H40L22 12Q-20 18 -62 6Z')}${F('n', 'M-38 -4H38L42 6H-42Z')}${F('de', 'M-26 -4L-8 -96Q0 -104 8 -96L26 -4Z')}${F('p', 'M-19 -40H19L14.500 -62H-14.500Z')}${F('om', 'M-26 -4L-8 -96Q-4 -101 0 -101L-10 -4Z')}<text class="ve-num" x="0" y="82">${k}</text></g>`;
const L = 1312, SOL = 150, AMP = 34;
const onde = (x0, pas) => (x) => SOL + 14 + AMP * Math.cos(Math.PI * (x - x0) / pas);
export function rangee(k, de, k2, { fin = 0, id = '' } = {}) {
  const pas = L / k2, x0 = 60, y = onde(x0, pas), xf = fin ? x0 + (k - 1) * pas + pas * .42 : L + 40; let d = ''; for (let x = -240; x <= xf; x += 12) d += `${d ? 'L' : 'M'}${n(x)} ${n(y(x))}`;
  const cones = [...Array(k)].map((_, i) => [i, x0 + i * pas]);
  return { pas, x0, y, xf, svg: (velo) => `<svg class="ve-sl" viewBox="0 -70 ${L} 324" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false">${F('h2', 'M-900 84H2300V254H-900Z')}${F('mi', 'M-900 84H2300V91H-900Z')}${fin ? `${F('de', `M${n(xf + 26)} 91H2300V254H${n(xf - 30)}Z`)}${F('p', `M${n(xf + 26)} 91h16L${n(xf - 12)} 254h-18Z`)}${T('p', `M${n(xf + 70)} 176H2300`, 8, ' stroke-dasharray="54 40"')}` : ''}<path class="ve-craie" d="${d}"/>${cones.filter(([i]) => i % 2 === 0).map(([i, x]) => cone(x, SOL, de + i)).join('')}${velo || ''}${cones.filter(([i]) => i % 2).map(([i, x]) => cone(x, SOL, de + i)).join('')}</svg>` };
}
const trajet = (nom, r, x1) => { let k = ''; const a = -260, m = 44; for (let i = 0; i <= m; i++) { const x = a + (x1 - a) * i / m, y = x > r.xf ? r.y(r.xf) + (178 - r.y(r.xf)) * Math.min(1, (x - r.xf) / 90) : r.y(x); k += `${n(i / m * 100)}%{transform:translate(${n(x)}px,${n(y)}px)}`; } return `@keyframes ${nom}{${k}}`; };
export function slalom({ s, aparte = null }) {
  const N = s.liste.length, deux = N > 5, k2 = deux ? Math.ceil(N / 2) : N, X = Math.min(L - 60, 60 + (N - (deux ? k2 : 0) - 1) * L / k2 + L / k2 * .56), A = deux ? rangee(k2, 1, k2) : null, B = rangee(N - (deux ? k2 : 0), deux ? k2 + 1 : 1, k2, { fin: 1 });
  const clefs = trajet('ve-slal', B, X), velo = `<g class="ve-slv" style="transform:translate(${n(X)}px,178px)"><g transform="scale(.6)">${ombre(-14, 2, 176, 9)}${cycliste(GENS.chef, { velo: { cadre: 'ecole', c: 'vi', plaque: 3 }, air: 'souris' })}</g></g>`;
  const li = (x, i) => `<li${deux ? ` style="--r:${i < k2 ? 2 : 4}"` : ''}><h3>${riche(x.t)}</h3>${paras(x.d || '')}</li>`;
  return `<section class="s claire ve-e" id="${s.id}" aria-labelledby="t-${s.id}" style="${teinte('conseil', 'jour')}"><h2 class="titre" id="t-${s.id}">${riche(s.h2)}</h2>${s.intro ? `<div class="ve-ei">${paras(s.intro)}</div>` : ''}<ol class="ve-ets${deux ? ' ve-e2' : ''}" style="--k:${k2}" data-visuel>${s.liste.map((x, i) => li(x, i)).join('')}${deux ? `<li class="ve-esl ve-esa" role="presentation" aria-hidden="true">${A.svg()}</li>` : ''}<li class="ve-esl ve-esb" role="presentation" aria-hidden="true">${B.svg(velo)}</li></ol><style>${clefs}</style>${aparte ? `<aside class="ve-ap"><h3>${riche(aparte.titre)}</h3>${paras(aparte.texte)}</aside>` : ''}</section>`;
}
export const cssSlalom = `
.page .ve-e{background:var(--papier);overflow:clip}
.ve-e>h2{max-width:20em;font-size:calc(clamp(33px,3.55vw,58px)*var(--ech,1))}.ve-ei{margin-top:14px}
.ve-ets{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--k),minmax(0,1fr));grid-auto-flow:row}.ve-ets>li{grid-row:var(--r,2);padding:18px 24px 0 0}.ve-ets.ve-e2>.ve-esa{grid-row:1}.ve-ets.ve-e2>.ve-esb{grid-row:3;margin-top:44px}
.ve-ets h3{font-size:clamp(19px,1.500vw,22px);line-height:1.2;font-weight:800;letter-spacing:-.01em;margin-bottom:8px;text-wrap:balance}.page .ve-ets p{font-size:17px;line-height:1.45;color:var(--encre)}
.ve-ets>.ve-esl{grid-column:1/-1;grid-row:1;padding:0;margin-top:clamp(4px,1vh,14px)}.ve-sl{display:block;width:100%;height:auto;overflow:visible}
.ve-craie{fill:none;stroke:var(--papier);stroke-width:9;stroke-linecap:round}.ve-num{font:800 34px/1 var(--titre,inherit);fill:var(--encre);text-anchor:middle}
.ve-ap{margin-top:clamp(28px,4.500vh,46px);display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:10px clamp(28px,4vw,60px);padding:24px 30px 26px;background:var(--h3);border-left:9px solid var(--encre);align-items:baseline}.ve-ap h3{font-size:clamp(22px,1.800vw,27px);line-height:1.18;font-weight:800;letter-spacing:-.012em}.page .ve-ap p{font-size:18px;line-height:1.48;color:var(--encre);max-width:46em}
@media (max-width:900px){
.ve-e>h2{font-size:calc(33px*var(--ech,1))}.page .ve-ets{display:block;margin-top:34px;position:relative;counter-reset:ve}.ve-ets>li:not(.ve-esl){position:relative;padding:0 0 28px 66px;counter-increment:ve;min-height:96px}
.ve-ets>li:not(.ve-esl)::before{content:counter(ve);position:absolute;left:0;top:0;width:46px;height:62px;background:linear-gradient(var(--encre),var(--encre)) 0 100%/100% 7px no-repeat,linear-gradient(var(--detail),var(--detail)) 0 0/100% 55px no-repeat;clip-path:polygon(39% 0,61% 0,86% 88%,100% 88%,100% 100%,0 100%,0 88%,14% 88%);display:grid;place-items:end center;padding-bottom:12px;box-sizing:border-box;font-weight:800;font-size:19px;line-height:1}
.ve-ets>li:not(.ve-esl):not(:nth-last-child(2))::after{content:"";position:absolute;left:21px;top:66px;bottom:5px;width:0;border-left:5px dotted var(--mi)}
.ve-ets h3{font-size:22px}.page .ve-ets p{font-size:18px}
.ve-esa{display:none}.ve-esb{overflow:hidden;margin:6px calc(var(--marge)*-1) 0!important;height:226px;position:relative}.ve-esb .ve-sl{position:absolute;right:0;bottom:-6px;width:1000px;max-width:none}
.ve-ap{grid-template-columns:minmax(0,1fr);padding:20px 20px 22px;margin-top:26px}
}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.ve-ets{view-timeline:--ve-sl block}.ve-slv{animation:ve-slal linear both;animation-timeline:--ve-sl;animation-range:entry 30% cover 78%}
.ve-slv .ve-ro{animation:ve-rouli2 linear both;animation-timeline:--ve-sl;animation-range:entry 30% cover 78%}
${images('.ve-slv', 'linear both;animation-timeline:--ve-sl;animation-range:entry 30% cover 78%;animation-iteration-count:7')}
@media (max-width:900px){.ve-esb{view-timeline:--ve-sm block}.ve-slv,.ve-slv .ve-ro,.ve-slv .ve-f{animation-timeline:--ve-sm!important;animation-range:cover -86% cover 74%!important}}
}}
`;
