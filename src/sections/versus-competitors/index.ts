// Waimia · Co-location DS (Wave #38, T5) · module `versus-competitors` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/versus-competitors/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/versus-competitors/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'versus-competitors' as const,
  schema,
  Component,
};
