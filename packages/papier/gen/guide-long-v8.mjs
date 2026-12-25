// guide-long-v8.mjs : le modèle de guide de guide-v8, rempli avec textes/guide-long.mjs (« Déployer Claude dans votre PME »). Rien n'est dessiné ici.
import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/guide15-modele.mjs';
const { titre, sections, css } = await monter('guide-long');
ecrire({ modele: 'guide-long', version: 8, nom: 'GuideLong', titre, classe: 'bi gu', sections, css });
