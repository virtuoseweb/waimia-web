import { entrees, nu, lettres, Lettres, jour, derniere } from '../gen/scenes/bibliotheque.mjs';
import { THEMES } from '../gen/scenes/liste15.mjs';

// Un verdict par comparatif : à quoi il sert, les outils en lice, ce qui décide (dans l'ordre), ce que nous tranchons
const NOM = { prix: 'Le prix', donnees: 'Vos données', equipe: "L'équipe" };
const VERDICTS = {
  'n8n-vs-make': ['Automatiser', 'n8n ou Make', [['equipe', "qui l'entretiendra"], ['prix', 'le volume'], ['donnees', 'vos données']], 'Court et sans technicien, Make. Long, codé ou gardé chez vous, n8n.'],
  'mistral-vs-claude-pme': ['Garder vos données en Europe', 'Mistral AI ou Claude', [['donnees', 'où elles sont hébergées, et si elles entraînent le modèle']], "Mistral si l'hébergement européen prime. Claude si les États-Unis vous vont."],
  'claude-platform-vs-openai-platform': ['Construire votre propre outil', 'Claude Platform ou OpenAI Platform', [['equipe', "ce qu'elle connaît déjà"], ['donnees', 'le lieu de vos données']], "Celle que l'équipe connaît. Pour de l'image ou de la voix, OpenAI."],
  'logiciel-gestion-chantier-btp': ['Suivre des chantiers', 'Six logiciels du bâtiment', [['equipe', 'combien vous êtes']], 'Seul : Tolteck ou Obat. TPE : Batappli ou Obat. PME : Graneet, EBP ou Codial.'],
  'meilleurs-crm-pme': ['Choisir un CRM', 'HubSpot, Pipedrive ou Salesforce', [['equipe', 'combien de commerciaux'], ['donnees', "le lieu d'hébergement"]], 'Pipedrive en petite équipe, HubSpot avec le marketing, Salesforce en grande.'],
  'geo-vs-seo': ['Se faire trouver', 'SEO (Google) ou GEO (assistants IA)', [['prix', 'quoi payer en premier']], 'SEO d\'abord. GEO ensuite, après un relevé de ce que répondent les IA.'],
  'claude-duet-vs-chatgpt-dots': ['Déléguer à un agent permanent', 'Claude Duet ou ChatGPT dots', [['equipe', 'qui y a accès, une personne ou plusieurs']], "ChatGPT dots, en équipe. Claude Duet n'est pas encore ouvert en France."],
  'lovable-vs-developpement-sur-mesure': ['Monter une application', 'Lovable ou sur mesure', [['donnees', 'celles de vrais clients, ou pas encore'], ['equipe', 'qui relit le code']], 'Lovable pour montrer. Un développeur dès que de vraies données y entrent.'],
  'chatgpt-claude-gemini-perplexity-pme': ['Ouvrir un premier assistant', 'ChatGPT, Claude, Gemini ou Perplexity', [['donnees', 'ce que le contrat en dit'], ['equipe', "l'outil où vous travaillez"]], 'Gemini avec Google Workspace, Perplexity pour chercher, sinon les deux autres.'],
  'claude-code-vs-codex-vs-vibe': ['Équiper vos développeurs', 'Claude Code, Codex ou Mistral Vibe', [['prix', "l'abonnement déjà payé"], ['donnees', "l'endroit où part le code"]], "Celui de l'abonnement en place. Vibe si le code doit rester en Europe."],
  'claude-code-vs-cursor': ['Écrire du code', 'Claude Code ou Cursor', [['equipe', 'relire chaque ligne, ou confier la tâche']], 'Cursor pour le travail fin, Claude Code pour déléguer. Les deux se combinent.'],
  'claude-vs-chatgpt-pme': ['Équiper vos bureaux', 'Claude ou ChatGPT', [['equipe', "ce qu'elle a déjà ouvert"], ['donnees', 'vos règles sur les données']], "Celui déjà ouvert. Sinon Claude pour un logiciel à vous, ChatGPT pour l'image."],
  'crm-sur-mesure-vs-crm-du-marche': ['Faire construire son CRM', 'CRM sur mesure ou du marché', [['equipe', 'sa manière de travailler'], ['prix', 'le prix par siège']], 'Celui du marché, avec du sur mesure autour, à trois exceptions près.'],
  'formateur-ia-organisme-freelance-agence': ['Se former', 'Organisme, indépendant ou agence', [['prix', 'qui finance']], "Un organisme Qualiopi si l'OPCO paie. Sinon, une pratique prouvée par écrit."],
  'hermes-agent-vs-openclaw': ['Installer un agent chez vous', 'Hermes Agent ou OpenClaw', [['equipe', 'qui suivra les mises à jour']], "OpenClaw s'il répond sur Teams, Hermes s'il doit apprendre. Sans suivi, aucun."],
};
// Un comparatif publié depuis n'a pas encore son verdict ici : ses outils se lisent dans son titre, sa description dit ce qu'il compare
const enLice = (titre) => { for (const t of nu(titre).split(/\s+[:·]\s+/)) { const l = t.replace(/\s*\([^)]*\)/g, '').split(/\s+(?:vs\.?|ou|contre)\s+|,\s+(?:et\s+)?/i).filter((x) => !/^(?:qui|que|quel|quand|comment|lequel|laquelle|où)/i.test(x)); if (l.length > 1 && l.length < 5 && l.every((x) => x.length < 25)) return l; } return null; };
const verdict = (e) => { const [pour, options, c, tranche] = VERDICTS[e.slug] || [];
  if (c) return { pour, options, tranche, criteres: c.map((x) => x[0]), decide: `${NOM[c[0][0]]} : ${c[0][1]}.${c.length > 1 ? ` Puis ${c.slice(1).map((x) => x[1]).join(' et ')}.` : ''}` };
  const noms = enLice(e.titre); return { pour: THEMES[e.theme][0], options: noms ? noms.join(', ').replace(/, ([^,]+)$/, ' ou $1') : nu(e.bref || e.titre).split(/\s+[:·]\s+/)[0], tranche: nu(e.raison), criteres: [], decide: 'À lire dans le comparatif.', noms }; };
