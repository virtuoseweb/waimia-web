import { teinte } from '../../kit-v15/teintes.mjs'; import { nu } from '../../kit-v15/textes.mjs';
import { coupe, enLignes, chasse, net, n } from './outil15-plomb.mjs'; import { compositrice } from './outil15-buste.mjs';

export const meuble = (x = 0) => `<g class="ov-meuble" transform="translate(${x} 0)"><path class="a" d="M1392 236H1900V560H1392Z"/>${[0, 1, 2, 3, 4].map((i) => `<path class="b" d="M1404 ${254 + i * 62}H1890V${302 + i * 62}H1404Z"/><path class="c" d="M1440 ${272 + i * 62}H1486V${284 + i * 62}H1440Z"/>`).join('')}<path class="d" d="M1384 224H1900V240H1384Z"/></g>`;
const mur = () => `<svg class="ov-mur" viewBox="0 0 1440 560" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false"><g class="ov-lum"><circle class="h1" cx="1290" cy="140" r="470"/><circle class="h2" cx="1290" cy="140" r="330"/><circle class="h3" cx="1290" cy="140" r="200"/></g>
${meuble()}</svg>`;
export const lampe = () => `<svg class="ov-lampe" viewBox="0 0 200 150" aria-hidden="true" focusable="false"><path class="f" d="M100 -400V40"/><path class="a" d="M88 34H112V52H88Z"/><path class="j" d="M70 110A30 26 0 0 0 130 110Z"/><path class="b" d="M100 46C52 46 18 74 10 112H190C182 74 148 46 100 46Z"/><path class="c" d="M100 46C74 46 58 74 54 112H10C18 74 52 46 100 46Z"/></svg>`;

export const acces = (s) => (s?.length ? `<nav class="ov-acces" aria-label="Sur cette page"><ul>${s.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></nav>` : '');

export function ouvre(m) {
  const jour = teinte(m.nom || 'conseil', 'jour'), t = net(m.h1), simple = !/<|&(?!nbsp|amp)/.test(m.h1);
  const k = t.length > 34 || chasse(t) > 15 ? 2 : 1, B = coupe(t, k), T3 = coupe(t, 3), T4 = coupe(t, 4), T5 = coupe(t, 5);
  const au = (c, l) => Math.min(44, 346 / c[1], 178 / l), M = [[T3, 3], [T4, 4], [T5, 5]].map(([c, l]) => [c, au(c, l)]).sort((a, b) => b[1] - a[1])[0];
  const tB = Math.min(k > 1 ? 63 : 92, 900 / B[1]), P = compositrice({ main: [1094, 642], r: 7, y1: 588 });
  const entete = m.entete.replace('class="entete sur-hero', 'class="entete sur-hero sur-clair');
  const heros = `${entete}<section class="heros claire ol ov" id="heros" data-l="3" style="${jour};--t1:${n(tB)};--t1m:${n(M[1] / 3.9)}">${mur()}${lampe()}
<div class="ov-qui" data-visuel>${P.corps}</div>
<div class="heros-texte texte-haut ov-tx" id="contenu" tabindex="-1"><div class="ov-t">${m.fil}<h1 class="titre">${simple ? enLignes(B[0], M[0][0]) : m.h1}</h1>${m.lede ? `<p class="lede">${m.lede}</p>` : ''}<div class="ov-ag">${m.ctas ? `<div class="ctas">${m.ctas}</div>` : ''}${m.qui || ''}</div></div></div>
<div class="ov-bord">${acces(m.source?.sommaire)}</div><div class="ov-qui ov-bras">${P.bras}</div></section>`;
  return { heros, direct: '', signets: false, affiche: false, css: '', script: '' };
}
ouvre.h = () => [820, 620];

