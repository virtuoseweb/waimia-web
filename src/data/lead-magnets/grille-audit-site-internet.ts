// Ressource verrouillée : Grille d'audit de site internet (corriger ou refaire).
// Livrée uniquement par e-mail : private/telechargements/grille-audit-site-internet.pdf.
// Texte du PDF : private/lead-magnets-src/grille-audit-site-internet/texte.mjs ; génération : node scripts/gen-lead-pdf.mjs grille-audit-site-internet
// Cette page décrit le document : la relire quand il change. Le nombre de pages se lit dans le PDF livré.
// Faits : web.dev, Google, OpenAI, Service-Public et CNIL (sources datées en fin de PDF) ; prix Waimia : src/data/pricing.ts.
import type { LeadMagnetPage } from './types';
import { PRICING_TOKENS } from '../pricing.ts';
import { PAGES_PDF } from '../ressources-envoi.generated.ts';

const pages = PAGES_PDF['grille-audit-site-internet'];

export const data: LeadMagnetPage = {
  slug: 'grille-audit-site-internet',
  title_fr: "Grille d'audit de site internet : corriger ou refaire",
  title_en: 'Website audit grid: fix it or rebuild it',
  kicker_fr: 'PDF · Dirigeants et responsables de PME',
  kicker_en: 'PDF · SMB owners and managers',
  promise_fr: "Un audit de site web passe huit points en revue : le bouton de contact, l'arrivée des demandes, la vitesse, la lecture sur téléphone, la présence dans Google, les contenus, le texte que les IA savent lire, le nom de domaine et la sauvegarde. Comptez 45 minutes, votre site ouvert sur un téléphone. Trois questions décident ensuite : corriger, ou refaire.",
  promise_en: "Fix your website or rebuild it: this audit grid helps you decide in 45 minutes. Eight points to check, with the gesture or free tool that verifies them and the warning sign to look for, then three questions that decide on the rebuild.",
  format_fr: `PDF · ${pages} pages`,
  format_en: `PDF · ${pages} pages`,
  forWho_fr: [
    "Vous dirigez une petite entreprise, votre site date, et on vous propose de tout refaire.",
    "Vous vous occupez du marketing ou des ventes, et le site amène trop peu de demandes.",
    "Vous préparez l'audit interne du site, puis son cahier des charges, et vous devez justifier une refonte ou l'écarter.",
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
    "<p><strong>Extrait : ce qui se corrige, et ce qui vient de l'outil.</strong> Trois sujets sur cinq :</p><ul><li><strong>Les demandes.</strong> Un bouton se déplace, un envoi se répare. Un modèle de page qui impose le parcours, non.</li><li><strong>Google.</strong> Un blocage oublié se lève. Des adresses que l'outil refuse de modifier, non.</li><li><strong>Les contenus.</strong> Un texte se réécrit. S'il faut un développeur à chaque fois, c'est l'outil qui bloque.</li></ul>",
  extract_en:
    '<p><strong>Extract: speed.</strong> Three thresholds to read on mobile, according to web.dev:</p>' +
    '<ul>' +
    '<li><strong>Largest element load (LCP)</strong>: 2.5 seconds at most.</li>' +
    '<li><strong>Responsiveness (INP)</strong>: 200 milliseconds at most.</li>' +
    '<li><strong>Layout shift (CLS)</strong>: 0.1 at most.</li>' +
    '</ul>' +
    '<p>The threshold is measured at the 75th percentile of page loads, separately on mobile and desktop. Meeting these thresholds guarantees no ranking.</p>',
  body_fr:
    "<h2 id=\"huit-points\">Les huit points d'un audit de site web, et le geste qui vérifie chacun</h2>\n<p>Pas besoin de savoir coder. Prenez votre téléphone, et faites comme si vous cherchiez votre propre entreprise.</p>\n<table><thead><tr><th>Le point</th><th>Le geste</th></tr></thead><tbody>\n<tr><td>1. Le bouton de contact</td><td>Ouvrez l'accueil sur un téléphone. Le voyez-vous sans faire défiler ?</td></tr>\n<tr><td>2. L'arrivée des demandes</td><td>Envoyez un message par votre formulaire, depuis une adresse personnelle. Notez qui le reçoit, et quand</td></tr>\n<tr><td>3. La vitesse</td><td>Collez votre adresse dans PageSpeed Insights, l'outil gratuit de Google</td></tr>\n<tr><td>4. La lecture sur téléphone</td><td>Tout doit se lire et se remplir sans zoomer. Google classe votre site <a href=\"https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing?hl=fr\" rel=\"noopener noreferrer\" target=\"_blank\">d'après cette version</a></td></tr>\n<tr><td>5. La présence dans Google</td><td>Dans Search Console, ouvrez « Indexation des pages » et lisez <a href=\"https://support.google.com/webmasters/answer/7440203?hl=fr\" rel=\"noopener noreferrer\" target=\"_blank\">la raison donnée</a> pour chaque page écartée</td></tr>\n<tr><td>6. Les contenus</td><td>Cherchez une offre arrêtée, un ancien prix, un salarié parti</td></tr>\n<tr><td>7. Le texte que les IA savent lire</td><td>Sélectionnez vos prix à la souris. S'ils ne se laissent pas prendre, ce sont des images</td></tr>\n<tr><td>8. Le domaine et la sauvegarde</td><td>Demandez à quel nom est le nom de domaine, et quand la sauvegarde a été restaurée pour la dernière fois</td></tr>\n</tbody></table>\n<p>Commencez par le deuxième. Un formulaire muet perd des clients dès ce soir, le reste attendra demain. Finissez par le pied de page : <a href=\"https://entreprendre.service-public.gouv.fr/vosdroits/F37351\" rel=\"noopener noreferrer\" target=\"_blank\">mentions légales présentes</a>, cookies <a href=\"https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ\" rel=\"noopener noreferrer\" target=\"_blank\">aussi faciles à refuser qu'à accepter</a>. Le signal d'alerte de chaque point est dans la grille.</p>\n<h2 id=\"core-web-vitals\">Core Web Vitals : trois mesures de vitesse, trois seuils</h2>\n<p>Les Core Web Vitals sont les mesures que Google publie pour juger si une page est agréable à utiliser. PageSpeed Insights les relève à partir d'une simple adresse.</p>\n<table><thead><tr><th>La mesure</th><th>Ce qu'elle regarde</th><th>Le seuil</th></tr></thead><tbody>\n<tr><td>LCP</td><td>Le temps d'affichage du plus grand élément de l'écran</td><td>2,5 secondes au plus</td></tr>\n<tr><td>INP</td><td>Le temps de réponse quand vous touchez un bouton</td><td>200 millisecondes au plus</td></tr>\n<tr><td>CLS</td><td>Les sauts de la page pendant qu'elle se charge</td><td>0,1 au plus</td></tr>\n</tbody></table>\n<p>Ces seuils viennent de <a href=\"https://web.dev/articles/vitals\" rel=\"noopener noreferrer\" target=\"_blank\">web.dev</a>, le site de Google pour ceux qui construisent des sites. Trois visites sur quatre doivent les tenir, sur téléphone et sur ordinateur, comptées à part.</p>\n<p>Un site peu visité n'y verra peut-être pas l'INP. L'outil le relève <a href=\"https://developers.google.com/speed/docs/insights/v5/about?hl=fr\" rel=\"noopener noreferrer\" target=\"_blank\">chez de vrais visiteurs, sur 28 jours</a>, et il en faut assez. Il donne aussi une note sur 100, bonne à partir de 90 : regardez les seuils d'abord. Les tenir ne promet aucune place dans Google.</p>\n<h2 id=\"corriger-ou-refaire\">Corriger ou refaire : trois questions, un seul « oui » suffit</h2>\n<ol>\n<li>Une fois les photos allégées et les extensions retirées, le site reste-t-il lent ?</li>\n<li>Les mises à jour cassent-elles des pages ?</li>\n<li>Faut-il un développeur pour changer un texte ?</li>\n</ol>\n<p>Un « oui », et la refonte se défend : c'est l'outil qui bloque. Trois « non », et vous corrigez. Un graphisme démodé ne justifie pas, à lui seul, de tout refaire.</p>\n<p>Un formulaire muet et des photos trop lourdes, par exemple, se réparent. Une équipe qui attend un développeur pour changer un horaire a besoin d'une IA branchée sur son site, ou d'un autre site.</p>\n<p>Une sauvegarde jamais essayée se règle par l'<a href=\"/services/maintenance-growth\">entretien du site</a>, sans refonte. Si l'équipe doit tout modifier seule, regardez d'abord <a href=\"/services/wordpress\">si une IA peut se brancher sur le site actuel</a>. Et si vous refaites, préparez les <a href=\"/blog/refonte-site-seo-sans-perdre-trafic\">redirections</a> avant la maquette : elles mènent chaque ancienne adresse à la nouvelle, et vous gardent vos places dans Google.</p>\n<h2 id=\"outils-gratuits\">Deux outils d'audit gratuits suffisent, avec un téléphone</h2>\n<ul>\n<li><strong>PageSpeed Insights</strong> mesure la vitesse, sans compte.</li>\n<li><strong>Search Console</strong> montre ce que Google voit de vos pages. Il faut lui prouver, une fois, que le site est à vous.</li>\n</ul>\n<p>Les outils d'audit automatiques ajoutent un score et une longue checklist. Aucun ne vous dira si le site amène des clients, ni s'il mérite d'être refait.</p>\n<p>Pour les assistants IA, ouvrez votresite.fr/robots.txt, le fichier qui dit quels robots peuvent lire le site. Chez OpenAI, <a href=\"https://developers.openai.com/api/docs/bots\" rel=\"noopener noreferrer\" target=\"_blank\">deux robots se règlent à part</a> : OAI-SearchBot pour les réponses de ChatGPT, GPTBot pour l'entraînement de ses modèles. Chez Google, <a href=\"https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=fr\" rel=\"noopener noreferrer\" target=\"_blank\">aucun fichier spécial n'est demandé</a> : les réponses de son intelligence artificielle s'appuient sur les pages que son moteur connaît déjà.</p>\n<h2 id=\"se-faire-aider\">Faites-vous aider quand la réponse est « je ne sais pas »</h2>\n<p>Tant qu'une des trois questions reste sans réponse, ne signez aucun devis de refonte. Nous la vérifions avec vous, sur votre site, pendant 45 minutes de visio, gratuites. Vous recevez ensuite le premier chantier par écrit.</p>\n<p>La grille reste une revue à l'œil nu. Elle ne juge ni la sécurité, ni l'accessibilité, ni le détail de vos obligations légales : ces sujets demandent un audit à part.</p>\n<p>Et s'il vous manque un espace client, un calcul de prix ou un suivi de dossiers, c'est un logiciel qu'il vous faut. Décrivez-le dans notre <a href=\"/ressources/outils/modele-cahier-des-charges-application-metier\">cahier des charges d'application métier</a>.</p>\n<p>Pour commencer seul, dès aujourd'hui, <a href=\"#recevoir-le-fichier\">recevez la grille</a>.</p>",
  faq_fr: [
    {
      q: "Combien coûte un audit de site internet ?",
      a: `Avec cette grille, 45 minutes de votre temps. Avec nous, la même durée, en visio, et rien à payer non plus. Si le site est à refaire, le prix est fixe : ${PRICING_TOKENS['prix.web.site.vitrine']} € HT pour cinq pages, ${PRICING_TOKENS['prix.web.site.boutique']} € HT pour une boutique, ${PRICING_TOKENS['prix.web.site.complet']} € HT pour un site complet.`,
    },
    {
      q: "La grille remplace-t-elle un audit SEO technique ?",
      a: "Non. La grille sert à décider de la suite. L'<a href=\"/services/audit-seo-technique\">audit SEO technique</a> explore le site page par page et rend une liste d'actions classées. La première peut conclure qu'il faut le second.",
    },
    {
      q: "Qui doit remplir la grille, moi ou mon prestataire ?",
      a: "Vous, la première fois. Le bouton, la demande d'essai et les prix se vérifient sans lui. Posez-lui ensuite ce qu'il est seul à savoir : à quel nom est le domaine, et quand la sauvegarde a été restaurée. S'il ne sait pas répondre, notez-le : c'est déjà un résultat.",
    },
    {
      q: "Quand refaire l'audit ?",
      a: "Après chaque série de corrections, avec la même fiche : vous comparez deux dates. Puis une fois par an, ou le mois où les demandes baissent.",
    },
    {
      q: "Que devient mon adresse e-mail ?",
      a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre de Waimia que si vous cochez la case prévue. Désinscription en un clic.",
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
  seoTitle_fr: "Audit de site web : la grille gratuite en 8 points",
  seoTitle_en: 'Website audit grid: fix it or rebuild it (free PDF)',
  seoDescription_fr: "Grille d'audit de site internet en PDF : huit points à contrôler, comment vérifier chacun, et trois questions pour choisir entre corriger et refaire.",
  seoDescription_en: "Website audit grid as a free PDF: eight points to check, how to verify each one, and three questions to choose between fixing and rebuilding.",
  publishedAt: '2026-10-16',
  updatedAt: '2026-12-25',
};
