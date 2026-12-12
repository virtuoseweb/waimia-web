// Waimia · Co-location DS · module `numbered-layer-list` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/numbered-layer-list/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/numbered-layer-list/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'numbered-layer-list' as const,
  schema,
  Component,
};
