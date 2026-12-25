// comparatif-long-v8.mjs : le même modèle, avec le contenu en ligne le plus long. Ce module ne contient aucune phrase et aucune consigne de forme.
import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/comparatif15-modele.mjs';
const { titre, sections, css } = await monter('comparatif-long');
ecrire({ modele: 'comparatif-long', version: 8, nom: 'ComparatifLong', titre, classe: 'bi gu cq', sections, css });
