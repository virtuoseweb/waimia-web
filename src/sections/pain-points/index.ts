// Waimia · Co-location DS (Wave #38, T5) · module `pain-points` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/pain-points/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/pain-points/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'pain-points' as const,
  schema,
  Component,
};
