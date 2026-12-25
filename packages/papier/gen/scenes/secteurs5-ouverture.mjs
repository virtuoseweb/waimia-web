import { objet } from './secteurs5-objets.mjs'; import { debout } from './secteurs5-gens.mjs'; import { chat } from '../../kit-v15/scenes/chat.mjs';
const P = (c, d, a = '') => `<path class="${c}" d="${d}"${a}/>`, use = (s, x, y, t) => `<use class="mt-fo" href="#mt-o-${s}" x="${x}" y="${y}" width="${t}" height="${t}"/>`;
const SOL = 476, E = 1.42, assis = (slug, x, s, o) => debout(slug, { x, y: SOL, e: E, s, b: [0, -88], p: 9, incline: 10, pa: [58, 0], pr: [34, 0], ga: -1, gr: -1, ...o });
const chaise = (x, s) => `<g transform="translate(${x} ${SOL}) scale(${s} 1)">${P('kcg-b45', 'M-66 -236h12L-46 0h-12ZM-64 -108H28V-94H-64ZM18 -96h11L32 0H20Z')}${P('kcg-b58', 'M-72 -240h20l3 62h-18Z')}</g>`;
const treteau = (x) => P('kcg-c1', `M${x - 40} ${SOL}L${x - 10} 300H${x + 10}L${x + 40} ${SOL}H${x + 26}L${x} 330L${x - 26} ${SOL}Z`) + P('kcg-c1', `M${x - 24} 400h48v10h-48Z`);
export const piece = () => { const main = 'M', T = 292;
  return `<svg class="mt-sc" viewBox="0 0 1000 500" aria-hidden="true" focusable="false">${use('batiment', 8, 62, 190)}${use('conseil', 262, 80, 180)}${use('therapeutes', 520, 100, 190)}${use('liberal-independant', 786, 74, 190)}
${[125, 375, 625, 875].map((x) => P('kcg-n', `M${x - 2} -300h4V26h-4ZM${x - 22} 24h44l26 30h-96Z`) + P('mt-am', `M${x - 26} 54h52l-6 9h-40Z`)).join('')}
${P('mt-pq', `M-900 ${SOL}H1900V520H-900Z`)}
${chaise(66, 1)}${chaise(434, -1)}${chaise(566, 1)}${chaise(934, -1)}
${treteau(250)}${treteau(750)}${treteau(-250)}${treteau(1250)}
${assis('batiment', 70, 1, { ma: [92, -150], mr: [104, -140], ga1: 'pince', air: 'lit' })}
${assis('conseil', 430, -1, { ma: [88, -142], mr: [102, -140], air: 'las' })}
${assis('therapeutes', 570, 1, { ma: [40, -206], mr: [100, -140], ca: 1, ga1: 'poing', air: 'souris', ta: P('kcg-c3', 'M-20 -36C-10 -46 8 -42 12 -34L24 -2C26 8 18 14 8 12L2 4L-8 -20L-18 -22Z') })}
${assis('liberal-independant', 930, -1, { ma: [88, -144], mr: [104, -140], air: 'lit' })}
${P('kcg-c3', `M-900 ${T}H1900V${T + 13}H-900Z`)}${P('kcg-champ', `M-900 ${T + 13}H1900V${T + 19}H-900Z`)}
${P('mt-om', 'M150 280h104v12h-104Z')}${P('kcg-p', 'M158 276L262 272L268 292H160ZM222 292H262V352L252 346L242 353L232 346L222 352Z')}${P('kcg-b76', 'M230 302h22v4h-22ZM230 314h16v4h-16ZM230 326h22v4h-22Z')}
${P('kcg-p', 'M288 286h70v6h-70ZM292 279h62v6h-62ZM286 272h66v6h-66Z')}${P('kcg-b76', 'M288 284h70v2h-70ZM292 277h62v2h-62Z')}
${P('kcg-n', `M664 ${T}L670 268H714L720 ${T}Z`)}${P('kcg-b64', 'M678 274h28v10h-28Z')}<path class="mt-fil2" d="M668 288C650 290 640 272 648 250C654 236 640 226 632 214"/>
${P('kcg-c3', `M790 ${T}L782 258H812L818 264H868L862 ${T}Z`)}${P('kcg-b76', `M788 ${T}L798 270H878L862 ${T}Z`)}${P('kcg-p', 'M812 246h38v18h-38Z')}
${P('kcg-p', `M498 ${T}L494 268H520L516 ${T}Z`)}${P('kcg-b76', `M518 273h8v10h-9ZM498 ${T}L494 268H502L504 ${T}Z`)}
${chat({ x: 506, y: SOL + 8, e: 1.12, pose: 'assis' })}</svg>`; };

