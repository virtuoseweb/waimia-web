// Waimia · Co-location DS · module `closing-cta-band` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/closing-cta-band/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/closing-cta-band/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'closing-cta-band' as const,
  schema,
  Component,
};
