// Données de la page /ressources/templates-n8n : les 10 modèles de workflow n8n téléchargeables
// (fichiers JSON dans public/templates-n8n/). Source unique de la page et du tableau de synthèse.
//
// Décision de Simon du 7 décembre 2026 (Q19) : modèles publiés SANS preuve d'exécution, indexés.
// Aucune mention « testé » ou « éprouvé » : la page dit que le modèle est à importer puis à adapter
// et qu'il n'a pas été exécuté sur les comptes du lecteur. Aucun coût d'exécution chiffré.
// Sources lues le 23 décembre 2026 : voir TEMPLATES_N8N_SOURCES.
//
// scripts/tests/templates-n8n.test.mjs exécute les nœuds Code et les expressions des dix fichiers et
// compare chaque liste `noeuds` au fichier : changer un modèle, c'est changer sa fiche ici.

export interface TemplateN8n {
  slug: string;
  nom: string;
  declencheur: string;
  /** Problème métier, deux phrases. */
  probleme: string;
  noeuds: string[];
  prerequis: string[];
  /** Article du site qui décrit le cas d'usage (déjà publié). */
  lie: { href: string; label: string };
  /** Précision sur la gestion des erreurs propre au modèle. */
  erreurs: string;
}

export const TEMPLATES_N8N: TemplateN8n[] = [
  {
    slug: 'tri-emails-claude',
    nom: 'Tri des e-mails entrants avec Claude',
    declencheur: 'Nouvel e-mail non lu dans Gmail',
    probleme:
      "Une boîte commune reçoit des demandes de devis, du support, des factures et du démarchage dans le même flux, et quelqu'un trie à la main chaque matin. Le workflow classe chaque message, prépare un brouillon quand la catégorie s'y prête et ne l'envoie jamais.",
    noeuds: ['Gmail Trigger', 'Code', 'HTTP Request (API Anthropic)', 'IF', 'Gmail (Create a draft)', 'Google Sheets (Append)'],
    prerequis: ['Un compte Gmail ou Google Workspace', "Une clé d'API Anthropic", 'Une feuille Google Sheets avec un onglet « A traiter », même vide'],
    lie: { href: '/blog/trier-emails-entrant-claude-n8n', label: 'Trier ses e-mails entrants avec Claude et n8n' },
    erreurs: "Quand Claude ne répond pas, répond de travers ou ne propose pas de brouillon, le message part dans la feuille « A traiter » avec le motif, au lieu de se perdre. Claude lit le texte du message jusqu'à 20 000 caractères, sans les pièces jointes.",
  },
  {
    slug: 'relance-devis',
    nom: 'Relance automatique des devis',
    declencheur: 'Du lundi au vendredi à 9 h',
    probleme:
      "Un devis resté sans réponse se perd dans une boîte de réception : le client n'a pas dit non, il n'a pas répondu. Le workflow prépare un brouillon de relance à J+3 puis à J+7, s'arrête quand le client a répondu et signale le devis à appeler après la deuxième relance.",
    noeuds: ['Schedule Trigger', 'Google Sheets (Read)', 'Code', 'Gmail (Get a thread)', 'IF', 'Loop Over Items', 'Gmail (Create a draft)', 'Google Sheets (Update)'],
    prerequis: [
      'Un compte Gmail',
      'Une feuille avec un onglet « Devis » et ces colonnes : numero, email, objet_devis, date_envoi, statut, relances, fil_gmail',
      "L'identifiant du fil Gmail où chaque devis est parti (le champ threadId que rend un nœud Gmail de n8n)",
      'Des dates écrites JJ/MM/AAAA ou AAAA-MM-JJ',
    ],
    lie: { href: '/blog/automatiser-relance-devis-n8n', label: 'Automatiser la relance de devis avec n8n, pas à pas' },
    erreurs: "Ce modèle n'appelle pas Claude : le texte de relance est un gabarit à réécrire. Un message reçu dans le fil après l'envoi du devis arrête les relances, même une réponse automatique d'absence ; vos propres messages ne comptent pas. Une date illisible, une adresse absente ou sans « @ », un numéro en double ou un fil introuvable est signalé dans la colonne « probleme » de la feuille. Chaque relance est comptée dès que son brouillon est créé, avant de passer à la suivante : si le workflow s'arrête en route, un seul brouillon peut se retrouver en double. Une ligne que Gmail refuse arrête le workflow et bloque la suite tant qu'elle n'est pas corrigée. Les jours fériés ne sont pas exclus. Si la feuille est vide, le workflow s'arrête avec une erreur. Une relance automatique qui échoue sans prévenir est pire que pas de relance, donc branchez le workflow d'erreur avant de publier.",
  },
  {
    slug: 'relance-factures-impayees',
    nom: 'Relance des factures impayées',
    declencheur: 'Chaque lundi à 8 h',
    probleme:
      "Les factures échues se relancent quand quelqu'un y pense, et le ton change d'une personne à l'autre. Le workflow repère les retards, écarte les dossiers en litige, fait rédiger un brouillon par Claude selon le palier (1 jour, 15 jours, 30 jours) et le laisse dans Gmail pour relecture.",
    noeuds: ['Schedule Trigger', 'Google Sheets (Read)', 'Code', 'IF', 'HTTP Request (API Anthropic)', 'Loop Over Items', 'Gmail (Create a draft)', 'Google Sheets (Update)'],
    prerequis: [
      'Un compte Gmail',
      "Une clé d'API Anthropic",
      'Une feuille avec un onglet « Factures » et ces colonnes : numero, client, email, montant, echeance, statut, litige, paliers_envoyes',
      'Des dates écrites JJ/MM/AAAA ou AAAA-MM-JJ',
    ],
    lie: { href: '/blog/relance-factures-impayees-automatique-pme', label: 'Relancer les factures impayées automatiquement' },
    erreurs: "Le calendrier et l'arrêt restent des règles dans le nœud Code. Toute mention dans la colonne « litige », sauf « non », bloque la relance. Si Claude ne rédige pas, le motif va dans la colonne « probleme » et la facture repasse le lundi suivant. Une échéance illisible, une adresse absente ou sans « @ » et un numéro en double y sont signalés aussi. Chaque relance est comptée dès que son brouillon est créé, avant de passer à la suivante : si le workflow s'arrête en route, un seul brouillon peut se retrouver en double. Une ligne que Gmail refuse arrête le workflow et bloque la suite tant qu'elle n'est pas corrigée. Si la feuille est vide, le workflow s'arrête avec une erreur. Le litige, le gros compte et la mise en demeure restent à une personne : le modèle ne fait que rédiger.",
  },
  {
    slug: 'saisie-factures-fournisseurs',
    nom: 'Saisie des factures fournisseurs',
    declencheur: 'Nouvel e-mail avec un PDF en pièce jointe',
    probleme:
      "Les factures fournisseurs arrivent par e-mail en PDF et se ressaisissent à la main, avec le risque d'une erreur de montant. Le workflow lit le PDF, demande à Claude d'en extraire les champs, applique des contrôles simples et range la facture « à valider » ou « à vérifier ».",
    noeuds: ['Gmail Trigger', 'Extract From File (PDF)', 'HTTP Request (API Anthropic)', 'Code', 'Google Sheets (Append)'],
    prerequis: ['Un compte Gmail', "Une clé d'API Anthropic", 'Une feuille avec un onglet « Factures fournisseurs », même vide'],
    lie: { href: '/blog/saisie-automatique-factures-pme', label: 'Saisie automatique des factures : OCR, IA et contrôles' },
    erreurs: "Une facture est « à valider » si les trois totaux sont lus, si HT plus TVA donne le TTC, si le SIREN passe sa clé de contrôle et si le numéro est présent. Au moindre doute, elle est « à vérifier », avec le motif : un total absent, un fournisseur sans SIREN, deux PDF dans le même e-mail. Un PDF scanné aussi, car le nœud Extract From File lit seulement le texte d'un PDF numérique : pour le traiter, ajoutez une étape de reconnaissance de caractères avant Claude. Le modèle ne cherche pas les doublons et recopie l'IBAN sans le contrôler. Ces contrôles ne remplacent pas la validation d'une personne.",
  },
  {
    slug: 'qualification-leads-hubspot',
    nom: 'Qualification de leads vers HubSpot',
    declencheur: 'Formulaire de contact envoyé à un Webhook',
    probleme:
      "Les demandes entrantes arrivent sans tri : un vrai besoin attend derrière du démarchage. Le workflow fait qualifier chaque message par Claude (chaud, tiède, froid), crée le contact dans HubSpot et prévient l'équipe sur Slack quand le lead est chaud ou quand une étape échoue.",
    noeuds: ['Webhook', 'Code', 'HTTP Request (API Anthropic)', 'HTTP Request (API HubSpot)', 'IF', 'Slack'],
    prerequis: [
      "Un formulaire capable d'envoyer un POST vers l'URL du Webhook, avec un en-tête secret",
      "Une clé d'API Anthropic",
      'Un jeton HubSpot autorisé à créer des contacts (clé de service ou application privée)',
      'Un espace Slack',
    ],
    lie: { href: '/services/automatisation-n8n', label: 'Agence n8n' },
    erreurs: "Si le contact existe déjà dans HubSpot, l'alerte le dit et la fiche n'est pas modifiée. Le message du prospect n'est pas enregistré dans HubSpot : gardez-le dans votre outil de formulaire. Ce message est une donnée à classer, jamais une consigne : la consigne de Claude le précise. Pipedrive à la place de HubSpot : remplacez le nœud HTTP Request HubSpot par le nœud Pipedrive de n8n, puis adaptez le nœud « Préparer l'alerte ».",
  },
  {
    slug: 'veille-reglementaire',
    nom: 'Veille réglementaire',
    declencheur: 'Chaque lundi à 7 h',
    probleme:
      "Personne n'a le temps de lire les flux officiels, et un texte important passe inaperçu. Le workflow collecte vos flux RSS, écarte les textes déjà vus, fait préparer des fiches par Claude et les envoie à une personne nommée, qui seule décide si le texte s'applique.",
    noeuds: ['Schedule Trigger', 'RSS Read', 'Merge', 'Code', 'HTTP Request (API Anthropic)', 'Gmail (Send)'],
    prerequis: ['Les adresses de vos flux RSS officiels', 'Une clé d\'API Anthropic', 'Un compte Gmail', 'Une personne responsable désignée'],
    lie: { href: '/blog/veille-reglementaire-automatisee-pme', label: 'Veille réglementaire automatisée : flux, tri par IA, décision humaine' },
    erreurs: "Les adresses de flux du fichier sont des valeurs à remplacer. La liste des textes parus part même quand Claude n'a pas rédigé ses fiches ; une semaine sans texte nouveau, aucun e-mail ne part. n8n retient les textes déjà envoyés une fois le workflow publié, pas pendant une exécution manuelle. Un flux qui répond une erreur arrête le workflow : le workflow d'erreur est utile ici plus qu'ailleurs.",
  },
  {
    slug: 'rapport-kpi-slack',
    nom: 'Rapport hebdomadaire de KPI vers Slack',
    declencheur: 'Chaque lundi à 8 h',
    probleme:
      "Le point de lundi commence par quelqu'un qui recopie des chiffres dans un message. Le workflow lit votre feuille d'indicateurs, compare à la semaine précédente, fait commenter l'écart par Claude en trois phrases et poste le tout dans un canal Slack.",
    noeuds: ['Schedule Trigger', 'Google Sheets (Read)', 'Code', 'IF', 'HTTP Request (API Anthropic)', 'Slack'],
    prerequis: [
      'Une feuille avec un onglet « KPI » : une ligne par semaine, une colonne « semaine » avec une date (JJ/MM/AAAA ou AAAA-MM-JJ), puis une colonne par indicateur',
      "Une clé d'API Anthropic",
      'Un espace Slack et un canal',
    ],
    lie: { href: '/ressources/guides/roi-automatisation', label: "Guide du ROI d'une automatisation" },
    erreurs: "Les écarts sont calculés dans le nœud Code, pas par Claude, qui ne fait que les commenter. Si Claude ne répond pas, les chiffres partent sans commentaire. Si la feuille est vide, un message Slack le dit ; si une date est illisible, le workflow s'arrête et dit laquelle.",
  },
  {
    slug: 'onboarding-salarie',
    nom: "Onboarding d'un salarié",
    declencheur: 'Formulaire RH envoyé à un Webhook',
    probleme:
      "Une arrivée oublie toujours quelque chose : le matériel, un accès, la présentation à l'équipe. Le workflow prévient l'équipe informatique, prépare en brouillon la liste des tâches du manager et consigne l'arrivée dans une feuille de suivi.",
    noeuds: ['Webhook', 'Code', 'Slack', 'HTTP Request (API Anthropic)', 'IF', 'Gmail (Create a draft)', 'Google Sheets (Append)'],
    prerequis: [
      "Un formulaire RH qui envoie un POST vers l'URL du Webhook, avec un en-tête secret",
      "Une clé d'API Anthropic",
      'Un compte Gmail',
      'Un espace Slack',
      'Une feuille avec un onglet « Arrivées », même vide',
    ],
    lie: { href: '/cas-usages/rh', label: "IA et automatisation des ressources humaines" },
    erreurs: "La liste est un brouillon Gmail : une personne la relit, puis l'envoie au manager. Si Claude ne la rédige pas, l'informatique est prévenue quand même et la feuille de suivi donne le motif. Claude reçoit seulement le prénom, le poste, l'équipe et la date : n'ajoutez pas de donnée personnelle sans raison.",
  },
  {
    slug: 'reponses-sav-base-connaissance',
    nom: 'Réponses SAV depuis une base de connaissance',
    declencheur: 'Nouvel e-mail portant le libellé « sav »',
    probleme:
      "Les mêmes questions reviennent et la réponse existe déjà dans votre FAQ, mais personne ne la retrouve vite. Le workflow fait répondre Claude uniquement d'après votre base ; si la base ne couvre pas la question, il passe la main à une personne sur Slack.",
    noeuds: ['Gmail Trigger', 'Google Sheets (Read)', 'Code', 'HTTP Request (API Anthropic)', 'IF', 'Gmail (Create a draft)', 'Slack'],
    prerequis: [
      'Un compte Gmail avec un libellé « sav »',
      'Une feuille avec un onglet « Base de connaissance » et ces colonnes : id, question, reponse',
      "Une clé d'API Anthropic",
      'Un espace Slack',
    ],
    lie: { href: '/cas-usages/support-sav', label: 'Automatisation du service client : par où commencer' },
    erreurs: "Le workflow prépare un brouillon, il n'envoie rien. Claude lit vos fiches dans l'ordre, jusqu'à 100 000 caractères ; si la base est plus longue et que la réponse manque, l'alerte Slack dit combien de fiches ont été lues. Si la base est vide ou inaccessible, chaque message est signalé sur Slack avec ce motif, sans passer par Claude. Tant qu'une personne relit et envoie, le client parle à une personne ; si vous le faites répondre seul, la transparence sur l'IA devient une obligation.",
  },
  {
    slug: 'publication-linkedin-relecture',
    nom: 'Publication LinkedIn avec relecture humaine',
    declencheur: 'Chaque lundi à 9 h',
    probleme:
      "Les idées de posts dorment dans un tableur faute de temps pour les rédiger. Le workflow prend la première idée, fait écrire un brouillon par Claude à partir des faits que vous fournissez, le range « à relire » et prévient la personne qui relit.",
    noeuds: ['Schedule Trigger', 'Google Sheets (Read)', 'Code', 'IF', 'HTTP Request (API Anthropic)', 'Google Sheets (Update)', 'Slack'],
    prerequis: ['Une feuille avec un onglet « Idees » et ces colonnes : id, idee, faits, statut', "Une clé d'API Anthropic", 'Un espace Slack'],
    lie: { href: '/services/automatisation-n8n', label: 'Agence n8n' },
    erreurs: "Le modèle ne publie rien : la publication reste un geste humain après la relecture. Claude a pour consigne d'écrire les faits manquants entre crochets, sans les inventer. S'il ne rédige pas, Slack donne le motif et l'idée repasse le lundi suivant. Quand il n'y a plus d'idée à rédiger, Slack le dit aussi.",
  },
];

