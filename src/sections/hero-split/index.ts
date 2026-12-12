// Waimia · Co-location DS (Wave #38, T5) · module `hero-split` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-split/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-split/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-split' as const,
  schema,
  Component,
};
