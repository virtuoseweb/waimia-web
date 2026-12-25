// reglages.mjs : ce que l'on règle à la main, document par document. La coupe des pages (fiche, comprendre) et les objets dessinés dans les marges ; tout le reste se calcule.
export const REGLAGES = {
  // le cas, les données et les garde-fous ; puis les droits, la mesure et les cinq notes
  'grille-cadrage-agent-ia': { fiche: [[0, 9], [9, 16]], titres: { 11: 'Vos cinq notes' }, objets: { reponse: 'carnet', 3: 'fichier', 4: 'prise', 5: 'cles', 6: 'calendrier' } },
  // les trois questions qui décident de la refonte restent ensemble
  'grille-audit-site-internet': { fiche: [[0, 6], [6, 14]], titres: { 11: 'Les trois questions' }, objets: { reponse: 'plan', 1: 'telephone', 2: 'clavier', 3: 'carnet', 4: 'cles', 6: 'nuancier', 8: 'factures' } },
  'grille-audit-visibilite-ia-geo': { objets: { reponse: 'telephone', 3: 'clavier', 4: 'carnet' } },
  // l'audit n'est pas un audit de conformité : ces deux documents ne disent jamais que l'on relit les réglages ou la charte. Charte : chaque article tient sur sa page
  'charte-ia-entreprise': { comprendre: [[0, 4], [4, 11], [11, 18], [18, 23], [23, 29], [29, 37], [37, 41], [41, 46], [46, 52]], objets: { reponse: 'tampon', 3: 'cles', 4: 'carnet', 5: 'prise', 7: 'cahier', 8: 'calendrier' } },
  'kit-conformite-claude-entreprise': { fiche: [[0, 7], [7, 15]], objets: { reponse: 'cahier', 1: 'cles', 2: 'prise', 3: 'clavier', 4: 'postits', 5: 'calculette', 6: 'enveloppe', 7: 'calendrier', 8: 'tampon' } },
  // les préalables, puis les semaines
  'checklist-90-jours-claude': { fiche: [[0, 8], [8, 21]], objets: { reponse: 'calendrier', 1: 'cles', 5: 'carnet' } },
  'checklist-systeme-commercial-automatise': { objets: { reponse: 'fichier', 4: 'factures' } },
  'guide-achat-claude-pme': { objets: { reponse: 'calculette', 3: 'factures', 6: 'telephone', 7: 'prise' } },
  'modele-cahier-des-charges-application-metier': { objets: { reponse: 'carnet' } },
  'modele-tableau-de-bord-pme': { objets: { reponse: 'regle', 1: 'calendrier', 2: 'factures', 4: 'fichier' } },
  'pack-skills-claude-pme': { objets: { reponse: 'postits', 1: 'calculette', 2: 'factures', 3: 'enveloppe', 4: 'clavier', 5: 'prise', 7: 'carnet' } },
  'plan-montee-en-competence-ia-equipe': { objets: { reponse: 'postits', 1: 'cahier', 4: 'calendrier' } },
};
