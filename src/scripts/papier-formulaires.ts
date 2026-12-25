/**
 * Formulaires des pages du nouveau design (layouts/Papier.astro). packages/papier/formulaires.mjs a posé
 * leur adresse, le piège et `_t` ; ici ils partent en JSON, et la page dit ce que le serveur a répondu.
 * Sans ce script, le navigateur envoie le formulaire lui-même (src/lib/native-form.ts).
 *
 * La lettre du pied et la demande d'une page de campagne ont leur propre script : il appelle
 * window.wmEnvoi(form) et garde ses états. Les formulaires de ressource n'en ont pas : il est ici.
 *
 * Un outil joint ce que le visiteur a rempli. Avant l'envoi, le formulaire émet `cv:collect` ; le script de
 * la page complète `detail` (lignes `summary`, phrase `headline`, réponses brutes `result` que le serveur
 * recalcule pour le rapport PDF) ou pose `error`, et rien ne part.
 */
import type { LeadSource } from '../lib/lead-source';
import { SITE } from '../site.config';

interface Reponse {
  ok: boolean;
  /** Phrase à lire : elle passe avant celle de la page. Un échec en a toujours une, avec notre adresse. */
  message?: string;
  /** Le serveur refuse l'adresse e-mail : c'est elle que le visiteur doit corriger. */
  adresse?: boolean;
  /** Rapport d'un outil : à télécharger tout de suite, ou `null` s'il n'a pas pu être fabriqué. */
  pdf?: { base64: string; filename?: string } | null;
}
/** Ce qu'un outil joint à la demande (mêmes noms que l'API). */
interface Recolte {
  slug: string;
  summary: Array<{ label: string; value: string }>;
  headline: string;
  result?: unknown;
  error: string;
}
declare global {
  interface Window {
    wmEnvoi?: (form: HTMLFormElement) => Promise<Reponse>;
    wmLeadSource?: () => LeadSource;
    wmTrack?: (nom: string) => void;
  }
}

/** Ce que la mesure d'audience compte, une fois la demande reçue. Mêmes noms que les anciens formulaires. */
const SUIVI: Record<string, string> = {
  '/api/newsletter': 'newsletter_signup',
  '/api/lead-magnet': 'lead_magnet_requested',
  '/api/contact': 'contact_submitted',
};

const echec = (phrase = 'L’envoi n’a pas abouti. Réessayez.'): Reponse => ({
  ok: false,
  message: phrase.includes(SITE.email) ? phrase : `${phrase} Vous pouvez aussi écrire à ${SITE.email}.`,
});

/** Vrai dès qu'une page de remerciement va s'ouvrir. */
let part = false;

async function envoie(form: HTMLFormElement, joint: Record<string, unknown> = {}): Promise<Reponse> {
  const adresse = new URL(form.action).pathname;
  const corps: Record<string, unknown> = {};
  for (const [cle, valeur] of new FormData(form)) {
    if (typeof valeur !== 'string') continue;
    const texte = valeur.trim();
    // Un champ facultatif laissé vide ne part pas ; le piège et l'heure partent toujours.
    if (texte || cle === 'website' || cle === '_t') corps[cle] = texte;
  }
  for (const c of form.querySelectorAll<HTMLInputElement>('input[type="checkbox"][name]')) corps[c.name] = c.checked;
  corps.source = window.wmLeadSource?.();
  Object.assign(corps, joint);

  try {
    const reponse = await fetch(adresse, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps) });
    const lu = (await reponse.json()) as { ok?: boolean; message?: string; code?: string; error?: string; redirect?: string; delivered?: boolean; pdf?: Reponse['pdf'] };
    if (!reponse.ok || !lu.ok) return { ...echec(lu.error), adresse: lu.code === 'invalid_email' };
    // Un succès sans suite nommée : la demande est tenue pour suspecte (src/lib/honeypot.ts). L'équipe l'a
    // reçue, mais rien n'est parti tout seul : la page ne promet donc ni document ni redirection.
    if (!lu.redirect && !lu.message && !lu.delivered) return { ok: true, message: 'Votre demande est bien arrivée. Nous vous répondons par e-mail.' };
    window.wmTrack?.(SUIVI[adresse]);
    if (lu.redirect) {
      part = true;
      setTimeout(() => location.assign(lu.redirect as string), 1200);
    }
    return { ok: true, message: lu.message, pdf: lu.pdf };
  } catch {
    return echec(); // réseau coupé, ou réponse illisible : rien ne prouve que la demande soit arrivée
  }
}
window.wmEnvoi = (form) => envoie(form);

