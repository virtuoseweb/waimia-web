import { fil } from '../../kit-v15/heros.mjs'; import { teinte, TEINTES } from '../../kit-v15/teintes.mjs';
import { chat } from '../../kit-v15/scenes/chat.mjs'; import { calque, devanture, leStore, trottoir, pied, chaise, leChat, dessus, objetsRdv } from './contact7-decor.mjs';
// une adresse e-mail ou un numéro écrits dans un texte s'ouvrent d'un toucher
export const lie = (s) => s.replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, (m) => `<a href="mailto:${m}">${m}</a>`).replace(/\+\d[\d ]{8,}\d/g, (t) => `<a class="insec" href="tel:${t.replace(/ /g, '')}">${t}</a>`);
export const heros = (T, { avatar, simon, objets = objetsRdv() }) => { const [c1, ...reste] = T.chemins, [l1, l2] = T.h1.split(/(?<=,) /);
  return `<section class="heros claire ct-heros" id="heros" style="${teinte('bleu', 'jour')}"><div class="heros-corps">
<div class="heros-scene ct-scene" aria-hidden="true"><div class="ct-boite"><div class="ct-mur">${calque(`${trottoir()}${devanture()}`)}${calque(leStore(), 'ct-sto')}</div>
<div class="ct-simon"><svg class="ct-dossier" viewBox="0 0 470 442" aria-hidden="true" focusable="false"><path fill="none" stroke="var(--nuit)" stroke-width="14" stroke-linecap="round" d="M46 442V338Q46 300 84 294M448 442V338Q448 300 410 294"/></svg><img src="${simon}" alt="" width="500" height="500"></div>
<div class="ct-fige">${calque(`${pied()}${dessus(objets)}${leChat({ x: 782, y: 726, sol: 850 })}${chaise(784)}`)}</div></div>
<svg class="ct-chat-m" viewBox="0 0 90 90" aria-hidden="true" focusable="false">${chat({ x: 40, y: 88, e: 1.35, sens: 1, pose: 'assis' })}</svg></div>
<div class="heros-texte texte-haut ct-texte" id="contenu" tabindex="-1">${fil([['Accueil', '/'], ['Contact']])}<h1 class="titre"><span class="g">${l1}</span> <span class="g">${l2}</span></h1><p class="lede">${T.reponse}</p>
<div class="ct-un"><p class="ct-cas">${c1[0]}</p><div class="ct-agir">${c1[1].replace('<a ', '<a class="btn ct-b1" ')}<p class="ct-qui"><img src="${avatar}" alt="Simon Beros" width="56" height="56"><span>${T.qui}</span></p></div><p class="ct-puis">${c1[2]}</p></div>
<ul class="ct-chemins">${reste.map(([a, b], i) => `<li class="ct-c${i + 2}"><span>${a}</span><span>${lie(b)}</span></li>`).join('')}</ul></div>
</div></section>`; };

