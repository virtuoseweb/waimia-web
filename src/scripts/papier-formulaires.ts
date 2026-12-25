/**
 * Formulaires des pages du nouveau design (layouts/Papier.astro). packages/papier/formulaires.mjs a posé
 * leur adresse, le piège et `_t` ; ici ils partent en JSON, et la page dit ce que le serveur a répondu.
 * Sans ce script, le navigateur envoie le formulaire lui-même (src/lib/native-form.ts).
 *
 * La lettre du pied et la demande d'une page de campagne ont leur propre script : il appelle
 * window.wmEnvoi(form) et garde ses états. Les formulaires de ressource n'en ont pas : il est ici.
 */
import type { LeadSource } from '../lib/lead-source';
import { SITE } from '../site.config';

interface Reponse {
  ok: boolean;
  /** Phrase du serveur : elle passe avant celle de la page. */
  message?: string;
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

async function envoie(form: HTMLFormElement): Promise<Reponse> {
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

  try {
    const reponse = await fetch(adresse, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps) });
    const lu = (await reponse.json()) as { ok?: boolean; message?: string; error?: string; redirect?: string; delivered?: boolean };
    if (!reponse.ok || !lu.ok) return { ok: false, message: lu.error };
    // Un succès sans suite nommée : la demande est tenue pour suspecte (src/lib/honeypot.ts). L'équipe l'a
    // reçue, mais rien n'est parti tout seul : la page ne promet donc ni document ni redirection.
    if (!lu.redirect && !lu.message && !lu.delivered) return { ok: true, message: 'Votre demande est bien arrivée. Nous vous répondons par e-mail.' };
    window.wmTrack?.(SUIVI[adresse]);
    if (lu.redirect) setTimeout(() => location.assign(lu.redirect as string), 1200);
    return { ok: true, message: lu.message };
  } catch {
    return { ok: false }; // réseau coupé, ou réponse illisible : rien ne prouve que la demande soit arrivée
  }
}
window.wmEnvoi = envoie;

// Le serveur écarte un envoi sans heure d'arrivée, ou parti en moins de deux secondes (src/lib/honeypot.ts).
for (const champ of document.querySelectorAll<HTMLInputElement>('input[data-form-t]')) champ.value ||= String(Date.now());

const ADRESSE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-envoi="ressource"]')) {
  const email = form.elements.namedItem('email') as HTMLInputElement;
  const bouton = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const dit = form.querySelector<HTMLElement>('.fo-dit')!;
  const mot = bouton.textContent;
  form.noValidate = true;
  email.setAttribute('aria-describedby', (dit.id = `${form.id}-dit`));

  const montre = (etat: '' | 'erreur' | 'encours' | 'envoyee', texte = '') => {
    form.dataset.etat = etat;
    dit.textContent = texte;
    if (etat === 'erreur') email.setAttribute('aria-invalid', 'true');
    else email.removeAttribute('aria-invalid');
    bouton.textContent = etat === 'encours' ? 'Envoi en cours…' : mot;
    bouton.setAttribute('aria-disabled', String(etat === 'encours'));
  };
  email.addEventListener('input', () => { if (form.dataset.etat === 'erreur') montre(''); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.dataset.etat === 'encours') return;
    const adresse = email.value.trim();
    if (!ADRESSE.test(adresse)) {
      montre('erreur', adresse ? 'Cette adresse e-mail n’est pas valide. Exemple\u00a0: prenom@entreprise.fr' : 'Il manque votre adresse e-mail\u00a0: le document part par e-mail.');
      email.focus();
      return;
    }
    montre('encours');
    const { ok, message } = await envoie(form);
    if (ok) montre('envoyee', message ?? `C’est parti\u00a0: le document arrive en pièce jointe à ${adresse}. Rien dans quelques minutes\u00a0? Regardez dans les indésirables.`);
    else montre('erreur', message ?? `L’envoi n’a pas abouti. Réessayez, ou écrivez à ${SITE.email}.`);
    dit.focus({ preventScroll: true });
  });
}
