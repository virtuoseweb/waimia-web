// Waimia · Co-location DS (Wave #38) · module `site-showcase` · point d'agregation.
// Reunit le schema et le composant de rendu en un default unique,
// contrat attendu par scripts/gen-section-aggregate.mjs (`{ id, schema, Component }`).

import { schema } from '@waimia/ds-kernel/sections/site-showcase/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/site-showcase/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'site-showcase' as const,
  schema,
  Component,
};
