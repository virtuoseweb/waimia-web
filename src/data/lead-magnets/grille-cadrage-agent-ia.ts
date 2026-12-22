// Ressource verrouillée : Grille de cadrage d'un premier agent IA.
// Livrée uniquement par e-mail : private/telechargements/grille-cadrage-agent-ia.pdf (PDF A4, 9 pages).
// Source : private/lead-magnets-src/grille-cadrage-agent-ia/index.html ; génération :
// node scripts/gen-lead-pdf.mjs grille-cadrage-agent-ia --footer "Grille de cadrage d'un premier agent IA · waimia.com"
// Faits : documentation d'éditeurs et sources publiques relevées dans les guides Waimia correspondants
// (voir la liste des sources en fin de PDF) ; aucun prix ni chiffre de marché.
import type { LeadMagnetPage } from './types';

export const data: LeadMagnetPage = {
  slug: "grille-cadrage-agent-ia",
  title_fr: "Grille de cadrage d'un premier agent IA",
  title_en: "Scoping grid for a first AI agent",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Avant de choisir un outil ou un prestataire, cadrez votre premier agent IA : le cas, les données, les droits, les garde-fous, la mesure. Cinq blocs à remplir avec la personne qui fait la tâche, puis une règle de décision : prêt, à retravailler, ou pas un agent.",
  promise_en: "Before choosing a tool or a vendor, scope your first AI agent: the use case, the data, the permissions, the guardrails, the measurement. Five blocks to fill in with the person who does the task, then a decision rule: ready, rework, or not an agent.",
  format_fr: "PDF A4 · 9 pages",
  format_en: "A4 PDF · 9 pages",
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
    { title: "Comment utiliser la grille", desc: "Le déroulé, les deux étiquettes Source et Pratique, et ce que la grille ne couvre pas." },
    { title: "Bloc A : le cas d'usage", desc: "Workflow ou agent : qui décide des étapes ? Les cinq points à vérifier et la fiche du cas." },
    { title: "Bloc B : les données", desc: "Sources, données personnelles, rôle de chacun, registre, analyse d'impact, conservation." },
    { title: "Bloc C : outils et droits", desc: "Un tableau des actions, de la lecture seule à l'action autonome, avec qui valide." },
    { title: "Blocs D et E : garde-fous et mesure", desc: "Limite d'étapes, périmètre, interrupteur, journal ; les relevés avant et après, et le seuil de décision." },
    { title: "Décider", desc: "Une note par bloc, une règle de décision en cinq étapes et un exemple illustratif." },
  ],
  inside_en: [
    { title: "How to use the grid", desc: "The routine, the Source and Practice labels, and what the grid does not cover." },
    { title: "Block A: the use case", desc: "Workflow or agent: who decides the steps? Five points to check and the case sheet." },
    { title: "Block B: the data", desc: "Sources, personal data, each party's role, register, impact assessment, retention." },
    { title: "Block C: tools and permissions", desc: "A table of actions, from read-only to autonomous, with who approves." },
    { title: "Blocks D and E: guardrails and measurement", desc: "Step limit, scope, kill switch, log; before and after readings, and the decision threshold." },
    { title: "Deciding", desc: "A score per block, a five-step decision rule and an illustrative example." },
  ],
  extract_fr: "<p><strong>Extrait du bloc A : qui décide des étapes ?</strong> Selon Anthropic, un workflow suit un chemin écrit dans le code, alors que dans un agent le modèle dirige lui-même son déroulement et son usage des outils.</p><ul><li>Votre tâche suit toujours le même scénario : une automatisation avec une étape d'IA suffit.</li><li>Le chemin varie d'un cas à l'autre : un agent peut se justifier.</li></ul><p>La grille vous fait trancher avec cinq points concrets, pas avec une impression.</p>",
  extract_en: "<p><strong>Extract from block A: who decides the steps?</strong> According to Anthropic, a workflow follows a path written in code, while in an agent the model directs its own process and tool use.</p><ul><li>Your task always follows the same scenario: an automation with one AI step is enough.</li><li>The path varies from case to case: an agent may be justified.</li></ul><p>The grid makes you decide with five concrete points, not a hunch.</p>",
  faq_fr: [
    { q: "Faut-il savoir programmer pour remplir la grille ?", a: "Non. Chaque bloc se remplit avec des mots, avec la personne qui fait la tâche aujourd'hui." },
    { q: "La grille dit-elle quel modèle ou quel outil choisir ?", a: "Non. Elle prépare la décision : le cas, les données, les droits, les limites. Le choix de la plateforme vient après." },
    { q: "La grille remplace-t-elle une analyse de conformité ?", a: "Non. Le bloc B donne les questions à poser sur les données personnelles. Il ne constitue pas un avis juridique." },
    { q: "Que devient mon adresse e-mail ?", a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic." },
  ],
  faq_en: [
    { q: "Do I need to code to fill in the grid?", a: "No. Each block is filled in with plain words, with the person who does the task today." },
    { q: "Does the grid say which model or tool to pick?", a: "No. It prepares the decision: the case, the data, the permissions, the limits. Choosing a platform comes after." },
    { q: "Does the grid replace a compliance review?", a: "No. Block B gives the questions to ask about personal data. It is not legal advice." },
    { q: "What happens to my email address?", a: "It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click." },
  ],
  relatedPages: ["/ressources/guides/agent-ia-definition", "/ressources/guides/rgpd-agents-ia-checklist", "/services/agents-ia", "/ressources/outils/calculateur-roi-ia"],
  seoTitle_fr: "Grille de cadrage d'un premier agent IA (PDF)",
  seoTitle_en: "Scoping grid for a first AI agent (free PDF)",
  seoDescription_fr: "Grille de cadrage d'un premier agent IA en PDF : cas, données, droits, garde-fous, mesure, puis une règle de décision. Gratuit.",
  seoDescription_en: "Scoping grid for a first AI agent as a free PDF: use case, data, permissions, guardrails, measurement, then a decision rule.",
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
};
