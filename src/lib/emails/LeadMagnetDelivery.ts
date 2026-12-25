// Email · LeadMagnetDelivery · POST /api/lead-magnet
// Livre une ressource : le fichier EN PIÈCE JOINTE (jamais de lien public, les ressources sont verrouillées),
// ou les réponses saisies à l'écran, ou le rapport calculé d'un outil.
// Réussi quand la personne ouvre la pièce jointe, puis répond ou prend rendez-vous. D'où l'ordre : une phrase
// qui sert déjà, le fichier et par où le prendre, un bouton, une question à laquelle on répond en une ligne.
// La relance J+3 n'y est annoncée, avec son lien de refus, que si elle est planifiée (`refusUrl`).
import {
  wrapEmail, escapeHtml, fr, en, suivi, salut, p, petit, lien, carte, lignes, bouton, question, signature,
  quiTient, eyebrowStyle, h1Style, mutedStyle, pStyle, APERCU_MAX, IMAGES, INK, OBJET_MAX, PAPER, type Lang,
} from "./_layout";
import { AUDIT_BOOKING_LABEL, AUDIT_DELAI, AUDIT_DUREE } from "../../data/conversion";
import { RELANCE_DELAY_MS } from "../relance";
import type { TexteRapport } from "./rapports";

export interface SummaryLine {
  label: string;
  value: string;
}

/**
 * Texte propre à un e-mail. Ressource : écrit dans private/lead-magnets-src/<slug>/texte.mjs, lu dans
 * src/data/ressources-envoi.generated.ts. Rapport calculé : ./rapports.ts.
 */
export interface ResourceEmail {
  /** 50 signes au plus. */
  objet: string;
  /** 90 signes au plus. */
  apercu: string;
  /** Une phrase qui sert même sans ouvrir le fichier. */
  utile: string;
  /** Avant le bouton : ce que la personne saura après l'échange. Absente : la phrase commune. */
  suite?: string;
  /** Une seule question, à laquelle on répond en une ligne. */
  question: string;
}

/** Fichier joint. Les trois derniers champs viennent de la ressource ; absents, l'e-mail n'en dit rien. */
export interface DeliveryFile {
  filename: string;
  sizeBytes: number;
  pages?: number;
  /** Temps demandé : « 20 minutes », « Une séance de travail ». */
  duree?: string;
  /** Par où le prendre, en une phrase : « Ouvrez-le à la page 3 : c'est la fiche à remplir. » */
  depart?: string;
}

interface Props {
  /** Titre de la ressource : le même que sur la couverture du PDF. */
  title: string;
  /** URL canonique de la page de la ressource */
  pageUrl: string;
  /** Fichiers joints à cet e-mail (nom et taille en octets) ; aucun lien de téléchargement */
  attachments?: DeliveryFile[];
  /** Langue de l'e-mail */
  lang?: Lang;
  /** Précision propre à la ressource (LEAD_MAGNETS[slug].note) */
  note?: string;
  /** Résultats saisis ou calculés à l'écran, recopiés tels quels */
  summary?: SummaryLine[];
  /** URL de prise de rendez-vous pour l'audit */
  auditUrl: string;
  /** Variante rapport (outils gratuits) : remplace le récapitulatif et le texte. */
  report?: ReportEmail;
  /** Lien signé de refus de la relance J+3 (absent : aucune relance planifiée, aucune mention). */
  refusUrl?: string;
  /** Texte propre à la ressource, dans la langue de l'e-mail. Absent : le texte par défaut. */
  email?: ResourceEmail;
  /** Promesse de la couverture : ce que l'on saura décider à la fin. */
  promesse?: string;
  /** `utm_campaign` des liens. */
  slug: string;
  firstName?: string;
}

/**
 * Variante « rapport » des outils gratuits (diagnostic, calculateur) : le résultat recalculé par
 * le serveur et le rapport PDF en pièce jointe. Remplace le récapitulatif ligne à ligne.
 */
export interface ReportEmail {
  texte: TexteRapport;
  /** Chiffres clés affichés dans la carte de résultat, le premier en grand. */
  metrics: { label: string; value: string }[];
  /** Diagnostic : le niveau atteint, dessiné sur son échelle à la place du premier chiffre. */
  niveau?: { n: number; sur: number; nom: string };
  /** Rapport joint (null : génération échouée, l'e-mail le dit). */
  pdf: DeliveryFile | null;
}

