// Waimia · Co-location DS (Wave #38, T5) · module `team-card-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/team-card-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/team-card-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'team-card-grid' as const,
  schema,
  Component,
};
