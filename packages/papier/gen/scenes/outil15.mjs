import { riche } from '../../kit-v15/textes.mjs';
import { ouvre, cssOuverture } from './outil15-ouverture.mjs'; import { cssPlomb } from './outil15-plomb.mjs'; import { cssBuste } from './outil15-buste.mjs'; import { cssGens, cssTablier } from './outil15-gens.mjs';
import { remplir, feuilleSeule, cssFeuille, jsFeuille } from './outil15-feuille.mjs'; import { envoi, laPage, pageSeule, dessine, cssEnvoi } from './outil15-envoi.mjs'; import { articles, tirer, interdits, cssArticles } from './outil15-articles.mjs';
import { calcul, cssCalcul, jsCalcul } from './outil15-calcul.mjs'; import { charte, cssCharte, jsCharte, jsMemoire } from './outil15-charte.mjs'; import { checklist, cssChecklist, jsChecklist } from './outil15-checklist.mjs'; import { grille, cssGrille, jsGrille } from './outil15-grille.mjs'; import { pourqui, loi, cssRegles } from './outil15-regles.mjs'; import { finale, cssFin } from './outil15-fin.mjs'; import { cssMouvement } from './outil15-mouvement.mjs';
import { garde } from '../../kit-v15/compteurs.mjs'; import { SOMMAIRES } from '../../textes/outils-en-ligne.mjs';
const jour = ['conseil', 'jour'], passe = (o) => (typeof o === 'string' ? riche(o) : Array.isArray(o) ? o.map(passe) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, passe(v)])) : o);
const note = (c) => ({ fond: 'papier', rend: (s, u) => `<div class="${c}" id="${s.id}">${s.corps.map((b) => u.paras(b.p)).join('')}</div>`, h: [120, 90] });
export { ouvre };
export const propres = {
  'bloc:gabarit': { fond: jour, rend: (s, u) => (s.articles ? charte : remplir)(s, u), h: remplir.h, visuel: 1 }, 'remplir-2': note('ol-note'), 'bloc:checklist': { fond: jour, rend: checklist, h: checklist.h, visuel: 1 }, 'bloc:grille': { fond: jour, rend: grille, h: grille.h, visuel: 1 }, 'bloc:ressource': { fond: 'nuit', rend: envoi, h: envoi.h, visuel: 1 },
  articles: { fond: 'pale', rend: articles, h: articles.h, visuel: 1 }, interdits: { fond: jour, rend: interdits, h: interdits.h, visuel: 1 }, 'interdits-2': note('oi-n'),
  pourqui: { fond: 'papier', rend: pourqui, h: pourqui.h, visuel: 1 }, loi: { fond: 'papier', rend: loi, h: loi.h, visuel: 1 }, 'loi-2': note('ow-n'),
};
export const place = ({ ou, section }) => (ou === 'questions' || !['remplir', 'pdf', 'articles', 'interdits', 'pourqui', 'loi'].includes(section?.id) ? undefined : '');
// la prose d'un contenu arrive en paragraphes et en intertitres ; les sections qui ont leur dessin attendent une liste, et ce qui la suit à part
const LISTES = { articles: 'fiches', pourqui: 'fiches', loi: 'fiches', interdits: 'cocher' };
const enListe = (s) => { const k = s.corps.findIndex((b) => !b.p), liste = [], suite = []; for (const b of s.corps.slice(k)) if (b.h3) liste.push({ t: b.h3, h3: 1 }); else if (b.puces) liste.push(...b.puces.map((t) => ({ t }))); else if (b.p && liste.at(-1)?.h3 && !liste.at(-1).d) liste.at(-1).d = b.p; else suite.push(b);
  const { corps, ...reste } = s; return [{ ...reste, bloc: LISTES[s.id], intro: corps.slice(0, k).map((b) => b.p).join('\n\n'), liste, ...(s.id === 'interdits' ? { signe: 'non' } : {}) }, ...(suite.length ? [{ id: `${s.id}-2`, bloc: 'partie', h2: '', corps: suite }] : [])]; };
