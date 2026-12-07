// Données de la page /ressources/templates-n8n : les 10 modèles de workflow n8n téléchargeables
// (fichiers JSON dans public/templates-n8n/). Source unique de la page et du tableau de synthèse.
//
// Décision de Simon du 7 décembre 2026 (Q19) : modèles publiés SANS preuve d'exécution, indexés.
// Aucune mention « testé » ou « éprouvé » : la page dit que le modèle est à importer puis à adapter
// et qu'il n'a pas été exécuté sur les comptes du lecteur. Aucun coût d'exécution chiffré.
// Sources lues le 7 décembre 2026 : voir TEMPLATES_N8N_SOURCES.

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
    prerequis: ['Un compte Gmail ou Google Workspace', 'Une clé d\'API Anthropic', 'Une feuille Google Sheets pour les messages à traiter à la main'],
    lie: { href: '/blog/trier-emails-entrant-claude-n8n', label: 'Trier ses e-mails entrants avec Claude et n8n' },
    erreurs: "Si Claude ne répond pas en JSON lisible, le message part dans la feuille « à traiter à la main » au lieu de se perdre.",
  },
  {
    slug: 'relance-devis',
    nom: 'Relance automatique des devis',
    declencheur: 'Chaque jour à 9 h',
    probleme:
      "Un devis resté sans réponse se perd dans une boîte de réception : le client n'a pas dit non, il n'a pas répondu. Le workflow relance à J+3 puis J+7, s'arrête dès que le client répond et signale le devis à appeler après la deuxième relance.",
    noeuds: ['Schedule Trigger', 'Google Sheets (Read)', 'Code', 'Gmail (Get a thread)', 'IF', 'Gmail (Create a draft)', 'Google Sheets (Update)'],
    prerequis: ['Un compte Gmail', 'Une feuille de suivi des devis (numéro, e-mail, date d\'envoi, statut, relances, identifiant du fil Gmail)'],
    lie: { href: '/blog/automatiser-relance-devis-n8n', label: 'Automatiser la relance de devis avec n8n, pas à pas' },
    erreurs: "Ce modèle n'appelle pas Claude : le texte de relance est un gabarit à réécrire. Une relance automatique qui échoue sans prévenir est pire que pas de relance, donc branchez le workflow d'erreur avant d'activer.",
  },
  {
    slug: 'relance-factures-impayees',
    nom: 'Relance des factures impayées',
    declencheur: 'Chaque lundi à 8 h',
    probleme:
      "Les factures échues se relancent quand quelqu'un y pense, et le ton change d'une personne à l'autre. Le workflow repère les retards, écarte les dossiers en litige, fait rédiger un brouillon par Claude selon le palier (1 jour, 15 jours, 30 jours) et le laisse dans Gmail pour relecture.",
    noeuds: ['Schedule Trigger', 'Google Sheets (Read)', 'Code', 'HTTP Request (API Anthropic)', 'Gmail (Create a draft)', 'Google Sheets (Update)'],
    prerequis: ['Un compte Gmail', 'Une clé d\'API Anthropic', 'Une feuille des factures (numéro, client, e-mail, montant, échéance, statut, litige, paliers envoyés)'],
    lie: { href: '/blog/relance-factures-impayees-automatique-pme', label: 'Relancer les factures impayées automatiquement' },
    erreurs: "Le calendrier et l'arrêt restent des règles dans le nœud Code. Le litige, le gros compte et la mise en demeure restent à une personne : le modèle ne fait que rédiger.",
  },
  {
    slug: 'saisie-factures-fournisseurs',
    nom: 'Saisie des factures fournisseurs',
    declencheur: 'Nouvel e-mail avec un PDF en pièce jointe',
    probleme:
      "Les factures fournisseurs arrivent par e-mail en PDF et se ressaisissent à la main, avec le risque d'une erreur de montant ou d'un doublon. Le workflow lit le PDF, demande à Claude d'en extraire les champs, applique des contrôles simples et range la facture « à valider » ou « à vérifier ».",
    noeuds: ['Gmail Trigger', 'Extract From File (PDF)', 'HTTP Request (API Anthropic)', 'Code', 'IF', 'Google Sheets (Append)'],
    prerequis: ['Un compte Gmail', 'Une clé d\'API Anthropic', 'Une feuille de saisie des factures fournisseurs'],
    lie: { href: '/blog/saisie-automatique-factures-pme', label: 'Saisie automatique des factures : OCR, IA et contrôles' },
    erreurs: "Le nœud Extract From File lit le texte d'un PDF numérique. Pour un scan ou une photo, il faut ajouter une étape de reconnaissance de caractères avant Claude, avec le service de votre choix. Les contrôles (total HT plus TVA égal TTC, SIREN à 9 chiffres, numéro présent) ne remplacent pas la validation d'une personne.",
  },
  {
    slug: 'qualification-leads-hubspot',
    nom: 'Qualification de leads vers HubSpot',
    declencheur: 'Formulaire de contact envoyé à un Webhook',
    probleme:
      "Les demandes entrantes arrivent sans tri : un vrai besoin attend derrière du démarchage. Le workflow fait qualifier chaque message par Claude (chaud, tiède, froid), crée le contact dans HubSpot et prévient l'équipe sur Slack quand le lead est chaud.",
    noeuds: ['Webhook', 'Code', 'HTTP Request (API Anthropic)', 'HTTP Request (API HubSpot)', 'IF', 'Slack'],
    prerequis: ['Un formulaire capable d\'envoyer un POST vers l\'URL du Webhook', 'Une clé d\'API Anthropic', 'Un jeton d\'application privée HubSpot', 'Un espace Slack'],
    lie: { href: '/services/automatisation-n8n', label: 'Agence n8n' },
    erreurs: "Pipedrive à la place de HubSpot : remplacez le nœud HTTP Request HubSpot par le nœud Pipedrive de n8n. Le reste de la chaîne ne change pas. Le message du prospect est une donnée à classer, jamais une consigne : la consigne de Claude le précise.",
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
    erreurs: "Les adresses de flux du fichier sont des valeurs à remplacer. Un flux qui répond une erreur une semaine ne doit pas passer inaperçu : le workflow d'erreur est utile ici plus qu'ailleurs.",
  },
  {
    slug: 'rapport-kpi-slack',
    nom: 'Rapport hebdomadaire de KPI vers Slack',
    declencheur: 'Chaque lundi à 8 h',
    probleme:
      "Le point de lundi commence par quelqu'un qui recopie des chiffres dans un message. Le workflow lit votre feuille d'indicateurs, compare à la semaine précédente, fait commenter l'écart par Claude en trois phrases et poste le tout dans un canal Slack.",
    noeuds: ['Schedule Trigger', 'Google Sheets (Read)', 'Code', 'HTTP Request (API Anthropic)', 'Slack'],
    prerequis: ['Une feuille d\'indicateurs avec une ligne par semaine', 'Une clé d\'API Anthropic', 'Un espace Slack et un canal'],
    lie: { href: '/ressources/guides/roi-automatisation', label: "Guide du ROI d'une automatisation" },
    erreurs: "Les chiffres sont calculés dans le nœud Code, pas par Claude, qui ne fait que les commenter. Si la feuille est vide, le workflow s'arrête sans rien poster.",
  },
  {
    slug: 'onboarding-salarie',
    nom: "Onboarding d'un salarié",
    declencheur: 'Formulaire RH envoyé à un Webhook',
    probleme:
      "Une arrivée oublie toujours quelque chose : le matériel, un accès, la présentation à l'équipe. Le workflow prépare pour le manager une liste de tâches avant l'arrivée, prévient l'équipe informatique et consigne l'arrivée dans une feuille de suivi.",
    noeuds: ['Webhook', 'Code', 'HTTP Request (API Anthropic)', 'Gmail (Send)', 'Slack', 'Google Sheets (Append)'],
    prerequis: ['Un formulaire RH qui envoie un POST vers le Webhook', 'Une clé d\'API Anthropic', 'Un compte Gmail', 'Un espace Slack', 'Une feuille de suivi des arrivées'],
    lie: { href: '/cas-usages/rh', label: "IA et automatisation des ressources humaines" },
    erreurs: "Le nœud Code ne garde que le strict nécessaire (prénom, poste, date, manager, équipe) avant l'appel à Claude : n'ajoutez pas de donnée personnelle sans raison.",
  },
  {
    slug: 'reponses-sav-base-connaissance',
    nom: 'Réponses SAV depuis une base de connaissance',
    declencheur: 'Nouvel e-mail portant le libellé « sav »',
    probleme:
      "Les mêmes questions reviennent et la réponse existe déjà dans votre FAQ, mais personne ne la retrouve vite. Le workflow fait répondre Claude uniquement d'après votre base ; si la base ne couvre pas la question, il passe la main à une personne sur Slack.",
    noeuds: ['Gmail Trigger', 'Google Sheets (Read)', 'Code', 'HTTP Request (API Anthropic)', 'IF', 'Gmail (Create a draft)', 'Slack'],
    prerequis: ['Un compte Gmail avec un libellé « sav »', 'Une feuille de base de connaissance (id, question, réponse)', 'Une clé d\'API Anthropic', 'Un espace Slack'],
    lie: { href: '/cas-usages/support-sav', label: 'Automatisation du service client : par où commencer' },
    erreurs: "Le workflow prépare un brouillon, il n'envoie rien. Tant qu'une personne relit et envoie, le client parle à une personne ; si vous le faites répondre seul, la transparence sur l'IA devient une obligation.",
  },
  {
    slug: 'publication-linkedin-relecture',
    nom: 'Publication LinkedIn avec relecture humaine',
    declencheur: 'Chaque lundi à 9 h',
    probleme:
      "Les idées de posts dorment dans un tableur faute de temps pour les rédiger. Le workflow prend la première idée, fait écrire un brouillon par Claude à partir des faits que vous fournissez, le range « à relire » et prévient la personne qui relit.",
    noeuds: ['Schedule Trigger', 'Google Sheets (Read)', 'Code', 'HTTP Request (API Anthropic)', 'Google Sheets (Update)', 'Slack'],
    prerequis: ['Une feuille d\'idées (id, idée, faits, statut)', 'Une clé d\'API Anthropic', 'Un espace Slack'],
    lie: { href: '/services/automatisation-n8n', label: 'Agence n8n' },
    erreurs: "Le modèle ne publie rien : la publication reste un geste humain après la relecture. Les faits manquants sont signalés entre crochets plutôt qu'inventés.",
  },
];

