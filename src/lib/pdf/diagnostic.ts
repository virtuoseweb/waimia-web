// Rapport du diagnostic de maturité IA, six ou sept pages A5 au dessin des PDF de ressources.
// 1. couverture · 2. la réponse et le point à traiter · 3. les cinq notes · 4. la fiche (niveaux 1 à 4) · les dix
// réponses, sur deux pages · la dernière page. Lectures, consignes, conseils et proposition d'audit viennent de
// src/data/diagnostic-maturite-ia.ts, comme à l'écran et dans l'e-mail ; ce fichier n'ajoute que des titres et la fiche.
import type { DiagnosticDimensionResult, DiagnosticResult } from '../lead-tools/diagnostic';
import { AUDIT_BOOKING_LABEL, AUDIT_DUREE, REPONSE_DELAI } from '../../data/conversion';
import { AUDIT_NEXT, CONTACT_NEXT } from '../../data/diagnostic-maturite-ia';
import {
  C,
  COL,
  H,
  L,
  M,
  PdfLayoutOverflow,
  S,
  TEINTES,
  URL_AUDIT,
  URL_MESSAGE,
  bandeau,
  base,
  boite,
  cercle,
  composer,
  corps,
  couverture,
  creer,
  dans,
  decor,
  derniere,
  dessin,
  ecrire,
  fiche,
  filet,
  folio,
  forme,
  frDate,
  haut,
  jauge,
  methode,
  page,
  para,
  poser,
  pt,
  suivi,
  terminer,
  type Appel,
  type Bloc,
  type Fini,
  type Lecture,
  type Page,
  type Rapport,
  type ReportContext,
  type Texte,
} from './kit';

export const DIAGNOSTIC_PDF_FILENAME = 'waimia-diagnostic-maturite-ia.pdf';

/** Par niveau : la réponse en un titre, l'objet dessiné, la page à lire, l'exemple d'action de la fiche. */
const NIVEAUX: Record<number, { titre: string; objet: string; lire?: Lecture; exemple?: string }> = {
  1: { titre: "Rien à lancer pour l'instant", objet: 'fichier', lire: { t: 'Grille des tâches à automatiser', href: '/ressources/outils/grille-taches-a-automatiser' }, exemple: 'Exemple : noter mes tâches récurrentes pendant une semaine.' },
  2: { titre: 'Un seul cas, mesuré avant et après', objet: 'carnet', lire: { t: 'Quelles tâches automatiser en premier', href: '/ressources/guides/taches-a-automatiser-pme' }, exemple: 'Exemple : chronométrer la tâche choisie pendant une semaine.' },
  3: { titre: 'Choisissez vos deux chantiers suivants', objet: 'postits', lire: { t: 'Grille des tâches à automatiser', href: '/ressources/outils/grille-taches-a-automatiser' }, exemple: 'Exemple : lister les tâches de chaque équipe et leur durée.' },
  4: { titre: 'Rendez fiable ce qui tourne déjà', objet: 'cles', lire: { t: 'Donner accès à un agent IA', href: '/blog/acces-agent-ia-identifiants-pme' }, exemple: "Exemple : relire ce qu'une automatisation a produit cette semaine." },
  5: { titre: "Rien à faire pour l'instant", objet: 'tasse' },
};
/** Sans audit ni point faible, la dernière page garde de quoi lire. */
const AU_SOMMET: Lecture = { t: 'Donner accès à un agent IA', href: '/blog/acces-agent-ia-identifiants-pme' };

