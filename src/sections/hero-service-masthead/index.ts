// Waimia · Co-location DS (Wave #38, T5) · module `hero-service-masthead` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-service-masthead/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-service-masthead/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-service-masthead' as const,
  schema,
  Component,
};
