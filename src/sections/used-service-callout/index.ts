// Waimia · Co-location DS · module `used-service-callout` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/used-service-callout/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/used-service-callout/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'used-service-callout' as const,
  schema,
  Component,
};
