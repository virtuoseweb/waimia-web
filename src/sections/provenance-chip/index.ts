// Waimia · Co-location DS · module `provenance-chip` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/provenance-chip/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/provenance-chip/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'provenance-chip' as const,
  schema,
  Component,
};
