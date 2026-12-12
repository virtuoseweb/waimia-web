// Waimia · Co-location DS (Wave #38, T5) · module `feature-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/feature-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/feature-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'feature-grid' as const,
  schema,
  Component,
};
