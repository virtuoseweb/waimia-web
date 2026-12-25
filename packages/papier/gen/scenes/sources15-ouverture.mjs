import { textes } from '../../kit-v15/textes.mjs'; import { teinte } from '../../kit-v15/teintes.mjs';
import { p, g, svg, fil, corde, noeud, bobine, punaise, rond } from './sources15-fil.mjs';
import { tambour, rapport, fenetre, BAS } from './sources15-objets.mjs';
import { elle, TIRE } from './sources15-gens.mjs';
const T = await textes('sources-methodologie'), H = T.heros;

export const lieu = ({ hz = 392, fx = 462, fl = 340, fh = 640, fb = 82, soleil = 0, nuage = 1, rang = 2 } = {}) => `${fenetre(fx, hz - fb - fh, fl, fh, { rang })}${nuage ? p('nu', `M${fx + fl - 158} ${hz - 236}a26 26 0 0 1 44 -22a34 34 0 0 1 62 8a22 22 0 0 1 8 40h-108a18 18 0 0 1 -6 -26Z`) : ''}${p('tab1', `M-3000 ${hz}H5000V${hz + 1400}H-3000Z`)}${p('tab2', `M-3000 ${hz - 5}H5000V${hz + 2}H-3000Z`)}${g(soleil, 0, p('sol', `M${fx + 96} ${hz + 14}H${fx + 224}L${fx + 92} ${hz + 210}H${fx - 92}ZM${fx + 258} ${hz + 14}H${fx + 386}L${fx + 304} ${hz + 210}H${fx + 120}Z`), { c: 'tf-rais' })}`;

const E = 1.12, X = 700, Y = 474, S = .6, RX = 872, RY = 46, BANDES = [[0, 246], [660, BAS]];
const CX = RX + 320 * S, CY = RY + (246 + 864 - 660) * S;
const PX = 850, PY = 268 + (PX - X - 14) / (CX - 40 - X - 14) * (CY - 268);
const mou = `M352 226C394 262 400 330 412 398C420 456 520 502 582 470C642 438 612 380 660 306C676 284 690 274 ${X + 20} 270`;
const temps = (o) => TIRE.map((t, i) => g(0, 0, elle({ ...o, ...t }), { c: `tf-t tf-t${i}` })).join('');
export const bureau = () => svg('0 0 1440 520', `${g(0, 0, lieu(), { c: 'tf-fond' })}
<g class="tf-vol">${g(RX, RY, rapport(BANDES), { e: S, c: 'tf-ra' })}</g>
${g(262, 206, tambour(), { c: 'tf-tam' })}
${fil(mou, { c: 'tf-mou' })}
${fil(`M${CX - 46} ${CY + 4}C${CX - 74} ${CY + 36} ${CX - 96} 404 ${CX - 60} 446C${CX - 30} 482 ${CX + 50} 496 ${CX + 62} 640`, { e: 8, o: 4 })}
<g class="tf-pend">${p('fic', `M${PX} ${PY - 5}V${PY + 60}`)}</g>${corde([X + 14, 268], [CX - 40, CY], 0, { c: 'tf-droit' })}<g class="tf-pend">${p('fic', `M${PX - 7} ${PY + 9}C${PX - 9} ${PY - 10} ${PX + 9} ${PY - 10} ${PX + 7} ${PY + 9}`)}</g>${fil(rond(CX, CY, 39), { e: 8, o: 3 })}${noeud(CX - 42, CY, { e: .84, a: -8 })}
${temps({ x: X, y: Y, e: E })}${g(38, 640, bobine(1), { e: 1.15, c: 'tf-av' })}`, 'tf-sb', ' preserveAspectRatio="xMidYMax meet"');

