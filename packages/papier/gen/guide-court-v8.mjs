// guide-court-v8.mjs : le modèle de guide de guide-v8, rempli avec textes/guide-court.mjs (« Claude Desktop »). Rien n'est dessiné ici.
import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/guide15-modele.mjs';
const { titre, sections, css } = await monter('guide-court');
ecrire({ modele: 'guide-court', version: 8, nom: 'GuideCourt', titre, classe: 'bi gu', sections, css });
