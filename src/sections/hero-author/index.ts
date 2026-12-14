// Waimia · Co-location DS (Wave #38, T5) · module `hero-author` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-author/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-author/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-author' as const,
  schema,
  Component,
};
