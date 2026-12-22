// Ressource verrouillée : Modèle de cahier des charges d'une application métier.
// Livrée uniquement par e-mail : private/telechargements/modele-cahier-des-charges-application-metier.pdf (PDF A4, 8 pages).
// Source : private/lead-magnets-src/modele-cahier-des-charges-application-metier/index.html ; génération :
// node scripts/gen-lead-pdf.mjs modele-cahier-des-charges-application-metier --footer "Modèle de cahier des charges d'une application métier · waimia.com"
// Faits : documentation d'éditeurs et sources publiques relevées dans les guides Waimia correspondants
// (voir la liste des sources en fin de PDF) ; aucun prix ni chiffre de marché.
import type { LeadMagnetPage } from './types';

export const data: LeadMagnetPage = {
  slug: "modele-cahier-des-charges-application-metier",
  title_fr: "Modèle de cahier des charges d'une application métier",
  title_en: "Business app specification template",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Un cahier des charges d'application métier interne, prêt à remplir avec ceux qui l'utiliseront : les objets du métier, les règles, les droits, les intégrations, la reprise du tableur, la recette. Avec le test pour acheter ou faire développer, et les questions à poser au prestataire.",
  promise_en: "A specification template for an internal business app, ready to fill in with its future users: business objects, rules, permissions, integrations, taking over the spreadsheet, acceptance. With the buy-or-build test and the questions to ask the vendor.",
  format_fr: "PDF A4 · 8 pages",
  format_en: "A4 PDF · 8 pages",
  forWho_fr: [
    "Le dirigeant de PME dont l'activité tourne sur un tableur ou un outil qu'on contourne, et qui veut passer à une vraie application.",
    "Le responsable métier chargé d'écrire le besoin avant de consulter des prestataires.",
    "Le référent numérique qui compare un logiciel du marché et un développement sur mesure sur le même document.",
  ],
  forWho_en: [
    "The SMB owner whose business runs on a spreadsheet or on a tool people work around, and who wants a real app.",
    "The business lead who must write the need before consulting vendors.",
    "The digital lead comparing off-the-shelf software and custom development on one document.",
  ],
  inside_fr: [
    { title: "Comment utiliser ce modèle", desc: "Le déroulé, les étiquettes Source et Pratique, et ce que le modèle ne chiffre pas." },
    { title: "Acheter ou faire développer", desc: "Le test en trois cases et ce que veut dire « application métier »." },
    { title: "Rubriques 1 à 3", desc: "Contexte, objets du métier avec leurs états, règles métier avec leurs exceptions." },
    { title: "Rubriques 4 à 6", desc: "Utilisateurs et droits, trois parcours de bout en bout, intégrations." },
    { title: "Rubriques 7 à 10", desc: "Reprise des données, sécurité, propriété et réversibilité, critères de recette." },
    { title: "Pilotage et questions au prestataire", desc: "Le déroulé à exiger, neuf questions et les pièces à joindre." },
  ],
  inside_en: [
    { title: "How to use the template", desc: "The routine, the Source and Practice labels, and what the template does not price." },
    { title: "Buy or build", desc: "The three-box test and what a business app means." },
    { title: "Sections 1 to 3", desc: "Context, business objects and their states, business rules and their exceptions." },
    { title: "Sections 4 to 6", desc: "Users and permissions, three end-to-end journeys, integrations." },
    { title: "Sections 7 to 10", desc: "Data migration, security, ownership and reversibility, acceptance criteria." },
    { title: "Delivery and vendor questions", desc: "The routine to require, nine questions and the documents to attach." },
  ],
  extract_fr: "<p><strong>Extrait du chapitre 2 : acheter ou faire développer.</strong> Ma règle : achetez par défaut. Faites développer si l'une de ces trois conditions est vraie.</p><ul><li>Le process est propre à votre métier : aucun logiciel du marché ne le porte tel quel.</li><li>L'outil doit se brancher à vos autres logiciels.</li><li>Le contournement (exports, ressaisies, tableur à côté) coûte plus que la construction.</li></ul><p>Si aucune n'est vraie, regardez d'abord un logiciel du marché.</p>",
  extract_en: "<p><strong>Extract from chapter 2: buy or build.</strong> My rule: buy by default. Build when one of these three conditions holds.</p><ul><li>The process is specific to your trade: no off-the-shelf software carries it as is.</li><li>The tool must connect to your other software.</li><li>The workaround (exports, re-keying, a side spreadsheet) costs more than building.</li></ul><p>If none holds, look at off-the-shelf software first.</p>",
  faq_fr: [
    { q: "Le modèle donne-t-il le prix d'une application métier ?", a: "Non. Un cahier des charges sans besoin précis ne se chiffre pas honnêtement, et aucun prix de marché n'y figure. Il sert justement à obtenir des devis comparables." },
    { q: "Sert-il aussi à comparer des logiciels du marché ?", a: "Oui. Les mêmes rubriques et les neuf questions du dernier chapitre servent à évaluer un éditeur comme un prestataire." },
    { q: "Qui doit le remplir ?", a: "Les futurs utilisateurs, avec vous. Les règles métier viennent de ceux qui font le travail, pas de la direction." },
    { q: "Que devient mon adresse e-mail ?", a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic." },
  ],
  faq_en: [
    { q: "Does the template give the price of a business app?", a: "No. A specification without a precise need cannot be priced honestly, and no market price appears. Its purpose is to get comparable quotes." },
    { q: "Can it also compare off-the-shelf software?", a: "Yes. The same sections and the nine questions in the last chapter work for a software publisher as well as for a developer." },
    { q: "Who should fill it in?", a: "The future users, with you. Business rules come from the people who do the work, not from management." },
    { q: "What happens to my email address?", a: "It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click." },
  ],
  relatedPages: ["/blog/application-metier-exemples-pme", "/services/applications-internes", "/ressources/outils/calculateur-roi-ia"],
  seoTitle_fr: "Cahier des charges d'application métier : modèle (PDF)",
  seoTitle_en: "Business app specification template (free PDF)",
  seoDescription_fr: "Modèle de cahier des charges d'application métier en PDF : objets, règles, droits, intégrations, reprise, recette. Acheter ou développer. Gratuit.",
  seoDescription_en: "Business app specification template as a free PDF: objects, rules, permissions, integrations, migration, acceptance. Buy or build.",
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
};
