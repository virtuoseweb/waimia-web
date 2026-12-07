// Intentions de lecture des billets : liste unique, lue par le schéma de contenu
// (src/content.config.ts) et par le choix des CTA (src/lib/cta-intent.ts).
export const CTA_INTENTS = ['formation', 'prestataire', 'outil', 'comprendre', 'projet-dev', 'n8n'] as const;
export type CtaIntent = (typeof CTA_INTENTS)[number];
