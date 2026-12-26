#!/usr/bin/env node
/**
 * check-jsonld.mjs · Gate CI : validité des données structurées (JSON-LD) du build.
 *
 * Sur chaque page publique indexable de dist/client :
 *   1. syntaxe       : chaque <script type="application/ld+json"> est du JSON valide ;
 *   2. vocabulaire   : @context schema.org, @type connu, aucune valeur vide/null ;
 *   3. requis        : propriétés requises par type (schema.org + exigences Google) ;
 *   4. références    : tout { "@id": … } pointe une entité émise sur la page ; une seule exception, l'établissement de Bordeaux,
 *                      désigné par ce qu'il vend sur place, et décrit sur la page de la ville ;
 *   5. unicité       : une seule Organization, WebSite, BreadcrumbList, FAQPage par page ;
 *   6. couverture    : chaque type de page porte les blocs attendus (Service sur une
 *                      page service, Article + auteur Person sur un article, fil d'Ariane
 *                      partout sauf l'accueil…) ;
 *   7. honnêteté     : FAQPage seulement si la FAQ est visible dans la page ; un prix dans
 *                      une offre seulement s'il est affiché ; expertises d'une fiche auteur
 *                      seulement si elles sont affichées ;
 *   8. fil d'Ariane  : CHAQUE ListItem porte position, name et item (URL absolue du site),
 *                      dernier niveau compris, et le dernier pointe la page elle-même ;
 *   9. identité      : un seul nœud Organization complet par page, référencé par @id
 *                      (provider, publisher, worksFor…) : aucune copie imbriquée ;
 *  10. offres        : toute offre chiffrée porte priceCurrency ; une offre sans prix n'est
 *                      admise que dans un catalogue (itemOffered) ;
 *  11. articles      : auteur Person relié (url + profil), dates, image, éditeur par @id ;
 *  12. interdits     : aucun Review, AggregateRating, Product ni NewsArticle
 *                      (pas d'avis vérifiable, pas de produit, pas d'actualité) ; un VideoObject
 *                      seulement si la page rend la vidéo (<video src> = contentUrl, fichiers dans le build),
 *                      aucun SearchAction (pas de recherche interne) ;
 *  13. page datée    : une page de service, de métier, de formation, de ville ou de cas d'usage porte un seul
 *                      WebPage (#webpage), relié à son auteur et au site, à la date de mise à jour qu'elle affiche ;
 *                      un Article posé à côté le désigne (mainEntityOfPage) au lieu d'en déclarer un second ;
 *  14. ce qui vend   : une page de service, de métier, de formation ou de ville n'est pas un Article ; un Service
 *                      dit ce qui est vendu, et à qui, jamais un mot-clé seul (« Avocat IA ») ; un service de
 *                      catalogue a son lien sur la page, sous le nom affiché (lib/jsonld.mjs → sellingFaults) ;
 *  15. villes        : le siège a sa fiche (sa page, sa position) ; les autres villes, un service rendu à
 *                      distance, dont la zone est la ville ; ce que le siège vend sur place (/implantations/bordeaux/…) est un
 *                      service rendu par l'établissement, pour sa métropole, sans seconde fiche.
 *
 * Usage : node scripts/check-jsonld.mjs [--dist <dossier>] [--report] [--json]
 * Exit  : 0 propre · 1 erreur(s) · 2 dist/client absent.
 * Épreuve : scripts/tests/check-jsonld.test.mjs (une page saine par type, puis chaque faute, une à une).
 */

import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { scanDist, isIndexable, textOf, normalizePath, SITE_ORIGIN, DIST } from './lib/dist-scan.mjs';
import { ARTICLE_TYPES, BLOG_ARTICLE_TYPES, CITY_PATH, LOCAL_SERVICE_PATH, mainOf, sellingFaults, squash, topLevel, typesOf, walkNodes } from './lib/jsonld.mjs';
import { dayLabel } from '../src/lib/seo/lastmod.mjs';

