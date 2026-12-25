/**
 * Image de partage (Open Graph), 1200 × 630. Sans dépendance à Astro : testée sous node par
 * scripts/tests/og-image.test.mjs, servie par src/pages/api/og.png.ts.
 *
 * Aucune police n'est demandée au système. Vercel n'en fournit pas : un <text> y sort vide, sans
 * erreur (constaté en production le 23/12/2026, l'image n'avait plus qu'un fond et un trait).
 * Chaque lettre est donc tracée en contour avec fontkit, depuis la police du site, embarquée
 * dans la fonction : rien à lire sur le disque à l'exécution.
 * Conséquence utile : le SVG ne contient que des nombres, aucun texte de l'adresse n'y entre.
 */
import fontkit, { type Font } from '@pdf-lib/fontkit';
import { Resvg } from '@resvg/resvg-js';
import { OG_FONTS } from './og-fonts.generated';
import { SITE } from '../site.config';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
export const OG_TITLE_MAX = 140;
export const OG_KICKER_MAX = 60;

// Les couleurs du nouveau design (packages/papier/kit-v15), un PNG ne lit pas les variables CSS.
const CIEL = '#18368D';
const LOIN = '#11276F';
const BATI = '#0B194F';
const SOL = '#06103B';
const VITRE = '#21449D';
const LUMIERE = '#FFE7A3';
const PAPIER = '#FDFDFB';
const ANIS = '#D2EE4A';
const PALE = '#CFDFF1';

const MARGIN = 80;
const BOX_WIDTH = OG_WIDTH - 2 * MARGIN;
const TITLE_TOP = 140;
const TITLE_HEIGHT = 292;
const TITLE_MAX_SIZE = 112;
const TITLE_LEADING = 1.03;
const TITLE_TRACKING = -0.022;
const MAX_LINES = 4;
const FOOTER_Y = 602;

/** La ville du soir, sous le titre : une seule fenêtre reste allumée, avec quelqu'un derrière. */
function ville(): string {
  // [gauche, haut, largeur, couleur]
  const loin = [[0, 508, 130], [170, 486, 96], [330, 512, 150], [520, 494, 84], [650, 506, 170], [860, 482, 92], [1000, 504, 200]];
  const pres = [[0, 532, 96], [118, 516, 118], [262, 536, 132], [420, 520, 104], [548, 538, 150], [724, 514, 112], [862, 526, 116], [992, 474, 142], [1134, 520, 66]];
  const corps = (l: number[][], c: string) => l.map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${560 - y}" fill="${c}"/>`).join('');
  const toits = `<path d="M170 486L218 462L266 486ZM860 482L906 456L952 482Z" fill="${LOIN}"/><path d="M118 516L177 488L236 516ZM420 520H524L510 502H434Z" fill="${BATI}"/>`;
  const vitres = [[24, 544], [56, 544], [290, 548], [338, 548], [572, 550], [612, 550], [652, 550], [748, 528], [886, 540], [926, 540], [1012, 490], [1156, 536]].map(([x, y]) => `<rect x="${x}" y="${y}" width="14" height="12" fill="${VITRE}"/>`).join('');
  // la fenêtre allumée : la tête, l'épaule, l'écran
  const allumee = `<rect x="1046" y="490" width="70" height="48" fill="${LUMIERE}"/><path d="M1060 538V526Q1060 515 1071 515Q1082 515 1082 526V538ZM1071 497A8 8 0 1 0 1071 513A8 8 0 1 0 1071 497ZM1088 538V533H1092V519H1108V533H1112V538Z" fill="${BATI}"/>`;
  return `${corps(loin, LOIN)}${toits}${corps(pres, BATI)}${vitres}${allumee}<rect y="554" width="${OG_WIDTH}" height="${OG_HEIGHT - 554}" fill="${SOL}"/>`;
}

type FontKey = keyof typeof OG_FONTS;

const fonts = new Map<FontKey, Font>();
function font(key: FontKey): Font {
  let loaded = fonts.get(key);
  if (!loaded) {
    loaded = fontkit.create(Buffer.from(OG_FONTS[key], 'base64'));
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
  const widths = words.map((word) => widthOf(word, 'titre', TITLE_TRACKING));
  const space = widthOf(' ', 'titre') + 2 * TITLE_TRACKING;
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
    const widest = Math.max(...lines.map((line) => widthOf(line, 'titre', TITLE_TRACKING)));
    const size = Math.min(TITLE_MAX_SIZE, BOX_WIDTH / widest, TITLE_HEIGHT / (count * TITLE_LEADING));
    if (size > best.size + 1) best = { lines, size };
  }
  return best;
}

export interface OgImageInput {
  title?: string | null;
  kicker?: string | null;
}

/** SVG de l'image : aplats et contours de lettres, aucun <text>. */
export function ogImageSvg({ title, kicker }: OgImageInput): string {
  const { lines, size } = fitTitle(clean(title, OG_TITLE_MAX, 'titre') || SITE.name);
  const kickerText = clean(kicker, OG_KICKER_MAX, 'texte') || 'Agence IA pour PME';
  const leading = size * TITLE_LEADING;
  // Bloc centré dans son cadre ; 0,71 = hauteur des capitales de Schibsted Grotesk.
  const top = TITLE_TOP + (TITLE_HEIGHT - (leading * (lines.length - 1) + size * 0.71)) / 2 + size * 0.71;
  const address = new URL(SITE.url).host;
  const addressSize = 27;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}">`,
    `<rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="${CIEL}"/>`,
    ville(),
    outline(kickerText, { key: 'texte', x: MARGIN, y: 102, size: Math.min(32, BOX_WIDTH / widthOf(kickerText, 'texte')), fill: ANIS }),
    ...lines.map((line, i) => outline(line, { key: 'titre', x: MARGIN, y: top + i * leading, size, fill: PAPIER, tracking: TITLE_TRACKING })),
    outline(SITE.name, { key: 'titre', x: MARGIN, y: FOOTER_Y, size: 40, fill: PAPIER, tracking: -0.02 }),
    outline(address, { key: 'texte', x: OG_WIDTH - MARGIN - widthOf(address, 'texte') * addressSize, y: FOOTER_Y, size: addressSize, fill: PALE }),
    '</svg>',
  ].join('');
}

export function renderOgImage(input: OgImageInput): Uint8Array<ArrayBuffer> {
  const image = new Resvg(ogImageSvg(input), { font: { loadSystemFonts: false } });
  return new Uint8Array(image.render().asPng());
}
