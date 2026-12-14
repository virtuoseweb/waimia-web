// Waimia · Co-location DS (Wave #38, T5) · module `case-card-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/case-card-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/case-card-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'case-card-grid' as const,
  schema,
  Component,
};
