// /conformite-ia : de la peinture au sol. Une case géante en ouverture, le calendrier comme une route qu'on trace jusqu'à aujourd'hui, les six questions comme six cases à cocher pour de vrai.
import { ecrire } from '../kit-v15/page.mjs'; import { monte } from '../kit-v15/moteur.mjs'; import { perdus } from './scenes/adapte15.mjs'; import M from '../textes/conformite-ia.mjs';
import { cssGens } from './scenes/tarifs16-gens.mjs'; import { cssSol } from './scenes/conformite-sol.mjs'; import { ouvre, cssOuverture } from './scenes/conformite-ouverture.mjs'; import { calendrier, jsCalendrier, cssCalendrier } from './scenes/conformite-calendrier.mjs'; import { niveaux, cssNiveaux } from './scenes/conformite-niveaux.mjs'; import { questions6, cssQuestions6 } from './scenes/conformite-questions.mjs'; import { bibliotheque, jsSuite, cssSuite } from './scenes/conformite-suite.mjs';
const PHOTO = '/_blob/bc7dd80439284e33239c66b0a9e32f48', AVATAR = '/_blob/783a37e1c787f91a04c42ed89d31bd62';
// la date de mise à jour est déjà dans l'ouverture : la clôture ne la répète pas
const R = monte(structuredClone({ ...M, page: { ...M.page, maj: '' } }), { ouvre, propres: { calendrier, categories: niveaux, 'six-questions': questions6, 'meme-sujet': bibliotheque }, photo: PHOTO, avatar: AVATAR });
if (process.env.PLAN) { console.table(R.plan); console.log(R.aVoir.join('\n')); }
const [absents] = perdus(M, R.sections, [/\.(?:bloc|ton|affiche|genre|iso)$/, 'meme-sujet']);
ecrire({ modele: 'conformite-ia', version: 1, nom: 'ConformiteIa', titre: M.page.title, contenu: M, absents, sections: R.sections, css: `${R.css}${cssGens}${cssSol}${cssOuverture}${cssCalendrier}${cssNiveaux}${cssQuestions6}${cssSuite}`, script: [...R.script, jsCalendrier, jsSuite], feuille: R.feuille });
