/**
 * Schema.org JSON-LD builder centralise pour toutes les collections.
 *
 * Usage dans un loader :
 *   import { buildSchemaForPage } from '../../../lib/seo/schema-builder';
 *   const jsonLd = buildSchemaForPage(entry, 'blog', { lang, url, authorEntry });
 *   // puis pass a <Base jsonLd={jsonLd}>
 */

import { SITE } from '../../site.config';
import founderData from '../../content/authors/simon-beros.json';
import { ENGAGEMENT_OFFERS, TRAINING_PRICE_NOTE, type EngagementPricing } from '../../data/pricing';
import type { PageOffer } from '../../data/page-services';

const SITE_URL = SITE.url;

type Lang = 'fr' | 'en';
type JsonLdObject = Record<string, unknown>;

interface BuildServiceInput {
  name: string;
  description: string;
  provider?: JsonLdObject;
  areaServed?: Array<string | JsonLdObject>;
  serviceType?: string;
  /** Public visé, en clair (ex. « Cabinets d'expertise comptable »). */
  audience?: string;
  /** URL absolue de la page service. */
  url?: string;
  /** Offres déjà construites (`buildPageOffers`, `buildOffer`) : seulement des prix que la page affiche. */
  offers?: JsonLdObject | JsonLdObject[];
  /** Page hub : catalogue des services enfants que la page montre (src/lib/papier-montre.ts → servicesMontres). */
  catalog?: { name: string; services: Array<{ name: string; url: string }> };
}

interface BuildOfferInput {
  name: string;
  price?: string | number;
  priceCurrency?: string;
  priceSpecification?: JsonLdObject;
  availability?: string;
  url?: string;
  /** Offre imbriquée dans un autre nœud (Service.offers) : pas de `@context` propre. */
  nested?: boolean;
}

export interface BuildArticleInput {
  /** `NewsArticle` pour les actualités datées à la minute ; `Article` par défaut. */
  type?: 'Article' | 'NewsArticle';
  headline: string;
  description: string;
  image?: string | string[];
  datePublished: string;
  dateModified?: string;
  author?: string | JsonLdObject;
  mainEntityOfPage?: string | JsonLdObject;
  publisher?: JsonLdObject;
  articleSection?: string;
  keywords?: string[];
  citation?: string[];
}

interface BuildHowToInput {
  name: string;
  steps: Array<string | { name?: string; text: string; url?: string }>;
  description?: string;
}

interface BuildContext {
  lang: Lang;
  url?: string;
  authorEntry?: any;
}

/** URL absolue canonique d'un chemin du site (sans slash final, sauf la racine). */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.split('#')[0].split('?')[0].replace(/\/+$/, '');
  return clean === '' ? `${SITE_URL}/` : `${SITE_URL}${clean.startsWith('/') ? '' : '/'}${clean}`;
}

/**
 * JSON-LD `BreadcrumbList`. SOURCE UNIQUE du fil d'Ariane structuré : les composants
 * `<Breadcrumb>` et `<MastheadRow>` passent par ici.
 *
 * Chaque `ListItem` porte `position`, `name` ET `item` (URL absolue), dernier niveau
 * compris : Google tolère l'absence d'`item` sur le dernier élément, mais Search Console
 * la remonte en avertissement « Champ "item" manquant ». `currentUrl` = URL canonique de la
 * page, attribuée au dernier niveau quand il n'a pas d'URL propre. Un niveau intermédiaire
 * sans URL est complété après le build (seo-postbuild.mjs : URL de la page parente réelle).
 */
function buildBreadcrumbList(items: Array<{ name: string; url?: string }>, currentUrl?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => {
      const url = item.url ?? (idx === items.length - 1 ? currentUrl : undefined);
      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        ...(url ? { item: absoluteUrl(url) } : {}),
      };
    }),
  };
}

// ─── Identité (source unique) ────────────────────────────────────────────────
// Un SEUL constructeur par entité. `src/lib/seo.ts` ré-exporte ceux-ci : il n'existe plus
// deux descriptions concurrentes de l'organisation dans le site.

/** Identifiants stables des entités, pour les relier entre blocs via `{ '@id': ... }`. */
export const SCHEMA_IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  localBusiness: `${SITE_URL}/#localbusiness`,
  founder: `${SITE_URL}/equipe/simon-beros#person`,
} as const;

/**
 * La phrase d'identité lue par les moteurs : Organization, WebSite, ProfessionalService et tête de /llms.txt. Elle ne s'écrit
 * qu'ici, et dit « agence IA », le mot que tapent les clients.
 */
export const ORGANIZATION_DESCRIPTION = `${SITE.name} est une agence IA française, basée à ${SITE.city}, qui conçoit, intègre et fait tourner des agents IA, des automatisations et des logiciels sur mesure pour les TPE et PME. Elle est spécialisée dans l’écosystème Claude (Anthropic) et dans n8n, et forme les équipes (formations dispensées sous la certification Qualiopi d’Akigora). Fondée par ${founderData.title_fr}, elle intervient dans toute la France.`;

/** Slug d'une ville, tel qu'il est servi sous /implantations. */
export const citySlug = (city: string): string =>
  city.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');

/** Slug de la page implantation de l'adresse d'activité (ville de SITE.city). */
export const HQ_CITY_SLUG = citySlug(SITE.city);

/** Zone desservie : missions à distance ou sur site dans ces villes, et partout en France. */
export const AREA_SERVED: JsonLdObject[] = [
  { '@type': 'City', name: 'Bordeaux' },
  { '@type': 'City', name: 'Montpellier' },
  { '@type': 'City', name: 'Lyon' },
  { '@type': 'City', name: 'Toulouse' },
  { '@type': 'City', name: 'Strasbourg' },
  { '@type': 'City', name: 'Lille' },
  { '@type': 'City', name: 'Marseille' },
  { '@type': 'City', name: 'Dijon' },
  { '@type': 'City', name: 'Nantes' },
  { '@type': 'City', name: 'Paris' },
  { '@type': 'Country', name: 'France' },
];