const lames = (x, y, l, h, a, b) => P(a, `M${x} ${y}h${l}v${h}h${-l}Z`) + Array.from({ length: Math.floor(h / 26) }, (_, i) => P(b, `M${x} ${y + 21 + i * 26}h${l}v4h${-l}Z`)).join('');
const store = (x, y, l, h, k) => { const p = l / k; return Array.from({ length: k }, (_, i) => P(i % 2 ? 'mt-st2' : 'mt-st1', `M${x + i * p} ${y}h${p}v${h}a${p / 2} ${p / 2.6} 0 0 1 ${-p} 0Z`)).join('') + P('mt-om', `M${x} ${y}h${l}v7h${-l}Z`); };
export const voisins = (matin = 0) => `<svg class="mt-vo" viewBox="0 0 900 1300" aria-hidden="true" focusable="false">
${P('mt-lo', 'M0 210H60V178H132V230H214V150L262 118L310 150V216H372V186H470V240H540V170H612V136H700V226H790V190H900V1300H0Z')}
<svg class="mt-ob mt-ojour" x="96" y="124" width="196" height="196" viewBox="0 0 200 200"><use href="#mt-o-e-commerce"/></svg>
${P('kcg-n', 'M4 1190H398V1300H-6V312H4Z')}${P('kcg-b52', 'M14 326H398V1190H14Z')}${P('kcg-b45', 'M14 326H34V1190H14Z')}${P('kcg-b64', 'M2 304H406V328H2Z')}
${P('kcg-n', 'M50 392H366V1040H50Z')}<svg x="58" y="392" width="300" height="640" viewBox="58 392 300 640">${P('mt-lum', 'M58 392H358V1032H58Z')}${P('mt-et', 'M58 640H358V650H58ZM58 800H358V810H58ZM84 586h46v54H84ZM140 600h60v40h-60ZM280 580h52v60h-52ZM92 750h64v50H92ZM270 760h72v40h-72Z')}
<g class="mt-qui">${debout('e-commerce', { x: 158, y: 1296, e: 1.72, s: 1, b: [0, -140], p: 0, air: 'calme', incline: -8, ma: [94, -282], mr: null, ca: 1, ga1: 'poing', ta: P('kcg-n', 'M-6 -64h11V40h-11Z') + P('kcg-b58', 'M-9 34h17v18h-17Z') })}</g>
<g class="mt-qr">${lames(58, 40, 300, 684, 'kcg-c1', 'kcg-champ')}${P('kcg-b58', 'M58 712h300v16H58Z')}</g></svg>
${P('kcg-b52', 'M34 340H398V392H34Z')}${store(44, 372, 328, 34, 8)}
${P('kcg-champ', 'M34 1032H398V1190H34Z')}${P('kcg-b45', 'M34 1032H398V1050H34Z')}
${P('kcg-n', 'M412 1190H812V1300H402V262H412Z')}${P('kcg-champ', 'M424 276H812V1190H424Z')}${P('kcg-c1', 'M424 276H444V1190H424Z')}${P('kcg-b45', 'M412 252H822V278H412Z')}
<svg class="mt-ob mt-ojour" x="520" y="72" width="192" height="192" viewBox="0 0 200 200"><use href="#mt-o-batiment"/></svg>
${lames(470, 380, 300, 810, 'kcg-c1', 'kcg-n')}${store(456, 340, 328, 40, 8)}</svg>`;

export const heros = ({ H, fil, ctas }) => `<section class="mt-ou" id="heros"><div class="mt-fa"><div class="mt-vz" aria-hidden="true" data-visuel>${voisins()}</div><div class="mt-rid"><span class="mt-sto" aria-hidden="true"></span><div class="mt-rt" id="contenu" tabindex="-1">${fil}<h1 class="titre">${H.h1}</h1><p class="mt-le">${H.lede}</p><p class="ctas">${ctas}</p><p class="mt-me">${H.mention}</p></div><span class="mt-rb" aria-hidden="true"></span></div><div class="mt-pc" aria-hidden="true" data-visuel>${piece()}</div></div>
<div class="mt-tr"><p class="mt-re">${H.reponse}</p><ul class="mt-po">${H.entrees.map((e) => `<li><a href="https://waimia.com/secteurs/${e.slug}">${e.nom}</a><span>${e.dit}</span></li>`).join('')}</ul></div></section>`;

