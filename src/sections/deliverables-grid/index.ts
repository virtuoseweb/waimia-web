// Waimia · Co-location DS (Wave #38, T5) · module `deliverables-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/deliverables-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/deliverables-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'deliverables-grid' as const,
  schema,
  Component,
};
