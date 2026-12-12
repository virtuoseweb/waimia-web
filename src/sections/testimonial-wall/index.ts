// Waimia · Co-location DS (Wave #38) · module `testimonial-wall` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/testimonial-wall/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/testimonial-wall/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'testimonial-wall' as const,
  schema,
  Component,
};
