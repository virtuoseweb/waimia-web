import { textes } from '../../kit-v15/textes.mjs'; import { teinte } from '../../kit-v15/teintes.mjs';
import { n, p, g, svg, fil, corde, noeud, boutNet, aiguille, punaise, bobine, rond, points } from './sources15-fil.mjs';
import { tambour, jour, RAPPORT, TETE, BAS } from './sources15-objets.mjs';
import { elle, TIRE } from './sources15-gens.mjs'; import { lieu } from './sources15-ouverture.mjs';
const T = await textes('sources-methodologie'), S = T.suivre, [L1, ...L5] = S.etapes;

const B = { outil: [246, 63, 288, 50], date: [394, 195, 440, 50], page: [152, 302, 194, 43], qui: [1446, 302, 136, 76], tait: [1448, 561, 196, 46] };
const tour = ([x, y, a, b], s = 1) => { const k = .5523, q = (u, v) => `${n(x + s * u * a)} ${n(y + s * v * b)}`; return `C${q(-1, -k)} ${q(-k, -1)} ${q(0, -1)}C${q(k, -1)} ${q(1, -k)} ${q(1, 0)}C${q(1, k)} ${q(k, 1)} ${q(0, 1)}C${q(-k, 1)} ${q(-1, k)} ${q(-1, 0)}`; };
const bord = ([x, y, a], s = 1) => [x - s * a, y];
const SEG = [
  `M-9 112C-30 104 -44 90 ${bord(B.outil).join(' ')}${tour(B.outil)}`,
  `C-46 100 -48 156 ${bord(B.date).join(' ')}${tour(B.date)}`,
  `C-46 232 -48 264 ${bord(B.page).join(' ')}${tour(B.page)}`,
  `C-44 362 10 385 90 386C420 392 900 380 1180 386C1270 388 1296 350 ${bord(B.qui).join(' ')}${tour(B.qui)}`,
  `C1312 366 1370 402 1446 400C1560 396 1650 372 1648 440C1646 480 1646 520 ${bord(B.tait, -1).join(' ')}${tour(B.tait, -1)}`,
];
const TRAJET = SEG.join(''), longueur = (d) => points(d, 2).length, TOUT = longueur(TRAJET), PART = SEG.map((_, i) => Math.round(longueur(SEG.slice(0, i + 1).join('')) / TOUT * 1000) / 1000);
const NOEUDS = [[bord(B.outil), 0], [bord(B.date), 1], [bord(B.page), 2], [bord(B.qui), 3], [bord(B.tait, -1), 4]];
const EP = 15, F1 = fil(TRAJET, { e: EP, o: 5 });
const nd = ([x, y], i) => `<g class="tf-nd" style="--n:${PART[i]}">${noeud(x, y, { e: 1.6, a: i > 3 ? 40 : 10 })}</g>`;
const bande = (u, v, id) => `<clipPath id="${id}"><path d="M0 ${u}H1600V${v}H0Z"/></clipPath>${p('ra0', `M0 ${u}H1600V${v}H0Z`)}<g clip-path="url(#${id})"><image href="${RAPPORT}" width="1600" height="1000"/></g>`;
const PLI = [500, 640];
const feuille = `<g class="tf-bas">${p('om', `M-34 ${PLI[1]}H1566V${BAS + 40}H-34Z`)}${bande(PLI[1], BAS, 'tf-b3')}${p('ra4', `M0 ${PLI[1]}V${BAS}H1600V${PLI[1]}`)}${fil(`M240 876C190 900 90 872 -16 892C-112 914 -58 1110 -120 1262C-182 1412 -420 1400 -640 1350C-900 1290 -1100 1330 -1500 1400`, { e: EP, o: 6 })}${fil(rond(320, 864, 68), { e: EP, o: 5 })}${noeud(244, 874, { e: 1.6, a: 12 })}</g>
<g transform="translate(0 ${PLI[0]})"><g class="tf-pli"><g transform="translate(0 ${-PLI[0]})">${p('om', `M-34 ${PLI[0]}H0V${PLI[1]}H-34Z`)}${bande(PLI[0], PLI[1], 'tf-b2')}${p('ra4', `M0 ${PLI[0]}V${PLI[1]}M1600 ${PLI[0]}V${PLI[1]}`)}${p('plb', `M0 ${PLI[0]}H1600V${PLI[1]}H0Z`)}${p('ra3', `M-2 ${PLI[1]}H1602`)}</g></g></g>
${p('om', `M-34 ${-TETE + 40}H1566V${PLI[0]}H-34Z`)}${p('ra0', `M0 ${-TETE}H1600V2H0Z`)}${bande(0, PLI[0], 'tf-b1')}${p('ra4', `M0 ${PLI[0]}V${-TETE}H1600V${PLI[0]}`)}${p('ra3', `M-2 ${PLI[0]}H1602`)}`;
const LIT = { b: [0, -140], p: -3, pa: [18, 0], pr: [-14, 0], ma: [34, -216], mr: [46, -168], ca: 1, cr: 1, ga1: 'repos', gr1: 'repos', aa: -70, air: 'leve', incline: -16 }, MONTRE = { b: [0, -140], p: -6, pa: [24, 0], pr: [-18, 0, 10], ma: [30, -160], mr: [30, -334], ca: 1, cr: -1, ga1: 'poing', gr1: 'doigt', air: 'fache', incline: -20 };
const PX = 26, PY = 62, PS = .48;
export const scene = () => svg('0 0 860 800', `${p('tab1', 'M-4000 628H4000V2000H-4000Z')}${p('tab2', 'M-4000 623H4000V630H-4000Z')}${p('sol', 'M70 650H250L130 900H-50ZM330 650H510L410 900H190Z')}
${g(PX, PY, `${feuille}${[70, 1530].map((x) => punaise(x, 2 - TETE / 2, 2)).join('')}<mask id="tf-mq" maskUnits="userSpaceOnUse" x="-60" y="-60" width="1760" height="1160"><path class="tf-tr" pathLength="1" d="${TRAJET}"/></mask><g mask="url(#tf-mq)">${F1}</g>${NOEUDS.map(([q, i]) => nd(q, i)).join('')}<g class="tf-aig">${aiguille(0, 0, { e: 1.7 })}</g>`, { e: PS })}
<ellipse class="tf-om" cx="680" cy="774" rx="86" ry="10"/><g class="tf-lit">${elle({ x: 702, y: 772, e: 1.04, s: -1, ...LIT })}</g><g class="tf-montre">${elle({ x: 702, y: 772, e: 1.04, s: -1, ...MONTRE })}</g>`, 'tf-scs');

