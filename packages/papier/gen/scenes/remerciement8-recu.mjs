import { teinte } from '../../kit-v15/teintes.mjs';
export const heros = (T, { avatar, scene, ouvre = 'Ouvrir l’enveloppe' }) => `<section class="heros claire me-heros" id="heros" style="${teinte('bleu', 'jour')}"><div class="heros-corps">
<div class="heros-scene me-scene" aria-hidden="true"><div class="me-boite">${scene}</div></div>
<div class="heros-texte texte-haut me-texte" id="contenu" tabindex="-1"><h1 class="titre">${T.h1}</h1><p class="lede">${T.lede}</p>
<dl class="me-ticket me-t${T.ticket.length}">${T.ticket.map(([a, b]) => `<div><dt>${a}</dt><dd>${b.replace('noreply@virtuoseweb.fr', 'noreply@<wbr>virtuoseweb.fr').replace('s’il y en a un', 's’il&nbsp;y&nbsp;en&nbsp;a&nbsp;un')}</dd></div>`).join('')}</dl>
${T.projet ? `<div class="me-projet"><p>${T.projet.p}</p><div class="me-agir"><a class="btn me-b1" href="${T.projet.boutons[0][1]}">${T.projet.boutons[0][0]}</a><p class="me-qui"><img src="${avatar}" alt="Simon Beros" width="56" height="56"><span>${T.projet.mention}</span></p></div></div>` : `<p class="me-aide">${T.aide}</p>`}</div>
<a class="me-ouvre" href="#lettre"><span class="vh">${ouvre}</span></a></div></section>`;

export const cssRecu = `
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.me-heros{isolation:auto;overflow:visible;overflow-x:clip}.me-heros .heros-corps{min-height:var(--hh);padding-top:82px}
.me-scene{overflow:clip;z-index:0;background:var(--fond)}.me-boite{position:absolute;right:var(--rx);bottom:0;width:calc(1440*var(--u));height:calc(900*var(--u))}
.me-texte{z-index:3;--col:min(600px,43vw);padding-top:clamp(8px,calc((var(--hh) - 640px)*.17),64px)!important}
.me-heros h1{--t1:clamp(44px,min(6.6vw,10.6vh),112px);line-height:.96;max-width:6.6em}
.me-heros .lede{font-size:clamp(18px,min(1.5vw,2.5vh),23px);max-width:min(560px,40vw)}
/* le ticket : trois coupons, deux lignes de perforations, un bord déchiré */
.me-ticket{position:relative;display:grid;grid-template-columns:repeat(3,auto);margin-top:clamp(18px,3.4vh,32px)!important;background:var(--papier);box-shadow:-8px 8px 0 var(--b76);color:var(--encre)}
.me-ticket>div{position:relative;padding:13px clamp(10px,1.5vw,22px) 15px}.me-ticket dt{font-size:16px;line-height:1.3;color:var(--encre-2)}.me-ticket dd{font-weight:700;font-size:clamp(16px,1.25vw,18px);line-height:1.3}
.me-ticket>div+div::before{content:"";position:absolute;left:-2px;top:8px;bottom:8px;border-left:4px dotted var(--fond)}.me-ticket>div+div::after{content:"";position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:var(--fond)}
.me-projet{margin-top:clamp(20px,3.8vh,34px)}.me-projet>p,.me-aide{font-size:19px;line-height:1.5;color:var(--t2);max-width:31em}.me-aide{margin-top:clamp(18px,3.4vh,30px)!important;text-wrap:balance}
.me-agir{display:flex;align-items:center;gap:14px 20px;margin-top:16px}.me-agir .btn{background:var(--btn);color:var(--btnt)!important;white-space:nowrap;flex:none}.me-qui{display:flex;align-items:center;gap:12px;font-size:16px;line-height:1.3;color:var(--t2)}.me-qui b{color:var(--t)}.me-qui img{width:56px;height:56px;border-radius:50%;object-fit:cover;background:var(--b64);flex:none}
@media (min-width:901px){.me-ticket.me-t3 dd{white-space:nowrap}}
/* fenêtres étroites : la mention passe sous le bouton ; le ticket de la lettre, dont l'adresse est longue, prend une ligne par coupon */
.me-e3 .me-ticket{width:max-content}.me-e3 .me-ticket>div{padding-inline:clamp(10px,.95vw,15px)}
@media (min-width:901px) and (max-width:1240px){.me-agir{flex-direction:column;align-items:flex-start}.me-e0 .ru-ag{display:none}}
@media (min-width:901px) and (max-width:1240px) and (max-height:800px){.me-e0 .me-heros h1{--t1:5.4vw;max-width:none;white-space:nowrap}}
@media (min-width:901px) and (max-width:1400px){.me-e3 .me-ticket{grid-template-columns:minmax(0,1fr)}.me-e3 .me-ticket>div{display:grid;grid-template-columns:10.6em auto;gap:0 14px;align-items:baseline;padding:9px 18px}.me-e3 .me-ticket>div+div::before{left:10px;right:10px;top:-2px;bottom:auto;border-left:0;border-top:4px dotted var(--fond)}}
@media (min-width:901px) and (max-width:990px){.page.me{--rx:-64px}}
/* deux états sans bouton : la nouvelle descend, au niveau de la rue */
.me-e1 .me-heros h1{max-width:5em}.me-e1 .me-texte,.me-e3 .me-texte{padding-top:clamp(8px,calc((var(--hh) - 600px)*.3),110px)!important}
/* le lien posé sur le courrier : or = distance au bord droit, ob = au bas, ol × oh = sa taille */
.me-ouvre{position:absolute;z-index:4;right:calc(var(--rx) + var(--or,195)*var(--u));bottom:calc(var(--ob,-10)*var(--u));width:calc(var(--ol,560)*var(--u));height:calc(var(--oh,180)*var(--u))}
.page.me-e1{--nap:130;--e0x:255;--e0l:150;--or:140;--ob:250;--ol:236;--oh:200}.page.me-e3{--nap:130;--or:395;--ob:318;--ol:118;--oh:124}
`;