export const COMPARATIFS = entrees('comparatifs').map((e) => ({ ...e, ...verdict(e) }));
const n = COMPARATIFS.length, tous = COMPARATIFS.every((e) => e.criteres.length), claude = COMPARATIFS.filter((e) => /claude/.test(e.slug)).length;
const premier = (c) => COMPARATIFS.filter((e) => e.criteres[0] === c).length;
const lignes = Object.fromEntries(COMPARATIFS.map(({ slug, pour, options, decide, tranche, maj, publie }) => [slug, { pour, options, decide, tranche, revu: jour(maj || publie) }]));

export default {
  page: { modele: 'index-comparatifs', route: '/ressources/comparatifs', requete: 'comparatif ia', title: 'Comparatifs IA : Claude vs ChatGPT, n8n vs Make · Waimia',
    description: "Comparatifs outils IA pour PME\u00a0: Claude vs ChatGPT, n8n vs Make, Zapier. Les critères posés, les écarts documentés, l'arbitrage tranché pour décider.",
    collection: { nom: 'Comparatifs IA · Waimia', dit: 'Comparatifs objectifs pour trancher entre outils, approches et fournisseurs IA.' } },

  sections: [
    { id: 'heros', fond: 'rue, fin du jour', 
      h1: 'Comparatifs IA pour PME : Claude ou ChatGPT, n8n ou Make.',
      lede: "« Ça dépend » n'est pas une réponse. Nous disons de quoi, puis nous tranchons.",
      reponse: "Les comparatifs IA de Waimia disent à une PME quel outil d'intelligence artificielle prendre, selon sa situation. Entre Claude et ChatGPT, restez sur celui que vos équipes ouvrent déjà, avec un abonnement d'équipe. Si vos données doivent rester en Europe, regardez Mistral AI, contrat en main. Prenez Make plutôt que n8n pour des automatisations courtes, sans technicien chez vous.",
      boutons: [[`Voir les ${lettres(n)} verdicts`, '#verdicts'], ['Faire le diagnostic', '/ressources/diagnostics/maturite-ia']],
      mention: "Pas encore d'outil en vue ? Le diagnostic se fait seul : dix questions, un niveau de 1 à 5 et le point à traiter en premier, sans e-mail.",
      annonce: 'Trois duels fréquents, et la question qui les tranche. Ouvrez une ligne pour lire la réponse.',
      entrees: [
        { gauche: 'Claude', trait: 'Celui que votre équipe a déjà ouvert', droite: 'ChatGPT', slug: 'claude-vs-chatgpt-pme' },
        { gauche: 'n8n', trait: "La personne qui l'entretiendra", droite: 'Make', slug: 'n8n-vs-make' },
        { gauche: 'Mistral AI', trait: 'Où vos données sont stockées', droite: 'Claude', slug: 'mistral-vs-claude-pme' },
      ] },

    { id: 'juge', fond: 'papier', 
      h2: "Ces verdicts viennent d'une agence qui installe Claude par défaut",
      texte: `Autant le savoir avant de nous lire. C'est un choix d'outillage, et il peut peser sur un verdict. Claude est en lice dans ${lettres(claude)} de ces ${lettres(n)} choix, et n'en gagne aucun sans condition. Voici de quoi nous contrôler.`,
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
      h2: tous ? `${Lettres(n)} comparatifs IA, et le prix ne passe en premier que ${lettres(premier('prix'))} fois` : `${Lettres(n)} comparatifs IA, et un verdict dans chacun`,
      intro: `${Lettres(premier('equipe'))} fois, l'équipe décide d'abord : qui s'en servira, qui l'entretiendra. Vous débutez ? Commencez par [les quatre assistants](/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme).`,
      filtre: {
        invitation: 'Triez les verdicts selon ce qui compte chez vous',
        criteres: [{ nom: 'Ce qui compte chez vous', choix: [['Le prix', 'criteres=prix'], ['Nos données', 'criteres=donnees'], ["Les gens qui s'en serviront", 'criteres=equipe']] }],
        defaut: `Les ${lettres(n)} verdicts. Les noms ouvrent le comparatif.`,
        compte: ['un verdict où cela compte', 'verdicts où cela compte'],
        toutVoir: `Revoir les ${lettres(n)}`,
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
      signature: `Page signée [Simon Beros](/equipe/simon-beros), mise à jour le ${jour(derniere(COMPARATIFS))}.` },
  ],
};
