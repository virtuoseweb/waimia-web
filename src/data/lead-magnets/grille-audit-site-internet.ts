// Ressource verrouillée : Grille d'audit de site internet (corriger ou refaire).
// Livrée uniquement par e-mail : private/telechargements/grille-audit-site-internet.pdf.
// Texte du PDF : private/lead-magnets-src/grille-audit-site-internet/texte.mjs ; génération : node scripts/gen-lead-pdf.mjs grille-audit-site-internet
// Cette page décrit le document : la relire quand il change. Le nombre de pages se lit dans le PDF livré.
// Faits : web.dev, Google, OpenAI, Service-Public et CNIL (sources datées en fin de PDF) ; prix Waimia : src/data/pricing.ts.
import type { LeadMagnetPage } from './types';
import { PAGES_PDF } from '../ressources-envoi.generated.ts';

const pages = PAGES_PDF['grille-audit-site-internet'];

export const data: LeadMagnetPage = {
  slug: 'grille-audit-site-internet',
  title_fr: "Grille d'audit de site internet : corriger ou refaire",
  title_en: 'Website audit grid: fix it or rebuild it',
  kicker_fr: 'PDF · Dirigeants et responsables de PME',
  kicker_en: 'PDF · SMB owners and managers',
  promise_fr: "Corriger votre site internet ou le refaire : cette grille d'audit vous le fait trancher en 45 minutes. Huit points à contrôler, avec le geste ou l'outil gratuit qui les vérifie et le signal d'alerte à repérer, puis trois questions qui décident de la refonte.",
  promise_en: "Fix your website or rebuild it: this audit grid helps you decide in 45 minutes. Eight points to check, with the gesture or free tool that verifies them and the warning sign to look for, then three questions that decide on the rebuild.",
  format_fr: `PDF · ${pages} pages`,
  format_en: `PDF · ${pages} pages`,
  forWho_fr: [
    "Le dirigeant de PME dont le site date, et qui veut savoir s'il faut le corriger ou le refaire avant de demander des devis.",
    "Le responsable marketing ou commercial qui se demande pourquoi le site produit si peu de demandes.",
    "Le référent web qui mène l'audit interne du site avant le cahier des charges, et doit justifier une refonte ou l'écarter.",
  ],
  forWho_en: [
    'The SMB owner whose site is ageing and who wonders whether to fix it or rebuild it before asking for quotes.',
    'The marketing or sales manager who wants to know why the site produces few requests.',
    'The web lead who must prepare a specification and justify a rebuild, or rule it out.',
  ],
  inside_fr: [
    { title: "Votre relevé", desc: "Deux pages à remplir, votre site ouvert sur un téléphone : huit points à contrôler, puis trois questions." },
    { title: "Corriger ou refaire", desc: "Une règle de décision en quatre cas, et les trois situations qui justifient une refonte." },
    { title: "Comment vérifier chaque point", desc: "Contact, vitesse, version téléphone, présence dans Google, assistants IA, accès et sauvegarde, cookies : le geste à faire et le signal d'alerte." },
    { title: "Ce qui se corrige, ce qui vient de la plateforme", desc: "Sujet par sujet, ce qui se règle sans refonte et ce qui tient à l'outil qui fait tourner le site." },
    { title: "Choisir selon qui fera vivre le site", desc: "WordPress, Webflow, Shopify, Lovable ou un site codé : quand choisir chacun, et la limite à connaître." },
    { title: "Avant de refaire, protégez ce qui marche", desc: "Les chiffres à noter, les redirections à préparer, et le prix fixe des trois sites de Waimia." },
  ],
  inside_en: [
    { title: "Your reading", desc: "Two pages to fill in, with your website open on a phone: eight points to check, then three questions." },
    { title: "Fix or rebuild", desc: "A decision rule in four cases, and the three situations that justify a rebuild." },
    { title: "How to check each point", desc: "Contact, speed, phone version, presence in Google, AI assistants, access and backup, cookies: what to do and the warning sign." },
    { title: "What can be fixed, what comes from the platform", desc: "Topic by topic, what is settled without a rebuild and what comes from the tool that runs the site." },
    { title: "Choosing by who will keep the site alive", desc: "WordPress, Webflow, Shopify, Lovable or a coded site: when to choose each, and the limit to know." },
    { title: "Before rebuilding, protect what works", desc: "The figures to note, the redirects to prepare, and the fixed price of Waimia's three websites." },
  ],
  extract_fr:
    "<p><strong>Extrait : la vitesse.</strong> Trois seuils à relever sur mobile, selon web.dev :</p>" +
    '<ul>' +
    '<li><strong>Chargement du plus grand élément (LCP)</strong> : 2,5 secondes au plus.</li>' +
    '<li><strong>Réactivité (INP)</strong> : 200 millisecondes au plus.</li>' +
    '<li><strong>Décalage visuel (CLS)</strong> : 0,1 au plus.</li>' +
    '</ul>' +
    '<p>Le seuil se mesure au 75e centile des chargements, séparément sur mobile et sur ordinateur. Respecter ces seuils ne garantit aucune position.</p>',
  extract_en:
    '<p><strong>Extract: speed.</strong> Three thresholds to read on mobile, according to web.dev:</p>' +
    '<ul>' +
    '<li><strong>Largest element load (LCP)</strong>: 2.5 seconds at most.</li>' +
    '<li><strong>Responsiveness (INP)</strong>: 200 milliseconds at most.</li>' +
    '<li><strong>Layout shift (CLS)</strong>: 0.1 at most.</li>' +
    '</ul>' +
    '<p>The threshold is measured at the 75th percentile of page loads, separately on mobile and desktop. Meeting these thresholds guarantees no ranking.</p>',
  faq_fr: [
    {
      q: "La grille remplace-t-elle un audit SEO technique ?",
      a: "Non. La grille est une revue à vue, que vous faites seul ou avec nous en 45 minutes, pour décider de la suite. L'audit SEO technique explore le site page par page et livre un rapport écrit avec des actions classées. La grille peut conclure qu'il faut le second.",
    },
    {
      q: 'Faut-il des outils payants pour remplir la grille ?',
      a: "Non. Chaque point se vérifie par un geste (ouvrir le site sur un téléphone, envoyer un formulaire de test, lire le fichier robots.txt) ou avec un outil gratuit, comme la Search Console de Google.",
    },
    {
      q: 'La grille dit-elle combien coûte une refonte ?',
      a: "Non. Elle sert à décider s'il faut refaire. Elle donne seulement le prix fixe des trois sites de Waimia ; aucun prix de marché n'y figure.",
    },
    {
      q: 'Que devient mon adresse e-mail ?',
      a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic.",
    },
  ],
  faq_en: [
    {
      q: 'Does the grid replace a technical SEO audit?',
      a: 'No. The grid is an at-a-glance review, which you do alone or with us in 45 minutes, to decide what comes next. The technical SEO audit explores the site page by page and delivers a written report with ranked actions. The grid may conclude that you need the latter.',
    },
    {
      q: 'Do I need paid tools to fill in the grid?',
      a: 'No. Each point is checked with a gesture (open the site on a phone, send a test form, read the robots.txt file) or with a free tool such as Google Search Console.',
    },
    {
      q: 'Does the grid say how much a rebuild costs?',
      a: "No. It helps decide whether to rebuild. It only gives the fixed price of Waimia's three websites. No market price is given.",
    },
    {
      q: 'What happens to my email address?',
      a: 'It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click.',
    },
  ],
  relatedPages: [
    '/ressources/guides/refonte-site-internet',
    '/ressources/guides/cahier-des-charges-site-internet',
    '/services/site-web-ia',
    '/services/audit-seo-technique',
  ],
  seoTitle_fr: "Grille d'audit de site internet : 8 points, 45 minutes (PDF)",
  seoTitle_en: 'Website audit grid: fix it or rebuild it (free PDF)',
  seoDescription_fr: "Grille d'audit de site internet en PDF : huit points à contrôler, comment vérifier chacun, et trois questions pour choisir entre corriger et refaire.",
  seoDescription_en: "Website audit grid as a free PDF: eight points to check, how to verify each one, and three questions to choose between fixing and rebuilding.",
  publishedAt: '2026-10-16',
  updatedAt: '2026-12-25',
};
