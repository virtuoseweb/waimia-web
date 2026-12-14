// Waimia · Co-location DS (Wave #38, T5) · module `testimonial-metrics` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/testimonial-metrics/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/testimonial-metrics/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'testimonial-metrics' as const,
  schema,
  Component,
};
