// Waimia · Co-location DS (Wave #38, T5) · module `editorial-split-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/editorial-split-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/editorial-split-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'editorial-split-grid' as const,
  schema,
  Component,
};
