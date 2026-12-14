// Waimia · Co-location DS (Wave #38, T5) · module `hero-editorial-masthead` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-editorial-masthead/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-editorial-masthead/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-editorial-masthead' as const,
  schema,
  Component,
};
