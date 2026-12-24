import { cssReseau } from './audit16-reseau.mjs'; import { cssGens, defsGens } from './audit16-gens.mjs';
import { ouvre as ouverture } from './audit16-ouverture.mjs'; import { preparer, cssAvant } from './audit16-avant.mjs'; import { deroule, cssPendant } from './audit16-pendant.mjs'; import { livrable, cssDocument, jsFeuillet } from './audit16-document.mjs';
import { apres, inutile, site, fin, cssSuite } from './audit16-suite.mjs';
export const ouvre = Object.assign((m) => { const o = ouverture(m); return { ...o, script: [...(o.script || []), jsFeuillet], heros: defsGens() + o.heros, css: cssReseau + cssGens + o.css + cssAvant + cssPendant + cssDocument + cssSuite }; }, { h: () => [1500, 900] });
const rien = { fond: 'papier', rend: () => '', h: [0, 0] };
export const propres = {
  preparer: { fond: ['conseil', 'jour'], rend: preparer, h: [1500, 1100], visuel: 1 },
  deroule: { fond: ['conseil', 'nuit'], rend: deroule, h: [2000, 3400], visuel: 1 },
  livrable: { fond: 'pale', rend: livrable, h: [2200, 1700], visuel: 1 }, 'livrable-2': rien,
  apres: { fond: 'nuit', rend: apres, h: [1900, 1000], visuel: 1 }, 'apres-2': rien, 'apres-3': rien,
  inutile: { fond: 'papier', rend: inutile, h: [1300, 700], visuel: 1 },
  'site-web-logiciel': { fond: ['conseil', 'jour'], rend: site, h: [1900, 900], visuel: 1 }, 'site-web-logiciel-2': rien,
  simon: rien,
};
export const place = () => '';
const ORDRE = ['heros', 'reponse', 'preparer', 'deroule', 'livrable', 'apres', 'inutile', 'site-web-logiciel', 'questions'], FAITS = new Set(['simon', 'deroule-2', 'livrable-2', 'apres-2', 'apres-3', 'site-web-logiciel-2']);
export const finir = (S) => {
  const avant = Object.keys(S), suite = [...ORDRE.filter((k) => k in S), ...avant.filter((k) => !ORDRE.includes(k) && !FAITS.has(k))], copie = { ...S };
  for (const k of avant) delete S[k];
  for (const k of suite) S[k] = copie[k];
  if (S.questions) S.questions = S.questions.replace(/<details([^>]*?) open(?=[ >])/, '<details$1');
  if (S.audit?.includes('<nav class="r-nav"')) S.audit = S.audit.replace('<nav class="r-nav"', `${fin()}<nav class="r-nav"`);
};
