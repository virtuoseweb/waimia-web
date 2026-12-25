/**
 * papier.ts · le nouveau design (@waimia/papier), monté depuis les contenus de la construction en cours.
 *
 * Une route demande `pagePapier('secteurs', 'batiment')`. Elle reçoit le contenu converti (titre, description,
 * dates) et la page à donner à `layouts/Papier.astro`. Le paquet ne connaît pas Astro : il reçoit d'ici les
 * collections passées par leurs schémas, et le code du site qui décide de ce qui s'affiche. Un nom manquant
 * arrête la construction. `packages/papier/bin/importe.mjs` donne la même chose sans construire le site.
 */
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { getCollection, type CollectionKey } from 'astro:content';
import type { Contenu, PagePapier } from '@waimia/papier';
import { COLLECTIONS, ouvre, type Entree, type Papier } from '@waimia/papier/site';
import * as gabarits from '@waimia/ds-kernel/templates';
import * as aEviter from '../data/depublished';
import * as conversion from '../data/conversion';
import * as eeat from '../data/eeat-proposals';
import * as casDuMarche from '../data/market-cases';
import * as prix from '../data/pricing';
import * as taxonomies from '../data/taxonomies';
import dessins from '../data/illustrations.json';
import * as site from '../site.config';
import * as devis from './custom-estimate';
import { listFormations } from './formations';
import * as dessinsDeTete from './hero-illustrations';
import { HREFLANG } from './i18n';
import * as appel from './quick-call';
import { relanceEnabled } from './relance';
import * as references from './resolve-section-refs';
import * as casDesMetiers from './sector-cases';
import * as dates from './seo/lastmod.mjs';
import { computeReadingTime } from './seo/reading-time';
import * as services from './seo/service-catalog';
import * as surtitres from './sur-titre';
import * as gabaritCas from './templates/case-study';
import * as gabaritLanding from './templates/landing';
import * as gabaritMetier from './templates/sector';
import { breadcrumbs, faqPage, videoObject } from './seo';

const RACINE = process.cwd();
const CODE = {
  ...gabarits, ...gabaritMetier, ...gabaritCas, ...gabaritLanding, ...casDesMetiers, ...references, ...surtitres,
  ...appel, ...devis, ...dessinsDeTete, ...dates, ...services, ...prix, ...taxonomies, ...conversion, ...eeat,
  ...casDuMarche, ...aEviter, ...site,
};
const ressources = import.meta.glob<{ data?: unknown }>('../data/lead-magnets/*.ts');

// L'ordre des contenus décide des pages voisines : celui des fichiers, dossier par dossier, comme sur le disque.
const avant = (a: string, b: string): number => {
  const [x, y] = [`${a}.json`.split('/'), `${b}.json`.split('/')];
  const i = x.findIndex((nom, k) => nom !== y[k]);
  return i < 0 ? 0 : x[i] < (y[i] ?? '') ? -1 : 1;
};

async function lis(collection: string): Promise<Entree[]> {
  // Les formations ont leur propre chargeur et prennent leur adresse au nom du fichier.
  if (collection === 'formations') {
    return listFormations().map(({ id, data }) => ({ collection, id, rel: id, data })).sort((a, b) => avant(a.rel, b.rel));
  }
  // Une collection vidée n'a plus de dossier dans git (les témoignages) : l'interroger écrirait une fausse alerte.
  if (!existsSync(path.join(RACINE, 'src/content', collection))) return [];
  const entrees = await getCollection(collection as CollectionKey);
  return entrees
    .map((e) => {
      const data = e.data as Record<string, unknown>;
      const rel = path.relative(`src/content/${collection}`, e.filePath ?? '').replace(/\.json$/, '');
      return { collection, id: (data.slug as string | undefined) || rel, rel, data };
    })
    .sort((a, b) => avant(a.rel, b.rel));
}

async function prepare(): Promise<Papier> {
  const contenus = new Map(await Promise.all(COLLECTIONS.map(async (c) => [c, await lis(c)] as const)));
  // sharp vient avec astro (pnpm strict), comme dans src/integrations/responsive-images.mjs.
  const depuisAstro = createRequire(createRequire(path.join(RACINE, 'package.json')).resolve('astro/package.json'));
  return ouvre({
    SITE: RACINE,
    contenus: (collection) => contenus.get(collection) ?? [],
    CODE,
    aimant: async (id) => (await ressources[`../data/lead-magnets/${id}.ts`]?.())?.data,
    computeReadingTime,
    illustrations: dessins.illustrations,
    sharp: depuisAstro('sharp'),
    relance: relanceEnabled(),
  });
}

// Le paquet ne s'ouvre qu'une fois par construction : la liste des pages et les dessins récents servent à toutes.
let papier: Promise<Papier> | undefined;
export const ouvrePapier = (): Promise<Papier> => (papier ??= prepare());

interface Figure { img?: string; alt?: string; video?: { src: string; titre?: string; publiee?: string; duree?: string } }
interface Section { bloc?: string; liste?: Array<{ q?: string; r?: string }>; corps?: Array<{ figure?: Figure }> }

const enTexte = (html: string): string => html
  .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();
const sansMarques = (s = ''): string => s
  .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\*\*|`/g, '').replace(/\s+/g, ' ').trim();

/**
 * Les données structurées de ce que la page montre : son fil d'Ariane, ses questions, ses vidéos. Rien de plus :
 * une question balisée que personne ne peut lire est refusée par scripts/check-jsonld.mjs.
 */
function donneesDuCorps({ page: { route }, sections }: Contenu, { corps }: PagePapier): Array<Record<string, unknown>> {
  const S = sections as Section[];
  const fil = /<nav class="fil"[^>]*>([\s\S]*?)<\/nav>/.exec(corps)?.[1] ?? '';
  const niveaux = [...fil.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(([, li]) => ({
    label: enTexte(li),
    url: /href="([^"]+)"/.exec(li)?.[1] ?? route,
  }));
  const questions = S.filter((s) => s.bloc === 'questions').flatMap((s) => s.liste ?? []);
  const figures = S.flatMap((s) => s.corps ?? []).flatMap((b) => b.figure ?? []);
  return [
    ...(niveaux.length ? [breadcrumbs(niveaux)] : []),
    ...(questions.length ? [faqPage(questions.map((x) => ({ q: sansMarques(x.q), a: sansMarques(x.r) })))] : []),
    ...figures.flatMap(({ img, alt, video: v }) => (v?.titre && v.publiee && img && alt
      ? [videoObject({ name: v.titre, description: alt, contentUrl: v.src, thumbnailUrl: img, uploadDate: v.publiee, duration: v.duree, inLanguage: HREFLANG.fr })]
      : [])),
  ];
}

interface PageMontee { contenu: Contenu; page: PagePapier; jsonLd: Array<Record<string, unknown>> }

/**
 * Une page du site dans le nouveau design. `slug` : l'adresse servie du contenu, sans le préfixe de sa collection.
 * `jsonLd` : les données structurées de son corps ; la route y ajoute les siennes (article, service…).
 */
export async function pagePapier(collection: string, slug: string): Promise<PageMontee> {
  const { contenu, page } = await (await ouvrePapier()).page(collection, slug);
  return { contenu, page, jsonLd: donneesDuCorps(contenu, page) };
}

/** Une page qui n'existe qu'une fois ('index-secteurs', 'modeles-ia') : son texte est dans packages/papier/textes. */
export async function pageUnique(nom: string): Promise<PageMontee> {
  const { contenu, page } = await (await ouvrePapier()).unique(nom);
  return { contenu, page, jsonLd: donneesDuCorps(contenu, page) };
}
