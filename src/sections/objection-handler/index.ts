// Waimia · Co-location DS (Wave #38, T5) · module `objection-handler` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/objection-handler/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/objection-handler/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'objection-handler' as const,
  schema,
  Component,
};
