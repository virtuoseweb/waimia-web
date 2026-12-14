// Waimia · Co-location DS (Wave #38, T5) · module `hero-tech-layer` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-tech-layer/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-tech-layer/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-tech-layer' as const,
  schema,
  Component,
};
