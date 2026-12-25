import { SIMON, cssCoul, cssGens, cssPhrase, cssVerdict } from './modeles-ia15-outils.mjs';
import { ouvre, cssOuverture } from './modeles-ia15-ouverture.mjs'; import { consigne, cssGeste } from './modeles-ia15-geste.mjs';
import { texte, imageS, cssUsages } from './modeles-ia15-usages.mjs'; import { video, voix, cssEcrans } from './modeles-ia15-ecrans.mjs';
import { verifier, brancher, cloture, banc, cssFin } from './modeles-ia15-fin.mjs'; import { cssMouvement } from './modeles-ia15-mouvement.mjs';
export { ouvre };
const rien = (fond) => ({ fond, rend: () => '', h: [0, 0], visuel: 0 });
export const propres = {
  consigne: { fond: 'nuit', rend: consigne, h: [1300, 1000], visuel: 1 },
  texte: { fond: 'papier', rend: () => texte(), h: [2300, 1500], visuel: 1 }, 'texte-2': rien('papier'),
  image: { fond: 'pale', rend: () => imageS(), h: [1900, 1500], visuel: 1 }, 'image-2': rien('pale'),
  video: { fond: 'papier', rend: () => video(), h: [2200, 1500], visuel: 1 }, 'video-2': rien('papier'),
  voix: { fond: 'nuit', rend: () => voix(), h: [1900, 1300], visuel: 1 },
  verifier: { fond: 'pale', rend: () => verifier(), h: [1500, 1000], visuel: 1 }, 'verifier-2': rien('pale'),
  brancher: { fond: 'papier', rend: () => brancher(), h: [1200, 900], visuel: 1 },
  cloture: cloture(),
};
export const place = ({ ou }) => (ou === 'questions' ? banc : '');
export const finir = (sections) => { for (const k of Object.keys(sections)) if (k === 'voix-2' || /^(texte|image|video|verifier)-2$/.test(k)) delete sections[k]; else sections[k] = sections[k].replace('alt="Simon Beros, ingénieur en systèmes IA"', `alt="${SIMON}"`).replace(/(<p class="qui"><img [^>]*alt=")Simon Beros"/, `$1${SIMON}"`); };
export const css = [cssCoul, cssGens, cssPhrase, cssVerdict, cssOuverture, cssGeste, cssUsages, cssEcrans, cssFin, cssMouvement].join('\n');
