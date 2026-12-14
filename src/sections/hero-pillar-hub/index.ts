// Waimia · Co-location DS (Wave #38, T5) · module `hero-pillar-hub` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-pillar-hub/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-pillar-hub/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-pillar-hub' as const,
  schema,
  Component,
};
