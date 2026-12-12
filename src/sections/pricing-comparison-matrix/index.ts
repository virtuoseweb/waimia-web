// Waimia · Co-location DS (Wave #38, T5) · module `pricing-comparison-matrix` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/pricing-comparison-matrix/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/pricing-comparison-matrix/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'pricing-comparison-matrix' as const,
  schema,
  Component,
};
