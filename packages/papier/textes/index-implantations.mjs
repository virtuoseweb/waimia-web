// index-implantations.mjs : la page /implantations. Elle montre toutes les villes que le site sert : une page de ville publiée sans ligne ici
// prend la sienne dans son contenu, et rejoint la carte quand ses coordonnées sont écrites (gen/scenes/index-implantations-carte.mjs, LIEU).
import LISTE from '../donnees/catalogue.mjs';
import { duSite, euros } from '../donnees/code.mjs';
const { AUDIT_DURATION_MIN: MIN, PILOT_FLOOR_EUR, SITE } = await duSite();

const VILLE = {
  bordeaux: { nom: 'Bordeaux', papiers: ['devis'], client: true, travail: 'De très petites entreprises, surtout', pile: 'Des devis et des relances que le dirigeant fait lui-même', apprend: "Où nous trouver, et par quelles tâches l'audit commence" },
  dijon: { nom: 'Dijon', papiers: ['commandes'], travail: "Le vin et l'agroalimentaire", pile: 'Des commandes, des attestations, des fiches produits', apprend: "Quand un tableur partagé suffit, et qu'il ne faut rien construire" },
  lille: { nom: 'Lille', papiers: ['commandes'], travail: 'La distribution et la vente à distance', pile: 'Des commandes, des retours, des stocks qui bougent', apprend: 'Par quel flux commencer, et quelles données nous laissons de côté' },
  lyon: { nom: 'Lyon', papiers: ['devis'], travail: 'Les services et le numérique', pile: 'Des propositions et des comptes rendus introuvables', apprend: 'Pourquoi deux sociétés de services ne commencent pas au même endroit' },
  marseille: { nom: 'Marseille', papiers: ['transport', 'langues'], travail: "Le port, d'abord", pile: 'Des dossiers de transit, des demandes de réservation', apprend: "Ce que l'outil prépare pour la douane, et ce qu'il ne déclare pas" },
  montpellier: { nom: 'Montpellier', papiers: ['saison'], client: true, travail: 'Le tourisme', pile: 'Des demandes qui arrivent toutes à la belle saison', apprend: 'Quatre questions à poser à une agence IA avant le devis, nous compris' },
  nantes: { nom: 'Nantes', papiers: ['plan', 'transport'], travail: "L'aéronautique et la construction navale", pile: 'Des plans, des certificats matière, des non-conformités', apprend: 'Comment une demande de prix devient un brouillon de devis' },
  paris: { nom: 'Paris', papiers: ['devis'], travail: 'Le conseil et les services aux entreprises', pile: 'Des devis qui dorment, des factures à relancer', apprend: 'Dans quel cas une agence parisienne vous servira mieux que nous' },
  strasbourg: { nom: 'Strasbourg', papiers: ['transport', 'langues'], travail: 'Un port, une frontière, des institutions', pile: 'Du courrier en français, en anglais et en allemand', apprend: "Comment trois langues se trient, et qui relit avant l'envoi" },
  toulouse: { nom: 'Toulouse', papiers: ['plan'], travail: "L'aéronautique et ses sous-traitants", pile: "Des consultations de prix, avec le plan d'un client", apprend: "Qui doit donner son accord avant qu'une IA ouvre ce plan" },
};
// Les villes seules : ce que le siège vend sur place (bordeaux/agence-web) est une page de Bordeaux, pas une ville de plus.
const servies = new Map(LISTE.filter((p) => p.genre === 'implantations' && !p.noindex && !p.slug.includes('/')).map((p) => [p.slug, p]));
// Une ville sans ligne : son nom est dans le titre de sa page (« Agence IA à Rennes : … »), ce qu'elle apprend dans sa description.
for (const [slug, { titre, meta }] of servies) VILLE[slug] ??= { nom: /\sà\s([^:·]+?)\s*(?:[:·,]|$)/.exec(titre)?.[1] ?? slug.replace(/(^|-)(\p{L})/gu, (_, t, x) => t + x.toUpperCase()), papiers: [], apprend: meta };
const TOUTES = [...servies.keys()].sort((a, b) => VILLE[a].nom.localeCompare(VILLE[b].nom, 'fr')); const de = (p) => TOUTES.filter((s) => VILLE[s].papiers.includes(p)); const regle = (p) => `slug dans [${de(p).join(', ')}]`;
const L = (n) => ['zéro', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'][n] || String(n); const M = (n) => L(n)[0].toUpperCase() + L(n).slice(1);
const N = TOUTES.length, SANS_ADRESSE = N - 1, SANS_CLIENT = TOUTES.filter((s) => !VILLE[s].client).length;
const PAPIERS = [
  ['plan', 'Des demandes de prix, avec un plan', 'Toulouse si le plan appartient à votre client. Nantes si vous cherchez encore un certificat matière.'],
  ['commandes', 'Des commandes', 'Lille pour une boutique en ligne. Dijon pour une cave ou un atelier alimentaire.'],
  ['transport', 'Des papiers de transport', 'Marseille pour un dossier de transit. Strasbourg pour des bons de livraison. Nantes pour des factures de transporteurs.'],
  ['langues', 'Des messages en plusieurs langues', 'Strasbourg pour du courrier en trois langues. Marseille pour des demandes de réservation.'],
  ['devis', 'Des devis à relancer', 'Paris pour ceux qui dorment dans une messagerie. Lyon pour les demandes à trier avant. Bordeaux si vous faites tout vous-même.'],
  ['saison', "Tout, d'un coup, à la belle saison", "Montpellier. En Occitanie, l'emploi touristique double entre janvier et août ([Insee](https://www.insee.fr/fr/statistiques/6212965), mars 2022, données 2018)."],
].filter(([p]) => de(p).length);

export default {
  page: { modele: 'index-implantations', route: '/implantations', requete: '', title: `Agence IA en France : ${L(N)} villes, missions à distance`,
    description: 'Agence IA en France, basée à Bordeaux : à distance ou sur site à Montpellier, Lyon, Toulouse, Paris, Strasbourg, Lille, Marseille, Dijon, Nantes. Audit gratuit.' },

  sections: [
    { id: 'heros', fond: 'rue, fin de jour', 
      h1: 'Agence IA en France : où nous intervenons.',
      lede: `Une seule adresse, à Bordeaux. Le travail se fait à distance, et ${L(N)} villes ont leur page, de Bordeaux à Toulouse.`,
      reponse: "Waimia est une [agence IA pour PME](/) et TPE, basée à Bordeaux. Elle construit des automatisations et des agents d'intelligence artificielle, à distance, partout en France. L'[agence](/agence) se déplace pour suivre un travail sur place, réunir vos services ou former l'équipe, si le devis le prévoit. L'audit gratuit, lui, se fait en visio.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], [`Voir les ${L(N)} villes`, '#villes']],
      mention: `${MIN} minutes en visio, puis une cartographie écrite : vos tâches classées, la première à confier en tête.`,
      entrees: [
        { slug: 'bordeaux', nom: 'Bordeaux', dit: `Pour nous situer. Le siège est au ${SITE.streetAddress}.` },
        { slug: 'montpellier', nom: 'Montpellier', dit: 'Pour juger sur pièces. Waimia y est née, et un média de la ville est dans nos réalisations.' },
        { slug: 'toulouse', nom: 'Toulouse', dit: "Pour les sous-traitants : ce qu'ils peuvent confier à une IA, et ce qu'ils doivent demander avant." },
      ].filter(({ slug }) => servies.has(slug)) },

    { id: 'villes', fond: 'papier', 
      h2: `Chaque page part de ce qui fait travailler sa ville`,
      texte: "Ce qui fait travailler une ville vient de sources publiques, citées sur sa page. Ce qui s'empile sur un bureau, c'est notre lecture : l'audit, lui, part de vos papiers.",
      filtre: {
        invitation: "Qu'est-ce qui s'empile sur votre bureau ?",
        criteres: [{ nom: 'La pile', choix: PAPIERS.map(([p, libelle]) => [libelle, regle(p)]) }],
        defaut: `${M(N)} villes, par ordre alphabétique.`,
        compte: ['une ville', 'villes'],
        etats: Object.fromEntries(PAPIERS.map(([p, , phrase]) => [p, phrase])),
        toutVoir: `Revoir les ${L(N)} villes`,
      },
      tetes: ['La ville', 'Ce qui la fait travailler', "Ce qui s'empile sur un bureau", 'Ce que sa page vous apprend'],
      lignes: Object.fromEntries(TOUTES.map((s) => { const { nom, travail, pile, apprend } = VILLE[s]; return [s, { page: `[${nom}](/implantations/${s})`, ...(travail ? { travail, pile } : {}), apprend }]; })) },

    { id: 'absent', fond: 'rue, nuit', 
      h2: 'Votre ville manque ? Ouvrez celle qui travaille comme vous',
      texte: "Un transitaire du Havre ouvrira Marseille, une cave de Cognac ouvrira Dijon. Pour vous, nous ferons le même travail au même prix, déplacement mis à part.",
      suite: "Vous préférez une agence de votre rue ? Voici [comment choisir une agence IA](/ressources/guides/choisir-agence-ia-pme), la nôtre ou une autre." },

    { id: 'distance', fond: 'clair', 
      h2: 'Nous venons regarder, réunir ou former ; le reste se fait à distance',
      colonnes: [
        { h3: 'Chez vous, si le devis le prévoit', l: ['Suivre un dossier qui passe de main en main.', "Mettre plusieurs services autour d'une table.", 'Former votre équipe : ce sont [les formations dans vos locaux](/formations).'] },
        { h3: 'À distance, partout', l: ["L'audit gratuit.", 'La construction et les essais, dans vos outils.', "La surveillance, une fois l'outil en service."] },
      ],
      condition: { h3: 'Ce qui fait marcher la distance', p: 'Quelqu’un, chez vous, connaît la tâche et tranche. Sinon, même un voisin de bureau ne finirait pas le projet. La suite : [la méthode de l’agence](/agence/methode).' },
      prix: { h3: "Sur place, c'est en plus, sauf à Bordeaux", p: "La plupart du temps, personne ne se déplace : un projet se mène à distance par défaut. À Bordeaux, le déplacement est compris, pour [un site internet](/implantations/bordeaux/agence-web) ou [du référencement](/implantations/bordeaux/consultant-seo) aussi. Ailleurs, une journée chez vous est facturée en plus, au prix écrit sur le devis avant le départ." } },

    { id: 'missions', fond: 'bleu, nuit', 
      h2: 'Trois projets réalisés, dont deux suivis à distance',
      texte: `Ceux de Montpellier et du Gers ont été suivis depuis Bordeaux. Nous n'avons pas encore de client publié dans les ${L(SANS_CLIENT)} autres villes. Près de Paris, ouvrez aussi [Amploi](/cas-clients/amploi), à Cergy et à Beauvais, et [Airess](/cas-clients/sprinkable-airess), en Île-de-France.`,
      cartes: [
        { slug: 'createca', etiquette: 'Projet réalisé', lieu: 'Bordeaux', p: "[Createca](/cas-clients/createca), un centre d'art-thérapie. L'équipe écrit ce qu'elle veut changer sur son site, un agent IA le prépare et attend son accord pour publier." },
        { slug: 'les-carnets-de-montpellier', etiquette: 'Projet réalisé', lieu: 'Montpellier', p: "[Les Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier), le média d'un historien. Un agent IA cherche dans ses documents : plus de six heures gagnées par semaine (notre estimation, décembre 2026)." },
        { slug: 'desangles-peinture', etiquette: 'Projet réalisé', lieu: 'Gers', p: '[Desangles Peinture](/cas-clients/desangles-peinture), un artisan. En dix semaines, son site est passé de la page 6 à la page 1 de Google sur de nombreuses recherches locales (relevé en 2026). Cherchez « peintre Eauze » pour voir sa place du jour.' },
      ],
      boutons: [["Réserver l'audit gratuit", 'AUDIT']] },

    { id: 'cloture', fond: 'rue, matin', 
      h2: 'Même à Bordeaux, un projet commence en visio',
      texte: `Vos outils sont à l'écran : nous les regardons avec vous, que vous soyez à Lille ou au bout de la rue. Un premier système commence ensuite à ${euros(PILOT_FLOOR_EUR)} HT, sur devis. [Les tarifs](/tarifs) sont les mêmes à Bordeaux et partout en France.`,
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ["Comment se passe l'audit", '/audit-ia-pme']],
      mention: `${MIN} minutes, sans frais. Sous trois jours ouvrés, vous recevez par écrit le chantier à ouvrir en premier, et ceux qui peuvent attendre.`,
      qui: '**Appel direct avec Simon, sans commercial.**',
      ressource: { h3: 'Trop tôt pour un rendez-vous ?', p: "Partez de ce qui s'empile : [les cas d'usage de l'IA](/cas-usages) montrent six tâches de bureau, ce que la machine y prépare et ce qui reste à quelqu'un." },
      maj: 'Page mise à jour le 24 décembre 2026 par [Simon Beros](/equipe/simon-beros).' },
  ],
};
