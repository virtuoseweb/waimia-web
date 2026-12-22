// Ressource verrouillée : Modèle de tableau de bord PME.
// Livrée uniquement par e-mail : private/telechargements/modele-tableau-de-bord-pme.pdf (PDF A4, 7 pages).
// Source : private/lead-magnets-src/modele-tableau-de-bord-pme/index.html ; génération :
// node scripts/gen-lead-pdf.mjs modele-tableau-de-bord-pme --footer "Modèle de tableau de bord PME · waimia.com"
// Faits : documentation d'éditeurs et sources publiques relevées dans les guides Waimia correspondants
// (voir la liste des sources en fin de PDF) ; aucun prix ni chiffre de marché.
import type { LeadMagnetPage } from './types';

export const data: LeadMagnetPage = {
  slug: "modele-tableau-de-bord-pme",
  title_fr: "Modèle de tableau de bord PME",
  title_en: "SMB dashboard template",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Un tableau de bord de PME à remplir sur papier avant de brancher quoi que ce soit : une fiche par indicateur, sept indicateurs de départ avec leur formule, leur source et leur rythme, les définitions communes et un calendrier de lecture.",
  promise_en: "An SMB dashboard to fill in on paper before connecting anything: one sheet per indicator, seven starter indicators with their formula, source and rhythm, shared definitions and a reading calendar.",
  format_fr: "PDF A4 · 7 pages",
  format_en: "A4 PDF · 7 pages",
  forWho_fr: [
    "Le dirigeant de PME dont la réunion de direction tourne à l'enquête sur le bon chiffre.",
    "Le responsable administratif ou financier qui doit réconcilier la facturation, le CRM et la comptabilité.",
    "Le référent numérique qui prépare un cahier des charges de reporting et veut définir ce qu'on mesure avant de choisir l'outil.",
  ],
  forWho_en: [
    "The SMB owner whose management meeting turns into a hunt for the right number.",
    "The administrative or finance lead who must reconcile billing, CRM and accounting.",
    "The digital lead preparing a reporting brief who wants to define what is measured before choosing the tool.",
  ],
  inside_fr: [
    { title: "Comment utiliser ce modèle", desc: "Le déroulé, les étiquettes Source et Pratique, et ce que le modèle ne fait pas." },
    { title: "La fiche d'un indicateur", desc: "Huit lignes : nom, décision éclairée, formule, source, rythme, responsable, seuil, limite." },
    { title: "Les sept indicateurs de départ", desc: "Pipeline, coût d'acquisition, marge par offre, trésorerie, délai de paiement, rétention, conversion." },
    { title: "Les définitions communes", desc: "Client, prospect qualifié, vente, période, offre : les questions à trancher par écrit, et la cartographie des sources." },
    { title: "Rythme, responsables et premier écran", desc: "Le calendrier de lecture et le passage du papier à l'écran, en quatre étapes." },
  ],
  inside_en: [
    { title: "How to use the template", desc: "The routine, the Source and Practice labels, and what the template does not do." },
    { title: "The indicator sheet", desc: "Eight lines: name, decision it informs, formula, source, rhythm, owner, threshold, limit." },
    { title: "The seven starter indicators", desc: "Pipeline, acquisition cost, margin per offer, cash forecast, payment delay, retention, conversion." },
    { title: "Shared definitions", desc: "Customer, qualified prospect, sale, period, offer: the questions to settle in writing, and the source map." },
    { title: "Rhythm, owners and first screen", desc: "The reading calendar and the move from paper to screen, in four steps." },
  ],
  extract_fr: "<p><strong>Extrait du chapitre 3 : le délai de paiement moyen.</strong> Un indicateur sans formule écrite est un chiffre que chacun lit à sa façon.</p><ul><li><strong>Formule :</strong> moyenne des jours entre la date de facture et la date d'encaissement, sur les factures réglées.</li><li><strong>Où il vit :</strong> la facturation.</li><li><strong>Décision éclairée :</strong> faut-il relancer plus tôt, revoir les conditions ?</li></ul>",
  extract_en: "<p><strong>Extract from chapter 3: average payment delay.</strong> An indicator without a written formula is a number each person reads in their own way.</p><ul><li><strong>Formula:</strong> average number of days between invoice date and payment date, over paid invoices.</li><li><strong>Where it lives:</strong> billing.</li><li><strong>Decision it informs:</strong> should we chase earlier, or review terms?</li></ul>",
  faq_fr: [
    { q: "Le modèle donne-t-il des valeurs de référence ?", a: "Non. Vos seuils viennent de vos propres relevés. Aucune valeur de marché n'y figure." },
    { q: "Faut-il un outil de visualisation pour l'utiliser ?", a: "Non. Un tableur partagé suffit pour remplir les sept chiffres à la main pendant quelques semaines. L'outil vient après les définitions." },
    { q: "Les formules sont-elles validées par un expert-comptable ?", a: "Ce sont des définitions de travail à adapter à votre plan comptable. Faites-les valider par votre expert-comptable." },
    { q: "Que devient mon adresse e-mail ?", a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic." },
  ],
  faq_en: [
    { q: "Does the template give benchmark values?", a: "No. Your thresholds come from your own readings. No market value appears." },
    { q: "Do I need a visualisation tool?", a: "No. A shared spreadsheet is enough to fill in the seven numbers by hand for a few weeks. The tool comes after the definitions." },
    { q: "Are the formulas validated by an accountant?", a: "They are working definitions to adapt to your chart of accounts. Have your accountant validate them." },
    { q: "What happens to my email address?", a: "It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click." },
  ],
  relatedPages: ["/blog/tableau-de-bord-pme-quelles-donnees-suivre", "/services/donnees-reporting", "/ressources/outils/calculateur-roi-ia"],
  seoTitle_fr: "Modèle de tableau de bord PME : 7 indicateurs (PDF)",
  seoTitle_en: "SMB dashboard template: 7 indicators (free PDF)",
  seoDescription_fr: "Modèle de tableau de bord PME en PDF : sept indicateurs avec formule, source et fréquence, fiche à remplir, définitions communes. Gratuit.",
  seoDescription_en: "SMB dashboard template as a free PDF: seven indicators with formula, source and frequency, a sheet to fill in, shared definitions.",
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
};
