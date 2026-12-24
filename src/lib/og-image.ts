/**
 * Image de partage (Open Graph), 1200 × 630. Sans dépendance à Astro : testée sous node par
 * scripts/tests/og-image.test.mjs, servie par src/pages/api/og.png.ts.
 *
 * Aucune police n'est demandée au système. Vercel n'en fournit pas : un <text> y sort vide, sans
 * erreur (constaté en production le 23/12/2026, l'image n'avait plus qu'un fond et un trait).
 * Chaque lettre est donc tracée en contour avec fontkit, depuis les polices du site déjà
 * embarquées dans la fonction pour les rapports PDF : rien à lire sur le disque à l'exécution.
 * Conséquence utile : le SVG ne contient que des nombres, aucun texte de l'adresse n'y entre.
 */
import fontkit, { type Font } from '@pdf-lib/fontkit';
import { Resvg } from '@resvg/resvg-js';
import { PDF_FONTS } from './pdf/assets.generated';
import { SITE } from '../site.config';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
export const OG_TITLE_MAX = 140;
export const OG_KICKER_MAX = 60;

// Valeurs de packages/ds-tokens/tokens.css (un PNG ne lit pas les variables CSS).
const PAPER = SITE.themeColor;
const INK = '#0C0B09';
const MUTED = '#67615D';
const ACCENT = '#C94F2E';
const ACCENT_TEXT = '#A83D20';

const MARGIN = 80;
const BOX_WIDTH = OG_WIDTH - 2 * MARGIN;
const TITLE_TOP = 146;
const TITLE_HEIGHT = 330;
const TITLE_MAX_SIZE = 124;
const TITLE_LEADING = 1.04;
const TITLE_TRACKING = -0.015;
const MAX_LINES = 4;
const RULE_Y = 520;
const FOOTER_Y = 584;

type FontKey = keyof typeof PDF_FONTS;

const fonts = new Map<FontKey, Font>();
function font(key: FontKey): Font {
  let loaded = fonts.get(key);
  if (!loaded) {
    loaded = fontkit.create(Buffer.from(PDF_FONTS[key], 'base64'));
    fonts.set(key, loaded);
  }
  return loaded;
}

