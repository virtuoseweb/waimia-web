// Waimia · Co-location DS · module `project-estimator` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/project-estimator/schema';
import { demo } from './demo';
import { meta } from './meta';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/project-estimator/schema';
export { demo } from './demo';
export { meta } from './meta';
export { default as Component } from './Component.astro';

export default {
  id: 'project-estimator' as const,
  schema,
  demo,
  meta,
  Component,
};
