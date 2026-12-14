// Waimia · Co-location DS (Wave #38, T5) · module `hero-form-inline` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-form-inline/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-form-inline/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-form-inline' as const,
  schema,
  Component,
};