/** Texte propre et borné : espaces normalisés, caractères que la police n'a pas retirés, coupe sur un mot. */
function clean(value: string | null | undefined, max: number, key: FontKey): string {
  const text = [
    ...(value ?? '')
      .slice(0, max * 4)
      .normalize('NFC')
      .replace(/[\u2007\u202f]/g, '\u00a0')
      .replace(/[\u2010\u2011]/g, '-')
      .replace(/[^\S\u00a0]+/g, ' '),
  ]
    .filter((char) => font(key).hasGlyphForCodePoint(char.codePointAt(0) as number))
    .join('')
    .replace(/ {2,}/g, ' ')
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max / 2 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.…-]+$/, '')}…`;
}

/** Largeur d'un texte pour un corps de 1. */
function widthOf(text: string, key: FontKey, tracking = 0): number {
  const { positions } = font(key).layout(text);
  const advance = positions.reduce((sum, position) => sum + position.xAdvance, 0) / font(key).unitsPerEm;
  return advance + tracking * Math.max(0, positions.length - 1);
}

const round = (value: number): number => Math.round(value * 1e4) / 1e4;

interface TextStyle {
  key: FontKey;
  x: number;
  y: number;
  size: number;
  fill: string;
  tracking?: number;
}

/** Texte tracé en contours, ligne de base en (x, y). */
function outline(text: string, { key, x, y, size, fill, tracking = 0 }: TextStyle): string {
  const { glyphs, positions } = font(key).layout(text);
  const scale = size / font(key).unitsPerEm;
  let cursor = x;
  const paths = glyphs.map((glyph, i) => {
    const { xAdvance, xOffset, yOffset } = positions[i];
    const at = `translate(${round(cursor + xOffset * scale)} ${round(y - yOffset * scale)}) scale(${round(scale)} ${round(-scale)})`;
    cursor += xAdvance * scale + tracking * size;
    return `<path transform="${at}" d="${glyph.path.toSVG()}"/>`;
  });
  return `<g fill="${fill}">${paths.join('')}</g>`;
}

/** Coupe les mots en `count` lignes de longueurs proches (somme des carrés des largeurs minimale). */
function balance(words: string[], count: number): string[] {
  const widths = words.map((word) => widthOf(word, 'serif', TITLE_TRACKING));
  const space = widthOf(' ', 'serif') + 2 * TITLE_TRACKING;
  const cost = (from: number, to: number): number =>
    (widths.slice(from, to).reduce((sum, width) => sum + width, 0) + space * (to - from - 1)) ** 2;

  let best = words.map((_, from) => ({ cost: cost(from, words.length), ends: [words.length] }));
  for (let line = 2; line <= count; line++) {
    const next = best;
    best = words.map((_, from) => {
      let top = { cost: Infinity, ends: [] as number[] };
      for (let end = from + 1; end < words.length; end++) {
        const total = cost(from, end) + next[end].cost;
        if (total < top.cost) top = { cost: total, ends: [end, ...next[end].ends] };
      }
      return top;
    });
  }
  let from = 0;
  return best[0].ends.map((end) => {
    const line = words.slice(from, end).join(' ');
    from = end;
    return line;
  });
}

/** Le plus grand corps qui tient dans le cadre ; à corps égal, le moins de lignes. */
function fitTitle(title: string): { lines: string[]; size: number } {
  // Seule l'espace ordinaire coupe : « PME : » garde son espace insécable. Un mot sans fin est tronçonné.
  const words = title.split(' ').flatMap((word) => word.match(/.{1,30}/gu) ?? []);
  let best = { lines: [] as string[], size: 0 };
  for (let count = 1; count <= Math.min(MAX_LINES, words.length); count++) {
    const lines = balance(words, count);
    const widest = Math.max(...lines.map((line) => widthOf(line, 'serif', TITLE_TRACKING)));
    const size = Math.min(TITLE_MAX_SIZE, BOX_WIDTH / widest, TITLE_HEIGHT / (count * TITLE_LEADING));
    if (size > best.size + 1) best = { lines, size };
  }
  return best;
}

export interface OgImageInput {
  title?: string | null;
  kicker?: string | null;
}

/** SVG de l'image : fonds, filets et contours de lettres, aucun <text>. */
export function ogImageSvg({ title, kicker }: OgImageInput): string {
  const { lines, size } = fitTitle(clean(title, OG_TITLE_MAX, 'serif') || SITE.name);
  const kickerText = clean(kicker, OG_KICKER_MAX, 'sansMedium') || 'Intelligence artificielle';
  const leading = size * TITLE_LEADING;
  // Bloc centré dans son cadre ; 0,72 = hauteur des capitales d'Instrument Serif.
  const top = TITLE_TOP + (TITLE_HEIGHT - (leading * (lines.length - 1) + size * 0.72)) / 2 + size * 0.72;
  const titleMarkup = lines.map((line, i) =>
    outline(line, { key: 'serif', x: MARGIN, y: top + i * leading, size, fill: INK, tracking: TITLE_TRACKING }),
  );

  // Signature du menu (Header.astro, `.wm`) : i italique et point terracotta. Actif de marque, comme un logo.
  const brand = { y: FOOTER_Y, size: 50, tracking: -0.018 };
  let x = MARGIN;
  const signature = (
    [
      ['Waim', 'serif', INK],
      ['i', 'serifItalic', ACCENT_TEXT],
      ['a', 'serif', INK],
      ['.', 'serif', ACCENT_TEXT],
    ] as const
  ).map(([text, key, fill]) => {
    const markup = outline(text, { key, x, fill, ...brand });
    x += (widthOf(text, key, brand.tracking) + brand.tracking) * brand.size;
    return markup;
  });

  const address = new URL(SITE.url).host;
  const addressSize = 28;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}">`,
    `<rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="${PAPER}"/>`,
    outline(kickerText, { key: 'sansMedium', x: MARGIN, y: 104, size: 32, fill: ACCENT_TEXT }),
    ...titleMarkup,
    `<rect x="${MARGIN}" y="${RULE_Y}" width="${BOX_WIDTH}" height="2" fill="${INK}" fill-opacity="0.18"/>`,
    `<rect x="${MARGIN}" y="${RULE_Y - 1}" width="120" height="4" fill="${ACCENT}"/>`,
    ...signature,
    outline(address, {
      key: 'sansMedium',
      x: OG_WIDTH - MARGIN - widthOf(address, 'sansMedium') * addressSize,
      y: FOOTER_Y,
      size: addressSize,
      fill: MUTED,
    }),
    '</svg>',
  ].join('');
}

export function renderOgImage(input: OgImageInput): Uint8Array<ArrayBuffer> {
  const image = new Resvg(ogImageSvg(input), { font: { loadSystemFonts: false } });
  return new Uint8Array(image.render().asPng());
}
