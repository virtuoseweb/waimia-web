// Waimia · Co-location DS (Wave #38, T5) · module `pain-severity-list` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/pain-severity-list/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/pain-severity-list/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'pain-severity-list' as const,
  schema,
  Component,
};
