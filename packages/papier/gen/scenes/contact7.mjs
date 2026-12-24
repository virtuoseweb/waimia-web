import { ecrire } from '../../kit-v15/page.mjs'; import { entete } from '../../kit-v15/base.mjs'; import { pied } from '../../kit-v15/pied.mjs'; import { textes } from '../../kit-v15/textes.mjs';
import { cssDecor, objetsRdv, objetsMessage } from './contact7-decor.mjs'; import { plateau, cssTable } from './contact7-table.mjs'; import { heros, cssHeros7 } from './contact7-heros.mjs';
import { rdv, cssRdv } from './contact7-rdv.mjs'; import { jsContact } from './contact7-js.mjs'; import { cssPassages7 } from './contact7-passages.mjs';
export const I = { avatar: '/_blob/783a37e1c787f91a04c42ed89d31bd62', simon: '/_blob/bc7dd80439284e33239c66b0a9e32f48', cas: ['/_blob/local-amploi-net', '/_blob/local-balzeo-page'], francenum: '/_blob/local-francenum' };
import { reserve, cssPapier } from '../../kit-v15/papier.mjs'; import { message, cssMessage, rectoMuet, versoMuet } from './contact7-message.mjs'; import { surTable } from './contact7-table.mjs'; import { apres, simon, questions, cssSuite } from './contact7-suite.mjs'; import { cssMobile7 } from './contact7-mobile.mjs';
export async function contact({ modele, ordre, nom, variante = '' }) {
  const T = await textes('contact'), bouton1 = T.questions.boutons[0][0];
  const corps = { rdv: rdv({ ...T.rdv, appel: [bouton1, '#rdv', T.heros.chemins[0][2]] }, I, T.message, { revers: ordre[0] === 'rdv' ? '' : versoMuet() }), message: message(T.message, { variante, revers: ordre[0] === 'message' ? '' : rectoMuet() }) };
  const table = Object.fromEntries(ordre.map((id, i) => [id, (i ? surTable : plateau)({ id, classe: `ct-s-${id}`, corps: corps[id] })]));
  const sections = { hero: `${reserve(['hachure', 'hachureb'])}${entete({ sur: 'clair' })}${heros(T.heros, { ...I, objets: ordre[0] === 'rdv' ? objetsRdv() : objetsMessage() })}`, ...table, apres: apres(T.apres), simon: simon(T.simon, I), questions: questions(T.questions, I, T.heros.qui), pied: pied({ photo: I.avatar }) };
  ecrire({ modele, version: 7, nom, titre: T.page.title, classe: 'ct', feuille: { u: '/contact', t: 'Contact', m: '' }, sections, css: `${cssPapier}${cssDecor}${cssTable}${cssHeros7}${cssRdv}${cssMessage}${cssPassages7}${cssSuite}${cssMobile7}`, script: [jsContact] });
}
