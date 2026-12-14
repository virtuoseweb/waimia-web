// Waimia · Co-location DS (Wave #38, T5) · module `hero-home` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-home/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-home/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-home' as const,
  schema,
  Component,
};
