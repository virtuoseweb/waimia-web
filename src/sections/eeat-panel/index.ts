// Waimia · Co-location DS (Wave #38, T3) · module `eeat-panel` · point d'agrégation.
// Réunit le schema et le composant de rendu en un default unique,
// contrat attendu par scripts/gen-section-aggregate.mjs (`{ id, schema, Component }`).

import { schema } from '@waimia/ds-kernel/sections/eeat-panel/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/eeat-panel/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'eeat-panel' as const,
  schema,
  Component,
};
