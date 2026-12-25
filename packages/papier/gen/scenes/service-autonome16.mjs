import { textes } from '../../kit-v15/textes.mjs'; import { teinte } from '../../kit-v15/teintes.mjs';
import { cssGens } from './service-autonome16-gens.mjs'; import { ouvre as ouverture, jsPince } from './service-autonome16-ouverture.mjs'; import { appel, cssAppel } from './service-autonome16-appel.mjs'; import { cssFiche } from './service-autonome16-fiche.mjs'; import { reprise, cssReprise } from './service-autonome16-reprise.mjs'; import { refus, motifs, limites, cssGeste, jsCorde } from './service-autonome16-geste.mjs'; import { preuve, choisir, cadre, methode, cssSuite } from './service-autonome16-suite.mjs'; import { prix, questions, fin, cssFin, jsPlis } from './service-autonome16-fin.mjs'; import { cssMouvement } from './service-autonome16-mouvement.mjs';
const FINS = /cas à vous passer|l’accord, publie|sous 30|coût et limites|IA pour thérapeute|se paie un projet/g, lie = (x) => x.replace(FINS, (t) => t.replace(/ /g, '&nbsp;'));
const soude = (x) => (typeof x === 'string' ? lie(x).replace(/(\d{1,2}|1er)[ \u00a0](janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)[ \u00a0](\d{4})/g, '$1&nbsp;$2&nbsp;$3').replace(/\bagent IA\b/g, 'agent&nbsp;IA').replace(/\bagent vocal IA\b/g, 'agent&nbsp;vocal&nbsp;IA').replace(/\bvotre accord\b/g, 'votre&nbsp;accord').replace(/\bvous rappelez\b/g, 'vous&nbsp;rappelez').replace(/\bchatbot de service\b/g, 'chatbot de&nbsp;service') : Array.isArray(x) ? x.map(soude) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, soude(v)])) : x);
const T = soude(await textes('service-autonome')), AVATAR = '/_blob/783a37e1c787f91a04c42ed89d31bd62', SIMON = '/_blob/bc7dd80439284e33239c66b0a9e32f48';
export const ouvre = (m) => ({ ...ouverture({ ...m, qui: m.qui.replace('rien à changer', 'rien&nbsp;à&nbsp;changer') }, T.appel.fiche.titre), script: [jsCorde, jsPince, jsPlis] });
const JOUR = ['agents', 'jour'], NUIT = ['agents', 'nuit'], dessine = (fond, h, rend) => ({ fond, h, visuel: 1, rend });
const REPRIS = ['appel-2', 'motifs-2', 'limites-2', 'choisir-2', 'choisir-3', 'cadre-legal-2', 'methode-2'];
export const propres = {
  ...Object.fromEntries(REPRIS.map((k) => [k, { fond: 'papier', h: [0, 0], visuel: 0, rend: () => '' }])),
  appel: dessine('papier', [2461, 4419], () => `<section class="sa-app sa-cut" id="appel" aria-labelledby="t-appel" style="${teinte('agents', 'nuit')}"><div class="sa-suivi">${appel(T.appel)}${reprise(T.appel.repliques.at(-1))}</div>${refus(T.appel.refus)}</section>`),
  motifs: dessine(JOUR, [1140, 1212], () => motifs(T.motifs)),
  limites: dessine('papier', [820, 1025], () => limites(T.limites, T.appel.repliques)),
  preuve: dessine(NUIT, [1239, 1404], () => preuve(T.preuve)),
  choisir: dessine(JOUR, [1283, 1466], () => choisir(T.choisir, AVATAR)),
  'cadre-legal': dessine('pale', [1030, 1198], () => cadre(T['cadre-legal'])),
  methode: dessine(NUIT, [888, 1135], () => methode(T.methode)),
  prix: dessine('papier', [1141, 1243], () => prix(T.prix)),
  questions: dessine('pale', [619, 898], () => questions(T.questions, SIMON)),
  cloture: fin(T.audit),
};
export const finir = (s) => { for (const k of REPRIS) delete s[k]; };
export const css = cssGens + cssAppel + cssFiche + cssReprise + cssGeste + cssSuite + cssFin + cssMouvement;
