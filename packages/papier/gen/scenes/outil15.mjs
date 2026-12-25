import { riche } from '../../kit-v15/textes.mjs';
import { ouvre, cssOuverture } from './outil15-ouverture.mjs'; import { cssPlomb } from './outil15-plomb.mjs'; import { cssBuste } from './outil15-buste.mjs'; import { cssGens, cssTablier } from './outil15-gens.mjs';
import { remplir, feuilleSeule, cssFeuille, jsFeuille } from './outil15-feuille.mjs'; import { envoi, laPage, pageSeule, dessine, cssEnvoi } from './outil15-envoi.mjs'; import { articles, tirer, interdits, cssArticles } from './outil15-articles.mjs';
import { calcul, cssCalcul, jsCalcul } from './outil15-calcul.mjs'; import { pourqui, loi, cssRegles } from './outil15-regles.mjs'; import { finale, cssFin } from './outil15-fin.mjs'; import { cssMouvement } from './outil15-mouvement.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';
const jour = ['conseil', 'jour'], passe = (o) => (typeof o === 'string' ? riche(o) : Array.isArray(o) ? o.map(passe) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, passe(v)])) : o);
const note = (c) => ({ fond: 'papier', rend: (s, u) => `<div class="${c}" id="${s.id}">${s.corps.map((b) => u.paras(b.p)).join('')}</div>`, h: [120, 90] });
export { ouvre };
export const propres = {
  'bloc:gabarit': { fond: jour, rend: remplir, h: remplir.h, visuel: 1 }, 'remplir-2': note('ol-note'), 'bloc:ressource': { fond: 'nuit', rend: envoi, h: envoi.h, visuel: 1 },
  articles: { fond: 'pale', rend: articles, h: articles.h, visuel: 1 }, interdits: { fond: jour, rend: interdits, h: interdits.h, visuel: 1 }, 'interdits-2': note('oi-n'),
  pourqui: { fond: 'papier', rend: pourqui, h: pourqui.h, visuel: 1 }, loi: { fond: 'papier', rend: loi, h: loi.h, visuel: 1 }, 'loi-2': note('ow-n'),
};
export const place = ({ ou, section }) => (ou === 'questions' || !['remplir', 'pdf', 'articles', 'interdits', 'pourqui', 'loi'].includes(section?.id) ? undefined : '');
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
  const k = mod.sections.find((x) => x.outil), K = k?.id;
  script.length = 0; if (g) script.push(jsFeuille);
  if (g && S[G]) { vers[G] = S[G]; delete reste[G]; } else if (K && S[K]) { vers[K] = calcul(k, passe); delete reste[K]; script.push(jsCalcul); if (!css.includes(cssCalcul)) css += cssCalcul; } else if (r) { const l = R && /<ul class="puces">[\s\S]*?<\/ul>/.exec(S[R] || ''); if (l) reste[R] = S[R].replace(l[0], ''); vers["a-recevoir"] = feuilleSeule(r, passe, l?.[0]); }
  if (R && S[R]) { vers[R] = reste[R] || S[R]; delete reste[R]; }
  for (const k of Object.keys(S)) delete S[k]; Object.assign(S, vers, reste);
}
export let css = [cssPlomb, cssBuste, cssGens, cssTablier, cssOuverture, cssFeuille, cssEnvoi, cssArticles, cssRegles, cssFin, cssMouvement, '.fl-bord,.fl-ligne{display:none!important}'].join('\n'); garde(() => css, (v) => { css = v; });
export const script = [jsFeuille];
