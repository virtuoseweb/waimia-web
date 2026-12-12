// Waimia · Co-location DS (Wave #38, T5) · module `testimonial-block` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/testimonial-block/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/testimonial-block/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'testimonial-block' as const,
  schema,
  Component,
};
