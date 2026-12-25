// Ressource verrouillée : Modèle de tableau de bord PME.
// Livrée uniquement par e-mail : private/telechargements/modele-tableau-de-bord-pme.pdf.
// Texte du PDF : private/lead-magnets-src/modele-tableau-de-bord-pme/texte.mjs ; génération : node scripts/gen-lead-pdf.mjs modele-tableau-de-bord-pme
// Cette page décrit le document : la relire quand il change. Le nombre de pages se lit dans le PDF livré.
// Faits : Service-Public et guides Waimia, lus le 24 décembre 2026 (sources en fin de PDF) ; aucune valeur de marché.
import type { LeadMagnetPage } from './types';
import { PAGES_PDF } from '../ressources-envoi.generated.ts';

const pages = PAGES_PDF['modele-tableau-de-bord-pme'];

export const data: LeadMagnetPage = {
  slug: "modele-tableau-de-bord-pme",
  title_fr: "Modèle de tableau de bord PME",
  title_en: "SMB dashboard template",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Un tableau de bord de PME à remplir avant de brancher quoi que ce soit : sept chiffres de départ, trois par semaine et quatre par mois. Pour chacun, la question à laquelle il répond, son calcul et l'outil où le prendre. Avec une fiche à remplir et les mots à définir par écrit.",
  promise_en: "An SMB dashboard to fill in before connecting anything: seven starter figures, three per week and four per month. For each one, the question it answers, how it is calculated and the tool to take it from. With a sheet to fill in and the words to define in writing.",
  format_fr: `PDF · ${pages} pages`,
  format_en: `PDF · ${pages} pages`,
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
    { title: "Vos sept chiffres", desc: "La fiche à remplir : pour chaque chiffre, l'outil qui fait foi, qui le présente et sa dernière valeur." },
    { title: "Ce que votre fiche vous dit", desc: "Cinq cas, du CRM à remettre en ordre à « rien à acheter pour l'instant »." },
    { title: "Les trois chiffres de la semaine", desc: "Ventes en cours, trésorerie à venir, délai de paiement, et ce que la loi dit de ce délai." },
    { title: "Les quatre chiffres du mois", desc: "Coût d'un nouveau client, marge par offre, clients gardés, prospects qui signent." },
    { title: "Trois mots à définir par écrit", desc: "Prospect qualifié, période, offre : la question à trancher pour chacun." },
    { title: "Passer du tableur à l'écran", desc: "Une source à la fois, un total de contrôle, et l'IA en dernier." },
  ],
  inside_en: [
    { title: "Your seven figures", desc: "The sheet to fill in: for each figure, the tool that is authoritative, who presents it and its latest value." },
    { title: "What your sheet tells you", desc: "Five cases, from a CRM to put back in order to \"nothing to buy for now\"." },
    { title: "The three weekly figures", desc: "Sales in progress, cash to come, payment delay, and what French law says about that delay." },
    { title: "The four monthly figures", desc: "Cost of a new client, margin per offer, clients kept, prospects who sign." },
    { title: "Three words to define in writing", desc: "Qualified prospect, period, offer: the question to settle for each." },
    { title: "From the spreadsheet to the screen", desc: "One source at a time, a control total, and AI last." },
  ],
  extract_fr: "<p><strong>Extrait : le délai de paiement.</strong> Faut-il relancer plus tôt ?</p><ul><li><strong>Le calcul :</strong> moyenne des jours entre la facture et l'encaissement, sur les factures réglées.</li><li><strong>La source :</strong> la facturation.</li><li><strong>L'alerte :</strong> la moyenne dépasse le délai écrit dans vos contrats.</li></ul>",
  extract_en: "<p><strong>Extract: payment delay.</strong> Should you chase earlier?</p><ul><li><strong>The calculation:</strong> average number of days between invoice and payment, over paid invoices.</li><li><strong>The source:</strong> billing.</li><li><strong>The warning sign:</strong> the average exceeds the period written in your contracts.</li></ul>",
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
  updatedAt: '2026-12-25',
};
