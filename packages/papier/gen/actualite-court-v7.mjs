// actualite-court-v7.mjs : une actualité servie, la plus courte du catalogue, montée par le modèle sans un trait de dessin en plus. Contenu : textes/actualite-court.mjs, importé mot pour mot.
import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/actualite15-modele.mjs';
const { titre, sections, css } = await monter('actualite-court');
ecrire({ modele: 'actualite-court', version: 7, nom: 'ActualiteCourt', titre, classe: 'bi gu jn', sections, css });
