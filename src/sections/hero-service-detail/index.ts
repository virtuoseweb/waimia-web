// Waimia · Co-location DS (Wave #38, T5) · module `hero-service-detail` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-service-detail/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-service-detail/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-service-detail' as const,
  schema,
  Component,
};
