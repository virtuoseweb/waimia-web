import fs from 'node:fs'; import CADRES from '../../donnees/cadrages.mjs'; import { vitre, vues, BAS } from './billet15-affiches.mjs'; import { signe, lignesDe, nu } from './billet-modele.mjs'; import { colle } from './comparatif-modele.mjs';
import { teinte } from '../../kit-v15/teintes.mjs'; import { cssTheatre } from '../../kit-v15/theatre.mjs'; import { cssAffichettes } from '../../kit-v15/affichettes.mjs'; import { chat } from '../../kit-v15/scenes/chat.mjs';
const lit = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8')), COTES = lit('./comparatif-hauts.json'), PLACES = lit('./actualite-places.json'), n = (x) => +x.toFixed(3);
export const bouge = (css, plus = '') => `@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference)${plus}{${css}}}`;

export const enDeux = (h1) => { const m = /^(.{4,68}?)\s?(:)\s+(.+)$/.exec(h1); return m ? [m[1], m[3]] : [h1, '']; };
const serre = (x) => colle(x).replace(/(?<=^|[\s\u00a0])(\p{Lu}[\p{L}-]*|\p{L}+\d[\p{L}\d]*) (?=v?\d+(?:[.,]\d+)*(?:[\s,;.]|$))/gu, '$1\u00a0').replace(/(?<=\u00a0v?\d+(?:[.,]\d+)*)\u00a0(?=(?:et|ou)\u00a0)/gu, ' ');
const chasse = (s) => [...s].reduce((k, c) => k + signe(c === '\u00a0' ? ' ' : c, 800) - .034, 0);
const coupes = (w, k) => (k === 1 ? [[w.join(' ')]] : Array.from({ length: Math.max(0, w.length - k + 1) }, (_, i) => coupes(w.slice(i + 1), k - 1).map((r) => [w.slice(0, i + 1).join(' '), ...r])).flat());
export const manchette = (g, { larg = 92.8, haut = 17.6, max = 15, lignes = 3, plus = 1.24 } = {}) => { const w = serre(g).split(' '); let mieux = null;
  for (let k = 1; k <= Math.min(lignes, w.length); k++) for (const L of coupes(w, k)) { const ch = L.map(chasse), m = Math.max(...ch), c = Math.min(max, larg * .985 / m, haut / (k * .94)), plein = ch.reduce((a, x) => a + Math.min(1, x * c * plus / larg), 0) / k, s = c * plein ** 1.2; if (!mieux || s > mieux.s * (k > mieux.L.length ? 1.06 : 1)) mieux = { L, ch, c, s }; }
  const { L, ch, c } = mieux; let t = ch.map((x) => Math.min(c * plus, larg * .985 / x, max)); const trop = t.reduce((a, x) => a + x, 0) * .94 / (haut * 1.06); if (trop > 1) t = t.map((x) => Math.max(c, x / trop)); return { L, t, h: t.reduce((a, x) => a + x, 0) * .94 }; };

const L_TEL = 342, rangs = (W, c, l) => { const s = chasse(' ') * c; let k = 1, x = 0; for (const w of W) { const m = w * c; if (x && x + s + m > l) { k++; x = m; } else x += (x ? s : 0) + m; } return k; };
const telTitre = (g, k, h, perte = 1) => { const W = serre(g).split(' ').map(chasse), mot = Math.max(...W); let c = 60, m = 1; for (; c > 27; c -= .5) { m = rangs(W, c, 337); if (mot * c <= 331 && m <= k && m * c <= h) break; } for (let d = c - .5, bas = Math.max(27, c * perte); d >= bas; d -= .5) { const x = rangs(W, d, 337); if (x < m) { m = x; c = d; } } return { c, k: m }; };
const enLignes = (M, ecrit) => M.L.map((x, i) => `<span${M.t.length > 1 ? ` style="--e:${n(M.t[i] / M.t[0])}"` : ''}>${ecrit(x)}</span>`).join(' ');
export const grandTitre = (h2, id, ecrit) => { const M = manchette(h2, { larg: 92.8, haut: 13.4, max: 7.4, lignes: 2 }), T = telTitre(h2, 4, 146, .86); return `<h2 class="titre jn-grand" id="${id}" style="--c:${n(M.t[0])};--cm:${n(T.c / 3.9)}cqw">${enLignes(M, ecrit)}</h2>`; };

