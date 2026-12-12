// Waimia · Co-location DS (Wave #38, T5) · module `hero-landing` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-landing/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-landing/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-landing' as const,
  schema,
  Component,
};
