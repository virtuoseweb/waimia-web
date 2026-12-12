// Waimia · Co-location DS (Wave #38, T5) · module `hero-case-study` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-case-study/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-case-study/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-case-study' as const,
  schema,
  Component,
};
