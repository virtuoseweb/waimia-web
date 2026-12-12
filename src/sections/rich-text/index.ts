// Waimia · Co-location DS (#39) · module `rich-text` · point d'agrégation.
// Réunit le schema et le composant de rendu en un default unique,
// contrat attendu par scripts/gen-section-aggregate.mjs (`{ id, schema, Component }`).

import { schema } from '@waimia/ds-kernel/sections/rich-text/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/rich-text/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'rich-text' as const,
  schema,
  Component,
};