export const cssHeros7 = `
.ct-chat-m{display:none}
.page.ct{--sol-t:${TEINTES.bleu.jour['sol-s']}}
.ct-heros{isolation:auto;overflow:visible;overflow-x:clip}
.ct-heros .heros-corps{min-height:var(--hh);padding-top:82px}
.ct-scene{overflow:clip;z-index:0;background:var(--fond)}
.ct-boite{position:absolute;right:var(--rx);top:calc(var(--ty) - 639*var(--u));width:calc(1440*var(--u));height:calc(900*var(--u))}
.ct-mur{position:absolute;inset:0}
.ct-simon{position:absolute;left:calc(900*var(--u));top:calc(206*var(--u));width:calc(470*var(--u));height:calc(442*var(--u));overflow:clip}.ct-simon img{position:absolute;left:0;top:0;width:100%;height:auto;aspect-ratio:1}.ct-dossier{position:absolute;inset:0;width:100%;height:100%}
.ct-texte{z-index:3;--col:min(700px,46.5vw);--air:clamp(10px,calc((100svh - 640px)*.1),26px);padding-top:clamp(0px,calc((100svh - 700px)*.1),20px);padding-bottom:calc(var(--hh)*.02)}
.ct-heros h1{--t1:clamp(38px,min(4.65vw,7.9vh),76px);line-height:1}.ct-heros .fil{margin-bottom:clamp(2px,1.4vh,18px)}
.ct-heros .lede{font-size:clamp(17px,min(1.34vw,2.2vh),21px);line-height:1.48;max-width:min(620px,44vw);color:var(--t2)}.ct-heros .lede b{color:var(--t)}
.ct-un{margin-top:var(--air);display:grid;gap:clamp(6px,1vh,10px);justify-items:start}.ct-cas{font-weight:700;font-size:18px;line-height:1.3}.ct-agir{display:flex;align-items:center;gap:14px 20px}.ct-agir .btn{white-space:nowrap}.ct-qui{display:flex;align-items:center;gap:12px;font-size:17px;line-height:1.25;max-width:17.5em}.ct-qui img{width:56px;height:56px;border-radius:50%;object-fit:cover;background:var(--b64);flex:none}.ct-puis{font-size:17px;line-height:1.35;color:var(--t2)}
.ct-chemins{list-style:none;padding:0;margin-top:var(--air)!important;display:grid;font-size:17px;line-height:1.35;width:100%;max-width:636px}.ct-chemins li{display:grid;grid-template-columns:minmax(0,17.6em) minmax(0,1fr);gap:0 14px;align-items:center;min-height:clamp(44px,5.4vh,50px)}.ct-chemins li>span:last-child{line-height:1.25}.ct-chemins li>span:first-child{color:var(--t2)}
.ct-chemins a{font-weight:700;text-decoration-thickness:2px;text-underline-offset:5px;display:inline-flex;align-items:center;min-height:44px;transition:text-underline-offset .18s,text-decoration-thickness .18s}.ct-chemins a:hover{text-decoration-thickness:4px;text-underline-offset:7px}
@supports (animation-timeline:view()){@media (min-width:901px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){
.ct-simon{transform-origin:50% 100%;animation:ct-recule linear both;animation-timeline:scroll(root block);animation-range:0px var(--fin)}@keyframes ct-recule{26%{transform:translate(calc(-22*var(--u)),calc(126*var(--u))) scale(1.04)}46%{transform:translate(calc(-66*var(--u)),calc(206*var(--u))) scale(1.09)}66%{transform:translate(calc(-128*var(--u)),calc(262*var(--u))) scale(1.14)}to{transform:translate(calc(-260*var(--u)),calc(330*var(--u))) scale(1.24)}}
.ct-mur{animation:ct-mur linear both;animation-timeline:scroll(root block);animation-range:0px var(--fin)}@keyframes ct-mur{30%{transform:translate(calc(-14*var(--u)),calc(16*var(--u)))}60%{transform:translate(calc(-54*var(--u)),calc(34*var(--u)))}to{transform:translate(calc(-130*var(--u)),calc(60*var(--u)))}}
}}
@media (min-width:901px) and (max-width:1400px){.ct-chemins{font-size:16px}}
@media (min-width:901px) and (max-width:1240px){.ct-texte{--col:43.5vw}.ct-agir{gap:14px}.ct-agir .btn{padding-inline:16px}.ct-qui{font-size:16px;line-height:1.2;max-width:14em;gap:10px}.ct-qui img{width:48px;height:48px}.ct-chemins{width:calc(100% + 26px);gap:9px}.ct-chemins li{grid-template-columns:minmax(0,1fr);gap:0;min-height:44px}.ct-chemins a{min-height:44px;margin-block:-10px}}
/* chaque chemin réveille quelque chose : « Réserver » fait descendre le chat et tire votre chaise, « Écrire » retourne la fiche posée sur la table, l'adresse et le numéro allument la vitrine */
.page.ct:has(.ct-b1:is(:hover,:focus-visible)) .ct-chaise{transform:translateX(-22px) rotate(-1.4deg)}.page.ct:has(:is(.ct-c3,.ct-c4) a:is(:hover,:focus-visible)) .ct-mur .dv-v1{fill:var(--lum)}.page.ct:has(:is(.ct-c3,.ct-c4) a:is(:hover,:focus-visible)) .ct-mur .dv-v2{fill:var(--detail)}
.ct-chaise{transform-box:fill-box;transform-origin:50% 100%}
@media (prefers-reduced-motion:no-preference){.ct-chaise{transition:transform .34s steps(4,end) .2s}.page.ct:has(:is(.ct-c3,.ct-c4) a:is(:hover,:focus-visible)) .ct-mur :is(.dv-v1,.dv-v2){animation:ct-eclaire .42s steps(1) both}@keyframes ct-eclaire{0%{fill:var(--b76)}18%{fill:var(--lum)}38%{fill:var(--b76)}56%{fill:var(--lum)}}}
@media (min-width:901px) and (prefers-reduced-motion:no-preference){.ct-plateau .ct-fiche{transition:rotate .5s cubic-bezier(.4,0,.2,1),scale .5s cubic-bezier(.4,0,.2,1)}.page.ct:has(.ct-c2 a:is(:hover,:focus-visible)) .ct-plateau .ct-fiche{rotate:-11deg;scale:1.07}}
`;
