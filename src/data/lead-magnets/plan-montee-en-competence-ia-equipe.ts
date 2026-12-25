// Ressource verrouillée : Plan de montée en compétence IA d'une équipe.
// Livrée uniquement par e-mail : private/telechargements/plan-montee-en-competence-ia-equipe.pdf.
// Texte du PDF : private/lead-magnets-src/plan-montee-en-competence-ia-equipe/texte.mjs ; génération : node scripts/gen-lead-pdf.mjs plan-montee-en-competence-ia-equipe
// Cette page décrit le document : la relire quand il change. Le nombre de pages se lit dans le PDF livré.
// Faits : France compétences, Constructys, OPCO Santé, Atlas et AKTO (sources datées en fin de PDF) ; prix Waimia : src/data/pricing.ts.
import type { LeadMagnetPage } from './types';
import { PAGES_PDF } from '../ressources-envoi.generated.ts';

const pages = PAGES_PDF['plan-montee-en-competence-ia-equipe'];

export const data: LeadMagnetPage = {
  slug: "plan-montee-en-competence-ia-equipe",
  title_fr: "Plan de montée en compétence IA d'une équipe",
  title_en: "AI upskilling plan for a team",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Un plan à remplir en une séance pour former une équipe à l'IA : qui former d'abord, sur quelle tâche, ce qui doit être prêt avant la session et ce qu'il faut relever à 30 et 90 jours. Avec les questions à poser à l'organisme et les règles de financement par un OPCO.",
  promise_en: "A plan to fill in during one session to train a team in AI: who to train first, on which task, what must be ready before the session and what to record at 30 and 90 days. With the questions to ask the training provider and the rules for OPCO funding.",
  format_fr: `PDF · ${pages} pages`,
  format_en: `PDF · ${pages} pages`,
  forWho_fr: [
    "Le dirigeant de PME qui veut former son équipe à l'IA sans acheter une session générale qui ne changera rien.",
    "Le responsable RH ou formation qui monte le dossier et doit le présenter à l'OPCO.",
    "Le responsable d'équipe désigné référent, qui doit mesurer l'effet de la formation à 30 et 90 jours.",
  ],
  forWho_en: [
    "The SMB owner who wants to train the team in AI without buying a generic session that changes nothing.",
    "The HR or training lead building the application and presenting it to the OPCO.",
    "The team lead appointed as referent, who must measure the effect of training at 30 and 90 days.",
  ],
  inside_fr: [
    { title: "Votre tâche de départ", desc: "La fiche à remplir : les tâches de chaque semaine, celle par laquelle commencer, quatre cases à régler avant, et la preuve que cela sert." },
    { title: "Ce que votre fiche vous dit", desc: "Cinq cas, de « rien à acheter pour l'instant » à « formez cette personne maintenant »." },
    { title: "Quatre niveaux, et la preuve de chacun", desc: "De spectateur à référent : ce que la personne sait montrer." },
    { title: "Six questions à poser à l'organisme", desc: "Programme, durée, Qualiopi, prix, supports, suivi, puis le tarif des sessions de Waimia." },
    { title: "Faire financer la formation", desc: "Trouver votre OPCO, vérifier Qualiopi, déposer le dossier avant le début, prévoir d'avancer l'argent." },
    { title: "À 90 jours, trois issues", desc: "Former la personne suivante, accompagner, ou revoir le référent et les règles avant de racheter une formation." },
  ],
  inside_en: [
    { title: "Your starting task", desc: "The sheet to fill in: the weekly tasks, the one to start with, four boxes to settle first, and the proof that it is useful." },
    { title: "What your sheet tells you", desc: "Five cases, from \"nothing to buy for now\" to \"train this person now\"." },
    { title: "Four levels, and the proof of each", desc: "From spectator to referent: what the person can show." },
    { title: "Six questions to ask the provider", desc: "Programme, length, Qualiopi, price, materials, follow-up, then the price of Waimia's sessions." },
    { title: "Getting the training funded", desc: "Find your OPCO, check Qualiopi, file before the start, plan to pay first." },
    { title: "Three outcomes at 90 days", desc: "Train the next person, support, or review the referent and the rules before buying more training." },
  ],
  extract_fr: "<p><strong>Extrait : faire financer la formation.</strong> Votre OPCO, ou opérateur de compétences, gère les fonds de formation de votre branche. Lui seul peut vous dire oui.</p><ul><li>Qualiopi est exigée depuis le 1er janvier 2022 pour accéder aux fonds publics ou mutualisés. Elle ne garantit pas la prise en charge.</li><li>Le dossier se dépose avant le début : au moins 15 jours calendaires avant chez Constructys, deux mois chez OPCO Santé pour une réponse garantie.</li><li>Depuis le 1er octobre 2026, vous payez en principe l'organisme, puis l'OPCO vous rembourse.</li></ul>",
  extract_en: "<p><strong>Extract: getting the training funded.</strong> Your OPCO manages the training funds of your sector in France. It alone can say yes.</p><ul><li>Qualiopi certification has been required since 1 January 2022 to access public or pooled funds. It does not guarantee funding.</li><li>The application is filed before the start: at least 15 calendar days before with Constructys, two months with OPCO Santé for a guaranteed answer.</li><li>Since 1 October 2026, you pay the provider in principle, then the OPCO reimburses you.</li></ul>",
  body_fr: "<h2>Trois mois, quatre rendez-vous</h2>\n<table><thead><tr><th>Quand</th><th>Ce que vous faites</th><th>Ce que vous notez</th></tr></thead><tbody>\n<tr><td>Avant la session</td><td>Choisir une tâche, ouvrir un compte professionnel par personne, écrire ce qu'on ne colle jamais dans l'outil</td><td>Le temps que prend la tâche aujourd'hui</td></tr>\n<tr><td>La session</td><td>Travailler sur cette tâche, pas sur un exemple de manuel</td><td>La consigne que chacun garde</td></tr>\n<tr><td>À 30 jours</td><td>Regarder la personne refaire la tâche avec l'assistant</td><td>Le temps passé, et combien s'en servent encore</td></tr>\n<tr><td>À 90 jours</td><td>Former la personne suivante, accompagner, ou s'arrêter</td><td>Les consignes reprises par un collègue</td></tr>\n</tbody></table>\n<p>Le plan se suit seul, si quelqu'un chez vous sait déjà montrer. Sinon, une <a href=\"/formations/ia-entreprise\">formation IA en entreprise</a> part de la tâche que vous avez choisie, et le plan sert à vérifier qu'elle a servi.</p>\n<h2>Par qui commencer : le dirigeant, le plus curieux, ou celui qui répète ?</h2>\n<p>Par celui qui répète. La personne qui refait la même réponse vingt fois par semaine a de quoi s'exercer tous les jours, et ses collègues voient ce qui change. Le plus curieux fait un bon référent : une demi-journée par mois lui suffit pour tenir les consignes à jour. Le dirigeant, lui, apprend d'abord à dire ce qui ne se confie pas.</p>\n<p>Le plan écrit, il reste à <a href=\"/ressources/comparatifs/formateur-ia-organisme-freelance-agence\">choisir un formateur</a>. Posez les six questions du document à deux organismes au moins, et déposez votre dossier avant de signer : l'OPCO peut répondre non.</p>",
  faq_fr: [
    { q: "Le plan dit-il si mon OPCO financera ma formation ?", a: "Non. Seule la réponse de votre OPCO compte, et ni un organisme ni Waimia ne peuvent la donner à sa place. Le plan ne fixe aucun taux de prise en charge." },
    { q: "Faut-il être certifié Qualiopi pour utiliser le plan ?", a: "Le plan s'utilise sans certification. En revanche, un OPCO ne finance pas un organisme sans Qualiopi : c'est l'un des points à vérifier avant de signer." },
    { q: "Le plan promet-il un gain de productivité ?", a: "Non. Aucune source lue ne chiffre l'effet d'une formation IA sur la productivité d'une PME. Le plan vous fait relever vos propres chiffres au départ, à 30 et à 90 jours." },
    { q: "Que devient mon adresse e-mail ?", a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic." },
  ],
  faq_en: [
    { q: "Does the plan say whether my OPCO will fund the training?", a: "No. Only your OPCO's answer counts, and neither a provider nor Waimia can give it in its place. The plan sets no funding rate." },
    { q: "Do I need Qualiopi certification to use the plan?", a: "The plan works without it. However, an OPCO does not fund a provider without Qualiopi: it is one of the points to check before signing." },
    { q: "Does the plan promise a productivity gain?", a: "No. No source read quantifies the effect of AI training on an SMB's productivity. The plan has you record your own figures at the start, at 30 and at 90 days." },
    { q: "What happens to my email address?", a: "It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click." },
  ],
  relatedPages: ["/ressources/guides/financement-formation-ia-opco", "/formations", "/ressources/outils/charte-ia-entreprise", "/ressources/diagnostics/maturite-ia"],
  seoTitle_fr: "Plan de montée en compétence IA d'une équipe (PDF)",
  seoTitle_en: "AI upskilling plan for a team (free PDF)",
  seoDescription_fr: "Plan de montée en compétence IA d'une équipe en PDF : tâche de départ, niveaux, questions à l'organisme, dossier OPCO, relevés à 30 et 90 jours. Gratuit.",
  seoDescription_en: "AI upskilling plan for a team as a free PDF: starting task, levels, questions for the provider, OPCO funding, readings at 30 and 90 days.",
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-25',
};
