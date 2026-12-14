// Waimia · Co-location DS (Wave #38, T5) · module `offer-tier-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/offer-tier-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/offer-tier-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'offer-tier-grid' as const,
  schema,
  Component,
};
