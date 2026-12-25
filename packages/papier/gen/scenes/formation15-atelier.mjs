import { teinte } from '../../kit-v15/teintes.mjs'; import { lien as leLien } from '../../kit-v15/blocs.mjs'; import { riche } from '../../kit-v15/textes.mjs'; import { paras, texteDe } from './formation15-outils.mjs';
import { F, T, roue, petiteRoue } from './formation15-gens.mjs';
const lien = (l) => (l ? leLien(riche(l[0]), riche(l[1], true)) : '');
const etabli = `<svg class="ve-et" viewBox="0 0 1440 300" preserveAspectRatio="xMinYMax slice" aria-hidden="true" focusable="false"><g transform="translate(388 0)">${T('n', 'M-26 170L-10 92M26 170L10 92', 9)}${roue(0, 88, 84, { k: 7, clair: 'p' })}</g>
<g transform="translate(520 170)">${T('b76', 'M20 -40L6 -118', 8)}${F('b76', 'M-8 -140C-8 -124 20 -124 20 -140L12 -138V-128H0V-138Z')}${T('de', 'M44 -40L54 -96', 13)}${T('n', 'M54 -96L60 -132', 5)}${T('b52', 'M32 -40V-104', 15)}${T('n', 'M32 -104V-138', 5)}${F('n', 'M-2 -56H70L64 0H4Z')}${F('b52', 'M-2 -56H70L69 -44H-1Z')}</g>
<g transform="translate(700 170)">${F('b76', 'M0 0C0 -34 10 -52 30 -56H44C62 -52 72 -34 72 0Z')}${T('n', 'M44 -56L78 -100', 5)}${F('n', 'M28 -66H46V-54H28Z')}${F('b90', 'M10 -6C10 -30 16 -42 28 -46C20 -30 20 -20 20 -6Z')}</g>
${petiteRoue(866, 148, 22, 0)}${petiteRoue(908, 150, 20, 0)}
${F('g1', 'M-2000 170H4000V196H-2000Z')}${F('g2', 'M-2000 196H4000V300H-2000Z')}<g class="ve-ti">${T('g1', 'M250 218H590V282H250ZM640 218H980V282H640ZM1030 218H1370V282H1030Z', 4)}${F('b76', 'M398 240H442V250H398ZM788 240H832V250H788ZM1178 240H1222V250H1178Z')}</g></svg>`;
export const atelier = ({ s, suite = '' }) => `<section class="s s-teinte claire ve-w" id="${s.id}" aria-labelledby="t-${s.id}" style="${teinte('conseil', 'jour')}"><div class="ve-wg"><div class="ve-wt"><h2 class="titre" id="t-${s.id}">${riche(s.h2)}</h2>${s.conseil ? `<blockquote><p>${riche(s.conseil.texte)}</p></blockquote><p class="ve-wn">${riche(s.conseil.nom || '')}${s.conseil.lien ? `<br>${lien(s.conseil.lien)}` : ''}</p>` : ''}</div>
<ul class="ve-ca" data-visuel>${s.liste.map((x, i) => `<li><span class="ve-cl" style="--i:${i}"><img src="${x.img}" alt="${x.alt || ''}" width="1440" height="900" loading="lazy"></span><div><h3>${riche(x.t)}</h3><p>${riche(x.d)}</p>${x.lien ? `<p>${lien(x.lien)}</p>` : ''}</div></li>`).join('')}</ul></div>
<div class="ve-wb"${s.conseil?.photo ? '' : ' data-seul'}>${s.photo ? `<img class="ve-bu" src="${s.photo}" alt="Simon Beros, ingénieur en systèmes IA" width="500" height="500" loading="lazy">` : ''}${etabli}</div>
${suite ? `<div class="ve-wp">${paras(suite)}</div>` : ''}</section>`;
export const cssAtelier = `
.page .ve-w{overflow:clip;background:var(--h1);padding-bottom:0;--y:max(.8px,min(1px,.0695vw))}
.ve-wg{display:grid;grid-template-columns:minmax(0,39fr) minmax(0,61fr);gap:clamp(30px,5vw,76px);align-items:start}
.ve-wt h2{font-size:calc(clamp(33px,3.4vw,55px)*var(--ech,1))}.ve-wt blockquote{margin:26px 0 0;padding:0}.page .ve-wt blockquote p{font-size:clamp(23px,2vw,30px);line-height:1.24;font-weight:750;color:var(--encre);letter-spacing:-.012em;text-wrap:balance}.ve-wt blockquote p::before{content:"«\\00a0"}.ve-wt blockquote p::after{content:"\\00a0»"}.page .ve-wn{margin-top:12px;font-size:17px;color:var(--encre);line-height:1.7}
.ve-ca{list-style:none;margin:0;padding:18px 0 0;display:grid;gap:34px}.ve-ca li{display:grid;grid-template-columns:minmax(0,56fr) minmax(0,44fr);gap:28px;align-items:start}
.ve-cl{position:relative;display:block;padding:9px 9px 9px;background:var(--papier);transform-origin:50% -34px;box-shadow:-9px 11px 0 var(--loin)}.ve-cl img{display:block;width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;object-position:50% 0}
.ve-cl::before{content:"";position:absolute;left:50%;bottom:100%;width:min(210px,56%);height:34px;translate:-50% 0;background:var(--encre);clip-path:polygon(50% 0,100% 100%,98% 100%,50% 7%,2% 100%,0 100%)}.ve-cl::after{content:"";position:absolute;left:50%;bottom:calc(100% + 28px);width:13px;height:13px;margin-left:-6.500px;border-radius:50%;background:var(--encre)}
.ve-ca h3{font-size:26px;font-weight:800;letter-spacing:-.015em;margin-bottom:6px}.page .ve-ca p{font-size:17px;line-height:1.46;color:var(--encre)}.ve-ca p+p{margin-top:9px}
.ve-wb{position:relative;margin:calc(-144*var(--y)) calc(var(--marge)*-1) 0;height:calc(396*var(--y));pointer-events:none}.ve-bu{position:absolute;left:calc(var(--marge) - 26px);bottom:calc(105*var(--y));width:calc(330*var(--y));height:auto;display:block}
.ve-et{position:absolute;left:0;bottom:0;width:100%;height:calc(300*var(--y));overflow:visible}
/* grand ecran : l'etabli ne grandit plus, il suit la colonne ; sinon la roue passe devant le visage */@media (min-width:1441px){.ve-et{left:calc(var(--marge) - 64px);width:1440px}}
.ve-wp{position:relative;margin:0 calc(var(--marge)*-1);padding:clamp(30px,4.500vh,46px) var(--marge) clamp(44px,7vh,70px);background:var(--papier)}.page .ve-wp p{max-width:58em;font-size:19px;line-height:1.5;color:var(--encre)}
@media (max-width:900px){
.ve-w{display:flex;flex-direction:column}.ve-ti{translate:-176px 0}.ve-wg{display:contents}.ve-wt{order:0}.ve-wt h2{font-size:calc(33px*var(--ech,1))}.page .ve-wt blockquote p{font-size:25px}.ve-wt blockquote{margin-top:20px}
.ve-wb{order:1;margin-top:10px;height:calc(420*var(--y))}.ve-bu{left:var(--marge);width:calc(330*var(--y))}.ve-et{height:calc(300*var(--y))}
.ve-ca{order:2;margin:0 calc(var(--marge)*-1);padding:62px var(--marge) 34px;background:var(--h2);gap:62px}.ve-ca li{grid-template-columns:minmax(0,1fr);gap:20px}.page .ve-ca p{font-size:18px}.ve-wp{order:3;padding-block:30px 48px}.page .ve-wp p{font-size:18px}
}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.ve-cl{animation:ve-pend linear both;animation-timeline:view(block);animation-range:entry 10% cover 52%}@keyframes ve-pend{0%{rotate:calc(9deg - var(--i)*18deg)}30%{rotate:calc(-5deg + var(--i)*10deg)}55%{rotate:calc(2.600deg - var(--i)*5.200deg)}78%{rotate:calc(-1.200deg + var(--i)*2.400deg)}100%{rotate:0deg}}
.ve-et .ve-ro{animation:ve-libre2 linear both;animation-timeline:view(block);animation-range:cover}@keyframes ve-libre2{from{rotate:-720deg}to{rotate:0deg}}
}}
`;
