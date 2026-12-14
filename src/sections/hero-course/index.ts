// Waimia · Co-location DS (Wave #38, T5) · module `hero-course` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-course/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-course/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-course' as const,
  schema,
  Component,
};
