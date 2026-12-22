// Ressource verrouillée : Plan de montée en compétence IA d'une équipe.
// Livrée uniquement par e-mail : private/telechargements/plan-montee-en-competence-ia-equipe.pdf (PDF A4, 9 pages).
// Source : private/lead-magnets-src/plan-montee-en-competence-ia-equipe/index.html ; génération :
// node scripts/gen-lead-pdf.mjs plan-montee-en-competence-ia-equipe --footer "Plan de montée en compétence IA d'une équipe · waimia.com"
// Faits : documentation d'éditeurs et sources publiques relevées dans les guides Waimia correspondants
// (voir la liste des sources en fin de PDF) ; aucun prix ni chiffre de marché.
import type { LeadMagnetPage } from './types';

export const data: LeadMagnetPage = {
  slug: "plan-montee-en-competence-ia-equipe",
  title_fr: "Plan de montée en compétence IA d'une équipe",
  title_en: "AI upskilling plan for a team",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Un plan à remplir en une séance pour former une équipe à l'IA : les tâches à changer, le niveau visé par rôle, le parcours, les règles d'usage, les mesures à relever, et les sept étapes d'un dossier de financement par un OPCO.",
  promise_en: "A plan to fill in during one session to train a team in AI: the tasks to change, the target level per role, the path, usage rules, the measures to track, and the seven steps of a funding application to an OPCO.",
  format_fr: "PDF A4 · 9 pages",
  format_en: "A4 PDF · 9 pages",
  forWho_fr: [
    "Le dirigeant de PME qui veut former son équipe à l'IA sans acheter une session générale qui ne changera rien.",
    "Le responsable RH ou formation qui monte le dossier et doit le présenter à l'OPCO.",
    "Le responsable d'équipe désigné référent, qui doit mesurer l'effet de la formation à 30, 60 et 90 jours.",
  ],
  forWho_en: [
    "The SMB owner who wants to train the team in AI without buying a generic session that changes nothing.",
    "The HR or training lead building the application and presenting it to the OPCO.",
    "The team lead appointed as referent, who must measure the effect of training at 30, 60 and 90 days.",
  ],
  inside_fr: [
    { title: "Comment utiliser ce plan", desc: "Le déroulé en cinq temps, les étiquettes Source et Pratique, et ce que le plan ne fait pas." },
    { title: "Partir des tâches", desc: "Un tableau d'inventaire par équipe : tâche, fréquence, temps relevé, données sensibles." },
    { title: "Fixer le niveau cible de chaque rôle", desc: "Quatre niveaux, de spectateur à référent, avec la preuve qui atteste chacun, et le tableau par rôle." },
    { title: "Construire le parcours", desc: "Avant, deux sessions, pratique, mise en habitude, et six questions à poser à un organisme." },
    { title: "Poser les règles d'usage", desc: "Les cinq questions à trancher avant la première session." },
    { title: "Dossier OPCO, puis mesures", desc: "Les sept étapes de financement, avec Qualiopi, les délais et la TVA, et les relevés à 30, 60 et 90 jours." },
  ],
  inside_en: [
    { title: "How to use the plan", desc: "The five-step routine, the Source and Practice labels, and what the plan does not do." },
    { title: "Start from tasks", desc: "An inventory table per team: task, frequency, time recorded, sensitive data." },
    { title: "Set each role's target level", desc: "Four levels, from spectator to referent, with the proof for each, and the table per role." },
    { title: "Build the path", desc: "Before, two sessions, practice, habit, and six questions to ask a training provider." },
    { title: "Set usage rules", desc: "The five questions to settle before the first session." },
    { title: "OPCO file, then measures", desc: "The seven funding steps, with Qualiopi, deadlines and VAT, and the readings at 30, 60 and 90 days." },
  ],
  extract_fr: "<p><strong>Extrait du chapitre 6 : la certification de l'organisme.</strong> Sans Qualiopi, un OPCO ne peut pas financer l'action. France compétences l'exige depuis le 1er janvier 2022 de tout prestataire qui veut accéder à des fonds publics ou mutualisés.</p><ul><li>La liste publique des organismes de formation indique si la certification est en cours de validité.</li><li>Un organisme certifié peut voir un dossier refusé : Qualiopi atteste un cadre qualité, pas la décision de l'OPCO.</li></ul>",
  extract_en: "<p><strong>Extract from chapter 6: the provider's certification.</strong> Without Qualiopi, an OPCO cannot fund the training. France compétences has required it since 1 January 2022 from any provider seeking public or pooled funds.</p><ul><li>The public list of training providers shows whether the certification is current.</li><li>A certified provider can still see an application refused: Qualiopi attests a quality framework, not the OPCO's decision.</li></ul>",
  faq_fr: [
    { q: "Le plan dit-il si mon OPCO financera ma formation ?", a: "Non. Seule la réponse de votre OPCO compte, et ni un organisme ni Waimia ne peuvent la donner à sa place. Le plan ne fixe aucun taux de prise en charge." },
    { q: "Faut-il être certifié Qualiopi pour utiliser le plan ?", a: "Le plan s'utilise sans certification. En revanche, un OPCO ne finance pas un organisme sans Qualiopi : c'est l'un des points à vérifier avant de signer." },
    { q: "Le plan promet-il un gain de productivité ?", a: "Non. Aucune source lue ne chiffre l'effet d'une formation IA sur la productivité d'une PME. Le plan vous fait relever vos propres chiffres à 30, 60 et 90 jours." },
    { q: "Que devient mon adresse e-mail ?", a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic." },
  ],
  faq_en: [
    { q: "Does the plan say whether my OPCO will fund the training?", a: "No. Only your OPCO's answer counts, and neither a provider nor Waimia can give it in its place. The plan sets no funding rate." },
    { q: "Do I need Qualiopi certification to use the plan?", a: "The plan works without it. However, an OPCO does not fund a provider without Qualiopi: it is one of the points to check before signing." },
    { q: "Does the plan promise a productivity gain?", a: "No. No source read quantifies the effect of AI training on an SMB's productivity. The plan has you record your own figures at 30, 60 and 90 days." },
    { q: "What happens to my email address?", a: "It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click." },
  ],
  relatedPages: ["/ressources/guides/financement-formation-ia-opco", "/formations", "/ressources/outils/charte-ia-entreprise", "/ressources/diagnostics/maturite-ia"],
  seoTitle_fr: "Plan de montée en compétence IA d'une équipe (PDF)",
  seoTitle_en: "AI upskilling plan for a team (free PDF)",
  seoDescription_fr: "Plan de montée en compétence IA d'une équipe en PDF : tâches, niveaux par rôle, parcours, règles d'usage, dossier OPCO, mesures. Gratuit.",
  seoDescription_en: "AI upskilling plan for a team as a free PDF: tasks, levels per role, path, usage rules, OPCO funding file, measures.",
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
};
