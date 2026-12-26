// index-formations.mjs : la page /formations. Elle montre toutes les formations que le site sert, et aucune autre : une formation publiée
// sans ligne ici prend la sienne dans son contenu (voir `repli`). Durées et prix viennent de src/data/pricing.ts.
import LISTE from '../donnees/catalogue.mjs';
import { duSite, euros } from '../donnees/code.mjs';
const { AUDIT_DURATION_MIN: MIN, TRAINING_FORMATS } = await duSite(), [COURT, LONG] = TRAINING_FORMATS, ht = (n) => `${euros(n)} HT`, heures = ({ hours }) => `${hours} heures`;

const FORMATIONS = [
  { slug: 'claude', nom: '[Claude](/formations/claude)', tache: "Se servir d'un assistant sans se faire piéger", qui: 'Équipes métier, référents, développeurs',
    dix: "Un niveau sur trois. Au premier, chacun écrit ses consignes et repère une réponse inventée.", vingt: "Deux niveaux à la suite : en plus, un mode d'emploi partagé (skill) pour une tâche qui revient." },
  { slug: 'chatgpt', nom: '[ChatGPT](/formations/chatgpt)', tache: "Donner une méthode à ceux qui s'en servent déjà", qui: 'Équipes métier, référents, développeurs',
    dix: "Le premier niveau : des consignes que toute l'équipe réutilise, et une fiche de règles.", vingt: "Le deuxième en plus : un plugin à vous, qui réunit vos consignes et vos outils, et une tâche menée de bout en bout." },
  { slug: 'ia-entreprise', nom: '[IA en entreprise](/formations/ia-entreprise)', tache: "Décider ce que l'IA a le droit de faire chez vous", qui: 'Direction, équipes, référent',
    dix: "Un parcours. La direction ressort avec des règles écrites et la première tâche à confier à l'IA.", vingt: "Les équipes avec leur référent : des consignes communes, et quelqu'un pour les tenir à jour.", aussi: "Commerce, administratif, support, finance ou RH, sur l'assistant que vous avez choisi.", copilot: "Nous n'avons pas de formation Copilot. Celle-ci en est la plus proche : vos règles, puis la première tâche." },
  { slug: 'ia-hotellerie-restauration', nom: '[Hôtellerie et restauration](/formations/ia-hotellerie-restauration)', tache: 'Répondre aux clients entre deux services', qui: 'Direction, salle, réception',
    dix: "Un établissement : des réponses types essayées sur vos vrais messages, vos règles sur une page.", vingt: "Plusieurs établissements, ou un référent formé en plus.", aussi: "Réservations, avis clients, fiches de poste, sur l'assistant que vous avez choisi." },
  { slug: 'automatisation', nom: '[Automatisation et IA](/formations/automatisation)', tache: "Ne plus recopier d'un logiciel à l'autre", qui: "Équipes qui débutent, à l'aise avec un tableur",
    dix: "Une première automatisation, construite, testée, en service sur une vraie tâche.", vingt: "Une automatisation existante reprise en plus, avec son alerte en cas d'erreur.", aussi: "Relances, copier-coller, e-mails, avec Make, n8n ou l'outil que vous avez déjà." },
  { slug: 'make', nom: '[Make](/formations/make)', tache: 'Lire et corriger soi-même ses automatisations', qui: 'Ventes, marketing, support, gestion',
    dix: "Une automatisation (« scénario ») construite, testée et décrite sur une page.", vingt: "Un scénario existant repris en plus : ses erreurs, son alerte, ce qu'il coûte en crédits." },
  { slug: 'n8n', nom: '[n8n](/formations/n8n)', tache: "Reprendre des automatisations que l'équipe n'ose plus ouvrir", qui: "Profils techniques, ou à l'aise avec la logique",
    dix: "Une automatisation (« workflow ») construite et rendue fiable sur une vraie tâche.", vingt: "Un workflow existant repris en plus, une alerte commune à tous, une fiche d'exploitation." },
  { slug: 'agents-ia', nom: '[Agents IA](/formations/agents-ia)', tache: 'Confier une tâche entière à un agent, en gardant la main', qui: 'Opérations, chefs de projet, développeurs',
    dix: "Avec ou sans code : savoir s'il faut un agent, et écrire ce qu'il aura le droit de faire.", vingt: "Les deux parcours, ou un seul jusqu'au prototype testé sur l'un de vos cas.", aussi: "Avec n8n si personne ne code ; sinon avec Claude, en Python ou en TypeScript." },
  { slug: 'claude-code', nom: '[Claude Code](/formations/claude-code)', tache: "Construire un logiciel avec une IA qui écrit le code", qui: 'Développeurs, et ceux qui ne le sont pas',
    dix: "Le parcours tout public : votre projet, de sa description écrite jusqu'aux tests.", vingt: "Le parcours développeur en entier : plusieurs agents, leurs accès, la mise en production." },
];

