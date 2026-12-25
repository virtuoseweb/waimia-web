// billet-long-v13.mjs : l'article, contenu « billet-long ». Montage : node --import ./bin/base15.mjs gen/billet-long-v13.mjs
import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/billet15-modele.mjs';
const { titre, sections, css } = await monter('billet-long', { sans: !!process.env.SANS });
ecrire({ modele: 'billet-long', version: 13, nom: 'BilletLong', titre, classe: 'bi', sections, css });
