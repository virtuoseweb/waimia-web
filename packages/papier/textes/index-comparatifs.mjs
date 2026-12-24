import cat from '../donnees/catalogue.json' with { type: 'json' };
const duels = cat.filter((e) => e.genre === 'comparatifs' && !e.noindex);
const jour = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const L = (n) => ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'][n] || String(n);
const M = (n) => L(n)[0].toUpperCase() + L(n).slice(1);

const NOM = { prix: 'Le prix', donnees: 'Vos données', equipe: "L'équipe" };
const lignes = {}, v = (slug, pour, options, c, tranche) => { lignes[slug] = { pour, options, decide: `${NOM[c[0][0]]} : ${c[0][1]}.${c.length > 1 ? ` Puis ${c.slice(1).map((x) => x[1]).join(' et ')}.` : ''}`, tranche, revu: jour(duels.find((e) => e.slug === slug).maj), source: { criteres: c.map((x) => x[0]) } }; };
v('n8n-vs-make', 'Automatiser', 'n8n ou Make', [['equipe', "qui l'entretiendra"], ['prix', 'le volume'], ['donnees', 'vos données']], 'Court et sans technicien, Make. Long, codé ou gardé chez vous, n8n.');
v('mistral-vs-claude-pme', 'Garder vos données en Europe', 'Mistral AI ou Claude', [['donnees', 'où elles sont hébergées, et si elles entraînent le modèle']], "Mistral si l'hébergement européen prime. Claude si les États-Unis vous vont.");
v('claude-platform-vs-openai-platform', 'Construire votre propre outil', 'Claude Platform ou OpenAI Platform', [['equipe', "ce qu'elle connaît déjà"], ['donnees', 'le lieu de vos données']], "Celle que l'équipe connaît. Pour de l'image ou de la voix, OpenAI.");
v('logiciel-gestion-chantier-btp', 'Suivre des chantiers', 'Six logiciels du bâtiment', [['equipe', 'combien vous êtes']], 'Seul : Tolteck ou Obat. TPE : Batappli ou Obat. PME : Graneet, EBP ou Codial.');
v('meilleurs-crm-pme', 'Choisir un CRM', 'HubSpot, Pipedrive ou Salesforce', [['equipe', 'combien de commerciaux'], ['donnees', "le lieu d'hébergement"]], 'Pipedrive en petite équipe, HubSpot avec le marketing, Salesforce en grande.');
v('geo-vs-seo', 'Se faire trouver', 'SEO (Google) ou GEO (assistants IA)', [['prix', 'quoi payer en premier']], 'SEO d\'abord. GEO ensuite, après un relevé de ce que répondent les IA.');
v('claude-duet-vs-chatgpt-dots', 'Déléguer à un agent permanent', 'Claude Duet ou ChatGPT dots', [['equipe', 'qui y a accès, une personne ou plusieurs']], "ChatGPT dots, en équipe. Claude Duet n'est pas encore ouvert en France.");
v('lovable-vs-developpement-sur-mesure', 'Monter une application', 'Lovable ou sur mesure', [['donnees', 'celles de vrais clients, ou pas encore'], ['equipe', 'qui relit le code']], 'Lovable pour montrer. Un développeur dès que de vraies données y entrent.');
v('chatgpt-claude-gemini-perplexity-pme', 'Ouvrir un premier assistant', 'ChatGPT, Claude, Gemini ou Perplexity', [['donnees', 'ce que le contrat en dit'], ['equipe', "l'outil où vous travaillez"]], 'Gemini avec Google Workspace, Perplexity pour chercher, sinon les deux autres.');
v('claude-code-vs-codex-vs-vibe', 'Équiper vos développeurs', 'Claude Code, Codex ou Mistral Vibe', [['prix', "l'abonnement déjà payé"], ['donnees', "l'endroit où part le code"]], "Celui de l'abonnement en place. Vibe si le code doit rester en Europe.");
v('claude-code-vs-cursor', 'Écrire du code', 'Claude Code ou Cursor', [['equipe', 'relire chaque ligne, ou confier la tâche']], 'Cursor pour le travail fin, Claude Code pour déléguer. Les deux se combinent.');
v('claude-vs-chatgpt-pme', 'Équiper vos bureaux', 'Claude ou ChatGPT', [['equipe', "ce qu'elle a déjà ouvert"], ['donnees', 'vos règles sur les données']], "Celui déjà ouvert. Sinon Claude pour un logiciel à vous, ChatGPT pour l'image.");
v('crm-sur-mesure-vs-crm-du-marche', 'Faire construire son CRM', 'CRM sur mesure ou du marché', [['equipe', 'sa manière de travailler'], ['prix', 'le prix par siège']], 'Celui du marché, avec du sur mesure autour, à trois exceptions près.');
v('formateur-ia-organisme-freelance-agence', 'Se former', 'Organisme, indépendant ou agence', [['prix', 'qui finance']], "Un organisme Qualiopi si l'OPCO paie. Sinon, une pratique prouvée par écrit.");
v('hermes-agent-vs-openclaw', 'Installer un agent chez vous', 'Hermes Agent ou OpenClaw', [['equipe', 'qui suivra les mises à jour']], "OpenClaw s'il répond sur Teams, Hermes s'il doit apprendre. Sans suivi, aucun.");
const premier = (c) => duels.filter((e) => lignes[e.slug]?.source.criteres[0] === c).length;
const claude = duels.filter((e) => /claude/.test(e.slug)).length;