export async function renderDiagnosticPdf(res: DiagnosticResult, ctx: ReportContext): Promise<Fini & { depart: string }> {
  const { level, weak } = res;
  const n = NIVEAUX[level.level];
  const date = frDate(ctx.date);
  const r = await creer('diagnostic', {
    sujet: `Niveau ${level.level} sur ${res.levels.length}, ${level.name}. D'après les dix réponses du ${date}.`,
    mots: ['Waimia', 'diagnostic', 'maturité IA', 'PME'],
    date: ctx.date,
  });
  const appel: Appel = level.noAudit
    ? { titre: CONTACT_NEXT.title, texte: CONTACT_NEXT.body, bouton: CONTACT_NEXT.button, url: URL_MESSAGE, direct: false }
    : { titre: level.auditTitle ?? AUDIT_NEXT.title, texte: AUDIT_NEXT.body, bouton: AUDIT_BOOKING_LABEL.fr, url: URL_AUDIT, direct: true };

  const { p, feuille } = await couverture(r, {
    dessin: `couverture-${level.level}`,
    niveau: `Niveau ${level.level} sur ${res.levels.length}, ${level.name}`,
    date: `D'après vos dix réponses du ${date}`,
    avant: level.noAudit ? `Pour un sujet précis, écrivez à Simon. Il répond sous ${REPONSE_DELAI.fr}.` : `${AUDIT_DUREE.fr} en visio, gratuites, pour savoir par écrit quoi ${level.level === 1 ? "préparer d'abord" : 'faire en premier'}.`,
    appel,
  });
  notes(p, feuille, res);

  if (level.noAudit) await calme(r, res);
  else await reponse(r, res);
  cinqNotes(r, res);
  if (n.exemple) {
    fiche(r, { titre: 'Ce qui change lundi', consigne: 'Une action suffit. Écrivez-la ici, avec un nom et une date.', aide: n.exemple, champs: ["L'action, en une phrase", "Qui s'en charge", 'Pour quand', 'Quand refaire ce diagnostic'] }, appel);
  }
  const bornes = res.levels.map((l) => `${l.min} à ${l.max}, niveau ${l.level}`).join(' ; ');
  await dixReponses(r, res, methode(r, `Ce diagnostic reflète vos réponses du ${date}, sans rien mesurer d'autre. Le total sur ${res.max} donne le niveau : ${bornes}.`, ctx.email));

  const lien = weak?.link ? [{ t: weak.link.label, href: weak.link.href }] : [];
  const fin = await derniere(
    r,
    appel,
    level.noAudit ? '' : "Quelque chose a changé depuis ? Répondez à l'e-mail qui contenait ce rapport : Simon lit votre réponse.",
    [...lien, n.lire ?? AU_SOMMET],
  );
  notes(fin.p, fin.feuille, res, level.noAudit ? 1 : 2);
  // L'ordre des pages est fixe : la réponse, les notes, puis la fiche si le niveau en a une.
  return { ...(await terminer(r)), depart: `La réponse est en page 2, vos cinq notes en page 3${n.exemple ? ', une fiche à remplir en page 4' : ', vos dix réponses ensuite'}.` };
}

/** Les cinq notes sur la feuille dessinée. serre : 0 en couverture, 1 en dernière page, 2 avec un tampon dessous. */
function notes(p: Page, m: number[], res: DiagnosticResult, serre = 0): void {
  const pas = serre > 1 ? 41 : 53;
  dans(p, m, () =>
    res.dims.forEach((d, i) => {
      const y = (serre > 1 ? 88 : 95) + i * pas;
      const g = y + (serre ? 21 : 27);
      const X = (k: number) => 30 + k * 40;
      const faible = d.key === res.weak?.key;
      if (faible) forme(p, boite(0, y - 9, 300, pas), { fond: TEINTES.diagnostic.fond });
      forme(p, boite(24, y, 34 + d.name.length * 7, 7), { fond: C.champ });
      forme(p, `M${X(0)} ${g}H${X(d.max)}`, { trait: faible ? C.papier : C.piste, ep: 8 });
      if (d.score) forme(p, `M${X(0)} ${g}H${X(d.score)}`, { trait: C.champ, ep: 8 });
      for (let k = 1; k <= d.max; k++) if (k !== d.score) forme(p, cercle(X(k), g, 5), { fond: C.papier, trait: C.champ, ep: 2.2 });
      forme(p, cercle(X(d.score), g, 9.5), { fond: C.papier, trait: C.nuit, ep: 4 });
    }),
  );
}

