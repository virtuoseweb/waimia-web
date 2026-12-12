// Waimia · Co-location DS (Wave #38, T5) · module `media-block` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/media-block/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/media-block/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'media-block' as const,
  schema,
  Component,
};
