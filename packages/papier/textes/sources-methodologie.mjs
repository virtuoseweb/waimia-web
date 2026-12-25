// La dernière révision : affichée sous le titre, et donnée aux moteurs par la route
const REVISE = '2026-12-24', enClair = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default {
  page: { modele: 'sources-methodologie', route: '/sources-methodologie', requete: '', title: "Sources et méthodologie\u00a0: d'où viennent nos chiffres", description: 'Comment Waimia source ses affirmations\u00a0: cas clients first-party, données marché depuis des sources tierces nommées et datées, zéro chiffre fabriqué.', revise: REVISE },

  sections: [
    { id: 'heros', fond: 'papier, bleu, plein jour', 
      fil: [['Accueil', '/'], ['Sources et méthodologie']],
      h1: 'Sources et méthodologie.',
      reponse: "Un résultat chiffré publié par Waimia est mesuré, estimé ou repris d'une source publique. Mesuré, il porte son outil et sa date. Estimé, il le dit. Repris, il renvoie à sa source. Et quand rien n'a été relevé, la fiche du client l'écrit.",
      revision: `Dernière révision le ${enClair(REVISE)}.`,
      sommaire: [['Les six étiquettes', '#etiquettes'], ['Suivre un chiffre', '#suivre'], ['Les sources les plus citées', '#etudes'], ['Signaler une erreur', '#erreur']] },

    { id: 'etiquettes', ancres: ['familles'], fond: 'clair', 
      h2: 'Six étiquettes, et ce que chacune ne dit pas',
      intro: "Elles se lisent à côté d'un chiffre, ou en tête d'un projet.",
      libelles: { dit: 'Elle dit', tait: 'Elle ne dit pas' },
      choix: [
        { t: 'Mesuré', marque: 'Sur un chiffre', dit: "L'outil et la date du relevé sont à côté.", tait: "Que le chiffre tient encore, ni qu'il vaut pour vous.", ou: "Exemple : le site d'[Amploi](/cas-clients/amploi)." },
        { t: 'Notre estimation', marque: 'Sur un chiffre', dit: "Nous avons évalué ce gain nous-mêmes.", tait: "Que les heures ont été comptées, ni que vous en gagnerez autant.", ou: 'Exemple : le tableau des clients du [manifeste](/manifesto).' },
        { t: 'Projet réalisé', marque: 'Waimia', dit: "Nous avons livré ce travail à un client nommé.", tait: "Que tout y est mesuré.", ou: 'Exemples : [nos cas clients](/cas-clients).' },
        { t: 'Projet en cours', marque: 'Waimia', dit: "Le client est nommé, le travail a commencé.", tait: "Que l'outil est terminé.", ou: "Exemple : [Brow.X Professionnel](/cas-clients/brow-x-professionnel) teste son outil en conditions réelles, et nous le corrigeons encore." },
        { t: 'Projet interne', marque: 'Waimia', dit: "Nous l'avons construit pour nous-mêmes.", tait: "Qu'un client en a tiré un résultat.", ou: 'Exemple : [Waimia OS](/cas-clients/waimia-os).' },
        { t: 'Cas documenté, non réalisé par Waimia', marque: '', dit: "Une autre entreprise l'a mené. Sa source et notre date de lecture sont dessous.", tait: "Que nous avons vérifié le chiffre annoncé.", ou: 'Exemples : [service client](/cas-usages/support-sav), [cabinets comptables](/secteurs/comptabilite).' }] },

    { id: 'suivre', fond: 'papier', 
      h2: "Un chiffre suivi jusqu'au bout : 100 sur 100 chez Amploi",
      intro: "[Amploi](/cas-clients/amploi) aide les entreprises sur leurs obligations RH. Google a noté son site.",
      etapes: [
        ["L'outil", 'PageSpeed Insights, de Google. Vitesse, accessibilité, bonnes pratiques, référencement : quatre fois 100.'],
        ['La date', 'Le 5 octobre 2026. Depuis, la note a pu bouger.'],
        ['La page', "L'accueil, sur téléphone et sur ordinateur. Rien sur les autres pages du site."],
        ['Qui mesure', "Les serveurs de Google, pas nous. Leur rapport n'est plus en ligne : [relancez le test](https://pagespeed.web.dev/) sur amploi.fr."],
        ['Ce que 100 ne dit pas', "Que chaque visiteur attend aussi peu. Le test imite un téléphone de milieu de gamme ([aide de Google](https://developers.google.com/speed/docs/insights/v5/about?hl=fr), lue le 24 décembre 2026)."],
        ["Ce qui n'est pas mesuré", "Les demandes que le site apporte. Les douze heures de publication ramenées à une sont une estimation : aucun rapport à ouvrir."]] },

    { id: 'etudes', ancres: ['sources'], fond: 'clair', 
      h2: 'Trois de nos cinq sources les plus citées parlent de leur propre produit',
      intro: "Un éditeur ne dira pas si son produit vous convient. Une autorité explique la règle, sans voir votre cas.",
      table: { legende: 'Compte du 24 décembre 2026, sur nos 373 pages.', tetes: ['Source, et nos pages qui la citent', 'Ce que nous y prenons', "Où elle s'arrête", 'Page relue le 24 décembre 2026'], lignes: [
        ['Anthropic, 131 pages', 'Les prix et les règles de Claude, son assistant', 'Elle vend Claude, et change ses prix quand elle veut', '[Offres et prix de Claude](https://claude.com/pricing)'],
        ['OpenAI, 74 pages', 'Les prix et les limites de ChatGPT', "Elle vend ChatGPT, et ses limites d'usage sont des estimations", '[Usages inclus dans ChatGPT](https://learn.chatgpt.com/docs/pricing)'],
        ['CNIL, 48 pages', 'Les précautions avant de confier des données à une IA', 'De « premières réponses », écrites en juillet 2024', "[Questions-réponses sur l'IA générative](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)"],
        ['Google, 38 pages', "Comment entrer dans son moteur et ses réponses d'IA", "Suivre tous ses conseils n'assure pas d'y figurer", "[Se préparer aux réponses d'IA de Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)"],
        ['Commission européenne, 34 pages', "Les obligations de l'AI Act, le règlement européen sur l'IA", "Ses résumés n'ont pas de valeur juridique, écrit-elle", "[L'article 50, sur la transparence](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50)"],
      ] },
      note: "Toute autre étude est citée là où vous l'avez lue. Celle de l'Afnic, sur la page [Maintenance de site](/services/maintenance-growth), date de 2025 : 61 % des TPE et PME ne surveillent pas, ou pas vraiment, leurs actions d'acquisition et de fidélisation sur internet ([l'étude, en\u00a0PDF](https://www.afnic.fr/wp-media/uploads/2026/02/Etude-Afnic-Reussir-Avec-le-Web-2025.pdf))." },

    { id: 'regles', ancres: ['engagement'], fond: 'papier', 
      h2: 'Un chiffre mesuré porte son outil et sa date. Une estimation le dit.',
      regles: [
        "Une étude de marché n'est pas présentée comme notre résultat.",
        'Une source se cite avec sa date de lecture.'],
      releve: 'Relevé en 2026',
      exemple: "Les chiffres de [Balzeo](/cas-clients/balzeo), [Desangles Peinture](/cas-clients/desangles-peinture) et [Les Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier) datent de 2026 : Google PageSpeed pour Balzeo, WooCommerce Analytics pour Les Carnets. À la question « Y a-t-il des résultats chiffrés ? », la fiche d'[Inbound Value](/cas-clients/inbound-value) répond « Pas à ce stade »." },

    { id: 'erreur', fond: 'clair', 
      h2: 'Un chiffre vous paraît faux ? Dites-le-nous',
      texte: [
        "Écrivez à contact@virtuoseweb.fr, avec l'adresse de la page et le chiffre. Réponse sous 24 heures ouvrées. S'il faut corriger, la page change, et sa date aussi."],
      signature: "[Simon Beros](/equipe/simon-beros), ingénieur en systèmes IA, signe les articles et répond des chiffres. Éditeur : [mentions légales](/mentions-legales)." },
  ],
};
