import { textes } from '../../kit-v15/textes.mjs'; import { teinte } from '../../kit-v15/teintes.mjs';
import { p, g, svg, fil, noeud, boutNet, aiguille, bobine, rond, oeillet, punaise } from './sources15-fil.mjs';
import { rapport } from './sources15-objets.mjs';
const T = await textes('sources-methodologie'), S = T.etiquettes;

const colis = (ouvert) => `${p('c1', 'M-78 -74H78V0H-78Z')}${p('c2', 'M30 -74H78V0H30Z')}${ouvert ? `${p('c4', 'M-70 -96H70L78 -74H-78Z')}${p('c5', 'M-78 -74L-112 -96L-100 -110L-70 -96ZM78 -74L112 -98L98 -112L70 -96Z')}${p('c3', 'M-78 -74L-96 -44L-24 -44L-8 -74ZM78 -74L98 -46L30 -44L-8 -74Z')}` : p('c3', 'M-84 -92H84V-68H-84Z')}`;
const OA = oeillet(205, 110, 11);
const omb = (rx) => `<ellipse class="tf-om tf-sol2" cx="138" cy="160" rx="${rx}" ry="10"/>`;
const BOUTS = [
  `<g class="tf-q0">${fil('M150 -30C150 8 62 -12 -14 22C-36 34 -34 70 -14 84', { e: 7, o: 3 })}<clipPath id="tf-m1"><path d="M-50 -20H304L299 14L306 36L300 62L307 88L301 112L305 140H-50Z"/></clipPath><g clip-path="url(#tf-m1)">${g(-4, 34, rapport([[160, 232], [800, 932]], { epingle: [] }), { e: .4 })}${p('ra0', 'M284 70H320V114H284Z')}</g>${fil('M-14 84C10 98 52 82 90 89', { e: 7, o: 3 })}${fil(rond(124, 88.4, 28), { e: 7, o: 2 })}${noeud(94, 89, { e: .62, a: 14 })}</g>`,
  `<g class="tf-q1">${fil('M150 -14C152 30 184 42 172 80C164 106 132 106 138 138', { e: 8, o: 9 })}${boutNet(138.5, 141, { a: 82, e: 9.5 })}</g>`,
  `${omb(84)}<g class="tf-q2">${g(150, 156, colis(0))}${fil('M150 66L150 156', { e: 7, o: 0 })}${fil('M150 -30C146 20 156 34 150 58', { e: 7, o: 3 })}${fil('M148 62C104 24 92 72 148 64', { e: 7, o: 2 })}${fil('M152 62C196 24 208 72 152 64', { e: 7, o: 2 })}${noeud(150, 63, { e: .6 })}</g>`,
  `${omb(84)}${g(150, 156, colis(1))}<g class="tf-q3">${fil('M150 -44C150 6 196 8 190 26', { e: 7, o: 3 })}${aiguille(190, 25, { a: 118, e: .74 })}</g>`,
  `<g class="tf-q4">${g(150, 160, bobine(.85), { e: .46 })}${fil('M150 -40C146 14 66 26 70 62C74 88 106 92 122 94', { e: 7, o: 3 })}</g>`,
  `<g class="tf-q5">${p('au0', 'M176 74H300V170H176Z')}${p('au1', 'M186 64H310V160H186Z')}${p('au2', 'M222 86H290M222 106H296M222 126H276')}${OA.fond}${fil('M94 96C116 134 158 150 204 112', { e: 7, o: 3, c: 'tf-pal' })}${OA.dessus}${fil('M150 -30C150 24 84 40 90 84', { e: 7, o: 3 })}${noeud(92, 92, { e: .7, a: 60 })}</g>`,
];
const o = oeillet(150, 48, 15), K = [10, 10, 15, 15, 15, 12], clou = (x) => punaise(x, 5, .62);
const gauche = (k) => svg('0 0 300 70', `${o.fond}${fil(`M${-k} 5C40 31 104 36 150 48`, { e: 7, o: 3 })}${o.dessus}${clou(-k)}${clou(300 + k)}`, 'tf-ga'), droite = (k) => svg('0 0 300 70', fil(`M150 48C196 36 260 31 ${300 + k} 5`, { e: 7, o: 3 }), 'tf-gb');
const ARRIVE = svg('0 0 300 70', fil('M98 -84C98 -34 92 -10 142 -10C206 -10 290 -34 310 5', { e: 7, o: 3 }), 'tf-gb tf-gc'), DESCEND = svg('0 0 440 640', fil('M440 0C424 40 432 130 430 212C428 340 428 432 372 484C322 530 244 500 252 434C260 378 336 384 334 452C330 556 190 566 112 556C48 548 12 590 0 640', { e: 9.5, o: 4 }), 'tf-gd', ' preserveAspectRatio="none"');
const une = (c, i) => `<li class="tf-eti tf-eti${i}">${i ? '' : DESCEND}${i === 1 ? ARRIVE : ''}${droite(K[i])}<div class="tf-tag"><div class="tf-dit"><h3>${c.t}</h3>${c.marque ? `<p class="tf-mar">${c.marque}</p>` : ''}<p><b>${S.libelles.dit}</b> ${c.dit}</p></div><p class="tf-tait"><b>${S.libelles.tait}</b> ${c.tait}</p></div>${gauche(K[i])}${svg('0 0 300 168', BOUTS[i], 'tf-bt', ' data-visuel')}<p class="tf-ou">${c.ou.replace(/<a (?=[^>]*>[^<]{1,10}<)/g, '<a class="tf-nw" ')}</p></li>`;
export const etiquettes = () => `<section class="s s-teinte tf-e" id="etiquettes" aria-labelledby="t-etiquettes" style="${teinte('bleu', 'jour')}"><span class="tf-bord" aria-hidden="true"></span><div class="tf-et"><h2 class="titre" id="t-etiquettes">${S.h2}</h2><p class="tf-int">${S.intro}</p></div><ul class="tf-ets">${S.choix.map(une).join('')}</ul></section>`;