const LOGO_URL = `${SITE_URL}/favicon-256.png`;

export const FRANCE_NUM_PROFILE = 'https://www.francenum.gouv.fr/activateurs/beros-simon';

/**
 * Fondateur : une seule entité sur tout le site (même `@id` partout). Nom et profil LinkedIn
 * viennent de la fiche auteur (src/content/authors/simon-beros.json), pas d'une copie.
 */
export const FOUNDER = {
  id: SCHEMA_IDS.founder,
  name: founderData.title_fr,
  url: `${SITE_URL}/equipe/simon-beros`,
  // La fiche France Num décrit la personne (Activateur), pas la société : elle va sur le Person.
  sameAs: [founderData.social?.linkedin, founderData.social?.github, FRANCE_NUM_PROFILE].filter(
    (u): u is string => Boolean(u),
  ),
} as const;

/** Nœud `Person` court du fondateur (auteur d'article, fondateur de l'organisation). */
export function founderPerson(): JsonLdObject {
  return {
    '@type': 'Person',
    '@id': FOUNDER.id,
    name: FOUNDER.name,
    url: FOUNDER.url,
    ...(FOUNDER.sameAs.length > 0 ? { sameAs: [...FOUNDER.sameAs] } : {}),
  };
}

/** Référence à l'Organization du site : un seul nœud complet par page, relié par `@id`. */
export const ORGANIZATION_REF = { '@id': SCHEMA_IDS.organization } as const;

/** Siège et établissement principal (src/site.config.ts). Ne change pas avec la zone desservie. */
function postalAddress(): JsonLdObject {
  return {
    '@type': 'PostalAddress',
    streetAddress: SITE.streetAddress,
    postalCode: SITE.postalCode,
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    addressCountry: SITE.country,
  };
}

/**
 * Position de cette adresse, au numéro : Base Adresse Nationale, lue le 25 décembre 2026 (score 0,99). Un déménagement
 * change les deux : scripts/tests/check-jsonld.test.mjs garde la réponse de la BAN et refuse un écart d'un millième.
 * https://api-adresse.data.gouv.fr/search/?q=221+avenue+de+la+République+33200+Bordeaux
 */
const HQ_GEO: JsonLdObject = { '@type': 'GeoCoordinates', latitude: 44.839371, longitude: -0.611148 };

/** Zone de l'établissement : sa métropole d'abord, le reste du pays à distance. Les villes ont chacune leur page et leur `Service`. */
export const HQ_AREA_SERVED: JsonLdObject[] = [
  { '@type': 'AdministrativeArea', name: 'Bordeaux Métropole' },
  { '@type': 'Country', name: 'France' },
];

function buildOrganization(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': SCHEMA_IDS.organization,
    name: SITE.name,
    // Graphie fautive recherchée (« wimea », 260 recherches par mois, pack SEO du 6/12, S32).
    alternateName: 'Wimea',
    legalName: SITE.legalName,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: LOGO_URL, width: 256, height: 256 },
    description: ORGANIZATION_DESCRIPTION,
    email: SITE.email,
    telephone: SITE.tel,
    foundingDate: SITE.foundingDate,
    vatID: SITE.vatID,
    identifier: { '@type': 'PropertyValue', propertyID: 'SIRET', value: SITE.siret },
    address: postalAddress(),
    areaServed: AREA_SERVED,
    founder: founderPerson(),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: SITE.email,
      telephone: SITE.telE164,
      availableLanguage: ['fr'],
      areaServed: { '@type': 'Country', name: 'France' },
    },
    // Profils de l'entreprise : LinkedIn, fiche Google, fiche Activateur France Num (son URL est waimia.com).
    sameAs: [...SITE.sameAs, FRANCE_NUM_PROFILE],
    // Liste du chap. 3.2 du pack SEO du 6/12/2026 (énoncé d'entité), plus RAG et RGPD déjà déclarés.
    knowsAbout: [
      'Agents IA',
      'Automatisation des processus',
      'Claude (Anthropic)',
      'n8n',
      'Make',
      'Développement logiciel sur mesure',
      'Formation IA en entreprise',
      'Bases de connaissance (RAG)',
      'RGPD',
      'AI Act',
    ],
  };
}

function buildWebSite(lang: Lang = 'fr'): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SCHEMA_IDS.website,
    url: `${SITE_URL}/`,
    name: SITE.name,
    // Nom alternatif proposé à Google pour le nom de site (recommandation « site names »).
    alternateName: 'waimia.com',
    description: ORGANIZATION_DESCRIPTION,
    inLanguage: lang === 'en' ? 'en-US' : 'fr-FR',
    publisher: { '@id': SCHEMA_IDS.organization },
  };
}

/**
 * ProfessionalService : l'établissement, à son adresse d'activité. Sa page est celle de sa ville, et non l'accueil.
 * Émis sur l'accueil, le contact et cette page (page-schema.ts).
 */
function buildLocalBusiness(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': SCHEMA_IDS.localBusiness,
    name: SITE.name,
    alternateName: SITE.legalName,
    description: ORGANIZATION_DESCRIPTION,
    url: `${SITE_URL}/implantations/${HQ_CITY_SLUG}`,
    image: LOGO_URL,
    logo: LOGO_URL,
    telephone: SITE.telE164,
    email: SITE.email,
    address: postalAddress(),
    geo: HQ_GEO,
    areaServed: HQ_AREA_SERVED,
    parentOrganization: { '@id': SCHEMA_IDS.organization },
    sameAs: [...SITE.sameAs],
  };
}

