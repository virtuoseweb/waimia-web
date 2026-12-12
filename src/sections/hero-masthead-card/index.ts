// Waimia · Co-location DS (Wave #38, T5) · module `hero-masthead-card` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-masthead-card/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-masthead-card/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-masthead-card' as const,
  schema,
  Component,
};
