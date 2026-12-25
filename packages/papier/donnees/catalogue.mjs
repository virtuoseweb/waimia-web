import fs from 'node:fs';
const liste = JSON.parse(fs.readFileSync(new URL('./catalogue.json', import.meta.url), 'utf8')); let fermee = '';
export const remplace = (neuve) => { if (fermee) throw new Error(`catalogue remplacé trop tard : ${fermee} l'a déjà lu`); liste.splice(0, liste.length, ...neuve); };
export const ferme = (qui) => { fermee ||= qui; };
export default liste;
