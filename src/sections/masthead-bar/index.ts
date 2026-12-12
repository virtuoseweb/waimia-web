// Waimia · Co-location DS (Wave #38, T5) · module `masthead-bar` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/masthead-bar/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/masthead-bar/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'masthead-bar' as const,
  schema,
  Component,
};
