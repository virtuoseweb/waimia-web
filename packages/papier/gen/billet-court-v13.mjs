// billet-court-v13.mjs : l'article, contenu « billet-court ». Montage : node --import ./bin/base15.mjs gen/billet-court-v13.mjs
import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/billet15-modele.mjs';
const { titre, sections, css } = await monter('billet-court', { sans: !!process.env.SANS });
ecrire({ modele: 'billet-court', version: 13, nom: 'BilletCourt', titre, classe: 'bi', sections, css });
