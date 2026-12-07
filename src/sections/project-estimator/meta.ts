// Waimia · Co-location DS · module `project-estimator` · meta.
import type { SectionMeta } from '@waimia/ds-kernel/sections/_shared/types';

export const meta: SectionMeta = {
  category: 'marketing',
  subcategory: 'Pricing Sections',
  categorySlug: 'pricing-sections',
  family: 'form-panel',
  intent: ['present-pricing', 'drive-action'],
  pageRole: ['conversion'],
  contentMode: 'instance',
  effects: ['static'],
  interactions: ['click-toggle'],
  elements: ['form', 'buttons'],
  layoutFacets: ['2-col'],
  tags: ['pricing', 'estimate', 'configurator', 'quote', 'conversion'],
  status: 'stable',
  description_fr: 'Mini-configurateur : trois questions donnent une fourchette d’heures puis de prix, tirée de pricing.ts, avec CTA vers l’audit gratuit.',
  description_en: 'Mini configurator: three questions give an hours range, then a price range, read from pricing.ts, with a CTA to the free audit.',
};
