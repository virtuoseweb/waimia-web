// Waimia · Co-location DS (Wave #38, T5) · module `hero-tunnel-step` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-tunnel-step/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-tunnel-step/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-tunnel-step' as const,
  schema,
  Component,
};
