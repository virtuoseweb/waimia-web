import { cssBois } from './manifeste15-bois.mjs'; import { cssGens } from './manifeste15-gens.mjs'; import { heros, cssHeros } from './manifeste15-heros.mjs'; import { constat, phrases, cssPhrases } from './manifeste15-phrases.mjs'; import { erreur, cssErreur } from './manifeste15-erreur.mjs'; import { couche, cssCouche } from './manifeste15-couche.mjs'; import { preuves, cssPreuves } from './manifeste15-preuves.mjs'; import { cloture, cssCloture } from './manifeste15-cloture.mjs'; import { cssMouvement, script as gestes } from './manifeste15-mouvement.mjs';
export const place = () => '';
export const ouvre = Object.assign((m) => ({ heros: heros(m), signets: false, affiche: false }), { h: () => [900, 700] });
export const finir = (S) => { const { heros: h, pied } = S; for (const k of Object.keys(S)) delete S[k]; Object.assign(S, { heros: h, constat: constat(), phrases: phrases(), erreur: erreur(), couche: couche(), preuves: preuves(), cloture: cloture(), pied }); };
export const css = `${cssBois}${cssGens}${cssHeros}${cssPhrases}${cssErreur}${cssCouche}${cssPreuves}${cssCloture}${cssMouvement}`;
export const script = gestes;
