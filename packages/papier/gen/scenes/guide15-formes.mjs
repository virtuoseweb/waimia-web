import { cotes, ht, som } from './billet-modele.mjs'; import { FORMES, COTES } from './guide-formes.mjs'; import { bouge } from './guide-classeur.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';

const lignes = (l) => l.map((x, i) => `<path class="gc-t" d="M24 ${76 + i * 20}h${x}v8h${-x}Z"/>`).join('');
export const feuillet = (i = 0) => `<svg viewBox="0 0 220 300" focusable="false"><path class="gc-p" d="M0 0H220V300H0Z"/><path class="gc-s" d="M16 ${i === 1 ? 88 : 24}h${[136, 178, 96][i % 3]}v${i === 1 ? 24 : 26}h${-[136, 178, 96][i % 3]}Z"/><path class="gc-e" d="M24 32h${[108, 126, 84][i % 3]}v10h${-[108, 126, 84][i % 3]}Z"/>${lignes([[168, 132, 150, 96], [150, 164, 120, 140], [120, 92, 134, 70]][i % 3])}</svg>`;
let nc = 0; garde(() => nc, (v) => { nc = v; });
export const chemises = (b, piece = feuillet) => { const id = `gc${++nc}`; return `<div class="bi-large gu-chemises gc" style="--n:${b.liste.length}" data-visuel>${b.liste.map((x, i) => `<section class="gu-ch" style="--i:${i}"><span class="gc-dos" aria-hidden="true"></span><span class="gc-f" aria-hidden="true"><span class="gc-in"></span><span class="gc-in"></span><span class="gc-pi">${piece(i)}</span></span><h3><label><input type="radio" name="${id}"><span>${x.t}</span></label></h3><ul class="puces">${x.l.map((y) => `<li><p>${y}</p></li>`).join('')}</ul></section>`).join('')}</div>`; };

export const depot = ({ id, titre, textes, agir, couverture, attache, classe = '', style = '' }) => `<section class="partie gu-f gu-carte${classe}" id="${id}" aria-labelledby="t-${id}" data-ressource style="${style}">${attache}<div class="gu-res-t"><h2 class="titre" id="t-${id}">${titre}</h2>${textes}${agir}</div><div class="gu-res-v" data-visuel aria-hidden="true"><span></span><span></span>${couverture}<span class="gu-pince"></span></div></section>`;

const fixe = (f) => (b) => { const h = f(b); return /€/.test(h) ? h.replace('class="bi-large ', 'class="bi-large gu-fixe ') : h; };
export const FORMES_15 = { chemises: (b) => chemises(b), choisir: (b) => chemises({ liste: [b.oui, b.non] }), ...Object.fromEntries(['marches', 'tiroir', 'chiffres'].map((k) => [k, fixe(FORMES[k])])) };
export const COTES_15 = {
  chemises: (b) => cotes(34 + som(b.liste, (x) => 158 + ht(x.t, 20, 220, 23.2, 800) + som(x.l, (y) => ht(y, 17.5, 270, 24.85) + 12)), 34, 34, 34 + 190 + Math.max(...b.liste.map((x) => som(x.l, (y) => ht(y, 17.5, 940 / b.liste.length - 80, 24.85) + 12))), 34, 34),
  choisir: (b) => COTES_15.chemises({ liste: [b.oui, b.non] }), dossiers: COTES.dossiers,
};

