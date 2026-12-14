// Waimia · Co-location DS (Wave #38, T5) · module `testimonial-single-spotlight` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/testimonial-single-spotlight/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/testimonial-single-spotlight/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'testimonial-single-spotlight' as const,
  schema,
  Component,
};
