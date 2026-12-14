// Waimia · Co-location DS (Wave #38, T5) · module `decision-list` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/decision-list/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/decision-list/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'decision-list' as const,
  schema,
  Component,
};
