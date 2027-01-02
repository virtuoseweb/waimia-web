import CADRES from '../../donnees/cadrages.mjs'; import { vitre } from './billet-affiches.mjs'; import { teinte } from '../../kit-v15/teintes.mjs'; import { chat } from '../../kit-v15/scenes/chat.mjs'; import { cssTheatre } from '../../kit-v15/theatre.mjs'; import { cssAffichettes } from '../../kit-v15/affichettes.mjs';
const n = (x) => +x.toFixed(2);
export const bouge = (css, plus = '') => `@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference)${plus}{${css}}}`;

export const sujetDe = (slug, html) => {
  const c = CADRES[slug], fen = +/--fen:([\d.]+)/.exec(html)[1], a = -parseFloat(/--r:(-?[\d.]+)%/.exec(html)[1]) * 14.56, p = [...(c[5] || '')].map((x) => parseInt(x, 36)), i0 = Math.max(0, Math.floor(a / 26)), i1 = Math.min(55, Math.ceil((a + fen) / 26)), max = Math.max(1, ...p.slice(i0, i1));
  let g = i0, d = i1 - 1; while (g < d && p[g] < max * .3) g++; while (d > g && p[d] < max * .3) d--; const x0 = g * 26, x1 = (d + 1) * 26;
  return { u: n((x0 + x1) / 2), l: Math.max(300, x1 - x0), y: c[2] || 60 };
};

export const titreEnDeux = (h1) => { const m = /^(.{4,58}?)\s?(:)\s+(.+)$/.exec(h1); return m ? [m[1], m[3]] : [h1, '']; };
export const corpsDuTitre = (g, { mesure, mot, largeurs, haut, max, lignes = 3 }) => {
  let mieux = null; for (let k = 1; k <= lignes; k++) { let c = Math.min(max, haut / k); for (; c > 24; c -= .5) if (largeurs.every(([w, f]) => { const x = c * f / largeurs[0][1]; return mot(g) * x <= w && mesure(g, x, w) <= k; })) break; if (!mieux || c > mieux.c + 3) mieux = { c, k: mesure(g, c, largeurs[0][0]) }; }
  return mieux; };

const DEFS = `<svg class="gu-defs" width="0" height="0" aria-hidden="true" focusable="false"><symbol id="gu-anneau" viewBox="0 0 150 92"><path class="an-om" d="M12 82C12 24 116 24 116 82"/><path class="an-m" d="M22 68C22 4 128 4 128 68"/><path class="an-c" d="M20 62C22 0 122 -2 126 58"/><path class="an-p" d="M4 54H40V84H4Z"/><path class="an-v" d="M15 63H29V75H15Z"/></symbol></svg>`;
const anneau = '<svg class="gu-an" viewBox="0 0 150 92" focusable="false"><use href="#gu-anneau"/></svg>', trou = '<span class="gu-t"></span>';
export const attache = `<span class="gu-at" aria-hidden="true">${trou}${trou}${anneau}${anneau}</span>`;

