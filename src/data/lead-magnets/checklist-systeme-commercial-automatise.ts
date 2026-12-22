// Ressource verrouillée : Checklist d'un système commercial automatisé.
// Livrée uniquement par e-mail : private/telechargements/checklist-systeme-commercial-automatise.pdf (PDF A4, 9 pages).
// Source : private/lead-magnets-src/checklist-systeme-commercial-automatise/index.html ; génération :
// node scripts/gen-lead-pdf.mjs checklist-systeme-commercial-automatise --footer "Checklist d'un système commercial automatisé · waimia.com"
// Faits : documentation d'éditeurs et sources publiques relevées dans les guides Waimia correspondants
// (voir la liste des sources en fin de PDF) ; aucun prix ni chiffre de marché.
import type { LeadMagnetPage } from './types';

export const data: LeadMagnetPage = {
  slug: "checklist-systeme-commercial-automatise",
  title_fr: "Checklist d'un système commercial automatisé",
  title_en: "Automated sales system checklist",
  kicker_fr: "PDF · Dirigeants et responsables de PME",
  kicker_en: "PDF · SMB owners and managers",
  promise_fr: "Avant d'automatiser vos relances, votre CRM ou vos devis, vérifiez la chaîne : cinq maillons à passer en revue, pour chacun la vérification à faire et le signal d'alerte. Une règle de notation dit par où commencer, et ce qu'il faut réparer avant d'automatiser.",
  promise_en: "Before automating your follow-ups, CRM or quotes, check the chain: five links to review, each with the check to run and the warning sign. A scoring rule says where to start and what to repair before automating.",
  format_fr: "PDF A4 · 9 pages",
  format_en: "A4 PDF · 9 pages",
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
    { title: "Comment utiliser la checklist", desc: "Le déroulé, les étiquettes Source et Pratique, et ce que la checklist ne fait pas." },
    { title: "Maillon 1 : l'arrivée des demandes", desc: "Canaux, point d'arrivée unique, accusé de réception, responsable, délai cible." },
    { title: "Maillon 2 : le CRM", desc: "Étapes écrites, prochaine action datée, champs obligatoires, doublons, responsable." },
    { title: "Maillon 3 : les relances", desc: "Moments, arrêt dès la réponse, plafond, message, statut en un clic, tableau des relances." },
    { title: "Maillon 4 : le devis", desc: "Prix par règles et catalogue, envoi par une personne, mentions obligatoires selon Service-Public." },
    { title: "Maillon 5 : la mesure, et la notation", desc: "Délai de réponse, temps par devis, un exemple illustratif, et la règle pour décider par où commencer." },
  ],
  inside_en: [
    { title: "How to use the checklist", desc: "The routine, the Source and Practice labels, and what the checklist does not do." },
    { title: "Link 1: incoming requests", desc: "Channels, single entry point, acknowledgement, owner, target response time." },
    { title: "Link 2: the CRM", desc: "Written stages, dated next action, required fields, duplicates, owner." },
    { title: "Link 3: follow-ups", desc: "Timing, stop on reply, cap, message, one-click status, follow-up table." },
    { title: "Link 4: the quote", desc: "Prices from rules and catalogue, sent by a person, mandatory mentions per Service-Public." },
    { title: "Link 5: measurement, and scoring", desc: "Response time, time per quote, an illustrative example, and the rule for where to start." },
  ],
  extract_fr: "<p><strong>Extrait du maillon 4 : le devis.</strong> Un modèle d'IA n'est utile qu'à un seul endroit de la chaîne : quand la demande arrive en texte libre et qu'un formulaire ne suffit pas.</p><ul><li>Le prix vient du catalogue et des règles, jamais du modèle.</li><li>L'envoi est fait par une personne : le devis est une offre de contrat qui engage le professionnel dès que le client l'a accepté, selon Service-Public.</li><li>Une information manquante donne une question au client, pas une supposition.</li></ul>",
  extract_en: "<p><strong>Extract from link 4: the quote.</strong> An AI model is useful at only one point in the chain: when the request arrives as free text and a form is not enough.</p><ul><li>The price comes from the catalogue and the rules, never from the model.</li><li>A person sends it: a quote is an offer to contract that binds the professional once the client accepts, according to Service-Public.</li><li>Missing information triggers a question to the client, not a guess.</li></ul>",
  faq_fr: [
    { q: "La checklist choisit-elle mon CRM ?", a: "Non. Les mêmes questions servent à comparer des outils, mais le choix reste le vôtre." },
    { q: "Dit-elle combien de temps l'automatisation fait gagner ?", a: "Non. Elle donne la méthode de relevé et un exemple illustratif, aux chiffres étiquetés comme hypothèses. Les chiffres qui comptent sont les vôtres." },
    { q: "Couvre-t-elle les règles de la prospection par e-mail ?", a: "Non. Elle vous rappelle de faire valider vos messages par votre conseil. Ce n'est pas un avis juridique." },
    { q: "Que devient mon adresse e-mail ?", a: "Elle sert à vous envoyer le PDF. Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser. Vous ne recevez la lettre Waimia que si vous cochez la case prévue à cet effet. Désinscription en un clic." },
  ],
  faq_en: [
    { q: "Does the checklist pick my CRM?", a: "No. The same questions help compare tools, but the choice stays yours." },
    { q: "Does it say how much time automation saves?", a: "No. It gives the measurement method and an illustrative example with figures labelled as assumptions. The figures that matter are yours." },
    { q: "Does it cover email prospecting rules?", a: "No. It reminds you to have your messages reviewed by your counsel. It is not legal advice." },
    { q: "What happens to my email address?", a: "It is used to send you the PDF. Any other email is announced under the form, with a way to decline it. You only receive the Waimia letter if you tick the box for it. Unsubscribe in one click." },
  ],
  relatedPages: ["/ressources/guides/devis-automatise", "/services/systeme-commercial", "/ressources/outils/calculateur-roi-ia"],
  seoTitle_fr: "Checklist d'un système commercial automatisé (PDF)",
  seoTitle_en: "Automated sales system checklist (free PDF)",
  seoDescription_fr: "Checklist en PDF pour automatiser votre système commercial : demandes, CRM, relances, devis, mesure. Vérifications et signaux d'alerte. Gratuit.",
  seoDescription_en: "Free PDF checklist to automate your sales system: requests, CRM, follow-ups, quotes, measurement. Checks and warning signs.",
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
};
