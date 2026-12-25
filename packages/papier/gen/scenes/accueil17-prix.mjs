import { mainGauche, manche } from './rival-mains.mjs';
const montant = (m) => m.replace(/&nbsp;/g, '\u00a0').replace(/^dès\s(?=\d)/, '<small>dès</small> ').replace(/\sHT$/, ' <small>HT</small>').replace(/(\d) (?=\d|€)/g, '$1\u00a0');
const DOIGT = () => `<svg class="px-dm" viewBox="0 -115 300 220" aria-hidden="true" focusable="false"><g transform="translate(214.7 -14.6) rotate(-84) scale(-1 1)">${mainGauche().replace(/ri-mg/g, 'pm-mg')}${manche('pm-ma', 900)}</g></svg>`;
export const prix = ({ T, lie }) => { const Q = T.prix, noms = ['a', 'b', 'c'];
const ligne = ([a, b, c], k) => `<li class="px-${k}"><p class="px-n"><b>${a}</b> <span>${c}</span></p> <p class="px-m">${montant(b)}</p>${k === 'b' ? DOIGT() : ''}</li>`;
const html = `<section class="px" aria-labelledby="prix"><span class="px-jour" aria-hidden="true"><svg class="px-fen" viewBox="0 0 1440 900" focusable="false"><use href="#fen-p"/></svg></span><div class="px-f"><span class="px-o" aria-hidden="true"></span><span class="px-s" aria-hidden="true"></span><div class="px-piste" aria-hidden="true"><svg class="px-d" viewBox="-200 -230 400 460" focusable="false"><g transform="translate(-20 0) rotate(84)">${mainGauche().replace(/ri-mg/g, 'px-mg')}${manche('px-ma', 900)}</g></svg></div>
<div class="px-t"><h2 class="titre" id="prix">${lie(Q.h2)}</h2><ul class="px-l" role="list">${Q.parts.map((x, i) => ligne(x, noms[i])).join('')}${ligne(Q.option, 'd')}</ul><p class="corps px-p">${Q.p} ${Q.date}</p></div></div></section>`;
const css = `
/* pw : la largeur d'une page du dépliant, la même qu'au-dessus ; pn : une unité de cette page (620). Pas « --p » : le kit l'a déjà typé en nombre */
.px{--hh:max(100vh,640px);--u:min(calc(100vw/1440),calc(var(--hh)/900));--pw:min(calc((100vw - 2*var(--m0))/2),max(620px,calc(620*var(--u))));--pn:calc(var(--pw)/620);--lg:calc(2*var(--pw));position:relative;z-index:5;margin-top:-24px;padding-bottom:calc(84*var(--ux));overflow-x:clip}@media (min-height:1601px){.px{--hh:900px}}
/* les carreaux de soleil de la réponse finissent leur course sous le pli : la table n'a pas de couture */
.px-jour{position:absolute;inset:24px 0 0;overflow:hidden;background:var(--lum);--fj:var(--cone)}.px-jour::after{content:"";position:absolute;inset:0;background:var(--grain);filter:invert(1)}.px-fen{position:absolute;left:50%;top:calc(-1*var(--hh));width:max(100%,1100px);translate:-50% 0;aspect-ratio:1440/900;overflow:visible}
.px-f{position:relative;width:var(--lg);margin:0 auto;perspective:calc(2400*var(--pn))}.px-s,.px-o{position:absolute;inset:0;transform-origin:50% 0}.px-o{background:var(--ambre);translate:-14px 18px}.px-s{background:var(--papier)}
/* la pliure : une ligne de points, comme sur un papier qu'on déplie */
.px-s::before{content:"";position:absolute;left:0;right:0;top:0;height:calc(12*var(--pn));background:color-mix(in srgb,var(--papier) 60%,var(--b90));border-bottom:3px dashed var(--b76)}
.px-t{position:relative;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);padding:calc(58*var(--pn)) calc(60*var(--pn)) calc(48*var(--pn));column-gap:calc(56*var(--pn))}.px h2{grid-area:1/1;font-size:calc(47*var(--pn));line-height:1.02;align-self:center;padding-bottom:calc(30*var(--pn))}
.px .px-l{display:contents;list-style:none;padding:0}.px-l li{box-sizing:border-box;border-top:3px solid var(--b76);padding:calc(20*var(--pn)) 0}.px-n b{display:block;font:800 calc(25*var(--pn))/1.1 var(--titre);letter-spacing:-.02em}.px-n span{display:block;margin-top:calc(6*var(--pn));font-size:clamp(17px,calc(17.5*var(--pn)),22px);line-height:1.4;text-wrap:pretty}
.px-m{font:800 calc(66*var(--pn))/.92 var(--titre);letter-spacing:-.045em;white-space:nowrap}.px-m small{font-size:.42em;letter-spacing:-.02em;font-weight:800}
.px .px-a{grid-area:1/2;border:0;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:calc(20*var(--pn));align-items:center;padding:0 0 calc(30*var(--pn))}
/* la ligne qui compte */
.px .px-b{grid-area:2/1/auto/span 2;display:grid;grid-template-columns:calc(300*var(--pn)) minmax(0,1fr);gap:calc(40*var(--pn));align-items:center;border-top-color:var(--champ);border-bottom:3px solid var(--champ);margin:0 calc(-60*var(--pn));padding:calc(36*var(--pn)) calc(60*var(--pn)) calc(40*var(--pn));background:var(--m-apps)}.px-b .px-n b{font-size:calc(33*var(--pn))}.px-b .px-m{justify-self:end;font-size:calc(200*var(--pn));line-height:.8;letter-spacing:-.06em}.px-b .px-m small{font-size:.2em;letter-spacing:-.02em}.px-b .px-m small:first-child{display:inline-block;transform:translate(.1em,-2.92em)}
:is(.px .px-c,.px li.px-d){grid-row:3;border:0;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:calc(24*var(--pn));align-items:start;padding:calc(30*var(--pn)) 0 0}.px-c .px-m{font-size:calc(54*var(--pn))}
/* le cadrage est facultatif : son montant reste dans le texte, jamais à côté du grand chiffre */
.px li.px-d .px-m{font-size:calc(30*var(--pn));line-height:1;letter-spacing:-.03em}.px-d .px-m small{font-size:.6em}
.px .px-p{grid-column:1/-1;margin-top:calc(30*var(--pn));font-size:clamp(17px,calc(18*var(--pn)),23px)}.px-p a{color:var(--lien);font-weight:700;text-decoration-thickness:2px;text-underline-offset:4px}
.px-dm{display:none}
/* votre doigt, dans la marge : il ne va jamais jusqu'aux mots */
.px-piste{position:absolute;z-index:3;right:calc(100% - 46*var(--pn));top:calc(120*var(--pn));bottom:calc(90*var(--pn));width:calc(330*var(--pn));pointer-events:none;--omb:var(--ambre)}svg.px-d{position:sticky;display:block;top:calc(50vh - 190*var(--pn));width:100%;height:auto;overflow:visible}
@media (max-width:900px){
.px{--pw:min(calc(100vw - 28px),600px);--lg:var(--pw);margin-top:0;padding-bottom:40px}.px-jour{top:0}.px-fen,.px-piste{display:none}.px-o{translate:-7px 10px}.px-s::before{height:8px}
.px-t{display:block;padding:30px 22px 22px}.px h2{font-size:clamp(24px,7.7vw,46px);padding-bottom:16px}.px .px-l{display:block}.px .px-l li,.px li.px-d{display:block;border-top:3px solid var(--b76);padding:13px 0 14px}.px-n b{font-size:21px}.px-n span{margin-top:3px;font-size:17px;line-height:1.36}.px-m{font-size:38px}.px .px-a{position:relative}.px-a .px-m{position:absolute;right:0;top:15px;font-size:27px;letter-spacing:-.03em}
.px .px-l li.px-b{position:relative;margin:0 -22px;padding:14px 22px 18px;background:var(--m-apps);border-color:var(--champ)}.px-b .px-n b{font-size:24px}.px-b .px-n span{max-width:calc(100% - 118px)}.px-dm{display:block;position:absolute;left:calc(100% - 128px);top:-4px;width:225px;height:165px;overflow:visible;pointer-events:none;filter:drop-shadow(-6px 8px 0 var(--ambre))}.px-b .px-m{justify-self:start;font-size:min(19.1vw,120px);margin-top:20px!important;line-height:.84}.px-b .px-m small{font-size:.25em}.px-b .px-m small:first-child{transform:none;margin-right:-.1em}.px .px-c{border-top-width:0!important}.px-c .px-m{margin-top:8px!important}.px li.px-d{position:relative}.px li.px-d .px-n b{font-size:18px}.px li.px-d .px-m{position:absolute;right:0;top:12px;font-size:22px}.px :is(.px-c,.px-d) .px-m small{font-size:16px}.px .px-p{margin-top:4px;font-size:17px}
}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.px-f{view-timeline:--pxf block}.px-s,.px-o{animation:px-plie cubic-bezier(.2,.7,.3,1) both;animation-timeline:--pxf;animation-range:entry 0% entry 46%}@keyframes px-plie{from{transform:rotateX(-96deg)}}
@media (max-width:900px){.px-b{view-timeline:--pxb block}.px-dm{animation:px-dm cubic-bezier(.2,.7,.3,1) both;animation-timeline:--pxb;animation-range:cover 16% cover 36%}@keyframes px-dm{from{translate:190px 0}}}
}}
`;
return { html, css, js: '' }; };
