import { TEINTES } from '../../kit-v15/teintes.mjs';
import { cssGens } from './technologies16-gens.mjs';
const J = (k) => TEINTES[k].jour;
export const css = `
.page{--tq-li:${J('agents').fond};--tq-li2:${J('agents').mi};--tq-ve:${J('conseil').fond};--tq-ve2:${J('conseil').mi};--tq-be:${J('apps').fond};--tq-be2:${J('apps').loin};--tq-be3:${J('apps').h2};--tq-co:${J('sites').fond};--tq-br:var(--sol)}
${cssGens}
@property --et{syntax:'<number>';inherits:true;initial-value:0}
@property --ou{syntax:'<number>';inherits:true;initial-value:26}
.tq-sy{position:absolute}.tq-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.page button.btn{border:0;font-family:inherit;cursor:pointer}
/* le cadran */
.tq-cad{display:block;overflow:visible}.tq-ca3{fill:var(--tq-be3)}.tq-ca0{fill:var(--nuit)}.tq-ca1{fill:var(--papier)}.tq-ca2{fill:var(--tq-be3)}.tq-ti{stroke:var(--nuit);stroke-width:2.5}.tq-tg{stroke-width:5}.tq-ch{font:800 31px/1 var(--titre);fill:var(--nuit)}
.tq-aig{transform-origin:0 0;rotate:calc((var(--et) - 2)*36deg)}.tq-ai{fill:var(--nuit)}.tq-ai0{fill:var(--papier)}.tq-ai1{fill:var(--lum)}
/* les portes */
.tq-ma{position:absolute;inset:0;width:100%;height:100%}.tq-ra{fill:var(--c3);opacity:.62}.tq-ar{fill:none;stroke:var(--b45);stroke-width:3;opacity:.7}.tq-mx{position:absolute;top:0;bottom:0;width:calc(9*var(--u));background:var(--ciel);left:calc(var(--tx3) - 122*var(--e) - 9*var(--u))}.tq-mx+.tq-mx{left:calc(var(--tx3) + 142*var(--e))}
.tq-g0{fill:var(--nuit)}.tq-g1{fill:none;stroke:var(--nuit);stroke-width:6}.tq-g2{fill:var(--b52)}
/* un bouton d'étage : il s'allume (jaune) sous la main et à l'étage où l'on est */
.tq-b{flex:none;display:grid;place-items:center;width:var(--tb,46px);height:var(--tb,46px);border-radius:50%;background:var(--papier);color:var(--nuit);font:800 calc(var(--tb,46px)*.46)/1 var(--titre);box-shadow:inset 0 0 0 3px var(--nuit),inset 0 0 0 6px var(--papier),inset 0 0 0 7.5px var(--b76);transition:background-color .2s,box-shadow .2s,translate .12s}
/* ── l'ouverture ── --ou : de combien chaque vantail est entrouvert ; le bouton, la plaque et les portes elles-mêmes l'ouvrent un peu plus */
.tq-ouv{--u:min(100vw/1440,100vh/872);--fx:41vw;--kc:.78;--pl:max(calc(184px + 76*var(--u)),18vw);--hl:calc(82px + 108*var(--u));--lt0:calc(26*var(--u));--fs:min(calc((100vw - var(--fx) - var(--pl) - 74*var(--u))/var(--ld)),calc((var(--fx) - var(--marge) - 20*var(--u))/var(--lg)),calc(100*var(--u)));--vx:calc(56*var(--u));--vd:calc(var(--pl) + 58*var(--u));--vy:calc(24*var(--u) + var(--nl)*.97*var(--fs) + 40*var(--u));--vz:calc(var(--ht) + 452*var(--e) - var(--hl) - 8px)}
.tq-h{background:var(--lum);color:var(--sur-champ);--t:var(--encre);--t2:var(--encre)}
.tq-cb{position:relative;overflow:clip;min-height:max(100vh,560px);transition:--et .55s cubic-bezier(.3,1.35,.5,1),--ou .45s cubic-bezier(.3,1.3,.5,1)}
@media (min-height:1601px){.tq-cb{min-height:900px}}
.tq-h .heros-texte{position:relative;z-index:3;display:block;max-width:none;padding:calc(var(--hl) + 24*var(--u)) 0 calc(40*var(--u));margin:0}
.tq-lin{position:absolute;inset:0 0 auto;height:var(--hl);z-index:2;background:var(--tq-be);box-shadow:inset 0 calc(-8*var(--u)) 0 var(--tq-be2),0 4px 0 var(--nuit)}
.tq-h .tq-cad{position:absolute;z-index:4;left:var(--fx);top:calc(var(--hl) - 152*var(--u)*var(--kc));width:calc(340*var(--u)*var(--kc));translate:-50% 0}
.tq-h .fil{position:absolute;z-index:4;left:var(--marge);top:84px;width:auto;margin:0;background:var(--tq-be)}.tq-h .fil li{color:var(--encre)}
.tq-pg,.tq-h h1 .a,.tq-t{transform:translateX(calc(-1*var(--ou)*var(--u)))}.tq-pd,.tq-h h1 .b,.tq-v{transform:translateX(calc(var(--ou)*var(--u)))}
.tq-p{position:absolute;z-index:1;top:var(--hl);bottom:0;overflow:hidden;background:var(--champ)}.tq-pg{left:-60px;width:calc(var(--fx) + 60px);box-shadow:inset calc(-13*var(--u)) 0 0 var(--ciel),inset calc(-16*var(--u)) 0 0 var(--b45)}.tq-pd{left:var(--fx);width:calc(100vw - var(--fx));box-shadow:inset calc(13*var(--u)) 0 0 var(--ciel),inset calc(16*var(--u)) 0 0 var(--b45)}
.tq-p::after{content:"";position:absolute;inset:0;box-shadow:inherit}
/* la vitre : un vrai trou dans le vantail de droite. Elle s'arrête au comptoir du palier : derrière, il n'y a que des gens */
.tq-pd{clip-path:polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,var(--vx) var(--vy),calc(100% - var(--vd)) var(--vy),calc(100% - var(--vd)) var(--vz),var(--vx) var(--vz),var(--vx) var(--vy))}
.tq-v{--tx3:calc(var(--mp) + 2.5*(100vw - 2*var(--mp) - 3*var(--ec))/4 + 2*var(--ec) - var(--fx) - var(--vx) - 26*var(--u));position:absolute;z-index:2;left:calc(var(--fx) + var(--vx));right:var(--vd);top:calc(var(--hl) + var(--vy));height:calc(var(--vz) - var(--vy));box-shadow:0 0 0 calc(9*var(--u)) var(--ciel),0 0 0 calc(12*var(--u)) var(--b45)}
.tq-gr{position:absolute;z-index:3;left:0;top:var(--hl);height:calc(100% - var(--hl));width:max(0px,min(var(--marge) - 26px,max(38px,var(--marge) - 32*var(--u) - 40px)))}
/* les gens dans l'ouverture, pour la page qui ne bouge pas : à la place exacte où le palier les montrera */
.tq-fd{position:absolute;z-index:0;inset:var(--hl) 0 auto;height:calc(var(--vz) + 8px);overflow:hidden;background:var(--lum)}.tq-fd span{--cw:calc((100vw - 2*var(--mp) - 3*var(--ec))/4);position:absolute;top:calc(var(--ht) - var(--hl) + 12*var(--e) + var(--bs));left:calc(var(--mp) + var(--i)*(var(--cw) + var(--ec)) + var(--cw)/2 - 164*var(--e));width:calc(328*var(--e));height:calc(440*var(--e))}.tq-fd span::before{content:"";position:absolute;inset:-500px -20px 0;background:var(--cone);clip-path:polygon(34% 0,66% 0,100% 100%,0 100%)}.tq-fd svg{position:relative;display:block;width:100%;height:100%}.tq-cb::after{content:"";position:absolute;z-index:0;inset:calc(var(--hl) + var(--vz) + 8px) 0 0;background:var(--champ)}
.tq-fb{display:none}
.tq-h h1 :is(.a,.b),.tq-t{background:var(--champ) text}.tq-h h1 :is(.a,.b){padding-block:.14em;margin-block:-.14em}.tq-h h1{position:relative;font-size:var(--fs);line-height:.97}.tq-h h1 .ph{display:grid;grid-template-columns:var(--fx) 1fr}
.tq-h h1 .a{text-align:right;padding-right:calc(26*var(--u));white-space:nowrap}.tq-h h1 .b{padding-left:calc(26*var(--u));white-space:nowrap}.tq-h h1 .b .l{display:block}
.tq-t{position:relative;margin-left:calc(var(--marge) + var(--lt0));width:calc(var(--fx) - var(--marge) - 70*var(--u));padding-top:calc(24*var(--u))}
.tq-h .lede{max-width:none;margin:0!important;color:var(--sur-champ);font-size:clamp(17px,calc(19.5*var(--u)),22px);line-height:1.46}
.tq-h .ctas{margin-top:calc(22*var(--u))}.tq-h .ctas .btn{min-height:max(48px,calc(58*var(--u)))}.tq-h .tq-me{margin-top:calc(14*var(--u));font-size:var(--petit);line-height:1.4;color:var(--sur-champ-2);max-width:30em}
.tq-pq{position:absolute;z-index:3;right:0;width:var(--pl);top:var(--hl);bottom:0;background:var(--tq-be);box-shadow:-4px 0 0 var(--nuit),inset calc(14*var(--u)) 0 0 var(--tq-be2)}
.tq-ta{position:absolute;right:calc(34*var(--u));bottom:calc(-108*var(--u));width:calc(176*var(--u));overflow:visible}.tq-ta .tq-om2{fill:var(--tq-be2)}
.tq-pq ol{list-style:none;padding:0;position:absolute;left:calc(30*var(--u));right:54px;top:calc(34*var(--u));background:var(--papier);box-shadow:0 0 0 3px var(--nuit),-8px 9px 0 3px var(--tq-be2);border-radius:6px;padding:calc(12*var(--u)) 0}
.tq-pq a{--tb:calc(46*var(--u));display:flex;align-items:center;gap:10px;min-height:calc(74*var(--u));padding:4px 6px 4px 12px;color:var(--encre);font-size:16px;font-weight:700;line-height:1.16;text-decoration:none}
.tq-pq a:hover .tq-b,.tq-pq a:focus-visible .tq-b{background:var(--lum);box-shadow:inset 0 0 0 3px var(--nuit),0 0 0 4px var(--tq-be)}.tq-pq a:hover{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}.tq-pq a:active .tq-b{translate:0 2px}
.tq-pq li:last-child .tq-b{background:var(--lum)}
${[1, 2, 3, 4].map((k) => `.tq-cb:has(.tq-v${k}:is(:hover,:focus-visible)){--et:${k}}`).join('')}
.tq-cb:has(:is(.tq-t .btn,.tq-p,.tq-pq a):is(:hover,:focus-visible)){--ou:40}
@media (min-width:901px) and (max-width:1100px){.tq-h{--kc:.66;--hl:calc(98px + 108*var(--u))}.tq-h .fil{top:61px}}
@media (min-width:1800px){.tq-h{--kc:.7}}@media (min-width:2200px){.tq-h{--kc:.6}}
@media (max-width:900px){
/* le téléphone : la même porte, couchée. Un vantail en haut, avec le titre d'une traite ; un vantail en bas, avec la phrase et le bouton ; entre les deux, les gens */
.tq-ouv{--u:calc(min(100vw,560px)/390);--hl:calc(108px + 58*var(--u));--fs:min(calc((100cqi - 2*var(--marge))/9.62),calc(46*var(--u)))}.tq-h{container-type:inline-size}
.tq-cb{min-height:0;display:flow-root}
.tq-h .heros-texte{padding:var(--hl) 0 0}
.tq-h .fil{top:66px;left:var(--marge);right:var(--marge)}
.tq-h .tq-cad{left:50%;width:calc(136*var(--u));top:calc(var(--hl) - 59*var(--u))}
.tq-lin{box-shadow:inset 0 -5px 0 var(--tq-be2),0 3px 0 var(--nuit)}
.tq-p,.tq-v,.tq-gr,.tq-pq,.tq-fd,.tq-cb::after{display:none}
.tq-pg,.tq-h h1 .a,.tq-t,.tq-pd,.tq-h h1 .b,.tq-v{transform:none}
.tq-h h1,.tq-t{--ry:color-mix(in srgb,var(--c3) 62%,var(--champ));padding:0 var(--marge)}
.tq-h h1{padding-block:calc(17*var(--u)) calc(22*var(--u));line-height:1.02;background:repeating-conic-gradient(from 90deg at 50% 0,var(--ry) 0 6deg,var(--champ) 6deg 15deg) var(--champ);box-shadow:inset 0 calc(-9*var(--u)) 0 var(--ciel),inset 0 calc(-11*var(--u)) 0 var(--b45)}.tq-h h1 :is(.ph,.a,.b,.b .l){display:inline;padding:0;white-space:normal}
.tq-t{margin:0;width:auto;padding-block:calc(30*var(--u)) 24px;background:repeating-conic-gradient(from -90deg at 50% 100%,var(--ry) 0 6deg,var(--champ) 6deg 15deg) var(--champ);box-shadow:inset 0 calc(9*var(--u)) 0 var(--ciel),inset 0 calc(11*var(--u)) 0 var(--b45)}
.tq-h .lede{font-size:17px;line-height:1.46}.tq-h .ctas{margin-top:14px}.tq-h .ctas .btn{min-height:56px;--ombre:var(--nuit)}.tq-h .tq-me{margin-top:12px}
/* par la fente, les gens regardent par-dessus le vantail du bas, les mains sur son bord */
.tq-fb{--f:calc(.5*var(--u));display:block;position:relative;width:100%;max-width:none;z-index:1;height:calc(182*var(--u));margin-bottom:calc(-18*var(--u));background:linear-gradient(var(--lum) 0 0) 0 0/100% calc(100% - 18*var(--u)) no-repeat;overflow:hidden}.tq-fb::before{content:"";position:absolute;inset:0 0 calc(18*var(--u));background:var(--cone);clip-path:polygon(-8% 100%,4% 0,21% 0,33% 100%,18% 100%,29% 0,46% 0,57% 100%,43% 100%,54% 0,71% 0,82% 100%,67% 100%,79% 0,96% 0,108% 100%)}.tq-fb span{position:absolute;bottom:calc(-110*var(--f));left:calc(50% + (var(--i) - 1.5)*98*var(--u) - 164*var(--f));width:calc(328*var(--f));height:calc(440*var(--f))}.tq-fb span>svg:first-child{clip-path:inset(-60px -60px calc(110*var(--f) + 18*var(--u)))}.tq-fb svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
}
@media (max-width:900px) and (max-height:700px){
.tq-ouv{--hl:calc(90px + 46*var(--u))}.tq-h .fil{top:59px}.tq-h .tq-cad{width:calc(108*var(--u));top:calc(var(--hl) - 47*var(--u))}
.tq-h h1{padding-block:calc(13*var(--u)) calc(13*var(--u))}.tq-t{padding-block:calc(21*var(--u)) 24px}.tq-h .ctas{margin-top:11px}
.tq-h .lede{line-height:1.4}.tq-fb{--f:calc(.36*var(--u));height:calc(118*var(--u));margin-bottom:calc(-13*var(--u));background-size:100% calc(100% - 13*var(--u))}.tq-fb::before{bottom:calc(13*var(--u))}.tq-fb span>svg:first-child{clip-path:inset(-60px -60px calc(110*var(--f) + 13*var(--u)))}
}
/* sous 360 px, le nom et le bouton de l'en-tête finissent bord à bord : le nom se range plus vite, avant que le bouton n'arrive */
@media (max-width:359px) and (prefers-reduced-motion:no-preference){.page .entete .mot{transition-duration:.3s,.1s}}
@media (max-width:900px) and (max-height:600px){.tq-t{display:flex;flex-direction:column}.tq-h .ctas{order:-2;margin-top:0}.tq-h .tq-me{order:-1;margin:9px 0 12px}.tq-t{padding-top:calc(18*var(--u))}}
/* ── le mouvement de l'ouverture : l'aiguille descend de 4 à R, puis les portes s'entrouvrent. Une fois, moins de deux secondes */
@media (prefers-reduced-motion:no-preference){
.tq-fb span{animation:tq-pointe .7s cubic-bezier(.3,1.35,.5,1) calc(.55s + var(--i)*.14s) backwards}@keyframes tq-pointe{from{transform:translateY(calc(330*var(--f)))}}
.tq-cb{animation:tq-arrive 1.2s cubic-bezier(.5,.02,.2,1) .1s backwards,tq-entre .62s cubic-bezier(.3,1.25,.5,1) 1.2s backwards}@keyframes tq-arrive{from{--et:4}}@keyframes tq-entre{from{--ou:0}}
}
/* ── au bureau, les portes s'ouvrent sous le défilement, et le palier est derrière : le même, à sa place exacte */
@media (min-width:901px) and (min-height:560px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){
.tq-ouv{display:grid;grid-template-columns:minmax(0,1fr)}.tq-o1,.tq-o2{grid-area:1/1}.tq-o1{position:relative;z-index:2;height:148vh;pointer-events:none}.tq-o2{position:relative;z-index:1}.tq-o2::after{content:"";display:block;height:48vh}
.tq-h{position:sticky!important;top:0;height:100vh;background:none}.tq-cb::after{display:none}.tq-cb{min-height:0;height:100vh}.tq-o2{background:var(--tq-be)}.tq-o2>.tq-r{position:sticky;top:0}
.tq-fd{display:none}.tq-h :is(.fil,.tq-pg,.tq-pd,.tq-t,.tq-pq,h1 .a,h1 .b){pointer-events:auto}
.tq-ouv:has(.tq-r :focus-visible) .tq-o1{visibility:hidden}
.tq-pg,.tq-h h1 .a,.tq-t,.tq-gr{animation:tq-eg linear both;animation-timeline:scroll(root block);animation-range:0px 30vh}
.tq-pd,.tq-h h1 .b,.tq-v{animation:tq-ed linear both;animation-timeline:scroll(root block);animation-range:0px 42vh}
.tq-pq{animation:tq-em linear both;animation-timeline:scroll(root block);animation-range:18vh 42vh}
.tq-lin,.tq-h .tq-cad,.tq-h .fil{animation:tq-eh linear both;animation-timeline:scroll(root block);animation-range:14vh 42vh}
@keyframes tq-eg{99.9%{visibility:visible}to{translate:calc(-1*var(--fx) - 40px) 0;visibility:hidden}}@keyframes tq-ed{99.9%{visibility:visible}to{translate:calc(100vw - var(--fx) + 20px) 0;visibility:hidden}}@keyframes tq-em{99.9%{visibility:visible}to{translate:calc(var(--pl) + 20px) 0;visibility:hidden}}@keyframes tq-eh{99.9%{visibility:visible}to{translate:0 calc(-1*var(--hl) - 40px);visibility:hidden}}
.tq-h .tq-cad{translate:-50% 0}@keyframes tq-ec{99.9%{visibility:visible}to{translate:-50% calc(-1*var(--hl) - 40px);visibility:hidden}}.tq-h .tq-cad{animation-name:tq-ec}
}}
`;
