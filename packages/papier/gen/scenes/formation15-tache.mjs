import { teinte } from '../../kit-v15/teintes.mjs'; import { riche } from '../../kit-v15/textes.mjs'; import { btns, entier } from './formation15-outils.mjs';
import { F, T, n, GENS, cycliste, court, debout } from './formation15-gens.mjs'; import { ombre, paves, tuiles, briques } from './formation15-cour.mjs'; import { poussee, images } from './formation15-ouverture.mjs'; import { rueOuverte } from './formation15-niveaux.mjs';

const elle = (o = {}) => cycliste(GENS.elle, { air: 'souris', ...o });
const suit = { p: 15, ma: { m: [66, -156], genre: 'ouverte', a: 6 }, mr: { m: [-34, -168], genre: 'poing', a: 40 } };
const reste = debout(GENS.lui, { b: [0, -140], p: 3, tour: -4, air: 'souris', pa: [26, 0], pr: [-24, 0], ma: { m: [66, -262], genre: 'ouverte', a: -52, cote: 1 }, mr: { m: [-36, -148], genre: 'poing', a: 100 } });
export const passages = {
  un: () => `${ombre(-40, 2, 210, 11)}${poussee({ plaque: 2 })}`,
  deux: () => `${ombre(-40, 2, 210, 11)}<g transform="translate(-142 0)">${court(GENS.lui, suit)}</g>${elle({ velo: { plaque: 3 } })}`,
  file: () => `${ombre(-14, 2, 176, 9)}${elle({ velo: { plaque: 4 } })}`,
  court: () => `${ombre(-10, 2, 84, 9)}${court(GENS.lui, suit)}`,
  reste: () => `${ombre(-8, 2, 84, 9)}${reste}`,
  retour: () => `<g transform="scale(-1 1)">${ombre(-40, 2, 210, 9)}<g transform="translate(-210 0)">${court(GENS.lui, { p: 13, ma: { m: [44, -196], genre: 'poing', a: -50 }, mr: { m: [-30, -168], genre: 'poing', a: 40 } })}</g>${elle()}</g>`,
};
export const decor = () => `${F('h3', 'M300 100H1700V500H300Z')}${F('h1', 'M300 218V176H620L690 146L760 176H900V218ZM980 218V182H1090L1150 158L1210 182H1700V218Z')}${F('ch', 'M300 214H1700V500H300Z')}${F('c1', 'M300 486H1700V500H300Z')}${F('b45', 'M300 206H1700V218H300Z')}${tuiles(290, 1700, 204, 'b52')}${briques(690, 300, [[0, 0], [52, 0, 60], [-26, 20, 60], [42, 20], [96, 20, 34]])}${F('h2', 'M300 500H1700V960H300Z')}${F('fo', 'M300 500H1700V552H300Z')}<g transform="translate(1110 506) scale(.72)">${rueOuverte('ve-rug')}</g>${F('de', 'M1128 506H1700V548H1088Z')}${paves({ de: 566, a: 925, x0: 440, x1: 1520, fin: .5 })}`;
const scene = () => `<svg class="ve-sc" viewBox="540 190 900 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${decor()}
<g class="ve-re ve-re1"><g transform="translate(0 526) scale(.44)">${passages.retour()}</g></g>
<g class="ve-re ve-re2"><g transform="translate(0 526) scale(.44)">${passages.retour()}</g></g>
<g class="ve-pa ve-pa3 ve-file">${passages.file()}</g>
<g class="ve-pa ve-pa1"><g transform="translate(0 806) scale(1.12)">${passages.un()}</g></g>
<g class="ve-pa ve-pa2"><g transform="translate(0 806) scale(1.12)">${passages.deux()}</g></g>
<g class="ve-pa ve-pa3 ve-lc"><g transform="translate(0 806) scale(1.12)">${passages.court()}</g></g>
<g class="ve-pa ve-lr" transform="translate(800 806) scale(1.12)">${passages.reste()}</g></svg>`;
const CL = ['b52', 'vi', 'b76'], classeur = (x, y, h, c) => `${F(c, `M${x} ${y - h}h27v${h}h-27Z`)}${F('p', `M${x + 5} ${y - h + 12}h17v26h-17Z`)}${F('om', `M${x} ${y - h}h6v${h}h-6Z`)}<circle class="ve-n" cx="${x + 13.5}" cy="${y - 17}" r="5"/>`;
export const marche = (k) => `<svg class="ve-ma" viewBox="0 0 150 128" aria-hidden="true" focusable="false">${F('mi', `M0 ${128 - k * 12}H150V128H0Z`)}${F('so', `M0 ${128 - k * 12}H150v6H0Z`)}${[...Array(Math.min(k, 4))].map((_, i) => classeur(12 + i * 31, 128 - k * 12, 78 + (i * 7) % 12, CL[i % 3])).join('')}</svg>`;

