// Email · InternalLeadAlert · alerte interne Waimia (boîte EMAIL_INTERNAL_TO = l'« admin »).
// Envoyée sur chaque lead reçu (contact, devis, lead-magnet ; academy et newsletter le jour où
// elles en envoient une). Elle doit contenir TOUT ce que la personne a répondu : aucune base de
// données ne garde ces réponses ailleurs. Une ligne inconnue d'ici s'affiche avec la demande.
// Lue au téléphone, souvent juste avant d'appeler : qui, les deux gestes, la demande, ce qu'il a
// choisi, d'où il vient, puis le détail.
import {
  wrapEmail, escapeHtml, p, petit, carte, lignes, citation, alerte, bouton, accentLinkStyle,
  eyebrowStyle, h1Style, mutedStyle, pStyle, APERCU_MAX,
} from "./_layout";

export type LeadSource = "contact" | "lead-magnet" | "academy" | "devis" | "newsletter";

/**
 * Objet normalisé de TOUTES les alertes internes : `[Lead] <outil> · [<nom> · ]<email>`.
 * Seul endroit où il est construit (contact, devis, lead-magnet). Le préfixe `[Lead]` sert au
 * comptage des leads (journal SEO) : ne pas le changer.
 */
export function internalLeadSubject(label: string, email: string, name?: string): string {
  // Caractères de contrôle (CR, LF, NUL…) et inversions bidi (U+202A-202E, U+2066-2069) retirés :
  // un objet ne doit ni s'étendre en en-tête, ni maquiller son affichage.
  const clean = (s: string) => s.replace(/[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]+/g, " ").replace(/\s+/g, " ").trim();
  const who = name && clean(name) ? `${clean(name)} · ` : "";
  return `[Lead] ${clean(label)} · ${who}${clean(email)}`;
}

interface Row {
  label: string;
  value: string;
  emphasis?: boolean;
}

interface Props {
  source: LeadSource;
  email: string;
  /** Prénom et nom, en tête (lead-magnet). Le formulaire de contact les passe dans `details`. */
  name?: string;
  /** Téléphone (lead-magnet). Le formulaire de contact le passe dans `details`. */
  phone?: string;
  company?: string;
  role?: string;
  brief?: string;
  /** Score academy (0-18) si source=academy */
  score?: number;
  /** Lignes libres « libellé : valeur » (objet de la demande, score du diagnostic, etc.) */
  details?: Row[];
  /** Liste tags pour qualification (ex: ['hot', 'fintech']) */
  tags?: string[];
  /** Nom lisible de l'outil ou de la ressource (titre de la demande). */
  toolLabel?: string;
  /** Horodatage de réception (déjà formaté, heure de Paris). */
  receivedAt?: string;
  /** Alerte affichée EN TÊTE (ex. « PDF non généré : … »). */
  warning?: string;
  /** Une phrase de résultat, mise en avant. */
  headline?: string;
  /** Détail complet groupé (scores, réponses, hypothèses, résultats). */
  sections?: { title: string; rows: Row[] }[];
  /** Pièces jointes de cette alerte (noms de fichiers). */
  attachments?: string[];
  /** Angle de reprise : 2 à 3 phrases déterministes. */
  angle?: string[];
  /** Lien « Préparer ma réponse » (Gmail prérempli). */
  replyUrl?: string;
}

