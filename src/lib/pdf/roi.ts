// Rapport du calculateur de temps récupérable, six pages A5 au dessin des PDF de ressources.
// 1. couverture · 2. la réponse : le budget à ne pas dépasser, ou pourquoi il n'y en a pas · 3. le calcul pas à pas ·
// 4. la prudence · 5. la fiche · 6. la dernière page. Calcul : src/lib/lead-tools/roi.ts, jamais refait ici.
import type { RoiResult } from '../lead-tools/roi';
import { ROI_SENSITIVITY_KEY } from '../lead-tools/roi';
import { AUDIT_BOOKING_LABEL, AUDIT_DELAI, AUDIT_DUREE } from '../../data/conversion';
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
  bandeau,
  base,
  boite,
  cercle,
  composer,
  couverture,
  creer,
  dans,
  decor,
  derniere,
  dessin,
  ecrire,
  eur,
  fiche,
  filet,
  folio,
  forme,
  frDate,
  haut,
  large,
  methode,
  num,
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

export const ROI_PDF_FILENAME = 'waimia-estimation-temps-recuperable.pdf';

/**
 * zero : une des valeurs saisies est à zéro, on ne conclut pas (testé avant « sans-retour », qui sinon accuserait à
 * tort le coût de fonctionnement). sans-retour : le projet ne se rembourse pas en douze mois. sans-cout : le coût
 * mensuel est resté à zéro, le budget est surestimé. budget : le cas courant.
 */
type Cas = 'zero' | 'sans-retour' | 'sans-cout' | 'budget';
const casDe = (res: RoiResult): Cas =>
  res.values.valeurAn === 0 ? 'zero' : res.inputs.coutMensuel > 0 && res.values.plafond <= 0 ? 'sans-retour' : res.inputs.coutMensuel === 0 ? 'sans-cout' : 'budget';

const COUT: Lecture = { t: 'Combien coûte un projet IA en PME', href: '/ressources/guides/cout-projet-ia-pme' };
const LECTURE: Record<Cas, Lecture> = {
  zero: { t: "Refaire l'estimation", href: '/ressources/outils/calculateur-roi-ia' },
  'sans-retour': { t: 'Quelles tâches automatiser en premier', href: '/ressources/guides/taches-a-automatiser-pme' },
  'sans-cout': COUT,
  budget: COUT,
};
const AIDES: Lecture = { t: 'Quelles aides pour financer un projet IA', href: '/ressources/guides/aides-financement-projet-ia' };
const AUDIT = `${AUDIT_DUREE.fr} en visio, gratuites`;
const ENSUITE = `Vous saurez ensuite par écrit, sous ${AUDIT_DELAI.fr},`;
const VERIFIER = { titre: 'Vérifier ces heures avec Simon', texte: `${AUDIT}, sur les tâches que vous aviez en tête. ${ENSUITE} lesquelles valent un chantier. Si aucune ne le vaut, il vous le dit.` };
const APPEL: Record<Cas, { titre: string; texte: string }> = {
  zero: { titre: 'Reprendre vos chiffres avec Simon', texte: `${AUDIT}. ${ENSUITE} quelle tâche mesurer et si elle vaut un chantier.` },
  'sans-retour': { titre: 'Chercher une tâche qui se rembourse', texte: `${AUDIT}, avec Simon. ${ENSUITE} si une autre tâche vaut un chantier. Si aucune ne le vaut, il vous le dit.` },
  'sans-cout': VERIFIER,
  budget: VERIFIER,
};
const RELEVE = { titre: 'Vérifiez la part automatisable', consigne: 'Prenez une tâche et notez chaque passage pendant une semaine.', champs: ['La tâche observée', 'Qui note, et où', 'Les cas qui demanderont toujours une personne', 'La part automatisable après ce relevé'] };
const FICHE: Record<Cas, { titre: string; consigne: string; champs: string[] }> = {
  zero: { titre: 'Corrigez la valeur à zéro', consigne: 'Un ordre de grandeur suffit pour refaire le calcul.', champs: ["Heures par semaine, pour toute l'équipe", 'Part de ce temps qui peut être automatisée', "Coût d'une heure, charges comprises"] },
  'sans-retour': { titre: 'Cherchez une tâche plus fréquente', consigne: "Demandez à l'équipe ce qu'elle refait tous les jours.", champs: ['La tâche', 'Qui la fait', "Heures par semaine, pour toute l'équipe"] },
  'sans-cout': RELEVE,
  budget: RELEVE,
};
const pc = (v: number) => `${num(v, 2)}\u00a0%`;
/** Une quantité et son nom : le pluriel commence à deux (0 heure, 1,5 heure, 2 heures). */
const quantite = (v: number, nom: string, decimales = 0) => `${num(v, decimales)}\u00a0${nom}${Number(v.toFixed(decimales)) < 2 ? '' : 's'}`;
/** Un budget nul ou négatif ne s'écrit jamais en euros. */
const budget = (v: number) => (v > 0 ? eur(v) : 'aucun');

