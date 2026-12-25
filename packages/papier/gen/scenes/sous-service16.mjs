import { riche } from '../../kit-v15/textes.mjs'; import { GRAIN } from '../../kit-v15/papeterie.mjs';
import { cssGens } from './sous-service16-gens.mjs'; import { cssOutils, dessin } from './sous-service16-outils.mjs';
import { ouvre as ouverture, cargaison, caissesTel, charge } from './sous-service16-ouverture.mjs';
import { exemple, karim, ouLire, jsFils, cssExemple, mouvementExemple } from './sous-service16-exemple.mjs';
import { criteres, exercice, appel, cssCombos, cssExercice } from './sous-service16-exercice.mjs';
import { erreur, courtPropre, rattrape, cssErreur, mouvementErreur } from './sous-service16-erreur.mjs';
import { preuve, cssPreuve, mouvementPreuve } from './sous-service16-preuve.mjs';
import { choisir, seuilPropre, pasBonPropre, methode, gardePropre, cssSuite, mouvementSuite } from './sous-service16-suite.mjs';
import { prix, accordDe, questions, jsQuestions, cssDecision, mouvementDecision } from './sous-service16-decision.mjs';
import { laFin, cssFin, mouvementFin } from './sous-service16-fin.mjs';
import { ailleurs, vignettes, cssAilleurs } from './sous-service16-ailleurs.mjs';
import { cssOuverture, cssCorps, cssMouvement } from './sous-service16-css.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';
export const ouvre = Object.assign((m) => ({ ...ouverture(m), script: [jsFils, jsQuestions] }), { h: ouverture.h });
const nu1 = (rend) => ({ fond: 'papier', h: [0, 0], visuel: 0, rend: (s, u) => rend(s, u) });
export const propres = {
  'bloc:annote': exemple, 'exemple-2': nu1(() => ''), 'exemple-3': nu1(() => ''),
  'bloc:montrer': preuve,
  'bloc:tri': criteres,
  erreur, 'erreur-2': nu1(courtPropre),
  choisir, 'choisir-2': nu1(pasBonPropre), 'choisir-3': nu1(seuilPropre),
  'bloc:etapes': methode, 'methode-2': nu1(gardePropre),
  'bloc:prix': prix,
  'bloc:questions': questions,
  ...ailleurs,
};
export const place = vignettes;
// les vues du tamis racontent le tri du courrier ; sur le site, un autre service prend l'objet ou l'affiche que nomment ses mots, comme ses voisins
export const placeSite = null;
const range = (S, de, repere) => { const x = S[de]; if (x === undefined) return; delete S[de]; const k = Object.keys(S).find((q) => S[q].includes(repere)); if (!k) throw new Error('repère absent : ' + repere); S[k] = S[k].replace(repere, () => x); };
const partout = (S, repere, f) => { for (const k of Object.keys(S)) if (S[k].includes(repere)) S[k] = S[k].replaceAll(repere, () => f()); };
export const finir = (S, { M, mod }) => { const L = mod.sections, de = (id) => L.find((s) => s.id === id), nom = /--fond:/.test(S.heros) ? (mod.page.theme || 'agents') : 'agents';
  const C = cargaison(mod); partout(S, '<!--tm:pont-->', () => C.pont); partout(S, '<!--tm:pontmuet-->', () => cargaison(mod, { vide: 1, muet: 1 }).pont);
  const dep = L.find((s) => s.bloc === 'depliant'), av = dep && L[L.indexOf(dep) - 1], an = L.find((s) => s.bloc === 'annote'); if (dep && an) { partout(S, '<!--tm:suite-->', () => karim((av.corps || []).filter((b) => b.p).map((b) => b.p).join(' '), dep, riche((av.corps || []).find((b) => b.h3)?.h3 || ''))); for (const k of [av.id, dep.id]) if (k !== an.id) delete S[k]; }
  partout(S, '<!--tm:ou-->', () => ouLire(an && M && M.sections.find((x) => x.id === an.id)?.ecrit?.ou));
  const tri = L.find((x) => x.bloc === 'tri'), ap = tri && de(`${tri.id}-2`); if (tri) partout(S, '<!--tm:exercice-->', () => exercice(tri, M)); if (ap && S[ap.id] !== undefined) { delete S[ap.id]; partout(S, '<!--tm:appel-->', () => appel(ap)); }
  css = FEUILLE + cssCombos(tri, M);
  partout(S, '<!--tm:rattrape-->', () => rattrape(M && M.sections.find((x) => x.id === 'erreur')?.rattrape)); partout(S, '<!--tm:accord-->', () => accordDe(M && M.sections.find((x) => x.id === 'prix'))); range(S, 'erreur-2', '<!--tm:court-->');
  range(S, 'choisir-3', '<!--tm:seuil-->'); range(S, 'choisir-2', '<!--tm:pasbon-->'); range(S, 'methode-2', '<!--tm:garde-->');
  S.audit = laFin(S.audit, mod);
  for (const k of Object.keys(S)) S[k] = S[k].replace(/<!--tm:tel:(\d+)-->/g, (_, h) => caissesTel(mod, +h));
  for (const k of Object.keys(S)) S[k] = S[k].replace(/<!--tm:[\w:-]+-->/g, '');
  const teintes = (h) => /^\s*<section\b[^>]*style="(--fond:[^"]+)"/.exec(h)?.[1], jour = Object.values(S).map(teintes).find((x) => x?.includes('--t:var(--encre)'));
  for (const k of Object.keys(S)) if (S[k].includes('<div class="tm-ail ') && !teintes(S[k])) { if (!jour) throw new Error('aucune section teintée : le dessin de ' + k + ' serait noir'); S[k] = S[k].replaceAll('<div class="tm-ail ', () => `<div style="${jour}" class="tm-ail `); }
  if (!charge(mod).some((c) => c.g === 'cv')) for (const k of Object.keys(S)) S[k] = S[k].replaceAll(dessin('cv'), dessin('feuille')); };
const FEUILLE = `.page{--grain:url(${GRAIN.uri})}` + cssGens + cssOutils + cssOuverture + cssCorps + cssExemple + cssExercice + cssSuite + cssPreuve + cssErreur + cssDecision + cssFin + cssAilleurs + cssMouvement.replace('/*tm:suite*/', () => mouvementExemple + mouvementPreuve + mouvementErreur + mouvementSuite + mouvementDecision + mouvementFin);
export const cssSite = '.tm-v .tm-dl{font-family:var(--titre);font-weight:800;font-size:20px;line-height:1.2;letter-spacing:-.012em;margin-bottom:10px;color:var(--encre)}@media (max-width:900px){.tm-v .tm-dl{font-size:18px;margin-bottom:6px}}';
export let css = FEUILLE; garde(() => css, (v) => { css = v; });