const COUPES = [[[-70, -14, 640, 146], 'outil'], [[-74, 124, 936, 144], 'date'], [[-70, 236, 640, 138], 'page'], [[1040, 206, 640, 192], 'qui'], [[1040, 494, 640, 134], 'tait']];
const masque = (id, x, y, l, h, d, c) => `<mask id="${id}" maskUnits="userSpaceOnUse" x="${x - 200}" y="${y - 60}" width="${l + 400}" height="${h + 120}"><path class="tf-tr tf-tr2" pathLength="1" d="${d}"/></mask><g mask="url(#${id})">${c}</g>`;
const recoupe = ([[x, y, l, h], k], i) => { const b = B[k], id = `tf-r${i}`, s = i > 2 ? -1 : 1, [nx, ny] = bord(b, s), e = l / 38, dep = s > 0 ? `M${x - 120} ${ny + 40}C${x - 40} ${ny + 34} ${nx - 14} ${ny + 26} ${nx} ${ny}` : `M${x + l + 120} ${ny + 30}C${x + l + 30} ${ny + 34} ${nx + 6} ${ny + 30} ${nx} ${ny}`; return svg(`${x} ${y} ${l} ${h}`, `<clipPath id="${id}"><path d="M0 ${y}H1600v${h}H0Z"/></clipPath>${p('om', `M${x - 400} ${y + 14}h${l + 800}v${h}h${-l - 800}Z`)}${p('ra0', `M${x - 400} ${y}h${l + 800}v${h}h${-l - 800}Z`)}<g clip-path="url(#${id})"><image href="${RAPPORT}" width="1600" height="1000"/></g>${p('ra3', `M${x - 400} ${y}h${l + 800}M${x - 400} ${y + h}h${l + 800}`)}${masque(`tf-q${i}`, x, y, l, h, `${dep}${tour(b, s)}`, fil(`${dep}${tour(b, s)}`, { e, o: 4 }))}<g class="tf-nd" style="--n:.97">${noeud(nx, ny, { e: e / 9.5, a: 16 })}</g>`, 'tf-rc', ' data-visuel'); };
const DECOUVRE = svg('0 508 800 112', `${p('ra0', 'M-400 508H1200V620H-400Z')}<clipPath id="tf-r9"><path d="M0 508H800V620H0Z"/></clipPath><g clip-path="url(#tf-r9)"><image href="${RAPPORT}" width="1600" height="1000"/></g>${p('ra3', 'M-400 508H1200')}`, 'tf-rc tf-rc2');

