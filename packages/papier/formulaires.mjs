// formulaires.mjs : dans les maquettes, un envoi est joué ; sur le site, il part, ou il échoue et le dit.
// Chaque formulaire d'une page montée reçoit ici son adresse, ses champs de garde et ce que l'adresse attend. Un formulaire inconnu, ou un envoi encore joué, arrête la page.
// Sans JavaScript, le navigateur envoie le formulaire lui-même et la route répond par une page (src/lib/native-form.ts). Avec, src/scripts/papier-formulaires.ts pose window.wmEnvoi.
import { formulaire } from './kit-v15/blocs.mjs';

// mêmes champs que src/components/ui/atoms/FormGuard.astro : le piège, hors écran, et l'heure d'arrivée sur la page
const GARDE = '<div class="fg-trap" aria-hidden="true"><label>Ne pas remplir <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div><input type="hidden" name="_t" value="" data-form-t><input type="hidden" name="lang" value="fr">';
const cache = (nom, valeur) => `<input type="hidden" name="${nom}" value="${valeur}">`;
const envoie = (attributs, dedans, adresse, plus = '') => `<form${attributs.replace(/\s(?:onsubmit|method|action)="[^"]*"/g, '')} action="${adresse}" method="post">${GARDE}${plus}${dedans}</form>`;

// La relance à trois jours n'est promise que si le site sait l'envoyer (relanceEnabled(), src/lib/relance.ts)
const REFUS = /<p class="case"><input type="checkbox" id="[^"]*" name="no_followup">[\s\S]*?<\/p>/;
const RELANCE = 'Simon vous écrit une fois, trois jours plus tard, sauf refus ici ou dans l’e-mail. Aucune liste sans votre accord.';
const SANS_RELANCE = 'Un seul e\u2011mail, aucune liste sans votre accord.', RESPONSABLE = ' Responsable\u00a0: Waimia (VirtuoseWeb). <a href="/politique-confidentialite">Confidentialité</a>.';
const sansRelance = (dedans) => {
  if (!REFUS.test(dedans) || !dedans.includes(RELANCE)) throw new Error('formulaire de ressource : la case de refus ou la phrase sur la relance a changé');
  return dedans.replace(REFUS, '').replace(RELANCE, SANS_RELANCE);
};
const entreprise = (dedans) => dedans.replace('name="entreprise"', 'name="company" maxlength="100"');

const REGLES = [
  [/\bclass="pied-lettre"/, (a, d) => envoie(a, d, '/api/newsletter')],
  [/\bclass="formulaire"/, (a, brut, { slugDe, ressources, relance, joint }) => {
    const d = brut.replace(RELANCE.replace('e-mail', 'e\u2011mail'), RELANCE); // un article dessiné garde le trait insécable
    const id = /\sid="([^"]+)"/.exec(a)?.[1] || '', slug = slugDe(id), fichier = ressources[slug]?.fichier;
    // le résultat d'un outil se calcule sur sa page, dont le script le joint à l'envoi. Sans fichier ni résultat, la page promettrait ce qui ne part pas
    if (!fichier && !(ressources[slug] && joint)) throw new Error(`formulaire « ${id} » : aucun fichier à envoyer pour « ${slug || 'aucune ressource'} »`);
    const phrase = relance ? RELANCE : SANS_RELANCE, champs = entreprise(relance ? d : sansRelance(d)).replace(phrase, phrase + RESPONSABLE);
    return envoie(`${a} data-envoi="ressource"${fichier ? '' : ' data-resultat'}`, `${champs}<p class="fo-dit" role="status" tabindex="-1"></p>`, '/api/lead-magnet', cache('slug', slug));
  }],
  // une page de campagne sans rien à choisir ne parle pas d'un choix ; son script laisse le navigateur juger l'adresse, qui accepterait « jean@gmail »
  [/\bclass="lt-fo"/, (a, d) => envoie(a, entreprise(d.includes('lt-fo-n0') ? d : d.replace(/<div class="lt-fo-ta">[\s\S]*?<\/div>/, '')).replace('type="email"', 'type="email" pattern="[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}"'), '/api/contact', cache('subject', 'audit') + cache('intent', 'audit'))],
  // la page Contact : ses champs portent déjà les noms de la route, son script (gen/scenes/contact7-js.mjs) y met l'offre cliquée et appelle wmEnvoi
  [/\bclass="ct-lettre"/, (a, d) => envoie(a, d, '/api/contact')],
  // une recherche ou un filtre dans la page : rien ne part
  [/\brole="search"|\bclass="fi-f"|\sdata-l15="|\sid="bi-form"/, (a, d) => `<form${a} data-form-local>${d}</form>`],
  // la lettre proposée sous une liste (blog, actualités) : son script (jsLettre, gen/scenes/bibliotheque.mjs) appelle wmEnvoi
  [/\sid="f-lettre"/, (a, d) => envoie(a, `${d}<p class="fo-dit" role="status" tabindex="-1"></p>`, '/api/newsletter')],
];

// L'envoi joué de la maquette, et ce qui le remplace. Le reste de son script ne change pas : ses états, son enveloppe, ses mots.
const SCENES = [
  [/setTimeout\(\(\)=>dit\(navigator\.onLine===false\?'echec':'envoyee'\),1100\)/,
    "if(!window.wmEnvoi){f.submit();return}wmEnvoi(f).then((r)=>{dit(r.ok?'envoyee':'echec');if(r.message)p.textContent=r.message})"],
  [/setTimeout\(function\(\)\{b\.removeAttribute\('aria-disabled'\);b\.textContent=mot;\s*if\(!navigator\.onLine\)\{dit\(ech,true\);return\}([\s\S]*?)\},900\)\}\);/,
    "if(!window.wmEnvoi){f.submit();return}wmEnvoi(f).then(function(r){if(!r.ok){b.removeAttribute('aria-disabled');b.textContent=mot;if(ech)ech.textContent=r.message;dit(ech,true);return}if(r.message&&ok)ok.textContent=r.message;$1})});"],
];

// l'heure d'arrivée se note avec la page, pas quand le script d'envoi finit de charger : le serveur écarte un envoi parti en moins de deux secondes
const ARRIVEE = "for(const c of document.querySelectorAll('[data-form-t]'))c.value=Date.now();";

export function branche({ corps, script, ...page }, choix) {
  const options = { ...choix, joint: /'cv:collect'/.test(script) };
  const html = corps.replace(/<form\b([^>]*)>([\s\S]*?)<\/form>/g, (_, attributs, dedans) => {
    const regle = REGLES.find(([quoi]) => quoi.test(attributs));
    if (!regle) throw new Error(`formulaire sans destination : <form${attributs}>`);
    return regle[1](attributs, dedans, options);
  });
  const js = SCENES.reduce((s, [joue, vrai]) => s.replace(joue, vrai), script);
  if (/navigator\.onLine/.test(js)) throw new Error('un envoi est encore joué par le script de la page');
  return { ...page, corps: html, script: ARRIVEE + js };
}

// La ressource au milieu d'un article : si elle se reçoit par e-mail, on la demande sans quitter la page ; sinon le bouton de la maquette mène à l'outil
export function demande(corps, { slug, ressources }) {
  const r = ressources[slug]; if (!r?.fichier) return corps;
  return corps.replace(/(<section\b[^>]*\bdata-ressource\b[^>]*>(?:(?!<\/section>)[\s\S])*?)<div class="appel"><div class="ctas">[\s\S]*?<\/div><p class="appel-mot">[\s\S]*?<\/p><\/div>/, (_, avant) => `${avant}${formulaire({ id: 'f-ressource', bouton: r.bouton })}`);
}
