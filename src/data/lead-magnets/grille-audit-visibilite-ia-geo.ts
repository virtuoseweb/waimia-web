// Ressource verrouillée : Grille d'audit de visibilité dans les moteurs IA.
// Livrée uniquement par e-mail : private/telechargements/grille-audit-visibilite-ia-geo.pdf (PDF A4, 8 pages).
// Source : private/lead-magnets-src/grille-audit-visibilite-ia-geo/index.html ; génération :
// node scripts/gen-lead-pdf.mjs grille-audit-visibilite-ia-geo --footer "Grille d'audit de visibilité dans les moteurs IA · waimia.com"
// Faits : documentation d'éditeurs et sources publiques relevées dans les guides Waimia correspondants
// (voir la liste des sources en fin de PDF) ; aucun prix ni chiffre de marché.
import type { LeadMagnetPage } from './types';

export const data: LeadMagnetPage = {
  slug: "grille-audit-visibilite-ia-geo",
  title_fr: "Grille d'audit de visibilité dans les moteurs IA",
  title_en: "AI search visibility audit grid",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Les assistants IA peuvent-ils vous citer ? Une grille d'audit en trois blocs, sans outil payant : l'accès des robots, le contenu de cinq pages, les réponses réelles de quatre assistants à vos questions. Avec la feuille de relevé et la lecture des écarts.",
  promise_en: "Can AI assistants cite you? An audit grid in three blocks, no paid tool: crawler access, the content of five pages, the real answers of four assistants to your questions. With the reading sheet and how to interpret the gaps.",
  format_fr: "PDF A4 · 8 pages",
  format_en: "A4 PDF · 8 pages",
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
    { title: "Comment utiliser la grille", desc: "Les trois blocs dans l'ordre, les étiquettes Source et Pratique, et ce que la grille ne garantit pas." },
    { title: "Bloc 1 : l'accès des robots", desc: "Les robots d'OpenAI, d'Anthropic et de Perplexity, ce que dit chaque éditeur et six contrôles." },
    { title: "Bloc 2 : le contenu des pages", desc: "Cinq pages, six questions par page, un tableau de notation." },
    { title: "Bloc 3 : les réponses des assistants", desc: "Dix questions, quatre assistants, trois passages, et la feuille de relevé." },
    { title: "Lire le résultat et décider", desc: "Un tableau constat, lecture, point de départ ; le journal des changements ; cinq signaux d'alerte chez un prestataire." },
  ],
  inside_en: [
    { title: "How to use the grid", desc: "The three blocks in order, the Source and Practice labels, and what the grid does not guarantee." },
    { title: "Block 1: crawler access", desc: "OpenAI, Anthropic and Perplexity crawlers, what each publisher says and six checks." },
    { title: "Block 2: page content", desc: "Five pages, six questions per page, a scoring table." },
    { title: "Block 3: assistant answers", desc: "Ten questions, four assistants, three runs, and the reading sheet." },
    { title: "Read the result and decide", desc: "A table of finding, reading and starting point; the change log; five warning signs in a vendor." },
  ],
  extract_fr: "<p><strong>Extrait du bloc 1 : qui est qui.</strong> Chaque éditeur a plusieurs robots, aux rôles différents.</p><ul><li>Chez OpenAI, un site qui se retire d'OAI-SearchBot n'est pas affiché dans les réponses de la recherche de ChatGPT.</li><li>Anthropic indique que désactiver Claude-SearchBot peut réduire la visibilité du site dans les résultats de ses utilisateurs.</li><li>Après un changement de robots.txt, attendez environ 24 heures avant de refaire le contrôle.</li></ul>",
  extract_en: "<p><strong>Extract from block 1: who is who.</strong> Each publisher runs several crawlers with different roles.</p><ul><li>At OpenAI, a site that opts out of OAI-SearchBot is not shown in ChatGPT search answers.</li><li>Anthropic says that disabling Claude-SearchBot can reduce the site's visibility in its users' results.</li><li>After a robots.txt change, wait about 24 hours before checking again.</li></ul>",
  faq_fr: [
    { q: "La grille garantit-elle d'être cité par les IA ?", a: "Non. Google écrit qu'aucune optimisation spéciale n'est requise pour ses fonctions d'IA générative, et aucun éditeur ne promet une citation. La grille vérifie l'accès, le contenu et les réponses." },
    { q: "Faut-il un outil payant ?", a: "Non. Le bloc 1 se fait avec un navigateur, le bloc 2 avec cinq pages, le bloc 3 avec les assistants, en comptant environ deux heures." },
    { q: "Remplace-t-elle un audit GEO payant ?", a: "Non. Elle donne l'état des lieux de départ. Un audit payant apporte du temps, la comparaison avec vos concurrents et le classement des pages à reprendre." },
    { q: "Que devient mon adresse e-mail ?", a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic." },
  ],
  faq_en: [
    { q: "Does the grid guarantee AI citations?", a: "No. Google states that no special optimisation is required for its generative AI features, and no publisher promises a citation. The grid checks access, content and answers." },
    { q: "Do I need a paid tool?", a: "No. Block 1 needs a browser, block 2 five pages, block 3 the assistants themselves, for about two hours." },
    { q: "Does it replace a paid GEO audit?", a: "No. It gives the starting point. A paid audit brings time, a comparison with your competitors and a ranking of pages to rework." },
    { q: "What happens to my email address?", a: "It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click." },
  ],
  relatedPages: ["/ressources/guides/audit-geo-pme", "/services/systeme-acquisition", "/ressources/outils/grille-audit-site-internet"],
  seoTitle_fr: "Audit de visibilité dans les IA : grille GEO (PDF)",
  seoTitle_en: "AI search visibility audit grid: GEO (free PDF)",
  seoDescription_fr: "Grille d'audit GEO en PDF : accès des robots, contenu de cinq pages, réponses de quatre assistants IA, feuille de relevé. Sans outil payant. Gratuit.",
  seoDescription_en: "GEO audit grid as a free PDF: crawler access, five pages of content, four AI assistants answers, reading sheet. No paid tool.",
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
};
