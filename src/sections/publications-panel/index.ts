// Waimia · Co-location DS · module `publications-panel` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/publications-panel/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/publications-panel/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'publications-panel' as const,
  schema,
  Component,
};