const SITE_NAME = 'Waimia';
const FOUNDER_NAME = 'Simon Beros';
/** Pages hub de services (miroir de src/lib/seo/service-catalog.ts → SERVICE_HUB_PATHS). */
const HUB_PATHS = new Set([
  '/services/systemes-operationnels-ia',
  '/services/prospection-automatisee',
  '/services/ia-marketing',
]);

const VERBOSE = process.argv.includes('--report');
const AS_JSON = process.argv.includes('--json');

// Types acceptés (ceux que le site émet). Un type absent de cette liste est une faute de
// frappe ou un nouveau type à déclarer ici avec ses propriétés requises.
const REQUIRED = {
  Organization: ['name', 'url'],
  WebSite: ['name', 'url'],
  // `address` : exigée seulement sur l'entité du siège (cf plus bas) ; une ville desservie
  // sans bureau n'a pas d'adresse postale.
  ProfessionalService: ['name', 'url', 'areaServed'],
  LocalBusiness: ['name', 'address'],
  Service: ['name', 'description', 'provider', 'areaServed', 'serviceType'],
  OfferCatalog: ['name', 'itemListElement'],
  Offer: [],
  Article: ['headline', 'author', 'datePublished', 'dateModified', 'publisher', 'image'],
  BlogPosting: ['headline', 'author', 'datePublished', 'dateModified', 'publisher', 'image'],
  TechArticle: ['headline', 'author', 'datePublished', 'dateModified', 'publisher', 'image'],
  NewsArticle: ['headline', 'author', 'datePublished', 'dateModified', 'publisher', 'image'],
  ScholarlyArticle: ['name'],
  BreadcrumbList: ['itemListElement'],
  FAQPage: ['mainEntity'],
  // Vidéo : champs requis par Google (name, thumbnailUrl, uploadDate) + description et contentUrl.
  VideoObject: ['name', 'description', 'thumbnailUrl', 'uploadDate', 'contentUrl'],
  Person: ['name'],
  ProfilePage: ['mainEntity'],
  Course: ['name', 'description', 'provider'],
  HowTo: ['name', 'step'],
  ItemList: ['itemListElement'],
  CollectionPage: ['name'],
  WebPage: ['name', 'url'],
  ContactPage: ['name'],
  AboutPage: ['name'],
  Book: ['name'],
  Event: ['name', 'startDate', 'location'],
};
// Types et propriétés interdits : le site n'a ni avis vérifiable, ni produit, ni vidéo, ni
// recherche interne. NewsArticle : réservé aux billets /blog/ `type: "actualite"` (voir
// NEWS_ALLOWED_PATH ; check-news.mjs garantit qu'aucun autre billet n'en émet). Les baliser serait une donnée structurée trompeuse.
// WebApplication et SoftwareApplication : Google exige une note ou des avis, que le site n'a pas.
const FORBIDDEN_TYPES = new Set(['Review', 'AggregateRating', 'Rating', 'Product', 'NewsArticle', 'SearchAction', 'WebApplication', 'SoftwareApplication']);
/** Seules les pages /blog/<slug> peuvent émettre un NewsArticle. */
const NEWS_ALLOWED_PATH = /^\/blog\/[^/]+$/;
const FORBIDDEN_PROPS = new Set(['review', 'aggregateRating', 'reviewRating', 'video', 'potentialAction']);
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const HQ_ID = `${SITE_ORIGIN}/#localbusiness`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
// Couplage : « bordeaux » doit rester le slug de SITE.city (src/site.config.ts, HQ_CITY_SLUG dans
// src/lib/seo/schema-builder.ts) ; ce script .mjs ne peut pas importer ces modules TypeScript.
const HQ_PATH = '/implantations/bordeaux';
/** Zone de ce que le siège vend sur place (HQ_AREA_SERVED, src/lib/seo/schema-builder.ts). */
const HQ_ZONE = 'Bordeaux Métropole';
/** Pages qui affichent leur date de mise à jour et leur auteur : elles portent un WebPage daté. */
const DATED_PATH = /^\/(?:services|secteurs|formations|implantations|cas-usages)\/.+/;
/** Propriétés qui doivent RÉFÉRENCER l'Organization du site (jamais en recopier une). */
const ORG_REF_PROPS = ['provider', 'publisher', 'worksFor', 'parentOrganization', 'seller'];
const SINGLETONS = ['Organization', 'WebSite', 'WebPage', 'Service', 'BreadcrumbList', 'FAQPage', 'ProfessionalService', 'OfferCatalog'];

