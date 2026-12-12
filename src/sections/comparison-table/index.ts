// Waimia · Co-location DS (Wave #38, T5) · module `comparison-table` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/comparison-table/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/comparison-table/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'comparison-table' as const,
  schema,
  Component,
};