export const cssOuverture = `
.page .mt-ou{position:relative;overflow:clip;background:var(--fond);color:var(--encre);--ec:100vh;--bo:calc(var(--marge) + min(1010px,66vw));--jour:clamp(92px,12.500vh,150px);--hp:min(54vh,520px,(var(--bo) - 40px)/2)}
.mt-fa{position:relative;isolation:isolate;min-height:calc(var(--ec) + var(--hp) - var(--jour))}
/* le rideau : sa toile rayée en haut, ses lames, sa barre et sa poignée */
.mt-rid{position:relative;z-index:3;display:flex;flex-direction:column;width:var(--bo);min-height:calc(var(--ec) - var(--jour));padding-top:clamp(96px,12.200vh,122px)}
.mt-rid::before{content:"";position:absolute;inset:clamp(96px,12.200vh,122px) 0 0;background-color:var(--nuit);background-image:repeating-linear-gradient(180deg,transparent 0 40px,var(--ciel) 40px 44px);box-shadow:10px 0 0 var(--champ),16px 0 0 var(--sol)}
.mt-sto{position:relative;flex:none;height:62px;margin-top:-14px;margin-right:-26px;background:repeating-linear-gradient(90deg,var(--papier) 0 46px,var(--sol-s) 46px 92px);-webkit-mask:radial-gradient(ellipse 23px 20px at 50% 0,#000 98%,transparent) 0 100%/46px 20px repeat-x,linear-gradient(#000 0 0) 0 0/100% calc(100% - 19.500px) no-repeat;mask:radial-gradient(ellipse 23px 20px at 50% 0,#000 98%,transparent) 0 100%/46px 20px repeat-x,linear-gradient(#000 0 0) 0 0/100% calc(100% - 19.500px) no-repeat}
.mt-sto::before{content:"";position:absolute;inset:0 0 auto;height:14px;background:var(--champ)}
.mt-rt{position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;background:none;color:var(--sur-champ);padding:clamp(12px,2vh,22px) 40px clamp(20px,3.400vh,34px) var(--marge);--anneau:var(--sur-champ)}
.page .mt-rt h1{font-size:clamp(50px,min(6.100vw,10.200vh),112px);line-height:.96;letter-spacing:-.04em;margin-top:clamp(6px,1.200vh,12px)}.page .mt-le{font-weight:600;font-size:clamp(20px,1.620vw,27px);line-height:1.34;max-width:33em;margin-top:clamp(14px,2.200vh,24px);text-wrap:pretty}.mt-rt .ctas{margin-top:clamp(16px,2.700vh,28px)}.page .mt-me{margin-top:14px;font-size:var(--petit);line-height:1.45;color:var(--sur-champ-2);max-width:46em}
.mt-rt .fil,.mt-rt .fil *{color:var(--sur-champ)}.mt-rb{position:relative;flex:none;height:20px;background:var(--b45);box-shadow:0 5px 0 var(--sol)}.mt-rb::before{content:"";position:absolute;right:calc(50% - 60px);top:-12px;width:120px;height:20px;border:7px solid var(--b64);border-bottom:0;border-radius:6px 6px 0 0}
/* la pièce : au bas de l'écran tant que le rideau monte */
.mt-pc{position:sticky;top:calc(var(--ec) - var(--hp));z-index:1;width:var(--bo);height:var(--hp);margin-top:calc(var(--jour) - var(--hp));background:var(--lum);overflow:clip;--fo:var(--m-apps);box-shadow:10px 0 0 var(--champ),16px 0 0 var(--sol)}
.mt-sc{position:absolute;left:calc(var(--marge) - 24px);top:0;height:100%;width:auto;overflow:visible}.mt-fo{--o-h:var(--fo);--o-a:var(--fo);--o-b:var(--mt-f2);--o-c:var(--lum);--o-d:var(--lum);--o-e:var(--mt-f2)}.mt-am{fill:var(--papier)}.mt-pq{fill:var(--nuit)}
/* les voisins */
.mt-vz{position:absolute;z-index:0;left:calc(var(--bo) + 16px);right:0;top:0;bottom:0;overflow:clip}.mt-vo{position:absolute;left:0;top:0;height:calc(var(--ec)*1.4444);width:auto}.mt-lo{fill:var(--loin)}.mt-lum{fill:var(--lum)}.mt-et{fill:var(--m-apps)}.mt-st1{fill:var(--papier)}.mt-st2{fill:var(--b76)}
/* le trottoir : la réponse affichée, et les quatre portes, chacune sous sa place à table */
.mt-tr{position:relative;z-index:2;display:grid;grid-template-columns:calc(var(--hp)*2 - 24px) minmax(0,1fr);gap:0 44px;align-items:start;padding:26px var(--marge) 52px;background:var(--loin);border-top:14px solid var(--nuit)}.mt-re{grid-area:1/2;padding:20px 22px 22px;background:var(--papier);box-shadow:-7px 8px 0 var(--sol-s)}.page .mt-re{margin:-196px min(0px,(min(110px,var(--marge) - 64px)*-1)) 0 0;font-size:17px;line-height:1.5}
.page .mt-po{grid-area:1/1;list-style:none;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.mt-po a{display:inline-flex;align-items:center;min-height:44px;font:800 clamp(20px,1.530vw,25px)/1.1 var(--titre);letter-spacing:-.025em;text-decoration-thickness:3px;text-underline-offset:5px}.mt-po span{display:block;margin-top:4px;font-size:18px;line-height:1.38;text-wrap:balance}
@media (max-width:1240px) and (min-width:901px){.mt-tr{grid-template-columns:minmax(0,1fr)}.page .mt-re{margin-top:26px}.mt-re{grid-area:2/1;max-width:46em}}
@media (max-width:900px){.page .mt-ou{--ec:100svh;--bo:100vw;--jour:clamp(84px,14svh,132px);--hp:min(38svh,300px)}.mt-rid{padding-top:82px}.mt-rid::before{inset:82px 0 0;background-image:repeating-linear-gradient(180deg,transparent 0 30px,var(--ciel) 30px 33px)}.mt-vz{display:none}
.mt-sto{height:44px;margin-right:0;background-image:repeating-linear-gradient(90deg,var(--papier) 0 26px,var(--sol-s) 26px 52px);-webkit-mask-size:26px 13px,100% calc(100% - 12.500px);mask-size:26px 13px,100% calc(100% - 12.500px);-webkit-mask-image:radial-gradient(ellipse 13px 13px at 50% 0,#000 98%,transparent),linear-gradient(#000 0 0);mask-image:radial-gradient(ellipse 13px 13px at 50% 0,#000 98%,transparent),linear-gradient(#000 0 0)}.mt-sto::before{height:9px}
.mt-rt{padding:6px var(--marge) 18px;justify-content:start}.page .mt-rt h1{font-size:clamp(33px,10.500vw,52px);line-height:.98;margin-top:2px}.page .mt-le{font-size:18px;line-height:1.36;margin-top:12px}.mt-rt .ctas{margin-top:16px;gap:10px}.page .mt-me{font-size:16px;line-height:1.42;margin-top:12px;text-wrap:pretty}.mt-rb{height:16px}
.mt-sc{left:0}
.mt-tr{display:block;padding:20px var(--marge) 34px}.page .mt-re{margin:0;padding:16px 18px 18px;font-size:17px;line-height:1.46}.page .mt-po{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 18px;margin-top:22px}.mt-po li{padding-top:4px;border-top:4px solid var(--sol-s)}.page .mt-po a{align-items:start;min-height:0;padding:12px 0 10px;font-size:20px;letter-spacing:-.03em}.mt-po span{margin-top:0;font-size:17px;line-height:1.35}}
@media (min-width:600px) and (max-width:900px) and (min-height:800px){.page .mt-ou{--jour:min(25svh,400px)}}
/* très hautes fenêtres (cadres du canevas, écrans en portrait) : l'ouverture garde la taille d'un écran */
@media (min-height:1601px){.page .mt-ou{--ec:900px}}
`;
export const cssOuvertureVit = `
.mt-qr,.mt-qui{animation:mt-ferme linear both;animation-timeline:scroll();animation-range:0 50vh}@keyframes mt-ferme{to{transform:translateY(296px)}}
`;