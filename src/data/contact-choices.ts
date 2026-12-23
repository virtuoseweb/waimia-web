import { z } from 'zod';

/** Besoins proposés dans le formulaire de contact (`besoin`), tirés des services du site. */
export const CONTACT_BESOINS = [
  { value: 'agents-ia', label: 'Agents IA' },
  { value: 'automatisation', label: 'Automatisation de tâches' },
  { value: 'integration-ia', label: 'Intégration de Claude ou ChatGPT' },
  { value: 'application', label: 'Application sur mesure' },
  { value: 'site-web', label: 'Site web' },
  { value: 'formation', label: 'Formation' },
  { value: 'autre', label: 'Autre' },
] as const;

/** Tranches de budget proposées dans le formulaire de contact (`budget`). */
export const CONTACT_BUDGETS = [
  { value: 'moins-2000', label: 'Moins de 2 000 €' },
  { value: '2000-5000', label: '2 000 à 5 000 €' },
  { value: '5000-10000', label: '5 000 à 10 000 €' },
  { value: '10000-30000', label: '10 000 à 30 000 €' },
  { value: 'plus-30000', label: 'Plus de 30 000 €' },
  { value: 'a-definir', label: 'À définir' },
] as const;

const valeurs = <T extends readonly { value: string }[]>(liste: T) =>
  liste.map((o) => o.value) as [T[number]['value'], ...T[number]['value'][]];

/**
 * Choix fermé facultatif : champ vide ou absent = pas de choix ; valeur hors liste = ignorée
 * (jamais écrite dans l'e-mail interne), la demande part quand même.
 */
const choixFerme = <T extends readonly { value: string }[]>(liste: T) =>
  z.preprocess((v) => (v === '' ? undefined : v), z.enum(valeurs(liste)).optional().catch(undefined));

export const BesoinSchema = choixFerme(CONTACT_BESOINS);
export const BudgetSchema = choixFerme(CONTACT_BUDGETS);

/** Case facultative de la lettre dans les formulaires de contact (`newsletter`), jamais cochée d'avance. */
export const LETTRE_LABEL = {
  fr: 'Je veux aussi recevoir la lettre de Waimia, une fois par mois au plus.',
  en: 'I also want to receive the Waimia newsletter, once a month at most.',
} as const;
/** `true`, ou « on » d'un formulaire. Une valeur inattendue vaut un refus : la demande part quand même. */
export const LettreSchema = z.union([z.boolean(), z.literal('on'), z.literal('true')]).optional().catch(undefined);

export const libelleBesoin = (v?: string) => CONTACT_BESOINS.find((o) => o.value === v)?.label;
export const libelleBudget = (v?: string) => CONTACT_BUDGETS.find((o) => o.value === v)?.label;