/** Page 2, niveaux 1 à 4 : ce que dit le niveau, puis le point à traiter en premier, ou « rien ne bloque ». */
async function reponse(r: Rapport, res: DiagnosticResult): Promise<void> {
  const { level, weak } = res;
  const n = NIVEAUX[level.level];
  const p = page(r);
  const titre = { ...S.titre, max: COL };
  const tete = 80 + haut(composer(r, n.titre, titre), titre);
  const portrait: Texte = [{ t: 'Portrait type. ', g: 800 }, { t: level.reading }];
  const lire = n.lire as Lecture;

  const suite = composer(r, level.next, S.courant);
  const hf = 4 + S.intertitre.px * 1.12 + 3 + haut(suite, S.courant) + 3 + S.courant.px * 1.42 + 8;
  const seul: Bloc = { px: pt(14), g: 600, lh: 1.3 };
  const conseil = composer(r, weak ? `${weak.advice} ${res.order}` : res.order, weak ? S.courant : seul);
  const lien = weak?.link;
  const bas = (jauges: boolean) => (weak ? 22 + S.intertitre.px * 1.12 + (jauges ? 54 : 7) + haut(conseil, S.courant) + (lien ? 3 + S.courant.px * 1.42 : 0) + 52 : 32 + haut(conseil, seul) + 56);
  // Du plus riche au plus sobre : l'objet cède de la place au texte, puis la jauge, déjà sur la page suivante.
  const essais = [true, false].flatMap((j) => [262, 236, 210, 186, 164, 144].map((o) => ({ o, j }))).concat({ o: 0, j: true }, { o: 0, j: false });
  const choix = essais
    .map(({ o, j }) => {
      const colonne = { ...S.courant, max: o ? COL + M - 14 - (o - 24) - 14 : COL };
      const mot = composer(r, portrait, colonne);
      const hm = 12 + Math.max(haut(mot, colonne), o * 0.75 - 14);
      return { o, j, colonne, mot, hm, libre: H - tete - hm - hf - bas(j) };
    })
    .find((x) => x.libre >= 12);
  if (!choix) throw new PdfLayoutOverflow(`la réponse, niveau ${level.level}${weak ? `, ${weak.name}` : ''}`);
  const { o, j, colonne, mot, hm } = choix;
  const air = choix.libre / 3;

  bandeau(p, tete, 15);
  para(p, n.titre, M, 44, titre);
  let y = tete + air;
  poser(p, mot, M, y + (hm - haut(mot, colonne)) / 2, colonne);
  if (o) await dessin(p, `diagnostic-${n.objet}`, L - 14 + 10 - o, y + 6 + (hm - 12 - (o * 0.75 - 14)) / 2 - 14, o / 262);
  y += hm + air + 4;
  y += para(p, 'À faire', M, y, S.intertitre) + 3;
  y += poser(p, suite, M, y, S.courant) + 3;
  para(p, [{ t: lire.t, lien: suivi(r, lire.href, 'suite') }], M, y, S.courant);

  const h = bas(j);
  y = H - h;
  forme(p, `M0 ${y + 12}L${L} ${y}V${H}H0Z`, { fond: TEINTES.diagnostic.fond });
  if (weak) {
    y += 22;
    y += para(p, `À traiter en premier : ${weak.name}, ${weak.score} sur ${weak.max}`, M, y, S.intertitre);
    if (j) jauge(p, M - 1, y + 9, weak.score, weak.max, 400, { faible: true, clair: true });
    y += j ? 54 : 7;
    y += poser(p, conseil, M, y, S.courant) + 3;
    if (lien) para(p, [{ t: lien.label, lien: suivi(r, lien.href, 'suite') }], M, y, S.courant);
  } else poser(p, conseil, M, y + 32, seul);
  folio(p);
}