/** Slugs des ressources verrouillées : un fichier `src/data/lead-magnets/<slug>.ts` par ressource (hors types.ts). */
const GATED_RESOURCES = new Set(
  readdirSync(new URL('../src/data/lead-magnets/', import.meta.url))
    .filter((f) => f.endsWith('.ts') && f !== 'types.ts')
    .map((f) => f.replace(/\.ts$/, '')),
);

/** Blocs attendus par type de page : [test(pathname), [types dont au moins un par groupe], libellé]. */
const COVERAGE = [
  [(p) => true, [['Organization'], ['WebSite']], 'toute page'],
  [(p) => p !== '/', [['BreadcrumbList']], 'toute page sauf accueil'],
  [(p) => p === '/', [['ProfessionalService']], 'accueil'],
  [(p) => /^\/services\/.+/.test(p), [['Service']], 'page service'],
  [(p) => /^\/secteurs\/.+/.test(p), [['Service']], 'page métier'],
  [(p) => /^\/formations\/.+/.test(p), [['Course']], 'page formation'],
  [(p) => /^\/blog\/.+/.test(p), [BLOG_ARTICLE_TYPES], 'article de blog'],
  [(p) => /^\/ressources\/(guides|comparatifs|diagnostics)\/.+/.test(p), [ARTICLE_TYPES], 'ressource éditoriale'],
  // Ressources verrouillées (fichier livré par e-mail, aucune application en ligne) : Article, pas WebApplication.
  [(p) => /^\/ressources\/outils\/.+/.test(p) && GATED_RESOURCES.has(p.split('/').pop()), [ARTICLE_TYPES], 'ressource à télécharger'],
  // Outils interactifs : Article aussi. Google exige une note ou des avis pour WebApplication et
  // SoftwareApplication ; sans avis réels, ce bloc est une erreur de balisage (audit Semrush du 9 octobre 2026).
  [(p) => /^\/ressources\/outils\/.+/.test(p) && !GATED_RESOURCES.has(p.split('/').pop()), [ARTICLE_TYPES], 'outil interactif'],
  [(p) => /^\/cas-clients\/.+/.test(p), [ARTICLE_TYPES], 'cas client'],
  [(p) => /^\/equipe\/.+/.test(p), [['Person'], ['ProfilePage']], 'page auteur'],
  [(p) => DATED_PATH.test(p), [['WebPage']], 'page datée'],
  // Siège (Bordeaux) : ProfessionalService avec adresse. Autres villes, sans bureau : Service (areaServed).
  [(p) => p === HQ_PATH, [['ProfessionalService']], 'page implantation du siège'],
  [(p) => CITY_PATH.test(p) && p !== HQ_PATH, [['Service']], 'page implantation (ville desservie)'],
  [(p) => LOCAL_SERVICE_PATH.test(p), [['Service']], 'prestation du siège'],
  [(p) => /^\/audit-/.test(p), [['Service']], "page d'audit"],
  [(p) => p === '/tarifs', [['OfferCatalog']], 'tarifs'],
  [(p) => p === '/services', [['OfferCatalog']], 'catalogue des services'],
  [(p) => p === '/contact', [['ContactPage']], 'contact'],
];

const ISO_DATE = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?$/;
const URL_PROPS = new Set(['url', 'item', 'sameAs', 'logo', 'image', '@id', 'mainEntityOfPage', 'contentUrl', 'thumbnailUrl']);

function visibleText(html) {
  return textOf(mainOf(html).replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' '));
}

