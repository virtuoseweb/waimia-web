// Ressource verrouillée : Grille de cadrage d'un premier agent IA.
// Livrée uniquement par e-mail : private/telechargements/grille-cadrage-agent-ia.pdf.
// Texte du PDF : private/lead-magnets-src/grille-cadrage-agent-ia/texte.mjs ; génération : node scripts/gen-lead-pdf.mjs grille-cadrage-agent-ia
// Cette page décrit le document : la relire quand il change. Le nombre de pages se lit dans le PDF livré.
// Faits : Anthropic, OpenAI et CNIL (sources datées en fin de PDF) ; aucun chiffre de marché.
import type { LeadMagnetPage } from './types';
import { PAGES_PDF } from '../ressources-envoi.generated.ts';

const pages = PAGES_PDF['grille-cadrage-agent-ia'];

export const data: LeadMagnetPage = {
  slug: "grille-cadrage-agent-ia",
  title_fr: "Grille de cadrage d'un premier agent IA",
  title_en: "Scoping grid for a first AI agent",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Avant de choisir un outil ou un prestataire, cadrez votre premier agent IA : le cas, les données, les garde-fous, les droits, la mesure. Une fiche à remplir avec la personne qui fait la tâche, cinq notes à donner, puis une règle de décision : un agent, une simple automatisation, ou attendre.",
  promise_en: "Before choosing a tool or a vendor, scope your first AI agent: the use case, the data, the guardrails, the permissions, the measurement. A sheet to fill in with the person who does the task, five scores to give, then a decision rule: an agent, a simple automation, or wait.",
  format_fr: `PDF · ${pages} pages`,
  format_en: `PDF · ${pages} pages`,
  forWho_fr: [
    "Le dirigeant de PME à qui l'on propose un agent IA, et qui veut savoir si son cas s'y prête avant de signer.",
    "Le responsable d'équipe qui a repéré une tâche répétitive et doit la défendre par écrit.",
    "Le référent numérique qui prépare le cahier des charges d'un premier agent, avec ses données et ses limites.",
  ],
  forWho_en: [
    "The SMB owner offered an AI agent, who wants to know whether the case fits before signing.",
    "The team lead who has spotted a repetitive task and must defend it in writing.",
    "The digital lead preparing the brief for a first agent, with its data and limits.",
  ],
  inside_fr: [
    { title: "Mon premier agent", desc: "La fiche à remplir : la tâche, les données, ce que l'agent a le droit de faire, ce que l'on mesure, et vos cinq notes." },
    { title: "Ce que dit votre fiche", desc: "Une règle de décision en quatre lignes, de « rien à lancer pour l'instant » à « lancez l'agent en lecture seule »." },
    { title: "Le cas : qui décide des étapes ?", desc: "Ce qui sépare une automatisation d'un agent, et quatre points à vérifier sur votre tâche." },
    { title: "Les données", desc: "Le responsable de chaque source, les données personnelles, le contrat avec l'éditeur, le registre, la base légale." },
    { title: "Les garde-fous et les droits", desc: "Un interrupteur, un journal, et trois droits : lire et préparer au départ, jamais agir seul." },
    { title: "La mesure", desc: "Dix cas chronométrés avant de commencer, le même relevé un mois après, un seuil écrit d'avance, et un exemple." },
  ],
  inside_en: [
    { title: "My first agent", desc: "The sheet to fill in: the task, the data, what the agent is allowed to do, what is measured, and your five scores." },
    { title: "What your sheet says", desc: "A decision rule in four lines, from \"nothing to launch for now\" to \"launch the agent in read-only mode\"." },
    { title: "The case: who decides the steps?", desc: "What separates an automation from an agent, and four points to check on your task." },
    { title: "The data", desc: "The owner of each source, personal data, the contract with the publisher, the register, the legal basis." },
    { title: "Guardrails and permissions", desc: "A kill switch, a log, and three rights: read and prepare at first, never act alone." },
    { title: "The measurement", desc: "Ten cases timed before you start, the same reading a month later, a threshold written in advance, and an example." },
  ],
  extract_fr: "<p><strong>Extrait : qui décide des étapes ?</strong> Si le chemin est écrit d'avance, c'est une automatisation. Si le modèle choisit la suite, c'est un agent. Anthropic, l'éditeur de Claude, fait cette distinction.</p><ul><li>Votre tâche suit toujours le même chemin : une automatisation avec une étape d'IA suffit.</li><li>Le chemin change d'un cas à l'autre : un agent peut se justifier, en lecture seule au départ.</li></ul><p>La fiche vous fait trancher sur des cas réels, pas sur une impression.</p>",
  extract_en: "<p><strong>Extract: who decides the steps?</strong> If the path is written in advance, it is an automation. If the model chooses what comes next, it is an agent. Anthropic, the maker of Claude, draws this distinction.</p><ul><li>Your task always follows the same path: an automation with one AI step is enough.</li><li>The path changes from case to case: an agent may be justified, in read-only mode at first.</li></ul><p>The sheet makes you decide on real cases, not on a hunch.</p>",
  body_fr: "<h2>Une fiche remplie, pour voir : trier les demandes reçues par e-mail</h2>\n<p>Exemple inventé, dans une entreprise de services de douze personnes. L'assistante de direction remplit la fiche avec le gérant.</p>\n<table><thead><tr><th>La partie</th><th>Ce qu'ils écrivent</th><th>Leur note</th></tr></thead><tbody>\n<tr><td>Le cas</td><td>Lire la demande, préparer une réponse. Quarante par semaine, et aucune ne se ressemble.</td><td>Prêt</td></tr>\n<tr><td>Les données</td><td>La boîte « contact » et les fiches clients. Des noms et des e-mails, donc une base légale à écrire.</td><td>À revoir</td></tr>\n<tr><td>Les garde-fous</td><td>L'agent s'arrête dès qu'il voit une réclamation ou un montant.</td><td>Prêt</td></tr>\n<tr><td>Les droits</td><td>Lire et préparer un brouillon. Jamais envoyer.</td><td>Prêt</td></tr>\n<tr><td>La mesure</td><td>Le temps par demande, relevé une semaine avant, puis un mois après.</td><td>Prêt</td></tr>\n</tbody></table>\n<p>Une note « à revoir » : ils ne lancent rien cette semaine. Ils écrivent la base légale, puis notent de nouveau. C'est tout l'intérêt de la grille : vous découvrez le point qui manque avant de payer quelqu'un.</p>\n<h2>Que faire une fois la grille remplie ?</h2>\n<p>Si le chemin est toujours le même, une automatisation coûte moins cher et se surveille mieux : ne demandez pas d'agent. S'il change d'un cas à l'autre et que vos cinq notes sont bonnes, la fiche sert de demande de devis. Nous construisons votre <a href=\"/services/agents-ia\">premier agent IA</a> sur devis, d'abord en lecture seule : il prépare, une personne valide.</p>",
  faq_fr: [
    { q: "Faut-il savoir programmer pour remplir la grille ?", a: "Non. Tout se remplit avec des mots, avec la personne qui fait la tâche aujourd'hui." },
    { q: "La grille dit-elle quel modèle ou quel outil choisir ?", a: "Non. Elle prépare la décision : le cas, les données, les droits, les limites. Le choix de la plateforme vient après." },
    { q: "La grille remplace-t-elle une analyse de conformité ?", a: "Non. La partie sur les données dit quoi vérifier : contrat, registre, base légale. Elle ne constitue pas un avis juridique." },
    { q: "Que devient mon adresse e-mail ?", a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic." },
  ],
  faq_en: [
    { q: "Do I need to code to fill in the grid?", a: "No. Everything is filled in with plain words, with the person who does the task today." },
    { q: "Does the grid say which model or tool to pick?", a: "No. It prepares the decision: the case, the data, the permissions, the limits. Choosing a platform comes after." },
    { q: "Does the grid replace a compliance review?", a: "No. The part on data says what to check: contract, register, legal basis. It is not legal advice." },
    { q: "What happens to my email address?", a: "It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click." },
  ],
  relatedPages: ["/ressources/guides/agent-ia-definition", "/ressources/guides/rgpd-agents-ia-checklist", "/services/agents-ia", "/ressources/outils/calculateur-roi-ia"],
  seoTitle_fr: "Grille de cadrage d'un premier agent IA (PDF)",
  seoTitle_en: "Scoping grid for a first AI agent (free PDF)",
  seoDescription_fr: "Grille de cadrage d'un premier agent IA en PDF : cas, données, droits, garde-fous, mesure, puis une règle de décision. Gratuit.",
  seoDescription_en: "Scoping grid for a first AI agent as a free PDF: use case, data, permissions, guardrails, measurement, then a decision rule.",
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-25',
};
