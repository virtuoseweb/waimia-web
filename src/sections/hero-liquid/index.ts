// Waimia · Co-location DS (Wave #38, T5) · module `hero-liquid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-liquid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-liquid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-liquid' as const,
  schema,
  Component,
};
