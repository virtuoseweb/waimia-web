// Données de la page /ressources/exemples-landing-pages : six pages réelles de clients, une capture
// du premier écran chacune, ce qu'elles font bien et des pistes de test A/B (aucune note, aucun classement).
// Source unique de la page : `exemplesSections` est le tableau exact que la page rend.
//
// Accord : Simon a confirmé le 7 décembre 2026 (Q32, docs/state/25-reponses-simon-2026-12-07.md, ligne 44)
// les accords clients « étude de cas nommée, capture, citation » pour Balzeo, Amploi, Les Carnets de
// Montpellier, Inbound Value, Brow.X, airess.net, sprinkable.com, Createca, Izakaya Marrakech et Desangles
// Peinture. Rien n'est cité ici hors des mots exacts lus sur la page du client (titres, boutons) ; aucun avis
// de tiers n'est reproduit ; les chiffres des sites sont attribués aux sites, jamais présentés comme des faits.
// Retirés après lecture : sprinkable.com (certificat expiré), Desangles Peinture (aucune adresse connue),
// airess.net (premier écran vide dans la capture), Les Carnets de Montpellier (page éditoriale sans offre).
// Pages lues et capturées le 7 décembre 2026 (Chromium sans tête, 1440 × 900, bandeau cookies refusé).

export interface Exemple {
  slug: string;
  nom: string;
  /** Adresse lue. */
  url: string;
  /** Ce que la page est et notre lien avec elle (phrase d'intro, HTML FR / EN). */
  introFr: string;
  introEn: string;
  bienFr: string[];
  bienEn: string[];
  /** Pistes de test A/B, sans verdict. */
  testerFr: string[];
  testerEn: string[];
  img: string;
  altFr: string;
  altEn: string;
  captionFr: string;
  captionEn: string;
}

const IMG = '/images/ressources/exemples-landing-pages';
const CAP_FR = 'Capture du 7 décembre 2026, 1440 × 900, bandeau cookies refusé.';
const CAP_EN = 'Screenshot of 7 December 2026, 1440 × 900, cookie banner declined.';

