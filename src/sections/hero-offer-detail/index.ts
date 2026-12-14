// Waimia · Co-location DS (Wave #38, T5) · module `hero-offer-detail` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-offer-detail/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-offer-detail/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-offer-detail' as const,
  schema,
  Component,
};