const corps = (d) => { const l = d.split('\n'), ch = l.map((x) => /^\*\*(.+?)\s*:\*\*\s*(.*)$/.exec(x)); return `${ch.some(Boolean) ? `<dl class="ve-plq">${ch.filter(Boolean).map((m) => `<div><dt>${riche(m[1])}</dt><dd>${riche(m[2])}</dd></div>`).join('')}</dl>` : ''}${l.filter((_, i) => !ch[i]).map((x) => `<p>${riche(x)}</p>`).join('')}`; };
export const tache = ({ s, talon }) => `<section class="s sombre ve-g" id="${s.id}" aria-labelledby="t-${s.id}" style="${teinte('conseil', 'nuit')}"><div class="ve-gc" style="timeline-scope:--ve-a1,--ve-a2,--ve-a3"><div class="ve-gt"><h2 class="titre" id="t-${s.id}">${entier(riche(s.h2))}</h2>${s.intro ? `<p class="ve-gi">${riche(s.intro)}</p>` : ''}</div>
<div class="ve-gs" data-visuel><div class="ve-cadre" style="${teinte('conseil', 'jour')}">${scene()}</div></div>
<div class="ve-ga">${s.liste.map((x, i) => `<article class="ve-ar ve-ar${i + 1}">${marche(i + 1)}<p class="ve-ph">${riche(x.phase || '')}</p><h3>${riche(x.t)}</h3>${corps(x.d)}</article>`).join('')}${talon ? `<div class="ve-gb"><p>${riche(talon.titre)}</p><div class="ctas">${btns(talon.boutons)}</div>${talon.mot ? `<p>${riche(talon.mot)}</p>` : ''}</div>` : ''}</div></div></section>`;