export async function renderRoiPdf(res: RoiResult, ctx: ReportContext): Promise<Fini & { depart: string }> {
  const cas = casDe(res);
  const date = frDate(ctx.date);
  const r = await creer('calculateur', {
    sujet: `Estimation du ${date} : ${quantite(res.values.heuresAn, 'heure')} par an, budget maximal ${budget(res.values.plafond)} pour un retour en 12 mois.`,
    mots: ['Waimia', 'calculateur', 'ROI', 'IA', 'PME'],
    date: ctx.date,
  });
  const appel: Appel = { ...APPEL[cas], bouton: AUDIT_BOOKING_LABEL.fr, url: URL_AUDIT, direct: true };
  const { p, feuille } = await couverture(r, {
    dessin: 'couverture-calculateur',
    date: `Estimation du ${date}, d'après vos cinq chiffres`,
    avant: `${AUDIT}, pour savoir par écrit ${cas === 'zero' || cas === 'sans-retour' ? 'quelle tâche mérite un calcul' : 'si ces heures se récupèrent'}.`,
    appel,
  });
  resultat(p, feuille, res, cas, false);
  if (cas === 'zero' || cas === 'sans-retour') await sansBudget(r, res, cas);
  else await avecBudget(r, res, cas);
  calcul(r, res, cas);
  await prudence(r, res, cas, methode(r, `Cette estimation utilise vos chiffres du ${date}, et aucune donnée de marché. Elle ne vaut pas devis.`, ctx.email));
  fiche(r, FICHE[cas], appel);
  const fin = await derniere(r, appel, "Joignez votre fiche en répondant à l'e-mail qui contenait ce rapport : Simon la lit.", [LECTURE[cas], AIDES]);
  resultat(fin.p, fin.feuille, res, cas, true);
  return { ...(await terminer(r)), depart: 'La réponse est en page 2, le calcul en page 3, une fiche à remplir en page 5.' };
}

/** Les heures par an, dans la bande de la feuille dessinée. */
function resultat(p: Page, m: number[], res: RoiResult, cas: Cas, serre: boolean): void {
  const t = cas === 'zero' ? '? h' : `${num(res.values.heuresAn)}\u00a0h`;
  const s = { g: 800 as const, ls: -0.03, c: C.nuit };
  const px = Math.min(76, 238 / large(p.r, t, { ...s, px: 1 }));
  const bande = serre ? 86 + 100 + 6 : 96 + 135 + 12;
  dans(p, m, () => ecrire(p, t, 150, bande + (serre ? 92 : 108) / 2 + px * 0.35, { ...s, px, ancre: 'milieu' }));
}

const TITRE = { ...S.titre, max: COL };

/** Page 2 quand il n'y a pas de budget à donner. */
async function sansBudget(r: Rapport, res: RoiResult, cas: 'zero' | 'sans-retour'): Promise<void> {
  const p = page(r);
  const titre = cas === 'zero' ? 'Il manque un chiffre pour conclure' : "Rien à lancer pour l'instant";
  const texte =
    cas === 'zero'
      ? "Une de vos valeurs est à zéro : les heures par semaine, la part automatisable ou le coût d'une heure. Le calcul ne peut rien dire sans elle. Corrigez-la, puis refaites l'estimation."
      : `Tel quel, ce projet ne se rembourse pas en douze mois. Le faire tourner coûterait ${eur(res.inputs.coutMensuel * 12)} par an, pour ${eur(res.values.valeurAn)} de temps récupéré. Ne demandez pas de devis sur cette base. Cherchez une tâche plus fréquente, ou gardez seulement la partie la plus répétitive, puis refaites le calcul.`;
  const s: Bloc = { px: pt(15), lh: 1.4, ls: -0.004 };
  const paras: Texte[] = [texte, [{ t: LECTURE[cas].t, lien: suivi(r, LECTURE[cas].href, 'suite') }]];
  const tete = 80 + haut(composer(r, titre, TITRE), TITRE);
  const bas = paras.reduce((y, t) => y + haut(composer(r, t, s), s) + 11, tete + 24);
  await decor(p, cas === 'zero' ? 'postits' : 'calendrier', H - bas);
  bandeau(p, tete, 15);
  para(p, titre, M, 44, TITRE);
  let y = tete + 24;
  for (const t of paras) y += para(p, t, M, y, s) + 11;
  folio(p);
}

