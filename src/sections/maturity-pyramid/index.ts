// Waimia · Co-location DS (Wave #38, T5) · module `maturity-pyramid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/maturity-pyramid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/maturity-pyramid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'maturity-pyramid' as const,
  schema,
  Component,
};
