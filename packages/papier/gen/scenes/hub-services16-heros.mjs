import { T, CLES, LIGNES } from './hub-services16-texte.mjs'; import { dalle, motifs } from './hub-services16-dalles.mjs'; import { porte, souffle, habit, DESSOUS, TAILLE, n } from './hub-services16-gens.mjs'; import { teinte } from '../../kit-v15/teintes.mjs';
const H = T.heros;
export const defs = `${motifs}<svg class="d6-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>${CLES.map((k) => `<g id="p6-${k}">${porte(k)}</g><g id="s6-${k}">${souffle(k)}</g>`).join('')}</defs></svg>`;
export const qui6 = (k, etat, vb, { cls = '', sens = 1, plus = '', haut = 0 } = {}) => { const e = TAILLE[k] || 1; return `<svg class="q6 q6-${k}${cls ? ` ${cls}` : ''}" viewBox="${vb}"${haut ? ' preserveAspectRatio="xMidYMin meet"' : ''} aria-hidden="true" focusable="false"><g${sens < 0 ? ' transform="scale(-1 1)"' : ''}>${plus}<use href="#${etat}6-${k}"${e === 1 ? '' : ` transform="scale(${e})"`}/></g></svg>`; };
const SENS = { ressaisie: 1, tableur: -1, reponses: 1, prospects: -1, site: 1, visibilite: -1, commencer: -1 }, GLISSE = { prospects: -4, visibilite: 6, commencer: 0 };
const pile = Array.from({ length: 15 }, (_, i) => { const y = -300 + i * 10, dx = [0, 5, -3, 2, -6, 4, 0, -4, 6, 1, -2, 5, -5, 3, 0][i]; return `<path d="M${-86 + dx} ${y}h${126}v10h-126Z" fill="var(--${['papier', 'b90', 'papier', 'm-apps', 'papier'][i % 5]})"/><path d="M${-86 + dx} ${y + 9}h126" stroke="var(--b64)" stroke-width="1.600"/>${i % 4 === 1 ? `<path d="M${-60 + i * 5} ${y + 2}h26v6h-26Z" fill="var(--champ)"/>` : ''}`; }).join('');
const place = (k, i) => { const e = TAILLE[k] || 1, manque = k === 'prospects' ? 0 : 300 - Math.abs(DESSOUS[k]) * e; return `<div class="h6-q" data-k="${k}" style="--x:${n(manque)};--i:${i}"><div class="h6-da">${dalle(k)}</div>${qui6(k, 'p', `${-96 + (GLISSE[k] || 0)} -300 192 302`, { sens: SENS[k], plus: k === 'prospects' ? pile : '' })}</div>`; };
const aube = `<svg class="h6-pays" viewBox="0 0 1440 380" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><circle class="h6-a1" cx="1050" cy="292" r="330"/><circle class="h6-a2" cx="1050" cy="292" r="226"/><circle class="h6-a3" cx="1050" cy="292" r="138"/><circle class="h6-a4" cx="1050" cy="292" r="66"/>
<path class="h6-a5" d="M-600 270H0C120 244 210 244 330 266C450 288 520 234 660 242C800 250 860 290 1000 282C1130 274 1220 240 1440 262H2040V380H-600Z"/><path class="h6-a6" d="M-600 312H0C160 294 300 320 470 312C640 304 760 286 930 304C1100 322 1260 302 1440 312H2040V380H-600Z"/></svg>`;

export const heros = (m) => { const [a, b] = H.h1.split('&nbsp;: '), [btn, lien] = H.boutons;
  return `${m.entete}<section class="heros sombre h6" id="heros" style="${teinte('apps', 'nuit')}">${defs}<div class="h6-masse texte-haut" id="contenu" tabindex="-1">${m.fil}<h1 class="titre"><span>${a}&nbsp;:</span> <span>${b}</span></h1><div class="h6-dit"><p class="lede">${H.reponse}</p><div class="h6-agir"><div class="ctas"><a class="btn" href="${btn[1]}">${btn[0]}</a><a class="h6-lien" href="${lien[1]}">${lien[0]}</a></div>${m.qui}</div></div></div>
<div class="h6-poutre"><h2 class="titre" id="t-coince">${H.invitation}</h2></div>
<div class="h6-scene" data-visuel style="${teinte('apps', 'jour')}">${aube}<div class="h6-gens">${CLES.map(place).join('')}</div></div>
<nav class="h6-rue" aria-labelledby="t-coince"><ul>${CLES.map((k) => `<li data-k="${k}"><a href="#${k}">${LIGNES[k].t}</a></li>`).join('')}</ul></nav></section>`; };

