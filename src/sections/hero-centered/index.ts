// Waimia · Co-location DS (Wave #38, T5) · module `hero-centered` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-centered/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-centered/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-centered' as const,
  schema,
  Component,
};
