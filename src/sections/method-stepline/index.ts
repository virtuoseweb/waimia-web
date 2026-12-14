// Waimia · Co-location DS (Wave #38, T5) · module `method-stepline` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/method-stepline/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/method-stepline/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'method-stepline' as const,
  schema,
  Component,
};
