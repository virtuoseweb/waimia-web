import { page } from './scenes/adapte15.mjs';
import * as S from './scenes/sources15.mjs';
// une section visée par une adresse, ou sans script, s'arrête sous la barre du site ; la note, plus bas dans l'écran : le tableau reste en vue
const css = `${S.css}.page section[id]{scroll-margin-top:72px}.page .tf-note[id]{scroll-margin-top:45vh;max-width:62ch;text-wrap:pretty}`;
// « Source : Afnic 2025 », sur la page Maintenance, mène ici : à la phrase qui cite l'étude, pas au début du tableau
const finir = (R, o) => {
  S.finir(R, o);
  const avec = R.etudes.replace('<p class="tf-note">', '<p class="tf-note" id="source-afnic">'); if (avec === R.etudes) throw new Error('sources-methodologie : note introuvable'); R.etudes = avec;
  // la largeur affichée des captures : le site en tire des images plus légères
  R.regles = R.regles.replace(/ loading="lazy"/g, ' sizes="(max-width: 900px) 85vw, (max-width: 1440px) 27vw, 384px" loading="lazy"');
};
await page('sources-methodologie', 6, { ...S, css, finir });
