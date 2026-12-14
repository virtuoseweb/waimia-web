// Waimia · Co-location DS (Wave #38, T5) · module `booking-embed` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/booking-embed/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/booking-embed/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'booking-embed' as const,
  schema,
  Component,
};
