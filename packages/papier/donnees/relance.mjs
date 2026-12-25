// Le site écrit-il une fois, trois jours après l'envoi d'une ressource ? Dit par rend.mjs avant que la page se charge : une page ne promet que ce qui part.
let oui = false;
export const poseRelance = (x) => { oui = Boolean(x); };
export const relance = () => oui;
