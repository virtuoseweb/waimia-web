/**
 * Lecture d'un PDF sans navigateur, pour les tests : le texte de chaque page (par la table ToUnicode, ce qu'un lecteur
 * copie), ses liens, ses champs, ses polices ; le contenu d'une archive zip ; et « cette adresse est-elle une page servie ? »,
 * d'après les sources du site (aucun build nécessaire).
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateRawSync } from 'node:zlib';
import { PDFArray, PDFDict, PDFDocument, PDFName, PDFRawStream, decodePDFRawStream } from 'pdf-lib';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const N = (x) => PDFName.of(x);
const clair = (flux) => Buffer.from(flux instanceof PDFRawStream ? decodePDFRawStream(flux).decode() : flux.getUnencodedContents()).toString('latin1');

/** Glyphe (en hexadécimal) → caractères, pour une police. */
function table(police) {
  const cmap = police.lookup(N('ToUnicode'));
  const t = new Map();
  if (!cmap) return t;
  const texte = (u) => u.match(/.{4}/g).map((x) => String.fromCharCode(parseInt(x, 16))).join('');
  for (const [, genre, bloc] of clair(cmap).matchAll(/begin(bfchar|bfrange)([^]*?)end\1/g)) {
    if (genre === 'bfchar') for (const [, g, u] of bloc.matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g)) t.set(g.toUpperCase(), texte(u));
    // une plage : des glyphes qui se suivent, avec un départ ou une liste
    else for (const [, a, z, u, liste] of bloc.matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(?:<([0-9A-Fa-f]+)>|\[([^\]]*)\])/g)) {
      const suite = liste?.match(/[0-9A-Fa-f]+/g);
      for (let g = parseInt(a, 16), i = 0; g <= parseInt(z, 16); g++, i++) t.set(g.toString(16).toUpperCase().padStart(4, '0'), suite ? texte(suite[i]) : texte(u.slice(0, -4) + (parseInt(u.slice(-4), 16) + i).toString(16).padStart(4, '0')));
    }
  }
  return t;
}
function texteDe(page) {
  const polices = page.node.Resources()?.lookup(N('Font'));
  const tables = new Map(polices instanceof PDFDict ? polices.keys().map((k) => [k.asString().slice(1), table(polices.lookup(k))]) : []);
  const c = page.node.Contents();
  const contenu = (c instanceof PDFArray ? c.asArray().map((r) => page.doc.context.lookup(r)) : [c]).map(clair).join('\n');
  const morceaux = [];
  let t = new Map();
  for (const [, nom, suite, seul] of contenu.matchAll(/\/([^\s/<>[\]()]+)\s+[\d.]+\s+Tf|\[((?:\s*(?:<[0-9A-Fa-f]*>|-?[\d.]+))*)\s*\]\s*TJ|<([0-9A-Fa-f]+)>\s*Tj/g)) {
    if (nom) t = tables.get(nom) ?? new Map();
    else morceaux.push([...(seul ? `<${seul}>` : suite).matchAll(/<([0-9A-Fa-f]*)>/g)].flatMap(([, h]) => h.toUpperCase().match(/.{4}/g) ?? []).map((g) => t.get(g) ?? '').join(''));
  }
  return morceaux.join(' ');
}

