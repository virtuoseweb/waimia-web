// Waimia · Co-location DS (Wave #38, T5) · module `hero-summary-rail` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-summary-rail/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-summary-rail/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-summary-rail' as const,
  schema,
  Component,
};
