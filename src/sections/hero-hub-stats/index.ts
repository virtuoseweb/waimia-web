// Waimia · Co-location DS (Wave #38, T5) · module `hero-hub-stats` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-hub-stats/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-hub-stats/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-hub-stats' as const,
  schema,
  Component,
};
