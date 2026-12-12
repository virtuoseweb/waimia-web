// Waimia · Co-location DS (Wave #38, T5) · module `hero-atlas` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-atlas/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-atlas/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-atlas' as const,
  schema,
  Component,
};
