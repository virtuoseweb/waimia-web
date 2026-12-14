// Waimia · Co-location DS (Wave #38, T5) · module `architecture-diagram` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/architecture-diagram/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/architecture-diagram/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'architecture-diagram' as const,
  schema,
  Component,
};
