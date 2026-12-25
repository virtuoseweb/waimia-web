import { riche } from '../../kit-v15/textes.mjs'; import { GRAIN } from '../../kit-v15/papeterie.mjs';
import { ouvre as laOuverture, cssOuverture, jsBillet, GENS } from './cas-usage16-ouverture.mjs';
import { cssGens } from './cas-usage16-gens.mjs'; import { cssMur } from './cas-usage16-mur.mjs'; import { sceneGrande, scenePetite, exemple, cssReponse } from './cas-usage16-reponse.mjs';
import { ou, cssOu } from './cas-usage16-ou.mjs'; import { geste, cssGeste, jsGeste } from './cas-usage16-geste.mjs'; import { pilote, laFile, exemplePropre, cssPilote } from './cas-usage16-pilote.mjs'; import { preuvePropre, browx, cssBrowx } from './cas-usage16-browx.mjs';
import { garantie, conseilPropre, cssGarantie } from './cas-usage16-garantie.mjs'; import { marche, chutePropre, cssMarche } from './cas-usage16-marche.mjs'; import { prix, budgetPropre, cssPrix } from './cas-usage16-prix.mjs'; import { questions, leSoir, cssFin } from './cas-usage16-fin.mjs'; import { litige, face, marchePropre, loiPropre, cssLitige } from './cas-usage16-litige.mjs';
export const ouvre = laOuverture;
const nu1 = (rend) => ({ fond: 'papier', h: [120, 80], rend: (s, u) => rend(s, u) });
const prose = (s) => (s.corps || []).map((b) => (b.p ? `<p>${riche(b.p)}</p>` : '')).join('');
export const propres = {
  'bloc:niveaux': ou(GENS),
  'bloc:casiers': geste,
  'bloc:etapes': pilote,
  'pilote-2': nu1(exemplePropre),
  'pilote-3': { fond: 'papier', visuel: 1, h: [980, 640], rend: preuvePropre },
  'bloc:avantApres': garantie,
  'garantie-2': nu1(conseilPropre),
  'bloc:depliant': litige,
  'litige-2': nu1(marchePropre),
  'litige-3': nu1(loiPropre),
  'bloc:tableau': marche,
  'marche-2': nu1(chutePropre),
  'bloc:prix': prix,
  'prix-2': nu1(budgetPropre),
  'bloc:questions': questions,
  'reponse-3': nu1((s) => `<div class="cu-bout" id="${s.id}">${prose(s)}</div>`),
};
const range = (S, de, repere, f = (x) => x) => { const k = Object.keys(S).find((x) => S[x].includes(repere)); if (!S[de]) return; if (!k) throw new Error('repère absent : ' + repere); const x = S[de]; delete S[de]; S[k] = S[k].replace(repere, () => f(x)); };
const nue = (h) => h.replace(/^\s*<section[^>]*>/, '').replace(/<\/section>\s*$/, '');
export const finir = (S, { M, mod }) => {
  const T = exemple(mod.sections);
  for (const k of Object.keys(S)) if (S[k].includes('<!--cu:reponse-->')) S[k] = S[k].replace('<!--cu:reponse-->', () => sceneGrande(T, GENS) + scenePetite(T, GENS));
  range(S, 'reponse-3', '<!--cu:def-->', (h) => h.replace(/^\s*<section[^>]*>|<\/section>\s*$/g, '').replace(/<\/?div[^>]*>/g, ''));
  for (const k of Object.keys(S)) S[k] = S[k].replace('<!--cu:file-->', () => laFile(mod));
  for (const k of Object.keys(S)) S[k] = S[k].replace(/id="([^"]+)"><!--cu:browx-->/, (x, id) => `id="${id}">${browx(mod.sections.find((s) => s.id === id), M.sections.find((s) => s.preuve?.sources)?.preuve.sources)}`);
  range(S, 'pilote-2', '<!--cu:exemple-->'); range(S, 'pilote-3', '<!--cu:preuve-->'); range(S, 'pilote-4', '<!--cu:talon-->', nue);
  range(S, 'garantie-2', '<!--cu:conseil-->');
  for (const k of Object.keys(S)) S[k] = S[k].replace('<!--cu:face-->', () => face(mod, /data-nom="(\w+)"/.exec(S[k])?.[1]));
  range(S, 'litige-2', '<!--cu:marche-->'); range(S, 'litige-3', '<!--cu:loi-->');
  range(S, 'marche-2', '<!--cu:chute-->');
  range(S, 'prix-2', '<!--cu:budget-->');
  // « 1. … 2. … » dans un seul paragraphe : une vraie liste, une étape par ligne
  for (const k of Object.keys(S)) S[k] = S[k].replace(/<p>(<b>1\.<\/b> [\s\S]*?)<\/p>/g, (t, x) => { const L = x.split(/\s*<b>\d+\.<\/b>\s+/).filter(Boolean); return L.length > 2 ? `<ol class="cu-ol">${L.map((y) => `<li>${y}</li>`).join('')}</ol>` : t; });
  if (S.audit) S.audit = S.audit.replace(/<section[^>]*class="cloture[^>]*>/, (x) => x + leSoir(mod));
  for (const k of Object.keys(S)) S[k] = S[k].replace(/<!--cu:[\w-]+-->/g, '');
};
export const cssSite = '.page .cu-ol{list-style:decimal;margin:0;padding-left:1.3em;display:grid;gap:7px}.cu-ol li::marker{font-weight:800;font-variant-numeric:normal;color:var(--champ)}.cu-tb-n{margin-top:12px;max-width:46em;font-size:17px;line-height:1.42;color:var(--encre)}@media (max-width:900px){.cu-tb-n{padding:0 6px;font-size:16px}}';
export const script = [jsBillet, jsGeste];
export const css = `.page{--grain:url(${GRAIN.uri})}:where(.page) :where(p,li,dd,td,.cu-ce,.r-raison){text-wrap-style:pretty}` + cssGens + cssMur + cssReponse + cssOuverture + cssOu + cssGeste + cssPilote + cssBrowx + cssGarantie + cssLitige + cssMarche + cssPrix + cssFin;