const HEURES = ['M-117 -50L-92 -73', 'M-90 -87L-90 26', 'M-54 -44C-44 -84 14 -80 10 -40C8 -12 -34 2 -52 26H14', 'M50 -10C58 -36 98 -34 98 -2V28', 'M50 -78V28'];
const ASSISE = { b: [0, -24], p: -16, pa: [120, -10, -34], pr: [104, 0, -18], ma: [66, -150], mr: [-58, -8], ca: 1, cr: -1, ga: -1, gr: -1, ga1: 'poing', gr1: 'ouverte', ar: 160, air: 'leve', incline: 4 };
const AX = 640, AY = 474, AE = 1.12, MAIN = [AX + 66 * AE, AY - 150 * AE];
const TIENT = { x: 652, y: 474, e: 1.12, ...TIRE[2] }, VIENT = { x: 604, y: 470, e: 1.12, b: [-30, -84], p: -52, pa: [66, -52, -30], pr: [40, -20, -24], ma: [44, -176], mr: [-104, -66], ca: 1, cr: 1, ga1: 'poing', gr1: 'ouverte', ar: 200, air: 'leve', incline: 14 };
const T1 = [TIENT.x + 14, 268], T2 = [TIENT.x + 14 + 44 * 1.12, 470 - 176 * 1.12];
const mouV = (x, y) => `M362 222C400 262 398 330 410 398C420 452 470 486 520 470C566 454 548 392 592 350C626 318 ${n(x - 24)} ${n(y + 24)} ${n(x)} ${n(y)}`;
const lacheLarge = () => svg('0 0 1440 520', `${g(0, 0, lieu({ soleil: 40, fx: 452, fl: 350, fh: 440 }), { c: 'tf-fond' })}${g(262, 206, tambour({ chiffre: HEURES, mots: '→ 1 h', ty: 96, tt: 62, w: 24 }))}
<g class="tf-l0">${fil('M362 222C400 262 398 330 410 398C420 452 494 498 550 468C604 438 580 376 622 306C636 284 648 274 666 270')}${corde(T1, [1560, 420], 0)}${elle(TIENT)}</g>
<g class="tf-l1">${fil(`M362 222C400 262 398 330 410 398C420 452 480 490 530 470C572 452 560 380 600 330C616 310 626 290 ${n(604 + 44 * 1.12)} ${n(470 - 176 * 1.12)}`)}${fil(`M${n(604 + 44 * 1.12)} ${n(470 - 176 * 1.12)}C700 230 726 300 780 262C812 240 826 196 862 206`, { o: 0 })}${boutNet(864, 206.5, { a: 14 })}${elle(VIENT)}</g>
<g class="tf-l2">${fil(mouV(...MAIN))}<g class="tf-nu2">${fil(`M${n(MAIN[0])} ${n(MAIN[1])}C${n(MAIN[0] + 14)} ${n(MAIN[1] - 36)} ${n(MAIN[0] + 52)} ${n(MAIN[1] - 50)} ${n(MAIN[0] + 60)} ${n(MAIN[1] - 14)}`, { o: 0 })}${boutNet(MAIN[0] + 60.5, MAIN[1] - 12, { a: 82, e: 11 })}</g>
<ellipse class="tf-om" cx="${AX + 20}" cy="${AY + 4}" rx="130" ry="13"/>${elle({ x: AX, y: AY, e: AE, ...ASSISE })}</g>${g(38, 640, bobine(.7), { e: 1.15 })}`, 'tf-sb', ' preserveAspectRatio="xMidYMax meet"');
const lachePetit = () => svg('0 0 390 250', `${g(0, 0, lieu({ hz: 176, fx: 222, fl: 200, fh: 90, rang: 1, nuage: 0, soleil: 20 }), { c: 'tf-fond' })}${g(84, 112, tambour({ chiffre: HEURES, mots: '→ 1 h', ty: 96, tt: 62, w: 24 }), { e: .45 })}
<g class="tf-l0">${fil('M128 118C152 138 146 176 156 206C166 236 200 238 214 218C230 196 216 168 236 136', { e: 6, o: 3 })}${corde([242, 132], [430, 172], 0, { e: 6 })}${elle({ x: 232, y: 240, e: .6, ...TIRE[2] })}</g>
<g class="tf-l1">${fil('M128 118C152 138 146 176 156 206C166 236 196 236 208 210C216 190 214 160 236 134', { e: 6, o: 3 })}${fil('M236 134C262 120 280 156 306 138C322 126 330 112 346 118', { e: 6, o: 0 })}${boutNet(347, 118, { a: 14, e: 7 })}${elle({ ...VIENT, x: 210, y: 240, e: .6 })}</g>
<g class="tf-l2">${fil('M128 118C152 138 146 176 156 206C166 236 196 236 214 214C226 196 246 176 264 156', { e: 6, o: 3 })}${fil('M264 156C272 136 294 132 296 150', { e: 6, o: 0 })}${boutNet(296, 152, { a: 84, e: 7 })}${elle({ x: 226, y: 240, e: .6, ...ASSISE })}</g>`, 'tf-sm', ' preserveAspectRatio="xMidYMax meet"');

