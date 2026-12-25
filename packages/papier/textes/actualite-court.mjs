// textes/actualite-court.mjs : /blog/claude-design-standalone-fermeture-14-decembre-2026. Importé tel quel par gen/scenes/guide-importe.mjs depuis la page servie, mise à jour le 2026-12-23. Mot pour mot : aucune phrase n'a été écrite.
// Faits, ressource et dates repris à la main le 25/12/2026, d'après la page servie : un nouvel import les effacerait.
// Ce que le modèle remplit seul : affiche et sa place, teinte, corps du titre, durée, date, onglets, ressource du milieu, affiches et raisons de la suite, pages voisines.
// À DÉCIDER · questions : 4 (5 à 7)
// À DÉCIDER · titre de 69 signes : « Ce qu'il faut faire si vous avez encore des projets sur l'ancien site »
// À DÉCIDER · titre de 63 signes : « La liste pour une PME, avant la suppression des anciens projets »
export default {
  page: { modele: 'actualite', route: '/blog/claude-design-standalone-fermeture-14-decembre-2026', title: 'Claude Design : fermeture du site autonome le 14 décembre', ressource: 'guide-achat-claude-pme', theme: 'claude', publie: '2026-11-16', maj: '2026-12-23', affiche: 'claude-design-demenagement' },
  faits: [],
  sections: [
    { id: 'heros',
      h1: 'Claude Design : fermeture du site, pas du produit',
      lede: 'Le site claude.ai/design a fermé le 14 décembre 2026, pas Claude Design. Récupérer ses projets avant leur suppression, ce qui est perdu, la liste pour une PME.' },
    { id: 'reponse', h2: "Fermeture du site : non, Anthropic n'arrête pas Claude Design",
      reponse: "Ce qui a fermé le 14 décembre 2026, c'est le site autonome claude.ai/design, celui où Claude Design est né en avril. L'outil, lui, continue : il vit désormais dans Claude, construit sur les artefacts, et il est disponible sur toutes les offres (Free, Pro, Max, Ultra, Team et Enterprise).",
      corps: [
        { p: "Anthropic l'écrit dans [son centre d'aide](https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude). Pour une PME qui fait ses decks et ses maquettes dans Claude depuis septembre, rien ne change. Pour celle qui a encore des projets sur l'ancien site, il reste un petit déménagement à faire, et il presse : Anthropic supprimera ce qui y est resté, sans annoncer de date." },
        { p: "Les fonctions de l'outil, elles, sont dans notre [guide Claude Design en PME](/ressources/guides/claude-design)." }] },
    { id: 'ce-qui-change', h2: 'Ce qui change exactement',
      corps: [
        { puces: [
            "**Le site autonome a fermé le 14 décembre 2026.** L'adresse claude.ai/design ouvre maintenant Claude. On ne peut plus y ouvrir ses anciens projets, corriger leurs fichiers, ni relire leurs conversations et leurs commentaires.",
            '**Claude Design reste disponible, dans Claude.** Les nouveaux designs, design systems et decks se créent comme des artefacts. On les lance depuis une conversation, depuis la page Artifacts, avec la commande /design dans Claude Code, ou dans les applications mobiles.',
            "**Toutes les offres y ont accès**, Free comprise ; seuls les design systems demandent une offre payante. Design n'a toujours pas de quota à part : il consomme les limites de votre offre."] },
        { p: "Autrement dit, ce n'est pas une suppression mais une intégration. L'outil devient même plus accessible qu'avant : plus besoin d'ouvrir un autre site pour s'en servir." }] },
    { id: 'migrer', h2: "Ce qu'il faut faire si vous avez encore des projets sur l'ancien site",
      corps: [
        { p: "Vos anciens projets s'affichent dans Claude sur le web, sur la page Artifacts (« Your library » sur Free, Pro, Max et Ultra), jusqu'aux 300 plus récents. Le menu « … » de chaque projet propose deux choix." },
        { puces: [
            "**« Move to Claude »** en fait un artefact de Claude. Il s'ouvre page par page, sans le canevas ; pour retoucher une page à la main, il faut « Convert to Artboards », qui compte dans vos limites d'usage. Le déplacement ne s'annule pas.",
            '**« Download project »** donne un fichier .zip, un projet à la fois, sans les conversations ni les commentaires.'] },
        { p: "Les design systems suivent le même chemin et gardent leur propriétaire et leurs partages. Ceux qui sont vides, ou créés à partir d'un thème de départ, ne sont pas repris, même si vous les avez modifiés." },
        { p: "Sur Team et Enterprise, un Owner ou Primary Owner (pas un Admin) peut tout déplacer d'un coup avec « Move everything » : projets, modèles et design systems de toute l'organisation. Prévenez l'équipe avant de cliquer." }] },
    { id: 'ce-qui-se-perd', h2: "Ce qui n'est pas transféré",
      corps: [
        { puces: [
            "**Les conversations** avec Claude sur l'ancien site.",
            '**Les commentaires** sur les projets et les design systems.',
            '**Les liens publics temporaires** : ils ont expiré. Les pages publiées avec « Publish as artifact » sont déjà des artefacts de Claude, et leurs liens marchent toujours.'] },
        { p: "Si une décision de mise en page ou une validation client n'existait que dans un fil de commentaires, elle n'est plus lisible : redemandez-la par écrit. Et si vous aviez envoyé un lien public temporaire à un client ou à un prestataire, envoyez-lui un nouveau lien." }] },
    { id: 'admins', h2: "Le point d'attention pour l'administrateur",
      corps: [
        { p: "Tout repose sur les artefacts. S'ils sont désactivés dans votre organisation, personne ne peut créer de design dans Claude ni déplacer quoi que ce soit. Regardez aussi « Claude Design [standalone] », dans Organization settings, Claude Design : éteint, ce réglage bloque le déplacement et le téléchargement des anciens projets." },
        { p: "D'après Anthropic, les design systems sont activés par défaut sur Team et désactivés par défaut sur Enterprise. Les organisations configurées « HIPAA-ready » peuvent déplacer leurs projets une fois qu'un propriétaire a allumé Artifacts et Design. Enfin, une politique de conservation qui couvre les artefacts peut supprimer un élément déplacé que personne n'ouvre pendant la période." }] },
    { id: 'pme', h2: 'La liste pour une PME, avant la suppression des anciens projets',
      corps: [
        { etapes: [
            "Recenser qui, dans l'équipe, avait des projets sur claude.ai/design.",
            "Vérifier que les artefacts et « Claude Design [standalone] » sont allumés dans les paramètres de l'organisation.",
            'Télécharger en .zip les projets qui comptent, avant de déplacer quoi que ce soit.',
            'Déplacer dans Claude les projets et les design systems que vous utilisez encore.',
            "Redemander par écrit les validations qui n'existaient que dans les commentaires.",
            "Remplacer les liens publics temporaires envoyés à l'extérieur."] },
        { p: "Pour cadrer l'usage de Claude dans toute l'entreprise, offres, réglages et règles, le plan d'ensemble est dans le [guide Claude pour PME](/ressources/guides/claude-pme), et le panorama des produits dans les [fonctionnalités de Claude pour une PME](/ressources/guides/claude-fonctionnalites-pme)." }] },
    { id: 'prochaine-etape', h2: 'Par où commencer chez vous',
      corps: [
        { p: "Pour déployer Claude dans l'équipe avec les bons réglages, artefacts compris, c'est le service [Claude en entreprise](/services/integration-claude). Pour savoir où Claude a sa place dans vos tâches, l'[audit IA gratuit](/audit-ia-pme) dure 45 minutes en visio : vous recevez sous trois jours ouvrés une cartographie écrite et un ou deux chantiers classés." }] },
    { id: 'suites', h2: 'À lire ensuite',
      affiches: [
        { href: '/blog/claude-duet-lancement-21-octobre-2026', titre: "Claude Duet : ce qu'Anthropic a lancé le 21 octobre 2026", raison: 'Claude Duet, lancé par Anthropic le 21 octobre 2026 : ce qui a été annoncé, ce qui a changé le 10 décembre et ce qui manque encore à une PME en France.' },
        { href: '/blog/claude-microsoft-copilot-pme', titre: 'Claude Copilot : ce que ça change en PME', raison: "Claude dans Microsoft Copilot : ce qui a changé en Europe le 9 décembre 2026, les réglages à vérifier, dans l'ordre, et quand prendre Claude en direct." },
        { href: '/blog/claude-sheets-whiteboards-data', titre: "Claude Sheets, Whiteboards et Data, lancés le 10 novembre 2026 : ce qu'une PME règle avant de s'en servir", raison: 'Le tableur et le tableau blanc de Claude sont sortis de bêta : réglages de partage par offre, limites face à Excel, rétention zéro, échéance du 6 janvier.' }] },
    { id: 'questions', h2: 'Questions fréquentes',
      questions: [
        { q: 'Claude Design est-il supprimé ?', r: [
            "Non. Seul le site autonome claude.ai/design a fermé, le 14 décembre 2026. Claude Design continue dans Claude, sous forme d'artefacts : dans une conversation, sur la page Artifacts, avec /design dans Claude Code ou dans les applications mobiles."] },
        { q: 'Que devient claude.ai/design après le 14 décembre 2026 ?', r: [
            "L'adresse ouvre maintenant Claude. Vos anciens projets ne s'y ouvrent plus, et leurs conversations et commentaires ne sont plus lisibles. Les projets et les design systems se récupèrent encore depuis la page Artifacts de Claude, avec « Move to Claude » ou « Download project ». Anthropic supprimera ce qui reste sur l'ancien site, sans annoncer de date."] },
        { q: 'Comment migrer ses design systems vers Claude ?', r: [
            "Depuis la page Artifacts de Claude, dans le menu « … » du design system, avec « Move to Claude ». Sur Team et Enterprise, un propriétaire peut tout déplacer d'un coup avec « Move everything ». Chaque design system garde son propriétaire et ses partages. Ceux qui sont vides, ou créés à partir d'un thème de départ, ne sont pas repris, même modifiés.",
            "L'offre Free n'a pas de design systems dans Claude : il faut les télécharger."] },
        { q: "Claude Design est-il disponible sur l'offre gratuite ?", r: [
            "Oui. D'après Anthropic, Claude Design est disponible sur Free, Pro, Max, Ultra, Team et Enterprise. Il n'a pas de quota séparé : il consomme les limites d'usage de votre offre."] }] },
    { id: 'sources',
      sources: [
        [
          "Centre d'aide Claude, « Move from standalone Claude Design to Claude », lu le 23 décembre 2026",
          'https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude'],
        [
          "Centre d'aide Claude, « Get started with Claude Design », lu le 23 décembre 2026",
          'https://support.claude.com/en/articles/14604416-get-started-with-claude-design']] },
  ],
};
