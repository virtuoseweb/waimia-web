// Waimia · Co-location DS (Wave #38, T5) · module `services-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/services-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/services-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'services-grid' as const,
  schema,
  Component,
};
