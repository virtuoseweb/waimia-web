// comparatif-court-v8.mjs : le même modèle, avec le contenu en ligne le plus court. Trois noms au lieu de deux. Ce module ne contient aucune phrase et aucune consigne de forme.
import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/comparatif15-modele.mjs';
const { titre, sections, css } = await monter('comparatif-court');
ecrire({ modele: 'comparatif-court', version: 8, nom: 'ComparatifCourt', titre, classe: 'bi gu cq', sections, css });