const Sm = .36, Mx = 194, My = 34, Bm = [[0, 236], [792, 932]], Cxm = Mx + 320 * Sm, Cym = My + (236 + 864 - 792) * Sm, em = .6;
export const telephone = () => svg('0 0 390 300', `${g(0, 0, lieu({ hz: 226, fx: 96, fl: 200, fh: 370, fb: 42, nuage: 0 }), { c: 'tf-fond' })}
<g class="tf-vol">${g(Mx, My, rapport(Bm, { epingle: [60] }), { e: Sm, c: 'tf-ra' })}</g>
${g(82, 160, tambour(), { e: .45, c: 'tf-tam' })}
${fil('M122 170C146 184 146 216 152 240C160 270 192 288 212 268C230 250 220 212 235 180', { e: 6, o: 3 })}
<g class="tf-tend">${corde([239, 178], [Cxm - 28, Cym + 6], 0, { e: 6 })}${fil(`M${Cxm + 12} ${Cym + 20}C${Cxm + 26} ${Cym + 36} ${Cxm + 30} ${Cym + 40} ${Cxm + 32} ${Cym + 72}`, { e: 5.5, o: 2 })}${fil(rond(Cxm, Cym, 24), { e: 5.5, o: 2 })}${noeud(Cxm - 28, Cym + 6, { e: .5, a: -40 })}</g>
${temps({ x: 229, y: 290, e: em })}`, 'tf-sm', ' preserveAspectRatio="xMidYMax meet"');

export const ouvre = Object.assign((m) => ({ signets: false, affiche: false, heros: `${m.entete}<section class="heros tf-h" id="heros" style="${teinte('bleu', 'jour')}"><div class="heros-texte texte-haut tf-ht" id="contenu" tabindex="-1">
<div class="tf-carton"><svg class="tf-epg" viewBox="-24 -20 48 48" ${'aria-hidden="true" focusable="false"'}>${punaise(0, 0)}</svg>${m.fil}<h1 class="titre">Sources et <span class="tf-h1b">méthodologie.</span></h1></div>
<div class="tf-sc" data-visuel><a class="tf-tirer" href="#suivre"><span>${H.sommaire[1][0]}</span></a>${bureau()}${telephone()}</div>
<div class="tf-rep"><p class="tf-lede">${H.reponse}</p><nav class="tf-som" data-sommaire aria-label="Sur cette page"><ul>${H.sommaire.map(([t, a]) => `<li><a href="${a}">${t}</a></li>`).join('')}</ul></nav><p class="tf-rev">${H.revision}</p></div>
</div></section>` }), { h: () => [0, 0] });

