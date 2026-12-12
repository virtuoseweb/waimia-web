// Waimia · Co-location DS (Wave #38, T5) · module `problems-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/problems-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/problems-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'problems-grid' as const,
  schema,
  Component,
};
