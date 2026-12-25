// actualite-long-v7.mjs : une actualité servie, longue de 2 650 mots, sept parties et trois tableaux, montée par le modèle sans un trait de dessin en plus. Contenu : textes/actualite-long.mjs, importé mot pour mot.
import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/actualite15-modele.mjs';
const { titre, sections, css } = await monter('actualite-long');
ecrire({ modele: 'actualite-long', version: 7, nom: 'ActualiteLong', titre, classe: 'bi gu jn', sections, css });
