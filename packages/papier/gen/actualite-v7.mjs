import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/actualite15-modele.mjs'; import { adapte, formes, cotesDe, cssTemoin } from './scenes/actualite15-temoin.mjs';
const objets = ['colis', 'micro', 'carnet', 'etoiles', 'livres', 'feuille'], angles = [6, 9, 12, 5, 14, -5], gens = [3, 3, 3, 3, 3, 0], mot = 'IA';
const { titre, sections, css } = await monter('actualite', { adapte: adapte({ objets, angles, gens, source: 'charte-ia-entreprise', mot }), formes, cotesDe, plus: cssTemoin });
ecrire({ modele: 'actualite', version: 7, nom: 'Actualite', titre, classe: 'bi gu jn', sections, css });