export const css = `
@property --h{syntax:'<number>';inherits:true;initial-value:0}
.tf-c1{fill:var(--b76)}.tf-c2{fill:var(--b64)}.tf-c3{fill:var(--b90);stroke:var(--b64);stroke-width:1.500;stroke-linejoin:round}.tf-c4{fill:var(--nuit)}.tf-c5{fill:var(--b64)}.tf-au0{fill:var(--mi)}.tf-au1{fill:var(--papier)}.tf-au2{fill:none;stroke:var(--b76);stroke-width:6;stroke-linecap:round}
.page .tf-e{--fs:var(--h2);background:var(--h2);padding-top:0;overflow:clip}
/* le chant de la table : la section commence juste dessous */
.tf-bord{display:block;position:relative;z-index:3;height:26px;margin-inline:-100vw;background:var(--c3);box-shadow:0 14px 0 var(--mi)}
.tf-et{padding-top:clamp(56px,9vh,92px)}.tf-e h2{font-size:clamp(34px,3.750vw,55px);line-height:1;text-wrap:balance}.page .tf-int{font-size:20px;margin-top:18px;max-width:26em;color:var(--encre)}
.tf-ets{--g:28px;--r:clamp(34px,5vh,54px);list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:var(--r) var(--g)}
.tf-eti{position:relative;container-type:inline-size;flex:0 0 calc((100% - 3*var(--g))*.232);--h:0;transition:--h .7s cubic-bezier(.3,1.7,.5,1)}.tf-eti0,.tf-eti1{flex-basis:calc((100% - 2*var(--g))/3)}.tf-eti0{margin-left:calc((100% - 2*var(--g))/3 + var(--g))}.tf-eti5{flex-basis:calc((100% - 3*var(--g))*.304)}
.tf-eti:is(:hover,:focus-within,.tf-on){--h:1}
.tf-ga,.tf-gb{position:absolute;top:0;left:0;width:100%;height:auto;overflow:visible;pointer-events:none}.tf-gb{z-index:0}.tf-gc,.tf-gd{display:none}.tf-gd{position:absolute;z-index:0;top:7px;right:calc(100% + 14px);width:calc(100cqw + var(--g));height:calc(100% + var(--r) - 3px);overflow:visible;pointer-events:none}.tf-ga{z-index:2}
/* l'étiquette tourne autour de son œillet : (150, 48) dans la guirlande, qui fait 300 de large */
.tf-tag{position:relative;z-index:1;margin-top:28px;transform-origin:50% calc(16cqw - 28px);isolation:isolate}
.tf-tag::before,.tf-dit::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--papier);clip-path:polygon(0 34px,34px 0,calc(100% - 34px) 0,100% 34px,100% 100%,0 100%)}.tf-tag::before{background:var(--mi);translate:-9px 10px}
.tf-dit{position:relative;padding:calc(21.500cqw - 14px) 24px 18px}.tf-e h3{font-size:clamp(24px,2vw,31px);line-height:1.06;letter-spacing:-.022em;font-weight:800;text-wrap:balance}
.page .tf-e .tf-tag p{font-size:18px;line-height:1.4;margin-top:10px;max-width:none}.page .tf-tag .tf-mar{font-size:16px;color:var(--encre-2);margin-top:5px;font-weight:600}
.tf-tag b{display:block;font-size:16px;font-weight:700}.tf-dit p{color:var(--encre)}.page .tf-e .tf-tait{margin:0;padding:15px 24px 20px;background:var(--nuit);color:var(--sur-champ);font-weight:600;font-size:19px}.page .tf-e .tf-tait b{color:var(--detail)}
.tf-bt{display:block;width:min(100%,330px);height:auto;margin:-2px auto 0;overflow:visible;position:relative;z-index:0}
.tf-q0{transform:rotate(calc(var(--h)*-5deg));transform-origin:124px 88px}.tf-q1{transform:translateY(calc(var(--h)*-26px)) rotate(calc(var(--h)*13deg));transform-origin:150px -14px}.tf-q2{transform:translateY(calc(var(--h)*-15px))}.tf-sol2{transform:scale(calc(1 - var(--h)*.18),1);transform-origin:138px 160px}.tf-eti3 .tf-sol2{transform:none}
.tf-q3{transform:translate(calc(var(--h)*-9px),calc(var(--h)*17px))}.tf-q4{transform:rotate(calc(var(--h)*7deg));transform-origin:216px 166px}.tf-q5{transform:translate(calc(var(--h)*-10px),calc(var(--h)*-14px)) rotate(calc(var(--h)*-3deg));transform-origin:92px 92px}
.page .tf-ou{font-size:17px;margin-top:14px;text-align:center;color:var(--encre);max-width:none}.tf-ou a{font-weight:700;text-underline-offset:4px;text-decoration-thickness:2px}.tf-ou a:hover{text-decoration-thickness:4px}@media (min-width:641px){.tf-ou a{white-space:nowrap}}
@media (min-width:1101px){.tf-gc,.tf-gd{display:block}.tf-et{z-index:1;position:absolute;left:var(--marge);width:calc((100% - 2*var(--marge))*.31)}.tf-ets{padding-top:clamp(40px,6vh,60px)}}
@media (max-width:1100px){.tf-eti,.tf-eti0,.tf-eti1,.tf-eti5{flex-basis:calc(50% - var(--g)/2);margin-left:0}.tf-ets{margin-top:62px}}
@media (max-width:900px){.tf-bord{display:none}}
@media (max-width:640px){.tf-eti,.tf-eti0,.tf-eti1,.tf-eti5{flex-basis:100%}.tf-dit{padding-inline:20px;padding-bottom:14px}.page .tf-e .tf-tait{padding:13px 20px 17px}.tf-eti{display:grid;grid-template-columns:clamp(124px,43vw,168px) minmax(0,1fr);align-items:center;column-gap:18px}.tf-tag{grid-column:1/-1}.tf-bt{width:100%}.page .tf-ou{text-align:left;margin-top:12px}}
@media (prefers-reduced-motion:reduce){.tf-eti{transition:none}}
`;
