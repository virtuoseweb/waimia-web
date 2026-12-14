// Waimia · Co-location DS · module `signed-writing-list` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/signed-writing-list/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/signed-writing-list/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'signed-writing-list' as const,
  schema,
  Component,
};
