import { cssObjets } from './agence16-objets.mjs';
import { cssGens } from './agence16-gens.mjs';
import * as O from './agence16-ouverture.mjs';
import * as L from './agence16-lieux.mjs';
import * as K from './agence16-cles.mjs';
import * as R from './agence16-arret.mjs';
import * as F from './agence16-fin.mjs';
export const ouvre = O.ouvre;
const vide = { fond: 'papier', h: [0, 0], rend: () => '' };
const une = (fond, rend, h) => ({ fond, rend, h, visuel: 1 });
const suite = (id, k) => Object.fromEntries(Array.from({ length: k }, (_, i) => [`${id}-${i + 2}`, vide]));
export const propres = {
  prototype: une('papier', L.prototype, [1100, 900]), ...suite('prototype', 3),
  seul: une('pale', L.seul, [1900, 1300]), ...suite('seul', 3),
  cles: une('papier', K.cles, [2600, 1900]), ...suite('cles', 4),
  arret: une('nuit', R.arret, [1700, 2700]), ...suite('arret', 3),
  preuves: une('pale', F.preuves, [1900, 1200]), ...suite('preuves', 3),
  fiche: une('papier', F.fiche, [900, 600]), questions: une('papier', F.questions, [1100, 800]),
  cloture: F.cloture,
};
export const place = () => '';
export const css = `${cssObjets}${cssGens}${O.css}${L.css}${K.css}${R.css}${F.css}`;
export const script = [R.js];
export const finir = (S) => { for (const k of Object.keys(S)) if (/^(prototype|seul|cles|arret|preuves)-\d$/.test(k)) delete S[k]; };