export const TEMPLATES_N8N_SOURCES: { name: string; url: string }[] = [
  { name: 'Documentation n8n, exporter et importer des workflows, lue le 7 décembre 2026', url: 'https://docs.n8n.io/workflows/export-import/' },
  { name: 'Documentation n8n, nœud HTTP Request, lue le 7 décembre 2026', url: 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/' },
  { name: 'Documentation n8n, nœud Schedule Trigger, lue le 7 décembre 2026', url: 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/' },
  { name: 'Documentation n8n, nœud Gmail Trigger, lue le 7 décembre 2026', url: 'https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.gmailtrigger/' },
  { name: 'Documentation Anthropic, API Messages, lue le 7 décembre 2026', url: 'https://platform.claude.com/docs/en/api/messages' },
  { name: 'Documentation HubSpot, API des contacts, lue le 7 décembre 2026', url: 'https://developers.hubspot.com/docs/api-reference/crm-contacts-v3/guide' },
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
      `<ol><li>Importez le fichier : dans n8n, menu du workflow, « Import from File », puis choisissez <a href="/templates-n8n/${t.slug}.json" download>${t.slug}.json</a>.</li><li>Rattachez vos identifiants à chaque nœud concerné et remplacez les valeurs d'exemple (feuille, canal, adresse).</li><li>Lancez une exécution manuelle, lisez la sortie de chaque nœud, puis activez le workflow.</li></ol>`,
      `<p><a href="/templates-n8n/${t.slug}.json" download>Télécharger le modèle (${t.slug}.json)</a>. Cas d'usage détaillé : <a href="${t.lie.href}">${t.lie.label}</a>.</p>`,
      `<h4>Gestion des erreurs</h4>`,
      `<p>${t.erreurs} Le principe général, avec le tri des erreurs passagères et bloquantes, est dans <a href="/blog/workflow-erreur-n8n-ia">le workflow d'erreur n8n pour les appels IA</a>.</p>`,
      `<p>Pas le temps de l'adapter ? <a href="/services/automatisation-n8n">On l'installe pour vous</a> sur vos comptes, avec vos données.</p>`,
    ].join(''),
  );
}