const DEFAUT = {
  fr: {
    fichier: "Avant d'ouvrir le document, écrivez en une phrase ce que vous voulez décider. Vous verrez tout de suite quelles pages lire, et lesquelles laisser.",
    ecran: "Commencez par une seule ligne, celle qui revient le plus souvent. Mesurez-la une semaine avant de choisir un outil.",
    suite: `Si vous préférez avancer avec quelqu'un, l'audit est gratuit : ${AUDIT_DUREE.fr} en visio avec moi, sur vos tâches à vous. Vous recevez ensuite une cartographie écrite, sous ${AUDIT_DELAI.fr}.`,
    question: "Quelle tâche vous prend le plus de temps en ce moment ?",
  },
  en: {
    fichier: "Before you open the document, write down in one sentence what you want to decide. You will see at once which pages to read, and which to skip.",
    ecran: "Start with a single line, the one that comes up most often. Measure it for a week before you choose a tool.",
    suite: `If you would rather move forward with someone, the audit is free: ${AUDIT_DUREE.en} by video with me, on your own tasks. You then receive a written task map, within ${AUDIT_DELAI.en}.`,
    question: "Which task takes up most of your time right now?",
  },
} as const;

/** Objet, 50 signes au plus : celui de la ressource, sinon le titre s'il tient, sinon une formule courte. */
export function deliverySubject({ title, lang = "fr", hasFiles, email }: { title: string; lang?: Lang; hasFiles: boolean; email?: ResourceEmail }): string {
  return lang === "en"
    ? quiTient(OBJET_MAX, email?.objet, hasFiles && `${title}, attached`, title, hasFiles ? "Your document is attached" : "Your answers, to keep")
    : quiTient(OBJET_MAX, email?.objet, hasFiles && `${title}, en pièce jointe`, title, hasFiles ? "Votre document est en pièce jointe" : "Vos réponses, à garder");
}

const taille = (octets: number, lang: Lang): string => {
  const anglais = lang === "en";
  if (octets >= 1024 * 1024) return `${(octets / (1024 * 1024)).toFixed(1).replace(".", anglais ? "." : ",")}\u00a0${anglais ? "MB" : "Mo"}`;
  return `${Math.max(1, Math.round(octets / 1024))}\u00a0${anglais ? "KB" : "Ko"}`;
};

/** Un fichier joint : la feuille au coin jaune, son nom, son poids, par où le prendre. */
function fichier(f: DeliveryFile, lang: Lang, haut: number): string {
  const anglais = lang === "en";
  const genre = (/\.([a-z0-9]{2,4})$/i.exec(f.filename)?.[1] ?? "").toUpperCase();
  const image = genre === "ZIP" ? "archive" : "feuille";
  // Les documents n'existent qu'en français : un lecteur anglais le sait avant d'ouvrir.
  const detail = [genre, anglais && genre === "PDF" && "in French", f.pages && `${f.pages} pages`, taille(f.sizeBytes, lang)].filter(Boolean).join(", ");
  const duree = f.duree && `${anglais ? "Time needed" : "À prévoir"} : ${f.duree.charAt(0).toLocaleLowerCase("fr-FR")}${f.duree.slice(1).replace(/\.$/, "")}.`;
  const typo = (t: string) => escapeHtml(anglais ? en(t.replace(" :", ":")) : fr(t));
  return (
    `<tr><td width="56" valign="top" style="width:56px;padding:${haut}px 0 0;"><img src="${IMAGES}/${image}.png" width="56" height="72" alt="${genre || "Document"}" style="display:block;width:56px;height:72px;border:0;font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:72px;font-weight:bold;text-align:center;color:${INK};" class="w-t" /></td>` +
    `<td valign="top" style="padding:${haut}px 0 0 16px;"><p class="w-t" style="${pStyle}margin:0 0 2px;line-height:1.35;word-break:break-word;"><strong>${escapeHtml(f.filename)}</strong></p>` +
    `<p class="w-t2" style="${mutedStyle}margin:0;">${typo(detail)}</p>` +
    [f.depart, duree].filter((t): t is string => Boolean(t)).map((t) => `<p class="w-t" style="${pStyle}font-size:16px;line-height:1.45;margin:6px 0 0;">${typo(t)}</p>`).join("") +
    `</td></tr>`
  );
}

