// Waimia · Co-location DS (Wave #38, T5) · module `hero-hub-masthead` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-hub-masthead/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-hub-masthead/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-hub-masthead' as const,
  schema,
  Component,
};
