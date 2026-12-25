import { entrees, derniere, jour } from '../gen/scenes/bibliotheque.mjs';
import { typo } from '../gen/scenes/liste15.mjs';

// Ce qui casse en premier dans chaque guide, tiré du guide. `borne` : l'étape où le lire
const lignes = {
  'agent-ia-definition': { borne: 'comprendre', casse: 'Dix étapes réussies à 95 % chacune, et la tâche entière rate quatre fois sur dix.' },
  'chatgpt': { borne: 'comprendre', casse: "Une erreur bien rédigée se voit moins, et coûte plus cher." },
  'claude-ia': { borne: 'comprendre', casse: "Vos consignes supposent un contexte que Claude n'a pas." },
  'gemini': { borne: 'comprendre', casse: "Un dossier partagé trop largement, et l'IA de chacun peut le lire." },
  'mistral-ai': { borne: 'comprendre', casse: "Sur un compte individuel, Vibe (ex-Le Chat) apprend de vos échanges tant que vous ne le refusez pas." },
  'claude-cowork': { borne: 'comprendre', casse: 'Sur la plupart des offres, il enchaîne les étapes sans vous demander.' },
  'claude-duet': { borne: 'comprendre', casse: "S'il juge mal une urgence, il vous noie d'alertes, ou se tait." },
  'claude-design': { borne: 'comprendre', casse: "Pas d'historique : une modification remplace la version d'avant." },
  'claude-for-small-business': { borne: 'comprendre', casse: "Ses calculs d'impôt et ses modèles d'embauche suivent le droit américain." },
  'mcp-claude': { borne: 'comprendre', casse: "MCP relie Claude à vos logiciels : un accès trop large, une fuite, et tout est exposé." },
  'chatgpt-dots': { borne: 'comprendre', casse: "Une règle n'empêche rien : c'est une consigne que l'agent essaie de suivre." },
  'nod-n8n': { borne: 'comprendre', casse: "Son contrôle de sécurité peut se tromper. L'éditeur l'écrit lui-même." },
  'hermes-agent': { borne: 'comprendre', casse: "Ouvert à vos clients, chaque message reçu devient une porte d'entrée." },
  'openclaw': { borne: 'comprendre', casse: "La protection qui isole l'agent est éteinte au départ." },
  'mode-agent-chatgpt-agents-claude': { borne: 'comprendre', casse: 'Certains sites bloquent les navigateurs pilotés par une machine.' },
  'llm-rag-dirigeant': { borne: 'comprendre', casse: "Branchée sur vos documents (RAG), l'IA invente moins, mais elle invente encore." },
  'ia-image-entreprise': { borne: 'comprendre', casse: "Une capture d'écran peut effacer la marque qui signale une image générée." },
  'ia-video-entreprise': { borne: 'comprendre', casse: 'Un plan réussi, mais inutilisable, se paie quand même.' },
  'taches-a-automatiser-pme': { borne: 'comprendre', casse: "Un agent choisi parce qu'il fait envie, sur des données en désordre." },
  'automatisation-comptable': { borne: 'comprendre', casse: 'La même facture arrive deux fois, par la plateforme et par e-mail.' },
  'cout-projet-ia-pme': { borne: 'chiffrer', casse: "Un agent qu'il faut relire sans cesse rapporte moins qu'annoncé." },
  'roi-automatisation': { borne: 'chiffrer', casse: 'Deux dossiers compliqués suffisent à fausser une moyenne.' },
  'aides-financement-projet-ia': { borne: 'chiffrer', casse: "Une aide lue sur un portail peut être close, ou réservée à un autre territoire." },
  'financement-formation-ia-opco': { borne: 'chiffrer', casse: "L'OPCO, qui finance vos formations, peut refuser un dossier, même d'un organisme certifié." },
  'accompagnement-ia-pme': { borne: 'chiffrer', casse: "Un contrat signé qui ne dit pas où la mission s'arrête." },
  'choisir-agence-ia-pme': { borne: 'chiffrer', casse: 'Des heures sans plafond, vendues par quelqu\'un qui ne fera pas le travail.' },
  'claude-fonctionnalites-pme': { borne: 'chiffrer', casse: "Une matinée de code peut vider le quota, et l'e-mail de l'après-midi attend." },
  'claude-gratuit': { borne: 'chiffrer', casse: "Ses conditions excluent l'usage professionnel. Un abonnement Pro n'y change rien." },
  'cout-integration-claude-pme': { borne: 'chiffrer', casse: "Exiger un hébergement en Europe change l'architecture, donc la facture." },
  'quel-modele-claude-choisir': { borne: 'chiffrer', casse: "Le jour où un modèle est retiré, ce qui l'appelait ne répond plus." },
  'claude-managed-agents': { borne: 'chiffrer', casse: "Le prix à l'heure rassure, mais l'essentiel de la note vient des jetons." },
  'chatgpt-business': { borne: 'chiffrer', casse: "Sans crédits d'avance, une fonction se bloque une fois l'usage inclus épuisé." },
  'n8n-prix': { borne: 'chiffrer', casse: 'Une vérification toutes les cinq minutes dépasse à elle seule la première offre.' },
  'n8n-auto-heberge-rgpd': { borne: 'chiffrer', casse: 'Le journal garde une copie de chaque e-mail qui passe.' },
  'rpa-ou-agent-ia': { borne: 'chiffrer', casse: 'Un robot de bureau (RPA) clique à votre place. Le bouton bouge, le robot casse.' },
  'second-cerveau-entreprise': { borne: 'chiffrer', casse: "Le tri des documents, facile à oublier, se chiffre en premier." },
  'publicite-chatgpt': { borne: 'chiffrer', casse: "Le budget quotidien est une moyenne : une journée peut coûter jusqu'au double." },
  'audit-geo-pme': { borne: 'chiffrer', casse: "Être cité par les IA, c'est le GEO. Leur robot, autorisé, peut rester bloqué par une autre règle." },
  'cahier-des-charges-site-internet': { borne: 'chiffrer', casse: "Le document s'arrête aux pages et oublie ce qui se passe après le clic." },
  'refonte-logiciel-metier': { borne: 'chiffrer', casse: "Sans le code source, impossible de réécrire à partir de l'existant." },
  'claude-pme': { borne: 'deployer', casse: "Des licences payées pour tous, et pas encore un seul cas qui marche." },
  'claude-desktop': { borne: 'deployer', casse: "Activer la liste d'autorisation supprime les extensions déjà installées." },
  'claude-in-chrome-entreprise': { borne: 'deployer', casse: 'Une consigne cachée dans une page peut passer pour la vôtre.' },
  'claude-skills': { borne: 'deployer', casse: 'Avec une description vague, il se déclenche à tort, ou jamais.' },
  'claude-plugins-entreprise': { borne: 'deployer', casse: 'Un plugin sans responsable se périme en silence.' },
  'claude-rgpd-pme': { borne: 'deployer', casse: "La dispense de registre tombe dès que l'usage devient quotidien." },
  'claude-en-panne': { borne: 'deployer', casse: "La page d'état peut rester au vert en plein incident." },
  'claude-api': { borne: 'deployer', casse: "Vos logiciels appellent Claude (API). Au plafond du mois, il ne leur répond plus." },
  'installer-claude-code': { borne: 'deployer', casse: "L'installation a réussi, mais le terminal ne trouve pas la commande." },
  'claude-code-entreprise': { borne: 'deployer', casse: 'Un changement qui marche sur le poste peut casser une facture ou un export.' },
  'claude-code-mods': { borne: 'deployer', casse: "Un mod s'exécute avec vos droits, sans rien qui l'isole." },
  'chatgpt-navigateur-cloud-entreprise': { borne: 'deployer', casse: "Un site interdit sur le poste reste ouvert dans le navigateur en ligne." },
  'prompt-engineering-pme': { borne: 'deployer', casse: "Une consigne améliorée par l'outil peut faire moins bien que l'originale." },
  'installer-n8n': { borne: 'deployer', casse: 'Sans copie de la clé de chiffrement, les identifiants enregistrés sont perdus.' },
  'tutoriel-make-tri-emails-claude': { borne: 'deployer', casse: 'Une boîte vide coûte un crédit à chaque passage.' },
  'automatisation-factures-fournisseurs-pme': { borne: 'deployer', casse: "L'IA recopie fidèlement un faux IBAN." },
  'devis-automatise': { borne: 'deployer', casse: 'Une règle oubliée donne un mauvais prix.' },
  'exports-erp-assistant-ia': { borne: 'deployer', casse: "Les fichiers de votre logiciel de gestion (ERP) passent par Excel, qui efface les zéros des codes." },
  'agent-sav-architecture': { borne: 'deployer', casse: "« Résolu » n'est défini nulle part, et deux outils le comptent autrement." },
  'rgpd-agents-ia-checklist': { borne: 'deployer', casse: "Personne ne pense à effacer les données à la main : cela se programme." },
  'chatbot-transparence-article-50': { borne: 'deployer', casse: "L'AI Act n'est pas reporté en entier : dire au client qu'il parle à une IA est déjà obligatoire." },
  'mesurer-visibilite-ia-chatgpt': { borne: 'deployer', casse: "D'un mois à l'autre, un écart de deux questions ne veut rien dire." },
  'refonte-site-internet': { borne: 'deployer', casse: "Un contenu qui n'arrive pas bloque tout le reste." },
};
// Un sujet choisi à la main, quand le thème du guide ne suffit pas
const sujets = { 'automatisation-factures-fournisseurs-pme': 'automatisation', 'choisir-agence-ia-pme': 'conseil', 'claude-rgpd-pme': 'conformite', 'chatgpt': 'assistants', 'chatgpt-business': 'assistants', 'gemini': 'assistants', 'mistral-ai': 'assistants', 'ia-image-entreprise': 'assistants', 'ia-video-entreprise': 'assistants', 'prompt-engineering-pme': 'assistants', 'financement-formation-ia-opco': 'conseil', 'devis-automatise': 'automatisation', 'exports-erp-assistant-ia': 'automatisation', 'refonte-logiciel-metier': 'web' };
// Un guide publié depuis n'a pas encore sa ligne : son étape et son sujet se lisent à son adresse et à son titre, sa description dit pourquoi l'ouvrir
const ETAPES = [['chiffrer', /cout|prix|tarif|combien|budget|(?:^|-)roi(?:-|$)|aides?-|financ|devis|choisir|-ou-|comparer|abonnement/], ['deployer', /install|configur|deploy|deploi|tutoriel|checklist|migr|connect|securis|mettre-en-|mise-en-|(?:^|-)api(?:-|$)|-entreprise$|panne|refonte/]];
const VERS = { formation: 'conseil', commercial: 'automatisation', donnees: 'automatisation', applications: 'web' };
const etapeDe = (e) => (ETAPES.find(([, r]) => r.test(e.slug)) || ['comprendre'])[0];
const sujetDe = (e) => sujets[e.slug] || (e.theme === 'claude' && !/claude/.test(e.slug) ? 'assistants' : VERS[e.theme] || e.theme);
export const GUIDES = entrees('guides').map((e) => { const l = lignes[e.slug]; return { ...e, borne: l?.borne || etapeDe(e), sujet: sujetDe(e), raison: l ? typo(l.casse) : e.raison, ligne: !!l }; });
const n = GUIDES.length, tous = GUIDES.every((e) => e.ligne), minutes = entrees('article').map((e) => e.minutes).filter(Boolean).sort((x, z) => x - z);