export const EXEMPLES: Exemple[] = [
  {
    slug: 'amploi',
    nom: 'Amploi',
    url: 'https://amploi.fr/',
    introFr:
      "Page d'accueil d'une entreprise adaptée qui prend en charge le suivi des visites médicales de ses clients. C'est un site que nous avons réalisé (<a href=\"/cas-clients/amploi\">le cas client</a>). L'action attendue : une demande de rendez-vous ou de diagnostic.",
    introEn:
      "Home page of a sheltered-employment company that manages its clients' occupational health visits. We built this site (<a href=\"/cas-clients/amploi\">case study</a>). The expected action: a request for an appointment or a diagnosis.",
    bienFr: [
      "Le titre est un bénéfice : « Vos visites médicales, pilotées sans effort ». On sait quoi et pour qui avant d'avoir lu le menu.",
      "Deux boutons de poids différent, un plein et un en contour, sous une phrase qui dit ce que fait l'entreprise.",
      "Trois chiffres sous les boutons : 85 000+ salariés suivis, 250+ services de santé au travail, 10 ans d'expertise. Ce sont des chiffres affichés par le site, que je cite sans les avoir vérifiés.",
      "En bas de page, la réassurance est précise : diagnostic gratuit, réponse sous 48 h ouvrées, sans engagement, juste sous le bouton « Demander un diagnostic ».",
    ],
    bienEn: [
      "The title states a benefit: « Vos visites médicales, pilotées sans effort » (your medical visits, managed effortlessly). You know what and for whom before reading the menu.",
      "Two buttons of different weight, one filled and one outlined, under a sentence that says what the company does.",
      "Three figures under the buttons: 85,000+ employees followed, 250+ occupational health services, 10 years of expertise. These are figures displayed by the site, which I quote without having verified them.",
      "At the bottom, the reassurance is precise: free diagnosis, answer within 48 working hours, no commitment, right under the « Demander un diagnostic » button.",
    ],
    testerFr: [
      `Tester un seul libellé pour l'action, de l'en-tête au pied de page, contre les trois libellés actuels : « Demander un RDV », « Prendre contact » et « Demander un diagnostic ».`,
      `Tester le bandeau cookies replié en bas de l'écran, pour que la ligne de chiffres et ses légendes restent lisibles au premier chargement.`,
    ],
    testerEn: [
      `Test a single label for the action, from the header to the footer, against the three current labels: « Demander un RDV », « Prendre contact » and « Demander un diagnostic ».`,
      `Test the cookie banner collapsed at the bottom of the screen, so the row of figures and its captions stay readable on first load.`,
    ],
    img: `${IMG}/amploi.webp`,
    altFr:
      "Capture de la page d'accueil d'Amploi : fond bleu nuit, titre « Vos visites médicales, pilotées sans effort », boutons « Prendre contact » et « Découvrir VigiScope », trois chiffres sous les boutons, une femme qui saute avec un dossier jaune à droite.",
    altEn:
      "Screenshot of the Amploi home page: dark blue background, title « Vos visites médicales, pilotées sans effort », buttons « Prendre contact » and « Découvrir VigiScope », three figures under the buttons, a woman jumping with a yellow folder on the right.",
    captionFr: CAP_FR,
    captionEn: CAP_EN,
  },
  {
    slug: 'inbound-value',
    nom: 'Inbound Value',
    url: 'https://www.inboundvalue.com/',
    introFr:
      "Page d'accueil d'une agence de génération de leads B2B. Ce n'est pas un site que nous avons réalisé : notre mission pour Inbound Value est un serveur MCP (<a href=\"/cas-clients/inbound-value\">le cas client</a>). L'action attendue : une demande d'analyse.",
    introEn:
      "Home page of a B2B lead-generation agency. This is not a site we built: our work for Inbound Value is an MCP server (<a href=\"/cas-clients/inbound-value\">case study</a>). The expected action: a request for an analysis.",
    bienFr: [
      "Le titre dit qui, quoi et à quel rythme : « Agence de génération de leads B2B : des rendez-vous qualifiés pour vos commerciaux, chaque mois. » Il tient sur cinq lignes à 1440 px et ne laisse aucune question sur l'offre.",
      "Le bouton principal est « Analyser mon potentiel de rendez-vous », un bénéfice. « Contactez-nous » reste dans l'en-tête, en second.",
      "La section « Le constat » vient avant la méthode et nomme l'erreur du lecteur : « Un formulaire rempli n'est pas un rendez-vous. »",
      "Les témoignages en bas de page sont signés d'un nom, d'une fonction et d'une société.",
    ],
    bienEn: [
      "The title says who, what and how often: « Agence de génération de leads B2B : des rendez-vous qualifiés pour vos commerciaux, chaque mois. » It runs to five lines at 1440 px and leaves no question about the offer.",
      "The main button is « Analyser mon potentiel de rendez-vous », a benefit. « Contactez-nous » stays in the header, in second place.",
      "The « Le constat » section comes before the method and names the reader's mistake: « Un formulaire rempli n'est pas un rendez-vous. »",
      "The testimonials further down are signed with a name, a job title and a company.",
    ],
    testerFr: [
      `Tester le bandeau cookies en bandeau fin au bas de l'écran, pour que le titre et le bouton « Contactez-nous » restent visibles au premier chargement.`,
      `Tester « 50 à 150 RDV qualifiés / an » accompagné d'un cas client et de sa période, contre le chiffre seul au premier écran.`,
    ],
    testerEn: [
      `Test the cookie banner as a thin strip at the bottom of the screen, so the title and the « Contactez-nous » button stay visible on first load.`,
      `Test « 50 à 150 RDV qualifiés / an » accompanied by a client case and its period, against the figure alone on the first screen.`,
    ],
    img: `${IMG}/inbound-value.webp`,
    altFr:
      "Capture de la page d'accueil d'Inbound Value : fond dégradé bleu et violet, titre blanc sur cinq lignes, bouton vert « Analyser mon potentiel de rendez-vous », une phrase d'explication puis « 50 à 150 RDV qualifiés / an » en gris.",
    altEn:
      "Screenshot of the Inbound Value home page: blue and purple gradient background, white title on five lines, green button « Analyser mon potentiel de rendez-vous », an explanatory sentence, then « 50 à 150 RDV qualifiés / an » in grey.",
    captionFr: CAP_FR,
    captionEn: CAP_EN,
  },
  {
    slug: 'createca',
    nom: 'Createca',
    url: 'https://createca.vercel.app/',
    introFr:
      "Page d'accueil d'un centre d'art-thérapie et organisme de formation à Bordeaux. C'est un site que nous avons réalisé (<a href=\"/cas-clients/createca\">le cas client</a>). Deux actions possibles : un premier entretien pour les ateliers, le programme pour la formation.",
    introEn:
      "Home page of an art-therapy centre and training body in Bordeaux. We built this site (<a href=\"/cas-clients/createca\">case study</a>). Two possible actions: a first interview for the workshops, the programme for the training.",
    bienFr: [
      "Le bouton nomme l'étape suivante, pas un canal : « Demander un premier entretien » plutôt que « Contact ». Pour un public qui hésite avant de franchir la porte, c'est le bon niveau d'engagement.",
      "Une ligne sous les boutons annonce la prochaine session de formation (janvier 2027) et la date limite d'inscription : une échéance réelle et datée, pas un compte à rebours.",
      "Pour la formation, les informations de décision sont sur la page : sept modules d'une semaine, 287 heures, neuf élèves au plus, la mention Qualiopi affichée par le site, le calendrier des modules.",
    ],
    bienEn: [
      "The button names the next step, not a channel: « Demander un premier entretien » (request a first interview) rather than « Contact ». For an audience hesitating before walking in, that is the right level of commitment.",
      "A line under the buttons announces the next training session (January 2027) and the registration deadline: a real, dated deadline, not a countdown.",
      "For the training, the decision facts are on the page: seven one-week modules, 287 hours, nine students at most, the Qualiopi label as displayed by the site, the module calendar.",
    ],
    testerFr: [
      `Tester un titre qui porte ce que le visiteur obtient en venant, contre « Createca, un lien de culture et de thérapie. », avec la phrase de présentation en dessous.`,
      `Tester la formation sur une page à part, avec son bouton « Demander le programme », contre la page d'accueil qui réunit aujourd'hui trois publics et une galerie.`,
    ],
    testerEn: [
      `Test a title that states what the visitor gets by coming, against « Createca, un lien de culture et de thérapie. », with the introduction sentence below it.`,
      `Test the training on a page of its own, with its « Demander le programme » button, against the home page that today brings together three audiences and a gallery.`,
    ],
    img: `${IMG}/createca.webp`,
    altFr:
      "Capture de la page d'accueil de Createca : fond clair, titre « Createca, un lien de culture et de thérapie. », boutons « Demander un premier entretien » et « Découvrir les ateliers », une ligne sur la prochaine session de formation, un dessin à l'encre bleue d'un visage à droite.",
    altEn:
      "Screenshot of the Createca home page: light background, title « Createca, un lien de culture et de thérapie. », buttons « Demander un premier entretien » and « Découvrir les ateliers », a line about the next training session, a blue ink drawing of a face on the right.",
    captionFr: CAP_FR,
    captionEn: CAP_EN,
  },
  {
    slug: 'izakaya-marrakech',
    nom: 'Izakaya Marrakech',
    url: 'https://izakaya-marrakech.vercel.app/fr/',
    introFr:
      "Page d'accueil d'un restaurant de cuisine japonaise et coréenne à Marrakech. Le pied de page indique « Site réalisé par VirtuoseWeb ». L'action attendue : une réservation.",
    introEn:
      "Home page of a Japanese and Korean restaurant in Marrakech. The footer reads « Site réalisé par VirtuoseWeb » (site built by VirtuoseWeb). The expected action: a booking.",
    bienFr: [
      "Le sous-titre sélectionne : « Pas de sushis, jamais. » Le visiteur qui cherche autre chose part tout de suite, celui qui reste sait ce qu'il vient manger. La photo du plat fait le reste.",
      "La réservation est partout : bouton « Réserver » dans l'en-tête, « Réserver une table » dans le héros, formulaire complet plus bas (nom, téléphone, e-mail, date, heure, convives, précision).",
      "La suite est promise : « On confirme par téléphone dans la journée. »",
      "Une rubrique de questions traite les objections d'un restaurant : sushis, plats végétariens, réservation obligatoire ou non, alcool, budget.",
    ],
    bienEn: [
      "The subtitle filters: « Pas de sushis, jamais. » (no sushi, ever). A visitor looking for something else leaves at once, one who stays knows what they came to eat. The dish photo does the rest.",
      "Booking is everywhere: a « Réserver » button in the header, « Réserver une table » in the hero, a full form further down (name, phone, email, date, time, guests, note).",
      "The next step is promised: « On confirme par téléphone dans la journée. » (we confirm by phone the same day).",
      "A questions section covers a restaurant's objections: sushi, vegetarian dishes, whether booking is required, alcohol, budget.",
    ],
    testerFr: [
      `Tester « Réserver une table » en bouton plein et « Voir la carte » en contour, contre l'ordre actuel.`,
      `Tester un avis ou une note de client, attribué, sous les boutons du héros.`,
    ],
    testerEn: [
      `Test « Réserver une table » as the filled button and « Voir la carte » as the outlined one, against the current order.`,
      `Test a customer review or rating, attributed, under the hero buttons.`,
    ],
    img: `${IMG}/izakaya-marrakech.webp`,
    altFr:
      "Capture de la page d'accueil d'Izakaya Marrakech : fond noir, titre « Izakaya Marrakech » en grandes lettres, une phrase sur le poulet frit et le riz coréen, boutons « Voir la carte » et « Réserver une table », photo d'un bol de poulet frit à droite.",
    altEn:
      "Screenshot of the Izakaya Marrakech home page: black background, large title « Izakaya Marrakech », a sentence about fried chicken and Korean rice, buttons « Voir la carte » and « Réserver une table », a photo of a bowl of fried chicken on the right.",
    captionFr: CAP_FR,
    captionEn: CAP_EN,
  },
  {
    slug: 'balzeo',
    nom: 'Balzeo',
    url: 'https://balzeo.com/',
    introFr:
      "Page d'accueil d'une marque de gourdes isothermes, pour les particuliers et les entreprises. Le pied de page indique que le site a été conçu et développé par Waimia (<a href=\"/cas-clients/balzeo\">le cas client</a>). L'action attendue : acheter, ou demander un devis.",
    introEn:
      "Home page of an insulated-bottle brand, for individuals and companies. The footer says the site was designed and developed by Waimia (<a href=\"/cas-clients/balzeo\">case study</a>). The expected action: buy, or request a quote.",
    bienFr: [
      "Le bandeau noir tout en haut défile et affiche, entre autres messages, le prix et le délai en une ligne : « Votre bouteille isotherme pour 20€ | Livraison J+3 incluse ». C'est ce qu'on demande à un sous-titre de landing page.",
      "Des avis de clients datés, signés d'un prénom et d'une initiale, plus bas dans la page.",
      "L'engagement de la marque est chiffré par la page : 10 % des bénéfices reversés à une association.",
    ],
    bienEn: [
      "The black strip at the very top scrolls and shows, among other messages, price and delivery time in one line: « Votre bouteille isotherme pour 20€ | Livraison J+3 incluse ». That is what a landing page subtitle should do.",
      "Dated customer reviews, signed with a first name and an initial, further down the page.",
      "The brand's commitment is given as a number by the page: 10% of profits donated to a charity.",
    ],
    testerFr: [
      `Tester l'offre « Votre bouteille isotherme pour 20€ | Livraison J+3 incluse » fixe sous le titre, contre le bandeau qui défile.`,
      `Tester un bouton d'achat à côté de « Devis » au premier écran, avec le produit et son prix dans la même vue.`,
    ],
    testerEn: [
      `Test the « Votre bouteille isotherme pour 20€ | Livraison J+3 incluse » offer fixed under the title, against the scrolling strip.`,
      `Test a buy button next to « Devis » on the first screen, with the product and its price in the same view.`,
    ],
    img: `${IMG}/balzeo.webp`,
    altFr:
      "Capture de la page d'accueil de Balzeo : bandeau noir en haut portant « Balzeo » et un cœur bleu, menu avec un bouton « Devis », titre « Nous existons pour que ceci cesse d'exister. » et une bouteille en plastique qui flotte sur l'eau.",
    altEn:
      "Screenshot of the Balzeo home page: black strip at the top showing « Balzeo » and a blue heart, menu with a « Devis » button, title « Nous existons pour que ceci cesse d'exister. » and a plastic bottle floating on water.",
    captionFr: CAP_FR,
    captionEn: CAP_EN,
  },
  {
    slug: 'brow-x',
    nom: 'Brow.X Professionnel',
    url: 'https://browxprofessionnel.com/',
    introFr:
      "Page d'accueil d'une boutique en ligne de produits pour les professionnelles du regard. Ce n'est pas un site que nous avons réalisé : notre mission pour Brow.X porte sur le service après-vente (<a href=\"/cas-clients/brow-x-professionnel\">le cas client</a>). L'action attendue : ajouter un produit au panier.",
    introEn:
      "Home page of an online shop for eyelash and eyebrow professionals. This is not a site we built: our work for Brow.X covers after-sales support (<a href=\"/cas-clients/brow-x-professionnel\">case study</a>). The expected action: add a product to the basket.",
    bienFr: [
      "La page parle à ses acheteuses : le héros annonce « Le lash lift coréen sans poudre, sans mélange pensé pour les pros ».",
      "Une bande de réassurance en haut répète trois affirmations du site, dont « +15 000 clientes satisfaites » ; je les cite comme des affirmations du site, sans les avoir vérifiées.",
      "Les prix et les boutons « Ajouter » apparaissent dès les produits suivants, et les avis portent la mention « Acheteur vérifié ».",
      "Une bande traite les objections de commande : expédition sous 48 h, paiement sécurisé, retours sous 14 jours.",
    ],
    bienEn: [
      "The page talks to its buyers: the hero announces « Le lash lift coréen sans poudre, sans mélange pensé pour les pros » (the Korean lash lift, powder-free, no mixing, made for professionals).",
      "A reassurance strip at the top repeats three claims from the site, including « +15 000 clientes satisfaites »; I quote them as the site's claims, unverified.",
      "Prices and « Ajouter » buttons appear from the next products on, and the reviews carry the « Acheteur vérifié » label.",
      "A band covers order objections: dispatch within 48 hours, secure payment, returns within 14 days.",
    ],
    testerFr: [
      `Tester l'ouverture de la fenêtre « -10 % » après un défilement ou à la seconde visite, contre l'ouverture immédiate sur le premier écran.`,
      `Tester le bandeau du haut fixe, pour que sa phrase se lise en entier, contre le bandeau qui défile.`,
    ],
    testerEn: [
      `Test opening the « -10% » window after a scroll or on the second visit, against opening it at once over the first screen.`,
      `Test the top strip fixed, so its sentence reads in full, against the scrolling strip.`,
    ],
    img: `${IMG}/brow-x.webp`,
    altFr:
      "Capture de la page d'accueil de Brow.X Professionnel : menu rose avec deux boutons rouges, grande photo d'une esthéticienne en blouse tenant une pipette, et une fenêtre « -10 % » avec un champ e-mail qui couvre le coin inférieur gauche du premier écran.",
    altEn:
      "Screenshot of the Brow.X Professionnel home page: pink menu with two red buttons, a large photo of a beautician in a lab coat holding a pipette, and a « -10% » window with an email field covering the lower-left corner of the first screen.",
    captionFr: 'Capture du 7 décembre 2026, 1440 × 900, bandeau cookies refusé, fenêtre « -10 % » conservée.',
    captionEn: 'Screenshot of 7 December 2026, 1440 × 900, cookie banner declined, « -10% » window kept.',
  },
];