export const cssTache = `
.page .ve-g{padding:0;background:var(--fond);overflow:clip}
.ve-gc{display:grid;grid-template-columns:minmax(0,42.500fr) minmax(0,57.500fr);grid-template-rows:auto 1fr;column-gap:clamp(28px,4vw,72px);padding-left:var(--marge)}
.ve-gt{padding-top:clamp(72px,13vh,130px)}.ve-gt h2{font-size:calc(clamp(33px,3.55vw,58px)*var(--ech,1));margin-right:-44px}.page .ve-gi{margin-top:18px;font-size:20px;color:var(--clair);font-weight:600}
.ve-gs{grid-column:2;grid-row:1/3}.ve-cadre{position:sticky;top:0;height:100vh;height:100svh;overflow:clip;border-radius:min(42vh,36vw) 0 0 0;margin-top:84px;margin-bottom:0;height:calc(100svh - 84px);background:var(--h2);box-shadow:-14px 0 0 0 var(--g-pierre)}
.ve-g{--g-pierre:#0000}.ve-gs{--g-pierre:var(--bord)}
.ve-cadre{top:84px}
.ve-sc{display:block;width:100%;height:100%}
.ve-ga{grid-column:1}.ve-ar{position:relative;display:flex;flex-direction:column;justify-content:center;min-height:min(86svh,820px);padding:28px 0}.ve-ar1{view-timeline:--ve-a1 block}.ve-ar2{view-timeline:--ve-a2 block}.ve-ar3{view-timeline:--ve-a3 block}
.ve-ma{width:204px;height:174px;margin-bottom:20px;overflow:visible}
.page .ve-ph{color:var(--lum);font-weight:750;font-size:18px}.ve-ar h3{font-size:clamp(36px,4vw,62px);line-height:1.05;font-weight:800;letter-spacing:-.02em;margin:2px 0 16px}.page .ve-ar p:not(.ve-ph){font-size:clamp(18px,1.450vw,21px);line-height:1.5;color:var(--papier);max-width:29em;margin-top:14px}
.ve-plq{margin:0;background:var(--papier);color:var(--encre);border:5px solid var(--nuit);border-radius:9px;padding:4px 20px;max-width:560px;box-shadow:-9px 10px 0 var(--sol-s)}.ve-plq div{padding:11px 0;border-bottom:2px solid var(--b90)}.ve-plq div:last-child{border:0}.ve-plq dt{font-weight:800;font-size:16px;color:var(--b45)}.ve-plq dd{margin:1px 0 0;font-size:18px;line-height:1.38}
.ve-gb{padding:0 0 clamp(64px,11vh,110px);max-width:34em}.page .ve-gb p{color:var(--t);font-size:19px;line-height:1.45;margin:0 0 16px}
/* un groupe se cache par son opacité : ses images de jambes ont leur propre « visibility », qui percerait un « visibility:hidden » */
.ve-pa,.ve-re{opacity:0}.ve-file,.ve-lr{opacity:1}.ve-file{transform:translate(1187px,556px) scale(.5)}
@media (max-width:900px){
.ve-gc{display:block;padding:0}.ve-gt{padding:60px var(--marge) 22px}.ve-gt h2{margin-right:0;font-size:calc(min(32px,8.100vw)*var(--ech,1))}
.ve-gs{position:sticky;top:55px;z-index:2}.ve-cadre{position:relative;top:0;margin:0;height:min(40svh,312px);border-radius:0;box-shadow:0 8px 0 var(--g-pierre)}
.ve-ga{padding:0 var(--marge)}.ve-ar{min-height:min(54svh,500px);padding:32px 0 26px;justify-content:flex-start}.ve-ma{position:absolute;right:0;top:26px;width:96px;height:82px}.ve-ar h3{font-size:33px;margin-bottom:12px}.page .ve-ar p:not(.ve-ph){font-size:18px}.ve-plq{padding:2px 16px}.ve-plq dd{font-size:18px}
}
@media (min-width:600px) and (max-width:900px){.ve-cadre{height:min(46svh,62vw)}}
/* dans un cadre plus haut que tout écran rien ne défile : la scène ne grandit pas avec lui, elle se pose à côté du titre, et les trois tâches se lisent de front, une marche plus haut chaque fois */
@media (min-height:1601px){.ve-ar{min-height:0}
@media (min-width:901px){.ve-gc{grid-template-rows:auto auto}.ve-gs{grid-row:1}.ve-cadre{position:relative;top:0;height:680px}.ve-gt{align-self:center;padding-block:84px 0}
.ve-ga{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:auto 1fr;column-gap:clamp(28px,4vw,64px);padding:0 var(--marge) 72px 0}.ve-ar{justify-content:flex-start;padding:64px 0 0}.ve-ar1{grid-row:1/3}.ve-gb{grid-column:2/-1;align-self:end;padding:36px 0 0}}}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.ve-pa1{animation:ve-t1 linear both;animation-timeline:--ve-a1;animation-range:cover 26% cover 69%}@keyframes ve-t1{0%{opacity:1;transform:translateX(800px)}79%{transform:translateX(1000px)}99.9%{opacity:1;transform:translateX(1720px)}100%{opacity:0;transform:translateX(1720px)}}
.ve-pa2{animation:ve-t2 linear both;animation-timeline:--ve-a2;animation-range:cover 28% cover 69%}@keyframes ve-t2{24%{transform:translateX(860px)}78%{transform:translateX(1000px)}0%{opacity:0;transform:translateX(330px)}.1%{opacity:1;transform:translateX(330px)}99.9%{opacity:1;transform:translateX(1720px)}100%{opacity:0;transform:translateX(1720px)}}
.ve-re{animation:ve-t0 linear both;animation-range:cover 20% cover 29%}.ve-re1{animation-timeline:--ve-a2}.ve-re2{animation-timeline:--ve-a3}@keyframes ve-t0{0%{opacity:0;transform:translateX(1580px)}.1%{opacity:1;transform:translateX(1580px)}99.9%{opacity:1;transform:translateX(430px)}100%{opacity:0;transform:translateX(430px)}}
.ve-file{animation:ve-t3 linear both;animation-timeline:--ve-a3;animation-range:cover 28% cover 62%}@keyframes ve-t3{0%{opacity:0;transform:translate(380px,806px) scale(1.12)}.1%{opacity:1;transform:translate(380px,806px) scale(1.12)}38%{transform:translate(880px,800px) scale(1.1)}100%{opacity:1;transform:translate(1187px,556px) scale(.5)}}
.ve-lc{animation:ve-t4 linear both;animation-timeline:--ve-a3;animation-range:cover 28% cover 62%}@keyframes ve-t4{0%{opacity:0;transform:translateX(230px)}.1%{opacity:1;transform:translateX(230px)}38%{transform:translateX(700px)}55.9%{opacity:1;transform:translateX(800px)}56%,100%{opacity:0;transform:translateX(800px)}}
.ve-lr{animation:ve-t5 steps(1) both;animation-timeline:--ve-a3;animation-range:cover 28% cover 62%}@keyframes ve-t5{0%{opacity:0}56%,100%{opacity:1}}
${['ve-pa1', '--ve-a1', 'cover 26% cover 69%', 4, 3, -1500, 've-pa2', '--ve-a2', 'cover 28% cover 69%', 5, 6, 0].reduce((s, _, i, a) => (i % 6 ? s : s + `.${a[i]} .ve-ro{animation:ve-tr linear both;animation-timeline:${a[i + 1]};animation-range:${a[i + 2]}}.${a[i]} .ve-cy .ve-f{animation-iteration-count:${a[i + 4]}!important}${images(`.${a[i]}`, `linear both;animation-timeline:${a[i + 1]};animation-range:${a[i + 2]};animation-iteration-count:${a[i + 3]}`)}`), '')}
.ve-file .ve-ro{animation:ve-tr linear both;animation-timeline:--ve-a3;animation-range:cover 28% cover 62%}.ve-re .ve-ro{animation:ve-tr linear both;animation-range:cover 20% cover 29%}.ve-re1 .ve-ro{animation-timeline:--ve-a2}.ve-re2 .ve-ro{animation-timeline:--ve-a3}@keyframes ve-tr{to{rotate:900deg}}
${images('.ve-file', 'linear both;animation-timeline:--ve-a3;animation-range:cover 28% cover 62%;animation-iteration-count:4')}${images('.ve-lc', 'linear both;animation-timeline:--ve-a3;animation-range:cover 28% cover 62%;animation-iteration-count:5')}
@media (max-width:900px){.ve-pa1,.ve-pa1 :is(.ve-f,.ve-ro){animation-range:cover 23% cover 64%!important}.ve-pa2,.ve-pa2 :is(.ve-f,.ve-ro){animation-range:cover 28% cover 57%!important}.ve-re,.ve-re :is(.ve-f,.ve-ro){animation-range:cover 20% cover 28%!important}:is(.ve-file,.ve-lc,.ve-lr),:is(.ve-file,.ve-lc) :is(.ve-f,.ve-ro){animation-range:cover 26% cover 55%!important}}
${images('.ve-re1', 'linear both;animation-timeline:--ve-a2;animation-range:cover 20% cover 29%;animation-iteration-count:5')}${images('.ve-re2', 'linear both;animation-timeline:--ve-a3;animation-range:cover 20% cover 29%;animation-iteration-count:5')}
}}
`;