const servies = new Map(LISTE.filter((p) => p.genre === 'formations' && !p.noindex).map((p) => [p.slug, p]));
// Son sujet, tiré du titre ; la première phrase de sa description ; et ce qui vaut pour toutes : un programme fixé avec le client.
const majuscule = (t) => (/^\p{L}+\d/u.test(t) ? t : t.charAt(0).toUpperCase() + t.slice(1)), aFixer = 'Le programme se fixe avec vous, avant la signature.';
const repli = (slug, { titre, meta }) => {
  const [intitule] = titre.split(/\s[·:]\s/), nom = majuscule(intitule.replace(/^Formation (?:à l['’]|aux? |en |pour )?/i, '').replace(/ (?:en|pour|pour les) (?:l['’])?(?:entreprises?|équipes|PME)$/i, '')), [phrase] = meta.split(/(?<=[.!?])\s/);
  return { slug, nom: `[${nom}](/formations/${slug})`, tache: majuscule(phrase.replace(/^Formation [^:]*\s:\s/i, '').replace(/\.$/, '')), qui: "Une équipe de la même entreprise", dix: aFixer, vingt: aFixer };
};
const LISTE_DU_JOUR = [...FORMATIONS.filter(({ slug }) => servies.has(slug)), ...[...servies].filter(([slug]) => !FORMATIONS.some((x) => x.slug === slug)).map(([slug, p]) => repli(slug, p))];
const nombre = LISTE_DU_JOUR.length, NOMBRE = ['zéro', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'][nombre] ?? String(nombre);

export default {
  page: { modele: 'index-formations', route: '/formations', requete: 'formation ia', title: `Formation IA : ${nombre} programmes pour TPE et PME, avec prix`,
    description: `Formation IA en entreprise : Claude, ChatGPT, n8n, Make, sur vos cas réels. Formats de ${COURT.hours} ou ${LONG.hours} h, prix par session. Via Akigora, organisme certifié Qualiopi.` },

  sections: [
    { id: 'heros', fond: 'conseil, jour', 
      h1: 'Formation IA : choisissez le programme, il se monte sur vos tâches',
      lede: "La dernière formation a plu à tout le monde. Qui s'en sert encore ?",
      boutons: [['Demander le programme et un devis', '/contact?offer=formation-formations&intent=formation']],
      mention: `Dès ${ht(COURT.price)} la session de ${heures(COURT)}, pour huit personnes au plus.`,
      qui: "**Appel direct avec Simon, sans commercial.** Il vous dira quand une formation ne sert à rien." },

    { id: 'catalogue', fond: 'papier', // chaque ligne porte l'ancre f-<slug> 
      h2: `${majuscule(NOMBRE)} formations IA, et ce que votre équipe saura faire en sortant`,
      reponse: `Waimia forme les équipes de TPE et PME à l'intelligence artificielle, sur leurs propres tâches : Claude, ChatGPT, agents IA, automatisation avec Make ou n8n. **Une session de huit personnes au plus dure ${heures(COURT)} (${ht(COURT.price)}) ou ${heures(LONG)} (${ht(LONG.price)})**, via Akigora, organisme certifié Qualiopi.`,
      cherche: { champ: 'Chercher une formation', alt: 'Outil, métier ou tâche', essayez: 'Par exemple', exemples: ['Copilot', 'tableur', 'hôtel'], rien: `Aucune des ${NOMBRE} formations ne parle de`, conseil: "Retirez un mot ou un choix, ou racontez la tâche à Simon : il vous dira s'il sait former dessus.", aucun: 'Aucune', vide: 'Aucune formation ne réunit ces deux choix.' },
      criteres: [
        { nom: 'Outil', tout: 'Tous les outils', choix: ['Claude', 'ChatGPT', 'Make', 'n8n', 'Un autre assistant'] },
        { nom: 'Métier', tout: 'Tous les métiers', choix: ['Direction', 'Ventes, support, gestion', 'Développeurs', 'Restaurant, hôtel'] },
      ],
      compte: ['une formation', 'formations'], revoir: `Revoir les ${NOMBRE}`,
      session: { alt: 'Durée de la session' },
      durees: TRAINING_FORMATS.map((f) => ({ t: heures(f), prix: ht(f.price) })),
      formations: LISTE_DU_JOUR,
      note: "Vous hésitez entre deux ? Dites-nous la tâche et le nombre de personnes : Simon répond sous 24 heures ouvrées.",
      boutons: [['Demander le programme et un devis', '/contact?offer=formation-formations&intent=formation']] },

    { id: 'prix', fond: 'conseil, jour', 
      h2: `${euros(COURT.price).slice(0, -2)} ou ${ht(LONG.price)} la session, prise en charge à demander avant`,
      base: 'Le prix est le même pour trois personnes ou pour huit.',
      formats: [{ h3: heures(COURT), p: "Un jour et demi environ" }, { h3: heures(LONG), p: "Trois jours environ" }],
      table: { legende: 'Le prix selon le nombre de personnes à former, hors taxes', tetes: ['À former', heures(COURT), heures(LONG)], lignes: [['1 à 8 personnes', 'une session'], ['9 à 16 personnes', 'deux sessions'], ['17 à 24 personnes', 'trois sessions']].map((l, i) => [...l, euros((i + 1) * COURT.price), euros((i + 1) * LONG.price)]) },
      financement: { h3: 'Qui paie, et quand', l: [
        ['Qui décide', "Votre opérateur de compétences (OPCO). Il demande un organisme certifié Qualiopi, comme Akigora ([France compétences](https://www.francecompetences.fr/fiche/qualiopi-lobligation-qualite-en-vigueur-depuis-le-1er-janvier-2022/), règle du 1er janvier 2022)."],
        ['Moins de 50 salariés', "Les OPCO gèrent un fonds réservé aux entreprises de votre taille ([France compétences](https://www.francecompetences.fr/fiche-ruf/le-soutien-au-plan-de-developpement-des-competences-des-entreprises/), 26 février 2026). Sur ce fonds, ils peuvent payer l'organisme à votre place."],
        ['50 salariés et plus', "Demandez à votre OPCO ce que prévoit votre branche. S'il prend une part, vous réglez la facture, puis il vous rembourse ([Atlas](https://www.opco-atlas.fr/actualites/reforme-de-la-tva-ce-qui-change-pour-le-financement-de-vos-formations.html) et [AKTO](https://www.akto.fr/facturation-electronique-tva/), règle du 1er octobre 2026)."],
        ['Quand', "Avant la session. Dans le bâtiment, Constructys ne finance rien sans un dossier complet 15 jours calendaires avant le début (règles 2026)."],
      ] },
      guide: "Le détail est dans notre guide : [financer une formation IA avec l'OPCO](/ressources/guides/financement-formation-ia-opco)." },

    { id: 'lundi', fond: 'papier', 
      h2: 'Une formation IA se juge le lundi suivant',
      texte: ["Une formation à l'intelligence artificielle montre souvent ce que l'outil sait faire. Les nôtres prennent une tâche que votre équipe fait déjà, et ceux qui s'en chargent apprennent à la faire autrement."],
      annonce: "Exemple d'un syndic de copropriété : les pannes lui arrivent par e-mail.",
      temps: [
        { h3: 'Avant', p: "Quelqu'un lit chaque message, cherche l'immeuble, puis recopie tout dans un tableau. Le mot « ascenseur » se cache au troisième paragraphe." },
        { h3: 'Pendant la session', p: "Cette personne construit l'automatisation elle-même, sur d'anciens messages. Elle voit l'IA confondre deux immeubles, et décide de ce qu'il faudra relire." },
        { h3: 'Le lundi suivant', p: "Les pannes du week-end l'attendent, rangées par immeuble. Elle relit, corrige, puis appelle le réparateur." },
      ],
      suite: ["Une session réunit des gens de la même entreprise, sur leurs propres documents, rendus anonymes s'il le faut.", "À la fin, chacun garde ce qu'il a construit : en [restauration](/formations/ia-hotellerie-restauration), des réponses types essayées sur de vrais messages."] },

    { id: 'preuve', fond: 'conseil, nuit', 
      h2: "Chez Balzeo, l'équipe formée tient sa boutique seule",
      cas: "Avant [la migration de Balzeo](/cas-clients/balzeo), cette marque de gourdes ne pouvait pas modifier son site sans un technicien. Deux semaines du projet ont servi au parcours d'achat, aux fiches produits et à la formation. Depuis, l'équipe s'en charge.",
      precision: "Cette formation-là portait sur un site. Avec l'IA, chez [Createca](/cas-clients/createca), l'équipe écrit sa demande : un agent modifie le site et attend son accord.",
      formateur: { h3: 'Simon Beros, ingénieur en systèmes IA, anime toutes les sessions', p: "Former n'est pas son premier métier, mais il l'a déjà fait : deux sessions de groupe, vingt personnes chacune, et la prise en main à la livraison d'un projet, en tête-à-tête ou à deux. Vos sessions, elles, s'arrêtent à huit. Il met en service des automatisations, des agents et des logiciels pour des PME : vos équipes apprennent ce qui tient, et ce qui casse." },
      comparer: "Comparez aussi [organisme, formateur indépendant ou agence](/ressources/comparatifs/formateur-ia-organisme-freelance-agence) : six questions à poser aux trois, nous compris." },

    { id: 'deroule', fond: 'clair', 
      h2: `${MIN} minutes pour choisir, puis ${COURT.hours} ou ${heures(LONG)} de pratique`,
      etapes: [
        { t: "L'audit gratuit", p: "Nous regardons les tâches de l'équipe, son niveau et ses outils." },
        { t: 'Le programme écrit', p: "Les tâches, le groupe et le découpage en séances se fixent avec vous, avant toute signature. Les comptes se préparent aussi : un accès qui manque coûte plus de temps qu'un exercice." },
        { t: 'La session', p: "Simon montre le geste sur une de vos tâches, puis chacun le refait sur la sienne. À distance, ou chez vous si le devis le prévoit." },
      ],
      apres: "Aucun suivi n'est compris ensuite : demandez-le avant le devis. Pour garder l'habitude, remplissez [le plan de montée en compétence IA](/ressources/outils/plan-montee-en-competence-ia-equipe)." },

    { id: 'arbitrage', fond: 'clair', 
      h2: 'Former, faire construire ou attendre : nous vous dirons lequel',
      options: [
        { h3: 'Formez', p: "La compétence doit rester chez vous, et l'équipe s'en servira dans les trois mois." },
        { h3: 'Faites construire', p: "Il vous faut plusieurs automatisations avant d'avoir eu le temps d'apprendre. Confiez-les à [notre agence d'automatisation IA](/services/systemes-operationnels-ia), puis formez ceux qui les maintiendront." },
        { h3: 'Attendez', p: "Aucune tâche à confier à l'IA pour l'instant. Ce qui ne se pratique pas s'oublie." },
      ],
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: `${MIN} minutes en visio. Vous recevez par écrit ce qu'il vaut mieux apprendre, faire construire ou laisser.` },

    { id: 'questions', fond: 'papier', 
      h2: 'Ni CPF, ni date au catalogue : une session par entreprise',
      questions: [
        { q: 'Faut-il avoir choisi un outil avant de se former ?', r: ["Oui, et ouvert des comptes professionnels. Sinon, l'équipe apprend un outil qu'elle n'utilisera pas, ou s'exerce sur des comptes personnels. L'audit gratuit sert à choisir."] },
        { q: 'Formez-vous à Microsoft Copilot ?', r: ["Non. Si vos licences sont déjà payées, la formation IA en entreprise sert à écrire vos règles et à choisir la première tâche. Sinon, lisez d'abord [Claude ou Microsoft Copilot](/blog/claude-microsoft-copilot-pme)."] },
        { q: 'Vos formations IA sont-elles certifiées Qualiopi ?', r: ["Akigora, l'organisme, est certifié et porte l'administratif ; Waimia apporte le formateur et le contenu. Qualiopi ne dit pas si un programme vous convient : lisez-le avant de signer.", "Vous êtes vous-même un [organisme de formation](/secteurs/formation) ? L'IA y prépare conventions, convocations et devis."] },
        { q: 'Nos salariés peuvent-ils utiliser leur CPF ?', r: ["Non, nous ne présentons pas ces sessions comme éligibles. Le CPF peut payer une formation « qui permet d'obtenir une certification professionnelle reconnue » ([Service Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F10705), fiche du 27 juin 2026). Lisez d'abord nos vérifications sur [la formation IA et le CPF](/ressources/guides/financement-formation-ia-opco#cpf)."] },
        { q: 'Et pour former une seule personne ?', r: ["Oui, au prix de la session. Comparez d'abord avec une session inter-entreprises, à date fixe, chez un autre organisme."] },
        { q: "La loi oblige-t-elle à former son équipe à l'IA ?", r: ["Elle demande des mesures pour développer la maîtrise de l'IA chez ceux qui s'en servent : c'est l'article 4 du règlement européen. Ni formation précise ni certificat ne sont imposés ([Commission européenne](https://digital-strategy.ec.europa.eu/fr/faqs/ai-literacy-questions-answers), page lue le 23 décembre 2026). Gardez une trace datée de vos mesures."] },
      ] },

    { id: 'cloture', fond: 'conseil, jour', 
      h2: 'Formons votre équipe sur ses propres tâches',
      texte: "Choisissez une tâche que votre équipe ne veut plus faire comme aujourd'hui. Le programme commencera par elle.",
      boutons: [['Demander le programme et un devis', '/contact?offer=formation-formations&intent=formation'], ["Réserver l'audit gratuit", 'AUDIT']],
      mention: `Le programme arrive avec le prix de la session. L'audit : ${MIN} minutes, puis un compte rendu écrit.`,
      maj: 'Mise à jour le 25 décembre 2026 par [Simon Beros](/equipe/simon-beros).' },
  ],
};
