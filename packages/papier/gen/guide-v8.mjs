import { ecrire } from '../kit-v15/page.mjs'; import { monter } from './scenes/guide15-modele.mjs'; import { adapte } from './scenes/guide-factures.mjs'; import { FORMES_F, COTES_F, cssFactures15 } from './scenes/guide15-factures.mjs';
const { titre, sections, css } = await monter('guide', { adapte: adapte('2026-12-22', 2), formes: FORMES_F, cotesDe: COTES_F, plus: cssFactures15 });
ecrire({ modele: 'guide', version: 8, nom: 'Guide', titre, classe: 'bi gu', sections, css });
