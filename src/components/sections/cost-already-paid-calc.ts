// Waimia · section `cost-already-paid` · calcul PUR, partagé entre le rendu serveur
// (exemple étiqueté) et le script navigateur (curseurs). Aucune dépendance, aucun DOM.
//
// Montant annuel = Σ terme ; terme = multiplier × Π entrées citées. Cumul année par année.
// Échelle du graphique : plafond « rond » au-dessus du cumul final (1, 2, 2,5, 5 × 10^n), pour que
// les barres bougent quand le prospect change ses chiffres (un cumul linéaire rapporté à son
// propre maximum donnerait toujours le même escalier).

export interface CostTerm {
  factors: string[];
  multiplier: number;
}

export interface CostModel {
  terms: CostTerm[];
  years: number;
}

export interface CostResult {
  /** Montant annuel de chaque terme, dans l'ordre de `terms`. */
  termsYear: number[];
  /** Total annuel. */
  year: number;
  /** Cumul à la fin de chaque année (longueur = years). */
  cumulative: number[];
  /** Plafond de l'échelle (≥ dernier cumul). */
  scaleMax: number;
}

export function niceCeil(value: number): number {
  if (!(value > 0)) return 1;
  const exp = Math.floor(Math.log10(value));
  const base = 10 ** exp;
  for (const m of [1, 2, 2.5, 5, 10]) {
    if (value <= m * base) return m * base;
  }
  return 10 * base;
}

export function computeCost(model: CostModel, values: Record<string, number>): CostResult {
  const termsYear = model.terms.map((t) => Math.round(t.factors.reduce((acc, k) => acc * (values[k] ?? 0), t.multiplier)));
  const year = termsYear.reduce((a, b) => a + b, 0);
  const cumulative = Array.from({ length: model.years }, (_, i) => year * (i + 1));
  return { termsYear, year, cumulative, scaleMax: niceCeil(cumulative[cumulative.length - 1] ?? 0) };
}

/** Montant en euros, sans décimale : « 16 300 € » (fr, espaces insécables) ou « €16,300 » (en). */
export function formatCostEur(value: number, lang: 'fr' | 'en'): string {
  const n = Math.round(value);
  if (lang === 'en') return `€${n.toLocaleString('en-US')}`;
  return `${n.toLocaleString('fr-FR').replace(/[  \s]/g, ' ')} €`;
}

/** Nombre simple (curseurs) : « 1 500 » (fr) ou « 1,500 » (en). */
export function formatCostNumber(value: number, lang: 'fr' | 'en'): string {
  return lang === 'en' ? value.toLocaleString('en-US') : value.toLocaleString('fr-FR').replace(/[  \s]/g, ' ');
}
