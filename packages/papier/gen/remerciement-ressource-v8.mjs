// remerciement-ressource-v8.mjs : /bienvenue/livre-blanc, la ressource est partie et Simon écrira une fois. node gen/remerciement-ressource-v8.mjs. Écrit pages/remerciement-ressource-v8/project/RemerciementRessourceV8.dc.html et …Mobile.dc.html
// Le dessin est celui de remerciement-v8 (gen/scenes/remerciement8.mjs). Ici le facteur va dans l'autre sens : l'enveloppe est pour vous.
// 1. L'IDÉE. Une page qui annonce une relance devrait donner envie de la recevoir, et montrer comment la refuser. Le message à venir est déjà là, plié, dans la case de votre calendrier.
// 2. L'INVENTION. Un message qui n'existe pas encore est un objet que l'on tient. Le facteur glisse l'enveloppe dans votre boîte ; on défile, on l'en sort, elle s'ouvre sur votre table ; il en vient la lettre et le calendrier du mois, le vrai, avec aujourd'hui et trois jours plus loin un seul mot plié.
// 3. LE GESTE. On touche le mot : il quitte sa case, se déplie et se lit. La phrase qui dit où refuser s'éclaire au même moment. On le remet, ou on le laisse dehors ; le soir, il manque alors sur la tablette de Simon.
// 4. LES PASSAGES. Boîte aux lettres, table, poche au bas de l'écran, nuit : la même enveloppe, un seul élément. La table du premier écran est celle de la lettre.
// 5. LES PETITS RIENS. Le drapeau de la boîte se lève une fois ; le facteur salue quand on vise son courrier ; la légende du calendrier se vide avec la case ; viser la grande page balance ses étiquettes et fait faire un tour à l'horloge ; viser « Réserver » penche le portrait ; la lampe a une tirette ; éteinte, il ne reste d'allumé que les deux prix publics et les yeux du chat.
// 6. SANS MOUVEMENT NI SCRIPT. L'enveloppe dépasse de la boîte, la lettre est à plat, le calendrier est sans chiffre (aucune fausse date), le mot est dans sa case, la phrase du refus est en gras dans la lettre.
// Décision : retirer le mot n'est pas refuser. Le bouton le dit, la page aussi ; le vrai refus est dans l'e-mail.
import { remerciement } from './scenes/remerciement8.mjs';
await remerciement({ modele: 'remerciement-ressource', etat: 1, nom: 'RemerciementRessource' });
