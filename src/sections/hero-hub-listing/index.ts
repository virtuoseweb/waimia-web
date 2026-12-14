// Waimia · Co-location DS (Wave #38, T5) · module `hero-hub-listing` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-hub-listing/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-hub-listing/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-hub-listing' as const,
  schema,
  Component,
};