export async function lirePdf(octets) {
  const doc = await PDFDocument.load(octets, { updateMetadata: false });
  const pages = doc.getPages().map((page) => {
    const annotations = page.node.Annots();
    const liste = annotations ? Array.from({ length: annotations.size() }, (_, i) => annotations.lookup(i)) : [];
    const de = (type) => liste.filter((a) => a.get(N('Subtype')) === N(type));
    return {
      l: page.getWidth(),
      h: page.getHeight(),
      get texte() { return texteDe(page); },
      liens: de('Link').flatMap((a) => {
        const uri = a.lookup(N('A'))?.lookup(N('URI'))?.decodeText();
        const [x, y, x2, y2] = a.lookup(N('Rect')).asArray().map((n) => n.asNumber());
        return uri ? [{ uri, l: x2 - x, h: y2 - y }] : [];
      }),
      champs: de('Widget').map((a) => a.lookup(N('TU'))?.decodeText() ?? ''),
    };
  });
  // Toute police nommée dans le fichier, champs compris, et si son dessin y est.
  const polices = new Map();
  for (const [, o] of doc.context.enumerateIndirectObjects()) {
    if (!(o instanceof PDFDict) || o.get(N('Type')) !== N('Font') || o.get(N('Subtype')) === N('Type0')) continue;
    const d = o.lookup(N('FontDescriptor'));
    const nom = o.get(N('BaseFont'))?.asString() ?? '?';
    polices.set(nom, (polices.get(nom) ?? true) && Boolean(d && ['FontFile', 'FontFile2', 'FontFile3'].some((k) => d.has(N(k)))));
  }
  const signets = [];
  const suivre = (o) => { for (let e = o?.lookup(N('First')); e; e = e.lookup(N('Next'))) { signets.push(e.lookup(N('Title')).decodeText()); suivre(e); } };
  suivre(doc.catalog.lookup(N('Outlines')));
  return { doc, pages, polices, signets, langue: doc.catalog.lookup(N('Lang'))?.decodeText() };
}

/** Fichiers d'une archive zip : nom → octets. */
export function lireZip(b) {
  const fin = b.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
  const fichiers = new Map();
  for (let i = 0, p = b.readUInt32LE(fin + 16); i < b.readUInt16LE(fin + 10); i++) {
    const [methode, taille, nom, extra, note, debut] = [b.readUInt16LE(p + 10), b.readUInt32LE(p + 20), b.readUInt16LE(p + 28), b.readUInt16LE(p + 30), b.readUInt16LE(p + 32), b.readUInt32LE(p + 42)];
    const cle = b.toString('utf8', p + 46, p + 46 + nom);
    const ici = debut + 30 + b.readUInt16LE(debut + 26) + b.readUInt16LE(debut + 28);
    const brut = b.subarray(ici, ici + taille);
    if (!cle.endsWith('/')) fichiers.set(cle, methode ? inflateRawSync(brut) : brut);
    p += 46 + nom + extra + note;
  }
  return fichiers;
}

const PREFIXES = { '/blog/': 'blog', '/cas-usages/': 'cas-usages', '/cas-clients/': 'cases', '/formations/': 'formations', '/services/': 'services', '/ressources/guides/': 'guides', '/ressources/comparatifs/': 'comparatifs', '/ressources/outils/': 'outils', '/ressources/diagnostics/': 'diagnostics' };
const config = readFileSync(join(ROOT, 'astro.config.mjs'), 'utf8');
const redirections = new Set([...config.slice(config.search(/redirects\s*:\s*\{/)).replace(/\/\/[^\n]*/g, '').matchAll(/'(\/[^']*)'\s*:/g)].map((m) => m[1]));
/** Pages d'une collection : le `slug` de l'entrée, sinon le nom de son fichier (règle d'Astro). */
const pagesDe = new Map();
const collection = (dossier) => {
  if (!pagesDe.has(dossier)) {
    const racine = join(ROOT, 'src/content', dossier);
    const entrees = readdirSync(racine, { recursive: true }).filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), JSON.parse(readFileSync(join(racine, f), 'utf8'))]);
    pagesDe.set(dossier, new Set(entrees.filter(([, d]) => !d.draft).map(([f, d]) => d.slug ?? f)));
  }
  return pagesDe.get(dossier);
};

/** Une page du site, ni absente ni redirigée. `chemin` : sans domaine ni paramètres. */
export function pageServie(chemin) {
  const c = chemin.replace(/\/$/, '');
  if (redirections.has(c)) return false;
  if ([`${c}.astro`, `${c}/index.astro`].some((f) => existsSync(join(ROOT, 'src/pages', f)))) return true;
  const [prefixe, dossier] = Object.entries(PREFIXES).find(([p]) => c.startsWith(p)) ?? [];
  return Boolean(dossier) && collection(dossier).has(c.slice(prefixe.length));
}
