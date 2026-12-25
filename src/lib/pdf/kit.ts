// Kit des rapports calculés : une page A5 au dessin des PDF de ressources (packages/papier/pdf), posée par
// pdf-lib + @pdf-lib/fontkit, pur JS : sûr pour le bundle SSR Vercel. Polices, photos et dessins viennent de
// ./assets.generated.ts (aucune lecture de fichier à l'exécution).
//
// Conventions :
//  - tout se compte en px, l'origine en haut à gauche, comme dans la feuille de style des autres PDF (1 px = 0,75 pt) ;
//  - tout texte affiché passe par `fr()` (typographie française) ; les URL jamais ;
//  - rien n'est coupé en silence : une page trop pleine lève PdfLayoutOverflow, et l'e-mail part sans pièce jointe.
import {
  PDFArray,
  PDFDocument,
  PDFHexString,
  PDFName,
  PDFNumber,
  PDFOperator,
  PDFOperatorNames,
  PDFString,
  beginText,
  concatTransformationMatrix,
  drawObject,
  endText,
  popGraphicsState,
  pushGraphicsState,
  rgb,
  setCharacterSpacing,
  setFillingRgbColor,
  setFontAndSize,
  setTextMatrix,
  LineCapStyle,
  type PDFFont,
  type PDFPage,
  type PDFRef,
  type RGB,
} from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { PDF_DESSINS, PDF_DESSINS_INDEX, PDF_PHOTOS, PDF_POLICES, PDF_TITRES } from './assets.generated';
import { AUDIT_RDV_URL, CONTACT_MESSAGE_URL } from '../lead-tools/links';
import { SITE } from '../../site.config';

export class PdfLayoutOverflow extends Error {}

export interface ReportContext {
  /** Destinataire (nommé dans la note de méthode). */
  email: string;
  /** Date du rapport. */
  date: Date;
  /** Langue demandée. Le contenu des outils n'existe qu'en français : rendu en français. */
  lang?: 'fr' | 'en';
}

/* ───── Page et couleurs ───── */
export const L = (148 / 25.4) * 96;
export const H = (210 / 25.4) * 96;
/** Marge gauche et droite, et la colonne entre les deux. */
export const M = 40;
export const COL = L - 2 * M;
const PT = 0.75;
/** Un corps donné en points, comme dans la feuille de style, vers les px. */
export const pt = (x: number): number => (x * 4) / 3;

const hex = (h: string): RGB => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
export const C = {
  papier: hex('#FDFDFB'),
  champ: hex('#18368D'),
  nuit: hex('#0B194F'),
  encre: hex('#0B194F'),
  encre2: hex('#3A4877'),
  clair: hex('#EEF2FC'),
  trait: hex('#A9B6E0'),
  lien: hex('#1E419B'),
  bouton: hex('#D2EE4A'),
  ombre: hex('#0E2160'),
  lum: hex('#FFE7A3'),
  zone: hex('#E3E9F7'),
  piste: hex('#CFDFF1'),
  fondBarre: hex('#E6E9F5'),
  arret: hex('#8FB3E0'),
  heures: hex('#628BD5'),
  prudent: hex('#3B64BC'),
};
/** Ce qui change d'un rapport à l'autre : l'aplat des titres, sa version pâle, l'encre du tampon. */
export const TEINTES = {
  diagnostic: { fond: hex('#BFE2D0'), pale: hex('#D7ECE0'), fil: hex('#0F5A47') },
  calculateur: { fond: hex('#CFDFF1'), pale: hex('#E0EAF5'), fil: hex('#2A50A9') },
};
export type Outil = keyof typeof TEINTES;

/* ───── Typographie française ───── */
const NBSP = '\u00A0';
/**
 * Espaces insécables avant : ; ? ! » et après «, entre un nombre et son unité ;
 * apostrophe typographique ; espace fine insécable (absente des polices) → insécable.
 */
