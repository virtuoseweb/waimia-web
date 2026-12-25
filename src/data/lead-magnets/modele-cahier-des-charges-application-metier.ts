// Ressource verrouillée : Modèle de cahier des charges d'une application métier.
// Livrée uniquement par e-mail : private/telechargements/modele-cahier-des-charges-application-metier.pdf.
// Texte du PDF : private/lead-magnets-src/modele-cahier-des-charges-application-metier/texte.mjs ; génération : node scripts/gen-lead-pdf.mjs modele-cahier-des-charges-application-metier
// Cette page décrit le document : la relire quand il change. Le nombre de pages se lit dans le PDF livré.
// Faits : Microsoft Learn et guides Waimia, lus le 24 décembre 2026 (sources en fin de PDF) ; aucun prix de marché.
import type { LeadMagnetPage } from './types';
import { PAGES_PDF } from '../ressources-envoi.generated.ts';

const pages = PAGES_PDF['modele-cahier-des-charges-application-metier'];

export const data: LeadMagnetPage = {
  slug: "modele-cahier-des-charges-application-metier",
  title_fr: "Modèle de cahier des charges d'une application métier",
  title_en: "Business app specification template",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Un cahier des charges d'application métier, à remplir en deux pages avec ceux qui l'utiliseront : ce que l'outil doit permettre, ce qu'il suit, vos règles, qui voit quoi, et trois cas réels pour le tester. Avec le test pour acheter ou faire développer, et les questions à poser au prestataire.",
  promise_en: "A business app specification to fill in on two pages with its future users: what the tool must allow, what it tracks, your rules, who sees what, and three real cases to test it. With the buy-or-build test and the questions to ask the vendor.",
  format_fr: `PDF · ${pages} pages`,
  format_en: `PDF · ${pages} pages`,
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
    { title: "Votre besoin", desc: "La fiche de deux pages : ce que l'outil doit permettre, vos règles et leurs exceptions, un parcours, les logiciels à relier, trois cas pour tester." },
    { title: "Ce que votre fiche vous dit", desc: "Quatre cas : garder votre outil, décider du sort d'un logiciel, compléter la fiche, ou demander un devis." },
    { title: "Acheter ou faire développer", desc: "Le test en trois cases, et le moment où un développement se justifie." },
    { title: "Ce qui doit être écrit au contrat", desc: "Tout reprendre un jour, savoir où sont les données, une sauvegarde déjà restaurée, des droits qui suivent le rôle de chacun." },
    { title: "Six questions à poser au prestataire", desc: "Arrêt de son activité, désaccord à la livraison, règles à tenir à jour, connexions comprises, licences, cas semblable." },
    { title: "Le déroulé à exiger", desc: "Une maquette validée, des étapes testées sur vos cas, une reprise des données vérifiée, et les pièces à joindre à votre demande." },
  ],
  inside_en: [
    { title: "Your need", desc: "The two-page sheet: what the tool must allow, your rules and their exceptions, one journey, the software to connect, three cases to test." },
    { title: "What your sheet tells you", desc: "Four cases: keep your tool, decide what happens to an existing software, complete the sheet, or ask for a quote." },
    { title: "Buy or build", desc: "The three-box test, and when custom development is justified." },
    { title: "What must be written in the contract", desc: "Taking everything back one day, knowing where the data is, a backup already restored, rights that follow each role." },
    { title: "Six questions to ask the vendor", desc: "End of their business, disagreement at delivery, rules to keep up to date, connections included, licences, a similar case." },
    { title: "The steps to require", desc: "A mockup approved first, stages tested on your cases, a checked data migration, and the documents to attach to your request." },
  ],
  extract_fr: "<p><strong>Extrait : acheter ou faire développer.</strong> Achetez par défaut. Puis regardez lesquelles de ces trois phrases sont vraies :</p><ul><li>Aucun logiciel du marché ne fait ce travail tel quel.</li><li>L'outil doit se brancher à d'autres logiciels.</li><li>Chaque semaine, quelqu'un recopie des données d'un outil à l'autre.</li></ul><p>Aucune : regardez un logiciel du marché. Une ou deux : faites chiffrer les deux options sur la même fiche. Les trois : un développement se justifie.</p>",
  extract_en: "<p><strong>Extract: buy or build.</strong> Buy by default. Then see which of these three statements are true:</p><ul><li>No off-the-shelf software does this work as is.</li><li>The tool must connect to other software.</li><li>Every week, someone copies data from one tool to another.</li></ul><p>None: look at off-the-shelf software. One or two: have both options priced on the same sheet. All three: custom development is justified.</p>",
  faq_fr: [
    { q: "Le modèle donne-t-il le prix d'une application métier ?", a: "Non, il ne chiffre pas votre projet et ne donne aucun prix de marché. Il dit seulement à partir de quel montant démarre un premier système chez Waimia. Il sert à obtenir des devis comparables." },
    { q: "Sert-il aussi à comparer des logiciels du marché ?", a: "Oui. La même fiche et les six questions au prestataire servent à évaluer un éditeur de logiciel." },
    { q: "Qui doit le remplir ?", a: "Les futurs utilisateurs, avec vous. Les règles métier viennent de ceux qui font le travail, pas de la direction." },
    { q: "Que devient mon adresse e-mail ?", a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic." },
  ],
  faq_en: [
    { q: "Does the template give the price of a business app?", a: "No, it does not price your project and gives no market price. It only says from what amount a first system starts at Waimia. Its purpose is to get comparable quotes." },
    { q: "Can it also compare off-the-shelf software?", a: "Yes. The same sheet and the six questions to the vendor work for a software publisher." },
    { q: "Who should fill it in?", a: "The future users, with you. Business rules come from the people who do the work, not from management." },
    { q: "What happens to my email address?", a: "It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click." },
  ],
  relatedPages: ["/blog/application-metier-exemples-pme", "/services/applications-internes", "/ressources/outils/calculateur-roi-ia"],
  seoTitle_fr: "Cahier des charges d'application métier : modèle (PDF)",
  seoTitle_en: "Business app specification template (free PDF)",
  seoDescription_fr: "Modèle de cahier des charges d'application métier en PDF : besoin, règles, droits, logiciels à relier, cas de test. Acheter ou développer. Gratuit.",
  seoDescription_en: "Business app specification template as a free PDF: need, rules, rights, software to connect, test cases. Buy or build.",
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-25',
};
