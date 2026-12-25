// cas-client-sprinkable-v7.mjs : le cas de Sprinkable et Airess, avec les scènes de cas-client-v7
import { page } from './scenes/adapte15.mjs'; import * as S from './scenes/cas-client16.mjs';
await page('cas-client', 7, { ...S, texte: 'cas-client-sprinkable' });