/**
 * JSON-LD `WebPage` d'une page de service, de métier, de formation, de ville ou de cas d'usage : la page elle-même, à côté de
 * ce dont elle parle. `dateModified` : la date que la page affiche, jamais une autre (gate check-jsonld). `about` : le nœud
 * principal de la page, référencé par son `@id`.
 */
function buildWebPage(input: { url: string; name: string; dateModified?: string; about?: JsonLdObject }): JsonLdObject {
  return withContext({
    '@type': 'WebPage',
    '@id': webPageId(input.url),
    url: input.url,
    name: input.name,
    inLanguage: 'fr-FR',
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
    author: { '@id': FOUNDER.id },
    isPartOf: { '@id': SCHEMA_IDS.website },
    ...(input.about?.['@id'] ? { about: { '@id': input.about['@id'] } } : {}),
  });
}

/** `@id` de la page elle-même : un article la désigne par lui (`mainEntityOfPage`) au lieu d'en déclarer une seconde. */
export const webPageId = (url: string): string => `${url}#webpage`;

export interface BuildPersonInput {
  /** Slug de la fiche auteur (`/equipe/<slug>`). */
  slug: string;
  name: string;
  jobTitle?: string;
  description?: string;
  /** Chemin ou URL de la photo. */
  image?: string;
  sameAs?: Array<string | undefined>;
  /** Domaines d'expertise affichés sur la fiche. */
  knowsAbout?: string[];
}

/** JSON-LD `Person` complet (fiche auteur). N'y mettre que des faits affichés sur la fiche. */
function buildPerson(input: BuildPersonInput): JsonLdObject {
  // `sameAs` = profils de la personne ailleurs sur le web ; le site lui-même n'en est pas un.
  const sameAs = (input.sameAs ?? []).filter((u): u is string => Boolean(u) && u !== SITE_URL && u !== `${SITE_URL}/`);
  return withContext({
    '@type': 'Person',
    '@id': `${SITE_URL}/equipe/${input.slug}#person`,
    name: input.name,
    url: `${SITE_URL}/equipe/${input.slug}`,
    ...(input.jobTitle ? { jobTitle: input.jobTitle } : {}),
    ...(input.description ? { description: input.description } : {}),
    ...(input.image ? { image: absoluteUrl(input.image) } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(input.knowsAbout?.length ? { knowsAbout: input.knowsAbout } : {}),
    worksFor: ORGANIZATION_REF,
  });
}

/** JSON-LD `ProfilePage` d'une fiche auteur : référence la `Person` émise à côté. */
function buildProfilePage(input: { slug: string; name: string }): JsonLdObject {
  const url = `${SITE_URL}/equipe/${input.slug}`;
  return withContext({
    '@type': 'ProfilePage',
    '@id': `${url}#profilepage`,
    url,
    name: input.name,
    inLanguage: 'fr-FR',
    isPartOf: { '@id': SCHEMA_IDS.website },
    mainEntity: { '@id': `${url}#person` },
  });
}

function buildPersonFromAuthor(authorEntry: any, lang: Lang): JsonLdObject | undefined {
  if (!authorEntry) return undefined;
  const a = authorEntry.data;
  return buildPerson({
    slug: authorEntry.id,
    name: a.title_fr,
    jobTitle: lang === 'fr' ? a.role_fr : a.role_en,
    description: lang === 'fr' ? a.description_fr : a.description_en,
    image: a.photo,
    sameAs: [a.social?.linkedin, a.social?.github, a.social?.website],
    knowsAbout: a.expertise,
  });
}

function buildCitations(sources: any[]) {
  if (!sources || sources.length === 0) return [];

  return sources.map((s) => ({
    '@context': 'https://schema.org',
    '@type': s.type === 'university' ? 'ScholarlyArticle' : s.type === 'journal' ? 'NewsArticle' : 'Article',
    name: s.name,
    url: s.url,
    datePublished: s.publishedAt ? new Date(s.publishedAt).toISOString().split('T')[0] : undefined,
    author: s.author ? { '@type': 'Organization', name: s.author } : undefined,
  }));
}

function buildFAQPage(faqItems: any[] | undefined) {
  if (!faqItems || faqItems.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

function withContext(schema: JsonLdObject): JsonLdObject {
  return { '@context': 'https://schema.org', ...schema };
}

// ─── Prix (source unique des nœuds Offer) ────────────────────────────────────
// Tous les prix du site sont hors taxes : `valueAddedTaxIncluded: false` partout.
// Aucun montant n'est écrit ici : ils viennent de src/data/pricing.ts, directement (/tarifs, formations)
// ou par la ligne de la page dans src/data/page-services.ts.

/**
 * Spécification de prix d'une offre, selon sa nature. Un prix fixe se dit deux fois (`price` et sa spécification) ; un prix par
 * mois ou à l'heure ne se dit qu'avec son unité, sinon 649 € par mois se lirait 649 €.
 */
function priceFields(pricing: EngagementPricing): JsonLdObject {
  const base = { priceCurrency: 'EUR', valueAddedTaxIncluded: false };
  switch (pricing.kind) {
    case 'fixed':
      return {
        price: pricing.price,
        priceCurrency: 'EUR',
        priceSpecification: { '@type': 'PriceSpecification', price: pricing.price, ...base },
      };
    case 'from':
      return {
        priceCurrency: 'EUR',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: pricing.price, ...base },
      };
    case 'monthly':
      return {
        priceCurrency: 'EUR',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: pricing.price, unitCode: 'MON', ...base },
      };
    case 'hourly':
      return {
        priceCurrency: 'EUR',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: pricing.price, unitCode: 'HUR', ...base },
      };
  }
}