/** Page 2 avec un budget : le montant en grand, d'où il vient, et ce qu'il devient si la part automatisable est plus basse. */
async function avecBudget(r: Rapport, res: RoiResult, cas: 'sans-cout' | 'budget'): Promise<void> {
  const { heuresAn, valeurAn, plafond } = res.values;
  const part = res.inputs[ROI_SENSITIVITY_KEY];
  const [low] = res.scenarios;
  const bas = low.outputs.plafond;
  const cout = eur(res.inputs.coutMensuel * 12);
  const debut = `D'après vos chiffres, l'IA pourrait rendre ${quantite(heuresAn, 'heure')} par an à votre équipe, soit ${eur(valeurAn)}.`;
  const texte =
    cas === 'budget'
      ? `${debut} Une fois payés ${cout} de fonctionnement, il reste ${eur(plafond)} pour la mise en place si vous voulez un retour en douze mois. Un devis plus élevé signale un périmètre trop large, ou une tâche qui ne revient pas assez souvent.`
      : `${debut} Un projet qui se rembourse en douze mois coûte moins que ce montant. Vous avez laissé le coût mensuel à zéro : les abonnements, l'usage de l'IA et la maintenance feront baisser ce plafond.`;
  const alerte =
    low.partAuto === 0
      ? 'Tout ce calcul repose sur la part automatisable. Vérifiez-la avant de demander un devis.'
      : bas <= 0
        ? `À ${pc(low.partAuto)} de part automatisable au lieu de ${pc(part)}, il ne reste aucun budget. Vérifiez cette part avant de demander un devis.`
        : `À ${pc(low.partAuto)} de part automatisable au lieu de ${pc(part)}, ce budget tombe à ${eur(bas)}.`;

  const p = page(r);
  // le titre : le montant en grand, ou une phrase
  const gros: Bloc = { px: 0, g: 800, ls: -0.036, lh: 1 };
  gros.px = pt([60, 56, 52, 48, 44, 40, 36, 32, 28].find((x) => large(r, eur(plafond), { ...gros, px: pt(x) }) <= L - 104) ?? 28);
  const petit: Bloc = { px: pt(20), g: 800, ls: -0.022, lh: 1 };
  const phrase = `Un budget maximal de ${eur(plafond)}, à revoir à la baisse`;
  const tete = 80 + (cas === 'budget' ? petit.px * 1.15 + gros.px : haut(composer(r, phrase, TITRE), TITRE));
  bandeau(p, tete, 15);
  if (cas === 'budget') {
    para(p, 'Votre budget maximal :', M, 44, petit);
    para(p, eur(plafond), M, 44 + petit.px * 1.15, gros);
  } else para(p, phrase, M, 44, TITRE);

  // l'alerte et ses barres, en bas
  const fort: Bloc = { px: pt(14), g: 600, lh: 1.3 };
  const barres = [[part, plafond], ...(low.partAuto > 0 ? [[low.partAuto, bas]] : [])];
  const h = 22 + haut(composer(r, alerte, fort), fort) + 12 + barres.length * 38 - 8 + 52;
  let y = H - h;
  forme(p, `M0 ${y + 12}L${L} ${y}V${H}H0Z`, { fond: TEINTES.calculateur.fond });
  y += 22 + para(p, alerte, M, y + 22, fort) + 12;
  barres.forEach(([a, v], i) => {
    const l = Math.max(1.5, Math.max(0, Math.min(100, (v / plafond) * 100)) * 0.62) / 100;
    const piste = COL - 64;
    const yb = base(y + 15 - S.courant.px * 0.71, S.courant.px);
    ecrire(p, pc(a), M, yb, { ...S.courant, g: 800 });
    forme(p, boite(M + 64, y, l * piste, 30), { fond: i ? C.prudent : C.champ });
    ecrire(p, budget(v), M + 64 + l * piste + 12, yb, { ...S.courant, g: 800 });
    y += 38;
  });

  // le texte et la calculette se partagent le milieu
  const colonne: Bloc = { ...S.courant, max: 270 };
  const lignes = composer(r, texte, colonne);
  const lien: Bloc = { ...S.courant, max: 270 };
  const lire: Texte = [{ t: LECTURE[cas].t, lien: suivi(r, LECTURE[cas].href, 'suite') }];
  const ht = haut(lignes, colonne) + 12 + haut(composer(r, lire, lien), lien);
  const libre = H - h - tete;
  if (ht > libre) throw new PdfLayoutOverflow(`le budget : ${Math.round(ht - libre)} px de trop`);
  let z = tete + (libre - ht) / 2;
  await dessin(p, 'calculateur-calculette', L - 14 + 10 - 236, tete + (libre - 177) / 2 - 7, 236 / 262);
  z += poser(p, lignes, M, z, colonne) + 12;
  para(p, lire, M, z, lien);
  folio(p);
}

