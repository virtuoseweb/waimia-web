// Waimia · Co-location DS (Wave #38, T5) · module `proof-bar` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/proof-bar/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/proof-bar/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'proof-bar' as const,
  schema,
  Component,
};
