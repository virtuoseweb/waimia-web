// Waimia · Co-location DS (Wave #38, T5) · module `tech-integration-flow` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/tech-integration-flow/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/tech-integration-flow/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'tech-integration-flow' as const,
  schema,
  Component,
};