const OMB = 'color-mix(in srgb,var(--nuit) 24%,transparent)';
export const cssFormes15 = `
/* les chemises : même carton pour toutes, aucune n'est choisie d'avance */
.gu-prose .gc{padding-top:0;gap:26px}.gc .gu-ch{--of:var(--b90);--do:var(--b64);grid-template-rows:112px auto 1fr;transition:--of .2s}.gu-p .gc .gu-ch{--of:var(--b90)}.gc .gu-ch::before,.gc .gu-ch::after{display:none}
.gc-dos{position:absolute;z-index:-2;inset:66px 0 0;background:var(--do);clip-path:polygon(0 0,58% 0,66% 24px,100% 24px,100% 100%,0 100%);translate:7px -5px}
.gc-f{position:absolute;z-index:-1;top:0;left:19%;width:62%;height:236px}.gc-f{clip-path:inset(-160px -90px 0 -90px)}.gc-f>*{position:absolute;left:0;top:22px;width:100%;transform-origin:50% 100%;transition:translate .35s cubic-bezier(.3,.1,.2,1)}.gc-in{height:214px;background:var(--papier);box-shadow:-5px 6px 0 ${OMB}}.gc-in:first-child{rotate:3.4deg;left:7%;background:var(--b76)}.gc-in+.gc-in{rotate:1.2deg;left:3%;background:var(--pale)}.gc-pi{rotate:-1.6deg;box-shadow:-5px 6px 0 ${OMB}}.gc-f svg{display:block;width:100%;height:auto;overflow:hidden}.gc-p{fill:var(--papier)}.gc-t{fill:var(--b76)}.gc-e{fill:var(--encre)}.gc-s{fill:var(--lum)}
.gu-prose .gc h3{grid-row:2;max-width:92%;padding:0;font-size:22px;clip-path:polygon(0 100%,0 10px,10px 0,calc(100% - 34px) 0,100% 100%)}.gc h3 label{position:relative;display:flex;align-items:center;gap:13px;min-height:56px;padding:13px 50px 11px 22px;cursor:pointer}.gc h3 label::before{content:"";flex:none;box-sizing:border-box;width:24px;height:24px;border:3px solid currentColor;border-radius:50%;background:var(--papier)}.gc h3 input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}.gc h3 label:hover span{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.gc h3:has(:focus-visible){outline:none}.gc h3 label:has(:focus-visible){box-shadow:inset 0 0 0 4px var(--encre)}.gu-prose .gc ul{grid-row:3;padding-top:14px;box-shadow:-9px 11px 0 ${OMB}}
.gc .gu-ch:hover .gc-pi{translate:0 -14px}.gc .gu-ch:has(:checked){--of:var(--lum);--do:var(--b52)}.gc .gu-ch:has(:checked) .gc-pi{translate:0 -20px}.gc .gu-ch:has(:checked) h3 label::before{background:radial-gradient(circle,var(--champ) 0 5.5px,var(--papier) 6px)}
/* la fiche cartonnée de la ressource */
.gu-prose .gu-carte{--fs:var(--b90);--pale:var(--papier);display:grid;grid-template-columns:minmax(0,1.24fr) minmax(0,1fr);gap:40px 64px;align-items:center}.gu-carte .gu-res-v>span:not(.affichette,.gu-pince){background:var(--b64)}.gu-carte .gu-res-v>span:nth-child(2){background:var(--b76)!important}.gu-carte .gu-res-v .affichette{box-shadow:-9px 11px 0 ${OMB}}.gu-carte .case label::before{box-shadow:inset 0 0 0 3px var(--champ)}.gu-carte .gu-res-v>.gu-pince{background:var(--b52)!important}
/* le surligneur d'un tableau : un trait par ligne, dans la colonne qu'on vient lire */
.gu-prose table.tab[class*="forte-"]{--trait-l:linear-gradient(var(--lum),var(--lum)) 0 50%/100% calc(100% - 12px) no-repeat}
${[1, 2, 3, 4, 5].map((k) => `.gu-prose .tab.forte-${k} tbody tr>:nth-child(${k + 1})`).join(',')}{background:var(--trait-l);color:var(--encre)}
${[1, 2, 3, 4, 5].map((k) => `.gu-prose .tab.forte-${k} thead tr>:nth-child(${k + 1})`).join(',')}{background:none;color:var(--encre);font-weight:800}
/* l'ombre d'une fiche de profil : le ton des ombres de feuille. Du bleu du sol, elle se confondait avec le dessin et lui rongeait le coin */
.gu-prose .gu-profils .gu-prof-v{box-shadow:-9px 11px 0 ${OMB}}
/* l'étagère : le classeur refermé, puis les trois suivants, contre un mur clair */
.gu-etage{--sur-champ:var(--encre);--sur-champ-2:var(--encre-2);--lien:var(--champ);--marge-e:max(var(--marge),calc((100% - 1240px)/2));margin:0;padding:clamp(150px,19vh,190px) var(--marge-e) clamp(64px,9vh,96px);background:var(--b90);overflow:hidden;overflow:clip}.gu-etage .gu-cl::after{background:var(--b58);box-shadow:0 8px 0 var(--b76);left:-100vw;right:-100vw}.gu-etage .gu-cl{background:linear-gradient(var(--b58),var(--b58)) 0 100%/100% 18px no-repeat}.gu-etage .gu-cl-t b{text-decoration-color:var(--b52)}
.gu-classeur:has(+.gu-etage) .gu-fin{margin-bottom:calc(-78px - clamp(64px,9.6vh,104px))}.gu-classeur:has(+.gu-etage){z-index:1}
@media (max-width:900px){.gu-prose .gc{gap:10px}.gc .gu-ch{grid-template-rows:84px auto auto}.gc-dos{inset:46px 0 0}.gc-f{left:30%;width:56%;height:170px}.gc-f>*{top:14px}.gc-in{height:156px}.gu-prose .gc h3{font-size:20px}.gc h3 label{padding:12px 44px 10px 16px;min-height:52px}
.gu-prose .gu-carte{grid-template-columns:minmax(0,1fr);gap:30px}.gu-carte .gu-res-v{border-top:34px solid transparent}
.gu-etage{padding:56px var(--marge) 56px}.gu-etage .gu-cl{align-self:end}.gu-etage .gu-cl-t{align-self:stretch;padding-bottom:26px}.gu-etage .gu-cl::after{box-shadow:0 5px 0 var(--b76)}.gu-etage .gu-cl{background-size:100% 10px}
/* au téléphone, le classeur refermé vient sous le titre des questions, posé sur leur premier filet */
.gu-faq .qr{order:3}.gu-faq .gu-fin{order:2;width:min(56%,204px);margin:6px 0 -4px 12px!important}.gu-faq .q-tete h2{order:1}}
/* ---------- le mouvement ---------- */
@keyframes gu-place{from{translate:var(--dx,0px) var(--dy,0px);rotate:var(--dr,0deg)}}@keyframes gu-lum{from{background-size:0% calc(100% - 12px)}}
${bouge(`
/* un papier prend sa place : --i retarde le voisin de droite, --dx --dy --dr disent d'où il vient */
.gu-prose :is(.gu-marches>li,.gu-tiroir>li,.gu-chiffres>div,.gc-pi,.gc-in,.gu-prof-v,.gu-doc-c>*,.gu-res-v>*,.bi-cor .affichette,.bi-detail>*),.gu-etage .gu-cl{animation:gu-place linear both;animation-timeline:view();animation-range:cover calc(20px + var(--i,0)*var(--pas,44px)) cover calc(250px + var(--i,0)*var(--pas,44px))}
.gu-prose .gu-marches:not(.gu-m-rangs)>li{--dy:calc(var(--i)*26px + 34px)}.gu-prose .gu-m-rangs>li{--dx:calc(var(--i)*-22px - 26px);--pas:0px}
.gu-tiroir>li{--dy:34px}.gu-chiffres>div{--dy:56px}.gu-chiffres>:nth-child(2){--i:1}.gu-chiffres>:nth-child(3){--i:2}.gu-chiffres>:nth-child(4){--i:3}
.gc-pi{--dy:78px;--dr:0deg;--pas:52px}.gc-in{--dy:54px;--pas:52px}
.gu-prof-v{--dx:-30px;--dr:-2.5deg}.gu-doc-c>*{--dr:-2deg;--dy:18px}
.gu-res-v>*{--dr:-2deg;--dy:-26px}
.bi-cor .affichette{--dx:38px;--dr:5deg}.bi-detail>*{--dx:44px}
/* au téléphone, le nom du lien est à droite de sa vignette : elle arrive de la gauche, elle ne lui passe pas dessus */
@media (max-width:900px){.bi-cor .affichette{--dx:-18px;--dr:-4deg}}
.gu-prose .gu-fixe.gu-fixe.gu-fixe>*{animation:none}.gu-prose .gu-fixe.gu-marches .gu-m-f{background:linear-gradient(var(--of),var(--of)) 0 0/100% 100% no-repeat;animation:gu-bande linear both;animation-timeline:view();animation-range:cover 30px cover 210px}@keyframes gu-bande{from{background-size:0% 100%}}
.gu-etage .gu-cl{--dx:64px;--dr:3deg;--pas:60px}@media (max-width:900px){.gu-etage .gu-cl{--dx:-58px;--dr:-3deg}}.gu-etage li:nth-child(2) .gu-cl{--i:1}.gu-etage li:nth-child(3) .gu-cl{--i:2}
/* le surligneur passe, une ligne après l'autre */
${[1, 2, 3, 4, 5].map((k) => `.gu-prose .tab.forte-${k} tbody tr>:nth-child(${k + 1})`).join(',')}{animation:gu-lum linear both;animation-timeline:view();animation-range:cover 50px cover 230px}`)}
@media (prefers-reduced-motion:reduce){.gc-f>*,.gu a.gu-corne{transition:none!important}}
`;
