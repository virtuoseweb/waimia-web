// Waimia · Co-location DS (Wave #38, T5) · module `hero-problem-index` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-problem-index/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-problem-index/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-problem-index' as const,
  schema,
  Component,
};
