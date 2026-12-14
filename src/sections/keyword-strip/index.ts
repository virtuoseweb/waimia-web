// Waimia · Co-location DS · module `keyword-strip` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/keyword-strip/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/keyword-strip/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'keyword-strip' as const,
  schema,
  Component,
};
