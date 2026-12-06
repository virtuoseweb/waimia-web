// Appel de 15 minutes · CTA de tête des articles, guides, comparatifs et diagnostics.
//
// Source unique du lien (`SITE.cal.quick`), de la promesse par défaut et de la règle de pose.
// L'audit de 45 minutes (src/data/conversion.ts) reste le CTA de l'accueil, des pages de service
// et de /contact : ce module ne le touche pas, il le remplace seulement dans le hero des pages
// éditoriales (R2 du pack SEO/GEO, tâche S94).
//
// Promesse : « 15 min avec Simon pour savoir par où commencer sur <sujet du silo> », sans prix,
// sans chiffre ni résultat promis. Une page peut la remplacer par `callPromise_fr` / `_en`
// (champ optionnel de baseFields, src/content.config.ts). Sans silo : « ce sujet ».
//
// Le clic sur ce lien est déjà compté en `cta_rdv` (écouteur délégué de Base.astro, motif
// `cal.com/`). La provenance du lead n'est transmise à Cal que par l'embed (CalEmbedReact) :
// un lien simple n'a pas ce mécanisme, voir le suivi nommé du rapport S94.

import { SITE } from '../site.config';
import { AUDIT_BOOKING_HREF } from '../data/conversion';
import { SILOS, type Silo } from '../data/taxonomies';

/** Lien de réservation de l'appel de 15 minutes (compte distinct de l'audit : `15min` y est gratuit). */
export const QUICK_CALL_HREF = `https://cal.com/${SITE.cal.quick.username}/${SITE.cal.quick.event}`;

/** U+00A0 : « 15 min » ne se coupe pas en fin de ligne. */
const NBSP = ' ';

const DEFAULT_TOPIC = { fr: 'ce sujet', en: 'this topic' } as const;

export interface QuickCallOptions {
  /** Clé de silo (`category` de la page). Absente ou inconnue : « ce sujet ». */
  silo?: string;
  /** Promesse propre à la page (champs `callPromise_fr` / `callPromise_en`). */
  override?: { fr?: string; en?: string };
}

export interface QuickCallCta {
  label_fr: string;
  label_en: string;
  href: string;
  variant: 'primary';
}

/** Libellé du bouton, une langue : l'override de la page prime, sinon la promesse du silo. */
export function quickCallLabel(lang: 'fr' | 'en', { silo, override }: QuickCallOptions = {}): string {
  const custom = override?.[lang]?.trim();
  if (custom) return custom;
  const topic = silo && silo in SILOS ? SILOS[silo as Silo].call[lang] : DEFAULT_TOPIC[lang];
  return lang === 'fr'
    ? `15${NBSP}min avec Simon pour savoir par où commencer sur ${topic}`
    : `15${NBSP}min with Simon to find out where to start with ${topic}`;
}

/** CTA complet (forme `ctaSchema` du kernel) : mêmes champs que les CTA de hero en JSON. */
export function quickCallCta(options: QuickCallOptions = {}): QuickCallCta {
  return {
    label_fr: quickCallLabel('fr', options),
    label_en: quickCallLabel('en', options),
    href: QUICK_CALL_HREF,
    variant: 'primary',
  };
}

type HeroLike = { type?: string; cta_primary?: { href?: string } };

/**
 * Hero d'une page de contenu composable : le CTA d'audit de réservation (`AUDIT_BOOKING_HREF`)
 * du `hero-split-media` d'en tête cède la place à l'appel de 15 minutes. Les autres CTA du hero
 * ne bougent pas : lien secondaire (audit, ancre, service), CTA primaire vers un service ou une
 * ancre. Une page dont le hero n'est pas un `hero-split-media` avec un CTA d'audit en primaire
 * est rendue telle quelle (liste dans le rapport S94).
 */
export function withQuickCallHero<T extends HeroLike>(sections: readonly T[], options: QuickCallOptions = {}): T[] {
  const [hero, ...rest] = sections;
  if (!hero || hero.type !== 'hero-split-media' || hero.cta_primary?.href !== AUDIT_BOOKING_HREF) {
    return [...sections];
  }
  return [{ ...hero, cta_primary: quickCallCta(options) }, ...rest];
}
