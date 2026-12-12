// Waimia · Co-location DS · module `offer-rail` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/offer-rail/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/offer-rail/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'offer-rail' as const,
  schema,
  Component,
};
