// Waimia · Co-location DS (Wave #38, T5) · module `hero-essay` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-essay/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-essay/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-essay' as const,
  schema,
  Component,
};