export default {
  page: { modele: 'index-comparatifs', route: '/ressources/comparatifs', requete: 'comparatif ia', title: 'Comparatifs IA : Claude vs ChatGPT, n8n vs Make · Waimia' },


  sections: [
    { id: 'heros', fond: 'rue, fin du jour', 
      h1: 'Comparatifs IA pour PME : Claude ou ChatGPT, n8n ou Make.',
      lede: "« Ça dépend » n'est pas une réponse. Nous disons de quoi, puis nous tranchons.",
      reponse: "Les comparatifs IA de Waimia disent à une PME quel outil d'intelligence artificielle prendre, selon sa situation. Entre Claude et ChatGPT, restez sur celui que vos équipes ouvrent déjà, avec un abonnement d'équipe. Si vos données doivent rester en Europe, regardez Mistral AI, contrat en main. Prenez Make plutôt que n8n pour des automatisations courtes, sans technicien chez vous.",
      boutons: [[`Voir les ${L(duels.length)} verdicts`, '#verdicts'], ['Faire le diagnostic', '/ressources/diagnostics/maturite-ia']],
      mention: "Pas encore d'outil en vue ? Le diagnostic se fait seul : dix questions, un niveau de 1 à 5 et le point à traiter en premier, sans e-mail.",
      annonce: 'Trois duels fréquents, et la question qui les tranche. Ouvrez une ligne pour lire la réponse.',
      entrees: [
        { gauche: 'Claude', trait: 'Celui que votre équipe a déjà ouvert', droite: 'ChatGPT', slug: 'claude-vs-chatgpt-pme' },
        { gauche: 'n8n', trait: "La personne qui l'entretiendra", droite: 'Make', slug: 'n8n-vs-make' },
        { gauche: 'Mistral AI', trait: 'Où vos données sont stockées', droite: 'Claude', slug: 'mistral-vs-claude-pme' },
      ] },

    { id: 'juge', fond: 'papier', 
      h2: "Ces verdicts viennent d'une agence qui installe Claude par défaut",
      texte: `Autant le savoir avant de nous lire. C'est un choix d'outillage, et il peut peser sur un verdict. Claude est en lice dans ${L(claude)} de ces ${L(duels.length)} choix, et n'en gagne aucun sans condition. Voici de quoi nous contrôler.`,
      points: [
        { t: 'Les prix', p: "Ils sont dans chaque comparatif, pris sur la page de l'éditeur, avec leur date. Recopiés ici, ils se périmeraient." },
        { t: 'Vos données', p: "Nous citons ce que l'éditeur s'engage à en faire. Cela pèse souvent plus que le tarif." },
        { t: "L'autre camp", p: "Quand il convient mieux, nous l'écrivons. « Si vos équipes sont dans Google Workspace, Gemini est déjà dans la suite : je n'ajouterais pas un second contrat. »" },
      ],
      signature: 'Verdicts rendus par Simon Beros.' },

    { id: 'six', fond: 'clair', 
      h2: "Vous hésitez sur autre chose : six comparatifs à ouvrir d'abord",
      choisis: [
        { slug: 'chatgpt-claude-gemini-perplexity-pme', pour: 'Vous partez de zéro', raison: "Gemini si vous êtes sur Google Workspace, Perplexity pour chercher avec des sources. Sinon, ChatGPT ou Claude." },
        { slug: 'claude-duet-vs-chatgpt-dots', pour: 'Vous voulez un agent allumé en permanence', raison: "Il travaille entre deux conversations. Seuls les dots de ChatGPT sont ouverts en France : ne leur confiez rien de critique pour l'instant." },
        { slug: 'logiciel-gestion-chantier-btp', pour: 'Vos chantiers se suivent sur papier', raison: 'Seul, Tolteck ou Obat. De 5 à 20 personnes, Batappli ou Obat. Plusieurs chantiers à la fois, Graneet, EBP ou Codial.' },
        { slug: 'crm-sur-mesure-vs-crm-du-marche', pour: 'On vous propose un fichier clients (CRM) fait pour vous', raison: "Refusez, à trois exceptions près, dont un métier qui n'entre pas dans une fiche client. Ailleurs, vous paieriez ce qu'un éditeur entretient déjà." },
        { slug: 'lovable-vs-developpement-sur-mesure', pour: 'Vous avez monté une application sans développeur', raison: "Gardez-la pour montrer et tester. Dès que de vrais clients y entrent, un développeur doit relire le code." },
        { slug: 'geo-vs-seo', pour: 'Vous voulez être cité par ChatGPT', raison: "Payez d'abord des pages que Google trouve (SEO). Le travail sur les assistants (GEO) attend un relevé de leurs réponses." },
      ] },

    { id: 'verdicts', fond: 'papier', 
      source: { liste: 'donnees/catalogue.json, genre comparatifs', ordre: 'maj décroissante', date: 'champ maj du catalogue, pas la date de publication', lien: 'les noms ouvrent le comparatif' },
      h2: `${M(duels.length)} comparatifs IA, et le prix ne passe en premier que ${L(premier('prix'))} fois`,
      intro: `${M(premier('equipe'))} fois, l'équipe décide d'abord : qui s'en servira, qui l'entretiendra. Vous débutez ? Commencez par [les quatre assistants](/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme).`,
      filtre: {
        invitation: 'Triez les verdicts selon ce qui compte chez vous',
        criteres: [{ nom: 'Ce qui compte chez vous', choix: [['Le prix', 'criteres=prix'], ['Nos données', 'criteres=donnees'], ["Les gens qui s'en serviront", 'criteres=equipe']] }],
        defaut: `Les ${L(duels.length)} verdicts, le dernier relu en haut. Les noms ouvrent le comparatif.`,
        compte: ['un verdict où cela compte', 'verdicts où cela compte'],
        toutVoir: `Revoir les ${L(duels.length)}`,
      },
      tetes: ['Le choix', "Ce qui décide, dans l'ordre", 'Notre verdict', 'Revu le'],
      lignes },

    { id: 'attendre', fond: 'rue, nuit', 
      h2: "Trois verdicts qui vous disent d'attendre",
      etiquette: 'En attendant',
      citations: [
        { sur: 'Les agents à installer chez vous', q: '« Si personne chez vous ne peut les exploiter chaque mois, je déconseille les deux. »', ou: '[Hermes Agent ou OpenClaw](/ressources/comparatifs/hermes-agent-vs-openclaw)', conseil: 'Regardez plutôt un agent tenu par son éditeur, ou fait pour vous.' },
        { sur: 'Les outils qui écrivent du code', q: "« Personne dans l'entreprise ne relit de code : aucun des trois. »", ou: '[Claude Code, Codex ou Mistral Vibe](/ressources/comparatifs/claude-code-vs-codex-vs-vibe)', conseil: 'Ils font gagner du temps à un développeur, ils ne le remplacent pas. Trouvez le vôtre avant de vous abonner.' },
        { sur: 'Les CRM', q: '« Aucun des trois ne répare un processus que vous ne savez pas écrire en une page. »', ou: '[Meilleur CRM pour PME](/ressources/comparatifs/meilleurs-crm-pme)', conseil: 'Écrivez cette page avec ceux qui vendent.' },
      ] },

    { id: 'absent', fond: 'papier', 
      h2: "Pour tout autre choix, essayez sur dix cas réels",
      etapes: [
        { t: 'Lisez le contrat avant le prix', p: 'Où vont vos données, et servent-elles à entraîner un modèle ?' },
        { t: 'Sortez dix cas de la semaine passée', p: 'Les pénibles compris : une démonstration les montre rarement. Retirez les noms.' },
        { t: 'Passez-les dans les deux outils', p: "Avec les personnes qui s'en serviront. Comptez les ratés de chacun." },
      ],
      agences: 'Vous comparez plutôt des prestataires ? Nos dix critères pour [choisir une agence IA](/ressources/guides/choisir-agence-ia-pme) valent pour nous aussi.',
      fin: 'Encore à égalité ? Dites les deux noms à Simon.',
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: 'Appel gratuit de 15 minutes. Vous repartez avec un nom, ou avec le test qui en donnera un.' },

    { id: 'choisi', fond: 'pâle', 
      h2: "Une fois l'outil choisi, voici ce que nous faisons avec",
      lignes: [
        { t: 'Claude', p: 'Nous pouvons [intégrer Claude à vos outils](/services/integration-claude), avec des consignes partagées et un référent formé chez vous.' },
        { t: 'ChatGPT ou Mistral AI', p: 'Nous intégrons aussi [ChatGPT à vos logiciels](/services/integration-chatgpt-openai), et [Mistral AI](/services/integration-mistral-ai) une fois son contrat lu.' },
        { t: 'n8n ou Make', p: 'Notre [agence n8n](/services/automatisation-n8n) installe et surveille vos automatisations. Une [automatisation Make](/services/automatisation-make) reste lisible par votre équipe. Sur nos comptes, ou à votre nom au même prix.' },
        { t: 'Un CRM', p: "HubSpot, Pipedrive ou Salesforce : nous [branchons votre CRM](/services/crm-scoring-routing) pour qu'il crée la fiche et la donne au bon commercial." },
      ] },

    { id: 'cloture', fond: 'rue, nuit', 
      h2: "L'outil est choisi. Quelle tâche lui confier d'abord ?",
      texte: "L'audit gratuit part de vos journées : 45 minutes en visio sur ce qui revient chaque semaine. Vous recevez par écrit la tâche à confier en premier, et vous savez si l'outil choisi suffit.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      signature: 'Page signée [Simon Beros](/equipe/simon-beros), mise à jour le 24 décembre 2026.' },
  ],
};