export const cssHeros = `
${CLES.map((k) => `.q6-${k}{${habit(k)}}`).join('')}.q6{display:block;overflow:visible}
.heros.h6{--pb:clamp(44px,6.2vh,58px);--ps:32px;--hp:clamp(150px,min(31.5vh,21.6vw),340px);display:block;overflow:visible;min-height:0;background:var(--fond);padding:0 0 clamp(70px,13vh,130px);margin-bottom:calc(clamp(70px,13vh,130px)*-1)}
.h6-masse{position:relative;z-index:6;padding:clamp(74px,9.4vh,86px) var(--marge) clamp(12px,1.9vh,24px);background:var(--fond)}
.h6-masse .fil{margin-bottom:clamp(2px,.8vh,8px)}
.heros.h6 h1{font-size:calc(clamp(40px,min(5.05vw,8.1vh),80px)*var(--ech));line-height:1.07;letter-spacing:-.03em;text-wrap:nowrap}.h6 h1 span{display:block}
.h6-dit{display:grid;grid-template-columns:minmax(0,1.16fr) minmax(0,1fr);gap:16px clamp(36px,5vw,84px);align-items:start;margin-top:clamp(8px,1.6vh,20px)}
.heros.h6 .lede{margin:0!important;max-width:none;font-size:clamp(17px,min(1.4vw,2.3vh),21px);line-height:1.42;color:var(--b90)}.heros.h6 .lede b{color:var(--sur-sol);white-space:nowrap}.heros.h6 :is(.lede,.qui,.qui *){text-wrap:pretty}
.h6-agir .ctas{display:flex;flex-wrap:wrap;align-items:center;gap:8px 24px;margin:0}.h6-lien{display:inline-flex;align-items:center;min-height:44px;font-weight:700;font-size:18px;text-underline-offset:5px;text-decoration-thickness:2px}.h6-lien:hover{text-decoration-thickness:4px}.heros.h6 .qui{margin-top:clamp(8px,1.6vh,14px)!important}
.h6-poutre{position:sticky;top:56px;z-index:30;display:flex;align-items:center;height:var(--pb);padding:0 var(--marge) 2px;background:var(--champ);color:var(--sur-champ);box-shadow:inset 0 4px 0 var(--b64),inset 0 -6px 0 var(--sol)}.h6-poutre h2{font-size:clamp(23px,2.15vw,31px);line-height:1.1;white-space:nowrap}
.h6-scene{position:sticky;top:calc(56px + var(--pb));z-index:4;height:calc(var(--ps) + var(--hp));background:var(--fond)}
.h6-pays{position:absolute;inset:0;width:100%;height:100%}.h6-a1{fill:var(--h1)}.h6-a2{fill:var(--h2)}.h6-a3{fill:var(--h3)}.h6-a4{fill:var(--papier)}.h6-a5{fill:var(--loin)}.h6-a6{fill:var(--sol-s)}
.h6-gens{position:absolute;inset:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));padding:0 var(--marge)}
.h6-gens::before{content:"";position:absolute;inset:0 0 auto;height:calc(var(--ps) + 30px);background:var(--nuit);opacity:.16}
.h6-q{position:relative}.h6-da{position:absolute;inset:0 0 auto;height:calc(var(--ps) + var(--x)*var(--hp)/300);display:flex;align-items:flex-end;background:var(--sol)}.h6-da .d6{height:32px}
.h6-q:first-child .h6-da::before,.h6-q:last-child .h6-da::before{content:"";position:absolute;top:0;bottom:0;width:100vw;background:var(--sol)}.h6-q:first-child .h6-da::before{right:100%}.h6-q:last-child .h6-da::before{left:100%}
.h6-q .q6{position:absolute;bottom:-2px;left:50%;translate:-50% 0;height:calc(var(--hp)*302/300);width:auto;transform-origin:50% 100%}
.h6-rue{position:relative;z-index:10;background:var(--pale);color:var(--encre);--anneau:var(--encre);padding:0 var(--marge)}
.h6-rue::before{content:"";position:absolute;inset:0 0 auto;height:14px;background:linear-gradient(var(--papier),var(--papier)) 0 0/100% 6px no-repeat,repeating-linear-gradient(90deg,var(--b76) 0 calc(100%/14 - 2px),var(--b52) calc(100%/14 - 2px) calc(100%/14))}
.h6-rue ul{position:relative;list-style:none;margin:0;padding:14px 0 0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}.h6-rue li{position:relative;display:flex}
.h6-rue a{flex:1;display:flex;justify-content:center;align-items:flex-start;text-align:center;min-height:clamp(58px,8.2vh,76px);padding:clamp(8px,1.4vh,14px) 9px 8px;font-size:clamp(16px,1.2vw,18.5px);font-weight:700;line-height:1.18;letter-spacing:-.008em;text-wrap:balance;text-decoration-thickness:2px;text-underline-offset:4px;text-decoration-color:var(--b52)}
.h6-rue a::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:calc(var(--hp) + var(--ps))}
.h6-rue a:hover{background:var(--lum);text-decoration-color:currentColor}
.h6-q :is(.q6,.d6){transition:scale .28s cubic-bezier(.3,1.7,.5,1),translate .28s cubic-bezier(.3,1.7,.5,1)}
${CLES.map((k) => `.h6:has(.h6-rue [data-k=${k}] a:is(:hover,:focus-visible)) .h6-q[data-k=${k}] .q6`).join(',')}{scale:1 1.045}
${CLES.map((k) => `.h6:has(.h6-rue [data-k=${k}] a:is(:hover,:focus-visible)) .h6-q[data-k=${k}] .d6`).join(',')}{translate:0 -13px}
/* les sept personnes prennent la place qui reste, pour que leurs phrases tiennent dans le premier écran */
@supports (width:1cqh){@media (min-width:761px) and (min-aspect-ratio:11/10){
.heros.h6{--pr:clamp(70px,13vh,130px);display:flex;flex-direction:column;box-sizing:border-box;min-height:calc(min(100vh,1000px) + var(--pr))}
.h6-masse,.h6-poutre{flex:none}.h6-masse{z-index:11}.h6-rue{flex:1 0 auto}.h6-rue a::before{height:min(372px,44vh)}
.h6-scene{container-type:size;flex:1000 0 calc(var(--ps) + 150px);height:auto;max-height:calc(var(--ps) + var(--hp))}.h6-scene>*{--hp:calc(100cqh - var(--ps))}
}}
@media (prefers-reduced-motion:no-preference){
.h6-masse,.h6-poutre,.h6-da{animation:h6-tombe .62s cubic-bezier(.5,0,.75,.4) backwards}@keyframes h6-tombe{0%{transform:translateY(-22px)}52%{transform:none}66%{transform:translateY(-5px)}80%,100%{transform:none}}
.h6-q .q6{animation:h6-plie .62s ease-out backwards}@keyframes h6-plie{0%{transform:scaleY(1.045)}50%{transform:scaleY(1.01)}58%{transform:scaleY(.955)}74%{transform:scaleY(1.015)}100%{transform:none}}}
/* une dalle montre des objets entiers : une bulle, un store, jamais un morceau du suivant */
@media (min-width:761px){.h6-da .d6-reponses{width:min(100%,154px);margin-inline:auto}.h6-da .d6-site{width:round(down,100%,30px);margin-inline:auto}}
@media (max-width:1240px) and (min-width:761px){.h6-rue a{padding-inline:5px;font-size:16px}.h6-agir .ctas{gap:0 24px}.h6-lien{margin-block:-4px}.heros.h6 .qui{margin-top:6px!important}}
@media (max-width:1240px) and (min-width:920px){.h6-da .d6-tableur{width:124px;margin-inline:auto}}
@media (max-width:919px) and (min-width:761px){.h6-da .d6-tableur rect{width:calc(100% + 62px);transform:translateX(calc(50% - 62px))}.h6-rue a{padding-inline:0;letter-spacing:-.014em}}
@media (max-width:760px){
.heros.h6{--pb:46px;--ps:24px;--hp:clamp(164px,23.4svh,300px)}
.h6-masse{padding-top:74px;padding-bottom:12px}.heros.h6 h1{font-size:calc(clamp(24px,7.6vw,46px)*var(--ech));line-height:1.05;text-wrap:balance}.h6-dit{grid-template-columns:minmax(0,1fr);gap:12px;margin-top:9px}.heros.h6 .lede{font-size:16.5px;line-height:1.36}.h6-lien{display:none}.h6-agir .btn{width:100%}.heros.h6 .qui{margin-top:10px!important;gap:12px;font-size:16px;line-height:1.32}.heros.h6 .qui img{width:48px;height:48px}
.h6-poutre h2{font-size:clamp(17px,5.6vw,30px)}.h6-gens{padding:0 12px}.h6-da .d6{height:24px}
.h6-q:nth-child(odd){z-index:2}.h6-q:nth-child(odd) .q6{height:calc(var(--hp)*1.006)}.h6-q:nth-child(even) .q6{bottom:calc(var(--hp)*.15);height:calc(var(--hp)*.856)}
/* la foule tient entière entre les deux bords, et les sept visages se voient : au second rang, l'un se tourne vers le jour qui passe entre deux voisines, l'autre s'écarte d'un pas */
.h6-q .q6{--pas:calc((100vw - 6px - var(--hp)*.6)/6);translate:calc(-50% + var(--hp)*.266 - 9px + var(--i)*var(--pas) - (100vw - 24px)/7*(var(--i) + .5) + var(--plus,0px)) 0}.h6-q[data-k=tableur] .q6{scale:-1 1}.h6-q[data-k=prospects] .q6{--plus:calc(var(--hp)*.15)}.h6-q[data-k=tableur] .q6{--plus:calc(var(--hp)*-.022)}.h6-q[data-k=reponses] .q6{--plus:calc(var(--hp)*.014)}.h6-q[data-k=visibilite] .q6{--plus:calc(var(--hp)*.04)}
.h6-da .d6-site{flex:none;width:max(60px,round(down,100%,30px));margin-inline:min(0px,(100% - 60px)/2)}
.h6-rue ul{display:none}.h6-rue{height:14px;padding:0}
}
`;
