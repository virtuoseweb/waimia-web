// Ressource verrouillée : Grille d'audit de visibilité dans les moteurs IA.
// Livrée uniquement par e-mail : private/telechargements/grille-audit-visibilite-ia-geo.pdf.
// Texte du PDF : private/lead-magnets-src/grille-audit-visibilite-ia-geo/texte.mjs ; génération : node scripts/gen-lead-pdf.mjs grille-audit-visibilite-ia-geo
// Cette page décrit le document : la relire quand il change. Le nombre de pages se lit dans le PDF livré.
// Faits : pages d'OpenAI, d'Anthropic, de Perplexity, de Google et de Cloudflare (sources datées en fin de PDF).
import type { LeadMagnetPage } from './types';
import { PAGES_PDF } from '../ressources-envoi.generated.ts';

const pages = PAGES_PDF['grille-audit-visibilite-ia-geo'];

export const data: LeadMagnetPage = {
  slug: "grille-audit-visibilite-ia-geo",
  title_fr: "Grille d'audit de visibilité dans les moteurs IA",
  title_en: "AI search visibility audit grid",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Les assistants IA peuvent-ils vous citer ? Une grille d'audit en trois contrôles, sans outil payant : l'accès des robots, ce que dit votre page d'offre, les réponses réelles de quatre assistants à dix questions de client. Avec la fiche de relevé et ce qu'il faut corriger en premier.",
  promise_en: "Can AI assistants cite you? An audit grid in three checks, no paid tool: crawler access, what your offer page says, the real answers of four assistants to ten client questions. With the reading sheet and what to fix first.",
  format_fr: `PDF · ${pages} pages`,
  format_en: `PDF · ${pages} pages`,
  forWho_fr: [
    "Le dirigeant de PME qui veut savoir si ChatGPT, Claude, Perplexity ou Google le recommandent quand on cherche son métier.",
    "Le responsable marketing qui doit faire l'état des lieux avant de payer une agence GEO.",
    "Le référent web qui veut vérifier que son robots.txt et son pare-feu ne l'ont pas rendu invisible.",
  ],
  forWho_en: [
    "The SMB owner who wants to know whether ChatGPT, Claude, Perplexity or Google recommend them when people search their trade.",
    "The marketing lead who must take stock before paying a GEO agency.",
    "The web lead who wants to check that their robots.txt and firewall have not made the site invisible.",
  ],
  inside_fr: [
    { title: "Vos trois contrôles", desc: "La fiche à remplir : quatre points d'accès, cinq points de votre page d'offre, dix questions à poser aux assistants." },
    { title: "Ce que votre fiche vous dit", desc: "Cinq cas, à lire dans l'ordre : l'accès, une erreur sur vous, la page d'offre, trop peu de citations, ou rien à corriger." },
    { title: "Qui lit votre site", desc: "Les robots d'OpenAI, d'Anthropic et de Perplexity, le réglage de Google, celui de Cloudflare, et la question à envoyer à votre hébergeur." },
    { title: "Poser les dix questions", desc: "Une session sans historique, trois passages par assistant, et un journal de vos corrections." },
    { title: "Cinq signaux d'alerte chez un prestataire", desc: "Première place garantie, accès à son nom, liens achetés sans vous le dire : ce qu'il faut repérer avant de payer." },
  ],
  inside_en: [
    { title: "Your three checks", desc: "The sheet to fill in: four access points, five points of your offer page, ten questions to ask the assistants." },
    { title: "What your sheet tells you", desc: "Five cases, to read in order: access, a mistake about you, the offer page, too few citations, or nothing to fix." },
    { title: "Who reads your site", desc: "The OpenAI, Anthropic and Perplexity crawlers, Google's setting, Cloudflare's, and the question to send to your host." },
    { title: "Asking the ten questions", desc: "A session without history, three runs per assistant, and a log of your corrections." },
    { title: "Five warning signs in a vendor", desc: "A guaranteed first place, access in their name, links bought without telling you: what to spot before paying." },
  ],
  extract_fr: "<p><strong>Extrait : qui lit votre site.</strong> Un éditeur a plusieurs robots : certains lisent pour répondre, d'autres pour entraîner un modèle.</p><ul><li>Sans OAI-SearchBot, votre site n'est pas affiché dans les réponses de la recherche de ChatGPT. Comptez environ 24 heures pour un changement.</li><li>Bloquer Claude-SearchBot peut réduire votre visibilité et l'exactitude de ce que Claude dit de vous.</li><li>Refuser l'entraînement ne vous retire pas des réponses de ChatGPT ou de Claude. Chez Google, ce refus coupe aussi les citations dans Gemini.</li></ul>",
  extract_en: "<p><strong>Extract: who reads your site.</strong> Each publisher runs several crawlers: some read in order to answer, others to train a model.</p><ul><li>Without OAI-SearchBot, your site is not shown in ChatGPT search answers. Allow about 24 hours for a change.</li><li>Blocking Claude-SearchBot can reduce your visibility and the accuracy of what Claude says about you.</li><li>Refusing training does not remove you from ChatGPT or Claude answers. At Google, that refusal also cuts citations in Gemini.</li></ul>",
  body_fr: "<h2>Commencez par le fichier robots.txt de votre site</h2>\n<p>Dans votre navigateur, tapez l'adresse de votre site suivie de /robots.txt. Vous lisez un petit fichier texte, qui dit aux robots ce qu'ils ont le droit d'ouvrir. Cherchez trois noms : OAI-SearchBot pour ChatGPT, Claude-SearchBot pour Claude, PerplexityBot pour Perplexity. Un robot absent est autorisé, sauf si une règle générale ferme tout.</p>\n<p>Exemple inventé. Une menuiserie a refait son site au printemps. Pendant les travaux, quelqu'un a fermé le site à tous les robots, et la ligne y est restée. Aucun assistant ne peut citer ses pages comme source, et réécrire ses textes n'y changerait rien. Effacer la ligne prend une minute ; ChatGPT en tient compte en 24 heures environ.</p>\n<h2>Mon entreprise est-elle visible dans les réponses des IA ?</h2>\n<p>Une question posée un matin ne le dit pas : la réponse change d'une fois à l'autre. La grille fait poser dix questions de client, trois fois, à quatre assistants. Chaque question reçoit donc une note sur douze. Vous relevez aussi les noms cités à votre place, et ce que l'assistant raconte de faux sur vous.</p>\n<p>Aucune citation ? Vérifiez l'accès, puis votre page d'offre. Si les deux sont bons, il reste à écrire les réponses qui manquent, seul ou avec une <a href=\"/services/referencement-ia\">agence GEO</a>. Personne ne peut vous garantir une citation : ni ce document, ni nous.</p>\n<h2>Une page d'offre que l'on peut citer</h2>\n<p>La grille regarde cinq choses sur une seule page, celle qui porte votre chiffre d'affaires : ce que vous faites, pour qui et où ; une question en titre avec sa réponse dessous ; un prix ou une fourchette ; une preuve datée avec un nom ; à qui l'offre ne convient pas. Vos clients les cherchent aussi : la page y gagne même si aucun assistant ne la lit.</p>",
  faq_fr: [
    { q: "La grille garantit-elle d'être cité par les IA ?", a: "Non. Google écrit qu'aucune optimisation spéciale n'est requise pour ses fonctions d'IA générative, et aucun éditeur ne promet une citation. La grille vérifie l'accès, le contenu et les réponses." },
    { q: "Faut-il un outil payant ?", a: "Non. L'accès et la page d'offre se contrôlent avec un navigateur, les dix questions avec les assistants eux-mêmes. Comptez environ deux heures pour ces questions." },
    { q: "Remplace-t-elle un audit GEO payant ?", a: "Non. Elle donne l'état des lieux de départ. Un audit payant apporte du temps, la comparaison avec vos concurrents et le classement des pages à reprendre." },
    { q: "Que devient mon adresse e-mail ?", a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic." },
  ],
  faq_en: [
    { q: "Does the grid guarantee AI citations?", a: "No. Google states that no special optimisation is required for its generative AI features, and no publisher promises a citation. The grid checks access, content and answers." },
    { q: "Do I need a paid tool?", a: "No. Access and the offer page are checked with a browser, the ten questions with the assistants themselves. Allow about two hours for those questions." },
    { q: "Does it replace a paid GEO audit?", a: "No. It gives the starting point. A paid audit brings time, a comparison with your competitors and a ranking of pages to rework." },
    { q: "What happens to my email address?", a: "It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click." },
  ],
  relatedPages: ["/ressources/guides/audit-geo-pme", "/services/referencement-ia", "/ressources/outils/grille-audit-site-internet"],
  seoTitle_fr: "Audit de visibilité dans les IA : grille GEO (PDF)",
  seoTitle_en: "AI search visibility audit grid: GEO (free PDF)",
  seoDescription_fr: "Grille d'audit GEO en PDF : accès des robots, contenu de votre page d'offre, réponses de quatre assistants IA, fiche de relevé. Sans outil payant.",
  seoDescription_en: "GEO audit grid as a free PDF: crawler access, the content of your offer page, the answers of four AI assistants, reading sheet. No paid tool.",
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-25',
};