export const cssOuverture = `
.page .ov{z-index:6;overflow:visible;display:grid;grid-template-columns:minmax(0,1fr);--u:min(100vw/1440,100svh/900,1.220px);--dq:min(calc(var(--marge) + 107*var(--u)),calc(100vw - var(--marge) - 1205*var(--u)));background:none}.ov::before{content:"";position:absolute;inset:0;z-index:-3;background:var(--fond)}
.ov-mur{position:absolute;z-index:-2;right:0;bottom:0;width:max(100%,calc(1440*var(--u)));height:100%;overflow:hidden}.ov-lum .h1{fill:var(--h1)}.ov-lum .h2{fill:var(--h2)}.ov-lum .h3{fill:var(--h3)}
.ov-meuble .a{fill:var(--mi)}.ov-meuble .b{fill:var(--loin)}.ov-meuble .c{fill:var(--sol-s)}.ov-meuble .d{fill:var(--sol-s)}
.ov-lampe{position:absolute;z-index:-1;right:calc(var(--dq,0px) - 121*var(--u));top:calc(44*var(--u));width:calc(200*var(--u));height:auto;overflow:visible}.ov-lampe .f{stroke:var(--nuit);stroke-width:4}.ov-lampe .a{fill:var(--nuit)}.ov-lampe .b{fill:var(--champ)}.ov-lampe .c{fill:var(--b45)}.ov-lampe .j{fill:var(--lum)}
.page .ov{min-height:calc(570*var(--u) - 2px);grid-template-rows:1fr auto}.page .ov-tx{display:block;max-width:none;padding:calc(62px + 6*var(--u)) var(--marge) calc(20*var(--u))}.ov-t{display:grid;justify-items:start;width:min(100%,calc(930*var(--u) + (100vw - 1440*var(--u))*.25))}.page .ov .fil{margin:0 0 calc(2*var(--u))}.page .ov .fil a{min-width:44px}.page .ov .heros-texte>*,.page .ov .ov-t>*{--t:var(--encre);--t2:var(--encre-2);--t-hero:var(--encre);--t-hero-2:var(--encre-2);color:var(--encre)}.page .ov .ctas .btn-2{color:var(--encre)!important}
.page .ov h1{font-size:calc(var(--t1)*var(--u));line-height:1.02;letter-spacing:-.024em;margin:0}.page .ov .lede{max-width:min(100%,calc(770*var(--u) + 40px));font-size:max(17px,calc(20*var(--u)));line-height:1.46;margin-top:calc(14*var(--u))!important;color:var(--encre)}.ov .lede-2{display:block;margin-top:.55em;color:var(--encre-2);font-size:max(16px,.92em)}
.ov-ag{display:flex;align-items:center;gap:10px 18px;margin-top:calc(18*var(--u));width:max-content;max-width:calc(100vw - var(--marge) - var(--dq) - 326*var(--u))}.page .ov .ctas{margin:0;flex:none;flex-wrap:nowrap}.page .ov .qui{margin:0!important;max-width:20em;font-size:16px;line-height:1.35}.ov .qui .qt{text-wrap:balance}
.ov-bord{position:relative;z-index:1;height:calc(46*var(--u));min-height:44px;background:linear-gradient(var(--bois-c) 0 5px,var(--bois) 0 calc(100% - 5px),var(--bois-f) 0);box-shadow:0 0 0 1px var(--bois-f)}
.ov-acces{height:100%;padding-left:var(--marge)}.ov-acces ul{display:flex;height:100%;list-style:none;margin:0 0 0 -18px;padding:0}.ov-acces li{display:flex;border-right:2px solid var(--bois-f)}.ov-acces li:first-child{border-left:2px solid var(--bois-f)}.ov-acces a{display:flex;align-items:center;padding:0 18px;min-height:44px;font-weight:700;font-size:17px;line-height:1.1;color:var(--encre);text-decoration:none;white-space:nowrap}.ov-acces a:hover{background:var(--bois-c);text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:6px}.ov-acces a:focus-visible{outline:3px solid var(--encre);outline-offset:-5px}
.ov-qui{position:absolute;z-index:0;right:var(--dq);bottom:calc(max(44px,46*var(--u)));width:calc(365*var(--u));height:calc(468*var(--u));overflow:hidden;pointer-events:none}.page .ov-qui .ob{position:absolute;left:0;top:0;width:100%;max-width:none;height:auto;aspect-ratio:auto}.ov-bras{z-index:6;overflow:visible}
/* sous 1 240 px, l'en-tete replie ses liens : le fil de la lampe passe entre ses deux boutons */
@media (max-width:1240px) and (min-width:901px){.ov-acces a{padding:0 11px;font-size:16px}.ov-acces ul{margin-left:-11px}.ov>.ov-lampe{right:calc(var(--marge) + 87px - 100*var(--u))}}
@media (max-width:1240px) and (min-width:901px){.ov-ag{flex-wrap:wrap}.page .ov .qui{max-width:none;flex:1 1 100%}}
@media (max-width:900px){
.page .ov{--u:calc(100vw/390);min-height:0}.ov-mur{display:none}.ov-lampe,.ov-qui{display:none}
.page .ov-tx{padding:62px 20px 12px}.ov-t{width:100%}.page .ov .fil{margin:0}.ol .bo{display:none}.ol .bt{display:inline}
.page .ov h1{font-size:calc(var(--t1m)*1vw);line-height:1}.page .ov .lede{max-width:none;font-size:17px;line-height:1.4;margin-top:9px!important}.ov .lede-2{margin-top:.45em}
/* le bouton, puis la photo de Simon avec, a sa droite, l'appel et ce qu'il permet de trancher */
.ov-ag{display:grid;grid-template-columns:50px minmax(0,1fr);gap:0 13px;align-items:center;margin-top:13px;width:100%;max-width:none}.page .ov .ctas,.page .ov .qui{display:contents!important}.page .ov .ctas .btn{grid-column:1/-1;margin-bottom:8px;min-height:54px}.page .ov .ctas .btn-2{grid-column:2;grid-row:2;justify-self:start;margin:-6px 0 -9px;min-height:44px;padding:0;font-size:17px;box-shadow:none}.ov .qui img{grid-column:1;grid-row:2/4;width:50px;height:50px}.ov .qui .qt{grid-column:2;grid-row:3;font-size:16px;line-height:1.3;color:var(--encre)}
.ov-acces{padding-left:0;overflow-x:auto;scrollbar-width:none}.ov-acces ul{margin:0;width:max-content}.ov-acces a{padding:0 8px;font-size:16px;letter-spacing:-.02em}
}
/* un petit telephone, barres comprises : le bouton reste au-dessus du pli */
@media (max-width:900px) and (max-height:620px){.page .ov-tx{padding-top:58px}.page .ov h1{font-size:calc(var(--t1m)*.880vw)}.page .ov .lede{font-size:16px;line-height:1.34;margin-top:6px!important}.ov .lede-2{margin-top:.3em}.ov-ag{margin-top:9px}}
`;
