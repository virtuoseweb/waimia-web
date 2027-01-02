export const MENU = [['Agents IA','/services/agents-ia','agents'],['Automatisation','/services/systemes-operationnels-ia','auto'],['Claude','/services/integration-claude'],['Sur mesure','/services/applications-internes','apps'],['Site internet','/services/site-web-ia','sites'],['Formations','/formations','conseil'],['Ressources','/ressources'],['Modèles IA','/modeles-ia']];
export const AUDIT = 'https://waimia.com/contact?offer=audit-ia-pme&amp;intent=audit';
const S = 'https://waimia.com';
const ORDRE = [2, 7, 0, 5, 3, 6, 1, 4];
const immeuble = `<svg class="immeuble" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" focusable="false"><path class="im-mur" d="M4 7H36V40H4Z"/><path class="im-corniche" d="M2 3H38V8H2Z"/>${ORDRE.map((o, i) => `<rect class="im-nuit" x="${7.6 + (i % 4) * 6.8}" y="${12 + (i > 3 ? 9.5 : 0)}" width="4.6" height="6.4"/><rect class="im-lum" style="--o:${o}" x="${7.6 + (i % 4) * 6.8}" y="${12 + (i > 3 ? 9.5 : 0)}" width="4.6" height="6.4"/>`).join('')}<path class="im-nuit" d="M7.6 31.4h11.4V36H7.6Z"/><path class="im-porte" d="M21.2 31h5V40h-5Z"/></svg>`;
export const IDENTITE = 'Waimia est une agence IA pour TPE et PME, basée à Bordeaux et active à distance partout en France.';
const entete4 = ({ sur = 'hero', actif = '', ici = false, lp = '' } = {}) => { const cour = (t) => (t === actif ? ` aria-current="${ici ? 'page' : 'true'}"` : ''), ouvert = process.env.MENU === 'ouvert';
  const tete = `<a class="evite" href="#contenu">Aller au contenu</a><header class="entete${sur === 'clair' ? ' sur-hero sur-clair' : ` sur-${sur}`}${lp ? ' sur-lp' : ''}"><a class="logo" href="${S}/" aria-label="Waimia, accueil">${immeuble}<span class="mot">Waimia</span></a>`;
  if (lp) return `${tete}<a class="btn btn-petit" href="#formulaire">${lp}</a></header>`;
  return `${tete}
<nav class="menu${ouvert ? ' ouvert' : ''}" id="menu"${ouvert ? '' : ' popover'} aria-label="Navigation principale"><div class="menu-tete"><span class="logo">Waimia</span><button class="b-menu" type="button" popovertarget="menu" popovertargetaction="hide">Fermer</button></div>
<ul>${MENU.map(([t, h, m]) => `<li${m ? ` class="m-${m}"` : ''}><a href="${S}${h}"${cour(t)}>${t}</a></li>`).join('')}</ul>
<div class="menu-plus"><a class="btn" href="${AUDIT}">Réserver l’audit gratuit</a><p>${IDENTITE}</p></div></nav>
<a class="btn btn-petit" href="${AUDIT}">Réserver l’audit gratuit</a><button class="b-menu" type="button" popovertarget="menu" aria-label="Menu">Menu</button></header>`; };
import { E5, poseEntete, jsNav } from './nav.mjs'; export const entete = E5 ? E5.entete : entete4;
import { jsBarreHaut } from './barre-haut.mjs';
export const jsAncres = () => `${jsNav()}${jsBarreHaut}document.addEventListener('click',(e)=>{const l=e.target.closest&&e.target.closest('a[href^="#"]:not([data-arret])');if(!l)return;const c=document.getElementById(l.getAttribute('href').slice(1));if(!c)return;e.preventDefault();for(let d=c.closest('details');d;d=d.parentElement&&d.parentElement.closest('details'))d.open=true;if(!c.hasAttribute('tabindex'))c.tabIndex=-1;c.focus({preventScroll:true});c.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})});`;
const barreFixe = `.entete,.entete.sur-clair{position:sticky;top:0;height:56px;margin-bottom:-56px;color:var(--sur-champ);--ombre:var(--avant);--anneau:var(--sur-champ)}.entete.sur-barre{margin-bottom:0}.entete::before,.entete.sur-barre::before{inset:0;opacity:1}
@media (max-width:900px){.entete:not(.x) .btn-petit{display:inline-flex;padding:0 9px;font-size:16px}.entete>.logo{font-size:20px}.entete>.b-menu{padding:0 11px}.immeuble{display:none}}
@media (max-width:430px){.entete{gap:6px}.entete:not(.x) .btn-petit{padding:0 7px}.entete>.b-menu{padding:0 8px}}
@media (max-width:385px){.entete>.b-menu{flex:none;width:44px;padding:0;font-size:0}.entete>.b-menu::before{content:"";display:block;margin:auto;box-sizing:border-box;width:20px;height:14px;border-block:2px solid;background:linear-gradient(currentColor,currentColor) center/100% 2px no-repeat}}
@media (max-width:352px){.entete{gap:5px;padding-inline:14px}.entete>.logo{font-size:17px}.entete:not(.x) .btn-petit{padding:0 6px;font-size:15px}}`;
const cssBase4 = `
.page [id][tabindex="-1"]{outline:none;scroll-margin-top:72px}
.page h1 .deux{position:absolute;clip-path:inset(50%)}
/* un mot écrit dans un dessin qui bouge ou grandit : sans cette précision, Chrome garde la taille de son premier tracé et le mot sort de sa forme */
:where(.page) svg text{text-rendering:geometricPrecision}
.page,.page *{box-sizing:border-box}
.page{--m0:clamp(20px,4.45vw,64px);--marge:max(var(--m0),calc((100vw - 1440px)/2 + 64px));--petit:17px;font-family:var(--texte);color:var(--encre);background:var(--papier);font-size:19px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-wrap:break-word}
.page :is(h1,h2,h3,p,ul,ol,figure,dl,dd,table){margin:0}.page a{color:inherit}
.page :focus-visible{outline:3px solid var(--anneau,currentColor);outline-offset:3px;border-radius:3px}.nuit,.entete,.sombre,.facade,.fin,.gare-s,section.suite{--anneau:var(--sur-champ)}.entete.sur-clair{--anneau:var(--encre)}
.evite{position:fixed;z-index:210;left:12px;top:0;translate:0 -110%;padding:14px 20px;background:var(--papier);color:var(--encre);font-weight:700;border-radius:0 0 4px 4px;box-shadow:0 0 0 3px var(--encre)}.evite:focus{translate:0 0}[id=contenu]{scroll-margin-top:90px}[id=contenu]:focus{outline:none}
.insec{white-space:nowrap}.titre{font-family:var(--titre);font-weight:var(--gr);line-height:var(--hl);letter-spacing:var(--ls);text-wrap:balance}
.btn{display:inline-flex;align-items:center;justify-content:center;text-align:center;min-height:56px;padding:0 24px;border-radius:4px;font-weight:700;font-size:18px;line-height:1.2;text-decoration:none;background:var(--btn-p);color:var(--btnt-p)!important;box-shadow:inset 0 0 0 2px var(--btn-b,transparent);transition:box-shadow .18s,translate .18s}
.btn:hover{box-shadow:inset 0 0 0 2px var(--btn-b,transparent),-5px 5px 0 0 var(--ombre,var(--encre));translate:3px -3px}.btn:active{box-shadow:none;translate:0 0}
.btn-2{background:transparent;color:inherit!important;box-shadow:inset 0 0 0 2px currentColor}.btn-2:hover{box-shadow:inset 0 0 0 2px currentColor,-5px 5px 0 0 var(--ombre,var(--encre))}
.btn-petit{min-height:46px;padding:0 18px;font-size:17px;white-space:nowrap}
.page{timeline-scope:--seuil,--texte}
.entete{position:relative;z-index:20;display:flex;align-items:center;gap:22px;height:82px;margin-bottom:-82px;padding:0 var(--marge);font-weight:600;font-size:17px;line-height:1.2;color:var(--sur-champ);--ombre:var(--avant)}
/* la barre du haut passe au-dessus de tout ce que la page fait bouger : aucune pièce ne monte plus haut */.page>.entete{z-index:200}
.entete::before{content:"";position:absolute;inset:13px 0;z-index:-1;background:var(--sol);opacity:0}.entete.sur-barre{margin-bottom:0}.entete.sur-barre::before{inset:0;opacity:1}
.entete.sur-clair{color:var(--encre);--ombre:var(--nuit)}
.logo{position:relative;font-family:var(--titre);font-weight:var(--gr);font-size:28px;text-decoration:none;margin-right:auto;padding:8px 0}
.immeuble{position:absolute;left:-52px;top:50%;translate:0 -50%;visibility:hidden}.sur-barre .immeuble{visibility:visible}.im-mur{fill:var(--c3)}.im-corniche{fill:var(--b58)}.im-nuit{fill:var(--sol)}.im-lum{fill:var(--lum);opacity:clamp(0,var(--o) + 1 - var(--lu),1)}.im-porte{fill:var(--b76)}
@property --lu{syntax:'<number>';inherits:true;initial-value:0}
.entete .btn-petit{min-height:44px;background:var(--btn);color:var(--btnt)!important}
.b-menu{font:inherit;font-weight:700;cursor:pointer;min-height:44px;padding:0 16px;border:0;border-radius:4px;background:none;color:inherit;box-shadow:inset 0 0 0 2px currentColor;display:none}
.menu{margin:0;border:0;max-width:none;max-height:none}.menu ul{list-style:none;margin:0;padding:0}.menu li a{text-decoration:none}
@media (min-width:1241px){.menu{display:block;position:static;inset:auto;width:auto;height:auto;padding:0;overflow:visible;background:none;color:inherit;font:inherit}.menu-tete,.menu-plus{display:none}.menu ul{display:flex;gap:22px}.menu li a{display:block;white-space:nowrap;padding:13px 0;background:linear-gradient(currentColor,currentColor) 0 calc(100% - 7px)/0 3px no-repeat;transition:background-size .22s}.menu li a:is(:hover,:focus-visible,[aria-current]){background-size:100% 3px}}
@media (max-width:1240px){.menu{position:fixed;z-index:5;inset:0 0 0 auto;width:min(420px,100vw);height:100dvh;overflow:auto;padding:0 28px 28px;background:var(--papier);color:var(--encre);box-shadow:-14px 0 0 var(--avant);font-weight:500;font-size:18px;line-height:1.4;--ombre:var(--encre);--anneau:var(--encre)}.menu:not(.ouvert):not(:popover-open){display:none}.menu::backdrop{background:var(--sol);opacity:.72}
.menu-tete{display:flex;align-items:center;height:74px}.menu .b-menu{display:block}.menu li{--teinte:var(--trait);border-bottom:1px solid var(--trait)}.menu li a{display:flex;align-items:center;gap:16px;min-height:54px;font-size:21px;font-weight:700}.menu li a::before{content:"";flex:none;width:10px;height:28px;background:var(--teinte);transition:width .18s}.menu li a[aria-current]::before{width:26px}.menu li a[aria-current]::after{content:"vous êtes ici";margin-left:auto;font-size:16px;font-weight:600;color:var(--encre-2)}.menu li a:hover{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:2px}
.menu-plus{padding-top:20px;display:grid;gap:14px}.menu .btn{width:100%}.menu-plus p{font-size:16px;color:var(--encre-2);text-wrap:pretty}}
.m-agents{--teinte:var(--m-agents,var(--trait))!important}.m-auto{--teinte:var(--m-auto,var(--trait))!important}.m-apps{--teinte:var(--m-apps,var(--trait))!important}.m-sites{--teinte:var(--m-sites,var(--trait))!important}.m-conseil{--teinte:var(--m-conseil,var(--trait))!important}
@media (max-width:1240px) and (prefers-reduced-motion:no-preference){.menu{transition:translate .28s cubic-bezier(.2,.8,.2,1),overlay .28s allow-discrete,display .28s allow-discrete;translate:100% 0}.menu:popover-open,.menu.ouvert{translate:0 0}@starting-style{.menu:popover-open{translate:100% 0}}}
@media (max-width:1380px){.entete{gap:18px;font-size:16px}.menu ul{gap:15px}}
@media (max-width:1240px){.entete{font-size:17px}.entete .b-menu{display:block}}
@media (max-width:900px){.entete{height:74px;margin-bottom:-74px;gap:10px}.entete::before{inset:9px 0}.entete:not(.x) .btn-petit{display:none}.logo{font-size:26px}.sur-barre .immeuble{visibility:hidden}.menu{width:100vw;padding-inline:var(--marge)}.menu li a{min-height:56px;font-size:22px}}
@media (max-width:1440px) and (min-width:901px){.immeuble{display:none}}
@media (max-height:1600px) and (prefers-reduced-motion:reduce){${barreFixe}}
@supports not (animation-timeline:view()){@media (max-height:1600px){${barreFixe}}}
@supports (animation-timeline:view()){.seuil{view-timeline:--seuil block}.texte-haut{view-timeline:--texte block}
@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.entete{--sd:entry 72%;--sa:entry 96%;position:sticky;top:-13px}.entete.sur-barre{height:56px;top:0}.entete::before{animation:barre linear both;animation-timeline:--seuil;animation-range:entry 72% entry 96%}.entete.sur-barre::before{animation:none}@keyframes barre{from{opacity:0}to{opacity:1}}
.entete .immeuble{animation:montre linear both,fenetres steps(8) both;animation-timeline:--seuil,scroll(root block);animation-range:entry 72% entry 96%,0% 100%}@keyframes montre{from{visibility:hidden;opacity:0}to{visibility:visible;opacity:1}}@keyframes fenetres{from{--lu:0}to{--lu:8}}}
@media (max-height:1600px) and (max-width:900px) and (prefers-reduced-motion:no-preference){.entete{top:-9px}.entete .immeuble{left:0}.sur-barre .immeuble{visibility:visible}.entete:not(.sur-barre)::before{animation-timeline:--texte;animation-range:exit 1% exit 8%}
.entete:not(.x) .btn-petit{position:absolute;right:calc(var(--marge) + 75px);display:inline-flex;padding:0 8px;font-size:16px}.sur-lp .btn-petit{right:var(--marge)!important}.entete>.b-menu{padding:0 11px}
.entete:not(.sur-barre) :is(.btn-petit,.mot,.immeuble){animation:montre linear both;animation-timeline:--texte;animation-range:exit 74% exit 94%}.entete:not(.sur-barre) .mot{animation-name:cache}.entete:not(.sur-barre) .immeuble{animation:montre linear both,fenetres steps(8) both;animation-timeline:--texte,scroll(root block);animation-range:exit 74% exit 94%,0% 100%}@keyframes cache{from{visibility:visible;opacity:1}to{visibility:hidden;opacity:0}}.sur-barre .mot{visibility:hidden}}
@media (max-height:1600px) and (min-width:353px) and (max-width:900px) and (prefers-reduced-motion:no-preference){.entete .immeuble{display:none}.mot{display:inline-block;transform-origin:0 50%}.sur-barre .mot{visibility:visible;scale:.7}.entete:not(.sur-barre) .mot{animation-name:serre;animation-range:exit 74% exit 86%}.entete:not(.sur-barre) .btn-petit{animation-range:exit 86% exit 95%}@keyframes serre{from{scale:1}to{scale:.7}}}
@media (max-height:1600px) and (min-width:353px) and (max-width:385px) and (prefers-reduced-motion:no-preference){.entete:not(.x) .btn-petit{right:calc(var(--marge) + 50px)}.entete>.b-menu{width:44px;padding:0;font-size:0}.entete>.b-menu::before{content:"";display:block;margin:auto;box-sizing:border-box;width:20px;height:14px;border-block:2px solid;background:linear-gradient(currentColor,currentColor) center/100% 2px no-repeat}}
@media (max-height:1600px) and (max-width:352px) and (prefers-reduced-motion:no-preference){.immeuble{display:none}.entete:not(.sur-barre) .mot{animation-range:exit 60% exit 73%}}}
.sombre .btn:not(.btn-2),.nuit .btn:not(.btn-2){background:var(--btn);color:var(--btnt)!important}
.nuit{--ombre:var(--ombre-hero)}
.nuit-texte{position:relative;padding:clamp(4px,2.2vh,26px) 0 0 var(--marge);display:flex;flex-direction:column;align-items:flex-start;max-width:calc(var(--marge) + min(730px,51vw))}
.nuit h1 .g{display:block;font-size:calc(clamp(44px,min(6.35vw,10.8vh),100px)*var(--ech));white-space:normal}
.nuit h1 .s{display:block;font-size:calc(clamp(22px,min(2.35vw,3.9vh),36px)*var(--ech));line-height:1.12;letter-spacing:0;margin-top:clamp(8px,1.5vh,16px);max-width:min(620px,45vw)}
.lede{font-size:clamp(17px,min(1.42vw,2.35vh),21px);line-height:1.5;max-width:min(600px,42.5vw);margin-top:clamp(12px,2.2vh,22px)!important;color:var(--t-hero-2);text-wrap:pretty}
.ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:clamp(14px,2.7vh,26px)}
.qui{display:flex;gap:14px;align-items:center;margin-top:clamp(12px,2.2vh,22px)!important;font-size:var(--petit);line-height:1.38;color:var(--t-hero-2)}.qui .qt{max-width:31em}.qui .qt b{color:var(--t-hero);font-weight:700}@media (min-width:1241px){.qui .qt>span{display:block}}.qui img{width:58px;height:58px;border-radius:50%;object-fit:cover;background:var(--disque);flex:none}
.reperes{list-style:none;padding:0;display:grid;font-size:var(--petit);line-height:1.35}.reperes li{display:flex;gap:.7em;align-items:baseline}.reperes li::before{content:"";flex:none;width:9px;height:12px;background:var(--lum);translate:0 1px}
.rep-texte .reperes{display:none}.nuit-legende .reperes{grid-template-columns:auto auto;gap:3px 36px}
@media (max-width:1240px){.rep-texte .reperes{display:grid;gap:9px;font-size:18px}.rep-texte .reperes li::before{background:var(--lum);box-shadow:inset 0 0 0 1.5px var(--encre)}.nuit-legende .reperes{display:none}.nuit-legende .heures{margin-left:auto}}
@media (max-width:1240px) and (min-width:901px){.nuit .btn{padding:0 16px;font-size:17px;min-height:52px}.qui .qt{max-width:19em}}
@media (max-width:900px){.page{font-size:18px;--petit:16px}
.nuit-texte{max-width:none;padding:10px var(--marge) 0}.nuit h1 .g{font-size:calc(clamp(36px,11.9vw,72px)*var(--ech))}.nuit h1 .s{font-size:calc(clamp(20px,5.9vw,32px)*var(--ech));max-width:none;margin-top:10px}.lede{max-width:none;font-size:18px;line-height:1.48;margin-top:16px!important}.ctas{width:100%;margin-top:20px;gap:6px}.ctas .btn{flex:1 1 100%}.ctas .btn-2{min-height:46px;box-shadow:none;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px}.qui{margin-top:12px!important}.nuit-legende .heures{margin-left:0}}
.bande{position:relative;overflow:hidden;overflow:clip;background:var(--fond);color:var(--t);--ombre:var(--t);min-height:min(100vh,760px);display:flex;flex-direction:column;isolation:isolate}
.bande-texte{padding:clamp(56px,8.4vh,88px) 0 0 var(--marge);max-width:calc(var(--marge) + min(540px,41vw));display:grid;gap:18px;justify-items:start}
.bande h2{font-size:calc(clamp(40px,4.7vw,70px)*var(--ech))}.bande p{color:var(--t2);max-width:34em;text-wrap:pretty}
.lien{font-weight:700;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px;padding:10px 0}
.bande-decor{position:absolute;right:calc((100% - min(100%,1480px))/2 + min(100%,1480px)*var(--d,0));bottom:0;width:calc(min(100%,1480px)*var(--l,.68));z-index:-1;pointer-events:none}
.bande.gauche .bande-texte{margin-left:auto;max-width:calc(var(--marge) + min(560px,42vw));padding-left:0;padding-right:var(--marge)}
.bande{--p:1}@property --p{syntax:'<number>';inherits:true;initial-value:0}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.bande{view-timeline:--bande block}.bande-decor{animation:avance linear both;animation-timeline:--bande;animation-range:cover 16% cover 56%}@keyframes avance{from{--p:0}to{--p:1}}}}
@media (max-width:900px){.bande{min-height:0}.bande-texte,.bande.gauche .bande-texte{max-width:none;margin:0;padding:56px var(--marge) 0}.bande-decor{position:relative;left:auto;right:auto;width:var(--lar-m,150%);margin:var(--haut-m,26px) 0 0 var(--dec-m,-25%)}}
.lecture{padding:clamp(56px,9vh,96px) var(--marge);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,400px);gap:clamp(32px,6vw,88px);align-items:start}
.lecture h2{font-size:calc(clamp(32px,3.2vw,46px)*var(--ech));line-height:1.06}.lecture .prose{display:grid;gap:22px;max-width:42em}.lecture .prose p{color:var(--encre-2)}.lecture .prose a{color:var(--lien);font-weight:600;text-underline-offset:4px;text-decoration-thickness:2px}
.partage{width:100%;border-collapse:collapse;font-size:18px;line-height:1.45}.partage caption{text-align:left;font-weight:700;padding-bottom:10px}.partage th{text-align:left;font-weight:700;padding:12px 16px 12px 0;border-bottom:3px solid var(--encre)}.partage td{padding:13px 16px 13px 0;border-bottom:1px solid var(--trait);vertical-align:top}.partage td:last-child,.partage th:last-child{padding-right:0}
.offre{background:var(--pale);padding:28px;border-radius:4px;display:grid;gap:14px;justify-items:start}.offre h3{font-family:var(--texte);font-weight:800;font-size:23px;line-height:1.25}.offre p{color:var(--encre-2);font-size:18px}
@media (max-width:900px){.lecture{grid-template-columns:minmax(0,1fr)}.partage{font-size:17px}}
`;

export const cssBase = poseEntete(cssBase4);