const fichiers = (liste: DeliveryFile[], lang: Lang, haut: number): string =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${liste.map((f, i) => fichier(f, lang, i ? 20 : haut)).join("")}</table>`;

const JOURS_RELANCE = RELANCE_DELAY_MS / 86_400_000;
/** P.-S. : la relance annoncée et son refus, seulement si elle est planifiée. */
function refusLine(refusUrl: string | undefined, lang: Lang): string {
  if (!refusUrl) return "";
  return lang === "en"
    ? p(`P.S. I will write to you once, in ${JOURS_RELANCE} days, with one question. If you would rather I did not, you can ${lien(refusUrl, "decline in one click")}.`, "margin:26px 0 0;")
    : p(`P.-S. Je vous écrirai une fois, dans ${JOURS_RELANCE}\u00a0jours, avec une question. Si vous préférez que non, vous pouvez ${lien(refusUrl, "refuser en un clic")}.`, "margin:26px 0 0;");
}

/** Pied. `garder` : « Gardez cet e-mail : … », quand un fichier est joint. */
const pourquoi = (lang: Lang, garder = ""): string =>
  lang === "en"
    ? `${garder}You receive ${garder ? "it" : "this email"} because you asked for it on waimia.com. No mailing list without your consent.`
    : `${garder}Vous ${garder ? "le recevez" : "recevez cet e-mail"} parce que vous l’avez demandé sur waimia.com. Aucune liste sans votre accord.`;

/** Les niveaux du diagnostic, dessinés en cases : visibles images coupées, et toujours dits en toutes lettres au-dessus. */
function echelle(n: number, sur: number): string {
  const cases = Array.from({ length: sur }, (_, i) => {
    const plein = i < n;
    return `<td class="${plein ? "w-plein" : "w-vide"}" height="12" style="height:12px;font-size:0;line-height:0;background:${plein ? "#18368D" : PAPER};border:2px solid #18368D;">&nbsp;</td>`;
  });
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:12px 0 10px;"><tr>${cases.join(`<td width="6" style="width:6px;font-size:0;line-height:0;">&nbsp;</td>`)}</tr></table>`;
}

function ReportDelivery({ texte, metrics, niveau, pdf }: ReportEmail, pageUrl: string, campagne: string, refusUrl?: string, firstName?: string): string {
  const [premier, ...autres] = metrics;
  const [etiquette, valeur] = niveau ? [`Niveau ${niveau.n} sur ${niveau.sur}`, niveau.nom] : [premier.label, premier.value];
  const resultat = carte(
    `<p class="w-t2" style="${eyebrowStyle}">${escapeHtml(etiquette)}</p>` +
      `<p class="w-t" style="${h1Style}margin:0 0 8px;">${escapeHtml(valeur)}</p>${niveau ? echelle(niveau.n, niveau.sur) : ""}` +
      lignes(autres.map((m) => ({ ...m, emphasis: true })), 56),
  );
  const joint = pdf
    ? p(fr("Le détail est dans le rapport, en pièce jointe de cet e-mail :"), "margin:0 0 14px;") + carte(fichiers([pdf], "fr", 0))
    : p(fr("Le rapport PDF n'a pas pu être joint cette fois. Votre résultat est ci-dessus, et je vous envoie le rapport complet à la main dans la journée."));
  const content =
    salut(firstName) +
    p(escapeHtml(fr(texte.utile))) +
    resultat +
    joint +
    p(escapeHtml(fr(texte.suite))) +
    bouton(suivi(texte.bouton.url, "ressource", campagne, "bouton"), fr(texte.bouton.texte)) +
    question(texte.question) +
    signature() +
    refusLine(refusUrl, "fr");
  return wrapEmail(content, texte.apercu, pageUrl, { bande: "ressource", alt: pdf ? "Waimia. Votre rapport est joint." : "Waimia. Votre résultat est calculé.", famille: "ressource", campagne, pourquoi: pourquoi("fr") });
}

