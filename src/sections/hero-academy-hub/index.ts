// Waimia · Co-location DS (Wave #38, T5) · module `hero-academy-hub` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-academy-hub/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-academy-hub/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-academy-hub' as const,
  schema,
  Component,
};
