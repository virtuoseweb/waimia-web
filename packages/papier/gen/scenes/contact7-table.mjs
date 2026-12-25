import { calque, pied, chaise, leChat } from './contact7-decor.mjs';
export const plateau = ({ id, corps, classe = '', style = '' }) => `<section class="s s-papier ct-plateau ${classe}" id="${id}" aria-labelledby="t-${id}" style="${style}"><div class="ct-bascule"><div class="ct-vif" aria-hidden="true">${calque(`${pied()}${leChat({ x: 782, y: 726, sol: 850 })}${chaise(784)}`)}</div><div class="ct-plan"><div class="ct-nappe" aria-hidden="true"><span class="ct-disque"></span><span class="ct-dessus"></span></div><div class="ct-pose">${corps}</div></div></div></section>`;

export const cssTable = `
.page.ct{--hh:max(100vh,640px);--hh:max(100svh,640px);--u:min(100vw/1440,var(--hh)/900,1.25px);--rx:max(0px,(100vw - 1660px)/2);--fin:calc(var(--hh) - 76px);--descend:calc(max(0px,100vw - 2*var(--marge) - 1312*var(--u))*.2);--ty:max(var(--hh)*.71,var(--hh) - 261*var(--u))}@media (min-height:1601px){.page.ct{--hh:900px}}
/* le dessus de la table : un cercle si grand que son bord n'est plus qu'un arc en haut de la section */
.ct-plateau{padding:0;background:var(--sol-t);overflow-x:clip;clip-path:inset(-220vh 0 0 0)}
/* fenêtre large et basse : le bord de la table descend plus vite que le titre n'est posé, il descend d'autant */
.ct-pose{position:relative;padding:calc(104*var(--u) + var(--descend)) var(--marge) calc(64*var(--u))}
.ct-nappe{position:absolute;inset:0;overflow:clip}.ct-disque,.ct-dessus{position:absolute;left:50%;top:0;width:calc(4826*var(--u));height:calc(4826*var(--u));margin-left:calc(-2413*var(--u));border-radius:50%;background:var(--champ)}.ct-dessus{top:calc(9*var(--u));background:var(--papier)}
.ct-vif{display:none}
@supports (animation-timeline:view()){@media (min-width:901px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){
.ct-fige{display:none}.ct-plateau{z-index:2;overflow-y:visible}.ct-nappe{inset:calc(-420*var(--u)) calc(-1700*var(--u)) calc(-2600*var(--u))}.ct-disque{top:calc(420*var(--u))}.ct-dessus{top:calc(429*var(--u))}
.ct-vif{display:block;position:absolute;right:var(--rx);top:calc(-81*var(--u));width:calc(1440*var(--u));height:calc(900*var(--u))}
.ct-bascule{position:relative;animation:ct-monte linear both;animation-timeline:scroll(root block);animation-range:0px var(--fin)}@keyframes ct-monte{from{translate:0 calc(var(--ty) - var(--hh) - 558*var(--u))}to{translate:0 0}}
.ct-plan{position:relative;transform-origin:50% calc(558*var(--u));animation:ct-penche cubic-bezier(.5,.18,.7,.9) both,ct-grandit cubic-bezier(.6,0,.7,.7) both,ct-glisse cubic-bezier(.6,.04,.7,.9) both;animation-timeline:scroll(root block);animation-range:0px var(--fin)}
@keyframes ct-penche{from{transform:perspective(calc(5200*var(--u))) rotateX(72deg)}to{transform:none}}@keyframes ct-grandit{from{scale:.3}to{scale:1}}@keyframes ct-glisse{from{translate:calc(50vw - 310*var(--u) - var(--rx)) 0}to{translate:0 0}}
.ct-disque{box-shadow:0 calc(110*var(--u)*2.54) 0 var(--nuit);animation:ct-rond cubic-bezier(.8,.05,.5,1) both;animation-timeline:scroll(root block);animation-range:0px var(--fin)}@keyframes ct-rond{from{transform:translateY(calc(-1855*var(--u))) scale(.3937)}to{transform:none}}
.ct-dessus{animation:ct-rond2 cubic-bezier(.8,.05,.5,1) both;animation-timeline:scroll(root block);animation-range:0px var(--fin)}@keyframes ct-rond2{from{transform:translateY(calc(-1864*var(--u))) scale(.3820)}to{transform:none}}
.ct-pose{animation:ct-inerte linear both;animation-timeline:scroll(root block);animation-range:0px calc(var(--fin)*.82)}@keyframes ct-inerte{0%,99%{pointer-events:none}100%{pointer-events:auto}}
.ct-pose :is(.ct-h,.ct-plus,.ct-accueil,.ct-direct,.ct-client){animation:ct-parait linear both;animation-timeline:scroll(root block);animation-range:calc(var(--fin)*.34) calc(var(--fin)*.62)}@keyframes ct-parait{from{opacity:0}to{opacity:1}}
}}
`;
export const surTable = ({ id, corps, classe = '', style = '' }) => `<section class="s s-papier ct-table ${classe}" id="${id}" aria-labelledby="t-${id}" style="${style}">${corps}</section>`;