const NUMERO = /^(?:bloc|étape|phase|partie|poste|point|niveau|temps|cas|critère|erreur|question|règle|piège|volet)s? (?:\d+|[ivx]+)(?: (?:et|à) \d+)?(?: ?:|,) (?=\S)/i;
export const nomCourt = (h2, max = 34) => {
  const dit = h2.replace(NUMERO, ''); if (dit !== h2 && (/^[^:]{0,40} ?:/.exec(h2)?.[0] || '').length - (h2.length - dit.length) < 4) h2 = dit[0].toUpperCase() + dit.slice(1);
  const x = h2.split(/ ?[:?(]/)[0].trim(); if (x.length <= max) return x; const bout = (r, min) => { const m = r.exec(x); return m && m.index >= min && m.index <= max && x.slice(0, m.index).includes(' ') ? x.slice(0, m.index).replace(/,$/, '') : ''; };
  return bout(/, /, 12) || bout(/ (?:selon|avant|quand|pour|par rapport|sans|sur) /, 12) || bout(/ (?:qui|dans|à partir|entre|avec) /, 14) || x; };
export const chapitres = (parties, max = 12) => { const c = parties.map((p, i) => ({ id: p.id, nom: p.court || nomCourt(p.h2), mots: p.mots || 1e6, parties: [i], ressource: !!p.ressource, fixe: p.court || p.ressource || p.fixe })); while (c.length > max) { const k = c.map((x, i) => [x, i]).filter(([x, i]) => i && !x.fixe && !c[i - 1].ressource).sort((a, b) => a[0].mots - b[0].mots)[0]; if (!k) break; const [x, i] = k; c[i - 1].parties.push(...x.parties); c[i - 1].mots += x.mots; c.splice(i, 1); } return c; };
const liste = (noms) => noms.map(([a, t, o], i) => `<li style="--fr:--pt${i}"><a href="#${a}"><span>${o || t}</span></a></li>`).join('');
export const onglets = (noms, titre = 'Dans ce guide') => `<nav class="sommaire gu-onglets" aria-label="${titre}" style="--n:${noms.length}"><ol>${liste(noms)}</ol></nav>`;
export const sommaireM = (noms, titre = 'Dans ce guide') => `<nav class="gu-som" aria-label="${titre}, version repliée"><details class="som-m"><summary>${titre}</summary><ol id="sommaire">${noms.map(([a, t]) => `<li><a href="#${a}"><span>${t}</span></a></li>`).join('')}</ol></details></nav>`;
const LIAISON = / (?:(?:au|aux|à|de|du|des|en|et|ou|où|par|pour|dans|sur|avec|sans|selon|si|avant|quand|qui|que|dont|entre|vers|ne)(?=\s)|[dnqs]’)/g;
const LIENS = 'au|aux|à|de|du|des|en|et|ou|où|par|pour|dans|dès|sous|sur|avec|sans|selon|si|avant|après|contre|quand|qui|que|dont|entre|vers|chez', COUPE = new RegExp(` (?:(?:${LIENS})(?=\\s)|[dqs][’'])`, 'g'), FIN = new RegExp(`(?:[,\\s]+(?:${LIENS}|(?:[dl][’']|qu[’'])?(?:un|une|on|il|elle)|le|la|les|ne|son|sa|ses|votre|vos|je|vous|nous|face|trop|plus))*[,\\s]*$`);
export const nomOnglet = (x, tient) => { if (tient(x)) return x; const fini = (y) => `${y.replace(FIN, '')}…`; return [...x.matchAll(COUPE)].map((m) => fini(x.slice(0, m.index))).filter((y) => y.length > 24 && tient(y)).at(-1) || [...x.matchAll(/ /g)].map((m) => fini(x.slice(0, m.index))).filter(tient).at(-1) || x; };
export const nomBarre = (h, max = 28) => { const x = h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&'); if (x.length <= max) return h; const m = [...x.matchAll(LIAISON)].filter((y) => y.index >= 11 && y.index <= max).at(-1); return m ? `${x.slice(0, m.index).replace(FIN, '').replace(/&/g, '&amp;').replace(/\u00a0/g, '&nbsp;')}…` : h; };
export const barre = (nom, noms, suite = '') => { const L = noms.map(([, t], i) => `<span style="animation-timeline:--pt${i}">${nomBarre(t)}</span>`); if (suite) L.splice(noms.at(-1)?.[0] === 'questions' ? L.length - 1 : L.length, 0, `<span style="animation-timeline:--pts">${suite}</span>`); return `<a class="gu-barre" href="#sommaire" data-arret aria-label="Retour au sommaire"><span class="gu-ou" aria-hidden="true"><span>${nom}</span>${L.join('')}</span><span class="gu-voir">Sommaire</span></a>`; };

const nuL = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').length;
export function couverture({ slug, nom = 'bleu', fil, h1, lede, bouton, mention, signe, c, cm, haut }) {
  const [g, s] = h1, image = vitre({ slug, pfx: 'garde', ratio: 1.3, nom, heure: 'jour', cadre: 'foyer', zoom: 1 }), o = sujetDe(slug, image);
  return `<section class="heros gu-heros" id="heros" style="${teinte(nom, 'jour')};--c:${n(c.c / 11.52)}cqw;--ck:${c.k};--cm:${n(cm.c / 3.66)}cqw;--u:${n(o.u / 624)};--l:${n(624 / o.l)};--y:${n(624 / (624 - o.y - 26))};--ht:${haut}${nuL(lede) > 280 ? ';--le:18px' : ''}">
<div class="gu-garde"><div class="gu-image" aria-hidden="true" data-visuel>${image}</div><span class="gu-at" aria-hidden="true">${trou}${trou}</span>
<div class="gu-texte" id="contenu" tabindex="-1">${fil}<h1 class="titre"><span class="g">${g}${s ? '<span class="gu-dp">&nbsp;: </span>' : ''}</span>${s ? `<span class="gu-sous">${s}</span>` : ''}</h1>
<span class="gu-perche" aria-hidden="true"><svg class="gu-chat" viewBox="-44 -60 88 78" focusable="false">${chat({ pose: 'assis', sens: -1 })}</svg></span><div class="gu-etiquette"><span class="gu-et-om" aria-hidden="true"></span><div class="gu-et"><p class="lede">${lede}</p><div class="gu-agir"><div class="ctas">${bouton}</div><p class="qui">${mention}</p></div>${signe}</div></div></div>
<span class="gu-corne" aria-hidden="true"></span></div><div class="gu-metal" aria-hidden="true">${anneau}${anneau}</div></section>`;
}
export const classeur = ({ hero, noms, chapitresN, corps }) => `<div class="gu-classeur" style="timeline-scope:--garde,--pts,${Array.from({ length: chapitresN }, (_, i) => `--pt${i}`).join(',')}">${hero}${DEFS}${onglets(noms)}<span class="gu-reliure" aria-hidden="true"></span><span class="gu-talons" aria-hidden="true"></span>${corps}</div>`;

const PLI = 'polygon(16px 0,calc(100% - 16px) 0,100% 16px,100% calc(100% - 16px),calc(100% - 16px) 100%,16px 100%,0 calc(100% - 16px),0 16px)', TAB = 'polygon(0 0,calc(100% - 12px) 0,100% 12px,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)', OMBRE = 'color-mix(in srgb,var(--nuit) 24%,transparent)';
export const cssClasseur = `${cssTheatre}${cssAffichettes}
/* le classeur. --rg : la reliure ; --gg : la marge des trous ; --bd : la marge droite ; --og : la colonne des onglets ; --hg : la hauteur de la page de garde ; un titre et un chapô plus longs l'agrandissent, jamais ils n'en sortent. Au-dessus de 1600 px de haut (les cadres du canevas, un écran debout), rien ne bouge et la page de garde garde la hauteur d'une fenêtre de 900 px */
.gu{--bar:60px;--rg:clamp(60px,5.8vw,92px);--gg:clamp(80px,6.7vw,108px);--bd:clamp(28px,3.9vw,72px);--og:clamp(182px,14.2vw,232px);--hg:max(590px,100svh - var(--bar) - 25px);--pl:var(--pale)}@media (min-height:1601px){.gu{--hg:815px}}
.gu .entete{position:sticky;top:0;height:var(--bar);margin-bottom:0;z-index:130}.gu .entete::before{inset:0;background:var(--nuit);opacity:1;animation:none!important}.gu .evite{z-index:140}.gu .pied-qui{grid-template-columns:minmax(0,1fr)}
.gu-classeur{position:relative;display:grid;grid-template-columns:minmax(0,1fr) var(--og);background:var(--nuit);overflow:hidden;overflow:clip visible;padding:0 max(0px,(100% - 1720px)/2)}.gu-classeur>*{grid-column:1;min-width:0}.gu-classeur>.gu-onglets{grid-column:2;grid-row:1/span 9}.gu-heros{grid-row:1}.gu-rep{grid-row:2}.gu-prose{grid-row:3}.gu-etage{grid-row:4}.gu-faq{grid-row:5}.gu-defs{position:absolute}
.gu-heros{display:block;background:none;overflow:visible;z-index:120;isolation:auto;color:var(--t)}.gu-heros::before{content:"";position:absolute;inset:0 0 auto;height:10px;background:var(--nuit)}
.gu-garde{position:relative;margin:10px 0 15px var(--rg);min-height:var(--hg);container-type:inline-size;background:var(--fond);box-shadow:6px 6px 0 -1px var(--papier),7px 7px 0 0 var(--b58),13px 13px 0 -1px var(--b90),14px 14px 0 0 var(--b52)}
.gu-image{position:absolute;inset:0;overflow:hidden;overflow:clip}
/* --ha : la hauteur de l'affiche, soit la place sous le titre, agrandie du ciel vide au-dessus du sujet ; le sujet ne passe jamais sous l'étiquette */
.gu-heros{--et:min(564px,51cqw);--libre:calc(100cqw - var(--gg) - var(--et))}
.gu-image .theatre{--ha:min(calc((var(--hg) - var(--ht) - 3.2cqw)*var(--y)),calc((var(--libre) + 8px)*var(--l)));position:absolute;inset:0;aspect-ratio:auto;overflow:visible;background:none;container-type:normal}
.gu-image .ap{width:calc(var(--ha)*2.33333);bottom:calc(var(--ha)*-.045);left:calc(100cqw - var(--libre)*.5 - 4px - var(--ha)*var(--u));transform:none;animation:none!important}
.gu-texte{position:relative;z-index:2;min-height:var(--hg);padding:12px 48px clamp(18px,var(--hg)*.034,30px) var(--gg);display:flex;flex-direction:column;align-items:flex-start}.gu-texte:focus{outline:none}
.gu .fil{margin-bottom:4px;min-width:0;max-width:100%}.gu .fil ol{flex-wrap:nowrap;white-space:nowrap}.gu .fil li{flex:none}.gu .fil li:last-child{flex:0 1 auto;min-width:0}.gu .fil [aria-current]{overflow:hidden;text-overflow:ellipsis}
.gu-heros h1{font-size:min(var(--c),calc(var(--hg)*.25/var(--ck)));line-height:.98;letter-spacing:-.034em;max-width:none}.gu-heros h1 .g{display:block;text-wrap:balance}.gu-dp{position:absolute;clip-path:inset(50%)}.gu-heros h1 .gu-sous{display:block;font-size:clamp(22px,min(2.9cqw,var(--hg)*.045),38px);line-height:1.12;letter-spacing:-.018em;margin-top:.36em;max-width:26em;font-weight:700}
/* la place entre le titre et l'étiquette : le chat s'y assied s'il tient, plus petit si elle manque, et la quitte sous 46 px */
.gu-perche{position:relative;z-index:1;flex:1 1 0;min-height:0;width:var(--et);container:perche/size}@container perche (max-height:66px){.gu-chat{width:56px!important;bottom:-11px!important}}@container perche (max-height:46px){.gu-chat{display:none}}
.gu-etiquette{position:relative;flex:none;width:var(--et)}.gu-et-om,.gu-et{clip-path:${PLI}}.gu-et-om{position:absolute;inset:0;translate:-9px 11px;background:var(--nuit);opacity:.32}
.gu-et{position:relative;background:var(--papier);padding:26px 30px 20px;display:grid;gap:14px}.gu-et::before{content:"";position:absolute;inset:7px;background:var(--champ);clip-path:${PLI}}.gu-et::after{content:"";position:absolute;inset:10px;background:var(--papier);clip-path:${PLI}}.gu-et>*{position:relative;z-index:1}
.gu-heros .lede{margin:0!important;max-width:none;font-size:var(--le,19px);line-height:1.44;color:var(--encre-2);text-wrap:pretty}.gu-heros .lede b{color:var(--encre)}
.gu-agir{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 20px;align-items:center}.gu-agir .ctas{margin:0}.gu-agir .qui{margin:0!important;font-size:16px;line-height:1.36;color:var(--encre-2)}
.gu-heros .signe{margin:0!important;padding-top:12px;border-top:2px solid var(--trait);font-size:16px;line-height:1.3}.gu-heros .signe img{width:44px;height:44px}.gu-heros .signe a{padding-block:12px;margin-block:-12px;display:inline-block}.gu-heros .signe .dates{display:block;color:var(--encre-2)}
.gu-chat{position:absolute;right:54px;bottom:-17px;width:84px;height:auto;overflow:visible;--chat:var(--nuit);z-index:1}
.gu-corne{position:absolute;right:0;bottom:0;width:62px;height:62px;background:linear-gradient(135deg,var(--lum) 50%,var(--papier) 50%)}
/* la reliure : une platine du haut en bas du classeur, et à chaque feuille deux trous, deux anneaux */
.gu-reliure{position:absolute;left:calc(max(0px,(100% - 1720px)/2) + 14px);top:44px;bottom:40px;width:32px;background:var(--b52);box-shadow:inset 7px 0 0 var(--b64),-6px 7px 0 var(--sol)}
.gu-at,.gu-metal{position:absolute;inset:0 auto 0 0;width:0;pointer-events:none;--a1:118px;--a2:calc(100% - 118px)}.gu-garde .gu-at,.gu-metal{--a1:27%;--a2:76%}.gu-metal{inset:10px auto 15px var(--rg)}
.gu-t{position:absolute;left:18px;width:46px;height:46px;margin-top:-23px;border-radius:50%;background:radial-gradient(circle,var(--sol) 0 14px,var(--trou,var(--papier)) 14.6px)}.gu-t:nth-of-type(1){top:var(--a1)}.gu-t:nth-of-type(2){top:var(--a2)}
.gu-an{position:absolute;left:calc(8px - var(--rg));width:calc((var(--rg) + 11px)*1.415);height:auto;overflow:visible;translate:0 -74%}.gu-an:nth-of-type(1){top:var(--a1)}.gu-an:nth-of-type(2){top:var(--a2)}.an-om{fill:none;stroke:var(--nuit);stroke-opacity:.26;stroke-width:15}.an-m{fill:none;stroke:var(--b64);stroke-width:18;stroke-linecap:round}.an-c{fill:none;stroke:var(--papier);stroke-width:6;stroke-linecap:round}.an-p{fill:var(--b76)}.an-v{fill:var(--c3)}
/* les intercalaires */
.gu-onglets{position:sticky!important;top:var(--bar)!important;align-self:start;height:min(100svh - var(--bar),var(--hg) + 25px);max-height:none!important;padding:12px 0!important;overflow:hidden!important;overflow:clip!important;z-index:1}.gu-onglets ol{height:100%;display:grid;grid-auto-rows:minmax(0,76px);align-content:center;gap:clamp(3px,.7vh,7px)}.gu-onglets li{min-height:0;display:grid;padding:0!important;container-type:size}.gu-onglets li::after,.gu-onglets li::before{display:none!important}
.gu .gu-onglets a{--of:var(--b76);position:relative;isolation:isolate;display:flex;align-items:center;min-height:0;margin:0 14px 0 -8px;padding:2px 10px 2px 31px;background:none;color:var(--encre);font-weight:700;font-size:16px;line-height:1.12;text-decoration:none;transition:translate .2s}.gu .gu-onglets li:nth-child(3n+2) a{--of:var(--b90)}.gu .gu-onglets li:nth-child(3n) a{--of:var(--b64)}
.gu-onglets a::before,.gu-onglets a::after{content:"";position:absolute;inset:0;z-index:-1;background:var(--of);clip-path:${TAB}}.gu-onglets a::after{background:var(--lum);opacity:0}
.gu .gu-onglets a>span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}@container (max-height:53px){.gu .gu-onglets a>span{-webkit-line-clamp:2}}@container (max-height:35px){.gu .gu-onglets a>span{-webkit-line-clamp:1}}.gu .gu-onglets a:is(:hover,:focus-visible){translate:10px;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px;outline-offset:-5px}.gu .gu-onglets a:hover{background:none}
.gu-talons{display:none}
/* une feuille */
.gu-f{position:relative;z-index:var(--z,1);margin-left:var(--rg)!important;padding:clamp(56px,8.4vh,86px) var(--bd) clamp(64px,9.6vh,104px) var(--gg)!important;background:var(--fs);--fs:var(--papier);--t:var(--encre);--t2:var(--encre-2);scroll-margin-top:calc(var(--bar) + 2px);box-shadow:var(--ep,0 0 0 0 transparent),-9px 11px 0 ${OMBRE}}
.gu-f.gu-p{--fs:var(--pl);--pale:var(--papier)}.gu-f::after{content:"";position:absolute;right:0;bottom:0;width:46px;height:46px;background:linear-gradient(135deg,var(--b76) 50%,var(--sv,var(--papier)) 50%)}
.gu-e3{--ep:6px 0 0 -1px var(--papier),7px 0 0 0 var(--b58),13px 0 0 -1px var(--b90),14px 0 0 0 var(--b52)}.gu-e2{--ep:6px 0 0 -1px var(--papier),7px 0 0 0 var(--b58),10px 0 0 -1px var(--b90),11px 0 0 0 var(--b52)}.gu-e1{--ep:5px 0 0 -1px var(--papier),6px 0 0 0 var(--b58)}
.gu .gu-prose>.gu-chap{margin-top:0!important}.gu .gu-chap>.partie+.partie{margin-top:clamp(52px,8vh,84px)!important}.gu .gu-prose{max-width:none}
.gu-som,.gu-barre,.gu-voile{display:none}
/* la réponse */
.gu-rep.bi-rep{padding-bottom:clamp(64px,9.6vh,104px)!important}.gu-rep.direct{gap:26px clamp(40px,5.4vw,88px)}.gu-rep:not(.bi-seule)>.direct-texte{display:contents}.gu-rep:not(.bi-seule) h2{grid-column:1/-1;max-width:17em}@media (min-width:901px){.gu-rep:not(.bi-seule){grid-template-rows:auto auto 1fr!important}.gu-rep:not(.bi-seule)>.bref{grid-column:2;grid-row:2/span 2!important;margin-top:8px}.gu-rep:not(.bi-seule)>.bi-debut{grid-column:1;grid-row:3!important}}.gu-rep .bref{margin-right:12px}.gu-rep h2{font-size:clamp(34px,3.6vw,56px)}.gu-rep .bi-bref a{color:var(--encre);font-weight:700}
/* une fenêtre basse : l'étiquette se serre avant de descendre */
@media (min-width:901px) and (max-height:790px){.gu-heros .lede{font-size:17.5px;line-height:1.4}.gu-et{padding:20px 28px 14px;gap:11px}.gu-heros .signe{padding-top:9px}.gu-texte{padding-top:8px}}
/* la colonne qui suit la colonne claire d'un tableau ne touche pas son bord */
@media (min-width:901px){.gu .tab.forte-1 :is(th,td):nth-child(3),.gu .tab.forte-2 :is(th,td):nth-child(4),.gu .tab.forte-3 :is(th,td):nth-child(5){padding-left:18px}}
/* de 901 à 1240 px, un intercalaire n'a plus la place de son nom : il le montre au survol et au clavier */
@media (min-width:901px) and (max-width:1240px){.gu{--og:46px}.gu .gu-onglets{display:block}.gu .gu-onglets{overflow:visible!important;z-index:125}.gu .gu-onglets li{container-type:normal}.gu .gu-onglets a{margin:0 8px 0 0;padding:0}.gu .gu-onglets a>span{position:absolute;right:calc(100% + 2px);top:50%;translate:0 -50%;width:max-content;max-width:250px;padding:11px 16px;background:var(--lum);visibility:hidden}.gu .gu-onglets a:is(:hover,:focus-visible)>span{visibility:visible}.gu .gu-onglets a:is(:hover,:focus-visible){translate:none}.gu .gu-onglets a:is(:hover,:focus-visible)::after{opacity:1}.gu .gu-prose .bi-r{grid-template-columns:minmax(0,1fr) 220px}.gu{--ecart:36px}}
@media (min-width:901px) and (max-width:1100px){.gu-heros{--et:min(540px,60cqw)}}
/* le téléphone : la même page de garde, le même métal. Les intercalaires deviennent des tranches au bord droit, puis une barre qui dit où l'on est */
@media (max-width:900px){.gu{--bar:56px;--rg:10px;--gg:calc(var(--marge) - var(--rg));--bd:14px;--og:10px}
.gu .entete::before{inset:0}.entete:not(.x) .btn-petit{display:inline-flex;position:absolute;right:calc(var(--marge) + 75px);padding:0 8px;font-size:16px}.entete>.b-menu{padding:0 11px}.entete .mot{display:inline-block;visibility:visible;scale:.7;transform-origin:0 50%}
/* la barre colle sous l'en-tête : un ancêtre qui coupe ou qui empile la fait trembler sur iPhone, .page coupe déjà les côtés */.gu .gu-classeur{overflow:visible;z-index:auto}
.gu-onglets{display:none!important}.gu-talons{display:block;grid-column:2!important;grid-row:1/span 9;background:repeating-linear-gradient(var(--b76) 0 58px,var(--nuit) 58px 64px,var(--b90) 64px 122px,var(--nuit) 122px 128px,var(--b64) 128px 186px,var(--nuit) 186px 192px)}
.gu-reliure{left:0;top:0;bottom:0;width:8px;box-shadow:inset 3px 0 0 var(--b64)}
.gu-garde{margin:8px 0 14px var(--rg);min-height:0;display:flex;flex-direction:column;box-shadow:0 5px 0 -1px var(--papier),0 6px 0 0 var(--b58),0 11px 0 -1px var(--b90),0 12px 0 0 var(--b52)}
.gu-heros{--et:100%}.gu-texte{order:1;min-height:0;padding:2px 16px 0 38px}.gu .fil{font-size:16px;margin:0 -12px 0 0;letter-spacing:-.012em}.gu .gu-prose .bi-detail{margin:40px calc(var(--bd)*-1) 0 calc(var(--gg)*-1)!important}.gu .fil ol{column-gap:4px}.gu .fil a{min-height:44px}
.gu-heros h1{font-size:var(--cm);line-height:1;letter-spacing:-.03em}.gu-heros h1 .gu-sous{font-size:clamp(20px,5.7cqw,32px);line-height:1.14;margin-top:.34em}
.gu-etiquette{width:auto;align-self:stretch;margin-left:-6px}.gu-et{padding:20px 19px 17px;gap:12px}.gu-et-om{translate:-7px 8px}.gu-heros .lede{font-size:17px;line-height:1.42}.gu-agir{grid-template-columns:minmax(0,1fr);gap:9px}.gu-agir .btn{width:100%}
.gu-perche{flex:none;height:0;margin-top:14px;width:auto;align-self:stretch;container:none}.gu-chat{width:60px;right:26px;bottom:-12px}.gu-heros h1>:last-child::after{content:"";display:inline-block;width:86px;height:1px}
.gu-image{order:2;position:relative;inset:auto;height:var(--hi);--hi:clamp(196px,60cqw,440px);margin-top:-34px}
.gu-image .theatre{--ha:min(calc((var(--hi) - 52px)*var(--y)),calc((100cqw - 24px)*var(--l)))}.gu-image .ap{left:calc(50cqw - var(--ha)*var(--u))}
.gu-corne{width:44px;height:44px}.gu-garde .gu-at,.gu-metal{--a1:22%;--a2:80%}.gu-metal{inset:8px auto 14px var(--rg)}
.gu-t{left:9px;width:22px;height:22px;margin-top:-11px;background:radial-gradient(circle,var(--sol) 0 6.5px,var(--trou,var(--papier)) 7px)}.gu-an{left:calc(-1*var(--rg));width:46px}
.gu-f>.gu-at{display:none}.gu-f{padding-block:46px 56px!important;box-shadow:-6px 8px 0 ${OMBRE}}.gu-f::after{width:32px;height:32px}
.gu-rep.direct{grid-template-columns:minmax(0,1fr);gap:26px}.gu-rep .bref{margin-right:8px;box-shadow:8px 9px 0 var(--b90)}
/* le sommaire replié : les noms sont ceux des intercalaires */
.gu-som{display:block;margin-top:4px}.gu .som-m{display:block;max-width:none;margin:0;border:0;background:var(--champ);color:var(--sur-champ);clip-path:${TAB}}.gu .som-m summary{list-style:none;display:flex;justify-content:space-between;align-items:center;min-height:58px;padding:0 24px 0 20px;font-size:19px;--anneau:var(--sur-champ)}.gu .som-m summary::-webkit-details-marker{display:none}.gu .som-m summary::after{content:"";width:18px;height:18px;background:linear-gradient(currentColor,currentColor) 50%/18px 4px no-repeat,linear-gradient(currentColor,currentColor) 50%/4px 18px no-repeat}.gu .som-m[open] summary::after{background-size:18px 4px,0 0}.gu .som-m[open]{padding-bottom:6px}.gu .som-m ol{margin:0 6px;background:var(--papier);counter-reset:som;scroll-margin-top:calc(var(--bar) + 66px)}.gu .som-m li{counter-increment:som}.gu .som-m li+li{border-top:2px solid var(--b90)}
/* une table des matières se lit : encre sur papier, un numéro, un filet */
.gu .som-m a{display:grid;grid-template-columns:1.5em minmax(0,1fr);column-gap:8px;min-height:52px;align-content:center;box-sizing:border-box;padding:11px 10px 11px 14px;border:0;color:var(--encre)!important;font-weight:600;font-size:17px;line-height:1.3;text-decoration:none;text-wrap:pretty}.gu .som-m a::before{content:counter(som);color:var(--champ);font-weight:800;font-variant-numeric:tabular-nums}.gu .som-m a:is(:hover,:active,:focus-visible){background:var(--lum)}.gu .som-m a:focus-visible{outline:3px solid var(--champ);outline-offset:-3px}
/* la barre : un intercalaire couché sous l'en-tête */
.gu-barre{display:flex;justify-content:space-between;align-items:center;gap:14px;grid-row:3/span 7;grid-column:1/-1!important;align-self:start;position:sticky;top:var(--bar);z-index:124;height:44px;padding:0 var(--marge);background:var(--lum);color:var(--encre)!important;font-weight:700;font-size:16px;line-height:1.2;text-decoration:none;box-shadow:0 5px 0 ${OMBRE}}.gu-ou{display:grid;min-width:0;white-space:nowrap}.gu-ou>*{grid-area:1/1;overflow:hidden;text-overflow:ellipsis}.gu-ou>*+*{visibility:hidden}.gu-voir{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;font-weight:600}
.gu-prose{padding-top:44px}.gu .gu-f{scroll-margin-top:calc(var(--bar) + 44px)}}
/* un petit téléphone, barres du navigateur ouvertes : le titre cède la place au bouton */
@media (max-width:600px) and (max-height:650px){.gu-heros h1{font-size:min(var(--cm),35px)}.gu-heros .lede{font-size:16.5px;line-height:1.38}.gu-et{padding-block:16px 14px;gap:10px}}
@media (max-width:385px){.entete:not(.x) .btn-petit{right:calc(var(--marge) + 50px)}.entete>.b-menu{width:44px;padding:0;font-size:0}.entete>.b-menu::before{content:"";display:block;margin:auto;box-sizing:border-box;width:20px;height:14px;border-block:2px solid;background:linear-gradient(currentColor,currentColor) center/100% 2px no-repeat}}@media (max-width:352px){.entete:not(.x) .btn-petit{display:none}.entete .mot{scale:1}}
/* ---------- le mouvement ---------- */
${bouge(`
.gu-heros{view-timeline:--garde block;perspective:2600px;perspective-origin:46% 44%;pointer-events:none}.gu-garde{pointer-events:auto;transform-origin:calc(35px - var(--rg)/2) 50%;animation:gu-tourne linear both;animation-timeline:--garde;animation-range:exit 0% exit calc(0% + var(--lt))}
.gu-garde{transform-style:preserve-3d}.gu-garde>*{backface-visibility:hidden}.gu-garde::after{content:"";position:absolute;inset:0;background:var(--b90);backface-visibility:hidden;transform:rotateY(180deg) translateZ(1px)}
@keyframes gu-tourne{0%{transform:none;animation-timing-function:cubic-bezier(.4,0,.75,.8)}100%{transform:rotateY(-103deg);visibility:hidden}}
/* la page presque sur la tranche, son étiquette n'est plus lisible : le texte s'en va avant de passer sous l'anneau */
.gu-et>*{animation:gu-perd linear both;animation-timeline:--garde;animation-range:exit 0% exit calc(0% + var(--lt))}@keyframes gu-perd{0%,66%{opacity:1}74%,100%{opacity:0}}
/* la réponse est la feuille du dessous : elle remonte sous la page de garde, tenue par le même anneau. --re : ce qui passe dessous */
.gu{--re:calc(.24*var(--hg) + 142px);--lt:calc(.76*var(--hg) - 178px)}.gu-rep{margin-top:calc(-1*var(--re))!important}.gu-rep::before{content:"";position:absolute;left:0;right:0;bottom:calc(100% - 3px);height:calc(var(--hg) + 108px - var(--re));background:var(--fs);box-shadow:var(--ep)}
.gu-voile{display:block;position:absolute;left:0;right:0;bottom:calc(100% - var(--re) - 105px);height:calc(var(--hg) + 210px);clip-path:polygon(0 0,100% 0,100% 100%,0 calc(100% - 120px));background:var(--nuit);transform-origin:0 50%;pointer-events:none;animation:gu-voile linear both;animation-timeline:--garde;animation-range:exit 0% exit calc(0% + var(--lt))}@keyframes gu-voile{0%,18%{opacity:.4;transform:none}100%{opacity:0;transform:scaleX(0)}}
/* le clavier entre dans la réponse avant qu'on ait défilé : la page de garde s'efface */
.gu-classeur:has(.gu-rep :focus-visible) :is(.gu-garde,.gu-voile){animation:none;visibility:hidden}
`)}
${bouge(`.gu-onglets a{animation:gu-tab linear both;animation-timeline:var(--fr);animation-range:cover}.gu-onglets a::after{animation:gu-lit linear both;animation-timeline:var(--fr);animation-range:cover}
@keyframes gu-tab{0%{transform:none}3%,97%{transform:translateX(12px)}100%{transform:translateX(-7px)}}@keyframes gu-lit{0%{opacity:0}3%,97%{opacity:1}100%{opacity:0}}`, ' and (min-width:901px)')}
${bouge(`.gu-onglets a>span{animation:gu-mot linear both;animation-timeline:var(--fr);animation-range:cover}@keyframes gu-mot{0%,97%{transform:none}100%{transform:translateX(7px)}}`, ' and (min-width:1241px)')}
${bouge(`.gu{--re:300px;--lt:max(230px,100svh - 372px)}.gu-rep::before{height:760px;box-shadow:none}.gu-voile{bottom:calc(100% - 300px);height:1000px}.gu-heros{perspective:1100px}.gu-garde{transform-origin:-2px 50%}
/* une fois la page de garde tournée, les deux anneaux rentrent dans la platine : ils passeraient sur le texte */
.gu-metal .gu-an{animation:gu-rentre linear both;animation-timeline:--garde;animation-range:exit calc(.72*var(--lt)) exit var(--lt)}@keyframes gu-rentre{to{transform:translateX(-46px)}}
.gu-ou>*{visibility:hidden}.gu-ou>*+*{background:var(--lum);animation:gu-ici linear;animation-range:cover 0% cover calc(100% + 40px)}.gu-ou>:nth-child(2){animation-fill-mode:backwards}.gu-ou>:last-child{animation-fill-mode:forwards}@keyframes gu-ici{from,to{visibility:visible}}`, ' and (max-width:900px)')}
`;