/**
 * Offres d'une page qui vend (src/data/page-services.ts) : prix de départ, prix fixe ou prix mensuel, comme la page l'affiche.
 * Une offre sans nom porte celui de la prestation. Jamais de plafond déduit : « dès 2 000 € » donne `minPrice` seul.
 */
function buildPageOffers(offers: readonly PageOffer[], page: { name: string; url?: string }): JsonLdObject[] {
  return offers.map(({ name, pricing }) => ({
    '@type': 'Offer',
    name: name ?? page.name,
    ...(page.url ? { url: page.url } : {}),
    ...priceFields(pricing),
  }));
}

export interface CatalogService {
  name: string;
  /** Chemin ou URL de la page du service. */
  url: string;
}

/**
 * `OfferCatalog` listant des services (pages réelles du site). Sans prix : le prix d'un
 * service est balisé sur SA page, là où il est affiché.
 */
function buildServiceCatalog(name: string, services: CatalogService[], id?: string): JsonLdObject {
  return {
    '@type': 'OfferCatalog',
    ...(id ? { '@id': id } : {}),
    name,
    numberOfItems: services.length,
    itemListElement: services.map((svc) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: svc.name, url: absoluteUrl(svc.url) },
    })),
  };
}

/**
 * Catalogue complet de /services : un `OfferCatalog` par domaine, chacun listant ses pages.
 * Relié à l'Organization par `hasOfferCatalog` (page-schema.ts).
 */
function buildServicesHubCatalog(
  name: string,
  url: string,
  domains: Array<{ name: string; services: CatalogService[] }>,
): JsonLdObject {
  return withContext({
    '@type': 'OfferCatalog',
    '@id': `${url}#catalogue`,
    name,
    url,
    numberOfItems: domains.length,
    itemListElement: domains.map((d) => buildServiceCatalog(d.name, d.services)),
  });
}

/**
 * Catalogue des offres de /tarifs, ligne pour ligne, depuis src/data/pricing.ts
 * (ENGAGEMENT_OFFERS). Chaque nom et chaque montant se lisent sur la page (gate check-jsonld).
 */
function buildPricingCatalog(name: string, url: string): JsonLdObject {
  return withContext({
    '@type': 'OfferCatalog',
    '@id': `${url}#catalogue`,
    name,
    url,
    numberOfItems: ENGAGEMENT_OFFERS.length,
    itemListElement: ENGAGEMENT_OFFERS.map((offer) => ({
      '@type': 'Offer',
      name: offer.name,
      ...(offer.description ? { description: offer.description } : {}),
      url,
      ...priceFields(offer.pricing),
      seller: ORGANIZATION_REF,
    })),
  });
}

function buildService(input: BuildServiceInput): JsonLdObject;
function buildService(name: string, description: string, provider?: JsonLdObject, areaServed?: Array<string | JsonLdObject>): JsonLdObject;
function buildService(
  inputOrName: BuildServiceInput | string,
  description?: string,
  provider?: JsonLdObject,
  areaServed?: Array<string | JsonLdObject>,
): JsonLdObject {
  const input: BuildServiceInput =
    typeof inputOrName === 'string'
      ? { name: inputOrName, description: description ?? '', provider, areaServed }
      : inputOrName;

  // Une offre seule s'écrit sans liste ; une page peut en avoir plusieurs (un abonnement et un projet).
  const offers = [input.offers ?? []].flat();

  return withContext({
    '@type': 'Service',
    ...(input.url ? { '@id': `${input.url}#service` } : {}),
    name: input.name,
    description: input.description,
    provider: input.provider ?? ORGANIZATION_REF,
    areaServed: input.areaServed ?? AREA_SERVED,
    serviceType: input.serviceType || input.name,
    ...(input.audience ? { audience: { '@type': 'Audience', audienceType: input.audience } } : {}),
    ...(input.url ? { url: input.url } : {}),
    ...(offers.length > 0 ? { offers: offers.length === 1 ? offers[0] : offers } : {}),
    ...(input.catalog && input.catalog.services.length > 0
      ? { hasOfferCatalog: buildServiceCatalog(input.catalog.name, input.catalog.services) }
      : {}),
  });
}

/**
 * Présence dans une ville SANS bureau (Lyon, Paris…) : un service rendu à distance par l'Organization, `areaServed` = la
 * ville, AUCUNE adresse postale (un `ProfessionalService` sans adresse est signalé par Semrush). L'adresse n'existe que
 * sur l'entité du siège (buildLocalBusiness).
 */
function buildCityService(input: { city: string; url: string; description: string }): JsonLdObject {
  return buildService({
    name: `Automatisation et agents IA pour PME à ${input.city}, à distance`,
    description: input.description,
    url: input.url,
    serviceType: 'Automatisation, agents IA et formation pour PME, à distance',
    areaServed: [{ '@type': 'City', name: input.city }],
  });
}

/** JSON-LD `ContactPage` : l'entité contactée est l'Organization du site (référence). */
function buildContactPage(input: { name: string; url: string }): JsonLdObject {
  return withContext({
    '@type': 'ContactPage',
    '@id': `${input.url}#contactpage`,
    name: input.name,
    url: input.url,
    inLanguage: 'fr-FR',
    isPartOf: { '@id': SCHEMA_IDS.website },
    mainEntity: ORGANIZATION_REF,
  });
}

// ─── Formations (/formations/*) ──────────────────────────────────────────────

