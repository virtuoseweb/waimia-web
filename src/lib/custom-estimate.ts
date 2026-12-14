// Calcul de l'estimation « Estimer mon projet » du sur mesure.
// Source des heures et des prix : src/data/pricing.ts (CUSTOM_ESTIMATE_QUESTIONS, HOURLY_RATE_EUR,
// SCOPING_SPRINT_EUR). Aucun montant ici : prix = heures × taux horaire, avec deux planchers lus dans pricing.ts (pilote, MVP). Fonction pure, utilisée
// par le rendu serveur (fourchette par défaut) et par l'île du navigateur (même code des deux côtés).

import {
  CUSTOM_ESTIMATE_QUESTIONS,
  HOURLY_RATE_EUR,
  PILOT_FLOOR_EUR,
  SCOPING_SPRINT_EUR,
  WEB_PRICING_EUR,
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
  let isMvp = false;
  for (const q of CUSTOM_ESTIMATE_QUESTIONS) {
    const option = q.options.find((o) => o.id === answers[q.id]);
    if (!option) throw new Error(`réponse inconnue pour « ${q.id} » : ${String(answers[q.id])}`);
    if (q.id === 'type' && option.id === 'mvp-saas') isMvp = true;
    min += option.hours.min;
    max += option.hours.max;
  }
  // Plancher du pilote ; un MVP SaaS ne descend pas sous la grille unique du MVP.
  const floor = isMvp ? Math.max(PILOT_FLOOR_EUR, WEB_PRICING_EUR.app.mvp) : PILOT_FLOOR_EUR;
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

/** « 2 772 à 5 940 € HT » (fr) ou « €2,772 to €5,940 excl. VAT » (en). */
export function formatPriceRange(range: { min: number; max: number }, lang: 'fr' | 'en'): string {
  if (lang === 'fr') return `${formatEur(range.min)} à ${formatEur(range.max)} HT`;
  return `${formatEurEn(range.min)} to ${formatEurEn(range.max)} excl. VAT`;
}