export const SOURCES_EXEMPLES = EXEMPLES.map((e) => ({ name: e.nom, url: e.url }));

// --- Typographie française : espace insécable (U+00A0) avant : ; ? ! », après «, dans les nombres et unités.
const NB = ' ';
function typoText(s: string): string {
  return s
    .replace(/ ([:;?!»])/g, `${NB}$1`)
    .replace(/« /g, `«${NB}`)
    .replace(/(\d) (\d{3})(?!\d)/g, `$1${NB}$2`)
    .replace(/(\d) (€|%|h|px|ans|mois|heures|modules?)(?![\p{L}])/gu, `$1${NB}$2`)
    .replace(/(\d) × (\d)/g, `$1${NB}×${NB}$2`);
}
function typo(s: string): string {
  if (!s.includes('<')) return typoText(s);
  return s.replace(/(<[^>]*>)|([^<]+)/g, (_m, tag, text) => (tag ? tag : typoText(text)));
}
/** Applique `typo` à tout champ français (clés `*_fr`, `q`, `a`, tableaux de cellules), jamais aux href/src. */
function typoDeep<T>(value: T, key = ''): T {
  if (typeof value === 'string') {
    return (/_fr$/.test(key) || key === 'q' || key === 'a' ? typo(value) : value) as unknown as T;
  }
  if (Array.isArray(value)) {
    return value.map((v) => typoDeep(v, key)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, typoDeep(v, k)])) as unknown as T;
  }
  return value;
}