/** Page 2, niveau 5 : rien à faire, et pas d'audit. */
async function calme(r: Rapport, res: DiagnosticResult): Promise<void> {
  const { level } = res;
  const n = NIVEAUX[level.level];
  const p = page(r);
  const titre = { ...S.titre, max: COL };
  const s: Bloc = { px: pt(15), lh: 1.4, ls: -0.004 };
  const paras: Texte[] = [[{ t: 'Portrait type. ', g: 800 }, { t: level.reading }], level.next, res.order, [{ t: CONTACT_NEXT.button, lien: suivi(r, URL_MESSAGE, 'suite') }]];
  const tete = 80 + haut(composer(r, n.titre, titre), titre);
  const bas = paras.reduce((y, t) => y + haut(composer(r, t, s), s) + 11, tete + 24);
  await decor(p, n.objet, H - bas);
  bandeau(p, tete, 15);
  para(p, n.titre, M, 44, titre);
  let y = tete + 24;
  for (const t of paras) y += para(p, t, M, y, s) + 11;
  folio(p);
}

/** Page 3 : chaque note, sa jauge, et ce que la dimension change. */
function cinqNotes(r: Rapport, res: DiagnosticResult): void {
  const p = page(r);
  const titre: Bloc = { px: pt(25), g: 800, ls: -0.032, lh: 1 };
  const texte = `Deux questions par sujet, de 0 à 3 points chacune.${res.weak ? ' La note la plus basse passe en premier.' : ''}`;
  const tete = 42 + titre.px + 9 + haut(composer(r, texte, S.courant), S.courant) + 24;
  bandeau(p, tete);
  para(p, 'Vos cinq notes', M, 42, titre);
  const yt = base(42, titre.px, 1);
  const sur = ` sur ${res.max}`;
  const gauche = ecrire(p, sur, L - M, yt, { px: pt(14), g: 600, ancre: 'fin' });
  ecrire(p, String(res.total), L - M - gauche, yt, { px: pt(25), g: 800, ls: -0.03, ancre: 'fin' });
  para(p, texte, M, 42 + titre.px + 9, S.courant);

  const s: Bloc = { ...S.courant, lh: 1.34 };
  const pourquoi = res.dims.map((d) => composer(r, d.why, s));
  const mini = pourquoi.map((l) => 5 + 38 + 1 + haut(l, s) + 6);
  const libre = H - 56 - (tete + 12) - mini.reduce((a, b) => a + b, 0);
  if (libre < -14) throw new PdfLayoutOverflow(`les cinq notes : ${Math.round(-libre)} px de trop`);
  let y = tete + 12;
  res.dims.forEach((d, i) => {
    const h = mini[i] + libre / res.dims.length;
    const faible = d.key === res.weak?.key;
    if (faible) forme(p, boite(0, y, L, h), { fond: TEINTES.diagnostic.pale });
    const z = y + (h - mini[i]) / 2 + 5;
    ecrire(p, d.name, M, base(z + 19 - pt(15) * 0.55, pt(15), 1.1), { px: pt(15), g: 800, ls: -0.018 });
    jauge(p, M + 144, z, d.score, d.max, 258, { faible, clair: faible });
    ecrire(p, `${d.score}\u00a0sur\u00a0${d.max}`, L - M, base(z + 19 - S.courant.px * 0.71, S.courant.px), { ...S.courant, g: 600, ancre: 'fin' });
    poser(p, pourquoi[i], M, z + 39, s);
    y += h;
  });
  folio(p);
}

interface Reponse {
  question: ReturnType<typeof composer>;
  reponse: ReturnType<typeof composer>;
  points: string;
}
interface Groupe {
  d: DiagnosticDimensionResult;
  reponses: Reponse[];
  h: number;
}

/**
 * Les dix réponses, telles qu'elles ont été données, sujet par sujet. Elles tiennent en deux pages au plus : quand les
 * réponses choisies sont longues, les lignes se resserrent d'abord.
 */
