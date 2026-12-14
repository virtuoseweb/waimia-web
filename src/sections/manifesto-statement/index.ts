// Waimia · Co-location DS (Wave #38, T5) · module `manifesto-statement` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/manifesto-statement/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/manifesto-statement/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'manifesto-statement' as const,
  schema,
  Component,
};