export default {
  page: { modele: 'index-guides', route: '/ressources/guides', requete: 'guides pratiques ia pme', title: 'Guides pratiques IA pour PME\u00a0: Claude, agents, n8n',
    description: "Guides pratiques IA pour PME\u00a0: Claude, agents, n8n, coûts, RGPD et AI Act. Des étapes concrètes, des chiffres sourcés et les pièges à éviter.",
    collection: { nom: 'Guides pratiques IA pour PME · Waimia', dit: "Guides pratiques pour comprendre, chiffrer et déployer l'IA en PME\u00a0: Claude, agents, automatisation, conformité." } },

  sections: [
    { id: 'heros', fond: 'bleu, nuit', 
      h1: 'Guides pratiques IA pour PME.',
      lede: 'Un guide dit quoi faire. Les nôtres disent aussi ce qui casse en premier.',
      reponse: `Les guides pratiques IA de Waimia aident une PME à comprendre l'intelligence artificielle, à la chiffrer, puis à la mettre en place. Les ${n}, gratuits et sans e-mail, sont rangés selon l'endroit où vous en êtes. Pour commencer, prenez les [tâches à automatiser](/ressources/guides/taches-a-automatiser-pme), puis le [coût d'un projet IA](/ressources/guides/cout-projet-ia-pme).`,
      boutons: [[`Trier les ${n} guides`, '#liste'], ['Faire le diagnostic', '/ressources/diagnostics/maturite-ia']],
      mention: 'Vous ne savez pas où vous en êtes ? Dix questions, un niveau de 1 à 5 et le point à traiter en premier, sans e-mail.',
      annonce: 'Un exemple, les agents IA : le même sujet, un guide par étape.',
      bornes: [
        { t: 'Comprendre', p: 'Tout le monde en parle. Est-ce pour vous ?', slug: 'agent-ia-definition' },
        { t: 'Chiffrer', p: 'Combien coûte-t-il quand il tourne tous les jours ?', slug: 'claude-managed-agents' },
        { t: 'Déployer', p: "C'est décidé. Comment le mettre en route ?", slug: 'agent-sav-architecture' },
      ] },

    { id: 'casse', fond: 'papier', 
      h2: "Ce qui casse en premier, et l'endroit où regarder",
      intro: "Un abonnement payé pour personne, une surveillance oubliée du devis : six phrases de nos guides, citées mot pour mot.",
      citations: [
        { ou: 'Dans le devis : qui surveillera ensuite ?', q: '« La supervision est le poste que les devis oublient »', guide: "[Coût d'un projet IA](/ressources/guides/cout-projet-ia-pme)" },
        { ou: 'Dans le calcul du gain', q: "« Tout tient aux exceptions, ces factures que l'outil lit mal et qu'une personne reprend. »", guide: '[Factures fournisseurs](/ressources/guides/automatisation-factures-fournisseurs-pme)' },
        { ou: 'Des mois plus tard', q: '« Le tri se dégrade en silence quand les catégories changent. »', guide: '[Trier ses e-mails avec Make et Claude](/ressources/guides/tutoriel-make-tri-emails-claude)' },
        { ou: "Sur l'abonnement d'équipe que personne n'ouvre", q: "« Un outil que personne ne maîtrise reste sur l'étagère. »", guide: '[Déployer Claude dans une PME](/ressources/guides/claude-pme)' },
        { ou: "Combien de temps l'agent garde les conversations", q: "« C'est un oubli facile, parce que ces traces naissent sans que personne les ait décidées. »", guide: '[RGPD et agents IA](/ressources/guides/rgpd-agents-ia-checklist)' },
        { ou: 'Le nouveau site, encore caché à Google', q: "« L'oubli le plus bête : laisser en ligne le réglage qui interdit au moteur de lire le site, posé pendant les essais. »", guide: '[Refonte de site internet](/ressources/guides/refonte-site-internet)' },
      ] },

    { id: 'six', fond: 'clair', 
      h2: "Si vous n'en lisez qu'un, prenez-le parmi ces six guides",
      choisis: [
        { slug: 'taches-a-automatiser-pme', pour: 'Vous hésitez entre plusieurs tâches', raison: 'La plus pénible fait souvent un mauvais départ. Cinq critères disent laquelle passe devant.' },
        { slug: 'cout-projet-ia-pme', pour: 'Vous devez annoncer un budget', raison: 'Deux postes ont un prix public. Tout le reste se compte en heures.' },
        { slug: 'aides-financement-projet-ia', pour: 'Vous comptez sur une subvention', raison: 'Ce qui existe, ce qui se rembourse, et ce qui ne vous concerne pas.' },
        { slug: 'automatisation-factures-fournisseurs-pme', pour: 'Vous recopiez les factures de vos fournisseurs', raison: "Ce que la machine peut lire seule, et ce qu'il faut vérifier avant de payer." },
        { slug: 'claude-pme', pour: 'Vous ouvrez Claude à votre équipe', raison: 'Une tâche de la semaine, une règle écrite. Comptez environ 90 jours.' },
        { slug: 'claude-in-chrome-entreprise', pour: "Quelqu'un a installé Claude dans son navigateur", raison: 'Il lit, clique et navigue à votre place. Choisissez les sites avant.' },
      ] },

    { id: 'liste', fond: 'papier', 
      h2: `${n} guides pratiques d'IA pour PME, et ce qui casse ${tous ? 'dans chacun' : 'en premier'}`,
      intro: `${tous ? 'Sous chaque titre, un endroit où ça coince, tiré du guide lui-même.' : 'Sous chaque titre, un endroit où ça coince, tiré du guide lui-même, ou ce que le guide contient quand il vient de paraître.'} Comptez dix à vingt minutes de lecture par guide.`,
      filtre: {
        invitation: 'Où en êtes-vous ? Triez les guides',
        criteres: [
          { nom: 'Votre étape', choix: [
            ["J'en entends parler, je veux savoir si c'est pour nous", 'borne=comprendre'],
            ['Je dois annoncer un montant, ou choisir une offre', 'borne=chiffrer'],
            ["C'est décidé, il faut s'y mettre", 'borne=deployer'],
          ] },
          { nom: 'Le sujet', choix: [
            ['Claude', 'sujet=claude'],
            ["ChatGPT, Gemini, Mistral, l'image, la vidéo", 'sujet=assistants'],
            ['Un agent qui agit seul', 'sujet=agents'],
            ['Une tâche à automatiser', 'sujet=automatisation'],
            ['Le budget, les aides, le prestataire', 'sujet=conseil'],
            ["Le RGPD et l'AI Act", 'sujet=conformite'],
            ['Être trouvé par ChatGPT et Google', 'sujet=acquisition'],
            ['Un site ou un logiciel à refaire', 'sujet=web'],
          ] },
        ],
        defaut: 'Les guides par étape. Dans chacune, le dernier relu en premier.',
        compte: ['un guide', 'guides'],
        vide: 'Aucun guide sur ce sujet à cette étape. Gardez le sujet, retirez l’étape : ceux qui en parlent s\'affichent tous.',
        toutVoir: 'Revoir les guides',
      },
      doute: 'Entre deux étapes, prenez la première.',
      raccourcis: {
        t: 'Vous arrivez avec une question ? Allez droit à la page.',
        l: [
          ['Comment utiliser Claude ?', '[Claude IA, le guide complet](/ressources/guides/claude-ia)'],
          ['Combien coûte Claude ?', '[Les prix de Claude pour une PME](/ressources/guides/claude-fonctionnalites-pme)'],
          ['Comment installer n8n ?', '[n8n sur votre serveur, ou dans le cloud](/ressources/guides/n8n-auto-heberge-rgpd), pour relier vos logiciels'],
          ["Comment intégrer l'IA dans une entreprise ?", "[Les formes d'accompagnement](/ressources/guides/accompagnement-ia-pme)"],
          ['ChatGPT au bureau, est-ce réglementé ?', "[L'AI Act pour une PME](/blog/ai-act-pme-utilisatrice-ia)"],
        ],
      } },

    { id: 'absent', fond: 'pâle', 
      h2: "Sans guide sur votre sujet, prenez celui d'à côté",
      cas: [
        { t: 'Votre outil manque', p: "Lisez le guide d'un outil voisin. Les boutons changent, mais vous y retrouverez les mêmes pannes : un accès trop large, une règle oubliée, personne pour surveiller." },
        { t: 'Votre métier manque', p: "Un guide part d'une tâche, et la même tâche se retrouve d'un métier à l'autre. Pour partir du service qui souffre, ouvrez les [cas d'usage](/cas-usages)." },
        { t: 'Votre question tient en une phrase', p: `Un article suffira : ${minutes[0]} à ${minutes.at(-1)} minutes de lecture, [sur le blog](/blog).` },
      ],
      fin: 'Sinon, racontez à Simon ce qui vous bloque.',
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: "Appel gratuit de 15 minutes. Vous repartez avec le guide à ouvrir, et ce qu'il faut y chercher." },

    { id: 'faire', fond: 'papier', 
      h2: 'Le guide est lu, il vous manque des bras',
      lignes: [
        { t: 'La tâche est choisie, mais qui s’en charge ?', p: "Notre [agence d'automatisation IA](/services/systemes-operationnels-ia) la construit, avec une alerte le jour où ça casse." },
        { t: "Claude est ouvert, chacun s'en sert dans son coin", p: 'Nous pouvons [intégrer Claude](/services/integration-claude) : la bonne offre, des consignes partagées, une charte.' },
        { t: 'Il vous faut un agent, et de quoi le surveiller', p: "Nous construisons des [agents IA pour PME](/services/agents-ia), un par mission. Chaque action s'écrit dans un journal." },
      ],
      fin: "Pour savoir lequel des trois, l'[audit IA gratuit de 45 minutes](/audit-ia-pme) part de vos tâches réelles et finit par un document écrit." },

    { id: 'cloture', fond: 'bleu, nuit', 
      h2: 'Si aucune étape ne vous ressemble, faites le diagnostic',
      texte: "Au niveau 1, il vous dira de ne pas lancer de projet, et d'écrire d'abord vos tâches. Restez alors à la première étape.",
      boutons: [['Faire le diagnostic', '/ressources/diagnostics/maturite-ia']],
      signature: `Chaque guide est daté et relu, et les chiffres cités portent leur source. Page signée [Simon Beros](/equipe/simon-beros), mise à jour le ${jour(derniere(GUIDES))}.` },
  ],
};