const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

function methodeHtml(lang: 'fr' | 'en'): string {
  if (lang === 'fr') {
    return [
      `<h2 id="criteres">Les cinq points que je regarde sur une landing page</h2>`,
      `<p>Je regarde chaque page comme un visiteur qui arrive de nulle part, à sa première visite, sur un écran d'ordinateur de 1440 × 900 pixels. Je regarde ce que le bandeau cookies recouvre au premier chargement, puis je le refuse pour capturer la page. Cinq questions, dans l'ordre où le visiteur se les pose.</p>`,
      ul([
        `<strong>Promesse.</strong> Le titre dit ce que le visiteur obtient, pas qui nous sommes.`,
        `<strong>Action unique.</strong> Un geste principal, nommé de la même façon partout.`,
        `<strong>Preuve attribuée.</strong> Des chiffres, des avis ou des clients dont on voit d'où ils viennent.`,
        `<strong>Objections.</strong> Prix, délai, engagement : ce qui rassure avant le clic.`,
        `<strong>Premier écran lisible.</strong> Bandeau et fenêtre laissent voir les quatre points précédents.`,
      ]),
      `<p>Un point ne s'applique que s'il a un sens pour la page : un restaurant n'a pas besoin de trois cartes de prix. Ce sont des pages d'accueil, pas des landing pages de campagne : chacune a une action à faire faire, et c'est elle qu'on regarde. Pour la méthode de construction, voyez <a href="/services/landing-pages-tunnels">notre service de landing pages et tunnels</a> ; pour une page qui reçoit du trafic payant, <a href="/services/landing-page-google-ads">la landing page Google Ads</a>.</p>`,
      `<p>Je ne cite aucun taux de conversion : il ne se lit pas sur une page publique. Les chiffres attribués au site sont ceux que la page affiche.</p>`,
    ].join('');
  }
  return [
    `<h2 id="criteria">The five points I look at on a landing page</h2>`,
    `<p>I look at each page as a visitor arriving from nowhere, on a first visit, on a 1440 × 900 pixel desktop screen. I look at what the cookie banner covers on first load, then decline it to capture the page. Five questions, in the order a visitor asks them.</p>`,
    ul([
      `<strong>Promise.</strong> The title says what the visitor gets, not who we are.`,
      `<strong>Single action.</strong> One main gesture, named the same way everywhere.`,
      `<strong>Attributed proof.</strong> Figures, reviews or clients whose origin you can see.`,
      `<strong>Objections.</strong> Price, lead time, commitment: what reassures before the click.`,
      `<strong>Readable first screen.</strong> Banner and window leave the four previous points visible.`,
    ]),
    `<p>A point only applies when it makes sense for the page: a restaurant does not need three price cards. These are home pages, not campaign landing pages: each has an action to obtain, and that is what we look at. For the build method, see <a href="/services/landing-pages-tunnels">our landing pages and funnels service</a>; for a page receiving paid traffic, <a href="/services/landing-page-google-ads">the Google Ads landing page</a>.</p>`,
    `<p>I quote no conversion rate: it cannot be read from a public page. Figures attributed to the site are the ones the page displays.</p>`,
  ].join('');
}

