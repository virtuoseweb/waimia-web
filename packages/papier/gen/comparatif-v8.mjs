import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/comparatif15-modele.mjs'; import { adapte as adapteV7, cssVerdict } from './scenes/comparatif-temoin.mjs';
const gagne = { Stockage: [1, 1], "Création d'images": [1], 'Agent permanent, en France': [1], 'Appelé dans vos conversations': [1], 'Connecteur fait pour votre logiciel': [0] };
const temoin = adapteV7({ noms: ['Claude', 'ChatGPT'], gagne }), adapte = (s0) => { const s = temoin(s0); return s.corps ? { ...s, corps: s.corps.map((b) => (b.forme === 'somme' ? { ...b, pareil: 1 } : b)) } : s; };
const { titre, sections, css } = await monter('comparatif', { adapte, plus: cssVerdict.replaceAll('.cq-jeu', '.cq').replaceAll('visibility:visible', 'visibility:visible;position:relative') });
ecrire({ modele: 'comparatif', version: 8, nom: 'Comparatif', titre, classe: 'bi gu cq', sections, css });
