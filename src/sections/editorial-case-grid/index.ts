// Waimia · Co-location DS · module `editorial-case-grid` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/editorial-case-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/editorial-case-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'editorial-case-grid' as const,
  schema,
  Component,
};
