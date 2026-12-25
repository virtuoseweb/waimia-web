// /lp : le meuble entier, vu d'un peu plus loin. Chaque campagne est un tiroir, du bois de sa page ; ce qui pousse dedans attend qu'on l'ouvre.
import { ecrire } from '../kit-v15/page.mjs'; import { monte } from '../kit-v15/moteur.mjs'; import { perdus } from './scenes/adapte15.mjs'; import M from '../textes/index-lp.mjs'; import { ouvre } from './scenes/index-lp-meuble.mjs'; import { cssPots, pots } from './scenes/index-lp-pots.mjs';
const PHOTO = '/_blob/bc7dd80439284e33239c66b0a9e32f48', AVATAR = '/_blob/783a37e1c787f91a04c42ed89d31bd62';
const C = M.sections.find((s) => s.bloc === 'tiroirs'), propres = { systemes: { fond: 'T', h: [0, 0], visuel: 0, rend: () => '' }, 'bloc:chiffres': pots };
const R = monte(structuredClone(M), { ouvre: ouvre(C, M.page.dedans), propres, photo: PHOTO, avatar: AVATAR });
delete R.sections.systemes;
if (process.env.PLAN) { console.table(R.plan); console.log(R.aVoir.join('\n')); }
const [absents] = perdus(M, R.sections, [/\.bloc$/, /\.liste\.\d+\.type$/]);
ecrire({ modele: 'index-lp', version: 1, nom: 'IndexLp', titre: M.page.title, contenu: M, absents, sections: R.sections, css: `${R.css}${cssPots}`, script: R.script, feuille: R.feuille });