export function fr(text: string): string {
  return String(text)
    .replace(/\u202F/g, NBSP)
    .replace(/'/g, '’')
    .replace(/ +([:;?!»])/g, `${NBSP}$1`)
    .replace(/« +/g, `«${NBSP}`)
    .replace(/(\d) (?=(h|€|%|sem|sur|min|minutes?|mois|points?|ans?|heures?|jours?|semaines?)(?![\p{L}]))/gu, `$1${NBSP}`)
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`);
}
/** Nombre au format fr-FR (séparateur insécable). */
export const num = (v: number, digits = 0): string => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: digits }).format(v).replace(/\u202F/g, NBSP);
export const eur = (v: number): string =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(Math.round(v)).replace(/\u202F/g, NBSP);
export const frDate = (d: Date): string =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' }).format(d).replace(/^1 /, '1er ');

/* ───── Document ───── */
export type Graisse = 400 | 600 | 800;
export interface Rapport {
  outil: Outil;
  /** Titre du document, repris en pied de page. */
  titre: string;
  doc: PDFDocument;
  f: Record<Graisse, PDFFont>;
  source: PDFDocument;
  champs: PDFRef[];
  policeChamp?: PDFRef;
}
export interface Page {
  r: Rapport;
  p: PDFPage;
  n: number;
}

const b64 = (s: string): Uint8Array => new Uint8Array(Buffer.from(s, 'base64'));
/** Une ligature « fi » se sélectionne mal et le navigateur n'en pose pas dans les titres : aucune, partout. */
const SANS_LIGATURE = { liga: false };

export async function creer(outil: Outil, meta: { sujet: string; mots: string[]; date: Date }): Promise<Rapport> {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const police = (g: Graisse) => doc.embedFont(b64(PDF_POLICES[g]), { subset: true, features: SANS_LIGATURE });
  const [f400, f600, f800, source] = await Promise.all([police(400), police(600), police(800), PDFDocument.load(b64(PDF_DESSINS), { updateMetadata: false })]);
  const titre = PDF_TITRES[outil].lignes.join(' ');
  doc.setTitle(titre, { showInWindowTitleBar: true });
  doc.setAuthor('Waimia');
  doc.setCreator('Waimia');
  doc.setProducer('Waimia');
  doc.setSubject(meta.sujet);
  doc.setKeywords(meta.mots);
  doc.setLanguage('fr-FR');
  doc.setCreationDate(meta.date);
  doc.setModificationDate(meta.date);
  return { outil, titre, doc, f: { 400: f400, 600: f600, 800: f800 }, source, champs: [] };
}

export function page(r: Rapport, fond: RGB = C.papier): Page {
  const p = r.doc.addPage([L * PT, H * PT]);
  p.pushOperators(pushGraphicsState(), concatTransformationMatrix(PT, 0, 0, -PT, 0, H * PT));
  const x = { r, p, n: r.doc.getPageCount() };
  forme(x, `M0 0H${L}V${H}H0Z`, { fond });
  return x;
}

export interface Fini {
  bytes: Uint8Array;
  pages: number;
}
export async function terminer(r: Rapport): Promise<Fini> {
  for (const p of r.doc.getPages()) p.pushOperators(popGraphicsState());
  if (r.champs.length) {
    const formulaire = r.doc.context.obj({ Fields: r.champs, DR: { Font: { SchG: r.policeChamp } } });
    formulaire.set(PDFName.of('DA'), PDFString.of(STYLE_CHAMP));
    r.doc.catalog.set(PDFName.of('AcroForm'), r.doc.context.register(formulaire));
  }
  return { bytes: await r.doc.save({ useObjectStreams: true }), pages: r.doc.getPageCount() };
}

/* ───── Formes et dessins ───── */
/** Un tracé SVG, en px. */
export function forme(p: Page, d: string, { fond, trait, ep, rond }: { fond?: RGB; trait?: RGB; ep?: number; rond?: boolean }): void {
  p.p.pushOperators(pushGraphicsState(), concatTransformationMatrix(1, 0, 0, -1, 0, 0));
  // Un reste de calcul comme 1e-14 se lirait 1 : trois décimales, jamais d'exposant.
  p.p.drawSvgPath(d.replace(/-?\d+(?:\.\d+)?(?:e-?\d+)?/g, (x) => String(+Number(x).toFixed(3))), { x: 0, y: 0, color: fond, borderColor: trait, borderWidth: trait ? ep : undefined, borderLineCap: rond ? LineCapStyle.Round : undefined });
  p.p.pushOperators(popGraphicsState());
}
export const boite = (x: number, y: number, l: number, h: number): string => `M${x} ${y}h${l}v${h}h${-l}Z`;
/** Quatre courbes qui reviennent exactement à leur départ : avec des arcs, l'arrondi laissait une épine sur le trait. */
export const cercle = (x: number, y: number, r: number): string => {
  const k = r * 0.5523;
  const [g, d, h, b] = [x - r, x + r, y - r, y + r];
  return `M${g} ${y}C${g} ${y + k} ${x - k} ${b} ${x} ${b}C${x + k} ${b} ${d} ${y + k} ${d} ${y}C${d} ${y - k} ${x + k} ${h} ${x} ${h}C${x - k} ${h} ${g} ${y - k} ${g} ${y}Z`;
};
/** Ce que `faire` trace est posé dans le repère de la matrice SVG `m`. */
export function dans(p: Page, m: number[], faire: () => void): void {
  const [a, b, c, d, e, f] = m;
  p.p.pushOperators(pushGraphicsState(), concatTransformationMatrix(a, b, c, d, e, f));
  faire();
  p.p.pushOperators(popGraphicsState());
}
function pose(p: Page, ref: PDFRef, m: [number, number, number, number, number, number]): void {
  const cle = p.p.node.newXObject('D', ref);
  p.p.pushOperators(pushGraphicsState(), concatTransformationMatrix(...m), drawObject(cle), popGraphicsState());
}
/** Pose un dessin, sa boîte (sans la marge de l'ombre) en x, y ; k : son échelle. Rend la matrice de la feuille qu'il porte. */
export async function dessin(p: Page, nom: string, x: number, y: number, k = 1): Promise<number[]> {
  const i = PDF_DESSINS_INDEX[nom];
  const e = await p.r.doc.embedPage(p.r.source.getPage(i.page));
  const X = x - (i.marge ?? 0) * k;
  const Y = y - (i.marge ?? 0) * k;
  pose(p, e.ref, [k / PT, 0, 0, -k / PT, X, Y + (e.height * k) / PT]);
  const [a, b, c, d, u, v] = i.feuille ?? [1, 0, 0, 1, 0, 0];
  return [a * k, b * k, c * k, d * k, X + u * k, Y + v * k];
}
async function photo(p: Page, x: number, y: number, h: number): Promise<void> {
  const src = PDF_PHOTOS[p.r.outil];
  const img = await p.r.doc.embedJpg(b64(src.jpeg));
  pose(p, img.ref, [(h * src.l) / src.h, 0, 0, -h, x, y + h]);
}

/* ───── Texte ───── */
export interface Style {
  /** Corps, en px. */
  px: number;
  g?: Graisse;
  /** Interlettre, en em. */
  ls?: number;
  c?: RGB;
}
/** Un bout de texte dans un paragraphe : sa graisse, sa couleur ou son lien changent. */
export interface Bout {
  t: string;
  g?: Graisse;
  c?: RGB;
  lien?: string;
}
export type Texte = string | Bout[];
export interface Bloc extends Style {
  /** Interligne, en em. */
  lh?: number;
  /** Largeur de la colonne, en px. */
  max?: number;
  /** Un titre : ses lignes se veulent de même longueur, la dernière comprise. */
  titre?: boolean;
}
interface Mot {
  bouts: Bout[];
  w: number;
}
export type Lignes = Mot[][];

interface Fonte {
  unitsPerEm: number;
  layout(t: string, f: Record<string, boolean>): { advanceWidth: number; glyphs: { advanceWidth: number; path: { bbox: { minX: number; minY: number; maxX: number } } }[]; positions: { xAdvance: number }[] };
  hasGlyphForCodePoint(c: number): boolean;
}
const fonte = (f: PDFFont): Fonte => (f as unknown as { embedder: { font: Fonte } }).embedder.font;
const connu = (r: Rapport, t: string): string => [...t].filter((x) => fonte(r.f[400]).hasGlyphForCodePoint(x.codePointAt(0) as number)).join('');
export function large(r: Rapport, t: string, { px, g = 400, ls = 0 }: Style): number {
  const F = fonte(r.f[g]);
  return (F.layout(t, SANS_LIGATURE).advanceWidth / F.unitsPerEm) * px + ls * px * [...t].length;
}
/** Le plus grand corps (en points) de la liste dont le texte tient en `lignes` lignes ; à défaut, le dernier. */
export const corps = (r: Rapport, t: Texte, liste: number[], lignes: number, s: Omit<Bloc, 'px'> & { max: number }): number =>
  pt(liste.find((x) => composer(r, t, { ...s, px: pt(x) }).length <= lignes) ?? liste[liste.length - 1]);

/** Une ligne de texte, crénage et interlettre compris. y : la ligne de base. Rend sa largeur. */
export function ecrire(p: Page, t: string, x: number, y: number, s: Style & { ancre?: 'milieu' | 'fin'; lien?: string }): number {
  const { px, g = 400, ls = 0, c = C.encre } = s;
  const f = p.r.f[g];
  const w = large(p.r, t, s);
  const x0 = s.ancre === 'milieu' ? x - (w - ls * px) / 2 : s.ancre === 'fin' ? x - w + ls * px : x;
  const { glyphs, positions } = fonte(f).layout(t, SANS_LIGATURE);
  const k = 1000 / fonte(f).unitsPerEm;
  const code = f.encodeText(t).asString();
  const suite: (PDFHexString | PDFNumber)[] = [];
  let morceau = '';
  glyphs.forEach((gl, i) => {
    morceau += code.slice(4 * i, 4 * i + 4);
    const ecart = Math.round((gl.advanceWidth - positions[i].xAdvance) * k);
    if (ecart) {
      suite.push(PDFHexString.of(morceau), PDFNumber.of(ecart));
      morceau = '';
    }
  });
  if (morceau) suite.push(PDFHexString.of(morceau));
  const tj = PDFArray.withContext(p.r.doc.context);
  for (const e of suite) tj.push(e);
  p.p.pushOperators(
    pushGraphicsState(),
    setFillingRgbColor(c.red, c.green, c.blue),
    beginText(),
    setFontAndSize(cle(p, f), px),
    setCharacterSpacing(ls * px),
    setTextMatrix(1, 0, 0, -1, x0, y),
    PDFOperator.of(PDFOperatorNames.ShowTextAdjusted, [tj]),
    endText(),
    popGraphicsState(),
  );
  if (s.lien) {
    souligner(p, t, x0, y, s, w);
    lier(p, x0, y - px, w, px * 1.42, s.lien);
  }
  return w;
}
const cles = new WeakMap<PDFPage, Map<PDFFont, PDFName>>();
function cle(p: Page, f: PDFFont): PDFName {
  if (!cles.has(p.p)) cles.set(p.p, new Map());
  const m = cles.get(p.p) as Map<PDFFont, PDFName>;
  if (!m.has(f)) m.set(f, p.p.node.newFontDictionary(f.name, f.ref));
  return m.get(f) as PDFName;
}
/** Le trait d'un lien s'ouvre sous les lettres qui descendent. */
function souligner(p: Page, t: string, x: number, y: number, { px, g = 400, ls = 0, c = C.lien }: Style, w: number): void {
  const F = fonte(p.r.f[g]);
  const { glyphs, positions } = F.layout(t, SANS_LIGATURE);
  const k = px / F.unitsPerEm;
  let a = x;
  let X = x;
  const traits: string[] = [];
  glyphs.forEach((gl, i) => {
    const b = gl.path.bbox;
    if (b.minY * k < -3.2) {
      if (X + b.minX * k - 1.6 > a + 1) traits.push(boite(a, y + 3, X + b.minX * k - 1.6 - a, 1.6));
      a = Math.max(a, X + b.maxX * k + 1.6);
    }
    X += positions[i].xAdvance * k + ls * px;
  });
  if (x + w > a + 1) traits.push(boite(a, y + 3, x + w - a, 1.6));
  forme(p, traits.join(''), { fond: c });
}
export function lier(p: Page, x: number, y: number, l: number, h: number, url: string): void {
  const ctx = p.r.doc.context;
  const a = ctx.obj({ Type: 'Annot', Subtype: 'Link', Rect: [x * PT, (H - y - h) * PT, (x + l) * PT, (H - y) * PT], Border: [0, 0, 0], A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) } });
  p.p.node.addAnnot(ctx.register(a));
}

const FAIBLE = /^(le|la|les|un|une|des|de|du|et|ou|où|ni|à|au|aux|en|par|pour|sur|sous|sans|avec|dans|chez|entre|qui|que|quoi|dont|si|car|mais|ce|cet|cette|ces|son|sa|ses|notre|nos|votre|vos|leurs?|il|elle|on|nous|vous|se|ne|y|chaque|d’un|d’une|qu’un|qu’une|qu’on|pas|plus|très|est|sont|peut|a)$/i;
/**
 * Passe un texte à la ligne, au sens plutôt qu'au kilomètre : jamais plus de lignes qu'il n'en faut, jamais un petit mot
 * en bout de ligne, une ponctuation si possible, et pas de mot seul à la fin.
 */
export function composer(r: Rapport, texte: Texte, s: Bloc): Lignes {
  const max = s.max ?? COL;
  const style = (b: Bout): Style => ({ px: s.px, ls: s.ls, g: b.g ?? s.g });
  const mots: Mot[] = [];
  let ouvert: Mot | null = null;
  for (const b of typeof texte === 'string' ? [{ t: texte }] : texte) {
    connu(r, fr(b.t))
      .split(/( +)/)
      .forEach((t) => {
        if (!t) return;
        if (/^ +$/.test(t)) {
          ouvert = null;
          return;
        }
        // Un mot plus long que la colonne (une adresse e-mail) se coupe où il faut.
        for (let reste = t; reste; ) {
          let n = reste.length;
          while (n > 1 && large(r, reste.slice(0, n), style(b)) > max) n -= 1;
          const bout = { ...b, t: reste.slice(0, n) };
          const w = large(r, bout.t, style(b));
          if (ouvert) {
            ouvert.bouts.push(bout);
            ouvert.w += w;
          } else mots.push((ouvert = { bouts: [bout], w }));
          reste = reste.slice(n);
          if (reste) ouvert = null;
        }
      });
  }
  const T = mots.length;
  if (!T) return [];
  const esp = (m: Mot) => large(r, ' ', style(m.bouts[m.bouts.length - 1]));
  const cumul = [0];
  mots.forEach((m, i) => cumul.push(cumul[i] + m.w + esp(m)));
  const w = (a: number, b: number) => cumul[b] - cumul[a] - esp(mots[b - 1]);
  const dit = (m: Mot) => m.bouts.map((x) => x.t).join('');
  const fin = (i: number) => {
    const d = (dit(mots[i]).split(NBSP).pop() ?? '').trim();
    return FAIBLE.test(d) ? 0.7 : /[.?!…:;,»)]$/.test(d) || /^[(«]/.test(dit(mots[i + 1])) ? -0.1 : 0;
  };
  let N = 1;
  for (let i = 0, a = 0; i < T; i++)
    if (w(a, i + 1) > max && i > a) {
      N += 1;
      a = i;
    }
  // prix[k][b] : le moindre coût pour poser les b premiers mots en k lignes
  const prix = Array.from({ length: N + 1 }, () => new Array<number>(T + 1).fill(Infinity));
  const vient = Array.from({ length: N + 1 }, () => new Array<number>(T + 1).fill(0));
  prix[0][0] = 0;
  const cible = Math.min(max, (cumul[T] / N) * 1.08);
  for (let k = 1; k <= N; k++)
    for (let b = k; b <= T; b++)
      for (let a = b - 1; a >= k - 1; a--) {
        const l = w(a, b);
        if (l > max && b - a > 1) break;
        const manque = (Math.max(0, cible - l) / max) ** 2 * 1.8;
        const creux = b < T ? manque + fin(b - 1) : s.titre ? manque : N > 1 && l < cible * 0.4 ? 0.5 : 0;
        const c = prix[k - 1][a] + creux;
        if (c < prix[k][b]) {
          prix[k][b] = c;
          vient[k][b] = a;
        }
      }
  const lignes: Lignes = [];
  for (let k = N, b = T; k > 0; k--) {
    const a = vient[k][b];
    lignes.unshift(mots.slice(a, b));
    b = a;
  }
  return lignes;
}

/** Hauteur d'un paragraphe déjà composé. */
export const haut = (lignes: Lignes, s: Bloc): number => lignes.length * s.px * (s.lh ?? 1.42);
/** La ligne de base d'une ligne dont la boîte commence en y (métriques de Schibsted Grotesk). */
export const base = (y: number, px: number, lh = 1.42): number => y + (px * lh - 1.234375 * px) / 2 + 0.9765625 * px;

/** Pose un paragraphe composé ; rend sa hauteur. */
export function poser(p: Page, lignes: Lignes, x: number, y: number, s: Bloc): number {
  const lh = s.lh ?? 1.42;
  lignes.forEach((ligne, i) => {
    // Les mots voisins de même style s'écrivent ensemble : l'espace qui les sépare se sélectionne avec eux.
    const suite: Bout[] = [];
    ligne.forEach((m, k) =>
      m.bouts.forEach((b, j) => {
        const avant = suite[suite.length - 1];
        const espace = k && !j ? ' ' : '';
        if (avant && avant.g === b.g && avant.c === b.c && avant.lien === b.lien) avant.t += espace + b.t;
        else {
          if (avant && espace) avant.lien ? suite.push({ t: ' ' }) : (avant.t += ' ');
          suite.push({ ...b });
        }
      }),
    );
    const style = (b: Bout): Style => ({ px: s.px, ls: s.ls, g: b.g ?? (b.lien ? 600 : s.g), c: b.c ?? (b.lien ? C.lien : s.c) });
    let X = x;
    for (const b of suite) X += ecrire(p, b.t, X, base(y + i * s.px * lh, s.px, lh), { ...style(b), lien: b.lien });
  });
  return lignes.length * s.px * lh;
}
export const para = (p: Page, t: Texte, x: number, y: number, s: Bloc): number => poser(p, composer(p.r, t, s), x, y, s);

/* ───── Styles de texte des documents ───── */
export const S = {
  courant: { px: pt(13) },
  gras: { px: pt(13), g: 800, lh: 1.25, ls: -0.006 },
  etiquette: { px: pt(11), lh: 1.32 },
  source: { px: pt(10), lh: 1.36, c: C.encre2 },
  /** Titre de page sur aplat. */
  titre: { px: pt(31), g: 800, lh: 0.97, ls: -0.034, titre: true },
  intertitre: { px: pt(16), g: 800, lh: 1.12, ls: -0.018 },
} satisfies Record<string, Bloc>;

/* ───── Liens suivis : mêmes paramètres que les PDF de ressources (docs/mesure-des-leads.md) ───── */
const SLUG: Record<Outil, string> = { diagnostic: 'diagnostic-maturite-ia', calculateur: 'calculateur-roi-ia' };
export function suivi(r: Rapport, url: string, ou: 'couverture' | 'fiche' | 'fin' | 'suite'): string {
  const [adresse, ancre] = (url.startsWith('/') ? `${SITE.url}${url}` : url).split('#');
  const utm = `utm_source=pdf&utm_medium=ressource&utm_campaign=${SLUG[r.outil]}&utm_content=${ou}`;
  return `${adresse}${adresse.includes('?') ? '&' : '?'}${utm}${ancre ? `#${ancre}` : ''}`;
}
/** Le rendez-vous proposé : l'audit, ou un message quand le résultat dit de s'en passer. */
export interface Appel {
  titre: string;
  texte: string;
  bouton: string;
  url: string;
  /** Vrai pour l'audit : l'appel se fait avec Simon. */
  direct: boolean;
}
export const URL_AUDIT = AUDIT_RDV_URL;
export const URL_MESSAGE = CONTACT_MESSAGE_URL;

/* ───── Pièces communes ───── */
export function folio(p: Page): void {
  const y = base(H - 33, pt(10), 1.2);
  ecrire(p, p.r.titre, M, y, { px: pt(10), c: C.encre2 });
  ecrire(p, String(p.n), L - M, y, { px: pt(10), g: 800, ancre: 'fin' });
}
/** Le bouton, son ombre, et la zone à toucher qui couvre les deux. Rend sa largeur. */
export function bouton(p: Page, x: number, y: number, t: string, url: string): number {
  const s = { px: pt(14), g: 800 as const, ls: -0.01 };
  const l = large(p.r, fr(t), s) + 48;
  forme(p, boite(x - 5, y + 6, l, HAUT_BOUTON), { fond: C.ombre });
  forme(p, boite(x, y, l, HAUT_BOUTON), { fond: C.bouton });
  ecrire(p, fr(t), x + 24, base(y + 13, s.px, 1.1), { ...s, c: C.nuit });
  lier(p, x - 5, y, l + 5, HAUT_BOUTON + 6, url);
  return l;
}
export const HAUT_BOUTON = 27 + pt(14) * 1.1;
/** L'aplat d'un titre, au bas en biais. */
export const bandeau = (p: Page, h: number, biais = 13): void => forme(p, `M0 0H${L}V${h - biais}L0 ${h}Z`, { fond: TEINTES[p.r.outil].fond });
export const filet = (p: Page, y: number, x = M, l = COL): void => forme(p, boite(x, y, l, 3), { fond: C.trait });

/** Une note : la ligne avance jusqu'à elle. Sur la plus faible, un butoir : c'est là que l'on s'arrête. */
export function jauge(p: Page, x: number, y: number, note: number, max: number, w: number, { faible = false, clair = false } = {}): void {
  const X = (k: number) => x + 18 + (k * (w - 30)) / max;
  const Y = y + 19;
  forme(p, `M${X(0)} ${Y}H${X(max)}`, { trait: clair ? C.papier : C.piste, ep: 9 });
  if (note) forme(p, `M${X(0)} ${Y}H${X(note)}`, { trait: C.champ, ep: 9 });
  for (let k = 1; k <= max; k++) if (k !== note) forme(p, cercle(X(k), Y, 6.5), { fond: C.papier, trait: k < note ? C.champ : C.arret, ep: 4 });
  if (faible && note < max) forme(p, `M${X(note) + (note ? 25 : 27)} ${y + 5}V${y + 33}`, { trait: C.nuit, ep: 7 });
  forme(p, cercle(X(note), Y, 14.5), { fond: C.papier, trait: C.nuit, ep: 5 });
  ecrire(p, String(note), X(note), y + 25.5, { px: 17, g: 800, ancre: 'milieu', c: C.nuit });
}

/** L'objet du bas de page, posé sur la table, dans la place libre `h` au-dessus du bas de la feuille. */
export async function decor(p: Page, nom: string, h: number): Promise<void> {
  const grand = Math.min(Math.max(232, h * 0.64), 316, h - 58);
  const table = Math.min(126, 48 + grand * 0.36);
  forme(p, `M0 ${H - table + 10}L${L} ${H - table}V${H}H0Z`, { fond: TEINTES[p.r.outil].fond });
  const w = (grand * 4) / 3;
  await dessin(p, `${p.r.outil}-${nom}`, L - 36 - w, H - 46 - grand, w / 262);
}

/* ───── Couverture ───── */
export async function couverture(r: Rapport, o: { dessin: string; niveau?: string; date: string; avant: string; appel: Appel }): Promise<{ p: Page; feuille: number[] }> {
  const p = page(r, C.champ);
  const feuille = await dessin(p, o.dessin, 0, 0, 1.002);
  ecrire(p, 'Waimia', M, base(33, pt(17), 1), { px: pt(17), g: 800, ls: -0.03, c: C.papier });
  const t = PDF_TITRES[r.outil];
  const px = pt(t.pt);
  t.lignes.forEach((l, i) => ecrire(p, l, 37, base(82 + i * px * 0.95, px, 0.95), { px, g: 800, ls: -0.036, c: C.papier }));

  const appel = [{ t: `${o.avant} ` }, { t: o.appel.bouton, lien: suivi(r, o.appel.url, 'couverture') }];
  const lignes = composer(r, appel, { ...S.etiquette, c: C.encre2 });
  const y = H - 24 - haut(lignes, S.etiquette);
  poser(p, lignes, M, y, { ...S.etiquette, c: C.encre2 });
  filet(p, y - 14);

  const date = o.niveau ? { ...S.courant, g: 600 as const } : { px: pt(17), g: 600 as const, lh: 1.28, ls: -0.008 };
  const dates = composer(r, o.date, date);
  const gros = { g: 800 as const, ls: -0.022, lh: 1.1, max: COL };
  const niveau = o.niveau ? { ...gros, px: corps(r, o.niveau, [24, 23, 22, 21, 20, 19, 18], 1, gros) } : null;
  const h = (niveau ? niveau.px * 1.1 + 3 : 0) + haut(dates, date);
  let Y = H - 165 + Math.max(0, (y - 23 - (H - 165) - h) / 2);
  if (niveau && o.niveau) Y += para(p, o.niveau, M, Y, niveau) + 3;
  poser(p, dates, M, Y, date);
  return { p, feuille };
}

/* ───── Fiche à remplir, puis l'appel ───── */
const STYLE_CHAMP = '/SchG 12 Tf 0.043 0.098 0.31 rg';
const WIN = '\u20ac\u0000\u201a\u0192\u201e\u2026\u2020\u2021\u02c6\u2030\u0160\u2039\u0152\u0000\u017d\u0000\u0000\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u02dc\u2122\u0161\u203a\u0153\u0000\u017e\u0178';
/** Un vrai champ, vide. Sa police est entière, en TrueType simple codé WinAnsi : tout lecteur sait l'employer pour ce que l'on tape. */
function champ(p: Page, x: number, y: number, l: number, h: number, titre: string): void {
  const { r } = p;
  const ctx = r.doc.context;
  if (!r.policeChamp) {
    const F = fonte(r.f[400]) as Fonte & { bbox: { minX: number; minY: number; maxX: number; maxY: number }; ascent: number; descent: number; capHeight: number; glyphForCodePoint(c: number): { advanceWidth: number } };
    const k = 1000 / F.unitsPerEm;
    const ttf = b64(PDF_POLICES[400]);
    const Widths = Array.from({ length: 224 }, (_, i) => {
      const u = i + 32 < 128 || i + 32 > 159 ? i + 32 : WIN.charCodeAt(i + 32 - 128);
      return u ? Math.round(F.glyphForCodePoint(u).advanceWidth * k) : 0;
    });
    const BaseFont = 'SchibstedGrotesk-Regular';
    const FontDescriptor = ctx.register(
      ctx.obj({ Type: 'FontDescriptor', FontName: BaseFont, Flags: 32, FontBBox: [F.bbox.minX, F.bbox.minY, F.bbox.maxX, F.bbox.maxY].map((v) => Math.round(v * k)), ItalicAngle: 0, Ascent: Math.round(F.ascent * k), Descent: Math.round(F.descent * k), CapHeight: Math.round(F.capHeight * k), StemV: 80, FontFile2: ctx.register(ctx.flateStream(ttf, { Length1: ttf.length })) }),
    );
    r.policeChamp = ctx.register(ctx.obj({ Type: 'Font', Subtype: 'TrueType', BaseFont, FirstChar: 32, LastChar: 255, Widths, FontDescriptor, Encoding: 'WinAnsiEncoding' }));
  }
  const [X, Y, W, T] = [x + 6, y + 2, l - 12, h - 4.5].map((v) => v * PT);
  const bas = H * PT - Y - T;
  const vide = ctx.register(ctx.flateStream('/Tx BMC EMC', { Type: 'XObject', Subtype: 'Form', BBox: [0, 0, W, T], Resources: { Font: { SchG: r.policeChamp } } }));
  const w = ctx.obj({ Type: 'Annot', Subtype: 'Widget', FT: 'Tx', F: 4, Ff: T / PT > 36 ? 4096 : 0, Rect: [X, bas, X + W, bas + T], P: p.p.ref, MK: {}, AP: { N: vide } });
  w.set(PDFName.of('T'), PDFHexString.fromText(`c${String(r.champs.length + 1).padStart(2, '0')}`));
  w.set(PDFName.of('TU'), PDFHexString.fromText(fr(titre)));
  w.set(PDFName.of('DA'), PDFString.of(STYLE_CHAMP));
  const ref = ctx.register(w);
  p.p.node.addAnnot(ref);
  r.champs.push(ref);
}

export function fiche(r: Rapport, o: { titre: string; consigne: string; aide?: string; champs: string[] }, appel: Appel): void {
  const p = page(r, C.champ);
  const tt = { g: 800 as const, ls: -0.035, lh: 0.96, max: COL, titre: true };
  const titre = { ...tt, px: corps(r, o.titre, [33, 30, 27, 25], 2, tt) };
  const serre = o.champs.length > 3 && composer(r, o.titre, titre).length > 1;
  // l'appel, en bas
  const ta = { g: 800 as const, ls: -0.028, lh: 1.08, max: COL, c: C.papier };
  const sousTitre = { ...ta, px: corps(r, appel.titre, [21, 20, 19, 18, 17], 1, ta) };
  const texte = { ...S.courant, c: C.clair };
  const [hs, ht] = [haut(composer(r, appel.titre, sousTitre), sousTitre), haut(composer(r, appel.texte, texte), texte)];
  const [ph, pb, a, b] = serre ? [18, 28, 5, 14] : [20, 30, 6, 16];
  const pied = H - (ph + hs + a + ht + b + HAUT_BOUTON + pb);
  let y = pied + ph;
  y += para(p, appel.titre, M, y, sousTitre) + a;
  y += para(p, appel.texte, M, y, texte) + b;
  bouton(p, M, y, appel.bouton, suivi(r, appel.url, 'fiche'));
  // la feuille, son coin replié
  forme(p, `M0 0H${L}V${pied - 54}L${L - 54} ${pied}H0Z`, { fond: C.papier });
  forme(p, `M${L - 54} ${pied - 54}H${L}L${L - 54} ${pied}Z`, { fond: C.lum });
  y = serre ? 33 : 36;
  ecrire(p, 'Waimia', M, base(y, pt(11), 1), { px: pt(11), g: 800, ls: -0.01, c: TEINTES[r.outil].fil });
  y += pt(11) + 9;
  y += para(p, o.titre, M, y, titre) + 9;
  y += para(p, o.consigne, M, y, S.courant) + 14;
  // les boîtes se partagent la place qui reste ; la première, qui porte l'exemple, en prend davantage
  const ecart = serre ? 10 : 14;
  const min = serre ? 30 : 33;
  const lb = o.champs.map((c) => composer(r, c, S.gras));
  const aide = o.aide ? composer(r, o.aide, { ...S.etiquette, c: C.encre2 }) : [];
  const fixe = lb.reduce((t, l) => t + haut(l, S.gras) + 6 + min, haut(aide, S.etiquette)) + ecart * (o.champs.length - 1);
  const libre = pied - (serre ? 56 : 62) - y - fixe;
  if (libre < 0) throw new PdfLayoutOverflow(`fiche « ${o.titre} » : ${Math.round(-libre)} px de trop`);
  o.champs.forEach((c, i) => {
    y += poser(p, lb[i], M, y, S.gras);
    if (!i) y += poser(p, aide, M, y, { ...S.etiquette, c: C.encre2 });
    const h = min + (libre * (i ? 1 : 1.5)) / (o.champs.length + 0.5);
    forme(p, boite(M, y + 6, COL, h), { fond: C.zone });
    forme(p, boite(M, y + 6 + h - 2.5, COL, 2.5), { fond: C.lien });
    champ(p, M, y + 6, COL, h, c);
    y += 6 + h + ecart;
  });
}

/* ───── Dernière page ───── */
export interface Lecture {
  t: string;
  href: string;
}
export async function derniere(r: Rapport, appel: Appel, joindre: string, lectures: Lecture[]): Promise<{ p: Page; feuille: number[] }> {
  const p = page(r, C.champ);
  const texte = { ...S.courant, c: C.clair };
  const vues = lectures.filter((x, i) => lectures.findIndex((y) => y.href === x.href) === i);
  // La scène prend la place qui reste entre l'appel et les lectures ; trop basse, on resserre le reste.
  const mesurer = (dense: boolean) => {
    const t = { ...S.titre, max: COL, c: C.papier };
    const titre = { ...t, px: corps(r, appel.titre, dense ? [29, 26] : [32, 29, 26], 2, t) };
    const [hp, a, b, bh, bb, lh, lb] = dense ? [34, 10, 14, 26, 18, 4, 5] : [42, 13, 19, 30, 22, 6, 7];
    const act = hp + haut(composer(r, appel.titre, titre), titre) + a + haut(composer(r, appel.texte, texte), texte) + b;
    const bande = bh + pt(14) * 1.1 + 7 + vues.length * (3 + lh + S.courant.px * 1.28 + lb) + 3 + lh + S.source.px * 1.36 + bb;
    return { titre, hp, a, b, act, bh, lh, lb, y: H - bande, sc: H - bande - act - HAUT_BOUTON };
  };
  let m = mesurer(false);
  if (m.sc < 236) m = mesurer(true);
  if (m.sc < 190) throw new PdfLayoutOverflow(`dernière page : ${Math.round(m.sc)} px pour la scène`);
  let y = m.hp;
  y += para(p, appel.titre, M, y, m.titre) + m.a;
  para(p, appel.texte, M, y, texte);
  const l = bouton(p, M, m.act, appel.bouton, suivi(r, appel.url, 'fin'));
  if (appel.direct) {
    const s = { ...S.etiquette, g: 600 as const, c: C.clair, max: L - M - (M + l + 22) };
    const d = composer(r, 'Appel direct avec Simon, sans commercial.', s);
    poser(p, d, M + l + 22, m.act + (HAUT_BOUTON - haut(d, s)) / 2, s);
  }

  // la scène : la photo à droite, sa légende devant, la feuille à gauche
  const jo = joindre ? { ...S.courant, g: 600 as const, lh: 1.26, max: 292 } : null;
  let jl = jo ? composer(r, joindre, jo) : [];
  if (jo && jl.length > 2) {
    jo.px = S.etiquette.px;
    jl = composer(r, joindre, jo);
  }
  const hj = 33 + 21 + (jo ? 3 + haut(jl, jo) : 0);
  const hs = Math.min(263.7, m.sc + 2, (m.sc + 2 - hj) / 0.71);
  const leve = Math.max(0, hj - 0.29 * hs);
  await photo(p, L - hs / 0.9032, m.y + 14 - leve - hs, hs);
  const X = L - 348;
  const Y = m.y + 14 - hj;
  forme(p, `M${X + 17} ${Y}H${L}V${m.y + 14}H${X}Z`, { fond: C.papier });
  para(p, [{ t: 'Simon Beros', g: 800 }, { t: ', ingénieur en systèmes IA' }], X + 26, Y + 10, { ...S.etiquette, lh: 1.3, max: 300 });
  if (jo) poser(p, jl, X + 26, Y + 34, jo);
  const hf = Math.min(250, m.sc - 10);
  const feuille = await dessin(p, `feuille-${r.outil}${joindre ? '' : '-seule'}`, 26, m.y - 4 - hf, hf / 250);

  // les lectures, puis où nous joindre
  const bas = () => {
    forme(p, `M0 ${m.y + 13}L${L} ${m.y}V${H}H0Z`, { fond: C.papier });
    let z = m.y + m.bh;
    ecrire(p, 'À lire ensuite', M, base(z, pt(14), 1.1), { px: pt(14), g: 800, ls: -0.014 });
    z += pt(14) * 1.1 + 7;
    const li = { ...S.courant, lh: 1.28 };
    for (const v of vues) {
      filet(p, z);
      para(p, [{ t: v.t, lien: suivi(r, v.href, 'suite') }], M, z + 3 + m.lh, li);
      z += 3 + m.lh + li.px * 1.28 + m.lb;
    }
    filet(p, z);
    const contact: Bout[] = [
      { t: 'waimia.com', lien: suivi(r, '/', 'suite') },
      { t: ' · ' },
      { t: SITE.email, lien: `mailto:${SITE.email}` },
      { t: ' · ' },
      { t: SITE.tel.replace(/ /g, NBSP), lien: `tel:${SITE.telE164}` },
    ];
    para(p, contact, M, z + 3 + m.lh, S.source);
  };
  bas();
  return { p, feuille };
}
/** La note de méthode, au pied de la dernière page de détail. Rend sa hauteur. */
export const methode = (r: Rapport, texte: string, email: string): { h: number; poser: (p: Page, y: number) => void } => {
  const pour = email.length > 64 ? `${email.slice(0, 61)}…` : email;
  const lignes = composer(r, `${texte} Rapport préparé pour ${pour}.`, S.source);
  return {
    h: 26 + haut(lignes, S.source),
    poser: (p, y) => {
      filet(p, y + 14);
      poser(p, lignes, M, y + 26, S.source);
    },
  };
};
