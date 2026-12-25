import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/billet15-modele.mjs';
const { titre, sections, css } = await monter('billet', { sans: !!process.env.SANS });
ecrire({ modele: 'billet', version: 13, nom: 'Billet', titre, classe: 'bi', sections, css });
