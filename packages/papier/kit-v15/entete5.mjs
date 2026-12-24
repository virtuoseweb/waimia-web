import { textes, AUDIT as A } from './textes.mjs'; import { TEINTES } from './teintes.mjs';
const T = await textes('navigation-globale'), S = 'https://waimia.com';
export const AUDIT = A.replace(/&/g, '&amp;'), IDENTITE = T.menu.identite;
const PAPIERS = ['agents', 'auto', 'claude', 'apps', 'sites', 'conseil', 'ress', 'mod'];
export const MENU = T.entete.liens.map((l, i) => [l.nom, l.slug, PAPIERS[i]]);
const plat = (t) => t.replace(/&nbsp;/g, ' ');
export const entete = ({ sur = 'hero', actif = '', ici = false, lp = '' } = {}) => {
  const ouvert = process.env.MENU === 'ouvert', [bouton] = T.entete.boutons[0];
  const tete = `<a class="evite" href="#contenu">${T.entete.evite}</a><header class="entete${sur === 'clair' ? ' sur-hero sur-clair' : ` sur-${sur}`}${lp ? ' sur-lp' : ''}"><a class="logo" href="${S}/" aria-label="${T.entete.lus.logo}"><span class="mot">${T.entete.logo}</span></a>`;
  if (lp) return `${tete}<a class="btn btn-petit" href="#formulaire">${lp}</a></header>`;
  return `${tete}
<nav class="menu${ouvert ? ' ouvert' : ''}" id="menu"${ouvert ? '' : ' popover'} aria-label="${T.entete.lus.liens}"><div class="menu-tete"><span class="logo">${T.entete.logo}</span><button class="b-menu" type="button" popovertarget="menu" popovertargetaction="hide"${ouvert ? '' : ' autofocus'}>${T.menu.fermer}</button></div>
<ul>${MENU.map(([t, h, m]) => `<li class="m-${m}"><a href="${S}${h}"${plat(t) === plat(actif) && actif ? ` aria-current="${ici ? 'page' : 'true'}"` : ''}>${t}${plat(t) === plat(actif) && actif ? `<span class="m-ici" aria-hidden="true">${T.menu.repere}</span>` : ''}</a></li>`).join('')}</ul>
<div class="menu-plus"><a class="btn" href="${AUDIT}">${bouton}</a><p>${IDENTITE}</p></div></nav>
<a class="btn btn-petit" href="${AUDIT}">${bouton}</a><button class="b-menu" type="button" popovertarget="menu" aria-label="${T.telephone.menu}">${T.telephone.menu}</button></header>`; };