export interface BuildCourseInput {
  /** Intitulé de la formation (= H1 de la page). */
  name: string;
  description: string;
  /** URL absolue de la page formation. */
  url: string;
  /** Durée totale en heures (ex. 14 pour 2 jours). */
  durationHours?: number;
  /** Modalités réellement proposées (affichées sur la page). */
  modes?: ReadonlyArray<'online' | 'onsite' | 'blended'>;
  /** Niveau visé, en clair (ex. « Débutant »). */
  level?: string;
  /** Prérequis, en clair. */
  prerequisites?: string[];
  /** Ce que le stagiaire sait faire à la fin. */
  teaches?: string[];
  /** Public visé (ex. « Équipes opérations et commerciales de PME »). */
  audience?: string;
  /**
   * Prix affiché sur la page, en euros. Ne renseigner QUE si la page l'affiche.
   * Sans prix affiché, aucune offre n'est émise (« sur devis après audit gratuit »).
   */
  priceEur?: number;
  /**
   * Formats proposés et affichés sur la page (durée en heures, prix en euros HT), depuis
   * src/data/pricing.ts → TRAINING_FORMATS. Un format = une `CourseInstance` (courseWorkload)
   * et une `Offer`. Remplace `durationHours` / `priceEur` quand il y a plusieurs formats.
   */
  formats?: ReadonlyArray<{ hours: number; price: number }>;
  /** Organisme qui dispense la formation, si ce n'est pas Waimia en direct. */
  deliveredBy?: { name: string; description?: string; url?: string };
}

const COURSE_MODE: Record<'online' | 'onsite' | 'blended', string> = {
  online: 'Online',
  onsite: 'Onsite',
  blended: 'Blended',
};

/**
 * JSON-LD `Course` pour une page /formations/*. Champs requis par Google : name,
 * description, provider. `hasCourseInstance` porte la modalité et la durée (une instance
 * par format), `offers` le prix de chaque format.
 *
 *   buildCourse({ name, description, url, modes: ['online', 'onsite'],
 *                 deliveredBy: { name: 'Akigora', description: 'Organisme certifié Qualiopi' } })
 */
function buildCourse(input: BuildCourseInput): JsonLdObject {
  // `hasCourseInstance` seulement s'il existe une modalité ou une durée RÉELLE.
  const modes = (input.modes ?? []).map((m) => COURSE_MODE[m]);
  const courseInstance = (hours?: number): JsonLdObject => ({
    '@type': 'CourseInstance',
    ...(modes.length > 0 ? { courseMode: modes.length === 1 ? modes[0] : modes } : {}),
    ...(hours ? { courseWorkload: `PT${hours}H` } : {}),
    instructor: { '@id': SCHEMA_IDS.founder },
  });
  const formats = input.formats ?? [];
  const instance =
    formats.length > 0
      ? formats.map((f) => ({ ...courseInstance(f.hours), name: `${input.name}, format ${f.hours} heures` }))
      : modes.length > 0 || input.durationHours
        ? courseInstance(input.durationHours)
        : undefined;
  const courseOffer = (price: number, name?: string): JsonLdObject => ({
    '@type': 'Offer',
    ...(name ? { name } : {}),
    // Le prix d'une formation s'entend par session, pas par participant (source : pricing.ts).
    description: `${TRAINING_PRICE_NOTE.fr}.`,
    price,
    priceCurrency: 'EUR',
    priceSpecification: { '@type': 'PriceSpecification', price, priceCurrency: 'EUR', valueAddedTaxIncluded: false },
    category: 'Paid',
    url: input.url,
  });
  const offers =
    formats.length > 0
      ? formats.map((f) => courseOffer(f.price, `Format ${f.hours} heures`))
      : input.priceEur != null
        ? courseOffer(input.priceEur)
        : undefined;

  return withContext({
    '@type': 'Course',
    name: input.name,
    description: input.description,
    url: input.url,
    inLanguage: 'fr-FR',
    // Waimia apporte le formateur et le contenu ; l'organisme qui dispense la formation
    // (Akigora) est déclaré à côté, avec la mention exacte affichée sur la page.
    provider: input.deliveredBy
      ? [
          ORGANIZATION_REF,
          {
            '@type': 'Organization',
            name: input.deliveredBy.name,
            ...(input.deliveredBy.description ? { description: input.deliveredBy.description } : {}),
            ...(input.deliveredBy.url ? { url: input.deliveredBy.url } : {}),
          },
        ]
      : ORGANIZATION_REF,
    ...(input.level ? { educationalLevel: input.level } : {}),
    ...(input.prerequisites?.length ? { coursePrerequisites: input.prerequisites } : {}),
    ...(input.teaches?.length ? { teaches: input.teaches } : {}),
    ...(input.audience ? { audience: { '@type': 'Audience', audienceType: input.audience } } : {}),
    ...(input.durationHours ? { timeRequired: `PT${input.durationHours}H` } : {}),
    ...(instance ? { hasCourseInstance: instance } : {}),
    ...(offers ? { offers } : {}),
  });
}

// ─── Outil interactif (calculateur, diagnostic) ──────────────────────────────

export interface BuildWebApplicationInput {
  name: string;
  description: string;
  url: string;
  /** Catégorie schema.org (défaut : application métier). */
  applicationCategory?: string;
}

/** JSON-LD `WebApplication` pour un outil gratuit utilisable dans le navigateur. */
function buildWebApplication(input: BuildWebApplicationInput): JsonLdObject {
  return withContext({
    '@type': 'WebApplication',
    name: input.name,
    description: input.description,
    url: input.url,
    applicationCategory: input.applicationCategory ?? 'BusinessApplication',
    operatingSystem: 'Web',
    browserRequirements: 'Requires JavaScript',
    inLanguage: 'fr-FR',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
    provider: { '@id': SCHEMA_IDS.organization },
  });
}

/** JSON-LD `ItemList` (liste ordonnée de pages : hub, comparatif, sélection). */
function buildItemList(name: string, items: Array<{ name: string; url: string }>): JsonLdObject {
  return withContext({
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  });
}

