// Waimia · Co-location DS (Wave #38, T5) · module `hero-sector` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-sector/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-sector/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-sector' as const,
  schema,
  Component,
};
