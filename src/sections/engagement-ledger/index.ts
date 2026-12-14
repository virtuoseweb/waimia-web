// Waimia · module `engagement-ledger` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/engagement-ledger/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/engagement-ledger/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'engagement-ledger' as const,
  schema,
  Component,
};