function exempleHtml(e: Exemple, lang: 'fr' | 'en'): string {
  const fr = lang === 'fr';
  return [
    `<p>${fr ? e.introFr : e.introEn}</p>`,
    `<h3>${fr ? 'Ce que la page fait bien' : 'What the page does well'}</h3>`,
    ul(fr ? e.bienFr : e.bienEn),
    `<h3>${fr ? "Ce qu'on testerait ensuite" : 'What we would test next'}</h3>`,
    ul(fr ? e.testerFr : e.testerEn),
  ].join('');
}

function conclusionHtml(lang: 'fr' | 'en'): string {
  if (lang === 'fr') {
    return [
      `<h2 id="a-tester">Par quoi commencer sur votre page</h2>`,
      `<p>Les pistes ci-dessus ont un point commun : elles se testent vite, sans refaire la page. Trois à essayer d'abord.</p>`,
      ul([
        `Écrire l'action une fois, avec les mêmes mots de l'en-tête au pied de page.`,
        `Ouvrir la page en navigation privée, sur un écran de 1440 × 900, et regarder ce qui reste visible au chargement.`,
        `Mettre le bénéfice dans le titre et le nom de l'entreprise en dessous.`,
      ]),
      `<p>Pour savoir par où commencer, <a href="/ressources/outils/grille-audit-site-internet">la grille d'audit de site internet</a> reprend ces points un par un. Et si la page est celle d'un site à refaire, le <a href="/ressources/guides/refonte-site-internet">guide de refonte de site internet</a> dit dans quel ordre s'y prendre.</p>`,
    ].join('');
  }
  return [
    `<h2 id="to-test">Where to start on your page</h2>`,
    `<p>The ideas above have one thing in common: they can be tested quickly, without rebuilding the page. Three to try first.</p>`,
    ul([
      `Write the action once, with the same words from the header to the footer.`,
      `Open the page in a private window, on a 1440 × 900 screen, and look at what stays visible on load.`,
      `Put the benefit in the title and the company name below it.`,
    ]),
    `<p>To know where to start, <a href="/ressources/outils/grille-audit-site-internet">the website audit grid</a> goes through these points one by one. And if the page belongs to a site to rebuild, <a href="/ressources/guides/refonte-site-internet">the website redesign guide</a> gives the order to follow.</p>`,
  ].join('');
}

