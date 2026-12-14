// Waimia · Co-location DS · module `hero-manifesto` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/hero-manifesto/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-manifesto/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-manifesto' as const,
  schema,
  Component,
};