function buildOffer(input: BuildOfferInput): JsonLdObject;
function buildOffer(price: string | number, priceCurrency: string, name: string): JsonLdObject;
function buildOffer(
  inputOrPrice: BuildOfferInput | string | number,
  priceCurrency?: string,
  name?: string,
): JsonLdObject {
  const input =
    typeof inputOrPrice === 'object'
      ? inputOrPrice
      : { price: inputOrPrice, priceCurrency: priceCurrency ?? 'EUR', name: name ?? 'Waimia service' };

  const offer: JsonLdObject = {
    '@type': 'Offer',
    name: input.name,
    ...(input.price !== undefined ? { price: input.price } : {}),
    priceCurrency: input.priceCurrency ?? 'EUR',
    ...(input.priceSpecification ? { priceSpecification: input.priceSpecification } : {}),
    availability: input.availability ?? 'https://schema.org/InStock',
    ...(input.url ? { url: input.url } : {}),
  };
  return 'nested' in input && input.nested ? offer : withContext(offer);
}

function buildArticle(input: BuildArticleInput): JsonLdObject;
function buildArticle(
  headline: string,
  description: string,
  image: string | string[] | undefined,
  datePublished: string,
  author: string | JsonLdObject,
): JsonLdObject;
function buildArticle(
  inputOrHeadline: BuildArticleInput | string,
  description?: string,
  image?: string | string[],
  datePublished?: string,
  author?: string | JsonLdObject,
): JsonLdObject {
  const input =
    typeof inputOrHeadline === 'string'
      ? {
          headline: inputOrHeadline,
          description: description ?? '',
          image,
          datePublished: datePublished ?? new Date().toISOString().split('T')[0],
          author,
        }
      : inputOrHeadline;
  // Sans auteur fourni (ou auteur = le fondateur), l'article est signé du fondateur, relié
  // à sa fiche et à son profil LinkedIn.
  const authorSchema =
    !input.author || input.author === FOUNDER.name
      ? founderPerson()
      : typeof input.author === 'string'
        ? { '@type': 'Person', name: input.author }
        : input.author;

  return withContext({
    '@type': input.type ?? 'Article',
    headline: input.headline,
    description: input.description,
    ...(input.image ? { image: Array.isArray(input.image) ? input.image : [input.image] } : {}),
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: authorSchema,
    publisher: input.publisher ?? ORGANIZATION_REF,
    ...(input.mainEntityOfPage
      ? {
          mainEntityOfPage:
            typeof input.mainEntityOfPage === 'string'
              ? { '@type': 'WebPage', '@id': input.mainEntityOfPage }
              : input.mainEntityOfPage,
        }
      : {}),
    ...(input.articleSection ? { articleSection: input.articleSection } : {}),
    ...(input.keywords && input.keywords.length > 0 ? { keywords: input.keywords } : {}),
    ...(input.citation && input.citation.length > 0 ? { citation: input.citation } : {}),
  });
}

function buildHowTo(input: BuildHowToInput): JsonLdObject;
function buildHowTo(name: string, steps: BuildHowToInput['steps']): JsonLdObject;
function buildHowTo(inputOrName: BuildHowToInput | string, steps?: BuildHowToInput['steps']): JsonLdObject {
  const input = typeof inputOrName === 'string' ? { name: inputOrName, steps: steps ?? [] } : inputOrName;

  return withContext({
    '@type': 'HowTo',
    name: input.name,
    ...(input.description ? { description: input.description } : {}),
    step: input.steps.map((step, index) => {
      if (typeof step === 'string') {
        return { '@type': 'HowToStep', position: index + 1, text: step };
      }
      return {
        '@type': 'HowToStep',
        position: index + 1,
        ...(step.name ? { name: step.name } : {}),
        text: step.text,
        ...(step.url ? { url: step.url } : {}),
      };
    }),
  });
}

function buildCollectionPage(name: string, description: string, items: Array<string | JsonLdObject> = []): JsonLdObject {
  return withContext({
    '@type': 'CollectionPage',
    name,
    description,
    ...(items.length > 0
      ? {
          mainEntity: {
            '@type': 'ItemList',
            // Une chaîne qui n'est pas une URL est un libellé : elle va dans `name`
            // (`item` attend une URL ou une entité, pas un texte).
            itemListElement: items.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              ...(typeof item === 'string' && !/^https?:\/\//.test(item) ? { name: item } : { item }),
            })),
          },
        }
      : {}),
  });
}

function buildArticleSchema(entry: any, lang: Lang, url: string, authorEntry?: any) {
  const d = entry.data;

  return buildArticle({
    headline: lang === 'fr' ? d.title_fr : d.title_en,
    description: lang === 'fr' ? d.description_fr : d.description_en,
    datePublished: new Date(d.publishedAt).toISOString().split('T')[0],
    dateModified: d.updatedAt ? new Date(d.updatedAt).toISOString().split('T')[0] : undefined,
    author: authorEntry ? buildPersonFromAuthor(authorEntry, lang) ?? undefined : undefined,
    mainEntityOfPage: url,
    image: d.heroImage ? `${SITE_URL}${d.heroImage}` : undefined,
    articleSection: lang === 'fr' ? d.category_fr ?? d.category : d.category_en ?? d.category,
    keywords: d.tags,
    ...(d.sources && d.sources.length > 0
      ? {
          citation: d.sources.map((s: any) => s.url),
        }
      : {}),
  });
}

function buildHowToSchema(entry: any, lang: Lang) {
  const d = entry.data;

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: lang === 'fr' ? d.title_fr : d.title_en,
    description: lang === 'fr' ? d.description_fr : d.description_en,
    totalTime: d.duration_fr,
    estimatedCost: d.priceFrom ? { '@type': 'MonetaryAmount', currency: 'EUR', value: d.priceFrom } : undefined,
    ...(d.prerequisites_fr && d.prerequisites_fr.length > 0
      ? {
          supply: d.prerequisites_fr.map((p: string) => ({
            '@type': 'HowToSupply',
            name: p,
          })),
        }
      : {}),
  };
}

