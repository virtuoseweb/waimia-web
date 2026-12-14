// Waimia · Co-location DS · module `prose-aside` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/prose-aside/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/prose-aside/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'prose-aside' as const,
  schema,
  Component,
};
