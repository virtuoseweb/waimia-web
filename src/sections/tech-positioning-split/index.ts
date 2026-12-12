// Waimia · Co-location DS (Wave #38, T5) · module `tech-positioning-split` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/tech-positioning-split/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/tech-positioning-split/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'tech-positioning-split' as const,
  schema,
  Component,
};
