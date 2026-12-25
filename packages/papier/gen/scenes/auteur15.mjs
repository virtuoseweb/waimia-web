import { cssObjets } from './auteur15-objets.mjs';
import { cssGens } from './auteur15-gens.mjs';
import { cssChat } from '../../kit-v15/scenes/chat.mjs';
import * as O from './auteur15-ouverture.mjs';
import * as H from './auteur15-theatre.mjs';
import * as C from './auteur15-contre.mjs';
import * as L from './auteur15-lecture.mjs';
import * as F from './auteur15-fin.mjs';
export const ouvre = O.ouvre;
const vide = { fond: 'papier', h: [0, 0], rend: () => '' };
const une = (fond, rend, h) => ({ fond, rend, h, visuel: 1 });
const suite = (id, k) => Object.fromEntries(Array.from({ length: k }, (_, i) => [`${id}-${i + 2}`, vide]));
export const propres = { theatre: une('nuit', H.theatre, [2400, 3200]), ...suite('theatre', 3), contre: une('pale', C.contre, [2600, 1200]), ...suite('contre', 3), verifier: une('papier', L.verifier, [1300, 960]), parcours: une('champ', L.parcours, [1200, 960]), ...suite('parcours', 3), ecrits: une('papier', L.ecrits, [1500, 960]), ...suite('ecrits', 3), questions: une('pale', L.questions, [1500, 900]), cloture: F.cloture };
export const place = () => '';
export const finir = (S, { mod }) => { for (const k of Object.keys(S)) if (/^(theatre|contre|verifier|parcours|ecrits|questions)-\d$/.test(k)) delete S[k];
  // la scène montre la date au-dessus du titre : le contenu rendu les sépare aussi
  for (const g of mod.sections.find((s) => s.id === 'ecrits').liste) g.d = g.d.replace(/, (\d{1,2}(?:er)? \p{L}+ \d{4})$/gmu, '\n$1'); };
export const css = `${cssObjets}${cssGens}${cssChat}${O.css}${H.css}${C.css}${L.css}${F.css}`;
export const script = [];