export function prepare(M) {
  const g = M.sections.find((s) => s.bloc === 'gabarit' && s.articles), sommaire = SOMMAIRES[M.page.slug];
  if (g) M.sections = M.sections.flatMap((s) => (LISTES[s.id] && s.bloc === 'partie' ? enListe(s) : [s]));
  if (sommaire) M.sections[0].sommaire = sommaire;
}
// le moteur réunit des parties voisines dans une même section : l'outil n'en remplace qu'une, les autres suivent
const apresElle = (html, id) => { const x = html.replace(new RegExp(`<section class="mo-p[^"]*" id="${id}"[\\s\\S]*?</section>`), ''); return /<section class="mo-p/.test(x) ? { [`${id}-apres`]: x } : {}; };
const LISTE = { checklist: [cssChecklist, jsChecklist], grille: [cssGrille, jsGrille] };
export function finir(S, { mod }) {
  const de = (b) => mod.sections.find((x) => x.bloc === b), g = de('gabarit'), r = de('ressource'), h = de('heros'), G = g?.id, R = r?.id;
  const dans = (a, b, ou) => { if (!S[a] || !S[b]) return; const x = S[b]; S[a] = ou ? S[a].replace(ou, () => x) : S[a].replace(/<\/section>\s*$/, () => `${x}</section>`); delete S[b]; };
  dans('remplir', 'remplir-2'); dans('interdits', 'interdits-2', '<!--oi-apres-->'); dans('loi', 'loi-2', '<!--ow-note-->');
  if (S.interdits && g?.bouton) S.interdits = S.interdits.replace('<!--oi-bouton-->', `<a class="btn btn-2" href="${g.bouton[1]}">${riche(g.bouton[0])}</a>`);
  if (R && S[R]) S[R] = S[R].replace('<!--ol-page-->', () => (g ? laPage(g) : pageSeule(r)));
  if (g && S.articles) S.articles = tirer(S.articles, Object.fromEntries(g.bandes.filter(([e]) => /\d+/.test(e)).map(([e, t]) => [/\d+/.exec(e)[0], g.champs.filter((c) => c.cle !== 'entreprise' && t.includes(c.vide)).map((c) => dessine(c.vide, ` data-vide="${c.cle}"`)).join(' ')])));
  if (R && S[R] && h?.faits?.length) S[R] = S[R].replace('<span class="oe-compt" aria-hidden="true"></span>', `<span class="oe-compt" aria-hidden="true"></span><dl class="oe-faits">${h.faits.map((x) => (Array.isArray(x) ? `<div><dt>${riche(x[0])}</dt><dd>${riche(x[1])}</dd></div>` : `<div><dd>${riche(x)}</dd></div>`)).join('')}</dl>`);
  finale(S, mod, passe);
  const { heros, ...reste } = S, vers = { heros };
  const k = mod.sections.find((x) => x.outil), K = k?.id, L = mod.sections.find((x) => LISTE[x.bloc]);
  let apres = {}; script.length = 0; const ajoute = (c, ...js) => { script.push(...js); if (!css.includes(c)) css += c; }; if (g?.articles) ajoute(cssCharte, jsMemoire, jsFeuille, jsCharte); else if (g) script.push(jsFeuille);
  if (g && S[G]) { vers[G] = S[G]; delete reste[G]; } else if (L && S[L.id]) { vers[L.id] = S[L.id]; delete reste[L.id]; ajoute(cssCalcul); ajoute(...LISTE[L.bloc]); } else if (K && S[K]) { vers[K] = calcul(k, passe, mod.page.slug); apres = apresElle(S[K], K); delete reste[K]; ajoute(cssCalcul, jsCalcul); } else if (r) { const l = R && /<ul class="puces">[\s\S]*?<\/ul>/.exec(S[R] || ''); if (l) reste[R] = S[R].replace(l[0], ''); vers["a-recevoir"] = feuilleSeule(r, passe, l?.[0]); }
  if (R && S[R]) { vers[R] = reste[R] || S[R]; delete reste[R]; }
  for (const k of Object.keys(S)) delete S[k]; Object.assign(S, vers, apres, reste);
  // le comptoir ferme déjà la section du formulaire : l'enveloppe à cheval sur la suivante y couvrirait les repères
  const ordre = Object.keys(S), d = ordre[ordre.indexOf(R) + 1]; if (R && S[R] && d) S[d] = S[d].replace(/<div class="ps ps-rabat"[\s\S]*?<\/span><\/div><\/div>/, '');
}
export let css = [cssPlomb, cssBuste, cssGens, cssTablier, cssOuverture, cssFeuille, cssEnvoi, cssArticles, cssRegles, cssFin, cssMouvement, '.fl-bord,.fl-ligne{display:none!important}'].join('\n'); garde(() => css, (v) => { css = v; });
export const script = [jsFeuille];
