// Waimia · Co-location DS · module `curriculum-timeline` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/curriculum-timeline/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/curriculum-timeline/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'curriculum-timeline' as const,
  schema,
  Component,
};
