// champs.mjs : pose les vrais champs dans le PDF, à la place exacte mesurée dans la page. Écrit à la main : l'aide de pdf-lib incorporerait Helvetica sans la fournir.
// Police des champs : Schibsted Grotesk en TrueType simple, codage WinAnsi, celle que tout lecteur sait employer pour ce que l'on tape.
import fs from 'node:fs'; import path from 'node:path'; import { PDFArray, PDFDict, PDFDocument, PDFName, PDFString, PDFHexString, PDFNumber } from 'pdf-lib'; import { ICI, n, police as policeDe, texte } from './outils.mjs';
const N = (x) => PDFName.of(x), num = (x) => PDFNumber.of(+x.toFixed(2)), U = (t) => PDFHexString.fromText(t), B32 = 4;
// fond perdu : la page est dessinée 1 px plus large que le papier. Sans lui, le rognage tombe sur le bord des formes et un filet du fond paraît à droite à certains zooms
const L = 419.25, FP = 1 + .75 / L;
const WIN = '\u20ac\u0000\u201a\u0192\u201e\u2026\u2020\u2021\u02c6\u2030\u0160\u2039\u0152\u0000\u017d\u0000\u0000\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u02dc\u2122\u0161\u203a\u0153\u0000\u017e\u0178'; const uni = (c) => (c < 128 || c > 159 ? c : WIN.charCodeAt(c - 128));
// Chromium nomme les en-têtes de tableau d'après un compteur interne, qui bouge d'un lancement à l'autre. Renommés dans l'ordre, ils ne font plus changer les octets d'un document inchangé
function renommer(c) {
  const objets = c.enumerateIndirectObjects().map(([, o]) => o), vus = new Set();
  const suivre = (o, faire) => { const cles = o instanceof PDFArray ? [...Array(o.size()).keys()] : o instanceof PDFDict ? o.keys() : []; for (const k of cles) { const v = o.get(k); if (v instanceof PDFString && /^node\d+$/.test(v.asString())) faire(o, k, v.asString()); else suivre(v, faire); } };
  for (const o of objets) suivre(o, (_, __, v) => vus.add(v));
  const rang = new Map([...vus].sort().map((v, i) => [v, PDFString.of(`node${String(i + 1).padStart(8, '0')}`)]));
  for (const o of objets) suivre(o, (p, k, v) => p.set(k, rang.get(v)));
}
// mm = rectangles en px, relatifs à leur page : [{ page, x, y, l, h, genre, nom, titre, option, lignes }]
export async function poser(octets, mm, meta) {
  const doc = await PDFDocument.load(octets, { updateMetadata: false }), c = doc.context, pages = doc.getPages();
  // la police
  const ttf = fs.readFileSync(path.join(ICI, 'polices/SchibstedGrotesk-400.ttf')), f = policeDe(400), k = 1000 / f.unitsPerEm; const larg = []; for (let i = 32; i < 256; i++) { const u = uni(i); larg.push(u ? Math.round(f.glyphForCodePoint(u).advanceWidth * k) : 0); }
  const fichier = c.register(c.flateStream(ttf, { Length1: ttf.length })), desc = c.register(c.obj({ Type: 'FontDescriptor', FontName: 'SchibstedGrotesk-Regular', Flags: 32, FontBBox: [f.bbox.minX, f.bbox.minY, f.bbox.maxX, f.bbox.maxY].map((x) => Math.round(x * k)), ItalicAngle: 0, Ascent: Math.round(f.ascent * k), Descent: Math.round(f.descent * k), CapHeight: Math.round(f.capHeight * k), StemV: 80, FontFile2: fichier }));
  const police = c.register(c.obj({ Type: 'Font', Subtype: 'TrueType', BaseFont: 'SchibstedGrotesk-Regular', FirstChar: 32, LastChar: 255, Widths: larg, FontDescriptor: desc, Encoding: 'WinAnsiEncoding' }));
  const DA = PDFString.of('/SchG 12 Tf 0.043 0.098 0.31 rg'), DAc = PDFString.of('/SchG 10.5 Tf 0.043 0.098 0.31 rg'), dessin = (l, h, s = '') => c.register(c.flateStream(s, { Type: 'XObject', Subtype: 'Form', BBox: [0, 0, l, h].map((x) => +x.toFixed(2)), Resources: { Font: { SchG: police } } }));
  const racine = [], groupes = new Map();
  const Rect = (m) => { const H = pages[m.page].getHeight(), q = .75; return [m.x * q * FP, H - (m.y + m.h) * q, (m.x + m.l) * q * FP, H - m.y * q]; };
  const commun = (m, plus) => { const r = Rect(m), w = c.obj({ Type: 'Annot', Subtype: 'Widget', F: B32, ...plus }); w.set(N('Rect'), c.obj(r.map((x) => num(x)))); w.set(N('P'), pages[m.page].ref); return w; };
  const annote = (m, ref) => { const pg = pages[m.page].node; let a = pg.lookup(N('Annots')); if (!a) { a = c.obj([]); pg.set(N('Annots'), a); } a.push(ref); pg.set(N('Tabs'), N('R')); };
  // une case ou un choix, tracés comme sur la page : coche bleu nuit sur l'anis
  const marque = (m, rond) => { const s = m.l * .75, b = 1.9, r = s / 2, K = .5523; const cercle = (R) => `${n(r + R)} ${n(r)} m ${n(r + R)} ${n(r + R * K)} ${n(r + R * K)} ${n(r + R)} ${n(r)} ${n(r + R)} c ${n(r - R * K)} ${n(r + R)} ${n(r - R)} ${n(r + R * K)} ${n(r - R)} ${n(r)} c ${n(r - R)} ${n(r - R * K)} ${n(r - R * K)} ${n(r - R)} ${n(r)} ${n(r - R)} c ${n(r + R * K)} ${n(r - R)} ${n(r + R)} ${n(r - R * K)} ${n(r + R)} ${n(r)} c h`;
    const fond = rond ? `${cercle(r - b / 2)}` : `${n(b / 2)} ${n(b / 2)} ${n(s - b)} ${n(s - b)} re`; const pre = `q 0.043 0.098 0.31 RG ${b} w `; const oui = `${pre}0.824 0.933 0.29 rg ${fond} B 1 J 1 j 2.4 w ${n(s * .27)} ${n(s * .5)} m ${n(s * .43)} ${n(s * .33)} l ${n(s * .74)} ${n(s * .7)} l S Q`, non = `${pre}1 1 1 rg ${fond} B Q`; return { oui: dessin(s, s, oui), non: dessin(s, s, non) }; };
  for (let m of mm) {
    if (m.genre === 'texte' || m.genre === 'cellule') { const cel = m.genre === 'cellule', mx = cel ? 3 : 6, hy = cel ? 1 : 2; m = { ...m, x: m.x + mx, l: m.l - 2 * mx, y: m.y + hy, h: m.h - hy - 2.5 }; // la zone de saisie rentre un peu : le texte tapé ne colle pas au bord de la boîte
      const w = commun(m, { FT: 'Tx', Ff: m.h > 36 ? 4096 : 0 }); w.set(N('T'), U(m.nom)); w.set(N('TU'), U(texte(m.titre))); w.set(N('DA'), cel ? DAc : DA); w.set(N('MK'), c.obj({})); w.set(N('AP'), c.obj({ N: dessin(m.l * .75, m.h * .75, '/Tx BMC EMC') })); const r = c.register(w); annote(m, r); racine.push(r); }
    else if (m.genre === 'case') { const a = marque(m, 0), w = commun(m, { FT: 'Btn', V: 'Off', AS: 'Off' }); w.set(N('T'), U(m.nom)); w.set(N('TU'), U(texte(m.titre))); w.set(N('MK'), c.obj({ CA: PDFString.of('4') })); w.set(N('AP'), c.obj({ N: { Oui: a.oui, Off: a.non }, D: { Oui: a.oui, Off: a.non } })); const r = c.register(w); annote(m, r); racine.push(r); }
    else { if (!groupes.has(m.nom)) { const g = c.obj({ FT: 'Btn', Ff: 32768, V: 'Off', Kids: [] }); g.set(N('T'), U(m.nom)); g.set(N('TU'), U(texte(m.titre.replace(/ : [^:]*$/, '')))); const r = c.register(g); groupes.set(m.nom, { g, r }); racine.push(r); }
      const { g, r } = groupes.get(m.nom), a = marque(m, 1), w = commun(m, { AS: 'Off' }), nom = `o${m.option}`; w.set(N('Parent'), r); w.set(N('TU'), U(texte(m.titre))); w.set(N('MK'), c.obj({ CA: PDFString.of('l') })); w.set(N('AP'), c.obj({ N: { [nom]: a.oui, Off: a.non }, D: { [nom]: a.oui, Off: a.non } })); const k2 = c.register(w); g.lookup(N('Kids')).push(k2); annote(m, k2); } }
  if (racine.length) { const af = c.obj({ Fields: racine, DR: { Font: { SchG: police } } }); af.set(N('DA'), DA); doc.catalog.set(N('AcroForm'), c.register(af)); }
  // Chromium arrondit la page à 420 pt et dessine 559 px : sans ce rognage, un liseré blanc longe le bord droit des pages en aplat
  for (const p of pages) { const h = p.getHeight(); for (const b of ['MediaBox', 'CropBox', 'BleedBox', 'TrimBox', 'ArtBox']) p.node.set(N(b), c.obj([0, 0, L, h])); }
  const avant = c.register(c.flateStream(`q ${FP.toFixed(6)} 0 0 1 0 0 cm\n`)), apres = c.register(c.flateStream('\nQ')); for (const p of pages) { const k = p.node.get(N('Contents')), v = c.lookup(k), T = c.obj([avant]); if (v?.asArray) v.asArray().forEach((x) => T.push(x)); else T.push(k); T.push(apres); p.node.set(N('Contents'), T); }
  // le plan : Chromium y colle le dernier mot d'une ligne au premier de la suivante (« un premieragent IA »). On remet les intitulés tels que la page les écrit
  const nu = (t) => t.replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase(), T = [...(meta.signets || [])]; const plan = (r) => { for (let e = r; e;) { const o = c.lookup(e), v = nu(o.lookup(N('Title')).decodeText()), k = T.findIndex((x) => nu(x) === v); if (k >= 0) { o.set(N('Title'), U(T[k])); T.splice(0, k + 1); } plan(o.get(N('First'))); e = o.get(N('Next')); } }; plan(doc.catalog.lookup(N('Outlines'))?.get(N('First')));
  renommer(c);
  // identité du document
  doc.setTitle(meta.titre, { showInWindowTitleBar: true }); doc.setAuthor('Waimia, Simon Beros'); doc.setSubject(meta.promesse); doc.setLanguage('fr-FR'); doc.setCreator('Waimia'); doc.setProducer('Waimia'); doc.setCreationDate(meta.date); doc.setModificationDate(meta.date); doc.catalog.set(N('PageMode'), N('UseNone'));
  return doc.save({ useObjectStreams: true });
}
