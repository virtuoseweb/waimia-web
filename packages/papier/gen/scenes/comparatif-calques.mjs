import fs from 'node:fs'; import CADRES from '../../donnees/cadrages.mjs'; import { vitre } from './billet-affiches.mjs'; import { signe } from './billet-modele.mjs'; import { tirage } from '../../kit-v15/theatre.mjs'; import { teinte } from '../../kit-v15/teintes.mjs'; import { chat } from '../../kit-v15/scenes/chat.mjs'; import { cssTheatre } from '../../kit-v15/theatre.mjs'; import { cssAffichettes } from '../../kit-v15/affichettes.mjs';
const lit = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8')), COTES = lit('./comparatif-hauts.json'), n = (x) => +x.toFixed(3);
export const bouge = (css, plus = '') => `@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference)${plus}{${css}}}`;

const LIEN = / (?:ou|vs|contre) /g, FIN = /,| \(| (?:pour|en|dans|chez|quand) |\s?[?!.]|$/;
export const decoupeTitre = (h1) => {
  const m = /\s?:\s/.exec(h1), zones = m ? [[0, m.index], [m.index + m[0].length, h1.length]] : [[0, h1.length]];
  for (const [a, b] of zones) { const z = h1.slice(a, b), l = [...z.matchAll(LIEN)].at(-1); if (!l) continue;
    const debut = l.index + l[0].length, bout = debut + FIN.exec(z.slice(debut)).index, morceaux = []; if (a) morceaux.push({ r: 'avant', x: h1.slice(0, a) }); let p = 0;
    for (const s of z.slice(0, debut).matchAll(/, | (?:ou|vs|contre) /g)) { morceaux.push({ r: 'nom', x: z.slice(p, s.index) }, { r: 'lien', x: s[0] }); p = s.index + s[0].length; }
    morceaux.push({ r: 'nom', x: z.slice(p, bout) }); if (a + bout < h1.length) morceaux.push({ r: 'apres', x: h1.slice(a + bout) });
    const noms = morceaux.filter((y) => y.r === 'nom').map((y) => y.x); if (noms.length < 2 || noms.length > 4 || noms.some((y) => !y.trim() || y.length > 26)) continue;
    return { noms, morceaux }; }
  const [g, s] = m ? [h1.slice(0, m.index), h1.slice(m.index)] : [h1, ''], mots = g.split(' '); let k = 1, ec = 1e9; for (let i = 1; i < mots.length; i++) { const e = Math.abs(mots.slice(0, i).join(' ').length - mots.slice(i).join(' ').length); if (e < ec) { ec = e; k = i; } }
  const paire = mots.length > 1 ? [mots.slice(0, k).join(' '), mots.slice(k).join(' ')] : [g, '']; return { noms: [], paire, morceaux: [{ r: 'nom', x: paire[0] }, ...(paire[1] ? [{ r: 'vide', x: ' ' }, { r: 'nom', x: paire[1] }] : []), ...(s ? [{ r: 'apres', x: s }] : [])] }; };
const chasse = (s) => [...s].reduce((k, c) => k + signe(c, 800) - .034, 0), partage = (nom) => { const w = nom.split(' '); let m = [nom], l = chasse(nom); for (let i = 1; i < w.length; i++) { const d = [w.slice(0, i).join(' '), w.slice(i).join(' ')], x = Math.max(...d.map(chasse)); if (x < l) { l = x; m = d; } } return { m, l }; };
export const corpsDesNoms = (noms, { larg, haut, max, rangs = 1 }) => { const un = Math.min(max, haut / rangs, larg / Math.max(...noms.map(chasse))), p = noms.map(partage), deux = Math.min(max, haut / rangs / 2, larg / Math.max(...p.map((x) => x.l))), k = deux > un * 1.16 ? 2 : 1, c = k === 2 ? deux : un; return { c, k, coupe: noms.map((x, i) => (k === 2 && chasse(x) * c > larg ? 1 : 0)) }; };

const enc = (s, r) => new RegExp(`--a-${r}:([^;"]+)`).exec(s)?.[1], MI = 44, MELE = { apps: 36 }, MENU = { bleu: 34, agents: 34, sites: 32, conseil: 27, apps: 18 };
const mele = (a, b, p = MI) => `color-mix(in oklch,${a} ${p}%,${b})`;
export const encresDe = (nom) => { const j = tirage(nom, 'jour'), k = tirage(nom, 'nuit'); const c = mele(enc(j, 'field'), enc(k, 'field'), MELE[nom]), d = mele(enc(j, 'field'), enc(k, 'field'), MENU[nom] || 18); return { a: enc(j, 'field'), b: enc(k, 'field'), c, d, as: enc(j, 'ground'), bs: enc(k, 'ground'), cs: `color-mix(in oklab,${c} 52%,var(--nuit))` }; };

export const axeDe = (slug) => { const c = CADRES[slug], p = [...(c[5] || '')].map((x) => parseInt(x, 36)); const [y0, y1, x0, x1] = COTES[slug] || [c[2] || 60, 560, c[0], c[1]], boite = { h: Math.max(0, Math.min(y0, 420)), b: Math.min(624, Math.max(y1, 430)), x0, x1 }; const pose = (ax) => ({ ax, ...boite, l: Math.max(360, 2 * Math.max(ax - x0, x1 - ax)) }); if (!p.length) return pose((c[0] + c[1]) / 2);
  const max = Math.max(...p); let g = 0, d = 55; while (g < d && p[g] < max * .22) g++; while (d > g && p[d] < max * .22) d--; const mil = (g + d) / 2, l = Math.max(3, (d - g) * .24); let k = Math.round(mil), s = 1e9; for (let i = Math.ceil(mil - l); i <= mil + l; i++) { const v = p[i] + Math.abs(i - mil) * .35; if (v < s) { s = v; k = i; } }
  const voisins = Math.max(...p.slice(Math.max(g, k - 7), k), 1) * .5 + Math.max(...p.slice(k + 1, Math.min(d + 1, k + 8)), 1) * .5; return pose(p[k] < voisins * .62 ? k * 26 + 13 : (g + d + 1) * 13); };
const tirer = (slug, nom, heure, pfx, plus = '') => vitre({ slug, pfx, ratio: 1.6, nom, heure, cadre: 'foyer', zoom: 1 }).replace(/(--a-blue:var\(--b64\)[^"]*?);--fd:[^;"]+/, (_, a) => `${a}${plus};--fd:var(--a-field)`);
export const couches = (a, b, c) => `<span class="cq-a"><span class="cq-i">${a}</span></span><span class="cq-b"><span class="cq-i">${b}</span></span><span class="cq-a cq-ab"><span class="cq-b"><span class="cq-i">${c}</span></span></span>`;
export const affiche3 = (slug, nom, pfx) => { const e = encresDe(nom); return couches(tirer(slug, nom, 'jour', `${pfx}a`), tirer(slug, nom, 'nuit', `${pfx}b`), tirer(slug, nom, 'nuit', `${pfx}c`, `;--a-field:${e.c};--a-ground:${e.cs}`)); };

const PONCT = /^(\s?:\s|,\s|\s|\.$)/, adhesif = (x, c) => `<span class="cq-ad ${c}">${x}</span>`;
export function ouverture({ slug, nom = 'bleu', fil, h1, ecrit, lede, bouton, mention, signe, lignesLede }) {
  const D = decoupeTitre(h1), noms = D.noms.length ? D.noms : D.paire.filter(Boolean), k = noms.length, e = encresDe(nom), X = axeDe(slug);
  const B = corpsDesNoms(noms, k === 3 ? { larg: 404, haut: 186, max: 150 } : { larg: 566, haut: k === 4 ? 204 : 196, max: 152, rangs: k === 4 ? 2 : 1 }), M = corpsDesNoms(k === 3 ? [noms[0], noms[1], `ou${noms[2]}`] : noms, k === 4 ? { larg: 160, haut: 110, max: 60, rangs: 2 } : { larg: 344, haut: 168, max: 84, rangs: k });
  let i = 0; const nomH = (x) => { const j = i++, p = partage(x).m; return `<span class="cq-n cq-n${j + 1}${B.coupe[j] ? ' cq-d2' : ''}${M.coupe[j] ? ' cq-m2' : ''}">${p.map((y) => `<span>${ecrit(y)}</span>`).join(' ')}</span>`; };
  const avant = D.morceaux.filter((x) => x.r === 'avant').map((x) => adhesif(ecrit(x.x.trim()), 'cq-av')).join(''), ap = D.morceaux.find((x) => x.r === 'apres')?.x || '', cache = PONCT.exec(ap)?.[0] || '', reste = ap.slice(cache.length);
  const apres = ap ? (reste ? adhesif(`${cache.trim() ? `<span class="cq-dp">${ecrit(cache.trim())} </span>` : ''}${ecrit(reste)}`, 'cq-ap') : `<span class="cq-dp">${ecrit(cache.trim())}</span>`) : '';
  const corps = D.morceaux.filter((x) => ['nom', 'lien', 'vide'].includes(x.r)).map((x) => (x.r === 'nom' ? nomH(x.x) : x.r === 'vide' ? ' ' : /^,/.test(x.x) ? '<span class="cq-dp">, </span>' : `<span class="cq-ou cq-ou${i}">${x.x}</span>`)).join('');
  const fin1 = noms.map((x, j) => n(Math.min(1, (22 + (M.coupe[j] ? chasse(partage(x).m.at(-1)) : chasse(x)) * M.c) / 390)));
  const lig = B.k * (k === 4 ? 2 : 1), hx = `calc(${54 + (avant ? 52 : 10) + (apres && reste ? 62 : 30) + Math.max(lignesLede * 27.6 + 6, 148)}px + ${lig}*min(${n(B.c / 14.4 * .96)}cqw,${n(B.c * 1.2)}px))`;
  const style = `${fin1.map((x, j) => `--f${j + 1}:${x}`).join(';')};--c:min(${n(B.c / 14.4)}cqw,${n(B.c * 1.2)}px);--cm:${n(M.c / 3.9)}cqw;--lig:${lig};--hx:${hx};--ax:${n(X.ax / 624)};--l:${n(624 / X.l)};--y:${n(624 / (X.b - X.h))};--bs:${n(1 - X.b / 624)}`;
  return { style, noms: D.noms, k, html: `<section class="heros cq-heros cq-k${k}${apres && reste ? '' : ' cq-nu'}${avant ? ' cq-tete' : ''}" id="heros" style="${teinte(nom, 'jour')}">
<div class="cq-fonds cq-couches" aria-hidden="true">${couches('', '', '')}</div>
<div class="cq-haut" id="contenu" tabindex="-1">${fil}<h1 class="titre">${avant ? `${avant} ` : ''}<span class="g cq-noms">${corps}</span>${apres && /^\s/.test(ap) ? ' ' : ''}${apres}</h1></div>
<div class="cq-fiche"><p class="lede">${lede}</p><div class="cq-agir"><div class="ctas">${bouton}</div><p class="qui">${mention}</p>${signe}</div></div>
<div class="cq-bande" aria-hidden="true" data-visuel><div class="cq-couches">${affiche3(slug, nom, 'cq')}</div><svg class="cq-chat" viewBox="-44 -60 88 78" focusable="false">${chat({ pose: 'assis', sens: -1 })}</svg></div></section>` };
}
export const varsDe = (nom) => { const e = encresDe(nom); return `--ca:${e.a};--cb:${e.b};--cc:${e.c};--cd:${e.d};--sa:${e.as};--sb:${e.bs}`; };

const OMBRE = 'color-mix(in srgb,var(--nuit) 26%,transparent)';
const m1 = (x) => `matrix(1,0,${n(x)},1,0,0)`, TEMPS = [0, 30, 62, 100], PA = [.115, -.075, .085, .05], PB = [-.075, .1, 0, .024], suite = (nom, f) => `@keyframes ${nom}{${TEMPS.map((x, i) => `${x}%{transform:${m1(f(PA[i], PB[i]))}}`).join('')}}`, sort = (nom, t0, d, t1 = 0) => `@keyframes ${nom}{0%{transform:${m1(t0)}}100%{transform:${m1(t1)};translate:${d}}}`;
const SCENES = [suite('cq-pa', (a) => a), suite('cq-ia', (a) => -a), suite('cq-pb', (a, b) => b), suite('cq-ib', (a, b) => -b), suite('cq-pab', (a, b) => b - a), sort('cq-va', .05, 'calc(-1*var(--fin))'), sort('cq-ra', -.05, '0'), sort('cq-vb', .024, 'var(--fin)'), sort('cq-rb', -.024, '0'), sort('cq-vab', -.026, 'calc(2*var(--fin))'), sort('cq-rab', -.024, 'calc(-1*var(--fin))'), '@keyframes cq-chat{to{translate:calc(50cqw + 60px)}}'].join('');
export const cssCalques = `${cssTheatre}${cssAffichettes}
@property --ta{syntax:'<number>';inherits:true;initial-value:0}@property --tb{syntax:'<number>';inherits:true;initial-value:0}
/* --bo : ce qui dépasse des calques de chaque côté de la feuille ; --re : la moitié du recouvrement ; --ta --tb : la pente des deux bords */
.cq{--bar:60px;--bo:clamp(34px,4.6vw,76px);--re:clamp(40px,4.3vw,66px);--ta:.05;--tb:.024}
.cq .entete{position:sticky;top:0;height:var(--bar);margin-bottom:0;z-index:130}.cq .entete::before{inset:0;background:var(--nuit);opacity:1;animation:none!important}.cq .evite{z-index:140}.cq .pied-qui{grid-template-columns:minmax(0,1fr)}
.cq-couches{position:absolute;inset:0 -12%}.cq-a,.cq-b,.cq-i{position:absolute;inset:0;transform-origin:50% var(--py)}
.cq-a{clip-path:inset(0 calc(50% - var(--re)) 0 0);transform:matrix(1,0,var(--ta),1,0,0)}.cq-b{clip-path:inset(0 0 0 calc(50% - var(--re)));transform:matrix(1,0,var(--tb),1,0,0)}
.cq-a>.cq-i{background:var(--ca);transform:matrix(1,0,calc(-1*var(--ta)),1,0,0)}.cq-b>.cq-i{background:var(--cb);transform:matrix(1,0,calc(-1*var(--tb)),1,0,0)}.cq-ab>.cq-b{transform:matrix(1,0,calc(var(--tb) - var(--ta)),1,0,0)}.cq-ab .cq-i{background:var(--cc)}
/* l'ouverture */
.cq-heros{display:flex;flex-direction:column;background:none;overflow:visible;overflow:clip visible;isolation:auto;z-index:3;container-type:inline-size;--py:calc(66px + var(--lig)*var(--c)*.5);color:var(--encre)}.cq-livre{container-type:inline-size;--hb:clamp(300px,min(100svh,900px) - var(--bar) - var(--hx),460px)}
.cq-fonds{inset:0 0 var(--hb);overflow:hidden;overflow:clip}.cq-fonds .cq-a,.cq-fonds .cq-b{inset:0 -12%}
.cq-haut{position:relative;z-index:2;padding:6px 0 0;display:grid}.cq-haut:focus{outline:none}.cq-haut .fil{margin:0 0 4px;padding-left:var(--marge);max-width:calc(50cqw - var(--re) - 10px)}.cq .fil ol{flex-wrap:nowrap;white-space:nowrap}.cq .fil li{flex:none}.cq .fil li:last-child{flex:0 1 auto;min-width:0}.cq .fil [aria-current]{overflow:hidden;text-overflow:ellipsis}
.cq-heros h1{display:grid;justify-items:center;font-size:var(--c);line-height:.96;letter-spacing:-.034em;max-width:none}
.cq-noms{width:100%;display:grid!important;grid-template-columns:minmax(0,1fr) calc(2*var(--re)) minmax(0,1fr);align-items:end;padding:0 var(--marge)}
.cq-n{white-space:nowrap;padding:0 .14em;color:var(--papier)}.cq-n1,.cq-k4 .cq-n3{grid-column:1;text-align:right;color:var(--encre)}.cq-n2,.cq-k4 .cq-n4{grid-column:3}.cq-k4 .cq-noms{row-gap:.02em}
/* trois noms, trois encres : le recouvrement s'élargit d'un tiers de page et porte le deuxième */
.cq-k3{--re:17cqw}.cq-k3 .cq-noms{grid-template-columns:repeat(3,minmax(0,1fr));padding:0}.cq-k3 .cq-n{grid-row:1;text-align:center;padding:0}.cq-k3 .cq-n2{grid-column:2}.cq-k3 .cq-n3{grid-column:3}.cq-k3 .cq-ou2{grid-area:1/2;justify-self:end;translate:50%}.cq-k3 .cq-ou1{grid-area:1/1;justify-self:end;translate:50%}
/* dans un tiers de page, le fil d'Ariane ne tient qu'à une largeur sur deux : il garde son texte entier, posé sur un onglet du premier calque qui passe sur le deuxième */
@media (min-width:901px){.cq-k3 .cq-haut .fil{position:relative;justify-self:start;max-width:none}.cq-k3 .cq-haut .fil::before{content:"";position:absolute;inset:-6px -14px -4px -40px;z-index:-1;background:var(--ca);transform:matrix(1,0,var(--ta),1,0,0)}}
/* le blanc des noms est posé sur une encre peinte derrière eux : elle est déclarée ici, taillée dans les lettres, pour que leur contraste se mesure */
.cq-n2,.cq-n3,.cq-n4,.cq-ou{background:var(--cb) text}.cq-ou,.cq-k3 .cq-n2,.cq-k4 .cq-ou{background-color:var(--cc)}.cq-k4 .cq-n3{background:none}
/* le premier « vs » d'un trio est à cheval sur le bord du calque clair : chaque moitié prend l'encre qui s'y lit */
@media (min-width:901px){.cq-k3 .cq-ou1{background-image:linear-gradient(90deg,var(--encre) calc(50% - .33cqw + 1px),var(--papier) 0);-webkit-text-fill-color:transparent}}
.cq-n:not(.cq-d2)>span{display:inline}.cq-d2>span{display:block}.cq-ou{justify-self:center;text-align:center;font-size:max(34px,.4em);line-height:1.5;letter-spacing:-.02em;color:var(--papier)}.cq-dp{position:absolute;clip-path:inset(50%)}
.cq-ad{position:relative;z-index:3;font-size:clamp(21px,2.3cqw,34px);line-height:1.1;letter-spacing:-.018em;font-weight:700;color:var(--encre);background:var(--lum);padding:9px 30px 11px;rotate:-.8deg;clip-path:polygon(0 12%,1.2% 0,2.2% 12%,100% 0,98.8% 26%,100% 50%,98.8% 76%,100% 100%,2.2% 100%,0 88%,1.2% 64%,0 40%)}.cq-ap{margin:14px 0 -22px}.cq-av{margin:0 0 8px;rotate:.6deg}
.cq-fiche{position:relative;z-index:1;margin:0 var(--bo);background:var(--papier);padding:46px clamp(28px,3.6cqw,56px) 26px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 clamp(80px,8.6vw,132px)}.cq-nu .cq-fiche{padding-top:32px;margin-top:22px}
.cq-heros .lede{margin:0!important;max-width:none;font-size:19px;line-height:1.452;color:var(--encre-2);text-wrap:pretty}.cq-heros .lede b{color:var(--encre)}
.cq-agir{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px 22px;align-items:center;align-content:start}.cq-agir .ctas{margin:0}.cq-agir .qui{margin:0!important;font-size:16px;line-height:1.36;color:var(--encre-2);text-wrap:pretty}.cq-agir .signe{grid-column:1/-1;margin:0!important;padding-top:12px;border-top:2px solid var(--trait);font-size:16px;line-height:1.3}.cq-agir .signe img{width:44px;height:44px}.cq-agir .signe a{padding-block:12px;margin-block:-12px;display:inline-block}.cq-agir .signe .dates{display:block;color:var(--encre-2)}
@media (min-width:901px) and (max-width:1120px){.cq-agir{grid-template-columns:minmax(0,1fr);gap:9px}.cq-agir .signe{margin-top:3px!important}}
/* la colonne se resserre : la date passe sur deux lignes et laisse sa place au chat */
@media (min-width:901px) and (max-width:1340px){.cq-agir .signe{padding-right:76px}}
/* le bandeau : son bord de coupe passe devant la feuille, qui continue dessous */
.cq-bande{margin-top:-18px}.cq-bande .cq-couches{clip-path:polygon(0 18px,49% 0,51% 4px,100% 15px,100% 100%,0 100%)}
/* l'affiche entière, son sujet dressé dans la hauteur qui reste */
.cq-bande{position:relative;z-index:2;height:var(--hb);container-type:size}.cq-bande .cq-couches{overflow:hidden;overflow:clip;--py:-300px}.cq-bande .cq-a,.cq-bande .cq-b{inset:0}
.cq-bande .theatre{--ha:min((100cqh - 74px)*var(--y),(100cqw - 64px)*var(--l));position:absolute;inset:0;aspect-ratio:auto;overflow:visible;background:var(--fd);container-type:normal}.cq-bande .ap{width:calc(var(--ha)*2.33333);bottom:calc(34px - var(--ha)*var(--bs));left:calc(50% - var(--ha)*var(--ax));transform:none;animation:none!important}
.cq-chat{position:absolute;right:calc(var(--bo) + 30px);bottom:calc(100% - 17px);width:80px;height:auto;overflow:visible;--chat:var(--nuit)}
@media (max-width:900px){.cq{--bar:56px;--bo:8px;--re:19px}
.cq .entete::before{inset:0}.entete:not(.x) .btn-petit{display:inline-flex;position:absolute;right:calc(var(--marge) + 75px);padding:0 8px;font-size:16px}.entete>.b-menu{padding:0 11px}.entete .mot{display:inline-block;visibility:visible;scale:.7;transform-origin:0 50%}
/* au téléphone, un calque par ligne : le premier nom sur le jour, le dernier sur la nuit, le bord incliné entre les deux. La scène vient après le bouton */
.cq-heros{background:linear-gradient(var(--ca) 0 0) 0 0/100% calc(100% - var(--hb)) no-repeat}.cq-livre{--hb:clamp(196px,(100cqw - 34px)*var(--l)/var(--y) + 104px,66cqw)}.cq-fonds{display:none}.cq-haut{padding-top:0}.cq-haut .fil{max-width:none;min-width:0;padding-right:var(--marge);font-size:16px;letter-spacing:-.012em;margin:0;position:relative;z-index:1}.cq .fil ol{column-gap:4px}
.cq-heros h1{font-size:var(--cm);line-height:1.02}.cq-heros .cq-noms{display:block!important;padding:0 0 34px;clip-path:inset(0)}.cq-nu .cq-noms{padding-bottom:22px}.cq-n:not(.cq-m2)>span{display:inline}.cq-m2>span{display:block}
/* chaque calque finit en biais : 18 px de pente, et 40 px de recouvrement au bord droit, où se lit le « ou ». --f1 : jusqu'où va le nom ; plus il est long, plus le biais descend sous lui */
.cq-n.cq-n{display:block;text-align:left;padding:0 var(--marge) calc(12px + 50px*var(--f1));position:relative}.cq-n.cq-n2{padding:4px var(--marge) .1em;z-index:1}.cq-n.cq-n3{padding:4px var(--marge) .1em;z-index:2}
.cq-n:nth-of-type(n+2)::before,.cq-n:nth-of-type(n+2)::after{content:"";position:absolute;z-index:-1;inset:-18px 0 -300px;background:var(--cb);clip-path:polygon(0 18px,100% 0,100% 100%,0 100%)}.cq-n:nth-of-type(n+2)::after{inset:-58px 0 auto;height:59px;background:var(--cc);clip-path:polygon(0 50px,100% 0,100% 41px,0 59px)}
.cq-ou.cq-ou{display:block;justify-self:auto;height:0;margin:0;padding-right:var(--marge);text-align:right;font-size:26px;line-height:0;position:relative;z-index:3;top:-40px;color:var(--papier);translate:none}
/* trois noms : le deuxième est sur le recouvrement lui-même */
.cq-k3 .cq-n.cq-n1{padding-bottom:calc(8px + 18px*var(--f1))}.cq-k3 .cq-n.cq-n2{padding-bottom:calc(8px + 18px*var(--f2))}.cq-k3 .cq-n.cq-n3{padding-left:calc(var(--marge) + 1.16em)}.cq-k3 .cq-n2::before{background:var(--cc)}.cq-k3 .cq-n::after{display:none}.cq-k3 .cq-ou.cq-ou2{top:calc(4px + .73em);padding:0 0 0 var(--marge);text-align:left;font-size:.72em;background-color:var(--cb)}
.cq-k4 .cq-fonds{display:block;top:46px}.cq-heros.cq-k4 .cq-noms{display:grid!important;padding-top:6px;clip-path:none;grid-template-columns:minmax(0,1fr) calc(2*var(--re)) minmax(0,1fr)}.cq-k4 .cq-n::before,.cq-k4 .cq-n::after{display:none!important}.cq-k4 .cq-n.cq-n{grid-row:1;padding:0 .2em .08em}.cq-k4 .cq-n.cq-n1,.cq-k4 .cq-n.cq-n3{grid-column:1;text-align:right}.cq-k4 .cq-n.cq-n2,.cq-k4 .cq-n.cq-n4{grid-column:3}.cq-k4 .cq-n.cq-n3,.cq-k4 .cq-n.cq-n4{grid-row:2}.cq-k4 .cq-ou.cq-ou{grid-area:2/2;justify-self:center;height:auto;top:0;padding:0;color:var(--papier);font-size:19px;line-height:1.9}
.cq-ad{font-size:clamp(19px,5.3cqw,30px);padding:7px 18px 9px;max-width:calc(100% - 24px);text-align:center;align-self:start}.cq-ap{margin:-18px 0 -19px}
.cq-fiche{grid-template-columns:minmax(0,1fr);gap:16px;padding:34px calc(var(--marge) - var(--bo)) 44px;margin-top:0!important}.cq-nu .cq-fiche{padding-top:24px}.cq-heros .lede{font-size:17px;line-height:1.42}.cq-agir{grid-template-columns:minmax(0,1fr);gap:10px}.cq-agir .btn{width:100%}
.cq-bande .theatre{--ha:min((100cqh - 74px)*var(--y),(100cqw - 30px)*var(--l))}.cq-chat{width:58px;right:calc(var(--bo) + 14px);bottom:calc(100% - 20px)}}
/* un téléphone bas : les noms et le chapô se serrent, le bouton reste à l'écran */
@media (max-width:600px) and (max-height:700px){.cq-k3.cq-heros h1{font-size:min(var(--cm),40px)}.cq-heros .cq-noms{padding-bottom:30px}.cq-nu .cq-noms{padding-bottom:16px}.cq-fiche{padding-top:30px;gap:13px}.cq-heros .lede{font-size:16.5px;line-height:1.39}}
/* les plus petits : la barre du navigateur mange un quart de l'écran, les noms cèdent la place au bouton */
@media (max-width:600px) and (max-height:600px){.cq-heros h1{font-size:min(var(--cm),52px)}.cq-k3.cq-heros h1{font-size:min(var(--cm),31px)}.cq-heros .cq-noms{padding-bottom:20px}.cq-ad{font-size:18px;padding-block:4px 6px}.cq-av{margin-bottom:4px}.cq-ap{margin-block:-15px -17px}.cq-haut .fil a{min-height:38px}.cq-fiche{padding-top:22px;gap:10px}.cq-agir .btn{min-height:50px;padding-block:8px}.cq-heros .lede{font-size:16px;line-height:1.34}}
@media (max-width:385px){.cq .entete:not(.x) .btn-petit{right:calc(var(--marge) + 50px)}.cq .entete>.b-menu{width:44px;padding:0;font-size:0}.cq .entete>.b-menu::before{content:"";display:block;margin:auto;box-sizing:border-box;width:20px;height:14px;border-block:2px solid;background:linear-gradient(currentColor,currentColor) center/100% 2px no-repeat}}@media (max-width:352px){.cq .entete:not(.x) .btn-petit{display:none}.cq .entete .mot{scale:1}}
/* ---------- le mouvement ---------- */
/* à l'ouverture, la frontière penche d'un côté, de l'autre, puis se pose : une fois, en une seconde. Les deux calques du bas seulement, jamais le titre. Au défilement, ils s'écartent et découvrent la feuille ; ils finissent droits, au bord de la page */
/* --hx est une estimation : si le titre est plus bas que prévu, l'image s'étire jusqu'au bas de l'écran et la feuille se prolonge dessous. Sans quoi l'ouverture aurait déjà commencé à l'arrivée, et une ligne de la réponse dépasserait sous l'image */
${bouge(`.cq-livre{--hb:max(300px,100svh - var(--bar) - var(--hx))}.cq-heros{min-height:calc(100svh - var(--bar))}.cq-bande{flex-grow:1}.cq-fiche{box-shadow:0 44px 0 0 var(--papier)}`, ' and (min-width:901px)')}
${bouge(`.cq-heros{--fin:calc(50% + var(--re) - var(--bo))}.cq-heros,.cq-bande{pointer-events:none}.cq-haut,.cq-fiche{pointer-events:auto}
.cq-bande .cq-couches>.cq-a{animation:cq-va linear both,cq-pa 1.05s cubic-bezier(.35,.05,.3,1);animation-timeline:--bande,auto;animation-range:var(--ouvre),normal}.cq-bande .cq-couches>.cq-b{animation:cq-vb linear both,cq-pb 1.05s cubic-bezier(.35,.05,.3,1);animation-timeline:--bande,auto;animation-range:var(--ouvre),normal}
.cq-bande .cq-couches>.cq-a>.cq-i{animation:cq-ra linear both,cq-ia 1.05s cubic-bezier(.35,.05,.3,1);animation-timeline:--bande,auto;animation-range:var(--ouvre),normal}.cq-bande .cq-couches>.cq-b>.cq-i{animation:cq-rb linear both,cq-ib 1.05s cubic-bezier(.35,.05,.3,1);animation-timeline:--bande,auto;animation-range:var(--ouvre),normal}
.cq-bande .cq-ab>.cq-b{animation:cq-vab linear both,cq-pab 1.05s cubic-bezier(.35,.05,.3,1);animation-timeline:--bande,auto;animation-range:var(--ouvre),normal}.cq-bande .cq-ab .cq-i{animation:cq-rab linear both,cq-ib 1.05s cubic-bezier(.35,.05,.3,1);animation-timeline:--bande,auto;animation-range:var(--ouvre),normal}
.cq-bande{view-timeline:--bande block;--ouvre:contain 0% contain 62%}.cq-chat{animation:cq-chat linear both;animation-timeline:--bande;animation-range:contain 0% contain 62%}
${SCENES}
.cq-rep{margin-top:calc(18px - var(--hb))!important}`)}
`;
