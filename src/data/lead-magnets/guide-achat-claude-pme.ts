// Ressource verrouillée : Guide d'achat Claude pour PME (formule, sièges, budget).
// Livrée uniquement par e-mail : private/telechargements/guide-achat-claude-pme.pdf.
// Texte du PDF : private/lead-magnets-src/guide-achat-claude-pme/texte.mjs ; génération : node scripts/gen-lead-pdf.mjs guide-achat-claude-pme
// Cette page décrit le document : la relire quand il change. Le nombre de pages se lit dans le PDF livré.
// Faits produit : page de prix, centre d'aide et documentation d'Anthropic, relus le 24 décembre 2026.
import type { LeadMagnetPage } from './types';
import { PAGES_PDF } from '../ressources-envoi.generated.ts';

const pages = PAGES_PDF['guide-achat-claude-pme'];

export const data: LeadMagnetPage = {
  slug: 'guide-achat-claude-pme',
  title_fr: "Guide d'achat Claude 2026 pour PME : plan, coût, configuration",
  title_en: "Claude 2026 buyer's guide for SMBs: plan, cost, setup",
  kicker_fr: 'PDF · Dirigeants et responsables de PME',
  kicker_en: 'PDF · SMB owners and managers',
  promise_fr: "Le guide d'achat Claude 2026 : quelle offre prendre, pour quel budget, et comment la configurer dès le premier jour. Une fiche pour compter vos sièges, trois budgets calculés en euros pour 5, 15 et 40 personnes, les erreurs d'achat à éviter et ce qu'Anthropic répond aux acheteurs.",
  promise_en: "Choose the right Claude plan, cost your team's budget and set it up properly from day one. A sheet to count your seats, three budgets worked out in euros for 5, 15 and 40 people, the buying mistakes to avoid and what Anthropic answers to buyers.",
  format_fr: `PDF · ${pages} pages`,
  format_en: `PDF · ${pages} pages`,
  forWho_fr: [
    "Le dirigeant de PME qui hésite entre des comptes Pro, Team ou Enterprise et veut chiffrer avant de payer.",
    "Le responsable administratif ou financier qui doit justifier le nombre de sièges et le rythme de facturation.",
    "Le référent informatique ou IA qui configure l'organisation et répond aux questions de données et de conformité.",
  ],
  forWho_en: [
    'The SMB owner weighing Pro, Team or Enterprise accounts who wants a budget before paying.',
    'The office or finance manager who must justify the seat count and billing cycle.',
    'The IT or AI lead who sets up the organisation and must answer data and compliance questions.',
  ],
  inside_fr: [
    { title: "Votre calcul, à remplir", desc: "Deux pages : qui se servira de Claude, combien de sièges, le total par mois, et trois questions sur vos données." },
    { title: "Votre formule", desc: "Cinq cas, à lire dans l'ordre : ne rien acheter, l'API, Enterprise, une clé pour vous seul, ou Team." },
    { title: "Les prix, en décembre 2026", desc: "Team Standard et Premium en euros, TVA comprise, Enterprise en dollars hors taxes, et pourquoi un compte Pro ne convient pas." },
    { title: "Le budget de 5, 15 et 40 personnes", desc: "Le nombre de sièges, le montant par mois et par an, et pourquoi Enterprise coûte plus cher que Team à 40 personnes." },
    { title: "Six erreurs qui coûtent cher", desc: "Des comptes Pro payés à chacun jusqu'à l'usage laissé sans plafond." },
    { title: "Le premier jour, dans l'ordre", desc: "Sept réglages d'une organisation Team : administrateurs, plafond de dépense, approbation automatique, navigateur, outils reliés, règles, sièges." },
    { title: "Ce qu'Anthropic répond aux acheteurs", desc: "Mélanger ou réduire les sièges, entraînement, lieu de stockage, durée de conservation, contrat sur les données." },
    { title: "Quand l'API remplace les sièges", desc: "Ce qu'elle fait mieux qu'un siège, ce qu'elle ne fait pas, et le petit budget d'API déjà compris dans Team." },
  ],
  inside_en: [
    { title: "Your calculation, to fill in", desc: "Two pages: who will use Claude, how many seats, the monthly total, and three questions about your data." },
    { title: "Your plan", desc: "Five cases, to read in order: buy nothing, the API, Enterprise, a key for you alone, or Team." },
    { title: "Prices, in December 2026", desc: "Team Standard and Premium in euros, VAT included, Enterprise in dollars before tax, and why a Pro account does not fit." },
    { title: "The budget for 5, 15 and 40 people", desc: "The number of seats, the amount per month and per year, and why Enterprise costs more than Team at 40 people." },
    { title: "Six mistakes that cost a lot", desc: "From Pro accounts paid for each person to usage left without a cap." },
    { title: "Day one, in order", desc: "Seven settings of a Team organisation: admins, spending cap, automatic approval, browser, connected tools, rules, seats." },
    { title: "What Anthropic answers to buyers", desc: "Mixing or reducing seats, training, storage location, retention period, data contract." },
    { title: "When the API replaces seats", desc: "What it does better than a seat, what it does not do, and the small API budget already included in Team." },
  ],
  extract_fr:
    "<p><strong>Extrait : les prix, en décembre 2026.</strong> Les euros sont ceux qu'Anthropic, l'éditeur de Claude, affiche en France, TVA de 20 % comprise.</p>" +
    "<ul><li><strong>Team Standard</strong> : 21,60 € par mois à l'année, 25,25 € au mois. De 2 à 150 sièges.</li>" +
    "<li><strong>Team Premium</strong> : 108 € par mois à l'année, 126,28 € au mois. Cinq fois l'usage d'un siège Standard.</li>" +
    "<li><strong>Enterprise</strong> : 20 $ hors taxes par mois, à l'année. 20 sièges au moins, tout l'usage en plus.</li></ul>" +
    "<p>Relisez la page de prix d'Anthropic le jour où vous signez.</p>",
  extract_en:
    "<p><strong>Extract: prices, in December 2026.</strong> The euros are those Anthropic, the maker of Claude, shows in France, 20% VAT included.</p>" +
    "<ul><li><strong>Team Standard</strong>: €21.60 per month billed annually, €25.25 billed monthly. From 2 to 150 seats.</li>" +
    "<li><strong>Team Premium</strong>: €108 per month billed annually, €126.28 billed monthly. Five times the usage of a Standard seat.</li>" +
    "<li><strong>Enterprise</strong>: $20 before tax per month, billed annually. 20 seats at least, all usage on top.</li></ul>" +
    "<p>Read Anthropic's price page again on the day you sign.</p>",
  body_fr:
    "<h2>Quelle offre Claude pour une PME : les repères du guide</h2>\n<p>Dès deux personnes qui mettent des documents de travail dans Claude, la base est Team, pas des comptes Pro personnels. Un compte Pro relève des conditions grand public, qui excluent l'usage professionnel en Europe : chacun règle seul l'entraînement sur ses conversations, et l'entreprise ne peut ni retirer un accès au départ d'un salarié ni voir qui utilise quoi. Team démarre à deux sièges, et non à cinq comme on le lit souvent.</p>\n<p>Le siège Standard suffit à la majorité des postes. Le Premium se réserve aux profils intensifs, développeurs en tête, parce que le chat, Cowork et Claude Code puisent dans le même quota par siège. Enterprise se choisit pour ses contrôles (SCIM, journaux d'audit, rétention personnalisée), rarement pour son prix : 20 $ hors taxes par siège et par mois, 20 sièges au moins, plus l'usage au tarif de l'API. Le modèle « 50 sièges à 125 $ » cité ici et là est ancien.</p>\n<h2>Ce qu'un budget ne doit pas oublier</h2>\n<p>Un budget Claude se calcule en trois lignes : l'abonnement, les crédits d'usage au-delà du quota, la mise en place. La troisième s'oublie facilement : configurer l'organisation, relier un ou deux outils, écrire les règles d'usage et former l'équipe.</p>\n<p>Le rythme de facturation compte aussi : en Team, payer à l'année ramène le siège Standard de 25,25 € à 21,60 € par mois et le Premium de 126,28 € à 108 €, TVA comprise, contre un engagement de douze mois. Prenez un ou deux mois en mensuel pour valider la répartition entre Standard et Premium, puis passez à l'annuel quand les usages sont stables.</p>\n<h2>Quand les applications Claude ne suffisent pas</h2>\n<p>Si vos données doivent rester en Europe, les applications Claude ne répondent pas à l'exigence : un compte stocke aux États-Unis, et un contrat Enterprise n'y change rien. Il faut faire tourner Claude chez Amazon Bedrock ou Google Cloud, réglé pour l'Union européenne. C'est aussi la bonne entrée quand Claude doit tourner dans vos logiciels ou vos workflows : on paie alors au volume traité, sans siège.</p>\n<h2>Avant de signer</h2>\n<p>Les prix du guide sont ceux qu'Anthropic affichait en France en décembre 2026 : en euros et TVA comprise pour Team, en dollars hors taxes pour Enterprise. Anthropic modifie souvent ses offres : relisez sa page de prix le jour où vous signez. Pour le contexte d'ensemble, voir <a href=\"/ressources/guides/claude-pme\">Claude en PME</a> ; pour une mise en place accompagnée, notre offre <a href=\"/services/integration-claude\">intégration de Claude</a>.</p>",
  faq_fr: [
    {
      q: 'Le guide donne-t-il des prix en euros ?',
      a: "Oui, pour Team : 21,60 € le siège Standard et 108 € le siège Premium, par mois à l'année, TVA comprise. Enterprise n'est affiché qu'en dollars hors taxes. Ces prix datent de décembre 2026 : relisez la page d'Anthropic le jour où vous signez.",
    },
    {
      q: 'Les trois budgets sont-ils des cas clients ?',
      a: "Non, ces équipes sont fictives. Les montants sont calculés sur les prix publics de décembre 2026. Pour les vôtres, le guide commence par une fiche à remplir.",
    },
    {
      q: 'Le guide est-il utile si nous avons déjà des comptes Claude ?',
      a: "Oui. Les pages sur les erreurs d'achat et sur les réglages du premier jour servent aussi à corriger une installation existante, par exemple des comptes Pro personnels à regrouper dans une organisation Team.",
    },
    {
      q: 'Que devient mon adresse e-mail ?',
      a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic.",
    },
    {
      q: "À partir de combien de personnes Team coûte-t-il plus que Enterprise ?",
      a: "À 40 personnes, Team reste le moins cher dans l'exemple du guide : 1 280 $ hors taxes par mois, contre 1 700 à 2 300 $ en Enterprise, usage de six développeurs compris. Enterprise facture tout l'usage en plus du siège : le résultat dépend donc de ce que vos équipes consomment, pas seulement de leur nombre. Faites estimer le vôtre avant de signer.",
    },
    {
      q: "Le guide sert-il si nous passons uniquement par l'API ?",
      a: "Peu. Il traite d'abord des abonnements Claude pour des équipes. Une page dit quand l'API remplace les sièges, ce qu'elle ne fait pas, et quel budget d'API une organisation Team reçoit déjà chaque mois.",
    },
  ],
  faq_en: [
    {
      q: 'Does the guide give prices in euros?',
      a: "Yes, for Team: €21.60 for a Standard seat and €108 for a Premium seat, per month billed annually, VAT included. Enterprise is only shown in dollars before tax. These prices date from December 2026: read Anthropic's page again on the day you sign.",
    },
    {
      q: 'Are the three budgets client cases?',
      a: "No, these teams are fictional. The amounts are worked out from public prices in December 2026. For yours, the guide starts with a sheet to fill in.",
    },
    {
      q: 'Is the guide useful if we already have Claude accounts?',
      a: "Yes. The pages on buying mistakes and on the settings for day one also help fix an existing setup, for example personal Pro accounts to regroup in a Team organisation.",
    },
    {
      q: 'What happens to my email address?',
      a: 'It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click.',
    },
    {
      q: "From how many people does Team cost more than Enterprise?",
      a: "At 40 people, Team is still cheaper in the guide's example: $1,280 before tax per month, against $1,700 to $2,300 on Enterprise, with the usage of six developers. Enterprise bills all usage on top of the seat, so the result depends on what your teams consume, not only on their number. Have yours estimated before signing.",
    },
    {
      q: "Is the guide useful if we only go through the API?",
      a: "Barely. It deals first with Claude subscriptions for teams. One page says when the API replaces seats, what it does not do, and how much API credit a Team organisation already receives each month.",
    },
  ],
  relatedPages: [
    '/ressources/guides/claude-fonctionnalites-pme',
    '/ressources/guides/claude-pme',
    '/ressources/outils/checklist-90-jours-claude',
    '/services/integration-claude',
  ],
  seoTitle_fr: "Guide d'achat Claude 2026 : abonnement et budget PME (PDF)",
  seoTitle_en: "Claude buyer's guide for SMBs (free PDF)",
  seoDescription_fr: `Choisir son abonnement Claude, chiffrer le budget pour 5, 15 ou 40 personnes et configurer Team dès le jour 1. Guide d'achat PDF de ${pages} pages, gratuit.`,
  seoDescription_en: `Choose your Claude plan, cost the budget for 5, 15 or 40 people and set up Team from day one. A free ${pages}-page PDF buyer's guide.`,
  publishedAt: '2026-10-05',
  updatedAt: '2026-12-25',
};
