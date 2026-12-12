// Waimia · Co-location DS · module `method-diagram-list` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/method-diagram-list/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/method-diagram-list/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'method-diagram-list' as const,
  schema,
  Component,
};