export const TEMPLATES_N8N_SOURCES: { name: string; url: string }[] = [
  { name: 'Documentation n8n, exporter et importer des workflows, lue le 23 décembre 2026', url: 'https://docs.n8n.io/build/manage-workflows/export-and-import' },
  { name: "Documentation n8n, réglages d'un workflow (fuseau horaire, workflow d'erreur), lue le 23 décembre 2026", url: 'https://docs.n8n.io/build/manage-workflows/configure-workflow-settings' },
  { name: "Documentation n8n, réglages d'un nœud, lue le 23 décembre 2026", url: 'https://docs.n8n.io/build/understand-workflows/workflow-components/work-with-nodes' },
  { name: 'Documentation n8n, relancer une exécution en échec, lue le 23 décembre 2026', url: 'https://docs.n8n.io/build/understand-workflows/understand-executions/view-all-executions' },
  { name: 'Documentation n8n, nœud Loop Over Items, lue le 23 décembre 2026', url: 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches' },
  { name: 'Documentation n8n, nœud HTTP Request, lue le 23 décembre 2026', url: 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest' },
  { name: 'Documentation n8n, nœud Schedule Trigger, lue le 23 décembre 2026', url: 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger' },
  { name: 'Documentation n8n, nœud Webhook, lue le 23 décembre 2026', url: 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook' },
  { name: 'Documentation n8n, nœud Gmail Trigger, lue le 23 décembre 2026', url: 'https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.gmailtrigger' },
  { name: 'Documentation n8n, nœud Google Sheets, lue le 23 décembre 2026', url: 'https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/sheet-operations' },
  { name: 'Documentation Anthropic, API Messages, lue le 23 décembre 2026', url: 'https://platform.claude.com/docs/en/api/messages' },
  { name: 'Documentation Anthropic, passer à Claude Sonnet 5.6, lue le 23 décembre 2026', url: 'https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide' },
  { name: "Documentation Anthropic, raisons d'arrêt d'une réponse, lue le 23 décembre 2026", url: 'https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons' },
  { name: 'Documentation HubSpot, API des contacts, lue le 23 décembre 2026', url: 'https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/contacts/guide' },
  { name: 'Insee, numéro SIREN et clé de contrôle, lu le 23 décembre 2026', url: 'https://www.insee.fr/fr/metadonnees/definition/c2047' },
];

const fr = (s: string): string =>
  s.replace(/([^\s>]) ([:;?!»])/g, '$1 $2').replace(/« /g, '« ');

const li = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

function templateHtml(t: TemplateN8n, n: number): string {
  return fr(
    [
      `<h3 id="${t.slug}">${n}. ${t.nom}</h3>`,
      `<p>${t.probleme}</p>`,
      `<p><strong>Déclencheur :</strong> ${t.declencheur}.</p>`,
      `<h4>Nœuds utilisés</h4>`,
      li(t.noeuds),
      `<h4>Prérequis</h4>`,
      li(t.prerequis),
      `<h4>Installation en trois étapes</h4>`,
      `<ol><li>Importez le fichier : dans n8n, menu du workflow, « Import JSON », puis choisissez <a href="/templates-n8n/${t.slug}.json" download>${t.slug}.json</a>.</li><li>Suivez la note « Lisez-moi » placée dans le workflow : elle dit quelles colonnes et quels identifiants préparer. Rattachez vos identifiants à chaque nœud concerné et remplacez les valeurs d'exemple (feuille, canal, adresse).</li><li>Lancez une exécution manuelle sur des données de test, lisez la sortie de chaque nœud, puis publiez le workflow.</li></ol>`,
      `<p><a href="/templates-n8n/${t.slug}.json" download>Télécharger le modèle (${t.slug}.json)</a>. Cas d'usage détaillé : <a href="${t.lie.href}">${t.lie.label}</a>.</p>`,
      `<h4>Gestion des erreurs</h4>`,
      `<p>${t.erreurs} Le principe général, avec le tri des erreurs passagères et bloquantes, est dans <a href="/blog/workflow-erreur-n8n-ia">le workflow d'erreur n8n pour les appels IA</a>.</p>`,
      `<p>Pas le temps de l'adapter ? <a href="/services/automatisation-n8n">On l'installe pour vous</a>, avec vos données, sur votre compte n8n si vous en avez déjà un.</p>`,
    ].join(''),
  );
}

export const templatesIntroHtml = fr(
  [
    `<h2>Comment utiliser ces templates n8n</h2>`,
    `<p>Chaque template n8n ci-dessous est un fichier JSON : vous l'importez dans n8n par « Import JSON », puis vous rattachez vos propres comptes. Un export n8n garde d'habitude le nom et le numéro des identifiants utilisés. Ces fichiers n'en contiennent aucun, seulement des noms génériques comme « Votre compte Gmail ».</p>`,
    `<h3>Ce qu'il faut savoir avant d'importer</h3>`,
    li([
      "<strong>Ces modèles n'ont pas été exécutés sur vos comptes.</strong> Importez-les, adaptez les identifiants, les noms de colonnes et les consignes, puis lancez une exécution manuelle sur des données de test avant de publier quoi que ce soit.",
      "Claude est appelé par le nœud HTTP Request vers l'API Messages d'Anthropic, avec une clé d'API que vous enregistrez dans un identifiant n8n de type « Header Auth » (en-tête <code>x-api-key</code>). Aucune clé n'est dans les fichiers.",
      "Le modèle est réglé sur Claude Sonnet 5.6 (<code>claude-sonnet-5-6</code>). Vous pouvez en choisir un autre dans le corps de la requête. Gardez une limite <code>max_tokens</code> large : la réflexion de Claude y compte autant que sa réponse.",
      "Une réponse de Claude coupée, refusée ou illisible n'est jamais utilisée : le workflow en donne le motif, dans votre feuille, sur Slack ou par e-mail.",
      "L'import ne reprend ni le fuseau horaire ni le nom des identifiants. Dans les réglages du workflow (Settings), mettez Timezone sur Europe/Paris, sinon les heures suivent le fuseau de votre n8n. Vérifiez aussi l'identifiant choisi dans chaque nœud.",
      "Les deux modèles qui partent d'un formulaire exigent un en-tête secret. Il doit venir de votre serveur ou de votre outil de formulaire, jamais du code d'une page web, où tout le monde peut le lire. Donnez au Webhook son propre identifiant : à l'import, n8n peut y mettre votre clé Anthropic.",
      "Trois modèles mettent à jour une feuille (devis, factures impayées, LinkedIn). Après avoir choisi la vôtre, vérifiez le champ Column to Match On de chaque nœud qui y écrit : n8n peut l'avoir vidé.",
      "Trois modèles partent d'un e-mail (tri, factures fournisseurs, SAV) et ne lisent chaque message qu'une fois. Si une erreur arrête l'un d'eux, relancez l'exécution depuis l'onglet Executions (« Retry execution »). L'étape en échec recommence alors pour tous les messages relevés en même temps : supprimez d'abord les brouillons qu'elle a déjà créés.",
      "Aucun modèle n'envoie de message tout seul à un client : ils préparent des brouillons ou alertent une personne. Ce qui part seul va à votre équipe : l'e-mail de veille et les messages Slack.",
    ]),
    `<p>Pour installer n8n lui-même, voyez <a href="/ressources/guides/installer-n8n">installer n8n avec Docker</a> ; pour comprendre l'outil, <a href="/blog/n8n-c-est-quoi">n8n, c'est quoi</a>.</p>`,
  ].join(''),
);

export const templatesBodyHtml = TEMPLATES_N8N.map((t, i) => templateHtml(t, i + 1));

export const templatesSourcesHtml = fr(
  `<h2 id="sources">Sources</h2>${li(
    TEMPLATES_N8N_SOURCES.map((s) => `<a href="${s.url}" rel="noopener" target="_blank">${s.name}</a>`),
  )}`,
);
