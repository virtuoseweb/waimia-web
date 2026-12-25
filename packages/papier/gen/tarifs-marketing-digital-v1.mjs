// /tarifs/marketing-digital : la même caisse que /tarifs, murs corail, et cette fois les touches calculent. Puis une planche de coupons par famille, les options, deux tickets d'exemple.
import { ecrire } from '../kit-v15/page.mjs'; import { monte } from '../kit-v15/moteur.mjs'; import { perdus } from './scenes/adapte15.mjs'; import M from '../textes/tarifs-marketing-digital.mjs';
import { ouvre, script, cssCaisse, cssOuverture } from './scenes/digital-caisse.mjs'; import { planche, options, exemples, questions, jsPlanches, cssPlanches } from './scenes/digital-planches.mjs';
const PHOTO = '/_blob/bc7dd80439284e33239c66b0a9e32f48', AVATAR = '/_blob/783a37e1c787f91a04c42ed89d31bd62';
const C = { ...M.sections.find((s) => s.bloc === 'caisse'), email: M.page.email }, PIECES = { planche, options, exemples, questions, caisse: { fond: 'papier', h: [0, 0], visuel: 0, rend: () => '' } };
const propres = Object.fromEntries(M.sections.filter((s) => PIECES[s.bloc]).map((s) => [s.id, PIECES[s.bloc]])), murs = M.sections.filter((s) => ['planche', 'options', 'exemples', 'questions'].includes(s.bloc)).map((s) => s.id);
const R = monte(structuredClone(M), { ouvre: Object.assign(ouvre(C), { h: () => [900, 900] }), propres, photo: PHOTO, avatar: AVATAR, filArbre: [['Accueil', '/'], ['Tarifs', '/tarifs'], ['Marketing digital']] });
delete R.sections.additionnez;
if (process.env.PLAN) { console.table(R.plan); console.log(R.aVoir.join('\n')); }
const [absents] = perdus(M, R.sections, [/\.(?:bloc|ton|affiche|genre|site|modele)$/, /^additionnez\.(?:mots|sites|extras|exemples)/]);
ecrire({ modele: 'tarifs-marketing-digital', version: 1, nom: 'TarifsMarketingDigital', titre: M.page.title, contenu: M, absents, sections: R.sections, css: `${R.css}${cssCaisse(Object.values(R.sections).join(''))}${cssOuverture}${cssPlanches(murs)}`, script: [...R.script, script(C), jsPlanches], feuille: R.feuille });