export const css = `
.page .entete{--ba5:1!important}
.tf-tab1{fill:var(--b64)}.tf-tab2{fill:var(--b90)}.tf-sol{fill:var(--cone);fill-opacity:.94}
.tf-h{min-height:0;display:block;padding:0;overflow:clip;isolation:isolate;background:var(--fond);color:var(--encre);--t:var(--encre);--t2:var(--encre);--anneau:var(--encre)}
.page .tf-ht{position:relative;max-width:none;margin:0;padding:calc(82px + clamp(6px,1.400vh,16px)) var(--marge) 0;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:clamp(30px,4.6vw,76px);grid-template-rows:auto minmax(0,1fr);min-height:max(100svh,640px);align-items:start}
/* la barre du haut est blanche sur bleu nuit. Tant qu'on n'a pas défilé, elle commence 13 px plus bas (9 au téléphone) ; dans un cadre très haut, ou sans défilement animé, elle n'a pas de fond du tout : la page pose le même bleu nuit derrière elle, jusqu'à son bord bas */
.tf-ht::before{content:"";position:absolute;z-index:3;inset:0 0 auto;height:69px;background:var(--sol)}
.tf-carton{position:relative;z-index:2;background:var(--papier);padding:clamp(8px,1.300vh,14px) clamp(28px,3vw,48px) clamp(18px,2.8vh,30px);box-shadow:-10px 12px 0 var(--mi)}.page .tf-carton .fil,.page .tf-carton .fil :is(a,span,b,li){color:var(--encre)}.tf-carton .fil{margin:0}
.tf-epg{position:absolute;width:48px;right:18px;top:-12px;overflow:visible}
.page .tf-h h1{font-size:clamp(50px,min(6.500vw,10.8vh),100px)!important;line-height:.9;letter-spacing:-.045em;white-space:nowrap;color:var(--encre);margin:0;padding:0}.tf-h1b{display:block}
.tf-rep{position:relative;z-index:2;grid-column:2;grid-row:1;max-width:620px;padding-bottom:14px}.page .tf-lede{font-size:clamp(18px,min(1.440vw,2.4vh),23px);line-height:1.4;color:var(--encre);max-width:none;text-wrap:pretty;font-weight:500}
.tf-som{margin-top:clamp(8px,1.500vh,16px)}.tf-som ul{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:0 26px}.tf-som a{display:inline-flex;align-items:center;min-height:44px;font-weight:700;font-size:18px;color:var(--encre);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px;text-decoration-color:var(--lien)}.tf-som a:is(:hover,:focus-visible){text-decoration-thickness:5px}
.page .tf-rev{font-size:16px;color:var(--encre);margin-top:4px;max-width:none}
.tf-sc{grid-column:1/-1;grid-row:2;align-self:stretch;position:relative;z-index:1;margin-inline:calc(-1*var(--marge));container-type:size;min-height:250px}
.tf-sb,.tf-sm{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.tf-sm{display:none}
/* l'étiquette pendue au fil : la seule chose à toucher dans la scène */
.tf-tirer{--u:min(100cqw/1440,100cqh/520);position:absolute;z-index:3;left:calc(50cqw + 130*var(--u));bottom:calc(172*var(--u));translate:-50% calc(100% + var(--k,0)*var(--u));display:grid;place-items:center;min-height:48px;padding:0 calc(16px + 6*var(--u));background:var(--btn);color:var(--btnt)!important;font-weight:800;font-size:clamp(16px,calc(19*var(--u)),24px);text-decoration:none;white-space:nowrap;box-shadow:-5px 6px 0 var(--nuit);transform-origin:50% -20px;transition:rotate .25s}
.tf-fic{fill:none;stroke:var(--nuit);stroke-width:4;stroke-linecap:round}.tf-pend{transform:translateY(calc(var(--k,0)*1px))}
.tf-t0,.tf-t1,[data-pose]>.tf-t2{visibility:hidden}[data-pose="0"]>.tf-t0,[data-pose="1"]>.tf-t1{visibility:visible}
.tf-sb>.tf-ra{transform-box:fill-box}.tf-vol{transform:rotate(calc(var(--k,0)*.028deg));transform-origin:1396px 24px}.tf-sm .tf-vol{transform:rotate(calc(var(--k,0)*.07deg));transform-origin:215px 21px}
@media (min-height:1601px){.page .tf-ht{min-height:900px}}
@media (max-width:900px){.tf-ht::before{height:65px}.page .tf-ht{display:flex;flex-direction:column;align-items:stretch;min-height:0;padding:calc(74px + 6px) var(--marge) 30px}.tf-carton{padding:0 16px 14px;box-shadow:-7px 8px 0 var(--mi)}.page .tf-h h1{font-size:clamp(34px,11.600vw,92px)!important}.tf-epg{right:8px;width:40px}
.tf-sc{height:clamp(236px,70vw,600px);min-height:0;clip-path:inset(-900px -100vw 0)}
/* le chant de la table, sous la scène */
.tf-h .tf-sc{clip-path:inset(-900px -100vw -18px)}.tf-h .tf-sc::after{content:"";position:absolute;z-index:2;inset:100% -100vw auto;height:10px;background:var(--c3);box-shadow:0 9px 0 var(--mi)}.tf-sb{display:none}.tf-sm{display:block}.tf-tirer{--u:min(100cqw/390,100cqh/300);left:calc(50cqw + 82*var(--u));bottom:auto;top:calc(100% - 96*var(--u));translate:0 calc(var(--k,0)*.4*var(--u));font-size:16px;line-height:1.150;min-height:56px;width:calc(108*var(--u));padding:4px 4px;white-space:normal;text-align:center;text-wrap:balance}
.tf-rep{max-width:none;margin-top:34px;padding-bottom:0}.page .tf-rev{margin-top:12px}.page .tf-lede{font-size:18px;line-height:1.42}.tf-som ul{display:grid;grid-template-columns:auto auto;justify-content:space-between;gap:0 14px}.tf-som a{font-size:17px}}
@media (max-width:380px){.tf-epg{right:-9px;top:-16px}}@media (max-width:345px){.tf-carton .fil{padding-bottom:7px}}
`;