const CHOIX = /^(?:Besoin|Budget|Lettre mensuelle|Suivi)$/;
const PROVENANCE = /^(?:Canal|UTM .+|Venu de|Page d'arrivée|Page précédente|Parcours|Page du formulaire|Offre \(URL\)|Intention \(URL\))$/;

const titre = (t: string): string => `<p class="w-t2" style="${eyebrowStyle}">${escapeHtml(t)}</p>`;
const bloc = (t: string, rows: Row[]): string => (rows.length ? carte(titre(t) + lignes(rows)) : "");

export default function InternalLeadAlert({
  source,
  email,
  name,
  phone,
  company,
  role,
  brief,
  score,
  tags,
  details = [],
  toolLabel,
  receivedAt,
  warning,
  headline,
  sections = [],
  attachments = [],
  angle = [],
  replyUrl,
}: Props): string {
  const isHot = source === "academy" && score !== undefined && score < 9;
  // Le nom et le téléphone montent en tête, d'où qu'ils viennent ; le reste garde son ordre.
  const lu = (label: string) => details.find((d) => d.label === label)?.value;
  const nom = name ?? lu("Nom");
  const tel = phone ?? lu("Téléphone");
  const objet = lu("Objet");
  const raw = `${toolLabel ?? source}${objet ? ` : ${objet}` : ""}`;
  const demande = raw.charAt(0).toLocaleUpperCase("fr-FR") + raw.slice(1);
  const dejaDit = (d: Row): boolean =>
    (d.label === "Nom" && d.value === nom) || (d.label === "Téléphone" && d.value === tel) ||
    (d.label === "Ressource" && Boolean(toolLabel)) || (d.label === "Résultat" && d.value === headline) || (d.label === "Objet" && d.value === objet);
  const reste = details.filter((d) => !dejaDit(d));
  const choix = reste.filter((d) => CHOIX.test(d.label));
  const origine = reste.filter((d) => PROVENANCE.test(d.label));
  const autres = reste.filter((d) => !choix.includes(d) && !origine.includes(d));
  // Les UTM tiennent en une ligne ; l'arrivée et le formulaire ne se répètent pas quand le parcours les dit déjà.
  const etapes = lu("Parcours")?.split(" → ") ?? [];
  const utm = origine.filter((d) => d.label.startsWith("UTM "));
  const provenance = origine.flatMap((d) => {
    if (d === utm[0]) return [{ label: "Lien suivi (UTM)", value: utm.map((u) => u.value).join(" / ") }];
    if (utm.includes(d) || (d.label === "Page d'arrivée" && d.value === etapes[0]) || (d.label === "Page du formulaire" && d.value === etapes.at(-1))) return [];
    return [d];
  });

  // Le numéro tel qu'il a été saisi s'affiche ; le lien ne garde que « + » et les chiffres.
  // « (0) » des numéros internationaux à la française (+33 (0)6…) n'est pas composé.
  const telHref = tel ? `tel:${tel.trim().startsWith("+") ? "+" : ""}${tel.replace(/\(0\)/g, "").replace(/\D/g, "")}` : "";
  const reponse = replyUrl ?? `mailto:${encodeURIComponent(email).replace("%40", "@")}?subject=${encodeURIComponent("Votre demande sur waimia.com")}`;
  const motReponse = replyUrl ? "Préparer ma réponse" : "Répondre";

  const adresse = `<a href="mailto:${escapeHtml(email)}" class="w-l" style="${accentLinkStyle}word-break:break-all;">${escapeHtml(email)}</a>`;
  const qui =
    petit(`${isHot ? "Lead chaud" : "Nouveau lead"}${receivedAt ? `, reçu le ${escapeHtml(receivedAt)}` : ""}`, "margin:0 0 6px;") +
    `<h1 class="w-t" style="${h1Style}margin:0 0 6px;word-break:break-word;">${nom ? escapeHtml(nom) : adresse}</h1>` +
    (company || role ? p([company, role].filter(Boolean).map(escapeHtml).join(", "), "margin:0 0 4px;") : "") +
    (nom ? p(adresse, "margin:0 0 20px;") : `<div style="height:14px;line-height:14px;font-size:0;">&nbsp;</div>`);

  const gestes = tel ? bouton(telHref, `Appeler ${tel}`).replace("margin:0 0 26px", "margin:0 0 12px") + bouton(reponse, motReponse, true) : bouton(reponse, motReponse);

  const quoi = carte(
    titre("Sa demande") +
      `<p class="w-t" style="${h1Style}font-size:21px;margin:0 0 ${headline || brief || autres.length ? 10 : 0}px;">${escapeHtml(demande)}</p>` +
      (headline ? `<p class="w-t" style="${pStyle}margin:0 0 10px;"><strong>${escapeHtml(headline)}</strong></p>` : "") +
      (brief ? `<p class="w-t" style="${pStyle}margin:0 0 10px;word-break:break-word;">«\u00a0${citation(brief)}\u00a0»</p>` : "") +
      (score !== undefined ? `<p class="w-t" style="${pStyle}margin:0 0 10px;">Score academy : <strong>${escapeHtml(score)}/18</strong>, ${isHot ? "prospect chaud, relance de l’équipe sous 24 h" : "prospect tiède"}</p>` : "") +
      (autres.length ? lignes(autres) : ""),
  );

  const reprise = angle.length
    ? `<p class="w-t" style="${h1Style}font-size:21px;margin:0 0 10px;">Angle de reprise</p>` + angle.map((a) => p(escapeHtml(a), "margin:0 0 10px;")).join("") + `<div style="height:14px;line-height:14px;font-size:0;">&nbsp;</div>`
    : "";

  const joint = attachments.length
    ? p(`Pièce jointe : <strong>${attachments.map(escapeHtml).join(", ")}</strong>, le rapport reçu par la personne.`)
    : "";

  const fin = `<p class="w-t2" style="${mutedStyle}margin:0;">Action attendue : répondre sous 24\u00a0h ouvrées${isHot ? ", 4\u00a0h pour un lead chaud" : ""}.<br />Source : ${escapeHtml(source)}${toolLabel && lu("Ressource") && lu("Ressource") !== toolLabel ? `, «\u00a0${escapeHtml(lu("Ressource"))}\u00a0»` : ""}${tags?.length ? `. Tags : ${tags.map(escapeHtml).join(", ")}` : ""}</p>`;

  const content =
    (warning ? alerte(escapeHtml(warning)) : "") +
    qui +
    gestes +
    quoi +
    reprise +
    bloc("Ses choix", choix) +
    bloc("D’où vient la demande", provenance) +
    sections.map((s) => bloc(s.title, s.rows)).join("") +
    joint +
    fin;

  // Lu sur l'écran verrouillé : qui, son numéro, puis le début de ce qu'il dit ou de son résultat.
  const apercu = `${warning ? "[PDF non joint] " : ""}${[nom || email, company, tel].filter(Boolean).join(", ")}. ${(headline || brief || demande).replace(/\s+/g, " ")}`;
  return wrapEmail(content, apercu.length > APERCU_MAX ? `${apercu.slice(0, APERCU_MAX - 1).trimEnd()}…` : apercu, undefined, { interne: true });
}