export default function LeadMagnetDelivery({
  title,
  pageUrl,
  attachments = [],
  lang = "fr",
  note,
  summary = [],
  auditUrl,
  report,
  refusUrl,
  email,
  promesse,
  slug,
  firstName,
}: Props): string {
  if (report) return ReportDelivery(report, pageUrl, slug, refusUrl, firstName);

  const anglais = lang === "en";
  const typo = anglais ? en : fr;
  const joint = attachments.length > 0;
  const defaut = DEFAUT[lang];

  const entete =
    `<p class="w-t" style="${h1Style}font-size:21px;margin:0 0 ${promesse ? 6 : 0}px;">${escapeHtml(fr(title))}</p>` +
    (promesse ? `<p class="w-t" style="${pStyle}font-size:16px;line-height:1.45;margin:0;">${escapeHtml(typo(promesse))}</p>` : "");
  const annonce = joint
    ? anglais
      ? attachments.length > 1 ? "Here is what you asked for. Both files are attached to this email:" : "Here is the document you asked for. It is attached to this email:"
      : attachments.length > 1 ? "Voici ce que vous avez demandé. Les fichiers sont en pièce jointe de cet e-mail :" : "Voici le document que vous avez demandé, en pièce jointe de cet e-mail :"
    : anglais ? "Here is the version to keep:" : "Voici la version à garder :";

  const recapitulatif = summary.length
    ? (joint ? p(typo(anglais ? "And what you entered on screen:" : "Et ce que vous avez saisi à l'écran :"), "margin:0 0 14px;") : "") +
      carte((joint ? "" : entete + `<div style="height:14px;line-height:14px;font-size:0;">&nbsp;</div>`) + lignes(summary)) +
      petit(typo(anglais ? "These are your answers and your assumptions. They promise no result." : "Ce sont vos réponses et vos hypothèses. Elles ne promettent aucun résultat."))
    : "";

  const garder = !joint
    ? ""
    : anglais
      ? `Keep this email: ${attachments.length > 1 ? "the files have" : "the file has"} no public link. `
      : `Gardez cet e-mail : ${attachments.length > 1 ? "les fichiers n'ont" : "le fichier n'a"} pas de lien public. `;

  const content =
    salut(firstName, lang) +
    p(escapeHtml(typo(email?.utile ?? (joint ? defaut.fichier : defaut.ecran)))) +
    p(typo(annonce), "margin:0 0 14px;") +
    (joint || !summary.length ? carte(entete + (joint ? fichiers(attachments, lang, 18) : "")) : "") +
    recapitulatif +
    // La note renvoie à la page (la version Word de la charte) : son adresse la suit, en toutes lettres.
    (note ? p(`${escapeHtml(typo(note))}<br />${lien(suivi(pageUrl, "ressource", slug, "texte"), escapeHtml(pageUrl.replace(/^https?:\/\//, "")), "word-break:break-word;")}`) : "") +
    p(escapeHtml(typo(email?.suite ?? defaut.suite))) +
    bouton(suivi(auditUrl, "ressource", slug, "bouton"), typo(AUDIT_BOOKING_LABEL[lang])) +
    question(email?.question ?? defaut.question, lang) +
    signature(lang) +
    refusLine(refusUrl, lang);

  const apercu = anglais
    ? joint ? "The file is attached, with one question I would like you to answer." : "What you entered is copied here, with one question for you."
    : joint ? "Le fichier est joint, avec une question à laquelle répondre en une ligne." : "Ce que vous avez saisi est recopié ici, avec une question en fin.";
  const alt = anglais
    ? joint ? attachments.length > 1 ? "Waimia. Your files are attached." : undefined : "Waimia. Your answers, to keep."
    : joint ? attachments.length > 1 ? "Waimia. Vos fichiers sont joints." : undefined : "Waimia. Vos réponses, à garder.";
  return wrapEmail(content, quiTient(APERCU_MAX, email?.apercu, apercu), pageUrl, { lang, bande: "ressource", alt, famille: "ressource", campagne: slug, pourquoi: pourquoi(lang, typo(garder)) });
}
