// Waimia · Co-location DS (Wave #38, T5) · module `contact-form` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/contact-form/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/contact-form/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'contact-form' as const,
  schema,
  Component,
};