/** Page 3 : les cinq étapes, chacune avec sa barre. */
function calcul(r: Rapport, res: RoiResult, cas: Cas): void {
  const { heuresTaches, semaines, tauxHoraire, coutMensuel } = res.inputs;
  const part = res.inputs[ROI_SENSITIVITY_KEY];
  const { heuresAn, valeurAn, plafond } = res.values;
  const passees = heuresTaches * semaines;
  const cout = coutMensuel * 12;
  const v = Math.max(valeurAn, cout, 1);
  const pct = (x: number, m: number) => Math.max(0, Math.min(1, x / m));
  type Etape = { titre: string; texte: string; barre?: { de?: number; l: number; c: typeof C.champ } };
  const etapes: Etape[] = [
    { titre: 'Temps passé sur ces tâches', texte: `${quantite(heuresTaches, 'heure', 2)} par semaine pendant ${quantite(semaines, 'semaine')}, soit ${quantite(passees, 'heure', 1)} par an.`, barre: passees ? { l: 1, c: C.heures } : undefined },
    { titre: 'Temps récupérable', texte: `${pc(part)} de ce total, soit ${quantite(heuresAn, 'heure')}.`, barre: heuresAn ? { l: pct(heuresAn, passees), c: C.heures } : undefined },
    { titre: `Valeur de ce temps, à ${num(tauxHoraire, 2)} € de l'heure`, texte: `${eur(valeurAn)}.`, barre: cas === 'zero' ? undefined : { l: pct(valeurAn, v), c: C.champ } },
    { titre: `Fonctionnement, ${num(coutMensuel, 2)} € par mois`, texte: `${eur(cout)} par an.`, barre: cas === 'zero' ? undefined : { de: pct(Math.max(0, valeurAn - cout), v), l: pct(cout, v), c: C.nuit } },
    cas === 'zero'
      ? { titre: 'Budget de mise en place', texte: 'impossible à calculer, une valeur est à zéro.' }
      : cas === 'sans-retour'
        ? { titre: 'Budget de mise en place', texte: 'aucun, le projet ne se rembourse pas en douze mois.', barre: { l: 0, c: C.champ } }
        : { titre: 'Budget de mise en place à ne pas dépasser', texte: `${eur(plafond)}.`, barre: { l: pct(plafond, v), c: C.champ } },
  ];
  const p = page(r);
  const titre: Bloc = { px: pt(25), g: 800, ls: -0.032, lh: 1 };
  const tete = 38 + titre.px + 32;
  bandeau(p, tete);
  para(p, 'Le calcul, étape par étape', M, 38, titre);

  const s: Bloc = { ...S.courant, max: COL - 58 };
  const blocs = etapes.map((e) => composer(r, [{ t: `${e.titre} : `, g: 800 }, { t: e.texte }], s));
  const mini = etapes.map((e, i) => 8 + haut(blocs[i], s) + (e.barre ? 35 : 0) + (i === 4 ? 20 : 10));
  const debut = tete + 14;
  const air = Math.max(0, (H - 56 - debut - mini.reduce((a, b) => a + b, 0)) / 4);
  let y = debut;
  const arrets: number[] = [];
  etapes.forEach((e, i) => {
    arrets.push(y + 24);
    const z = y + 8 + poser(p, blocs[i], M + 58, y + 8, s) + 9;
    if (e.barre) {
      const l = COL - 58;
      forme(p, boite(M + 58, z, l, 26), { fond: C.fondBarre });
      if (e.barre.l > 0) forme(p, boite(M + 58 + (e.barre.de ?? 0) * l, z, Math.max(0.008, e.barre.l) * l, 26), { fond: e.barre.c });
    }
    y += mini[i] + air;
  });
  forme(p, `M${M + 20} ${arrets[0]}V${arrets[4]}`, { trait: C.champ, ep: 9 });
  arrets.forEach((a, i) => {
    forme(p, cercle(M + 20, a, 15.5), { fond: C.papier, trait: C.champ, ep: 5.5 });
    ecrire(p, String(i + 1), M + 20, a + 6.5, { px: 17, g: 800, ancre: 'milieu', c: C.nuit });
  });
  folio(p);
}

