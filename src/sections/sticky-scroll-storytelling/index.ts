// Waimia · Co-location DS (#80) · module `sticky-scroll-storytelling` · point d'agrégation.
// Réunit le schema et le composant de rendu en un default unique,
// contrat attendu par scripts/gen-section-aggregate.mjs (`{ id, schema, Component }`).

import { schema } from '@waimia/ds-kernel/sections/sticky-scroll-storytelling/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/sticky-scroll-storytelling/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'sticky-scroll-storytelling' as const,
  schema,
  Component,
};
