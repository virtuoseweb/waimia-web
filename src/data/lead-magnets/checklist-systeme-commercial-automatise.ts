// Ressource verrouillée : Checklist d'un système commercial automatisé.
// Livrée uniquement par e-mail : private/telechargements/checklist-systeme-commercial-automatise.pdf.
// Texte du PDF : private/lead-magnets-src/checklist-systeme-commercial-automatise/texte.mjs ; génération : node scripts/gen-lead-pdf.mjs checklist-systeme-commercial-automatise
// Cette page décrit le document : la relire quand il change. Le nombre de pages se lit dans le PDF livré.
// Faits : Service-Public et guides Waimia, relus le 24 décembre 2026 (sources en fin de PDF) ; aucun chiffre de marché.
import type { LeadMagnetPage } from './types';
import { PAGES_PDF } from '../ressources-envoi.generated.ts';

const pages = PAGES_PDF['checklist-systeme-commercial-automatise'];

export const data: LeadMagnetPage = {
  slug: "checklist-systeme-commercial-automatise",
  title_fr: "Checklist d'un système commercial automatisé",
  title_en: "Automated sales system checklist",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Avant d'automatiser vos relances, votre CRM ou vos devis, faites cinq tests sur vos vraies demandes : arrivée, suivi, relances, devis, mesure. La première étape sans « Oui » est celle à réparer d'abord. Viennent ensuite les points à vérifier et les signaux d'alerte.",
  promise_en: "Before automating your follow-ups, CRM or quotes, run five tests on your real requests: arrival, tracking, follow-ups, quotes, measurement. The first step without a \"Yes\" is the one to repair first. Then come the points to check and the warning signs.",
  format_fr: `PDF · ${pages} pages`,
  format_en: `PDF · ${pages} pages`,
  forWho_fr: [
    "Le dirigeant de PME qui sent que des demandes se perdent, sans savoir où.",
    "Le responsable commercial qui veut automatiser les relances et les devis sans envoyer un message au mauvais moment.",
    "Le référent numérique qui évalue un CRM ou un outil de relance et cherche les questions à poser.",
  ],
  forWho_en: [
    "The SMB owner who senses requests are getting lost, without knowing where.",
    "The sales lead who wants to automate follow-ups and quotes without sending a message at the wrong time.",
    "The digital lead evaluating a CRM or follow-up tool and looking for the questions to ask.",
  ],
  inside_fr: [
    { title: "Vos cinq tests", desc: "La fiche à remplir : cinq étapes vérifiées sur un cas réel, puis trois chiffres à relever pendant une semaine." },
    { title: "Ce que votre fiche vous dit", desc: "La première étape qui lâche, ce qu'il faut y réparer, et la page qui l'explique." },
    { title: "Les demandes et leur suivi", desc: "Canaux, étapes, champs, responsable : comment vérifier chaque point, et le signal d'alerte." },
    { title: "Les relances", desc: "Trois messages pour un devis sans réponse, ce qui les rend utiles, et le refus noté en un clic." },
    { title: "Le devis", desc: "Le prix vient du catalogue, une personne l'envoie, et neuf activités ont un devis obligatoire." },
    { title: "Un mois de trente devis", desc: "Un exemple de calcul, aux chiffres à remplacer par vos relevés." },
  ],
  inside_en: [
    { title: "Your five tests", desc: "The sheet to fill in: five steps checked on a real case, then three figures to record for a week." },
    { title: "What your sheet tells you", desc: "The first step that fails, what to repair there, and the page that explains it." },
    { title: "Requests and their tracking", desc: "Channels, stages, fields, owner: how to check each point, and the warning sign." },
    { title: "Follow-ups", desc: "Three messages for a quote left unanswered, what makes them useful, and a refusal recorded in one click." },
    { title: "The quote", desc: "The price comes from the catalogue, a person sends it, and nine activities have a mandatory quote." },
    { title: "A month of thirty quotes", desc: "A worked example, with figures to replace with your own." },
  ],
  extract_fr: "<p><strong>Extrait : le devis.</strong> L'IA y sert à une chose : lire une demande en texte libre et en tirer les lignes du devis. Le prix reste un calcul, fait à partir de votre catalogue.</p><ul><li>Changez un prix dans le catalogue, puis refaites un devis : le nouveau prix doit y être.</li><li>Donnez à l'outil une demande volontairement incomplète : il doit poser la question, pas combler le trou.</li><li>Une personne envoie le devis. C'est une offre de contrat, qui vous engage dès que le client l'a accepté, selon Service-Public.</li></ul>",
  extract_en: "<p><strong>Extract: the quote.</strong> AI is useful there for one thing: reading a free-text request and drawing the lines of the quote from it. The price remains a calculation, made from your catalogue.</p><ul><li>Change a price in the catalogue, then make a quote again: the new price must be in it.</li><li>Give the tool a deliberately incomplete request: it must ask the question, not fill the gap.</li><li>A person sends the quote. It is an offer to contract, which binds you as soon as the client has accepted it, according to Service-Public.</li></ul>",
  body_fr: "<h2>Faites l'essai lundi : trois demandes, une par canal</h2>\n<p>Envoyez-vous trois demandes sous un autre nom : une par le formulaire du site, une par e-mail, une au téléphone. Jeudi, regardez où elles sont arrivées, qui les suit et quelle réponse est partie.</p>\n<p>Elles sont au même endroit, avec un nom et une date ? L'arrivée et le suivi tiennent, passez aux relances. Il en manque une ? Arrêtez-vous là : une demande perdue à l'arrivée ne sera jamais relancée, et aucun outil de relance ne la retrouvera.</p>\n<p>Si les demandes se dispersent entre trois boîtes, la réparation commence par un seul fichier clients. C'est le travail d'un <a href=\"/services/crm-scoring-routing\">intégrateur CRM</a> ; pour deux vendeurs, un tableau partagé suffit au début.</p>\n<h2>Exemple : le rappel de trop</h2>\n<p>Exemple inventé. Un chauffagiste envoie un devis le 3 du mois. Le 8, un rappel part tout seul : bien. Le 10, le client dit oui au téléphone, et personne ne le note. Le 15, il reçoit un second rappel pour un devis déjà accepté. Le test « Relances » de la checklist vise ce trou-là : un rappel doit s'arrêter dès que le client répond, même de vive voix.</p>\n<h2>Faut-il un CRM avant d'automatiser ?</h2>\n<p>Pas forcément. Il faut un seul endroit où chaque demande a un responsable et une prochaine date. Un CRM mal tenu fait pire qu'un tableur, parce qu'il laisse croire que tout est suivi. Relevez d'abord trois chiffres pendant une semaine : le délai avant la première réponse utile, le temps passé par devis, le nombre de devis sans prochaine date.</p>",
  faq_fr: [
    { q: "La checklist choisit-elle mon CRM ?", a: "Non. Les mêmes questions servent à comparer des outils, mais le choix reste le vôtre." },
    { q: "Dit-elle combien de temps l'automatisation fait gagner ?", a: "Non. Elle donne la méthode de relevé et un exemple illustratif, aux chiffres étiquetés comme hypothèses. Les chiffres qui comptent sont les vôtres." },
    { q: "Couvre-t-elle les règles de la prospection par e-mail ?", a: "Non. Elle traite les demandes qui arrivent et leur suivi, pas la recherche de nouveaux clients. Ce n'est pas un avis juridique." },
    { q: "Que devient mon adresse e-mail ?", a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic." },
  ],
  faq_en: [
    { q: "Does the checklist pick my CRM?", a: "No. The same questions help compare tools, but the choice stays yours." },
    { q: "Does it say how much time automation saves?", a: "No. It gives the measurement method and an illustrative example with figures labelled as assumptions. The figures that matter are yours." },
    { q: "Does it cover email prospecting rules?", a: "No. It deals with incoming requests and how they are followed up, not with finding new clients. It is not legal advice." },
    { q: "What happens to my email address?", a: "It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click." },
  ],
  relatedPages: ["/ressources/guides/devis-automatise", "/services/crm-scoring-routing", "/ressources/outils/calculateur-roi-ia"],
  seoTitle_fr: "Checklist d'un système commercial automatisé (PDF)",
  seoTitle_en: "Automated sales system checklist (free PDF)",
  seoDescription_fr: "Checklist en PDF pour automatiser votre système commercial : demandes, CRM, relances, devis, mesure. Vérifications et signaux d'alerte. Gratuit.",
  seoDescription_en: "Free PDF checklist to automate your sales system: requests, CRM, follow-ups, quotes, measurement. Checks and warning signs.",
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-25',
};