export const templatesIntroHtml = fr(
  [
    `<h2>Comment utiliser ces templates n8n</h2>`,
    `<p>Chaque template n8n ci-dessous est un fichier JSON : vous l'importez dans n8n par « Import from File », puis vous rattachez vos propres comptes. Selon la documentation de n8n lue le 7 décembre 2026, l'export contient les noms et identifiants des identifiants utilisés : ces fichiers n'en contiennent aucun, seulement des noms génériques comme « Votre compte Gmail ».</p>`,
    `<h3>Ce qu'il faut savoir avant d'importer</h3>`,
    li([
      "<strong>Ces modèles n'ont pas été exécutés sur vos comptes.</strong> Importez-les, adaptez les identifiants, les noms de colonnes et les consignes, puis lancez une exécution manuelle avant d'activer quoi que ce soit.",
      "Claude est appelé par le nœud HTTP Request vers l'API Messages d'Anthropic, avec une clé d'API que vous créez dans un identifiant n8n de type « Header Auth » (en-tête <code>x-api-key</code>). Aucune clé n'est dans les fichiers.",
      "Le modèle est réglé sur <code>claude-sonnet-5-5</code>, un alias cité par la documentation Anthropic le 7 décembre 2026. Vous pouvez en choisir un autre dans le corps de la requête.",
      "Aucun modèle n'envoie de message tout seul à un client : ils préparent des brouillons ou alertent une personne. Les envois automatiques (veille, rapport, onboarding) vont à des collègues, pas à des clients.",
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
