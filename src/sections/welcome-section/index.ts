// Waimia · Co-location DS (Wave #38, T5) · module `welcome-section` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/welcome-section/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/welcome-section/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'welcome-section' as const,
  schema,
  Component,
};