/** Page 4 : le même calcul avec une part plus basse et plus haute, puis ce que le chiffre ne dit pas. */
async function prudence(r: Rapport, res: RoiResult, cas: Cas, note: { h: number; poser: (p: Page, y: number) => void }): Promise<void> {
  const p = page(r);
  const part = res.inputs[ROI_SENSITIVITY_KEY];
  // À 100 % saisis, la colonne « Favorable » répéterait la vôtre.
  const sc = cas === 'zero' ? [] : res.scenarios.slice(0, res.scenarios[2].partAuto > part ? 3 : 2);
  const autres = sc.filter((_, i) => i !== 1).map((x) => pc(x.partAuto));
  const texte = `C'est le chiffre le plus fragile de l'estimation. Voici le résultat à ${autres.join(', puis à ')}.`;
  const titre: Bloc = { px: pt(25), g: 800, ls: -0.032, lh: 1, titre: true };
  const suite = { px: pt(18), g: 800 as const, ls: -0.024, lh: 1.1 };
  const dits = [
    "Une heure récupérée n'est une économie que si elle sert à autre chose. Le calcul compte du temps, vos charges ne baissent pas d'autant.",
    "Il ignore le temps que l'équipe mettra à s'y faire, et les erreurs évitées.",
    'Seul un essai en conditions réelles, mesuré avant et après, donnera un vrai chiffre.',
  ];
  const nu = !sc.length;
  const t = composer(r, nu ? 'Ce que ce calcul ne dit pas' : 'Si la part automatisable changeait', titre);
  const tete = 38 + haut(t, titre) + (nu ? 0 : 9 + haut(composer(r, texte, S.courant), S.courant)) + 32;
  const tableau = nu ? 0 : 16 + 63 + 3 * 47.5;
  const bas = tete + tableau + (nu ? 11 : 22 + suite.px * 1.1) + dits.reduce((y, d) => y + 7 + haut(composer(r, d, S.courant), S.courant), 0) + note.h;
  if (bas > H - 40) throw new PdfLayoutOverflow(`la prudence : ${Math.round(bas - H + 40)} px de trop`);
  if (H - 56 - bas > 190) await decor(p, 'regle', H - bas - 16);
  bandeau(p, tete);
  poser(p, t, M, 38, titre);
  if (!nu) para(p, texte, M, 38 + haut(t, titre) + 9, S.courant);

  let y = tete + 16;
  if (nu) y -= 5;
  else {
    const cw = (COL - 126) / sc.length;
    const X = (i: number) => M + 126 + i * cw;
    const lignes: [string, (o: Record<string, number>) => string][] = [
      ['Heures par an', (o) => num(o.heuresAn)],
      ['Valeur par an', (o) => eur(o.valeurAn)],
      ['Budget maximal', (o) => budget(o.plafond)],
    ];
    const v = { g: 600 as const, ls: -0.01 };
    const px = pt([15, 14, 13, 12, 11, 10].find((x) => sc.every((o) => lignes.every(([, f]) => large(r, f(o.outputs), { ...v, g: 800, px: pt(x) }) <= cw - 14))) ?? 9);
    forme(p, boite(X(1), y, cw, 63 + 3 * 47.5), { fond: TEINTES.calculateur.pale });
    ['Prudent', 'Vos chiffres', 'Favorable'].slice(0, sc.length).forEach((nom, i) => {
      ecrire(p, nom, X(i) + 12, base(y + 12, pt(11), 1.32), { ...S.etiquette, g: 600, c: C.encre2 });
      ecrire(p, pc(sc[i].partAuto), X(i) + 12, base(y + 31.4, pt(22), 1.05), { px: pt(22), g: 800, ls: -0.03 });
    });
    y += 63;
    lignes.forEach(([nom, f], j) => {
      filet(p, y);
      ecrire(p, nom, M, base(y + 3 + 22.2 - pt(11) * 0.66, pt(11), 1.32), { ...S.etiquette, g: 600, c: C.encre2 });
      sc.forEach((o, i) => ecrire(p, f(o.outputs), X(i) + 12, base(y + 3 + 22.2 - px * 0.71, px), { ...v, px, g: j === 2 ? 800 : 600 }));
      y += 47.5;
    });
    y += 22;
    y += para(p, 'Ce que ce chiffre ne dit pas', M, y, suite);
  }
  for (const d of dits) y += 7 + para(p, d, M, y + 7, S.courant);
  note.poser(p, y);
  folio(p);
}
