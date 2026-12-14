// Waimia · Co-location DS (Wave #38, T5) · module `spec-bar` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/spec-bar/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/spec-bar/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'spec-bar' as const,
  schema,
  Component,
};
