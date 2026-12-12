// Waimia · Co-location DS (Wave #38, T5) · module `direct-answer` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/direct-answer/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/direct-answer/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'direct-answer' as const,
  schema,
  Component,
};
