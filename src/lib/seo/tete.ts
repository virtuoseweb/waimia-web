// Ce que la tête d'une page affiche, calculé au même endroit pour les deux enveloppes
// (layouts/Base.astro et layouts/Papier.astro) : titre, canonique, robots, image des réseaux, JSON-LD.
// Le rendu est dans components/seo/Tete.astro.
import { SITE } from '../../site.config';
import { langFromPath, type Lang } from '../i18n';
import { isInternalPath } from './internal-tools.mjs';
import { lastmodFor } from './lastmod.mjs';
import { finalizePageSchema } from './page-schema';

type BlocLd = Record<string, unknown>;

export interface TeteProps {
  title: string;
  description: string;
  /** Bloc(s) JSON-LD spécifiques à la page (Service / Article / FAQ…). Organization+WebSite sont auto-injectés. */
  jsonLd?: BlocLd | BlocLd[];
  /** Bloc(s) JSON-LD additionnels injectés par un template parent sans écraser jsonLd. */
  additionalJsonLd?: BlocLd | BlocLd[];
  /** OG image absolue */
  ogImage?: string;
  /** Pas d'index (pages WIP) */
  noindex?: boolean;
  /** Override canonical (sinon dérivé du chemin) */
  canonical?: string;
  /** Couleur thème navigateur */
  themeColor?: string;
  /** Type OG (og:type). Défaut 'website' ; utiliser 'article' pour les pages de contenu éditorial. */
  ogType?: 'website' | 'article';
}

export interface Tete {
  lang: Lang;
  /** Chemin de la page, sans slash final (sauf l'accueil). */
  pagePath: string;
  canonicalUrl: string;
  robotsNoindex: boolean;
  pageTitle: string;
  description: string;
  /** Adresse du miroir markdown, null si la page n'en a pas. */
  markdownHref: string | null;
  ogImage: string;
  ogType: 'website' | 'article';
  themeColor: string;
  /** Date réelle de dernière modification du contenu, null si inconnue. */
  lastmod: string | null;
  jsonLd: BlocLd[];
}

// Règle unique du <title> : le suffixe « · Waimia » (écrit dans title_fr de nombreuses
// pages) saute quand le titre complet dépasse 60 caractères. Jamais de second suffixe,
// jamais de troncature. Même valeur pour og:title et twitter:title.
const TITLE_SUFFIX_RE = /[\s\u00A0\u202F]· Waimia$/;
const TITLE_MAX = 60;

// Miroir markdown (.md) : mêmes pages que l'intégration llms-md-pages (indexables, hors surfaces
// internes, hors 404/admin/api/bienvenue/lp). Lien émis seulement si la page est indexable.
const MD_EXCLUDED_PREFIXES = ['/admin', '/api', '/bienvenue', '/lp'];

const liste = (blocs?: BlocLd | BlocLd[]): BlocLd[] => (blocs ? (Array.isArray(blocs) ? blocs : [blocs]) : []);

/** Ce que l'image de partage annonce au-dessus du titre : la nature de la page. */
const OG_KICKER: ReadonlyArray<readonly [prefixe: string, mots: string]> = [
  ['/blog/', 'Article'],
  ['/ressources/guides/', 'Guide'],
  ['/ressources/comparatifs/', 'Comparatif'],
  ['/ressources/outils/', 'Ressource gratuite'],
  ['/ressources/diagnostics/', 'Diagnostic gratuit'],
  ['/formations', 'Formation'],
  ['/cas-clients/', 'Cas client'],
];

export function teteDe(props: TeteProps, pathname: string): Tete {
  const { title, description, ogImage, noindex = false, canonical, themeColor = SITE.themeColor, ogType = 'website' } = props;
  const lang = langFromPath(pathname);
  // Une seule forme d'URL : sans slash final (sauf l'accueil), quel que soit le chemin
  // réellement demandé (`/x/` en dev ou derrière un proxy).
  const pagePath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  const canonicalUrl = canonical ?? `${SITE.url}${pagePath}`;
  // Staging non-indexable : forcé sur les projets Vercel de preview (env PUBLIC_STAGING_NOINDEX=1), inactif sur waimia.com.
  const robotsNoindex = noindex || import.meta.env.PUBLIC_STAGING_NOINDEX === '1';

  const suffixMatch = TITLE_SUFFIX_RE.exec(title);
  const pageTitle = suffixMatch && [...title].length > TITLE_MAX ? title.slice(0, suffixMatch.index) : title;

  const hasMarkdownMirror =
    !robotsNoindex &&
    !isInternalPath(pagePath) &&
    pagePath !== '/404' &&
    !MD_EXCLUDED_PREFIXES.some((prefix) => pagePath === prefix || pagePath.startsWith(`${prefix}/`));

  // T1.6b · OG image dynamique via /api/og.png si pas d'image fournie (la route borne les longueurs).
  // `v` : à augmenter quand le dessin change. Réseaux sociaux et navigateurs gardent l'image par adresse,
  // et celle d'avant le 23/12/2026, sans aucun texte, était servie pour un an.
  const ogTitle = encodeURIComponent(title.split('·')[0].trim());
  const ogKicker = encodeURIComponent(lang === 'fr' ? (OG_KICKER.find(([prefixe]) => pagePath.startsWith(prefixe))?.[1] ?? 'Agence IA pour PME') : 'AI agency for SMEs');
  const finalOgImage = ogImage ?? `${SITE.url}/api/og.png?title=${ogTitle}&kicker=${ogKicker}&v=3`;

  // Lecture disque au build uniquement, d'où le garde-fou pour un éventuel rendu serverless.
  let lastmod: string | null = null;
  try {
    lastmod = lastmodFor(pagePath);
  } catch {
    lastmod = null;
  }

  return {
    lang,
    pagePath,
    canonicalUrl,
    robotsNoindex,
    pageTitle,
    description,
    markdownHref: hasMarkdownMirror ? (pagePath === '/' ? '/index.md' : `${pagePath}.md`) : null,
    ogImage: finalOgImage,
    ogType,
    themeColor,
    lastmod,
    // JSON-LD final : Organization + WebSite + blocs de la page, complétés et dédoublonnés.
    jsonLd: finalizePageSchema([...liste(props.jsonLd), ...liste(props.additionalJsonLd)], {
      pathname: pagePath,
      canonicalUrl,
      lang,
      ogImage: finalOgImage,
      lastmod,
    }),
  };
}