async function dixReponses(r: Rapport, res: DiagnosticResult, note: { h: number; poser: (p: Page, y: number) => void }): Promise<void> {
  const titre: Bloc = { px: pt(25), g: 800, ls: -0.032, lh: 1 };
  const intro: Texte = [{ t: "Elles donnent votre niveau. Si l'une d'elles a changé, " }, { t: 'refaites le diagnostic', lien: suivi(r, '/ressources/diagnostics/maturite-ia', 'suite') }, { t: '.' }];
  const tete = 36 + titre.px + 9 + haut(composer(r, intro, S.courant), S.courant) + 28;
  const BAS = H - 56;
  const paginer = ({ lh, air, bord, haut: marge }: { lh: number; air: number; bord: number; haut: number }) => {
    const q: Bloc = { ...S.courant, lh, c: C.encre2 };
    // À droite de la réponse, ses points : leur somme fait la note du sujet.
    const a: Bloc = { ...S.courant, lh, g: 600, max: COL - 62 };
    const groupes: Groupe[] = res.dims.map((d) => {
      const reponses = d.questions.map((x) => ({ question: composer(r, x.text, q), reponse: composer(r, x.answer, a), points: `${x.value}\u00a0sur\u00a03` }));
      return { d, reponses, h: bord + pt(15) * 1.16 + reponses.reduce((t, x) => t + air + haut(x.question, q) + haut(x.reponse, a), 0) + bord };
    });
    const pages: { debut: number; g: Groupe[] }[] = [{ debut: tete + marge - 34, g: [] }];
    let y = pages[0].debut;
    groupes.forEach((g, i) => {
      const h = g.h + (pages[pages.length - 1].g.length ? 3 : 0);
      if (y + h + (i === groupes.length - 1 ? note.h : 0) > BAS) {
        pages.push({ debut: marge, g: [] });
        y = marge;
      }
      pages[pages.length - 1].g.push(g);
      y += h;
    });
    return { q, a, air, bord, pages };
  };
  const essais = [
    { lh: 1.3, air: 6, bord: 11.5, haut: 42 },
    { lh: 1.26, air: 5, bord: 9, haut: 36 },
    { lh: 1.22, air: 4, bord: 7, haut: 32 },
  ].map(paginer);
  const { q, a, air, bord, pages } = essais.find((x) => x.pages.length <= 2) ?? essais[essais.length - 1];

  for (const [i, { debut, g }] of pages.entries()) {
    const p = page(r);
    const fin = i === pages.length - 1;
    const pleine = debut + g.reduce((t, x, k) => t + x.h + (k ? 3 : 0), 0) + (fin ? note.h : 0);
    if (pleine > BAS + 1) throw new PdfLayoutOverflow('les dix réponses');
    if (fin && BAS - pleine > 190) await decor(p, 'calendrier', H - pleine - 16);
    if (!i) {
      bandeau(p, tete);
      para(p, 'Vos dix réponses', M, 36, titre);
      para(p, intro, M, 36 + titre.px + 9, S.courant);
    }
    let y = debut;
    g.forEach(({ d, reponses }, k) => {
      if (k) {
        filet(p, y);
        y += 3;
      }
      y += bord;
      const yb = base(y, pt(15), 1.16);
      ecrire(p, d.name, M, yb, { px: pt(15), g: 800, ls: -0.018 });
      ecrire(p, `${d.score}\u00a0sur\u00a0${d.max}`, L - M, yb, { ...S.etiquette, g: 600, c: C.encre2, ancre: 'fin' });
      y += pt(15) * 1.16;
      for (const x of reponses) {
        y += air;
        y += poser(p, x.question, M, y, q);
        ecrire(p, x.points, L - M, base(y, a.px, a.lh), { ...S.etiquette, c: C.encre2, ancre: 'fin' });
        y += poser(p, x.reponse, M, y, a);
      }
      y += bord;
    });
    if (fin) note.poser(p, y);
    folio(p);
  }
}