export const photoDe = (slug) => { const c = CADRES[slug], [y0, y1, x0, x1] = COTES[slug] || [c?.[2] || 60, 560, c?.[0] || 0, c?.[1] || 1456], l = Math.max(200, Math.min(1456, x1) - Math.max(0, x0)), h = Math.max(200, y1 - y0), mil = (Math.max(0, x0) + Math.min(1456, x1)) / 2;
  const fen = (min, max, hs, W) => { const f = Math.max(min, Math.min(l + 60, max)), k = Math.min(624 / f, hs * 624 / h / W), vu = 624 / k, v = l > vu + 20 && vues(slug, vu, vu)[0]; return { k: n(k), u: n((v ? v.x + vu / 2 : mil) / 624) }; };
  const B = fen(1040, 1456, 430, 1200), M = fen(470, 1110, 232, 370); return `--k:${B.k};--ku:${B.u};--kbs:${n(1 - y1 / 624)};--khs:${n(h / 624)};--km:${M.k};--kum:${M.u}`; };
const graine = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261) / 4294967296;
export const reserve = (page) => (slug) => Math.max(0, BAS(slug) - 318 - (COTES[slug]?.[0] ?? 200) - 40) / 60 + graine(`${slug}/${page}`);
const demi = (slug, nom, pfx) => vitre({ slug, pfx, ratio: 2.33, nom, heure: 'jour', cadre: 'foyer', zoom: 1 }).replace(/;--fd:[^;"]+/, ';--fd:var(--a-field)');
const trame = '<span class="jn-tr jn-tr5"><i></i><i></i><i></i><i></i><i></i></span>'.replace(/i>/g, 'b>');

const CHAT = (c, x) => `<svg class="jn-chat ${c}" style="--x:${x}" viewBox="-44 -60 88 78" aria-hidden="true" focusable="false">${chat({ pose: 'assis', sens: -1 })}</svg>`;
export const chatAilleurs = (slug) => ((PLACES[slug] || [0])[0] ? '' : CHAT('jn-filet jn-ch-b', 0));
export const pli = (slug) => (PLACES[slug]?.[2] ? `@media (min-width:901px){.jn .jn-table{--sp:calc(var(--wi)*var(--k)*${PLACES[slug][2]});--so:calc(var(--sp) + 34px)}}` : '');
export function une({ slug, nom = 'bleu', fil, date, par = '', h1, ecrit, lede, bouton, mention, signe, vers = '' }) {
  const [g, s] = enDeux(h1), M = manchette(g), k = M.L.length, st = s ? colle(s) : '', large = 442;
  const { c: cm, k: km } = telTitre(g, s ? 3 : 4, s ? 104 : 142), [xb] = PLACES[slug] || [0];
  let cs = 34; for (; cs > 23; cs -= .5) if (!st || lignesDe(st, cs, large, 700) <= Math.min(3, 4 - k) || (k > 1 && cs <= 24)) break; let csm = 23; for (; csm > 18.5; csm -= .5) if (!st || lignesDe(st, csm, L_TEL, 700) <= 5 - km) break;
  const lignes = enLignes(M, ecrit);
  return { photo: photoDe(slug), k, km, html: `<section class="heros jn-heros${s ? '' : ' jn-seul'}" id="heros" style="--c:${n(M.t[0])};--hm:${n(M.h)};--cs:${n(cs / 12.96)};--cm:${n(cm / 3.9)}cqw;--csm:${n(csm / 3.9)}cqw">
<div class="jn-pile" aria-hidden="true"><span></span><span></span></div>
<div class="jn-une" id="contenu" tabindex="-1"><div class="jn-folio">${fil}<p class="jn-date"><b>${date}</b></p>${par ? ` <p class="jn-par">${par}</p>` : ''}</div>
<h1 class="titre"><span class="g jn-m">${lignes}</span>${s ? `<span class="jn-dp">&nbsp;: </span><span class="jn-st">${ecrit(st)}</span>` : ''}</h1>
<p class="lede">${lede}${vers ? ` <a class="jn-vers" href="#reponse">${vers}</a>` : ''}</p><div class="jn-agir${mention.replace(/<[^>]+>/g, '').replace(/&[^;]+;/g, 'x').length <= 84 ? ' jn-qc' : ''}"><div class="ctas">${bouton}</div><p class="qui">${mention}</p></div>${signe}
<div class="jn-photo" aria-hidden="true" data-visuel>${trame}${demi(slug, nom, 'une')}${xb ? CHAT('jn-ch-b', xb) : ''}</div>${CHAT('jn-ch-m', 0)}</div></section>` };
}
export const bas = ({ slug, nom, corps }) => `<div class="jn-pli"><div class="jn-bas jn-feuille"><span class="jn-dents" aria-hidden="true"></span><div class="jn-photo2" aria-hidden="true">${trame}${demi(slug, nom, 'pli')}</div>${corps}</div></div>`;

export const OMBRE = 'color-mix(in srgb,var(--avant) 34%,transparent)';
export const dents = (c, bas) => (bas ? `conic-gradient(from -45deg at 50% 100%,${c} 90deg,#0000 0) 0 0/12px 6px repeat-x` : `conic-gradient(from 135deg at 50% 0,${c} 90deg,#0000 0) 0 0/12px 6px repeat-x`);
export const cssJournal = `${cssTheatre}${cssAffichettes}
/* --wp : la largeur du journal ; --u : son centième, la mesure de toute la une ; --bj : la table qui dépasse de chaque côté ; --so : ce que la photo a sous le pli ; --hu : la hauteur de la une, jamais plus qu'une fenêtre de 920 px */
.jn{--bar:60px;--bj:clamp(28px,5vw,92px);--wp:min(1480px,100cqw - 2*var(--bj));--u:calc(var(--wp)/100);--mj:calc(var(--u)*3.6);--wi:calc(var(--wp) - 2*var(--mj));--so:128px;--sp:94px;--hu:calc(min(100svh,920px) - var(--bar) - 58px)}
.jn .entete{position:sticky;top:0;height:var(--bar);margin-bottom:0;z-index:130}.jn .entete::before{inset:0;background:var(--nuit);opacity:1;animation:none!important}.jn .evite{z-index:140}.jn .pied-qui{grid-template-columns:minmax(0,1fr)}
/* la table, sous sa lampe : trois disques de lumière, le bord net */
.jn-table{--pj:var(--jour);--pjp:color-mix(in oklab,var(--jour) 24%,var(--papier));position:relative;isolation:isolate;container-type:inline-size;overflow:hidden;overflow:clip visible;background:radial-gradient(circle at 88% 120px,var(--h3) 0 430px,var(--h2) 431px 700px,var(--h1) 701px 1010px,#0000 1011px) no-repeat var(--fond)}
.jn-heros{display:block;background:none;overflow:visible;isolation:auto;z-index:auto;padding:22px var(--bj) 0;color:var(--encre)}
.jn-heros,.jn-bas{--t:var(--encre);--t2:var(--encre-2)}
/* les anciens numéros, dessous */
.jn-pile{position:absolute;z-index:0;inset:22px auto 0 calc(50% - var(--wp)/2);width:var(--wp)}.jn-pile span{position:absolute;inset:16px -7px -21px 10px;background:var(--b76);rotate:.75deg;transform-origin:50% 100%;box-shadow:-10px 12px 0 ${OMBRE}}.jn-pile span:last-child{inset:10px 8px -13px -13px;background:var(--papier);rotate:-.9deg}.jn-pile::after{content:"";position:absolute;inset:0;box-shadow:-17px 12px 0 ${OMBRE}}
.jn-une,.jn-bas{position:relative;width:var(--wp);margin-inline:auto;background:var(--pj)}
.jn-une{z-index:2;min-height:var(--hu);padding:0 var(--mj);display:grid;grid-template-columns:minmax(0,34.2fr) minmax(0,35fr) minmax(0,21fr);grid-template-rows:auto auto auto auto minmax(calc(var(--ha)*var(--khs) - var(--sp) + 26px),1fr);column-gap:calc(var(--u)*2.9);box-shadow:-3px 0 0 var(--jour2),-7px 0 0 var(--jour);--ha:calc(var(--wi)*var(--k))}.jn-une:focus{outline:none}
.jn-une::before{content:"";position:absolute;inset:auto 0 calc(100% - 1px);height:6px;background:${dents('var(--pj)')}}
/* le folio : où l'on est, à quelle date */
.jn-folio{grid-column:1/-1;display:flex;align-items:center;gap:6px 22px;min-height:46px;font-size:16px;line-height:1.25;border-bottom:7px solid var(--encre);position:relative;margin-bottom:5px}.jn-folio::after{content:"";position:absolute;inset:calc(100% + 10px) 0 auto;height:2px;background:var(--encre)}
.jn .fil{margin:0 auto 0 0;font-size:16px;min-width:0}.jn .fil ol{flex-wrap:nowrap;white-space:nowrap}.jn .fil li{flex:none}.jn .fil li:last-child{flex:0 1 auto;min-width:0}.jn .fil [aria-current]{overflow:hidden;text-overflow:ellipsis}.jn-date{flex:none}.jn-par{color:var(--encre-2);margin-left:-14px!important}
/* la manchette */
.jn-heros h1{grid-area:2/1/4/-1;display:grid;grid-template-columns:subgrid;grid-template-rows:subgrid;max-width:none;font-size:calc(var(--u)*var(--c));line-height:.94;letter-spacing:-.034em;pointer-events:none}.jn-m{grid-area:1/1/2/-1;display:block;padding:calc(var(--u)*1.15) 0 calc(var(--u)*.55 + .09em);white-space:nowrap;margin-left:-.035em}.jn-m>span{display:block;font-size:calc(1em*var(--e,1))}.jn-dp{position:absolute;clip-path:inset(50%)}
.jn-heros h1 .jn-st{grid-area:2/1;font-size:clamp(23px,calc(var(--u)*var(--cs)),36px);line-height:1.1;letter-spacing:-.018em;font-weight:700;text-wrap:balance;padding-top:calc(var(--u)*1.1);border-top:3px solid var(--encre)}
.jn-st::first-letter{text-transform:uppercase}.jn-st>.lie-t>.lie:first-child{display:inline;white-space:nowrap}
/* le renvoi de une : où lire la suite */
.jn .jn-heros .jn-vers{display:inline-block;margin:-10px 0;padding:10px 0;font-weight:800;color:var(--encre)!important;background:none;white-space:nowrap;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px;text-decoration-color:var(--b58)}.jn-vers::after{content:"";display:inline-block;width:9px;height:9px;margin-left:10px;border:solid var(--encre);border-width:0 3px 3px 0;transform:translateY(-3px) rotate(45deg);transition:translate .2s}.jn .jn-heros .jn-vers:is(:hover,:focus-visible){background:linear-gradient(var(--lum) 0 0)}.jn-vers:is(:hover,:focus-visible)::after{translate:0 3px}
.jn-heros .lede{grid-area:3/2/5/3;margin:0!important;max-width:none;font-size:19px;line-height:1.43;color:var(--encre-2);text-wrap:pretty;padding-top:calc(var(--u)*1);border-top:3px solid var(--encre)}.jn-heros .lede b{color:var(--encre)}
.jn-agir{grid-area:3/3/5/4;padding-top:calc(var(--u)*1.2);border-top:3px solid var(--encre)}.jn-agir .ctas{margin:0}.jn-agir .btn{width:100%;justify-content:center;text-align:center;text-wrap:balance}.jn-agir .qui{margin:11px 0 0!important;font-size:16px;line-height:1.36;color:var(--encre-2);text-wrap:pretty}
.jn-heros .signe{grid-area:4/1;align-self:end;margin:14px 0 0!important;font-size:16px;line-height:1.3}.jn-heros .signe img{width:46px;height:46px}.jn-heros .signe a{padding-block:12px;margin-block:-12px;display:inline-block}.jn-heros .signe .dates{display:block;color:var(--encre-2)}.jn-role{white-space:nowrap}@media (min-width:901px) and (max-width:940px){.jn-role{white-space:normal}}
/* sans deux-points, pas d'accroche : le chapô prend sa colonne */
.jn-seul .lede{grid-column:1/3;font-size:21px}.jn-seul .signe{grid-column:1/3}
.jn .jn-f>.jn-grand{font-size:calc(var(--u)*var(--c));line-height:.96;letter-spacing:-.032em;margin-inline:calc(var(--mj) - var(--cp));padding-right:0;white-space:nowrap;text-wrap:nowrap}.jn-grand>span{display:block;font-size:calc(1em*var(--e,1))}
/* la photo : l'affiche entière, posée de part et d'autre du pli. Les deux moitiés comptent depuis le pli, elles se raccordent toujours */
.jn-photo{grid-area:5/1/6/-1;margin-top:calc(var(--u)*1.7);position:relative;border:3px solid var(--encre);border-bottom:0}.jn-photo2{position:absolute;inset:0 var(--mj) auto;height:var(--so);box-sizing:border-box;border:3px solid var(--encre);border-top:0}
.jn-photo .theatre,.jn-photo2 .theatre{position:absolute;inset:0;aspect-ratio:auto;overflow:hidden;overflow:clip;container-type:normal;background:none}.jn-photo .ap,.jn-photo2 .ap{width:calc(var(--ha)*2.33333);left:calc(50% - var(--ha)*var(--ku));transform:none;animation:none!important}
.jn-photo .ap{bottom:calc(-1*var(--sp) - var(--ha)*var(--kbs))}.jn-photo2 .ap{bottom:calc(var(--so) - var(--sp) - var(--ha)*var(--kbs))}.jn-bas{--ha:calc(var(--wi)*var(--k))}
.jn-tr{position:absolute;inset:0;overflow:hidden;overflow:clip;background:var(--jour);display:flex;flex-direction:column;justify-content:flex-end}.jn-tr b{flex:none;height:77px;background:radial-gradient(circle,var(--jour2) var(--pt),#0000 calc(var(--pt) + .6px)) 0 0/11px 11px}.jn-tr b:nth-child(1){--pt:1.1px}.jn-tr b:nth-child(2){--pt:1.8px}.jn-tr b:nth-child(3){--pt:2.6px}.jn-tr b:nth-child(4){--pt:3.4px}.jn-tr5 b:nth-child(1){flex:1 0 77px;--pt:.85px;background-position:0 100%}.jn-tr5 b:nth-child(2){--pt:1.1px}.jn-tr5 b:nth-child(3){--pt:1.8px}.jn-tr5 b:nth-child(4){--pt:2.6px}.jn-tr5 b:nth-child(5){--pt:3.4px}
.jn-photo .jn-tr{bottom:0}.jn-photo2 .jn-tr b{display:none}
.jn-chat{position:absolute;z-index:4;left:calc(var(--x)*100% - 46px);bottom:-17px;width:92px;height:auto;overflow:visible;pointer-events:none;--chat:var(--nuit)}.jn-chat:not(.jn-ch-b){display:none}.jn-filet{left:auto;right:4px;bottom:calc(100% - 12px)}
/* le pli : une bande à peine plus sombre au bord du haut, le creux, puis la lumière qui remonte */
.jn-une::after{content:"";position:absolute;z-index:3;inset:auto 0 0;height:15px;background:linear-gradient(color-mix(in srgb,var(--nuit) 5%,transparent) 9px,color-mix(in srgb,var(--nuit) 13%,transparent) 0);pointer-events:none}
.jn-bas::before{content:"";position:absolute;z-index:3;inset:0 0 auto;height:14px;background:linear-gradient(color-mix(in srgb,var(--papier) 46%,transparent) 4px,color-mix(in srgb,var(--papier) 20%,transparent) 0);pointer-events:none}
.jn-pli{position:relative;z-index:1;perspective:1500px;perspective-origin:50% 0}.jn-dents{position:absolute;inset:calc(100% - 1px) 0 auto;height:7px;background:${dents('var(--pj)', 1)};background-size:12px 7px}.jn-bas{transform-origin:50% 0;box-shadow:-3px 0 0 var(--jour2),-7px 0 0 var(--jour),-17px 12px 0 ${OMBRE}}
@media (min-width:901px) and (max-width:1240px){.jn-folio:has(.jn-par){flex-wrap:wrap;padding:9px 0}.jn-folio:has(.jn-par) .fil{flex-basis:100%}.jn-par{margin-left:-14px!important}}
@media (min-width:901px) and (max-width:1180px){.jn-une{grid-template-columns:minmax(0,30fr) minmax(0,34fr) minmax(0,27fr)}.jn-heros .lede{font-size:18px;line-height:1.4}}
@media (min-width:901px) and (max-height:760px){.jn-heros .lede{font-size:17.5px;line-height:1.4}.jn-folio{min-height:40px}}
/* au téléphone : la même une, en une colonne ; la photo ferme la page, à cheval sur le pli */
@media (max-width:900px){.jn{--bar:56px;--bj:10px;--mj:14px;--so:0px;--sp:-14px;--hu:calc(min(100svh,1040px) - var(--bar) - 44px)}
.jn .entete::before{inset:0}.entete:not(.x) .btn-petit{display:inline-flex;position:absolute;right:calc(var(--marge) + 75px);padding:0 8px;font-size:16px}.entete>.b-menu{padding:0 11px}.entete .mot{display:inline-block;visibility:visible;scale:.7;transform-origin:0 50%}
.jn-table{background:radial-gradient(circle at 88% 60px,var(--h3) 0 160px,var(--h2) 161px 270px,var(--h1) 271px 400px,#0000 401px) no-repeat var(--fond)}
.jn-heros{padding-top:14px}.jn-pile{top:14px}.jn-pile span{inset:9px -4px -13px 5px;rotate:.5deg;box-shadow:-5px 7px 0 ${OMBRE}}.jn-pile span:last-child{inset:7px 4px -9px -5px;rotate:-.6deg}.jn-pile::after{box-shadow:-10px 8px 0 ${OMBRE}}
.jn-une{--ha:calc(var(--wp)*var(--km));display:flex;flex-direction:column;padding:0 var(--mj);box-shadow:-2px 0 0 var(--jour2),-5px 0 0 var(--jour)}.jn-bas{--ha:calc(var(--wp)*var(--km));box-shadow:-2px 0 0 var(--jour2),-5px 0 0 var(--jour),-10px 8px 0 ${OMBRE}}
.jn-folio{display:block;min-height:0;font-size:16px;line-height:1.3;border-bottom:6px solid var(--encre);padding-bottom:7px;margin-bottom:5px}.jn-folio::after{inset:calc(100% + 9px) 0 auto}.jn .fil{margin:0;letter-spacing:-.012em}.jn .fil ol{column-gap:4px}.jn .fil a{min-height:44px}.jn-date,.jn-par{display:inline;margin:0!important;letter-spacing:-.016em}.jn-par::before{content:" "}
.jn-heros h1{display:block;font-size:var(--cm);line-height:.98;letter-spacing:-.03em}.jn-m{display:inline;white-space:normal;margin:0;padding:0}.jn-m>span{display:inline;font-size:1em}.jn-heros h1 .jn-m{display:block;padding-top:11px;text-wrap:balance}.jn .jn-f>.jn-grand{font-size:var(--cm);line-height:1;margin-inline:0;white-space:normal;text-wrap:balance}.jn-grand>span{display:inline;font-size:1em}.jn-heros h1 .jn-st{display:block;font-size:var(--csm);line-height:1.13;padding:7px 0 0;border:0}
.jn-heros .lede{font-size:17px;line-height:1.4;padding-top:9px;margin-top:9px!important}.jn-agir{display:contents}.jn-agir .ctas{margin-top:12px}.jn-agir .qui{order:3;margin:13px 0 0!important}.jn-qc .qui{order:0;margin-top:10px!important}.jn-heros .signe{order:4;align-self:auto;margin:12px 0 18px!important;padding-right:72px}.jn-heros .signe img{width:44px;height:44px}
.jn-photo{order:2;flex:1 0 auto;margin:13px calc(-1*var(--mj)) 0;min-height:calc(var(--ha)*var(--khs) - var(--sp) + 20px);border:solid var(--encre);border-width:3px 0}.jn-photo2{display:none}.jn-photo .ap{left:calc(50% - var(--ha)*var(--kum))}.jn-tr b{height:42px;background-size:7px 7px}.jn-tr b:nth-child(1){--pt:.7px}.jn-tr b:nth-child(2){--pt:1.1px}.jn-tr b:nth-child(3){--pt:1.6px}.jn-tr b:nth-child(4){--pt:2.1px}.jn-tr5 b:nth-child(1){flex-basis:42px;--pt:.6px}.jn-tr5 b:nth-child(2){--pt:.7px}.jn-tr5 b:nth-child(3){--pt:1.1px}.jn-tr5 b:nth-child(4){--pt:1.6px}.jn-tr5 b:nth-child(5){--pt:2.1px}
.jn-chat{width:64px;left:auto;right:12px;bottom:-12px}.jn-chat:not(.jn-ch-b){display:block}.jn-chat:not(.jn-ch-m){display:none}}
/* au téléphone, le pli passe juste sous le premier écran, même quand le titre est court : à l'ouverture la page est à plat, liens et images à leur vraie taille ; elle se plie quand on descend */
@media (max-width:600px){.jn{--hu:calc(min(100svh,1040px) - var(--bar) - 6px)}}
/* les plus petits : tout se serre avant que le bouton descende */
@media (max-width:600px) and (max-height:700px){.jn-heros{padding-top:9px}.jn-folio{padding-bottom:4px}.jn-heros h1 .jn-m{padding-top:8px}.jn-agir .btn{min-height:52px}.jn-heros .lede{font-size:16.5px;line-height:1.39;padding-top:8px;margin-top:9px!important}.jn-agir .ctas{margin-top:9px}}
@media (max-width:600px) and (max-height:600px){.jn .fil a{min-height:36px}.jn-folio{margin-bottom:3px}.jn-heros h1{font-size:min(var(--cm),37px)}.jn-heros h1 .jn-m{padding-top:6px}.jn-heros h1 .jn-st{font-size:min(var(--csm),19px);padding-top:3px}.jn-heros .lede{font-size:16px;line-height:1.35;padding-top:6px;margin-top:6px!important}.jn-agir .ctas{margin-top:8px}.jn-agir .btn{min-height:48px;padding-block:7px}}
@media (max-width:385px){.jn .entete:not(.x) .btn-petit{right:calc(var(--marge) + 50px)}.jn .entete>.b-menu{width:44px;padding:0;font-size:0}.jn .entete>.b-menu::before{content:"";display:block;margin:auto;box-sizing:border-box;width:20px;height:14px;border-block:2px solid;background:linear-gradient(currentColor,currentColor) center/100% 2px no-repeat}}@media (max-width:352px){.jn .entete:not(.x) .btn-petit{display:none}.jn .entete .mot{scale:1}}
/* ---------- le mouvement ---------- */
/* en arrivant, le journal se pose sur la pile : une fois, en moins d'une seconde, et le titre se lit dès la première image */
@media (prefers-reduced-motion:no-preference){.jn-une{animation:jn-pose .72s cubic-bezier(.2,.8,.25,1) both}@keyframes jn-pose{from{transform:translateY(-26px) rotate(-1.1deg) scale(1.022)}}}
/* la moitié du bas se déplie. Elle part de derrière la une, le bord au loin, et finit à plat avant que la réponse arrive au milieu de l'écran.
   Au téléphone le pli est sous l'écran à l'ouverture : tant qu'on ne le voit pas, la page reste à plat (tailles et cibles justes) et se replie à la seconde où le pli entre */
${bouge(`.jn-bas{animation:jn-deplie linear both;animation-timeline:scroll(root block);animation-range:0 270px}@keyframes jn-deplie{from{transform:rotateX(-90deg)}}
.jn-bas::after{content:"";position:absolute;z-index:4;inset:0;background:var(--avant);opacity:0;pointer-events:none;animation:jn-jour linear both;animation-timeline:scroll(root block);animation-range:0 270px}@keyframes jn-jour{from{opacity:.92}45%{opacity:.42}}`, ' and (min-width:901px) and (max-height:1100px)')}
${bouge(`.jn-pli{view-timeline:--pli block}.jn-bas{animation:jn-deplie linear both;animation-timeline:--pli;animation-range:entry 0px entry 330px}@keyframes jn-deplie{from{transform:none}.1%,18.2%{transform:rotateX(-90deg)}}
.jn-bas::after{content:"";position:absolute;z-index:4;inset:0;background:var(--avant);opacity:0;pointer-events:none;animation:jn-jour linear both;animation-timeline:--pli;animation-range:entry 0px entry 330px}@keyframes jn-jour{.1%,18.2%{opacity:.92}55%{opacity:.42}}`, ' and (max-width:900px) and (max-height:1100px)')}
`;
export const encresDuJour = { bleu: ['#CFDFF1', '#8FB3E0'], agents: ['#CFC0F6', '#A78FE6'], apps: ['#FFD86E', '#F2B632'], conseil: ['#BFE2D0', '#7DB79E'], sites: ['#FFB6A6', '#FF8E79'] };
export const varsDe = (nom, slug) => `${teinte(nom, 'nuit')};--jour:${encresDuJour[nom][0]};--jour2:${encresDuJour[nom][1]};${photoDe(slug)}`;
export { nu };