function buildBookSchema(entry: any, lang: Lang) {
  const d = entry.data;

  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: lang === 'fr' ? d.title_fr : d.title_en,
    description: lang === 'fr' ? d.description_fr : d.description_en,
    numberOfPages: d.pages,
    datePublished: new Date(d.publishedAt).toISOString().split('T')[0],
    publisher: { '@type': 'Organization', name: SITE.name },
  };
}

function buildOfferSchema(entry: any, lang: Lang) {
  const d = entry.data;

  return {
    '@context': 'https://schema.org',
    '@type': 'Offer',
    name: lang === 'fr' ? d.title_fr : d.title_en,
    category: 'InformationalContent',
    price: '0',
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
    url: d.requireEmail ? `${SITE_URL}/api/lead-magnet?slug=${d.apiSlug}` : undefined,
  };
}

function buildNewsArticleSchema(entry: any, lang: Lang, url: string, authorEntry?: any) {
  const article = buildArticleSchema(entry, lang, url, authorEntry);

  return { ...article, '@type': 'NewsArticle' };
}

function buildServiceSchema(entry: any, lang: Lang) {
  const d = entry.data;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: lang === 'fr' ? d.title_fr : d.title_en,
    description: lang === 'fr' ? d.description_fr : d.description_en,
    provider: { '@id': SCHEMA_IDS.organization },
    areaServed: AREA_SERVED,
    serviceType: d.category_fr ?? (lang === 'fr' ? d.title_fr : d.title_en),
    ...(d.priceFrom
      ? {
          offers: {
            '@type': 'Offer',
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: d.priceFrom,
              priceCurrency: 'EUR',
            },
          },
        }
      : {}),
  };
}

function buildProfilePageSchema(personSchema: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: personSchema,
  };
}

function buildCollectionPageSchema(name: string, description: string) {
  return buildCollectionPage(name, description);
}

function buildCourseSchema(entry: any, lang: Lang): JsonLdObject {
  const d = entry.data;
  const title = lang === 'fr' ? d.title_fr : d.title_en;
  const description = lang === 'fr' ? d.description_fr : d.description_en;

  const provider = { '@type': 'Organization', name: SITE.name, url: `${SITE_URL}/` };

  if (d.course_type === 'atelier') {
    const ad = d;
    return withContext({
      '@type': 'Event',
      name: title,
      description,
      organizer: provider,
      location: ad.format === 'live-online'
        ? { '@type': 'VirtualLocation' }
        : { '@type': 'Place', name: `Live ${ad.format.replace('live-', '')}` },
      ...(ad.scheduled_at ? { startDate: new Date(ad.scheduled_at).toISOString() } : {}),
      eventAttendanceMode: ad.format === 'live-online'
        ? 'https://schema.org/OnlineEventAttendanceMode'
        : 'https://schema.org/OfflineEventAttendanceMode',
      ...(ad.pricing_eur != null ? {
        offers: { '@type': 'Offer', price: ad.pricing_eur, priceCurrency: 'EUR' },
      } : {}),
      ...(ad.seats_remaining != null ? { remainingAttendeeCapacity: ad.seats_remaining } : {}),
    });
  }

  const levelField = d.course_type === 'certification' ? d.certification_level : d.level;
  const durationHours = d.duration_hours;
  const pricing = d.course_type === 'formation'
    ? (d.pricing?.one_time_eur ?? d.pricing?.subscription_eur)
    : d.pricing_eur;

  return withContext({
    '@type': 'Course',
    name: title,
    description,
    provider,
    ...(levelField ? { educationalLevel: levelField } : {}),
    ...(durationHours ? { timeRequired: `PT${durationHours}H` } : {}),
    ...(pricing != null ? {
      offers: { '@type': 'Offer', price: pricing, priceCurrency: 'EUR' },
    } : {}),
  });
}

function buildProductSchema(entry: any, lang: Lang): JsonLdObject {
  const d = entry.data;
  const name = lang === 'fr' ? d.title_fr : d.title_en;
  const description = lang === 'fr' ? d.description_fr : d.description_en;

  if (d.commerce_type === 'product') {
    return withContext({
      '@type': 'Product',
      name,
      description,
      sku: d.sku,
      offers: {
        '@type': 'Offer',
        price: d.price_eur,
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
        url: `${SITE_URL}/commerce/product/${entry.id}`,
      },
    });
  }

  const priceSpecs: JsonLdObject[] = [
    {
      '@type': 'UnitPriceSpecification',
      price: d.price_eur_monthly,
      priceCurrency: 'EUR',
      billingIncrement: 1,
      unitCode: 'MON',
    },
  ];
  if (d.price_eur_yearly) {
    priceSpecs.push({
      '@type': 'UnitPriceSpecification',
      price: d.price_eur_yearly,
      priceCurrency: 'EUR',
      billingIncrement: 1,
      unitCode: 'ANN',
    });
  }

  return withContext({
    '@type': 'Service',
    name,
    description,
    provider: { '@type': 'Organization', name: SITE.name, url: `${SITE_URL}/` },
    offers: {
      '@type': 'Offer',
      price: d.price_eur_monthly,
      priceCurrency: 'EUR',
      priceSpecification: priceSpecs,
    },
  });
}

