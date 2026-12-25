import { leTimbre } from '../../kit-v15/papier.mjs'; import { svg } from './remerciement8-rue.mjs'; import { titrer } from './contact7-titres.mjs';
const POCHE = 'polygon(4cqw 0,49.4cqw 10.07cqw,51.6cqw 10.7cqw,54cqw 10.92cqw,56.4cqw 10.7cqw,58.6cqw 10.07cqw,104cqw 0,106.4cqw 29.5cqw,1.6cqw 29.5cqw)';
const LISERE = 'polygon(4cqw 0,49.4cqw 10.07cqw,51.6cqw 10.7cqw,54cqw 10.92cqw,56.4cqw 10.7cqw,58.6cqw 10.07cqw,104cqw 0,104cqw .5cqw,58.6cqw 10.57cqw,56.4cqw 11.2cqw,54cqw 11.42cqw,51.6cqw 11.2cqw,49.4cqw 10.57cqw,4cqw .5cqw)';
const dessin = (c, d) => `<svg class="${c}" viewBox="0 0 1000 300" aria-hidden="true" focusable="false">${d}</svg>`;
const OUVERT = 'M0 3V0L454 -153Q500 -169 546 -153L1000 0V3Z', CLOS = 'M0 0H1000L546 169Q500 185 454 169Z';
const clos = `<path fill="var(--nuit)" fill-opacity=".45" d="${CLOS}" transform="translate(-9 9)"/><path fill="var(--c3)" d="${CLOS}"/>`;
export const arriere = () => `<div class="en en-ar" aria-hidden="true"><div class="en-in">${dessin('en-ouv', `<path fill="var(--c3)" d="${OUVERT}"/><path fill="url(#m-hachure)" d="${OUVERT}"/><path fill="none" stroke="var(--b76)" stroke-opacity=".5" stroke-width="9" stroke-linejoin="round" d="M84 -15L452 -135Q500 -151 548 -135L916 -15"/>`)}<span class="en-fond"></span><span class="en-bout"></span></div></div>`;
export const avant = () => `<div class="en en-av" aria-hidden="true"><div class="en-in"><span class="en-poche"></span>${dessin('en-clos', clos)}<svg class="en-timbre" viewBox="0 0 60 72" focusable="false">${leTimbre(5, 5, 48)}</svg></div></div>`;
export const fermee = ({ cx, haut, l = 560, r = -3, h = 1 }) => `<g class="me-repos" transform="translate(${cx} ${haut}) rotate(${r}) scale(${l / 1000} ${+(l / 1000 * h).toFixed(4)}) translate(-500 0)"><path fill="var(--champ)" d="M0 0L454 100.700L476 107L500 109.200L524 107L546 100.700L1000 0L1024 295H-24Z"/>${clos}<g transform="translate(886 206) scale(.889)">${leTimbre(5, 5, 48)}</g></g>`;
export const lettre = ({ h2, etapes, formation = '' }) => `<div class="me-lettre" id="lettre"><div class="me-volet me-v0"><h2 class="titre" id="t-suite">${titrer(h2, 'dans trois jours', 'et vous pouvez', 'sauf la lettre', 'si vous l’avez')}</h2></div><ol class="me-temps">${etapes.map((e) => `<li class="me-volet"><h3>${titrer(e.quand)}</h3><p>${e.p}</p></li>`).join('')}</ol>${formation ? `<div class="me-volet me-v4"><p>${formation}</p></div>` : ''}<div class="me-fin"></div></div>`;
export const pli = ({ corps, dessous = '', dessus = '', cl = '', cote = '', enveloppe = true }) => `<section class="s s-papier me-suite${cote ? ' me-deux' : ''}${enveloppe ? '' : ' me-suite-c'}" id="suite" aria-labelledby="t-suite">${enveloppe ? '' : '<div class="me-nuitbas" aria-hidden="true"></div>'}<div class="me-nappe" aria-hidden="true"></div>${dessous ? `<div class="me-sc" aria-hidden="true">${svg(dessous, 'me-dessous')}</div>` : ''}<div class="me-pli${enveloppe ? '"' : ' me-pli-c" id="lettre"'}>${enveloppe ? arriere() : ''}${corps}${cote ? `<div class="me-cote">${cote}</div>` : ''}${enveloppe ? avant() : ''}</div>${dessus ? `<div class="me-sc me-sc-main" aria-hidden="true">${svg(dessus, cl)}</div>` : ''}</section>`;

