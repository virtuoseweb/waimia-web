// Calcul de l'estimation « Estimer mon projet » du sur mesure.
// Source des heures et des prix : src/data/pricing.ts (CUSTOM_ESTIMATE_QUESTIONS, HOURLY_RATE_EUR,
// SCOPING_SPRINT_EUR). Aucun montant ici : prix = heures × taux horaire, avec quatre planchers lus dans pricing.ts (pilote, CRM, MVP, système complet). Fonction pure, utilisée
// par le rendu serveur (fourchette par défaut) et par l'île du navigateur (même code des deux côtés).

import {
  CRM_FLOOR_EUR,
  CUSTOM_ESTIMATE_QUESTIONS,
  HOURLY_RATE_EUR,
  PILOT_FLOOR_EUR,
  SCOPING_SPRINT_EUR,
  WEB_PRICING_EUR,
  tierById,
  formatEur,
  formatEurEn,
  type EstimateQuestionId,
} from '../data/pricing';

export type EstimateAnswers = Record<EstimateQuestionId, string>;

export interface CustomEstimate {
  hours: { min: number; max: number };
  /** Réalisation : heures × taux horaire, en euros HT. */
  build: { min: number; max: number };
  /** Sprint de cadrage, prix fixe en euros HT (déduit du projet signé sous 30 jours). */
  sprint: number;
  /** Taux horaire en euros HT. */
  rate: number;
}

/** Réponses de la fourchette par défaut : la première réponse retenue de chaque question. */
export function defaultAnswers(): EstimateAnswers {
  return Object.fromEntries(CUSTOM_ESTIMATE_QUESTIONS.map((q) => [q.id, q.defaultId])) as EstimateAnswers;
}

/** Fourchette d'heures puis de prix pour un jeu de réponses. Réponse inconnue : erreur. */
export function customEstimate(answers: EstimateAnswers): CustomEstimate {
  let min = 0;
  let max = 0;
  let floor: number = PILOT_FLOOR_EUR;
  for (const q of CUSTOM_ESTIMATE_QUESTIONS) {
    const option = q.options.find((o) => o.id === answers[q.id]);
    if (!option) throw new Error(`réponse inconnue pour « ${q.id} » : ${String(answers[q.id])}`);
    // Chaque type part du prix annoncé ailleurs : le MVP de la grille unique, un CRM de son prix de départ, un ERP ou un système complet du dernier palier.
    if (q.id === 'type' && option.id === 'mvp-saas') floor = Math.max(floor, WEB_PRICING_EUR.app.mvp);
    if (q.id === 'type' && option.id === 'crm') floor = Math.max(floor, CRM_FLOOR_EUR);
    if (q.id === 'type' && option.id === 'back-office') floor = Math.max(floor, tierById('systeme').price as number);
    min += option.hours.min;
    max += option.hours.max;
  }
  return {
    hours: { min, max },
    build: { min: Math.max(min * HOURLY_RATE_EUR, floor), max: Math.max(max * HOURLY_RATE_EUR, floor) },
    sprint: SCOPING_SPRINT_EUR,
    rate: HOURLY_RATE_EUR,
  };
}

/** « 28 à 60 h » (fr) ou « 28 to 60 h » (en), espaces insécables. */
export function formatHoursRange(range: { min: number; max: number }, lang: 'fr' | 'en'): string {
  const word = lang === 'fr' ? 'à' : 'to';
  return `${range.min} ${word} ${range.max} h`;
}

/** « 2 800 € à 5 900 € HT » (fr) ou « €2,800 to €5,900 excl. VAT » (en). */
export function formatPriceRange(range: { min: number; max: number }, lang: 'fr' | 'en'): string {
  // Une estimation se dit à la centaine : à l'euro près, elle passerait pour un devis.
  const rond = (n: number) => Math.round(n / 100) * 100;
  if (lang === 'fr') return `${formatEur(rond(range.min))} à ${formatEur(rond(range.max))} HT`;
  return `${formatEurEn(rond(range.min))} to ${formatEurEn(rond(range.max))} excl. VAT`;
}
