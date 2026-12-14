// @waimia/ds-kernel · barrel public.
// Contrat de section pur (schemas Zod de chaque type + union discriminée + _shared) et
// templates-as-data. 0 dependance vers les composants de rendu.
// Les sous-chemins restent disponibles (`@waimia/ds-kernel/schemas/...`,
// `@waimia/ds-kernel/sections/<type>/schema`, `@waimia/ds-kernel/templates`)
// pour les imports cibles, mais l'API courante passe par ce barrel.

export * from './schemas/sections';
