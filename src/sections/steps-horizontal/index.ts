// Waimia · Co-location DS (Wave #38, T5) · module `steps-horizontal` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/steps-horizontal/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/steps-horizontal/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'steps-horizontal' as const,
  schema,
  Component,
};
