// Waimia · Co-location DS (Wave #38, T5) · module `manifesto-act` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/manifesto-act/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/manifesto-act/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'manifesto-act' as const,
  schema,
  Component,
};
