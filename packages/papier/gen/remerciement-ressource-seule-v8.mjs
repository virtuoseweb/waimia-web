// remerciement-ressource-seule-v8.mjs : /bienvenue/livre-blanc, la ressource est partie et rien ne suivra. node gen/remerciement-ressource-seule-v8.mjs. Écrit pages/remerciement-ressource-seule-v8/project/RemerciementRessourceSeuleV8.dc.html et …Mobile.dc.html
// Même page que remerciement-ressource-v8, un objet en moins : le mot plié. C'est tout ce qui change, et c'est la nouvelle.
// 1. L'IDÉE. La promesse de cet état est une absence. On la montre : le même calendrier, et aucune case n'attend rien.
// 2. L'INVENTION. La même que les autres états : la main qui fait défiler sort l'enveloppe de la boîte, l'ouvre et en tire la lettre. Le calendrier vient avec, nu.
// 3. LE GESTE. L'enveloppe se touche et s'ouvre, la lampe s'éteint. Le calendrier, lui, ne se touche pas : aucune case n'a l'air d'un bouton.
// 4. LES PASSAGES. Boîte, table, poche, nuit : une seule enveloppe.
// 5. LES PETITS RIENS. Le drapeau se lève une fois ; le facteur salue ; aujourd'hui est marqué, et rien d'autre ; le soir, le portrait est seul sur la tablette.
// 6. SANS MOUVEMENT NI SCRIPT. Tout est posé, le calendrier est sans chiffre.
import { remerciement } from './scenes/remerciement8.mjs';
await remerciement({ modele: 'remerciement-ressource-seule', etat: 2, nom: 'RemerciementRessourceSeule' });
