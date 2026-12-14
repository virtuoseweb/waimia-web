// Waimia · Co-location DS (Wave #38, T5) · module `sector-card-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/sector-card-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/sector-card-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'sector-card-grid' as const,
  schema,
  Component,
};
