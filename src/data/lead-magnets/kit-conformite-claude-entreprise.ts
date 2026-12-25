// Ressource verrouillée : Kit conformité et administration de Claude en entreprise.
// Livrée uniquement par e-mail : private/telechargements/kit-conformite-claude-entreprise.pdf.
// Texte du PDF : private/lead-magnets-src/kit-conformite-claude-entreprise/texte.mjs ; génération : node scripts/gen-lead-pdf.mjs kit-conformite-claude-entreprise
// Cette page décrit le document : la relire quand il change. Le nombre de pages se lit dans le PDF livré.
// Faits produit : aide d'Anthropic relue le 24 décembre 2026 (sources citées dans le PDF). Pas un avis juridique.
import type { LeadMagnetPage } from './types';
import { PAGES_PDF } from '../ressources-envoi.generated.ts';

const pages = PAGES_PDF['kit-conformite-claude-entreprise'];

export const data: LeadMagnetPage = {
  slug: 'kit-conformite-claude-entreprise',
  title_fr: 'Kit conformité et administration de Claude en entreprise',
  title_en: 'Claude compliance and administration kit for business',
  kicker_fr: 'Kit PDF · Dirigeants et DSI',
  kicker_en: 'PDF kit · Owners and IT leads',
  promise_fr: "Claude en entreprise : les réglages à faire avant d'inviter la première personne, ce que deviennent vos données et les écrits à garder. Une fiche de dix cases dit ce qui manque. Chaque réglage renvoie à la page d'aide d'Anthropic qui le décrit, avec sa date de lecture.",
  promise_en: "Claude in business: the settings to make before inviting the first person, what happens to your data and the records to keep. A sheet of ten boxes shows what is missing. Each setting points to the Anthropic help page that describes it, with the date it was read.",
  format_fr: `PDF · ${pages} pages`,
  format_en: `PDF · ${pages} pages`,
  forWho_fr: [
    "Le dirigeant d'une PME qui ouvre des comptes Claude Team ou Enterprise et veut savoir ce qu'il signe.",
    'Le DSI ou le responsable informatique qui doit régler la console d\'administration et la diffusion des plugins.',
    'Le DPO, le référent IA ou le responsable conformité qui tient le registre et la politique d\'usage.',
  ],
  forWho_en: [
    'The owner of an SMB opening Claude Team or Enterprise accounts who wants to know what they are signing.',
    'The IT lead who has to configure the admin console and the plugin rollout.',
    'The DPO, AI lead or compliance owner who keeps the register and the usage policy.',
  ],
  inside_fr: [
    { title: "Ce qui est réglé, ce qui est écrit", desc: "La fiche : six réglages, quatre écrits, votre registre des usages, et trois questions qui décident de la suite." },
    { title: "Ouvrir ou attendre", desc: "Cinq cas, de « l'application ne convient pas » à « rien d'autre à faire pour l'instant »." },
    { title: "Les réglages, un par un", desc: "Dépense, approbation automatique, navigateur, tâches planifiées, accès aux ordinateurs, modules, historique : le menu où aller et le choix à faire." },
    { title: "Team ou Enterprise, contrôle par contrôle", desc: "Connexion unique (SSO), création des comptes (SCIM), journaux d'audit, durée de conservation, droits selon le rôle." },
    { title: "Où vont vos données", desc: "Stockage, entraînement, conservation, contrat, transfert hors d'Europe, sous-traitants, incident : ce que dit Anthropic, et ce que vous faites." },
    { title: "Les règles à faire signer", desc: "Un texte d'une page à copier, avec vos noms à la place des crochets." },
    { title: "Avant un usage sensible, huit questions", desc: "À remplir avant un tri de CV, une évaluation ou une donnée de santé, pour gagner du temps avec votre conseil." },
    { title: "Cinq questions à votre prestataire", desc: "Modules installés, comptes et droits, accords demandés, journaux, et ce que vous récupérez si vous arrêtez." },
    { title: "Les dates de l'AI Act", desc: "Quatre dates, de 2025 à 2028, et ce que chacune change pour une PME." },
  ],
  inside_en: [
    { title: "What is set, what is written", desc: "The sheet: six settings, four records, your usage register, and three questions that decide what comes next." },
    { title: "Open or wait", desc: "Five cases, from \"the app does not fit\" to \"nothing else to do for now\"." },
    { title: "The settings, one by one", desc: "Spending, automatic approval, browser, scheduled tasks, computer access, modules, history: which menu to open and which choice to make." },
    { title: "Team or Enterprise, control by control", desc: "Single sign-on (SSO), account creation (SCIM), audit logs, retention period, rights by role." },
    { title: "Where your data goes", desc: "Storage, training, retention, contract, transfer outside Europe, subprocessors, incidents: what Anthropic says, and what you do." },
    { title: "The rules to have signed", desc: "A one-page text to copy, with your names instead of the brackets." },
    { title: "Eight questions before a sensitive use", desc: "To fill in before CV screening, a staff review or health data, to save time with your adviser." },
    { title: "Five questions for your provider", desc: "Installed modules, accounts and rights, approvals, logs, and what you get back if you stop." },
    { title: "The AI Act dates", desc: "Four dates, from 2025 to 2028, and what each one changes for an SMB." },
  ],
  extract_fr:
    "<p><strong>Extrait : trois réglages parmi ceux du kit.</strong> Pour une organisation Team, d'après l'aide d'Anthropic relue le 24 décembre 2026.</p>" +
    "<ul><li><strong>Approbation automatique</strong> (menu Capabilities) : permise par défaut. Coupez-la, et Claude demandera l'accord de la personne.</li>" +
    "<li><strong>Navigateur</strong> (menu Capabilities) : le navigateur intégré et l'extension Chrome y sont actifs par défaut. Une même liste de sites autorisés vaut pour les deux.</li>" +
    "<li><strong>Historique sur les ordinateurs</strong> : les tâches de Cowork lancées sur un poste y laissent leur historique. Vous ne pouvez ni le gérer ni l'effacer à distance.</li></ul>",
  extract_en:
    "<p><strong>Extract: three of the settings in the kit.</strong> For a Team organisation, from Anthropic's help pages read again on 24 December 2026.</p>" +
    "<ul><li><strong>Automatic approval</strong> (Capabilities menu): allowed by default. Switch it off, and Claude will ask the person first.</li>" +
    "<li><strong>Browser</strong> (Capabilities menu): the built-in browser and the Chrome extension are on by default. One list of allowed sites covers both.</li>" +
    "<li><strong>History on computers</strong>: Cowork tasks started on a computer leave their history there. You can neither manage it nor delete it remotely.</li></ul>",
  body_fr:
    "<h2>Ce que le kit vérifie avant le premier compte</h2>\n<p>Ouvrir Claude Team ou Enterprise sans avoir regardé la console d'administration revient à découvrir les réglages après coup. Dans un compte Team neuf, Claude peut agir sans demander d'accord et se servir d'un navigateur. Le kit prend les réglages un par un : le menu où aller, ce qui est actif par défaut et ce que nous conseillons au départ.</p>\n<p>Chaque réglage renvoie à la page d'aide d'Anthropic qui le décrit, telle qu'elle était le 24 décembre 2026. Ces menus changent souvent : vérifiez chacun dans votre propre compte.</p>\n<h2>Ce qui dépend de l'offre</h2>\n<p>Team et Enterprise partagent la connexion unique (SSO). La création automatique des comptes (SCIM), les journaux d'audit, la durée de conservation au choix et les droits selon le rôle demandent Enterprise. Si l'un de ces contrôles vous est imposé, par un client par exemple, c'est un critère de choix d'offre, pas un détail de configuration. Le kit écrit la règle ; pour l'appliquer dans votre compte, voyez nos <a href=\"/services/licences-claude-team-enterprise\">licences Claude Team et Enterprise</a>.</p>\n<h2>Plugins et connecteurs : la règle de départ</h2>\n<p>Un plugin donne à Claude des savoir-faire et des accès : c'est un objet de gouvernance. Chaque plugin se range dans l'un de quatre niveaux : installé par défaut, disponible, requis, indisponible. Notre règle de départ tient en quatre lignes :</p>\n<ul>\n<li>lecture seule d'abord, l'écriture s'ouvre action par action ;</li>\n<li>un compte de service dédié par connecteur, jamais le compte d'un dirigeant ;</li>\n<li>aucun skill ni plugin installé sans que quelqu'un l'ait lu ;</li>\n<li>tout envoi vers l'extérieur validé par une personne.</li>\n</ul>\n<h2>Les points RGPD, sans avis juridique</h2>\n<p>Les applications Claude stockent les données aux États-Unis par défaut, et aucun hébergement européen n'est annoncé pour elles. Une résidence dans l'UE existe par AWS Bedrock, en inférence limitée à l'UE. Ce lieu de stockage se mentionne au registre des traitements. Le kit donne ensuite huit questions à remplir avant un usage sensible, une page de règles à faire signer et un registre des usages.</p>\n<p>Ce n'est pas un avis juridique : ce qui dépend de votre contrat ou d'une interprétation du RGPD se tranche avec votre DPO ou votre conseil. Le cadre général est sur la page <a href=\"/conformite-ia\">conformité IA</a>, et le modèle de charte IA reste le document que le kit complète.</p>",
  faq_fr: [
    {
      q: 'Ce kit est-il un avis juridique ?',
      a: "Non. C'est un document de travail : ce que publient Anthropic, la CNIL et l'Union européenne, avec la date de lecture de chaque source, et des fiches à remplir. Ce qui dépend de votre contrat, de vos traitements ou d'une interprétation du RGPD se tranche avec votre DPO ou votre conseil.",
    },
    {
      q: 'Sert-il pour Claude Team comme pour Claude Enterprise ?',
      a: "Surtout pour Team : les menus et les choix par défaut décrits sont ceux d'une organisation Team. Un tableau dit ce qui demande Enterprise : création automatique des comptes (SCIM), journaux d'audit, durée de conservation au choix, droits selon le rôle.",
    },
    {
      q: 'Remplace-t-il la charte IA ?',
      a: "Non. Il contient une page de règles à faire signer, propre à Claude. Le modèle de charte IA complet vaut pour tous vos outils d'IA. Le cadre général est sur la page <a href=\"/conformite-ia\">conformité IA</a>.",
    },
    {
      q: 'Pourquoi faut-il donner son e-mail ?',
      a: "Le fichier est envoyé en pièce jointe, uniquement par e-mail. L'inscription à la lettre Waimia est une case séparée, décochée par défaut.",
    },
    {
      q: 'Les informations seront-elles encore justes dans six mois ?',
      a: "Pas toutes : les offres de Claude changent vite, et la fusion de Cowork dans Claude est en cours. Chaque fait est daté et sourcé, vous pouvez donc le revérifier. Le <a href=\"/ressources/guides/claude-plugins-entreprise\">guide des plugins Claude en entreprise</a> est mis à jour en ligne.",
    },
    {
      q: "Qui doit remplir quoi dans le kit ?",
      a: "Le dirigeant, le DSI et le DPO n'ont pas besoin d'être la même personne. Les réglages reviennent à la personne qui administre Claude. Les écrits se préparent à plusieurs : la page de règles, le registre des usages et, avant un usage sensible, huit questions dont la dernière demande qui a décidé et quand la décision se revoit.",
    },
    {
      q: "Et si nous n'avons qu'un seul usage de Claude ?",
      a: "Le registre des usages tient alors en une ligne. Les réglages restent à faire : un choix par défaut qui vous expose compte même pour un seul usage, comme l'approbation automatique, permise par défaut dans une organisation Team.",
    },
  ],
  faq_en: [
    {
      q: 'Is this kit legal advice?',
      a: "No. It is a working document: what Anthropic, the CNIL and the European Union publish, with the date each source was read, and sheets to fill in. What depends on your contract, your processing or a GDPR interpretation is settled with your DPO or adviser.",
    },
    {
      q: 'Does it work for Claude Team as well as Claude Enterprise?',
      a: "Mostly for Team: the menus and default choices described are those of a Team organisation. A table says what requires Enterprise: automatic account creation (SCIM), audit logs, a retention period of your choice, rights by role.",
    },
    {
      q: 'Does it replace the AI policy?',
      a: "No. It contains one page of rules to have signed, for Claude only. The <a href=\"/ressources/outils/charte-ia-entreprise\">full AI policy template</a> covers all your AI tools. The general framework is on the <a href=\"/conformite-ia\">AI compliance</a> page.",
    },
    {
      q: 'Why do I need to give my email?',
      a: 'The file is sent as an attachment, by email only. Signing up to the Waimia letter is a separate box, unticked by default.',
    },
    {
      q: 'Will the information still be accurate in six months?',
      a: 'Not all of it: Claude plans change fast (Cowork is being merged into Claude). Each fact is dated and sourced so you can re-check it. The <a href="/ressources/guides/claude-plugins-entreprise">Claude plugins for business guide</a> is kept up to date online.',
    },
    {
      q: "Who fills in what in the kit?",
      a: "The owner, the IT lead and the DPO do not have to be the same person. The settings fall to whoever administers Claude. The records are prepared together: the page of rules, the usage register and, before a sensitive use, eight questions, the last of which asks who decided and when the decision is reviewed.",
    },
    {
      q: "What if we have only one use of Claude?",
      a: "The usage register is then a single line. The settings are still worth making: a default that exposes you matters even for one use, such as automatic approval, allowed by default in a Team organisation.",
    },
  ],
  relatedPages: [
    '/ressources/guides/claude-plugins-entreprise',
    '/ressources/guides/claude-pme',
    '/ressources/outils/charte-ia-entreprise',
    '/conformite-ia',
    '/services/licences-claude-team-enterprise',
    '/blog/ai-act-pme-utilisatrice-ia',
    '/services/integration-claude',
  ],
  seoTitle_fr: 'Kit conformité Claude en entreprise (PDF gratuit)',
  seoTitle_en: 'Claude compliance kit for business (free PDF)',
  seoDescription_fr: "Kit PDF pour dirigeants et DSI : réglages de Claude à faire avant d'inviter l'équipe, sort de vos données, règles à faire signer, registre des usages.",
  seoDescription_en: "PDF kit for owners and IT leads: Claude settings to make before inviting the team, what happens to your data, rules to have signed, usage register.",
  publishedAt: '2026-10-05',
  updatedAt: '2026-12-25',
};
