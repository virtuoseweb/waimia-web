// Ressource verrouillée : Guide d'achat Claude pour PME (plan, coût, configuration).
// Livrée uniquement par e-mail : private/telechargements/guide-achat-claude-pme.pdf (PDF A4, 14 pages).
// Source : private/lead-magnets-src/guide-achat-claude-pme/index.html ; génération :
// node scripts/gen-lead-pdf.mjs guide-achat-claude-pme --footer "Guide d'achat Claude pour PME · waimia.com"
// Faits produit : page tarifs Claude, centre d'aide et documentation d'Anthropic, lus le 5 octobre 2026.
import type { LeadMagnetPage } from './types';

export const data: LeadMagnetPage = {
  slug: 'guide-achat-claude-pme',
  title_fr: "Guide d'achat Claude 2026 pour PME : plan, coût, configuration",
  title_en: "Claude 2026 buyer's guide for SMBs: plan, cost, setup",
  kicker_fr: 'PDF · Dirigeants et responsables de PME',
  kicker_en: 'PDF · SMB owners and managers',
  promise_fr:
    "Le guide d'achat Claude 2026 : quelle offre prendre, pour quel budget, et comment la configurer dès le premier jour. Trois budgets calculés pour 5, 15 et 40 personnes, avec les formules et les hypothèses écrites, les pièges d'achat et les questions à poser avant de signer.",
  promise_en:
    "Choose the right Claude plan, cost your team's budget and set it up properly from day one. Three budgets worked out for 5, 15 and 40 people, with formulas and assumptions written out, buying traps and the questions to ask before signing.",
  format_fr: 'PDF A4 · 14 pages',
  format_en: 'A4 PDF · 14 pages',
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
    { title: 'La grille Claude en une page', desc: "Les cinq offres, les deux types de siège Team, l'usage relatif, les conditions et ce qui compte pour une PME." },
    { title: 'Matrice de décision par profil', desc: "Huit situations, du dirigeant seul à l'entreprise de 20 personnes ou plus : offre recommandée, raison et piège à éviter." },
    { title: 'Estimer le coût : méthode et formules', desc: "Les formules Team et Enterprise, le classement des utilisateurs en trois groupes, l'usage au-delà du quota et la mise en place." },
    { title: 'Trois budgets illustratifs : 5, 15 et 40 personnes', desc: "Calculs détaillés, mensuel contre annuel, seuil d'équilibre Team contre Enterprise, et les limites de chaque calcul." },
    { title: "Les pièges d'achat", desc: "Douze erreurs fréquentes, des comptes Pro personnels aux plafonds de crédits oubliés, et ce qu'elles coûtent." },
    { title: 'Configuration du jour 1, pas à pas', desc: "Douze étapes pour une organisation Team, la liste à cocher avant d'inviter l'équipe et les réglages par défaut à connaître." },
    { title: 'Questions à poser avant de signer', desc: "Prix et contrat, données et conformité, produit et feuille de route, et les questions à vous poser à vous-même." },
    { title: "Quand passer par l'API, Bedrock ou Vertex", desc: "Résidence en Europe, intégration dans vos outils, traitements en lot : quand l'abonnement ne suffit pas, et quand l'API n'est pas la réponse." },
    { title: 'Mini plan de déploiement sur 90 jours', desc: 'Quatre périodes, de la décision au renouvellement, avec le critère de réussite à 90 jours.' },
  ],
  inside_en: [
    { title: 'The Claude price list on one page', desc: 'The five plans, the two Team seat types, relative usage, terms and what matters for an SMB. Dollar prices as of 5 October 2026.' },
    { title: 'Decision matrix by profile', desc: 'Eight situations, from a solo owner to a company of 20 people or more: recommended plan, reason and trap to avoid.' },
    { title: 'Estimating cost: method and formulas', desc: 'The Team and Enterprise formulas, sorting users into three groups, usage beyond the quota and setup.' },
    { title: 'Three illustrative budgets: 5, 15 and 40 people', desc: 'Detailed calculations, monthly versus annual, Team versus Enterprise break-even, limits of each calculation.' },
    { title: 'Buying traps', desc: 'Twelve common mistakes, from personal Pro accounts to forgotten credit caps, and what they cost.' },
    { title: 'Day-one setup, step by step', desc: 'Twelve steps for a Team organisation, the checklist before inviting the team and the default settings to know.' },
    { title: 'Questions to ask before signing', desc: 'Price and contract, data and compliance, product and roadmap, and the questions to ask yourself.' },
    { title: 'When to use the API, Bedrock or Vertex', desc: 'Residency in Europe, integration into your tools, batch processing: when a subscription is not enough, and when the API is not the answer.' },
    { title: 'Mini 90-day rollout plan', desc: 'Four periods, from decision to renewal, with the success criterion at 90 days.' },
  ],
  extract_fr:
    "<p><strong>Extrait du chapitre 3 : les formules.</strong> Le guide les applique ensuite à trois équipes de 5, 15 et 40 personnes, avec les hypothèses et les limites de chaque calcul.</p>" +
    '<ul>' +
    '<li><strong>Team, facturation annuelle</strong> : (sièges Standard × 20 $ + sièges Premium × 100 $) × 12.</li>' +
    '<li><strong>Team, facturation mensuelle</strong> : (sièges Standard × 25 $ + sièges Premium × 125 $) × 12.</li>' +
    "<li><strong>Enterprise</strong> : sièges × 20 $ × 12, plus l'usage annuel au tarif de l'API.</li>" +
    '<li><strong>Budget total</strong> : abonnement, plus crédits au-delà du quota, plus mise en place.</li>' +
    '</ul>' +
    '<p>Prix Anthropic au 5 octobre 2026, en dollars, hors TVA et hors taux de change.</p>',
  extract_en:
    '<p><strong>Extract from chapter 3: the formulas.</strong> The guide then applies them to three teams of 5, 15 and 40 people, with the assumptions and limits of each calculation.</p>' +
    '<ul>' +
    '<li><strong>Team, billed annually</strong>: (Standard seats × $20 + Premium seats × $100) × 12.</li>' +
    '<li><strong>Team, billed monthly</strong>: (Standard seats × $25 + Premium seats × $125) × 12.</li>' +
    '<li><strong>Enterprise</strong>: seats × $20 × 12, plus annual usage at API rates.</li>' +
    '<li><strong>Total budget</strong>: subscription, plus credits beyond the quota, plus setup.</li>' +
    '</ul>' +
    "<p>Anthropic prices as of 5 October 2026, in dollars, excluding VAT and exchange rates.</p>",
  body_fr:
    "<h2>Quelle offre Claude pour une PME : les repères du guide</h2>\n<p>Dès deux personnes qui mettent des documents de travail dans Claude, la base est Team, pas des comptes Pro personnels. Un compte Pro relève des conditions grand public : chacun règle seul l'entraînement sur ses conversations, et l'entreprise ne peut ni retirer un accès au départ d'un salarié ni voir qui utilise quoi. Team démarre à deux sièges, et non à cinq comme on le lit souvent.</p>\n<p>Le siège Standard suffit à la majorité des postes. Le Premium se réserve aux profils intensifs, développeurs en tête, parce que le chat, Cowork et Claude Code puisent dans le même quota par siège. Enterprise se choisit pour ses contrôles (SCIM, journaux d'audit, rétention personnalisée), rarement pour son prix : 20 $ par siège et par mois, plus l'usage au tarif de l'API. Le modèle « 50 sièges à 125 $ » cité ici et là est ancien.</p>\n<h2>Ce qu'un budget oublie le plus souvent</h2>\n<p>Un budget Claude se calcule en trois lignes : l'abonnement, les crédits d'usage au-delà du quota, la mise en place. La troisième est celle qu'on oublie. Configurer l'organisation, relier un ou deux outils, écrire les règles d'usage et former l'équipe forment souvent le premier poste de coût réel.</p>\n<p>Le rythme de facturation compte aussi : en Team, l'annuel ramène le siège Standard de 25 à 20 $ par mois et le Premium de 125 à 100 $, soit 20 % de moins, contre un engagement de douze mois. Prenez un ou deux mois en mensuel pour valider la répartition entre Standard et Premium, puis passez à l'annuel quand les usages sont stables.</p>\n<h2>Quand les applications Claude ne suffisent pas</h2>\n<p>Si vos données doivent rester en Europe, les applications Claude ne répondent pas à l'exigence : elles stockent aux États-Unis par défaut, sans option européenne annoncée, et un contrat Enterprise n'y change rien. La voie est l'API, via AWS Bedrock ou Google Vertex. C'est aussi la bonne entrée quand Claude doit tourner dans vos logiciels ou vos workflows : on paie alors au volume traité, sans siège.</p>\n<h2>Avant de signer</h2>\n<p>Tous les prix du guide sont en dollars américains, hors TVA, tels qu'Anthropic les affichait le 5 octobre 2026. Anthropic modifie souvent ses offres : relisez la grille le jour où vous signez. Pour le contexte d'ensemble, voir <a href=\"/ressources/guides/claude-pme\">Claude en PME</a> ; pour une mise en place accompagnée, notre offre <a href=\"/services/integration-claude\">intégration de Claude</a>.</p>",
  faq_fr: [
    {
      q: 'Le guide donne-t-il des prix en euros ?',
      a: "Non. Anthropic publie ses prix en dollars, et la facture peut être en devise locale, TVA incluse ou ajoutée selon le pays. Le guide calcule en dollars hors TVA, formules à l'appui : refaites le calcul avec le montant affiché sur votre page de paiement.",
    },
    {
      q: 'Les trois budgets sont-ils des cas clients ?',
      a: "Non, ce sont des exemples construits sur les prix publics du 5 octobre 2026. Les hypothèses sont écrites à côté de chaque calcul : remplacez-les par les vôtres.",
    },
    {
      q: 'Le guide est-il utile si nous avons déjà des comptes Claude ?',
      a: "Oui. Les chapitres sur les pièges d'achat, la configuration du jour 1 et le plan à 90 jours servent aussi à corriger une installation existante, par exemple des comptes Pro personnels à regrouper dans une organisation Team.",
    },
    {
      q: 'Que devient mon adresse e-mail ?',
      a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic.",
    },
    {
      q: "À partir de combien de personnes Team coûte-t-il plus que Enterprise ?",
      a: "Le guide calcule ce seuil d'équilibre à partir des formules de l'extrait : Team se facture au siège, Enterprise au siège plus l'usage au tarif de l'API. Le résultat dépend de ce que vos équipes consomment, pas seulement de leur nombre. C'est pour cela que les trois budgets de 5, 15 et 40 personnes sont posés avec leurs hypothèses, que vous remplacez par les vôtres.",
    },
    {
      q: "Le guide sert-il si nous passons uniquement par l'API ?",
      a: "Peu. Il traite d'abord des abonnements Claude pour des équipes. Un seul chapitre couvre l'API, Bedrock et Vertex : résidence des données en Europe, intégration dans vos outils, traitements en lot, et les cas où l'API n'est pas la réponse. Si votre projet est un produit appelant l'API, ce chapitre et le plan à 90 jours sont les seuls utiles.",
    },
  ],
  faq_en: [
    {
      q: 'Does the guide give prices in euros?',
      a: 'No. Anthropic publishes its prices in dollars, and the invoice may be in local currency, VAT included or added depending on the country. The guide calculates in dollars excluding VAT, with formulas, so you can redo it with the amount shown on your checkout page.',
    },
    {
      q: 'Are the three budgets client cases?',
      a: 'No. They are illustrative scenarios built from public prices as of 5 October 2026. The assumptions are written next to each calculation: replace them with yours.',
    },
    {
      q: 'Is the guide useful if we already have Claude accounts?',
      a: 'Yes. The chapters on buying traps, day-one setup and the 90-day plan also help fix an existing setup, for example personal Pro accounts to regroup in a Team organisation.',
    },
    {
      q: 'What happens to my email address?',
      a: 'It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click.',
    },
    {
      q: "From how many people does Team cost more than Enterprise?",
      a: "The guide works out this break-even from the formulas in the extract: Team is billed per seat, Enterprise per seat plus usage at API rates. The result depends on what your teams consume, not only on their number. That is why the three budgets for 5, 15 and 40 people are set out with their assumptions, which you replace with yours.",
    },
    {
      q: "Is the guide useful if we only go through the API?",
      a: "Barely. It deals first with Claude subscriptions for teams. A single chapter covers the API, Bedrock and Vertex: data residency in Europe, integration into your tools, batch processing, and the cases where the API is not the answer. If your project is a product calling the API, that chapter and the 90-day plan are the only useful parts.",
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
  seoDescription_fr:
    "Choisir son abonnement Claude, chiffrer le budget pour 5, 15 ou 40 personnes et configurer Team dès le jour 1. Guide d'achat PDF de 14 pages, gratuit.",
  seoDescription_en:
    'Choose your Claude plan, cost the budget for 5, 15 or 40 people and set up Team from day one. A free 14-page PDF buyer\'s guide.',
  publishedAt: '2026-10-05',
  updatedAt: '2026-11-11',
};
