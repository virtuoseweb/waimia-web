// Waimia · Co-location DS (Wave #38, T5) · module `asymmetric-services` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/asymmetric-services/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/asymmetric-services/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'asymmetric-services' as const,
  schema,
  Component,
};
