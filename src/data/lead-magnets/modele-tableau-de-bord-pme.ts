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
  promise_fr: "Ce modèle de tableau de bord suit sept chiffres d'une PME : trois par semaine, ventes en cours, trésorerie à venir et délai de paiement ; quatre par mois, coût d'un nouveau client, marge par offre, clients gardés et prospects qui signent. Pour chacun, il donne la question, le calcul et l'outil où le prendre.",
  promise_en: "An SMB dashboard to fill in before connecting anything: seven starter figures, three per week and four per month. For each one, the question it answers, how it is calculated and the tool to take it from. With a sheet to fill in and the words to define in writing.",
  format_fr: `PDF · ${pages} pages`,
  format_en: `PDF · ${pages} pages`,
  forWho_fr: [
    "Vous dirigez une PME, et chaque réunion commence par une enquête sur le bon chiffre.",
    "Vous tenez la facturation ou la compta, et vous rapprochez les totaux à la main.",
    "Vous préparez un projet de reporting, et vous voulez savoir quoi mesurer avant de choisir l'outil.",
  ],
  forWho_en: [
    "The SMB owner whose management meeting turns into a hunt for the right number.",
    "The administrative or finance lead who must reconcile billing, CRM and accounting.",
    "The digital lead preparing a reporting brief who wants to define what is measured before choosing the tool.",
  ],
  inside_fr: [
    { title: "Vos sept chiffres", desc: "La fiche à remplir : l'outil qui fait foi, la personne qui présente le chiffre, sa dernière valeur." },
    { title: "Ce que votre fiche vous dit", desc: "Cinq cas, du CRM (votre fichier clients) à remettre en ordre jusqu'à « rien à acheter pour l'instant »." },
    { title: "Les trois chiffres de la semaine", desc: "Ventes en cours, trésorerie à venir, délai de paiement, et ce que la loi dit de ce délai." },
    { title: "Les quatre chiffres du mois", desc: "Coût d'un nouveau client, marge par offre, clients gardés, prospects qui signent." },
    { title: "Trois mots à définir par écrit", desc: "Prospect qualifié, période, offre : la question à trancher pour chacun." },
    { title: "Passer du tableur à l'écran", desc: "Une source à la fois, un total de contrôle, et l'intelligence artificielle en dernier." },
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
  body_fr: "<h2 id=\"remplir\">Remplissez-le à la main d'abord, avec ceux qui saisissent</h2>\n<p>Réunissez la personne qui vend, celle qui facture et celle qui tient la compta. Une ligne par chiffre : où le prendre, qui le présente, sa dernière valeur. Ce que personne ne sait reste vide, et c'est la meilleure information de la séance.</p>\n<p>Puis relisez-le chaque semaine, le même jour. Au bout d'un mois, vous savez quelles définitions tiennent.</p>\n<h2 id=\"exemple\">Un exemple rempli : ce que sept chiffres font décider un lundi</h2>\n<p>Exemple inventé, pour montrer le calcul : une petite entreprise d'entretien et de dépannage.</p>\n<table><caption>Le chiffre, son calcul, la décision</caption><thead><tr><th>Le chiffre</th><th>Ce lundi</th><th>Ce qu'elle décide</th></tr></thead><tbody>\n<tr><td>Ventes en cours</td><td>10 000 € à une chance sur deux, 12 000 € à une chance sur quatre : 8 000 €</td><td>Prospecter cette semaine</td></tr>\n<tr><td>Trésorerie à 30 jours</td><td>30 000 € en banque, 12 000 € attendus, 26 000 € à payer : 16 000 €</td><td>Repousser l'achat du véhicule</td></tr>\n<tr><td>Délai de paiement</td><td>Trois factures réglées en 30, 45 et 75 jours : 50 jours</td><td>Appeler le client à 75 jours</td></tr>\n<tr><td>Coût d'un nouveau client</td><td>2 400 € de publicité, d'outils et de temps, quatre clients : 600 €</td><td>Garder le canal qui en a amené trois</td></tr>\n<tr><td>Marge par offre</td><td>Entretien, 5 000 € facturés, 3 000 € de coûts directs : 40 %</td><td>Proposer l'entretien après chaque dépannage</td></tr>\n<tr><td>Clients gardés</td><td>46 clients sur 50 : 92 %</td><td>Rappeler les quatre partis</td></tr>\n<tr><td>Prospects qui signent</td><td>4 sur 16 demandes sérieuses : 25 %</td><td>Chercher à quelle étape partent les douze autres</td></tr>\n</tbody></table>\n<h2 id=\"choisir\">Gardez les chiffres qui vous feraient changer d'avis</h2>\n<p>Posez la même question devant chacun : s'il doublait demain, que ferais-je ? « Rien » ? Il sort de la fiche. Les abonnés, les vues et les e-mails envoyés partent souvent à ce moment-là.</p>\n<p>Un chiffre que personne ne veut présenter sort aussi. Les sept du modèle sont un point de départ, et notre article explique <a href=\"/blog/tableau-de-bord-pme-quelles-donnees-suivre\">quels indicateurs suivre</a>, formule par formule.</p>\n<h2 id=\"apres-le-tableur\">Quand le remplir devient pesant, branchez vos logiciels</h2>\n<p>Deux signes : quelqu'un refait les exports chaque lundi, ou deux totaux ne tombent jamais d'accord. C'est le moment du <a href=\"/services/donnees-reporting\">reporting automatisé</a> : les mêmes chiffres, relevés la nuit, avec une alerte quand une source se tait. Commencez par un seul, celui qui vous coûte le plus de réunions.</p>\n<p>Votre tableur suffit ? Gardez-le.</p>",
  body_en: "<h2 id=\"remplir\">Remplissez-le à la main d'abord, avec ceux qui saisissent</h2>\n<p>Réunissez la personne qui vend, celle qui facture et celle qui tient la compta. Une ligne par chiffre : où le prendre, qui le présente, sa dernière valeur. Ce que personne ne sait reste vide, et c'est la meilleure information de la séance.</p>\n<p>Puis relisez-le chaque semaine, le même jour. Au bout d'un mois, vous savez quelles définitions tiennent.</p>\n<h2 id=\"exemple\">Un exemple rempli : ce que sept chiffres font décider un lundi</h2>\n<p>Exemple inventé, pour montrer le calcul : une petite entreprise d'entretien et de dépannage.</p>\n<table><caption>Le chiffre, son calcul, la décision</caption><thead><tr><th>Le chiffre</th><th>Ce lundi</th><th>Ce qu'elle décide</th></tr></thead><tbody>\n<tr><td>Ventes en cours</td><td>10 000 € à une chance sur deux, 12 000 € à une chance sur quatre : 8 000 €</td><td>Prospecter cette semaine</td></tr>\n<tr><td>Trésorerie à 30 jours</td><td>30 000 € en banque, 12 000 € attendus, 26 000 € à payer : 16 000 €</td><td>Repousser l'achat du véhicule</td></tr>\n<tr><td>Délai de paiement</td><td>Trois factures réglées en 30, 45 et 75 jours : 50 jours</td><td>Appeler le client à 75 jours</td></tr>\n<tr><td>Coût d'un nouveau client</td><td>2 400 € de publicité, d'outils et de temps, quatre clients : 600 €</td><td>Garder le canal qui en a amené trois</td></tr>\n<tr><td>Marge par offre</td><td>Entretien, 5 000 € facturés, 3 000 € de coûts directs : 40 %</td><td>Proposer l'entretien après chaque dépannage</td></tr>\n<tr><td>Clients gardés</td><td>46 clients sur 50 : 92 %</td><td>Rappeler les quatre partis</td></tr>\n<tr><td>Prospects qui signent</td><td>4 sur 16 demandes sérieuses : 25 %</td><td>Chercher à quelle étape partent les douze autres</td></tr>\n</tbody></table>\n<h2 id=\"choisir\">Gardez les chiffres qui vous feraient changer d'avis</h2>\n<p>Posez la même question devant chacun : s'il doublait demain, que ferais-je ? « Rien » ? Il sort de la fiche. Les abonnés, les vues et les e-mails envoyés partent souvent à ce moment-là.</p>\n<p>Un chiffre que personne ne veut présenter sort aussi. Les sept du modèle sont un point de départ, et notre article explique <a href=\"/blog/tableau-de-bord-pme-quelles-donnees-suivre\">quels indicateurs suivre</a>, formule par formule.</p>\n<h2 id=\"apres-le-tableur\">Quand le remplir devient pesant, branchez vos logiciels</h2>\n<p>Deux signes : quelqu'un refait les exports chaque lundi, ou deux totaux ne tombent jamais d'accord. C'est le moment du <a href=\"/services/donnees-reporting\">reporting automatisé</a> : les mêmes chiffres, relevés la nuit, avec une alerte quand une source se tait. Commencez par un seul, celui qui vous coûte le plus de réunions.</p>\n<p>Votre tableur suffit ? Gardez-le.</p>",
  faq_fr: [
    { q: "Est-ce un fichier Excel ?", a: "Non, un PDF. Ses sept lignes se recopient dans le tableur de votre choix, Excel ou Google Sheets, et la fiche se remplit aussi au stylo, en réunion." },
    { q: "Donne-t-il des valeurs de référence ?", a: "Non. Vos seuils viennent de vos propres relevés. Aucune valeur de marché n'y figure : une bonne marge dans le bâtiment n'est pas celle d'un cabinet." },
    { q: "Faut-il un outil de visualisation pour l'utiliser ?", a: "Non. Un tableur partagé suffit pour remplir les sept chiffres à la main pendant quelques semaines. L'outil vient après les définitions." },
    { q: "Les formules sont-elles validées par un expert-comptable ?", a: "Ce sont des définitions de travail, à adapter à votre plan comptable. Faites-les valider par le vôtre." },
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