// Revenir de la page de remerciement rend la page comme on l'a quittée, « Redirection… » compris : elle repart à neuf.
addEventListener('pageshow', (e) => { if (e.persisted && part) location.reload(); });

const ADRESSE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Le rapport revient avec la réponse du serveur, qui n'en garde pas de copie : on le donne sans attendre l'e-mail. */
function boutonDuRapport({ base64, filename = 'rapport-waimia.pdf' }: NonNullable<Reponse['pdf']>): HTMLButtonElement {
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.className = 'btn';
  bouton.dataset.rapport = '';
  bouton.textContent = 'Télécharger mon rapport (PDF)';
  bouton.addEventListener('click', () => {
    const adresse = URL.createObjectURL(new Blob([Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))], { type: 'application/pdf' }));
    const lien = Object.assign(document.createElement('a'), { href: adresse, download: filename });
    document.body.append(lien);
    lien.click();
    lien.remove();
    setTimeout(() => URL.revokeObjectURL(adresse), 4000);
  });
  return bouton;
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-envoi="ressource"]')) {
  const email = form.elements.namedItem('email') as HTMLInputElement;
  const bouton = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const dit = form.querySelector<HTMLElement>('.fo-dit')!;
  const mot = bouton.textContent;
  form.noValidate = true;
  email.setAttribute('aria-describedby', (dit.id = `${form.id}-dit`));

  /** `erreur` : l'adresse est à corriger. `echec` : l'envoi n'est pas arrivé, l'adresse n'y est pour rien. */
  const montre = (etat: '' | 'erreur' | 'echec' | 'encours' | 'envoyee', texte = '') => {
    form.dataset.etat = etat;
    dit.textContent = texte;
    if (etat === 'erreur') email.setAttribute('aria-invalid', 'true');
    else email.removeAttribute('aria-invalid');
    bouton.textContent = etat === 'encours' ? 'Envoi en cours…' : mot;
    bouton.setAttribute('aria-disabled', String(etat === 'encours'));
  };
  email.addEventListener('input', () => { if (form.dataset.etat === 'erreur' || form.dataset.etat === 'echec') montre(''); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.dataset.etat === 'encours') return;
    const adresse = email.value.trim();
    // Un outil envoie ce que la page a calculé ; un document, un fichier.
    const outil = form.dataset.resultat !== undefined;
    if (!ADRESSE.test(adresse)) {
      montre('erreur', adresse ? 'Cette adresse e-mail n’est pas valide. Exemple\u00a0: prenom@entreprise.fr' : `Il manque votre adresse e-mail\u00a0: ${outil ? 'votre résultat' : 'le document'} part par e-mail.`);
      email.focus();
      return;
    }
    const recolte: Recolte = { slug: String(new FormData(form).get('slug') ?? ''), summary: [], headline: '', error: '' };
    form.dispatchEvent(new CustomEvent('cv:collect', { bubbles: true, detail: recolte }));
    if (recolte.error) return montre('echec', recolte.error);
    montre('encours');
    const { ok, message, adresse: refusee, pdf } = await envoie(form, {
      ...(recolte.summary.length ? { summary: recolte.summary.slice(0, 40) } : {}),
      ...(recolte.headline ? { headline: recolte.headline } : {}),
      ...(recolte.result ? { result: recolte.result } : {}),
    });
    const perdu = 'Rien dans quelques minutes\u00a0? Regardez dans les indésirables.';
    if (refusee) {
      montre('erreur', message);
      email.focus();
      return;
    }
    if (!ok) montre('echec', message);
    else if (message) montre('envoyee', message);
    else if (!outil) montre('envoyee', `C’est parti\u00a0: le document arrive en pièce jointe à ${adresse}. ${perdu}`);
    else if (!recolte.result) montre('envoyee', `C’est envoyé à ${adresse}. ${perdu}`);
    else if (!pdf) montre('envoyee', `Votre résultat est envoyé à ${adresse}. Le rapport PDF n’a pas pu être fabriqué cette fois\u00a0: nous vous l’envoyons à la main dans la journée.`);
    else {
      montre('envoyee', `Votre rapport est envoyé à ${adresse}, en pièce jointe. Vous pouvez aussi le télécharger tout de suite. ${perdu}`);
      form.after(boutonDuRapport(pdf));
    }
    dit.focus({ preventScroll: true });
  });
}
