import { PLAN } from './plans15.mjs';
import { ouvre } from './demonstration16-ouverture.mjs';
import { difference, cssVerre, jsVerre } from './demonstration16-verre.mjs';
import { test, cocher, cssTest, jsTest } from './demonstration16-test.mjs';
import { trouve, cssTrouve } from './demonstration16-trouve.mjs';
import { soir, cssSoir, jsSoir } from './demonstration16-soir.mjs';
import { mesures, cssMesures, jsMesures } from './demonstration16-preuves.mjs';
import { prix, etapes, ia, tiroirs, place, cssFin } from './demonstration16-fin.mjs';
import { verresEssai, cssAvant } from './demonstration16-avant.mjs';
export { ouvre, place };

const P = (...t) => ({ prose: t.flat(9).filter(Boolean).map((p) => ({ p })) }), une = (bloc) => ({ id, h2, fond, forme, scene, intro, ...s }) => [P(intro), { bloc, ...s }], OBJETS = ['telephone', 'loupe', 'fichier'];
PLAN.demonstration = {
  difference: (s) => [P(s.intro), { bloc: 'plateau', invitation: s.geste.invitation, defaut: s.geste.defaut, liste: s.geste.choix.map((c, i) => ({ t: c.nom, objet: OBJETS[i], lignes: [[s.geste.etiquettes[0], c.tire], [s.geste.etiquettes[1], c.arret]] })), rate: s.rate, equipe: s.equipe }],
  trouve: une('montee'), ia: une('franc'), test: une('examen'), mesures: une('appareil'), prix: une('etiquettes'),
  suites: (s) => [{ entiere: 1, id: s.id, bloc: 'suite', h2: s.h2, portes: s.portes }],
};
export const propres = {
  difference: { fond: 'nuit', rend: difference, h: difference.h, visuel: 1, si: (s) => s.bloc === 'plateau' }, 'bloc:plateau': { fond: 'nuit', rend: difference, h: difference.h, visuel: 1 }, trouve: { fond: 'pale', rend: trouve, h: trouve.h, visuel: 1 }, ia: { fond: ['sites', 'jour'], rend: ia, h: ia.h, visuel: 1 }, test: { fond: 'pale', rend: test, h: test.h, visuel: 1 }, 'bloc:cocher': { fond: 'pale', rend: cocher, h: cocher.h, visuel: 1 }, mesures: { fond: 'pale', rend: mesures, h: mesures.h, visuel: 1 }, prix: { fond: ['sites', 'jour'], rend: prix, h: prix.h, visuel: 1 }, 'bloc:etapes': { fond: 'papier', rend: etapes, h: etapes.h, visuel: 1 },
};
export function finir(S) { verresEssai(S); tiroirs(S); soir(S); }
export const css = [cssVerre, cssTrouve, cssTest, cssMesures, cssFin, cssAvant, cssSoir].join('\n');
export const script = [jsVerre, jsTest, jsMesures, jsSoir];