export const cssPli = `
@property --en-w{syntax:'<length>';inherits:true;initial-value:1440px}@property --en-l{syntax:'<length>';inherits:true;initial-value:560px}
.page.me{--hh:max(100vh,640px);--hh:max(100svh,640px);--u:min(100vw/1440,var(--hh)/900,1.25px);--rx:max(0px,(100vw - 1920px)/2);--ph:calc(10.92vw + 40px);--vol:calc(var(--ph)*2.4);--place-avant:calc(180*var(--u));--nap:210}@media (min-height:1601px){.page.me{--hh:900px}}
.me-suite{padding:0!important;position:relative;background:var(--b90);overflow-x:clip;isolation:auto}
/* la table : un plateau blanc bordé de bleu, qui commence dans le premier écran. À droite, l'ombre de la pièce. Le jour y baisse pendant qu'on lit, et l'ombre gagne tout */
.me-nappe{position:absolute;top:calc(-1*var(--nap)*var(--u));bottom:0;left:calc(100% - var(--rx) - 1810*var(--u));width:calc(3000*var(--u));border-radius:calc(1500*var(--u)) calc(1500*var(--u)) 0 0/calc(900*var(--u)) calc(900*var(--u)) 0 0;background:var(--b76);box-shadow:0 calc(-9*var(--u)) 0 var(--champ);overflow:clip}
.me-nappe::before{content:"";position:absolute;inset:0 0 auto;height:calc(1400*var(--u));background:var(--b90);clip-path:polygon(calc(1600*var(--u)) 0,100% 0,100% 100%,calc(900*var(--u)) 100%)}
.me-sc{position:absolute;right:var(--rx);top:calc(-900*var(--u));width:calc(1440*var(--u));height:calc(900*var(--u));pointer-events:none}
.me-sc-main{z-index:2}.me-pli{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1fr)}.me-pli>*{grid-area:1/1}
.en{position:relative;align-self:end;justify-self:center;width:102vw;height:var(--ph);margin-inline:-1vw;container-type:inline-size;pointer-events:none;transform-origin:50% 0}.en-ar{z-index:1}.me-cote,.me-lettre{z-index:2}.en-av{z-index:3}
.en-in{position:absolute;inset:0}.en svg{position:absolute;left:0;top:0;width:100%;height:auto;overflow:visible}
.en-fond{position:absolute;inset:0 0 auto;height:12cqw;background:var(--sol)}.en-bout{position:absolute;left:var(--lx,50%);top:5.2cqw;width:min(var(--ll),86cqw);height:7cqw;translate:-50% 0;background:var(--papier)}
.en-poche{position:absolute;left:-4cqw;top:0;width:108cqw;height:29.5cqw;background:var(--champ);clip-path:${POCHE}}.en-poche::before{content:"";position:absolute;inset:0;background:var(--c3);clip-path:${LISERE}}
.en-clos{transform-origin:0 0;visibility:hidden}.en-ouv{transform-origin:0 0}.en .en-timbre{left:86.5cqw;top:20.6cqw;width:9.6cqw;height:6.4cqw;overflow:visible}
/* la lettre */
.me-suite{--ll:1160px}.me-lettre{position:relative;justify-self:center;width:min(var(--ll),100% - 2*var(--m0));margin-top:var(--place-avant);--clair:color-mix(in oklab,var(--b90) 34%,var(--papier))}
.me-volet{background:var(--papier);transform-origin:50% 0;padding:44px clamp(28px,5.4vw,84px) 48px}.me-v0{padding-top:clamp(48px,8vh,84px)}
.me-v0 h2{font-size:calc(clamp(34px,min(4.5vw,7.8vh),72px)*var(--ech));line-height:1.02;max-width:13.4em}
.me-temps{list-style:none;padding:0}.me-temps li{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:10px 48px}.me-temps li:nth-child(odd){background:var(--clair)}
.me-temps h3{font-family:var(--titre);font-weight:var(--gr);font-size:clamp(26px,2.5vw,38px);line-height:1.08;text-wrap:balance}.me-volet p{font-size:clamp(18px,1.42vw,21px);line-height:1.55;max-width:34em;color:var(--encre-2)}.me-volet a{scroll-margin-bottom:calc(var(--ph) + 40px)}
.me-volet:not(.me-v0),.me-fin{margin-top:-1px}.me-v4{padding-top:0}.me-temps:has(+.me-v4) li:last-child{padding-bottom:26px}.me-temps:has(+.me-v4)+.me-v4{background:var(--clair)}.me-v4 p{margin-left:calc((100% - 48px)*4/11 + 48px)}
.me-fin{height:calc(var(--ph) + 34px);background:var(--clair)}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){@media (min-width:901px) and (max-height:1600px){.me-repos{visibility:hidden}}}}
@supports (animation-timeline:view()){@media (min-width:901px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){
/* départ : e0x (depuis le bord droit), e0y (depuis le bas du premier écran), sa largeur, son angle, sa hauteur relative */
.page.me{--en-w:102vw;--en-l:calc(var(--e0l,560)*var(--u));--k0:tan(atan2(var(--en-l),var(--en-w)));--place-avant:calc(var(--vol) - var(--ph)*.56);--dx:calc(50vw - var(--rx) - var(--e0x,475)*var(--u))}
.me-suite{z-index:2;view-timeline:--suite block}
.me-nappe{animation:me-soir linear both;animation-timeline:--suite;animation-range:cover 5% cover 78%}@keyframes me-soir{from{background-color:var(--papier)}22%{background-color:var(--b90)}to{background-color:var(--b64)}}.me-nappe::before{animation:me-ombre linear both;animation-timeline:--suite;animation-range:cover 21% cover 22%}@keyframes me-ombre{to{visibility:hidden}}
.en{position:sticky;bottom:0;animation:me-vol linear both;animation-timeline:scroll(root block);animation-range:0px var(--vol)}
/* la poche monte avec la page jusqu'à se caler, d'où l'étape à 41,67 % (une hauteur de poche) */
@keyframes me-vol{0%{translate:var(--dx) calc(-166*var(--u));scale:var(--k0);rotate:-3deg;animation-timing-function:cubic-bezier(.45,.2,.75,.8)}41.67%{translate:calc(var(--dx)*.46) calc(26*var(--u));scale:.62;rotate:-1.6deg;animation-timing-function:cubic-bezier(.3,.3,.4,1)}100%{translate:0 0;scale:1;rotate:0deg}}
.en-clos,.en-ouv{visibility:visible;animation:me-ferme linear both;animation-timeline:scroll(root block);animation-range:calc(var(--vol)*.5) calc(var(--vol)*1.02)}@keyframes me-ferme{0%{transform:none;animation-timing-function:cubic-bezier(.5,0,.9,.6)}46%,100%{transform:scaleY(0)}}
.en-ouv{animation-name:me-ouvre}@keyframes me-ouvre{0%,46%{transform:scaleY(0);animation-timing-function:cubic-bezier(.1,.5,.4,1)}100%{transform:none}}
.me-volet{animation:me-deplie linear both;animation-timeline:view();animation-range:entry calc(0% + var(--ph)*.5) entry calc(84% + var(--ph)*.6)}@keyframes me-deplie{from{transform:perspective(1500px) rotateX(-66deg);background:color-mix(in oklab,var(--b76) 45%,var(--b90))}to{transform:none}}.me-v0{animation:none}
.en-av .en-poche{animation:me-nuit linear both;animation-timeline:--suite;animation-range:contain 84% contain 99%}@keyframes me-nuit{to{background:var(--fond-n)}}
/* à l'arrivée elle glisse jusqu'à lui ; sa main se pose dessus, à petits coups ; le ticket sort. Une fois. */
.en-in{animation:me-arrive 1.1s cubic-bezier(.12,.7,.2,1) .15s both;transition:translate .3s cubic-bezier(.3,1.5,.5,1)}@keyframes me-arrive{from{transform:translate(9cqw,-24cqw) rotate(16deg) scale(.86)}}.me-main-in{animation:me-pose .55s steps(5,end) 1.25s both}@keyframes me-pose{from{transform:translate(420px,190px)}}.so-tk>g{animation:me-sort .36s steps(3,end) 2s both}@keyframes me-sort{from{translate:120px -14px}}
/* viser l'enveloppe : le rabat se soulève sous son doigt, la lettre est dedans */
.en-clos{transition:scale .34s cubic-bezier(.3,1.5,.5,1)}.me-main-in{transition:translate .34s cubic-bezier(.3,1.5,.5,1)}.page.me:has(.me-ouvre:is(:hover,:focus-visible)) .en-clos{scale:1 .3}.page.me:has(.me-ouvre:is(:hover,:focus-visible)) .me-main-in{translate:-14px -34px}.page.me:has(.me-b1:is(:hover,:focus-visible)) .so-tk{translate:-46px 6px}.so-tk{transition:translate .3s steps(3,end)}
.me-e1 .en{animation-name:me-vol1}@keyframes me-vol1{0%{translate:var(--dx) calc(-434*var(--u));scale:var(--k0) calc(var(--k0)*1.8);rotate:0deg}12%{translate:var(--dx) calc(-566*var(--u));scale:var(--k0) calc(var(--k0)*1.8);rotate:0deg;animation-timing-function:cubic-bezier(.45,.2,.75,.8)}41.67%{translate:calc(var(--dx)*.46) calc(26*var(--u));scale:.62 .62;rotate:-1.6deg;animation-timing-function:cubic-bezier(.3,.3,.4,1)}100%{translate:0 0;scale:1 1;rotate:0deg}}
/* sortie de la boîte, elle passe devant */
.me-e1 .me-sc-main{animation:me-derriere linear both;animation-timeline:scroll(root block);animation-range:0px var(--vol)}@keyframes me-derriere{0%,11%{z-index:2}12%,100%{z-index:0}}
.me-e1 .en-in{animation:me-poste 1.95s .5s both}@keyframes me-poste{0%{transform:translate(-155.3cqw,-17cqw);animation-timing-function:steps(5,end)}77%{transform:translate(0,-17cqw);animation-timing-function:steps(3,end)}96%,100%{transform:none}}
.page.me.me-e1:has(.me-ouvre:is(:hover,:focus-visible)) .en-clos{scale:none}.page.me.me-e1:has(.me-ouvre:is(:hover,:focus-visible)) .en-in{translate:0 -13cqw}
.me-main{animation:me-lache cubic-bezier(.4,0,.7,.6) both;animation-timeline:scroll(root block);animation-range:0px calc(var(--vol)*.5)}@keyframes me-lache{to{transform:translate(calc(330*var(--u)),calc(210*var(--u))) rotate(7deg)}}
}}
`;