/** « 1er décembre 2026 », comme la page l'écrit. */
const longDay = (iso) => dayLabel(String(iso).slice(0, 10)).replace(/\s/g, ' ').replace(/^1 /, '1er ');
/** Les dates de mise à jour que la page affiche. */
const shownUpdates = (text) => [...text.matchAll(/mise? à jour le (\d{1,2}(?:er)? \p{L}+ \d{4})/giu)].map(([, day]) => day);

function checkPage(page) {
  const errors = [];
  const err = (rule, msg) => errors.push({ rule, msg });

  const blocks = [];
  for (const b of page.jsonLd) {
    if (!b.ok) {
      err('syntaxe', `JSON invalide (${b.error}) : ${b.raw}`);
      continue;
    }
    blocks.push(...topLevel(b.data));
  }

  const ids = new Set();
  for (const b of blocks) for (const { node } of walkNodes(b)) if (node['@id'] && Object.keys(node).length > 1) ids.add(node['@id']);

  const text = visibleText(page.html);
  const textSquashed = squash(text);
  const topTypes = [];

  for (const block of blocks) {
    const bt = typesOf(block);
    topTypes.push(...bt);
    if (block['@context'] !== 'https://schema.org') err('vocabulaire', `${bt.join('+') || '?'} : @context absent ou différent de https://schema.org`);
    if (bt.length === 0) err('vocabulaire', 'bloc de premier niveau sans @type');

    for (const { node, path } of walkNodes(block)) {
      const where = `${bt.join('+')}${path ? '.' + path : ''}`;
      const nt = typesOf(node);

      // Référence pure { "@id": … } : doit pointer une entité de la page. L'établissement a sa fiche sur la page de sa ville, et là seulement.
      const keys = Object.keys(node);
      if (keys.length === 1 && keys[0] === '@id') {
        if (!ids.has(node['@id']) && !(node['@id'] === HQ_ID && LOCAL_SERVICE_PATH.test(page.pathname))) err('références', `${where} référence ${node['@id']}, entité absente de la page`);
        continue;
      }

      for (const [k, v] of Object.entries(node)) {
        if (v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0)) {
          err('vocabulaire', `${where}.${k} est vide`);
        }
        if (typeof v === 'string' && /undefined|\[object Object\]|NaN/.test(v)) err('vocabulaire', `${where}.${k} contient « ${v.slice(0, 40)} »`);
        if (URL_PROPS.has(k)) {
          for (const u of [].concat(v)) {
            if (typeof u === 'string' && !/^https?:\/\//.test(u)) err('vocabulaire', `${where}.${k} n'est pas une URL absolue : ${u}`);
          }
        }
        if (k === 'image' || k === 'logo' || k === 'contentUrl' || k === 'thumbnailUrl') {
          for (const u of [].concat(v)) {
            const url = typeof u === 'string' ? u : u && typeof u === 'object' ? u.url : null;
            if (typeof url !== 'string' || !url.startsWith(SITE_ORIGIN + '/') || url.startsWith(SITE_ORIGIN + '/api/')) continue;
            const file = join(DIST, url.slice(SITE_ORIGIN.length + 1).split('?')[0]);
            if (!existsSync(file)) err('requis', `${where}.${k} pointe un fichier absent du build : ${url}`);
          }
        }
        if (/^date|Date$/.test(k) && typeof v === 'string' && !ISO_DATE.test(v)) err('vocabulaire', `${where}.${k} n'est pas une date ISO : ${v}`);
      }

      for (const t of nt) {
        if (FORBIDDEN_TYPES.has(t) && !(t === 'NewsArticle' && NEWS_ALLOWED_PATH.test(page.pathname))) {
          err('interdits', `${where} : type « ${t} » interdit sur ce site`);
          continue;
        }
        if (!(t in REQUIRED) && !KNOWN_NESTED.has(t)) err('vocabulaire', `${where} : type inconnu « ${t} » (à déclarer dans check-jsonld.mjs)`);
        for (const prop of REQUIRED[t] || []) {
          // Les entités imbriquées légères (publisher, worksFor…) ne sont pas tenues au complet.
          if (path) continue;
          if (node[prop] === undefined) err('requis', `${where} (${t}) : propriété « ${prop} » manquante`);
        }
      }

      for (const k of keys) if (FORBIDDEN_PROPS.has(k)) err('interdits', `${where}.${k} : propriété interdite sur ce site`);

      // Identité : l'Organization du site n'existe qu'en UN nœud complet ; partout ailleurs
      // elle est référencée par @id (jamais recopiée avec un nom, une URL, un logo).
      for (const prop of ORG_REF_PROPS) {
        for (const v of [].concat(node[prop] ?? [])) {
          if (!v || typeof v !== 'object') continue;
          const isSite = v['@id'] === ORG_ID || v.name === SITE_NAME || v.url === SITE_ORIGIN;
          if (isSite && !(Object.keys(v).length === 1 && v['@id'] === ORG_ID)) {
            err('identité', `${where}.${prop} recopie l'Organization du site au lieu de la référencer par @id`);
          }
        }
      }
      if (nt.includes('Organization') && path && (node.name === SITE_NAME || node['@id'] === ORG_ID)) {
        err('identité', `${where} : deuxième nœud Organization « ${SITE_NAME} » sur la page`);
      }
      const provider = LOCAL_SERVICE_PATH.test(page.pathname) ? HQ_ID : ORG_ID;
      if (nt.includes('Service') && !path && node.provider?.['@id'] !== provider) {
        err('identité', `${where} (Service) : provider doit référencer ${provider}`);
      }
      if (nt.includes('ProfessionalService')) {
        if (node['@id'] === HQ_ID && !node.address) err('requis', `${where} : entité du siège sans adresse`);
        if (node['@id'] === HQ_ID && !(node.geo?.latitude && node.geo?.longitude)) err('villes', `${where} : entité du siège sans position (geo)`);
        if (node['@id'] === HQ_ID && node.url !== SITE_ORIGIN + HQ_PATH) err('villes', `${where} : url ${node.url}, alors que la page du siège est ${HQ_PATH}`);
        if (node['@id'] !== HQ_ID && node.address) err('honnêteté', `${where} : adresse postale sur une ville sans bureau`);
      }
      if (nt.includes('WebSite') && !path && (!node.publisher || !node.inLanguage)) err('requis', `${where} (WebSite) : publisher ou inLanguage manquant`);

      if (nt.includes('Offer') || nt.includes('AggregateOffer')) {
        const hasPrice = node.price !== undefined || node.priceSpecification !== undefined || node.lowPrice !== undefined;
        // Une offre sans prix n'est admise que comme entrée de catalogue (elle désigne un service).
        if (!hasPrice && !node.itemOffered) err('offres', `${where} (Offer) : ni prix ni itemOffered`);
        if (hasPrice && !node.priceCurrency) err('offres', `${where} (Offer) : prix sans priceCurrency`);
        for (const spec of [].concat(node.priceSpecification ?? [])) {
          if (spec && typeof spec === 'object' && !spec.priceCurrency) err('offres', `${where}.priceSpecification : priceCurrency manquant`);
        }
        if (node.highPrice !== undefined || node.priceSpecification?.maxPrice !== undefined) {
          // Un plafond n'est balisé que s'il est affiché (contrôle « prix affiché » ci-dessous).
        }
        // Un prix balisé doit être AFFICHÉ sur la page (0 = gratuit, toléré si « gratuit » est écrit).
        const amounts = [node.price, node.lowPrice, node.highPrice, node.priceSpecification?.price, node.priceSpecification?.minPrice, node.priceSpecification?.maxPrice]
          .filter((x) => x !== undefined && x !== null)
          .map((x) => Number(x));
        for (const amount of amounts) {
          if (Number.isNaN(amount)) continue;
          const shown = amount === 0 ? /gratuit|offert|0\s?€/i.test(text) : textSquashed.includes(String(amount));
          if (!shown) err('honnêteté', `${where} : prix ${amount} balisé mais non affiché dans la page`);
        }
      }
    }

    if (bt.includes('BreadcrumbList')) {
      const items = [].concat(block.itemListElement || []);
      if (items.length < 2) err('requis', 'BreadcrumbList : moins de 2 éléments');
      items.forEach((it, i) => {
        if (it.position !== i + 1) err('requis', `BreadcrumbList : position ${it.position} à l'index ${i}`);
        if (!it.name) err('requis', `BreadcrumbList : élément ${i + 1} sans name`);
        // Chaque niveau porte `item`, dernier compris (Search Console : « Champ "item" manquant »).
        if (typeof it.item !== 'string' || !it.item) err("fil d'Ariane", `ListItem ${i + 1} (« ${it.name} ») sans item (URL)`);
      });
      const last = items[items.length - 1];
      if (last && typeof last.item === 'string' && normalizePath(last.item.slice(SITE_ORIGIN.length)) !== page.pathname) {
        err("fil d'Ariane", `dernier ListItem pointe ${last.item}, pas la page ${page.pathname}`);
      }
    }

    // VideoObject honnête : la page affiche la vidéo balisée (balise <video> de même src).
    if (bt.includes('VideoObject') && typeof block.contentUrl === 'string' && block.contentUrl.startsWith(SITE_ORIGIN + '/')) {
      const src = block.contentUrl.slice(SITE_ORIGIN.length).split('?')[0];
      const shown = new RegExp(`<video[^>]*\\ssrc="${src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(page.html);
      if (!shown) err('honnêteté', `VideoObject : vidéo ${src} balisée mais non affichée dans la page`);
      if (block.duration !== undefined && !/^PT(\d+H)?(\d+M)?(\d+S)?$/.test(block.duration)) err('vocabulaire', `VideoObject : duration n'est pas une durée ISO 8601 : ${block.duration}`);
    }

    if (bt.includes('FAQPage')) {
      const qs = [].concat(block.mainEntity || []);
      if (qs.length === 0) err('requis', 'FAQPage : aucune question');
      for (const q of qs) {
        if (!q.name || !q.acceptedAnswer?.text) err('requis', `FAQPage : question incomplète « ${String(q.name).slice(0, 50)} »`);
        else if (!textSquashed.includes(squash(q.name))) err('honnêteté', `FAQPage : question non visible dans la page « ${q.name.slice(0, 60)} »`);
      }
    }

    if (bt.some((t) => ARTICLE_TYPES.includes(t))) {
      const a = block.author;
      const authors = [].concat(a || []);
      if (!authors.some((x) => typesOf(x).includes('Person') && x.name && x.url && x['@id'])) {
        err('articles', `${bt.join('+')} : auteur Person relié (name + url + @id) manquant`);
      }
      for (const x of authors) {
        if (x?.name === FOUNDER_NAME && !(Array.isArray(x.sameAs) && x.sameAs.some((u) => /linkedin\.com\/in\//.test(u)))) {
          err('articles', `${bt.join('+')} : auteur ${FOUNDER_NAME} sans sameAs vers son profil LinkedIn`);
        }
      }
      if (!block.mainEntityOfPage) err('articles', `${bt.join('+')} : mainEntityOfPage manquant`);
      if (!block.description) err('articles', `${bt.join('+')} : description manquante`);
      if ([].concat(block.image || []).length === 0) err('articles', `${bt.join('+')} : image manquante`);
      if (typeof block.headline === 'string' && block.headline.length > 110) err('requis', `${bt.join('+')} : headline > 110 caractères`);
      if (block.dateModified && block.datePublished && String(block.dateModified) < String(block.datePublished).slice(0, 10)) {
        err('requis', `${bt.join('+')} : dateModified antérieure à datePublished`);
      }
    }

    // Fiche auteur : seules les expertises affichées sur la page sont balisées.
    if (bt.includes('Person') && /^\/equipe\//.test(page.pathname)) {
      for (const k of [].concat(block.knowsAbout || [])) {
        if (!textSquashed.includes(squash(k))) err('honnêteté', `Person.knowsAbout « ${k} » non affiché sur la fiche`);
      }
      if (!block.jobTitle || !block.worksFor) err('requis', 'Person (fiche auteur) : jobTitle ou worksFor manquant');
    }

    // Page hub de services : catalogue de ses services enfants.
    if (bt.includes('Service') && HUB_PATHS.has(page.pathname) && !block.hasOfferCatalog?.itemListElement?.length) {
      err('couverture', 'page hub : Service sans hasOfferCatalog');
    }

    if (bt.includes('HowTo') && [].concat(block.step || []).some((s) => !s.text && !s.name)) err('requis', 'HowTo : étape sans texte');
  }

  // Identité : exactement un nœud Organization complet, avec son @id.
  const orgNodes = blocks.filter((b) => typesOf(b).includes('Organization'));
  if (orgNodes.length === 1 && orgNodes[0]['@id'] !== ORG_ID) err('identité', `Organization sans @id ${ORG_ID}`);

  for (const t of SINGLETONS) {
    const n = topTypes.filter((x) => x === t).length;
    if (n > 1) err('unicité', `${n} blocs ${t} sur la page (1 attendu)`);
  }

  for (const [test, groups, label] of COVERAGE) {
    if (!test(page.pathname)) continue;
    for (const group of groups) {
      if (!group.some((t) => topTypes.includes(t))) err('couverture', `${label} : bloc ${group.join(' / ')} manquant`);
    }
  }

  for (const { rule, msg } of sellingFaults({ pathname: page.pathname, html: page.html, blocks })) err(rule, msg);

  // La page elle-même : une seule identité, datée du jour qu'elle affiche.
  const self = SITE_ORIGIN + page.pathname;
  const webPage = blocks.find((b) => typesOf(b).includes('WebPage'));
  if (DATED_PATH.test(page.pathname) && webPage) {
    if (webPage['@id'] !== `${self}#webpage` || webPage.url !== self) err('page datée', `WebPage : @id ou url ne désigne pas ${self}`);
    if (!webPage.author?.['@id'] || webPage.isPartOf?.['@id'] !== WEBSITE_ID) err('page datée', 'WebPage : author ou isPartOf sans référence (@id)');
    const shown = shownUpdates(text);
    if (!webPage.dateModified) err('page datée', 'WebPage sans dateModified');
    else if (!shown.includes(longDay(webPage.dateModified))) err('page datée', `WebPage : dateModified ${webPage.dateModified}, la page affiche ${shown.join(', ') || 'aucune date de mise à jour'}`);
    for (const a of blocks.filter((b) => typesOf(b).some((t) => BLOG_ARTICLE_TYPES.includes(t)))) {
      if (a.mainEntityOfPage?.['@id'] !== webPage['@id']) err('page datée', `${typesOf(a).join('+')} : mainEntityOfPage déclare une seconde page (${a.mainEntityOfPage?.['@id']})`);
    }
  }

  // Une ville : le siège parle de sa fiche, une autre d'un service rendu à distance, dont la zone est la ville.
  if (page.pathname === HQ_PATH && webPage && webPage.about?.['@id'] !== HQ_ID) err('villes', `WebPage du siège : about doit désigner ${HQ_ID}`);
  if (CITY_PATH.test(page.pathname) && page.pathname !== HQ_PATH) {
    for (const s of blocks.filter((b) => typesOf(b).includes('Service'))) {
      const zones = [].concat(s.areaServed ?? []).map((zone) => zone.name);
      if (zones.length !== 1 || !page.h1s.some((h) => squash(h).includes(squash(zones[0])))) err('villes', `Service : zone servie « ${zones.join(', ')} », et non la ville de la page`);
      if (!/à distance/i.test(`${s.name} ${s.serviceType}`)) err('villes', `Service « ${s.name} » : aucun bureau dans cette ville, dire « à distance »`);
    }
  }

  // Ce que le siège vend sur place : un service pour sa métropole. Sa fiche n'est pas recopiée, et une ville sans bureau n'a pas de page de ce genre.
  if (LOCAL_SERVICE_PATH.test(page.pathname)) {
    if (!page.pathname.startsWith(`${HQ_PATH}/`)) err('villes', `prestation sur place dans une ville sans bureau : le seul établissement est à ${HQ_PATH}`);
    if (blocks.some((b) => [...walkNodes(b)].some(({ node }) => typesOf(node).includes('ProfessionalService')))) err('villes', `seconde fiche de l'établissement : elle est sur ${HQ_PATH}, son identifiant suffit ici`);
    for (const s of blocks.filter((b) => typesOf(b).includes('Service'))) {
      const zones = [].concat(s.areaServed ?? []).map((zone) => zone.name);
      if (zones.join() !== HQ_ZONE) err('villes', `Service : zone servie « ${zones.join(', ')} », et non ${HQ_ZONE}`);
    }
  }

  // Le fil d'Ariane structuré ne doit lister que des URL du site.
  for (const b of blocks.filter((x) => typesOf(x).includes('BreadcrumbList'))) {
    for (const it of [].concat(b.itemListElement || [])) {
      if (typeof it.item === 'string' && !it.item.startsWith(SITE_ORIGIN)) err('requis', `BreadcrumbList : URL hors site ${it.item}`);
    }
  }

  return { errors, types: topTypes };
}

// Types légitimes uniquement en position imbriquée (pas de propriétés requises ici).
const KNOWN_NESTED = new Set([
  'PostalAddress', 'ImageObject', 'ListItem', 'Question', 'Answer', 'City', 'Country', 'AdministrativeArea', 'Place',
  'HowToStep', 'HowToSupply', 'PriceSpecification', 'UnitPriceSpecification', 'MonetaryAmount', 'CourseInstance',
  'Audience', 'ContactPoint', 'VirtualLocation', 'GeoCoordinates', 'OpeningHoursSpecification', 'EntryPoint',
  'SearchAction', 'Thing', 'DefinedTerm', 'OfferCatalog', 'AggregateOffer', 'Brand', 'Language', 'PropertyValue',
]);

const { pages } = scanDist();
const indexable = pages.filter(isIndexable);
const results = indexable.map((p) => ({ pathname: p.pathname, ...checkPage(p) }));
const failing = results.filter((r) => r.errors.length > 0);
const total = failing.reduce((n, r) => n + r.errors.length, 0);

if (AS_JSON) {
  console.log(JSON.stringify({ pages: indexable.length, errors: total, failing }, null, 2));
  process.exit(total > 0 ? 1 : 0);
}

const LINE = '═'.repeat(68);
console.log(`\n${LINE}`);
console.log(`  check:jsonld : données structurées sur ${DIST}`);
console.log(`  Pages indexables : ${indexable.length} · blocs JSON-LD : ${results.reduce((n, r) => n + r.types.length, 0)}`);
console.log(LINE);

const byRule = {};
for (const r of failing) for (const e of r.errors) (byRule[e.rule] ||= []).push({ pathname: r.pathname, msg: e.msg });
for (const [rule, list] of Object.entries(byRule)) {
  console.log(`\n[${list.length}] ${rule}`);
  for (const v of VERBOSE ? list : list.slice(0, 6)) console.log(`  ✗ ${v.pathname} : ${v.msg}`);
  if (!VERBOSE && list.length > 6) console.log(`  … et ${list.length - 6} autre(s). Ajoute --report pour tout voir.`);
}

console.log(`\n${LINE}`);
if (total > 0) {
  console.log(`✗  ${total} erreur(s) JSON-LD sur ${failing.length} page(s) : exit 1`);
  console.log(LINE);
  process.exit(1);
}
console.log(`✓  JSON-LD valide sur ${indexable.length} pages : exit 0`);
console.log(LINE);
