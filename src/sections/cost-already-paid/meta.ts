// Waimia · module `cost-already-paid` · meta.
import type { SectionMeta } from '@waimia/ds-kernel/sections/_shared/types';

export const meta: SectionMeta = {
  category: 'marketing',
  subcategory: 'Stats Sections',
  categorySlug: 'stats-sections',
  family: 'stat-grid',
  intent: ['answer-objections', 'present-pricing'],
  pageRole: ['body', 'conversion'],
  contentMode: 'hybrid',
  effects: ['scroll-reveal'],
  interactions: ['scroll'],
  elements: ['slider', 'kpi-numbers', 'line-art', 'list', 'buttons', 'badge'],
  layoutFacets: ['2-col', 'split'],
  tags: ['cout', 'objection-prix', 'calcul', 'hypotheses', 'curseurs', 'roi', 'abonnements', 'conversion'],
  status: 'stable',
  description_fr: "« Coût de ce que vous payez déjà » (16.10) : le titre pose l'objection prix, un exemple étiqueté calcule côté serveur ce que le prospect paie aujourd'hui (abonnements, heures de ressaisie, questions répétées), cumulé année par année en barres, avec ses hypothèses écrites sous le graphique (étiquette « hypothèse » ou source publique datée, exigée par le schéma). Côté navigateur, 1 à 3 curseurs recalculent ; les barres s'animent, les montants jamais. En face : le prix d'entrée Waimia par jetons `{{prix.*}}`, le CTA audit et un lien vers le calculateur ROI. Fond ink par défaut.",
  description_en: "“What you already pay” (16.10): the heading states the price objection, a labelled example computes server-side what the prospect pays today (subscriptions, retyping hours, repeated questions), added up year by year as bars, with its assumptions written under the chart (an “assumption” label or a dated public source, required by the schema). In the browser, 1 to 3 sliders recalculate; bars animate, amounts never do. Opposite: the Waimia entry price through `{{prix.*}}` tokens, the audit CTA and a link to the ROI calculator. Ink background by default.",
};
