// Waimia · Co-location DS (Wave #38, T5) · module `editorial-table-block` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/editorial-table-block/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/editorial-table-block/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'editorial-table-block' as const,
  schema,
  Component,
};
