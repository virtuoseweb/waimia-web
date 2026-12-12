// Waimia · Co-location DS (Wave #38, T5) · module `feature-comparison-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/feature-comparison-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/feature-comparison-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'feature-comparison-grid' as const,
  schema,
  Component,
};
