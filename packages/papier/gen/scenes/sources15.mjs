import { cssFil } from './sources15-fil.mjs'; import { cssObjets } from './sources15-objets.mjs'; import { cssGens } from './sources15-gens.mjs';
import * as O from './sources15-ouverture.mjs'; import * as Q from './sources15-etiquettes.mjs'; import * as S from './sources15-suivre.mjs'; import * as F from './sources15-suite.mjs';
export { script } from './sources15-js.mjs';
export const ouvre = O.ouvre;
const une = (fond, rend, h) => ({ fond, rend, h, visuel: 1 });
export const propres = { etiquettes: une('papier', Q.etiquettes, [3210, 1461]), suivre: une('pale', S.suivre, [2098, 3629]), etudes: une('nuit', F.etudes, [2299, 1424]), regles: une('papier', F.regles, [1795, 1007]), erreur: une('pale', F.erreur, [716, 831]) };
export const place = () => '';
export const css = `${cssFil}${cssObjets}${cssGens}${O.css}${Q.css}${S.css}${F.css}`;
export const finir = (S) => { for (const k of ['suite', 'voisines']) delete S[k]; };
