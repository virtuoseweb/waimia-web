// /lp : le meuble entier. Un tiroir par campagne, du même bois que sa page. Une plante a poussé dedans et sort par toutes les fentes : on ouvre un tiroir, elle se déplie.
import { riche, nu } from '../../kit-v15/textes.mjs'; import { teinte, TEINTES } from '../../kit-v15/teintes.mjs'; import { teinteDe } from '../../kit-v15/moteur.mjs'; import { chat } from '../../kit-v15/scenes/chat.mjs';
import { corps, feuille, n, papierDe, soude } from './landing16-meuble.mjs'; import { cssElle, elle } from './landing16-elle.mjs';

/* une feuille debout, la base à l'origine : deux tons et trois nervures */
const limbe = (l, w, c) => { const a = (s) => `C${n(s * w * .58)} ${n(-l * .1)} ${n(s * w * .66)} ${n(-l * .62)} 0 ${-l}`; return `<path class="po-${c}" d="M0 0${a(-1)}Z"/><path class="po-${c}2" d="M0 0${a(1)}Z"/><path class="po-n" d="M0 0V${n(-l * .86)}M0 ${n(-l * .2)}L${n(-w * .26)} ${n(-l * .38)}M0 ${n(-l * .44)}L${n(-w * .24)} ${n(-l * .6)}M0 ${n(-l * .32)}L${n(w * .26)} ${n(-l * .5)}"/>`; };
// x, y : l'attache ; r : l'angle une fois dépliée ; p : le pli qu'elle garde tant que le tiroir est fermé
export const feuilleDe = ([x, y, r, l, w, c, p], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="po-f" style="--pl:${p}deg;--k:${i}">${limbe(l, w, c)}</g></g>`;
const POUSSES = [
  { tige: 'M4 8C-6 -10 -22 -20 -44 -22M-12 -14C-18 -24 -18 -34 -16 -44', f: [[-44, -22, -96, 82, 46, 'b', -46], [-16, -42, -14, 74, 42, 'a', -70], [-26, -20, -52, 92, 50, 'c', -52]] },
  { tige: 'M4 8C-4 -14 -16 -30 -36 -40M-14 -22C-24 -18 -34 -12 -44 -2', f: [[-44, -2, -122, 70, 40, 'a', -34], [-36, -40, -62, 88, 48, 'b', -58], [-20, -30, -20, 66, 40, 'c', -74]] },
  { tige: 'M4 8C-8 -4 -24 -10 -40 -10M-8 -4C-14 -18 -24 -30 -34 -40', f: [[-40, -10, -106, 88, 48, 'c', -40], [-34, -40, -38, 86, 48, 'a', -66]] },
];
const pousse = (i) => { const p = POUSSES[i % 3]; return `<svg class="lx-po" viewBox="-150 -150 160 160" width="160" height="160" aria-hidden="true" focusable="false"><path class="po-t" d="${p.tige}"/>${p.f.map(feuilleDe).join('')}</svg>`; };
// la tête de la plante, au-dessus du meuble
const TETE = [[-8, 0, -80, 138, 70, 'c', 40], [10, 0, 80, 142, 70, 'b', -40], [-6, -4, -46, 160, 78, 'a', 34], [8, -4, 47, 164, 78, 'c', -34], [0, -8, -13, 176, 84, 'b', 26], [4, -4, 17, 146, 70, 'a', -26]];
const ARROSOIR = '<g transform="translate(76 -54) rotate(16)"><path class="ar-l" d="M-15 -14C-15 -40 17 -40 17 -14M-21 -8C-40 -8 -38 20 -18 21"/><path class="ar-a" d="M18 12L52 -20L60 -13L20 28Z"/><path class="ar-b" d="M46 -30L70 -10L65 -4L41 -24Z"/><path class="ar-a" d="M-22 -14H23L19 32H-18Z"/><path class="ar-b" d="M-22 -14H-8L-6 32H-18Z"/></g>';
const EAU = [[136, -56, 0], [142, -40, 1], [146, -23, 2], [145, -48, 1], [152, -33, 2], [156, -16, 0], [129, -46, 2], [135, -30, 0], [139, -13, 1]].map(([x, y, k]) => `<path class="lx-go" style="--k:${k}" d="M${x} ${y}l3 8"/>`).join('');
const haut = `<svg class="lx-cr" viewBox="-150 -184 300 184" width="300" height="184" aria-hidden="true" focusable="false"><g transform="translate(0 2)"><path class="po-m" d="M-34 0C-30 -30 30 -30 34 0Z"/>${TETE.map(feuilleDe).join('')}</g></svg>
<svg class="lx-hs" viewBox="0 0 640 300" width="640" height="300" aria-hidden="true" focusable="false"><g class="lx-elle">${elle({ x: 118, y: 300, e: 1.3, b: [0, -13], p: 8, t: 10, md: [66, -86], mg: [44, -50], cd: 1, cg: -1, pd: [50, 34], pg: [38, 41], gd: -1, gg: -1, ad: 12, ag: 20, rd: 12, rg: 18, entre: ARROSOIR + EAU })}</g></svg>`;

const POIGNEE = '<svg class="lx-co" viewBox="-6 0 72 32" width="72" height="32" aria-hidden="true" focusable="false"><path class="co-o" d="M2 8H62C62 20 50 27 32 27S2 20 2 8Z" transform="translate(-5 6)"/><path class="co-a" d="M0 4H64V9C62 19 50 24 32 24S2 19 0 9Z"/><path class="co-b" d="M0 4H64V9H0Z"/></svg>';
const papiers = (l, i) => `<svg class="lx-pa" viewBox="0 0 306 110" preserveAspectRatio="xMinYMin meet" aria-hidden="true" focusable="false">${[0, 1, 2].map((k) => { const p = l[k] ? papierDe(l[k], k + i) : { type: 'bon', mot: '' }; return feuille({ x: [16, 108, 198][(k + i) % 3], y: [8, 4, 11][k], r: [-5, 3, 6][(k + i) % 3], e: .92, ...p, ton: 'acbd'[(k + i) % 4], om: 0 }); }).join('')}</svg>`;
const tiroir = (D) => (c, i) => `<li class="lx-t" style="--i:${i};${teinte(teinteDe(D[c.href]), 'nuit')}"><div class="lx-tr" aria-hidden="true">${papiers(D[c.href].papiers, i)}</div>${pousse(i)}
<div class="lx-f"><p class="lx-et"><span>${riche(c.nom)}</span>${POIGNEE}</p><h3>${riche(c.t)}</h3><p class="lx-d">${riche(c.d)}</p><p class="lx-a"><a href="${c.href}">${riche(c.mot)}</a></p></div></li>`;

export const ouvre = (C, dedans) => { const h = (m) => { const tete = m.entete.replace('sur-hero ', 'sur-hero sur-clair '), H1 = nu(m.h1), A = corps(H1, 556, 3, 88, 46), Am = corps(H1, 346, 3, 52, 30);
  if (tete === m.entete) throw new Error('en-tête : sur-hero introuvable');
  return { signets: false, affiche: false, heros: `${tete}<section class="lx-h seuil" id="heros" style="${teinte(m.nom, 'jour')};--ap:${n(A)}px;--a:${n(A / 14.4)}vw;--ah:${n(A / 8.7)}svh;--am:${n(Am / 3.9)}vw">
<svg class="lx-jo" viewBox="0 0 1440 1500" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="jo-a" d="M1210 0H1440V590L0 1290V640Z"/><path class="jo-b" d="M1440 170V430L0 1140V880Z"/></svg><div class="lx-so" aria-hidden="true"></div>
<div class="lx-g"><div class="lx-tx texte-haut" id="contenu" tabindex="-1"><h1 class="titre">${m.h1}</h1><p class="lede">${m.lede}</p><div class="ctas">${m.ctas}</div>${m.qui}</div>
<section class="lx-sy" aria-labelledby="t-systemes"><div class="lx-ha" aria-hidden="true" data-visuel>${haut}</div>
<div class="lx-si" id="systemes"><div class="lx-sx"><h2 class="titre" id="t-systemes">${soude(riche(C.h2))}</h2><p>${riche(C.intro)}</p></div><svg class="lx-ch" viewBox="-60 -70 120 74" width="150" height="92" aria-hidden="true" focusable="false">${chat({ x: 0, y: 0, e: 1, sens: 1 })}</svg></div>
<div class="lx-me"><ul class="lx-l">${C.liste.map(tiroir(dedans)).join('\n')}</ul></div></section></div></section>`, css: cssMeuble }; };
  return Object.assign(h, { h: () => [2600, 1500] }); };

const V = TEINTES.conseil, VERTS = `--v1:${V.nuit['objet-2']};--v2:${V.nuit.objet};--v3:${V.nuit.h2};--v4:${V.nuit.fond};--v5:${V.jour['sol-s']}`, OUVRE = 'cover 24% cover 44%';
export const cssMeuble = `${cssElle}
@property --p{syntax:"<number>";inherits:true;initial-value:1}@property --o{syntax:"<number>";inherits:true;initial-value:0}
:is(.lx-h,.lx-br){${VERTS}}.lx-h{--ht:clamp(200px,28svh,276px);--ou:34px;position:relative;overflow:clip;background:var(--fond);color:var(--encre);padding-bottom:58px}
.lx-jo{position:absolute;inset:0;width:100%;height:100%}.jo-a{fill:var(--h2)}.jo-b{fill:var(--h3)}
.lx-so{position:absolute;inset:auto 0 0;height:104px;background:var(--sol-s);border-top:5px solid var(--mi)}
.lx-g{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);grid-template-rows:auto 1fr;column-gap:clamp(92px,8.6vw,124px);padding:0 var(--marge)}
.lx-tx{grid-area:1/1;outline:0;padding:clamp(96px,14svh,136px) 0 clamp(80px,15svh,150px);position:relative;z-index:4}
.lx-tx h1{font-size:calc(min(var(--a),var(--ah),var(--ap))*var(--ech));line-height:.98;letter-spacing:-.024em;text-wrap:balance}.lx-tx .lede{margin-top:clamp(16px,2.6svh,26px);font-size:clamp(18px,1.42vw,22px);line-height:1.46;color:var(--encre);max-width:29em;text-wrap:pretty}.lx-tx .ctas{margin-top:clamp(18px,3svh,30px)}.lx-tx .qui{margin-top:clamp(14px,2.4svh,24px);color:var(--encre)}
.lx-sy{display:contents}
.lx-ha{grid-area:1/2;height:var(--ht);position:relative;z-index:4;pointer-events:none}.lx-cr{position:absolute;left:65%;bottom:0;translate:-50% 0;height:calc(var(--ht) - 76px);width:auto;overflow:visible}.lx-hs{position:absolute;left:0;bottom:0;width:100%;height:auto;overflow:visible}
.lx-me{grid-area:1/2/3/3;margin-top:var(--ht);position:relative}
.lx-si{grid-area:2/1;position:relative;display:flex;flex-direction:column;justify-content:space-between}.lx-sx{position:sticky;top:clamp(84px,15svh,140px);margin-bottom:120px}/* la marge garde le texte au-dessus du chat */.lx-sx h2{font-size:calc(clamp(28px,2.9vw,46px)*var(--ech));line-height:1.04;text-wrap:balance}.lx-sx p{margin-top:16px;font-size:clamp(18px,1.32vw,20px);line-height:1.5;color:var(--encre);max-width:30em;text-wrap:pretty}
.lx-ch{--chat:var(--nuit);display:block;margin:0 0 -8px 12%;overflow:visible}
/* le meuble : un caisson de nuit, deux colonnes de tiroirs, quatre pieds */
.lx-l{list-style:none;margin:0;padding:16px 14px 0;position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px;background:var(--nuit);box-shadow:-20px 22px 0 color-mix(in srgb,var(--nuit) 30%,transparent)}
.lx-l::before{content:"";position:absolute;inset:-14px -12px auto;height:18px;background:var(--champ);box-shadow:inset 0 5px 0 var(--b64)}
.lx-l::after{content:"";position:absolute;inset:100% 0 auto;height:36px;background:linear-gradient(90deg,#0000 22px,var(--nuit) 0 66px,#0000 0 calc(100% - 66px),var(--nuit) 0 calc(100% - 22px),#0000 0)}
.lx-t{--q:max(var(--p),var(--o));position:relative;display:grid;grid-template-rows:var(--ou) 1fr;padding-bottom:calc(var(--ou) + 8px);color:var(--t)}
.lx-tr{position:absolute;z-index:1;inset:0 0 auto;height:calc(var(--ou)*2 + 6px);overflow:clip;background:var(--avant)}.lx-pa{position:absolute;left:0;top:0;width:100%;height:auto;overflow:visible;transform:translateY(calc((1 - var(--q))*14px))}
.lx-f{grid-row:2;position:relative;z-index:2;display:grid;grid-template-rows:auto auto 1fr auto;align-content:start;padding:18px 22px 12px;background:var(--h2);box-shadow:inset 0 4px 0 var(--bord),0 9px 0 var(--avant);transform:translateY(calc(var(--q)*var(--ou)))}.lx-f::before{content:"";position:absolute;inset:11px 8px 8px;border:2px solid var(--bord);opacity:.5;pointer-events:none}.lx-f>*{position:relative}
.lx-et{justify-self:start;display:grid;justify-items:center;gap:3px;color:var(--encre)}.lx-et span{padding:4px 12px 5px;background:var(--cone);border:3px solid var(--m-apps);box-shadow:-4px 5px 0 var(--avant);font-weight:700;font-size:16px;line-height:1.15}
.lx-f h3{margin-top:9px;font-size:clamp(20px,1.6vw,26px);line-height:1.13;letter-spacing:-.014em;color:var(--t);text-wrap:pretty}.lx-f .lx-d{margin-top:9px;font-size:17px;line-height:1.42;color:var(--t2);text-wrap:pretty}
.lx-f .lx-a{display:flex;align-items:center;margin-top:4px;min-height:44px;font-size:17px;font-weight:600}.lx-a a{color:var(--t);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px}.lx-a a::after{content:"";position:absolute;inset:-400px -22px -12px;z-index:1}.lx-f{clip-path:inset(calc((var(--q) + 1)*var(--ou)*-1) 0 -12px)}
.lx-co{flex:none;display:block;overflow:visible;transition:translate .2s}.co-o{fill:var(--avant)}.co-a{fill:var(--m-apps)}.co-b{fill:var(--cone)}
/* les papiers du tiroir : les mêmes que dans la page de la campagne */
.lx-pa .lf-f{fill:var(--papier)}.lx-pa .lf-b>.lf-f{fill:var(--b90)}.lx-pa .lf-c>.lf-f{fill:var(--lum)}.lx-pa .lf-d>.lf-f{fill:var(--m-agents)}.lx-pa .lf>.lf-g{fill:var(--b90)}.lx-pa .lf:not(.lf-a)>.lf-g{fill:var(--papier)}.lx-pa .lf>.lf-d{fill:var(--champ)}.lx-pa .lf>.lf-c{fill:var(--b76)}.lx-pa .lf>.lf-a{fill:var(--lum)}.lf-l{fill:none;stroke:var(--b76);stroke-width:1.400}.lf-q{fill:none;stroke:var(--papier);stroke-width:4;stroke-linecap:round}.lf-t{font-family:var(--texte);font-weight:800;letter-spacing:-.01em;fill:var(--encre)}
/* la plante */
.lx-po{position:absolute;z-index:3;top:calc(var(--ou) - 146px);left:-146px;overflow:visible;pointer-events:none;transform:translateY(calc(var(--q)*var(--ou)))}.lx-t:nth-child(even) .lx-po{left:auto;right:-146px;transform:translateY(calc(var(--q)*var(--ou))) scaleX(-1)}
.po-t{fill:none;stroke:var(--v3);stroke-width:7;stroke-linecap:round}.po-m{fill:var(--v3)}.po-a{fill:var(--v1)}.po-a2{fill:var(--v2)}.po-b{fill:var(--v2)}.po-b2{fill:var(--v3)}.po-c{fill:var(--v5)}.po-c2{fill:var(--v1)}.po-n{fill:none;stroke:var(--v4);stroke-width:2;stroke-linecap:round;opacity:.55}
.lx-t .po-f{transform:rotate(calc((1 - var(--q))*var(--pl))) scale(calc(.46 + .54*var(--q)))}
.ar-a{fill:var(--b52)}.ar-b{fill:var(--b76)}.ar-o{fill:var(--avant)}.ar-l{fill:none;stroke:var(--nuit);stroke-width:5}.lx-go{fill:none;stroke:var(--b52);stroke-width:3.4;stroke-linecap:round}
.lx-t:is(:hover,:focus-within){--o:1}.lx-t:hover .lx-co{translate:0 4px}.lx-t:hover a{text-decoration-thickness:4px}.lx-f:has(a:focus-visible){outline:4px solid var(--lum);outline-offset:-6px}.lx-a a:focus-visible{outline:0}
@media (prefers-reduced-motion:no-preference){.lx-t{transition:--o .34s cubic-bezier(.3,1.5,.5,1)}}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.lx-t{view-timeline:--lx-t block;animation:lx-ouvre linear both;animation-timeline:--lx-t;animation-range:${OUVRE}}@keyframes lx-ouvre{from{--p:0}to{--p:1}}}}
/* un nombre impair de campagnes : la dernière prend toute la largeur du meuble */
@media (min-width:1181px){.lx-t:last-child:nth-child(odd){grid-column:1/-1}.lx-t:last-child:nth-child(odd) .lx-pa{width:50%}}
@media (min-width:901px) and (max-width:1180px){.lx-g{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);column-gap:76px}.lx-l{grid-template-columns:minmax(0,1fr)}.lx-f{padding-inline:26px}}
@media (max-width:900px){.lx-h{--ht:clamp(120px,30vw,250px);padding-bottom:40px}.lx-f h3{margin-top:8px}.lx-g{display:block;padding:0}.lx-tx{padding:92px var(--marge) 20px}.lx-tx h1{font-size:calc(min(var(--am),72px)*var(--ech))}.lx-tx .lede{margin-top:12px;font-size:18px;line-height:1.42}.lx-tx .ctas{margin-top:16px}.lx-tx .btn{width:100%}.lx-tx .qui{margin-top:14px}
.lx-ha{height:var(--ht);margin:0 14px}.lx-cr{height:calc(var(--ht) - 8px)}.lx-me{margin:0 14px}
.lx-si{display:block;margin:0 14px;background:var(--nuit);color:var(--sur-champ);padding:calc(10.4vw + 6px) 20px 36px;position:relative}.lx-si::before{content:"";position:absolute;inset:-12px -6px auto;height:16px;background:var(--champ);box-shadow:inset 0 5px 0 var(--b64)}.lx-sx{position:static;margin:0}.lx-sx h2{font-size:calc(clamp(25px,6.9vw,40px)*var(--ech));color:var(--sur-champ)}.lx-sx p{margin-top:10px;font-size:17px;color:var(--sur-champ-2)}.lx-ch{display:none}
.lx-l{grid-template-columns:minmax(0,1fr);padding:0 10px;box-shadow:none}.lx-l::before{display:none}.lx-f{padding:16px 18px 10px}.lx-t .lx-po,.lx-t:nth-child(even) .lx-po{left:auto;right:34px;transform-origin:150px 150px;transform:translateY(calc(var(--q)*var(--ou))) scale(-.82,.82)}.lx-f h3{font-size:22px}}
@media (max-width:350px){.lx-tx .btn{padding-inline:8px;font-size:16.500px}}
`;
