// Waimia · Co-location DS (Wave #38, T5) · module `pricing-cards` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/pricing-cards/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/pricing-cards/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'pricing-cards' as const,
  schema,
  Component,
};
