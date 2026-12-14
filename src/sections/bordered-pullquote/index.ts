// Waimia · Co-location DS · module `bordered-pullquote` · point d'agregation.
// Contrat attendu par scripts/gen-section-aggregate.mjs : { id, schema, Component }.
import { schema } from '@waimia/ds-kernel/sections/bordered-pullquote/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/bordered-pullquote/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'bordered-pullquote' as const,
  schema,
  Component,
};