const plume = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 10' preserveAspectRatio='none'%3E%3Cpath d='M1 6C6 1 9 1 11 5s4 4 8 0 7-4 9 0 5 4 9 0 7-3 10 0 5 3 9 0 8-3 11 0 6 3 10 0 9-3 17-2' fill='none' stroke='%23000' stroke-width='2.4' stroke-linecap='round' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E")`;
const vert = TEINTES.conseil.jour.fond, lilas = TEINTES.agents.jour.fond;
const SUR = ':is(:has(>a:focus-visible),:active)'; export const pose = (q) => `.menu li${q}{--dep:1}.menu li${q}::before,.menu li${q}::after,.menu li${q}>a::before,.menu li${q}>a::after{visibility:visible}.menu li${q}>a{color:var(--encre);-webkit-text-fill-color:currentColor}`;
const trois = 'linear-gradient(currentColor,currentColor) center/100% 2px no-repeat';
const bord = (q) => `.menu li>a${q}{box-shadow:inset 13px 0 0 var(--encre);text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:6px}`;
const retourne = (q) => `.entete>.logo${q}::before{visibility:visible}.entete>.logo${q}>.mot{-webkit-text-fill-color:var(--inv5)}.entete>.logo${q}>.mot::before,.entete>.logo${q}>.mot::after{opacity:1}.entete .b-menu${q}{box-shadow:inset 0 0 0 60px currentColor;-webkit-text-fill-color:var(--inv5)}.entete .b-menu${q}::before{color:var(--inv5)}.entete .btn.btn${q}{translate:none;background:var(--encre);color:var(--btn)!important;box-shadow:inset 0 0 0 3px var(--btn)}`;
const barreFixe = `.entete,.entete.sur-clair{position:sticky;top:0;height:56px;margin-bottom:-56px;color:var(--sur-champ);--ombre:var(--avant);--anneau:var(--sur-champ);--rep:var(--lum);--inv5:var(--encre)}.entete.sur-barre{margin-bottom:0}.entete::before,.entete.sur-barre::before{inset:0;opacity:1;box-shadow:var(--ourlet)}
@media (max-width:900px){.entete:not(.x) .btn-petit{display:inline-flex;padding:0 9px;font-size:16px}.entete>.logo{font-size:20px}.entete>.b-menu{padding:0 11px}}
@media (max-width:430px){.entete{gap:6px}.entete:not(.x) .btn-petit{padding:0 7px}.entete>.b-menu{padding:0 8px}}
@media (max-width:385px){.entete>.b-menu{flex:none;width:44px;padding:0;font-size:0}.entete>.b-menu::before{content:"";display:block;margin:auto;box-sizing:border-box;width:20px;height:14px;border-block:2px solid;background:${trois}}}
@media (max-width:352px){.entete{gap:5px;padding-inline:12px}.entete>.logo{font-size:14px}.entete:not(.x) .btn-petit{padding:0 5px}}`;
export const papiers = `
.menu li{position:relative;isolation:isolate;--dep:0;--pa:var(--papier)}
.menu :where(li,li>a)::before,.menu :where(li,li>a)::after{content:"";position:absolute;z-index:-1;pointer-events:none;inset:var(--h) var(--c) var(--b)}
.menu li>a::before{z-index:-2;background-color:var(--pa)}
.menu li::before{z-index:-5;background:var(--om5);translate:calc(var(--u)*-3) calc(var(--u)*3)}
.menu li::after{z-index:-3;content:none}
.menu .m-agents{--pa:${lilas};--pf:color-mix(in oklab,var(--pa) 62%,var(--s-agents))}
.menu .m-agents>a::before{background-image:linear-gradient(to top right,transparent calc(50% - .8px),var(--pf) 0 calc(50% + .8px),transparent 0),linear-gradient(to top left,transparent calc(50% - .8px),var(--pf) 0 calc(50% + .8px),transparent 0);background-size:calc(var(--u)*20) calc(var(--u)*9);background-position:0 100%,100% 100%;background-repeat:no-repeat}
.menu .m-agents>a::after{z-index:-4;bottom:auto;top:calc(var(--h) - var(--u)*9);height:calc(var(--u)*9 + 1px);background:var(--pf);clip-path:polygon(0 100%,43% 12%,50% 0,57% 12%,100% 100%);transform-origin:50% 100%;transform:scaleY(var(--dep))}
.menu .m-agents::after{content:"";inset:calc(var(--h) - var(--u)*4.5) 23% auto;height:calc(var(--u)*7);background:var(--papier);transform:translateY(calc((1 - var(--dep))*var(--u)*5))}
.menu .m-auto{--pa:var(--b90);--tr:calc(var(--u)*10);--mx:calc(var(--dep)*var(--u)*30)}
.menu .m-auto>a::before{mask:radial-gradient(circle calc(var(--u)*2) at 50% calc(var(--u)*4.6),#0000 94%,#000) var(--mx) 0/var(--tr) 100%,radial-gradient(circle calc(var(--u)*2) at 50% calc(100% - var(--u)*4.6),#0000 94%,#000) var(--mx) 0/var(--tr) 100%;mask-composite:intersect}
.menu .m-auto>a::after{margin-inline:calc(var(--u)*5);border-inline:1.5px dashed var(--b58)}
.menu .m-claude>a::before{clip-path:polygon(0 0,calc(100% - var(--dep)*var(--u)*10) 0,100% calc(var(--dep)*var(--u)*10),100% 100%,0 100%)}
.menu .m-claude>a::after{inset:auto var(--pd) calc(var(--b) + var(--u)*3) var(--pg);height:calc(var(--u)*6);background:var(--b52);mask:${plume} 0 0/100% 100% no-repeat;clip-path:inset(-2px calc((1 - var(--dep))*100%) -2px 0)}
.menu .m-claude::after{content:"";inset:var(--h) var(--c) auto auto;width:calc(var(--dep)*var(--u)*10);height:calc(var(--dep)*var(--u)*10);background:var(--b76);clip-path:polygon(0 0,100% 100%,0 100%);z-index:-1}
.menu .m-apps{--pa:var(--m-apps)}
.menu .m-apps>a::after{bottom:auto;height:calc(var(--u)*9);background:repeating-linear-gradient(90deg,var(--encre) 0 calc(var(--u)*1.4),#0000 0 calc(var(--u)*25)) calc(var(--u)*5) 0/100% 100% no-repeat,repeating-linear-gradient(90deg,var(--encre) 0 calc(var(--u)*1.1),#0000 0 calc(var(--u)*5)) calc(var(--u)*5) 0/100% 55% no-repeat;clip-path:inset(0 calc((1 - var(--dep))*100%) 0 0)}
.menu .m-apps::after{content:"";z-index:-1;overflow:hidden;bottom:auto;height:calc(var(--u)*11);translate:calc((var(--dep) - 1)*100%) 0;border-right:calc(var(--u)*3) solid var(--encre)}
.menu .m-sites{--pa:var(--m-sites)}
.menu .m-sites>a::after{inset:calc(var(--h) - var(--u)*3) calc(var(--c) - var(--u)*2) auto;height:calc(var(--u)*13);background:repeating-linear-gradient(90deg,var(--s-sites) 0 calc(var(--u)*8),var(--papier) 0 calc(var(--u)*16));mask:linear-gradient(#000 0 0) 0 0/100% calc(100% - var(--u)*4) no-repeat,radial-gradient(circle at 50% calc(100% - var(--u)*4),#000 calc(var(--u)*3.8),#0000 calc(var(--u)*4)) 0 0/calc(var(--u)*8) 100%;transform-origin:0 0;transform:scaleY(calc(.24 + .76*var(--dep)))}
.menu .m-conseil{--pa:${vert};--pl:color-mix(in oklab,var(--pa) 62%,var(--m-conseil))}
.menu .m-conseil>a::before{background-image:repeating-linear-gradient(var(--pl) 0 1px,#0000 0 calc(var(--u)*3.5)),repeating-linear-gradient(0deg,var(--pl) 0 1px,#0000 0 calc(var(--u)*3.5));background-size:100% calc(var(--u)*8);background-position:0 0,0 100%;background-repeat:no-repeat}
.menu .m-conseil::after{content:"";z-index:-1;right:auto;width:calc(var(--u)*5);border-right:1.5px solid var(--m-conseil)}
.menu .m-conseil>a::after{inset:auto var(--c) var(--b) auto;width:calc(var(--u)*10);aspect-ratio:1;background:linear-gradient(135deg,var(--m-conseil) 50%,var(--papier) 0);transform-origin:100% 100%;transform:scale(var(--dep))}
.menu .m-ress{--pa:var(--b93,var(--pale))}
.menu .m-ress>a::after{z-index:-3;inset:calc(var(--h) - var(--u)*7.5) var(--c) auto;height:calc(var(--u)*9);background:linear-gradient(90deg,${lilas} 34%,var(--m-apps) 0 66%,var(--b76) 0);mask:linear-gradient(#000 0 0) 9% 0/22% 100% no-repeat,linear-gradient(#000 0 0) 50% 0/22% 100% no-repeat,linear-gradient(#000 0 0) 91% 0/22% 100% no-repeat;transform:translateY(calc((1 - var(--dep))*100%))}
.menu .m-mod>a::before{box-shadow:calc(var(--u)*-3) calc(var(--u)*3) 0 var(--om5)}
.menu .m-mod>a::after,.menu .m-mod::after,.menu .m-mod::before{content:"";z-index:-3;transform-origin:0 100%;translate:none;rotate:calc(var(--dep)*var(--an)*-1);background:${lilas}}
.menu .m-mod::after{z-index:-4;rotate:calc(var(--dep)*var(--an)*-2);background:var(--m-apps)}
.menu .m-mod::before{transform-origin:0 0;rotate:calc(var(--dep)*var(--an));background:${vert}}
`;
export const jsEntete5 = () => `(()=>{const m=document.getElementById('menu');if(!m)return;let L=[];
m.addEventListener('beforetoggle',(e)=>{L.forEach((n)=>{n.inert=false});L=[];if(e.newState==='open')for(let n=m;n.parentElement&&n!==document.body;n=n.parentElement)for(const f of n.parentElement.children)if(f!==n&&!f.inert&&!f.hasAttribute('popover')){f.inert=true;L.push(f)}});
m.addEventListener('keydown',(e)=>{if(e.key!=='Tab'||!m.matches(':popover-open'))return;const F=[...m.querySelectorAll('a[href],button')].filter((n)=>n.getClientRects().length),[de,a]=e.shiftKey?[0,F.length-1]:[F.length-1,0];if(document.activeElement===F[de]){e.preventDefault();F[a].focus()}});
document.addEventListener('toggle',(e)=>{const t=e.target,k=document.activeElement;if(e.newState!=='closed'||!t.hasAttribute('popover')||k!==document.body&&!t.contains(k))return;const b=t===m?document.querySelector('.entete>.b-menu'):m.matches(':popover-open')&&m.querySelector('[popovertarget="'+t.id+'"]');if(b)b.focus({preventScroll:true})},true);
matchMedia('(min-width:1241px)').addEventListener('change',(q)=>{if(q.matches&&m.matches(':popover-open'))m.hidePopover()})})();`;
export const cssEntete5 = `
.page{timeline-scope:--seuil,--texte}:where(a,button,input,select,textarea,summary){scroll-margin-top:76px}/* sauf dans l'en-tête, déjà à l'écran : sinon chaque Tab ferait remonter la page */.entete :where(a,button){scroll-margin-top:0}
@property --dep{syntax:'<number>';inherits:true;initial-value:0}@property --des5{syntax:'<number>';inherits:true;initial-value:0}@property --ba5{syntax:'<number>';inherits:true;initial-value:0}@property --mo5{syntax:'<number>';inherits:true;initial-value:0}@property --en5{syntax:'<number>';inherits:true;initial-value:0}
.m-agents{--teinte:var(--m-agents,var(--trait))!important}.m-auto{--teinte:var(--m-auto,var(--trait))!important}.m-apps{--teinte:var(--m-apps,var(--trait))!important}.m-sites{--teinte:var(--m-sites,var(--trait))!important}.m-conseil{--teinte:var(--m-conseil,var(--trait))!important}
/* la barre passe au-dessus de tout ce que la page fait bouger */.page>.entete{z-index:200}
.entete{position:relative;z-index:20;display:flex;align-items:center;gap:22px;height:82px;margin-bottom:-82px;padding:0 var(--marge);font-weight:600;font-size:17px;line-height:1.2;color:var(--sur-champ);--ombre:var(--avant);--rep:var(--lum);--inv5:var(--encre);--om5:color-mix(in srgb,var(--avant) 62%,transparent)}
.entete::before{content:"";position:absolute;inset:13px 0;z-index:-1;background:var(--sol);transform-origin:50% 0;opacity:0;--ourlet:inset 0 -3px 0 color-mix(in srgb,var(--papier) 15%,transparent),0 5px 0 color-mix(in srgb,var(--avant) 30%,transparent)}.entete.sur-barre{margin-bottom:0}.entete.sur-barre::before{inset:0;opacity:1;box-shadow:var(--ourlet)}
.entete.sur-clair{color:var(--encre);--ombre:var(--nuit);--rep:var(--encre);--inv5:var(--papier)}
.logo{position:relative;font-family:var(--titre);font-weight:var(--gr);font-size:28px;text-decoration:none;margin-right:auto;padding:8px 0}.entete>.logo{isolation:isolate}.entete>.logo::before{content:"";position:absolute;z-index:-1;inset:3px -11px;background:currentColor;visibility:hidden}.entete>.logo:focus-visible{outline:0}.entete>.logo:focus-visible::before{outline:3px solid var(--anneau);outline-offset:3px}
.mot{position:relative;display:inline-block}.logo>.mot::before,.logo>.mot::after{content:"";position:absolute;top:.1645em;left:1.659em;width:.215em;height:.215em;border-radius:50%;background:var(--lum);box-shadow:0 0 0 .045em var(--inv5);opacity:0}.logo>.mot::after{left:2.882em}
@media (prefers-reduced-motion:no-preference){.logo:is(:hover,:focus-visible)>.mot::before{animation:passe5 .3s steps(1) .1s both}.logo:is(:hover,:focus-visible)>.mot::after{animation:passe5 .3s steps(1) .34s both}@keyframes passe5{0%,80%,to{opacity:1}20%{opacity:0}}}
.entete .btn-petit{min-height:44px;background:var(--btn);color:var(--btnt)!important}.entete .btn-petit:focus-visible{outline-offset:2px}
.b-menu{font:inherit;font-weight:700;cursor:pointer;min-height:44px;padding:0 16px;border:0;border-radius:4px;background:none;color:inherit;box-shadow:inset 0 0 0 2px currentColor;display:none}
${retourne(':is(:focus-visible,:active)')}
@media (hover:hover){${retourne(':hover')}}
.entete{-webkit-tap-highlight-color:transparent}.menu{margin:0;border:0;max-width:none;max-height:none}.menu ul{list-style:none;margin:0;padding:0}.menu li a{text-decoration:none}
${papiers}
/* tant que le menu est ouvert, ce qu'il couvre ne prend plus ni focus ni clic. Avec le script, tous les navigateurs ; sans lui, ceux qui connaissent cette propriété */
@media (max-width:1240px){.entete:has(>.menu:popover-open)>:not(.menu),.entete:has(>.menu:popover-open)~:not([popover]),.page:has(.menu:popover-open)>.evite{interactivity:inert}}
@media (min-width:1241px){.menu{display:block;position:static;inset:auto;width:auto;height:auto;padding:0;overflow:visible;background:none;color:inherit;font:inherit;margin-inline:calc(var(--bl)*-1);--bl:11px}.menu-tete,.menu-plus,.m-ici,.menu::backdrop{display:none}
.entete>.btn-petit{anchor-name:--audit5}.menu:popover-open{position:fixed;inset:calc(anchor(--audit5 top) - 2px) calc(anchor(--audit5 left) + var(--ec,22px)) auto auto}
.menu ul{position:relative;display:flex}.menu li{--h:4px;--b:9px;--c:1px;--u:1px;--an:2.3deg;--pg:var(--bl);--pd:var(--bl)}.menu li>a{display:block;white-space:nowrap;padding:14px var(--bl);line-height:20px}
.menu :where(li,li>a)::before,.menu :where(li,li>a)::after{visibility:hidden}
.menu li>[aria-current]{background:linear-gradient(var(--rep),var(--rep)) var(--bl) 100%/calc(100% - 2*var(--bl)) 4px no-repeat}
${pose(SUR)}
@media (hover:hover){${pose(':hover')}}
.menu li>a:focus-visible{outline-offset:0;border-radius:0}.menu li:active{--pa:var(--lum)!important}
.sur-clair .menu li>a:not(:focus-visible)::before{box-shadow:inset 0 0 0 2px var(--encre)}.sur-clair .menu .m-mod>a:not(:focus-visible)::before{box-shadow:inset 0 0 0 2px var(--encre),-3px 3px 0 var(--om5)}
@supports (anchor-name:--ici){.menu li>[aria-current]{background:none}.menu li>[aria-current],.menu li:hover>a,.menu li>a:focus-visible{anchor-name:--ici}.menu ul:has(li:hover) a[aria-current]:not(:hover),.menu ul:not(:has(li:hover)):has(a:focus-visible) a[aria-current]:not(:focus-visible),.menu ul:has(li:hover) a:focus-visible:not(:hover){anchor-name:none}
.menu ul::after{content:"";position:absolute;bottom:0;height:4px;left:calc(anchor(--ici left,-11px) + var(--bl));right:calc(anchor(--ici right,100%) + var(--bl));background:var(--rep);visibility:hidden;pointer-events:none}.menu ul:has(a:is(:hover,:focus-visible,[aria-current]))::after{visibility:visible}}}
@media (min-width:1241px) and (prefers-reduced-motion:no-preference){.menu li:is(:hover,:has(>a:focus-visible)){transition:--dep .34s cubic-bezier(.3,1.5,.5,1) .03s}.menu ul::after{transition:left .3s cubic-bezier(.3,.85,.25,1) .1s,right .38s cubic-bezier(.3,.85,.25,1) .1s,visibility 0s .4s}.menu ul:has(a:is(:hover,:focus-visible))::after{transition:left .22s cubic-bezier(.3,.85,.25,1),right .3s cubic-bezier(.3,.85,.25,1)}}
@media (max-width:1240px){.menu{position:fixed;z-index:5;inset:0 0 0 auto;width:min(420px,100vw);height:100dvh;overflow:auto;overscroll-behavior:contain;padding:0;display:flex;flex-direction:column;background:var(--sol);color:var(--sur-champ);font-weight:500;font-size:18px;line-height:1.4;--ombre:var(--avant);--anneau:var(--encre);--inv5:var(--encre)}.menu:not(.ouvert):not(:popover-open){display:none}.menu::backdrop{background:var(--sol);opacity:.72}
.menu-tete{flex:none;display:flex;align-items:center;height:74px;padding-inline:var(--marge);--anneau:var(--sur-champ)}.menu .b-menu{display:block;font-size:17px}
.menu ul{flex:1 0 auto;display:grid;grid-auto-rows:minmax(52px,1fr);max-height:600px}.menu li{--h:0px;--b:0px;--c:0px;--u:clamp(1.15px,calc((100dvh - 320px)/330),1.6px);--an:1.5deg;--dep:1;--pg:var(--marge);--pd:52%}
.menu li::before{content:none}.menu .m-claude>a::after{right:auto;width:116px}.menu .m-mod::before{content:""}.menu .m-mod>a::before{box-shadow:none}.menu li>a{display:flex;align-items:center;height:100%;padding:0 var(--marge);font-size:22px;font-weight:700;line-height:1.2;color:var(--encre)}${bord(':is(:focus-visible,:active)')}.menu li>a:focus-visible{outline-offset:-5px}
.m-ici{margin-left:auto;display:flex;align-items:center;gap:9px;font-size:16px;font-weight:600}.m-ici::before{content:"";width:9px;height:14px;border:2.5px solid var(--encre);background:var(--lum)}.menu li:active{--pa:var(--lum)!important}@media (hover:hover){${bord(':hover')}}
.menu-plus{flex:none;padding:20px var(--marge) 24px;display:grid;gap:12px;--anneau:var(--sur-champ)}.menu .btn{width:100%;background:var(--btn);color:var(--btnt)!important}.menu-plus p{font-size:16px;color:var(--sur-champ-2);text-wrap:pretty}}
@media (min-width:901px) and (max-width:1240px){.menu{height:auto;max-height:100dvh;bottom:auto;box-shadow:-9px 10px 0 var(--avant)}.menu ul{grid-auto-rows:clamp(52px,calc((100dvh - 332px)/8),66px)}.menu-tete .logo{visibility:hidden}}
@media (max-width:1240px) and (prefers-reduced-motion:no-preference){.menu li{transition:--dep .46s cubic-bezier(.3,1.4,.45,1) calc(var(--i,0)*26ms + 40ms)}${[2, 3, 4, 5, 6, 7, 8].map((i) => `.menu li:nth-child(${i}){--i:${i - 1}}`).join('')}.menu li>a::before{transform:perspective(520px) rotateX(calc((1 - var(--dep))*var(--sens,-34deg)));transform-origin:50% 0}.menu li:nth-child(even){--sens:34deg}.menu li:nth-child(even)>a::before{transform-origin:50% 100%}@starting-style{.menu:popover-open li{--dep:0}}}
@media (max-width:1240px) and (min-width:560px) and (max-height:560px){.menu{width:100vw}.menu ul{grid-auto-flow:column;grid-template-rows:repeat(4,minmax(50px,1fr));grid-template-columns:1fr 1fr}.menu-plus{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;padding-block:12px}.menu .menu-plus>:not(p){flex:none;width:auto}.menu-plus>p{flex:1 1 240px}}
@supports not selector(:popover-open){@media (max-width:1240px){.menu:not(.ouvert){display:none}.entete:focus-within .menu{display:flex}}}
@media (max-width:1380px){.entete{gap:18px;--ec:18px;font-size:16px}.menu{--bl:7.5px}}
@media (max-width:1240px){.entete{font-size:17px}.entete .b-menu{display:block}}
@media (max-width:900px){.entete{height:74px;margin-bottom:-74px;gap:10px}.entete::before{inset:9px 0}.entete:not(.x) .btn-petit{display:none}.logo{font-size:26px}.menu{width:100vw}}
@supports not (animation-timeline:view()){@media (max-height:1600px){${barreFixe}}}
@supports (animation-timeline:view()){.seuil{view-timeline:--seuil block}.texte-haut{view-timeline:--texte block}
/* trois signaux donnés par le défilement : --ba5 la barre, --mo5 le nom, --en5 le bouton du téléphone. Ce sont des crans (0 ou 1) ; le mouvement, lui, se fait dans le temps, plus bas */
@media (max-height:1600px){.entete{position:sticky;top:-13px}.entete.sur-barre{--ba5:1;height:56px;top:0}
.page .entete:not(.sur-barre){animation:plie5 step-end both,entre5 step-end both;animation-timeline:scroll(root block),--texte;animation-range:0px 48px,exit calc(86% - 120px) exit 86%}.page .entete.sur-clair{animation-name:vire5,entre5}
@keyframes plie5{from{--ba5:0}50%,to{--ba5:1}}@keyframes vire5{from{--ba5:0;color:var(--encre);--rep:var(--encre);--anneau:var(--encre);--inv5:var(--papier)}50%,to{--ba5:1;color:var(--sur-champ);--rep:var(--lum);--anneau:var(--sur-champ);--inv5:var(--encre)}}@keyframes entre5{from{--mo5:0;--en5:0}50%{--mo5:1;--en5:0}to{--mo5:1;--en5:1}}
.entete::before{--des5:var(--ba5);opacity:min(1,calc(var(--des5)*60));background-color:color-mix(in srgb,var(--sol) calc(var(--des5)*100%),var(--avant));box-shadow:var(--ourlet);transform:perspective(520px) rotateX(calc((1 - var(--des5))*-90deg))}
/* page claire : la lettre change de couleur là où passe le bord de la bande (--bord5), pas avant */
.sur-clair :where(.logo>.mot,.menu:not(:popover-open) li>a){--des5:var(--ba5);--bord5:calc(56px*sin(var(--des5)*90deg)/(1 + .1077*cos(var(--des5)*90deg)));-webkit-text-fill-color:transparent;background:linear-gradient(var(--sur-champ) calc(var(--bord5) - var(--y5,4px)),var(--encre) 0);background-clip:text}.sur-clair .logo>.mot{--y5:11px}:where(.sur-clair)>.b-menu{--des5:var(--ba5);color:color-mix(in srgb,var(--sur-champ) calc(clamp(0,var(--des5)*20 - 6,1)*100%),var(--encre))}
@supports (anchor-name:--ici){.sur-clair .menu:not(:popover-open) li>[aria-current]{background:linear-gradient(var(--sur-champ) calc(var(--bord5) - 4px),var(--encre) 0);background-clip:text}}@supports not (anchor-name:--ici){.sur-clair .menu li>[aria-current]{-webkit-text-fill-color:currentColor;background-clip:border-box}}}
@media (max-height:1600px) and (max-width:900px){.entete{top:-9px}
.entete:not(.x) .btn-petit{position:absolute;right:calc(var(--marge) + 75px);display:inline-flex;padding:0 8px;font-size:16px;clip-path:inset(-8px -8px -8px calc(100% - (100% + 8px)*var(--en5)))}.sur-lp .btn-petit{right:var(--marge)!important}.entete>.b-menu{padding:0 11px}
.entete.sur-barre,.page:not(:has(.texte-haut)) .entete{--mo5:1;--en5:1}
.entete:not(.sur-barre) .btn-petit{animation:vu5 step-end both;animation-timeline:--texte;animation-range:exit calc(86% - 120px) exit 86%}@keyframes vu5{from{visibility:hidden}to{visibility:visible}}
.mot{transform-origin:0 50%;scale:calc(1 - .3*var(--mo5))}.entete>.logo::before{inset-inline:-8px calc(30%*var(--mo5) - 8px)}}
/* une seule propriété bouge, --des5 (0 repliée, 1 rabattue) : la bande et les lettres qu'elle recouvre ne peuvent pas se décaler. Mouvement réduit : pas de transition, tout est posé d'un coup au même endroit de la page */
@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.entete::before,:where(.sur-clair)>.b-menu,.sur-clair :where(.logo>.mot,.menu:not(:popover-open) li>a){transition:--des5 .3s cubic-bezier(.5,.02,.25,1)}}
@media (max-height:1600px) and (max-width:900px) and (prefers-reduced-motion:no-preference){.entete .mot{transition:--des5 .3s cubic-bezier(.5,.02,.25,1),scale .2s cubic-bezier(.3,.9,.4,1)}.entete .btn-petit{transition:box-shadow .18s,clip-path .3s cubic-bezier(.2,.8,.3,1)}}
@media (max-height:1600px) and (max-width:385px){.entete:not(.x) .btn-petit{right:calc(var(--marge) + 50px)}.entete>.b-menu{width:44px;padding:0;font-size:0}.entete>.b-menu::before{content:"";display:block;margin:auto;box-sizing:border-box;width:20px;height:14px;border-block:2px solid;background:${trois}}}
@media (max-height:1600px) and (max-width:352px){.entete{padding-inline:12px}.entete .mot{font-size:20px}.entete:not(.x) .btn-petit{right:61px;padding:0 5px}}}
@media (forced-colors:active){.menu li>:is([aria-current],:hover){text-decoration:underline;text-decoration-thickness:3px}}
`;
