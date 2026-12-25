// remerciement-lettre-v8.mjs : /bienvenue/newsletter, l'inscription à la lettre. node gen/remerciement-lettre-v8.mjs. Écrit pages/remerciement-lettre-v8/project/RemerciementLettreV8.dc.html et …Mobile.dc.html
// Le dessin est celui de remerciement-v8 (gen/scenes/remerciement8.mjs). Ici personne ne reçoit d'enveloppe : on vient d'ajouter une boîte à la tournée.
// 1. L'IDÉE. S'inscrire, c'est entrer dans le carnet du facteur. On voit la page où l'on vient d'être écrit.
// 2. L'INVENTION. Le carnet que le facteur tient à la main est la section suivante. On défile : il le lâche, le carnet vient sur la table, grandit et s'ouvre. À gauche, la tournée, votre boîte au bout, le mois et sa seule date entourée ; à droite, le texte. Ouvert, plus rien ne bouge.
// 3. LE GESTE. Viser le carnet l'entrouvre, le toucher y mène. Plus bas, la lampe s'éteint.
// 4. LES PASSAGES. La main, la table, la page : un seul carnet. Le bord rond de la table se referme et la nuit est dessous.
// 5. LES PETITS RIENS. La boîte neuve a encore son ruban, au premier écran comme dans le carnet ; le facteur écrit, puis referme, une fois ; sur la tablette du soir, le chat s'est couché dans la lumière ; l'essai est écrit plein, hachuré ou en pointillé selon ce qui est prouvé, et il se réécrit quand on le vise ; le portrait se balance à son clou quand on vise le bouton.
// 6. SANS MOUVEMENT NI SCRIPT. Le carnet est fermé dans sa main, et ouvert sur la table. Tout se lit.
// Décision : la date entourée ne porte pas de chiffre. Les textes disent « une fois par mois au plus » ; un 15 serait une promesse de plus.
import { remerciement } from './scenes/remerciement8.mjs';
await remerciement({ modele: 'remerciement-lettre', etat: 3, nom: 'RemerciementLettre' });
