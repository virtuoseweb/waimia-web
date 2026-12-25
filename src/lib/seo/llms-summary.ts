// Waimia · llms-summary.ts · en-tête de /llms.txt (résumé du site pour les moteurs IA).
//
// Rien n'est recopié à la main : les domaines de l'offre viennent du menu Solutions
// (src/data/sitemap.ts), les prix de la source unique (src/data/pricing.ts), le contact et
// le lien de rendez-vous de src/site.config.ts et src/data/conversion.ts. Un prix ou une
// page qui change met /llms.txt à jour au build suivant.

import { SITE } from '../../site.config';
import { AUDIT_BOOKING_HREF } from '../../data/conversion';
import {
  AUDIT_DURATION_MIN,
  DEPLOYMENT_FLOOR_EUR,
  HOURLY_RATE_EUR,
  MAINTENANCE_PLANS,
  PILOT_FLOOR_EUR,
  SALES_SYSTEM_FLOOR_EUR,
  SALES_SYSTEM_TRIAL_LEADS,
  SCOPING_SPRINT_EUR,
  SCOPING_SPRINT_HOURS,
  TRAINING_FORMATS,
  TRAINING_PRICE_NOTE,
  formatEur,
} from '../../data/pricing';
import { serviceDomains } from './service-catalog';

// Nombre de domaines écrit en lettres : il suit le nombre de colonnes du menu Solutions.
const NUMBER_WORDS_FR = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];

// Espace insécable fine (formatEur) → espace simple : sortie texte brut pour les modèles.
const eur = (value: number) => formatEur(value).replace(/[  ]/g, ' ');

/** Résumé d'une phrase (citation en tête de llms.txt et de llms-full.txt). */
export const LLMS_SUMMARY = `${SITE.name} est un studio IA français qui conçoit, intègre et fait tourner des agents IA, des automatisations et des logiciels sur mesure pour les TPE et PME. Il est spécialisé dans l'écosystème Claude (Anthropic) et dans n8n, et forme les équipes (formations dispensées sous la certification Qualiopi d'Akigora). Fondé par Simon Beros, basé à Bordeaux, il intervient dans toute la France.`;

/** Paragraphes de contexte, dans l'ordre : offre, parcours et prix, formations, garde-fous, contact. */
export function llmsDetails(): string[] {
  const serviceDomainList = serviceDomains();
  const domains = serviceDomainList
    .map((d, i) => `${i + 1}. ${d.name} : ${d.services.map((s) => s.name).join(', ')}.`)
    .join('\n');
  const domainCount = NUMBER_WORDS_FR[serviceDomainList.length] ?? String(serviceDomainList.length);

  const maintenance = MAINTENANCE_PLANS.map(
    (plan) => `  - ${plan.name.fr} (${eur(plan.price)} HT par mois). ${plan.summary.fr}`,
  ).join('\n');
  const training = TRAINING_FORMATS.map((f) => `${f.hours} heures pour ${eur(f.price)} HT`).join(' ou ');
  const path = [
    `- Audit IA : gratuit (${eur(0)}), ${AUDIT_DURATION_MIN} minutes en visio, sans engagement.`,
    `- Sprint de cadrage, facultatif : ${eur(SCOPING_SPRINT_EUR)} HT, ${SCOPING_SPRINT_HOURS} heures, prix fixe, déduit du projet signé sous 30 jours.`,
    `- Pilote (un premier système en production) : dès ${eur(PILOT_FLOOR_EUR)} HT.`,
    `- Déploiement sur mesure : dès ${eur(DEPLOYMENT_FLOOR_EUR)} HT, devis ferme après audit.`,
    `- Maintenance (accompagnement continu), trois paliers mensuels :\n${maintenance}`,
    `- Interventions hors forfait : ${eur(HOURLY_RATE_EUR)} HT de l'heure.`,
    `- Système commercial (prospection automatisée) : dès ${eur(SALES_SYSTEM_FLOOR_EUR)} HT par mois. Essai gratuit : ${SALES_SYSTEM_TRIAL_LEADS} leads, ${eur(0)}.`,
  ].join('\n');

  return [
    `L'offre, en ${domainCount} domaines :\n${domains}`,
    `Le parcours et les prix d'entrée (hors taxes, détail sur ${SITE.url}/tarifs) :\n${path}`,
    `Formations : deux formats, ${training}. ${TRAINING_PRICE_NOTE.fr}. Formations dispensées via Akigora, organisme certifié Qualiopi. Prise en charge possible selon votre situation.`,
    'Garde-fous : RGPD et AI Act pris en compte dès la conception, validation humaine sur les actions sensibles, journal des actions, code et workflows transférés au client en fin de mission.',
    `Qui : Simon Beros, ingénieur en systèmes IA, travaille avec les équipes métier du client et fait appel à un partenaire quand il faut un autre savoir-faire (${SITE.url}/equipe/simon-beros).`,
    `Contact : ${SITE.email}. Prise de rendez-vous pour l'audit gratuit : ${SITE.url}${AUDIT_BOOKING_HREF}`,
    `Chaque lien ci-dessous pointe la version markdown d'une page publique. L'URL canonique est la même sans l'extension .md. Contenu complet en un seul fichier : ${SITE.url}/llms-full.txt`,
  ];
}
