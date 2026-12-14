// Waimia · Co-location DS (Wave #38, T5) · module `data-table` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/data-table/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/data-table/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'data-table' as const,
  schema,
  Component,
};