export function buildSchemaForPage(
  entry: any,
  collection: string,
  ctx: BuildContext,
): Array<Record<string, unknown>> {
  const { lang, url, authorEntry } = ctx;
  const fullUrl = url ?? `${SITE_URL}/`;
  const schemas: Array<Record<string, unknown>> = [];
  const d = entry.data;

  switch (collection) {
    case 'authors': {
      const person = buildPersonFromAuthor(entry, lang);
      if (person) {
        schemas.push(person);
        schemas.push(buildProfilePageSchema(person));
      }
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          {
            name: lang === 'fr' ? "L'equipe" : 'The team',
            url: `${SITE_URL}/equipe`,
          },
          { name: d.title_fr },
        ]),
      );
      break;
    }

    case 'blog': {
      schemas.push(buildArticleSchema(entry, lang, fullUrl, authorEntry));
      const citations = buildCitations(d.sources ?? []);
      if (citations.length > 0) schemas.push(...citations);
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          {
            name: lang === 'fr' ? 'Ressources' : 'Resources',
            url: `${SITE_URL}/ressources`,
          },
          {
            name: 'Blog',
            url: `${SITE_URL}/blog`,
          },
          { name: d.title_fr },
        ]),
      );
      break;
    }

    case 'cookbooks': {
      schemas.push(buildHowToSchema(entry, lang));
      schemas.push(buildArticleSchema(entry, lang, fullUrl, authorEntry));
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          {
            name: lang === 'fr' ? 'Ressources' : 'Resources',
            url: `${SITE_URL}/ressources`,
          },
          { name: 'Cookbooks', url: `${SITE_URL}/ressources/cookbooks` },
          { name: d.title_fr },
        ]),
      );
      break;
    }

    case 'livresBlancs': {
      schemas.push(buildBookSchema(entry, lang));
      schemas.push(buildArticleSchema(entry, lang, fullUrl, authorEntry));
      schemas.push(buildOfferSchema(entry, lang));
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          {
            name: lang === 'fr' ? 'Ressources' : 'Resources',
            url: `${SITE_URL}/ressources`,
          },
          {
            name: lang === 'fr' ? 'Livres blancs' : 'White papers',
            url: `${SITE_URL}/ressources/livres-blancs`,
          },
          { name: d.title_fr },
        ]),
      );
      break;
    }

    case 'veilleIA': {
      schemas.push(buildNewsArticleSchema(entry, lang, fullUrl, authorEntry));
      const citations = buildCitations(d.sources ?? []);
      if (citations.length > 0) schemas.push(...citations);
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          {
            name: lang === 'fr' ? 'Ressources' : 'Resources',
            url: `${SITE_URL}/ressources`,
          },
          { name: 'Veille IA', url: `${SITE_URL}/ressources/veille-ia` },
          { name: d.title_fr },
        ]),
      );
      break;
    }

    case 'cases':
    case 'cas': {
      schemas.push(buildArticleSchema(entry, lang, fullUrl, authorEntry));
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          {
            name: lang === 'fr' ? 'Cas clients' : 'Case studies',
            url: `${SITE_URL}/cas-clients`,
          },
          { name: d.title_fr },
        ]),
      );
      break;
    }

    case 'secteurs': {
      schemas.push(buildServiceSchema(entry, lang));
      const faq = buildFAQPage(lang === 'fr' ? d.faq_fr : d.faq_en);
      if (faq) schemas.push(faq);
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          {
            name: 'Services',
            url: `${SITE_URL}/services`,
          },
          { name: d.title_fr },
        ]),
      );
      break;
    }

    case 'solutions': {
      schemas.push(buildServiceSchema(entry, lang));
      const faq = buildFAQPage(lang === 'fr' ? d.faq_fr : d.faq_en);
      if (faq) schemas.push(faq);
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          { name: 'Solutions', url: `${SITE_URL}/solutions` },
          { name: d.title_fr },
        ]),
      );
      break;
    }

    case 'offres': {
      schemas.push(buildServiceSchema(entry, lang));
      const faq = buildFAQPage(lang === 'fr' ? d.faq_fr : d.faq_en);
      if (faq) schemas.push(faq);
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          {
            name: lang === 'fr' ? 'Offres' : 'Services',
            url: `${SITE_URL}/services`,
          },
          { name: d.title_fr },
        ]),
      );
      break;
    }

    case 'courses': {
      schemas.push(buildCourseSchema(entry, lang));
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          { name: lang === 'fr' ? 'École' : 'Academy', url: `${SITE_URL}/ecole` },
          { name: d.course_type },
          { name: lang === 'fr' ? d.title_fr : d.title_en },
        ]),
      );
      break;
    }

    case 'commerce': {
      schemas.push(buildProductSchema(entry, lang));
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          { name: 'Commerce', url: `${SITE_URL}/commerce` },
          { name: d.commerce_type, url: `${SITE_URL}/commerce/${d.commerce_type}` },
          { name: lang === 'fr' ? d.title_fr : d.title_en },
        ]),
      );
      break;
    }

    default:
      schemas.push(
        buildBreadcrumbList([
          { name: lang === 'fr' ? 'Accueil' : 'Home', url: `${SITE_URL}/` },
          { name: d.title_fr ?? 'Page' },
        ]),
      );
  }

  return schemas;
}

export {
  buildBreadcrumbList,
  buildArticle,
  buildCollectionPage,
  buildCollectionPageSchema,
  buildCourse,
  buildCourseSchema,
  buildHowTo,
  buildItemList,
  buildOrganization,
  buildWebSite,
  buildWebApplication,
  buildLocalBusiness,
  buildOffer,
  buildPerson,
  buildPersonFromAuthor,
  buildProfilePage,
  buildProductSchema,
  buildPageOffers,
  buildServiceCatalog,
  buildServicesHubCatalog,
  buildPricingCatalog,
  buildCityService,
  buildContactPage,
  buildWebPage,
  buildFAQPage,
  buildService,
};
