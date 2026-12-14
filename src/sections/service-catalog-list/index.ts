// Waimia · Co-location DS (Wave #38, T5) · module `service-catalog-list` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/service-catalog-list/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/service-catalog-list/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'service-catalog-list' as const,
  schema,
  Component,
};