function sourcesHtml(lang: 'fr' | 'en'): string {
  const fr = lang === 'fr';
  const items = EXEMPLES.map(
    (e) =>
      `<a href="${e.url}" rel="noopener" target="_blank">${e.nom}</a> : ${fr ? 'page lue et capturée le 7 décembre 2026' : 'page read and captured on 7 December 2026'}`,
  );
  return [
    `<h2 id="sources">Sources</h2>`,
    ul(items),
    `<p>${fr ? "Six clients ont donné leur accord pour la capture et le nom. Les pages changent : ce que je décris est l'état du 7 décembre 2026." : 'Six clients agreed to the capture and the name. Pages change: what I describe is the state of 7 December 2026.'}</p>`,
  ].join('');
}

const buildSections = (): any[] => {
  const sections: any[] = [
    {
      type: 'hero-split-media',
      background: 'paper',
      kicker_fr: '§ Ressources · Exemples de landing pages',
      kicker_en: '§ Resources · Landing page examples',
      h1_fr: 'Landing page exemple : <i class="acc">six pages réelles</i>, captures à l\'appui',
      h1_en: 'Landing page examples: <i class="acc">six real pages</i>, with captures',
      lede_fr:
        "Six pages réelles de clients, montrées avec leur accord, servent de landing page exemple : pour chacune, la capture du premier écran, ce qu'elle fait bien et ce qu'on testerait ensuite. Chaque exemple de landing page se regarde sur cinq points : la promesse, l'action, la preuve, les objections et ce que le premier écran laisse voir.",
      lede_en:
        'Six real client pages, shown with their agreement, serve as a landing page example: for each, a capture of the first screen, what it does well and what we would test next. Each landing page example is looked at on five points: the promise, the action, the proof, the objections and what the first screen leaves visible.',
      badges: [
        { label_fr: 'Six pages réelles', label_en: 'Six real pages' },
        { label_fr: 'Captures du 7 décembre 2026', label_en: 'Captures of 7 December 2026' },
        { label_fr: 'Montrées avec accord', label_en: 'Shown with agreement' },
      ],
      media_src: `${IMG}/amploi.webp`,
      media_alt_fr:
        "Capture de la page d'accueil d'Amploi, site réalisé par Waimia : fond bleu nuit, titre « Vos visites médicales, pilotées sans effort », deux boutons, trois chiffres et une femme qui saute avec un dossier jaune.",
      media_alt_en:
        "Screenshot of the Amploi home page, a site built by Waimia: dark blue background, title « Vos visites médicales, pilotées sans effort », two buttons, three figures and a woman jumping with a yellow folder.",
      cta_primary: {
        label_fr: "Réserver l'audit gratuit",
        label_en: 'Book the free audit',
        href: '/contact?offer=audit-ia-pme&intent=audit',
        variant: 'primary',
      },
      cta_secondary: {
        label_fr: 'Notre service landing pages',
        label_en: 'Our landing page service',
        href: '/services/landing-pages-tunnels',
        variant: 'ghost',
      },
    },
    {
      type: 'author-byline',
      background: 'paper',
      authorId: 'simon-beros',
      name: 'Simon Beros',
      role_fr: 'Fondateur de Waimia · ingénieur IA et automatisation',
      role_en: 'Founder of Waimia · AI and automation engineer',
      profileHref: '/equipe/simon-beros',
      publishedDate: '7 décembre 2026',
      updatedDate: '7 décembre 2026',
    },
    {
      type: 'direct-answer',
      background: 'paper-2',
      question_fr: 'Quel est un bon exemple de landing page ?',
      question_en: 'What is a good landing page example?',
      term_fr: 'Réponse courte',
      term_en: 'Short answer',
      answer_fr:
        "Une page qui promet un résultat dans son titre, propose une seule action, appuie sa promesse sur une preuve dont on voit la source, répond aux objections avant le clic et laisse tout cela lisible au chargement. Chacun des six exemples de landing page ci-dessous en montre une ou plusieurs, avec la capture et les mots exacts de la page.",
      answer_en:
        'A page that promises a result in its title, offers a single action, backs its promise with a proof whose source is visible, answers objections before the click and keeps all of this readable on load. Each of the six landing page examples below shows one or more of these, with the capture and the exact words of the page.',
    },
    { type: 'editorial-prose', background: 'paper', html_fr: methodeHtml('fr'), html_en: methodeHtml('en') },
  ];

  EXEMPLES.forEach((e, i) => {
    sections.push({
      type: 'site-showcase',
      background: i % 2 === 0 ? 'paper-2' : 'paper',
      kicker_fr: `§ Exemple ${i + 1}`,
      kicker_en: `§ Example ${i + 1}`,
      h2_fr: e.nom,
      h2_en: e.nom,
      url: e.url,
      url_label_fr: 'Voir la page en ligne',
      url_label_en: 'See the live page',
      screens: [{ src: e.img, alt_fr: e.altFr, alt_en: e.altEn, kind: 'frame', caption_fr: e.captionFr, caption_en: e.captionEn }],
    });
    sections.push({
      type: 'editorial-prose',
      background: i % 2 === 0 ? 'paper-2' : 'paper',
      html_fr: exempleHtml(e, 'fr'),
      html_en: exempleHtml(e, 'en'),
    });
  });

  sections.push(
    { type: 'editorial-prose', background: 'paper', html_fr: conclusionHtml('fr'), html_en: conclusionHtml('en') },
    {
      type: 'faq-accordion',
      background: 'paper-2',
      h2_fr: 'Exemple de landing page : questions fréquentes',
      h2_en: 'Landing page example: frequently asked questions',
      items: [
        {
          q_fr: "Ces six pages sont-elles de vraies landing pages ?",
          a_fr: "Pas au sens strict : ce sont des pages d'accueil de clients. Une landing page de campagne n'a en général ni menu ni autre sortie que son action. Je les ai retenues parce qu'elles sont publiques, que leurs éditeurs ont donné leur accord, et qu'elles ont toutes une action à faire faire, ce qui permet de les regarder avec les mêmes cinq points.",
          q_en: 'Are these six pages real landing pages?',
          a_en: "Not strictly: they are client home pages. A campaign landing page usually has no menu and no exit other than its action. I picked them because they are public, their owners agreed, and each has an action to obtain, which lets me look at them with the same five points.",
        },
        {
          q_fr: "Pourquoi aucun chiffre de conversion ?",
          a_fr: "Parce qu'un taux de conversion ne se lit pas sur une page publique, et qu'un taux lu ailleurs ne dit rien de la page. Les chiffres cités sont ceux que les pages affichent, attribués au site.",
          q_en: 'Why no conversion figures?',
          a_en: "Because a conversion rate cannot be read from a public page, and a rate read elsewhere says nothing about this page. The figures quoted are the ones the pages display, attributed to the site.",
        },
        {
          q_fr: "Par quoi commencer pour améliorer une landing page ?",
          a_fr: "Par ce qui coûte peu à tester : un seul libellé pour l'action, un premier écran où le titre et le bouton restent visibles au chargement, un titre qui dit ce que le visiteur obtient. Chaque test se mesure sur vos propres demandes.",
          q_en: 'Where to start to improve a landing page?',
          a_en: 'With what is cheap to test: one label for the action, a first screen where the title and the button stay visible on load, a title that says what the visitor gets. Each test is measured on your own requests.',
        },
        {
          q_fr: "Peut-on faire auditer sa propre page de la même façon ?",
          a_fr: "Oui. L'audit de 45 minutes est gratuit et peut passer en revue votre site ou votre page d'atterrissage avec ces cinq points. Le détail du service est dans la page Landing pages et tunnels.",
          q_en: 'Can my own page be audited the same way?',
          a_en: 'Yes. The 45-minute audit is free and can review your site or your landing page against these five points. The service is detailed on the Landing pages and funnels page.',
        },
      ],
    },
    { type: 'editorial-prose', background: 'paper', html_fr: sourcesHtml('fr'), html_en: sourcesHtml('en') },
    {
      type: 'footer-cta-band',
      background: 'ink',
      rounded: true,
      kicker_fr: '§ Votre page',
      kicker_en: '§ Your page',
      h2_fr: "Que testeriez-vous sur votre page ?",
      h2_en: 'What would you test on your page?',
      subtitle_fr:
        "L'audit de 45 minutes est gratuit, en visio, avec un compte rendu écrit : votre page peut en faire partie, regardée sur ces cinq points.",
      subtitle_en:
        "The 45-minute audit is free, by video call, with a written report: your page can be part of it, looked at on these five points.",
      buttons: [
        { label_fr: "Réserver l'audit gratuit", label_en: 'Book the free audit', href: '/contact?offer=audit-ia-pme&intent=audit', variant: 'primary' },
        { label_fr: 'Landing pages et tunnels', label_en: 'Landing pages and funnels', href: '/services/landing-pages-tunnels', variant: 'ghost' },
      ],
    },
  );
  return typoDeep(sections);
};

/** Tableau exact rendu par `src/pages/ressources/exemples-landing-pages.astro`. */
export const exemplesSections: any[] = buildSections();

export const EXEMPLES_SEO_TITLE = typo('Landing page exemple : 6 pages réelles analysées');
export const EXEMPLES_DESCRIPTION = typo(
  "Un exemple de landing page par client : six pages réelles, captures du 7 décembre 2026, ce qu'elles font bien et ce qu'on testerait ensuite.",
);