const pas = ([t, x], i) => `<li class="tf-pas tf-pas${i}"><h3>${t}</h3><p>${jour(x)}</p>${i === 4 ? DECOUVRE : ''}${recoupe(COUPES[i], i)}</li>`;
export const suivre = () => `<section class="s s-teinte tf-s" id="suivre" aria-labelledby="t-suivre" style="${teinte('bleu', 'jour')}"><div class="tf-st"><h2 class="titre" id="t-suivre">${S.h2.replace('100 sur 100', '<span class="tf-nw">$&</span>').replace(/chez[ \u00a0]\S+$/, '<span class="tf-nw">$&</span>')}</h2><p class="tf-int">${S.intro}</p></div>
<div class="tf-rail"><ol class="tf-lp">${[L1, ...L5].slice(0, 5).map(pas).join('')}</ol><div class="tf-colle" data-visuel>${scene()}</div></div>
<div class="tf-lache"><div class="tf-sc" data-visuel>${lacheLarge()}${lachePetit()}</div><div class="tf-lt"><h3>${S.etapes[5][0]}</h3><p>${S.etapes[5][1]}</p></div></div></section>`;

const MVT = 'screen and (max-height:1600px) and (prefers-reduced-motion:no-preference)';
export const parts = PART;
export const css = `
@property --p{syntax:'<number>';inherits:true;initial-value:1}@property --d{syntax:'<number>';inherits:true;initial-value:1}
.tf-plb{fill:var(--nuit);fill-opacity:calc((1 - var(--d))*.3)}.tf-tr{fill:none;stroke:#fff;stroke-width:34;stroke-dasharray:1 1.100;stroke-dashoffset:calc(1 - var(--p))}.tf-tr2{stroke-width:60}
.tf-bas{transform:translateY(calc((var(--d) - 1)*${PLI[1] - PLI[0]}px))}.tf-pli{transform:scaleY(var(--d))}
.tf-aig{offset-path:path("${TRAJET}");offset-distance:calc(var(--p)*100%);offset-rotate:auto}
.tf-nd{opacity:clamp(0,calc((var(--p) - var(--n))*400 + 1),1)}.tf-lit{opacity:clamp(0,calc((.5 - var(--d))*100),1)}.tf-montre{opacity:clamp(0,calc((var(--d) - .5)*100),1)}
.page .tf-s{--fs:var(--fond);padding-top:clamp(64px,11vh,110px);padding-bottom:0;overflow:clip}
.tf-s h2{font-size:clamp(34px,4.600vw,74px);line-height:.98;max-width:15em;text-wrap:balance}
.tf-nw{white-space:nowrap}/* --tl : la hauteur du bord de la table au-dessus du bas de l'écran, quand la feuille est épinglée. Un texte ne se montre qu'une fois passé au-dessus : jamais une phrase coupée par la table */
.tf-rail{--ec:clamp(28px,3.600vw,60px);--tl:calc(.2213*min(((100vw - 2*var(--marge) - var(--ec))/1.440 + var(--marge) - 30px)*.9303,100svh - 56px) + 12px);display:grid;grid-template-columns:minmax(0,.44fr) minmax(0,1fr);column-gap:var(--ec)}
.tf-lp{position:relative;z-index:0;list-style:none;padding:24vh 0 26vh}.tf-pas{min-height:48vh;display:flex;flex-direction:column;justify-content:center}.tf-s h3{font-size:clamp(28px,2.900vw,46px);line-height:1;letter-spacing:-.03em;font-weight:800;text-wrap:balance}.page .tf-pas p,.page .tf-lt p{font-size:clamp(18px,1.450vw,22px);line-height:1.45;color:var(--encre);margin-top:14px;max-width:24em}.tf-s p a{font-weight:700;text-underline-offset:4px;text-decoration-thickness:2px}.tf-s p a:hover{text-decoration-thickness:4px}
.tf-pas a{scroll-margin-block:20vh 34vh}.tf-colle{z-index:1;pointer-events:none;position:sticky;top:56px;height:calc(100svh - 56px);margin-right:calc(-1*var(--marge));container-type:size}.tf-scs{position:absolute;left:0;bottom:0;width:min(100cqw - 30px,100cqh*860/800);height:auto;aspect-ratio:860/800;overflow:visible}
.tf-rc{display:none}.tf-l0,.tf-l1{visibility:hidden}.tf-lache[data-pose="0"] .tf-l0,.tf-lache[data-pose="1"] .tf-l1{visibility:visible}.tf-lache:is([data-pose="0"],[data-pose="1"]) .tf-l2{visibility:hidden}.tf-l0 .tf-prise{pointer-events:none}.tf-pend2{transform-origin:714px 306px;animation:tf-nue 1.500s ease-in-out both}@keyframes tf-nue{0%{transform:rotate(-46deg)}22%{transform:rotate(26deg)}44%{transform:rotate(-15deg)}64%{transform:rotate(8deg)}82%{transform:rotate(-3deg)}100%{transform:none}}
.tf-lache{position:relative;z-index:2;margin-inline:calc(-1*var(--marge));padding-top:calc(26px + min(7vh,80px));overflow:clip;background:linear-gradient(to top,var(--b64) 3px,var(--fond) 0)}.tf-lache::before{content:"";position:absolute;inset:0 0 auto;height:26px;background:var(--c3);box-shadow:0 14px 0 var(--mi)}.tf-lache .tf-sc{margin:0;height:min(43vw,82svh);min-height:0}
.tf-lt{--dl:min(100vw,227svh);position:absolute;left:max(100% - var(--marge) - min(33vw,540px),50% + .075*var(--dl));width:min(33vw,540px);bottom:calc(min(43vw,82svh)*.4)}/* --dl : la largeur du dessin ; sur grand ecran, le texte s'ecarte de la fenetre qui grandit */
/* cadre très haut : rien n'est épinglé, les cinq faits tiennent l'un sous l'autre au-dessus du bord de la table */
@media (min-height:1601px){.tf-lache .tf-sc{height:43vw}.tf-lt{--dl:100vw;bottom:15vw}}
@media (min-height:1601px) and (min-width:901px){.tf-colle{position:relative;top:0;height:min(846px,59vw)}.tf-lp{padding:36px 0 0;display:grid;align-content:start;gap:20px}.tf-pas{min-height:0;display:block}.tf-pas h3{font-size:27px}.page .tf-pas p{font-size:18px;line-height:1.38;margin-top:7px;max-width:none}}
@media (max-width:900px){.tf-rail{display:block;margin-top:30px}.tf-lp{padding:0;display:grid;gap:38px}.tf-pas{min-height:0;display:block}.tf-colle{display:none}.tf-rc{display:block;width:100%;height:auto;overflow:visible;margin-top:16px}.tf-rc2+.tf-rc{margin-top:0}
.tf-lache{padding-top:68px}.tf-lache .tf-sc{height:64vw}.tf-lt{position:static;width:auto;padding:0 var(--marge) 20px}.tf-lache{display:flex;flex-direction:column-reverse}}
@supports (animation-timeline:view()){@media ${MVT} and (min-width:901px){
.tf-rail{view-timeline:--tf-rail block}.tf-colle{animation:tf-file linear both,tf-ouvre linear both;animation-timeline:--tf-rail;animation-range:entry 45% contain 100%}
@keyframes tf-file{0%{--p:0}${PART.map((q, i) => { const f = 22 + 78 * i / 4; return `${n(Math.max(2, f - 13))}%{--p:${i ? PART[i - 1] : 0}}${n(Math.min(97, f - 2))}%{--p:${q}}`; }).join('')}100%{--p:1}}
@keyframes tf-ouvre{0%,81%{--d:0}87%{--d:1}100%{--d:1}}
.tf-pas>:is(h3,p){animation:tf-sort linear both;animation-timeline:view(block 0px var(--tl));animation-range:entry 100% entry calc(100% + 44px)}@keyframes tf-sort{from{opacity:0}to{opacity:1}}
}
@media ${MVT} and (max-width:900px){.tf-rc:not(.tf-rc2){animation:tf-rc linear both;animation-timeline:view();animation-range:entry 70% cover 46%}@keyframes tf-rc{0%{--p:.08}100%{--p:1}}}
}
`;
