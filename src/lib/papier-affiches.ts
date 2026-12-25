/**
 * papier-affiches.ts · les dessins d'une page du nouveau design, sortis de son HTML.
 *
 * Le générateur écrit chaque dessin dans la page (`data:`). Dans une longue liste, cent dessins pèsent alors plus que
 * cent articles, et `loading="lazy"` n'y peut rien. Ici chacun devient un fichier à part, servi par
 * pages/images/affiches/[nom].svg.ts et demandé quand sa ligne approche de l'écran. Son nom porte son empreinte :
 * un dessin repris change d'adresse, et le cache d'un mois de /images ne sert jamais l'ancien.
 */
import { createHash } from 'node:crypto';

const DESSIN = /<img\b([^>]*?)\ssrc="data:image\/svg\+xml,([^"]+)"([^>]*)>/g;

/** `corps` : la page, ses dessins remplacés par leur adresse. `affiches` : le nom de chaque fichier et son contenu. */
export function sorsLesAffiches(corps: string): { corps: string; affiches: Map<string, string> } {
  const affiches = new Map<string, string>();
  const allege = corps.replace(DESSIN, (_, avant: string, donnees: string, apres: string) => {
    const svg = decodeURIComponent(donnees);
    const sujet = /\sdata-s="([\w-]+)"/.exec(avant + apres)?.[1] ?? 'affiche';
    const nom = `${sujet}-${createHash('sha256').update(svg).digest('hex').slice(0, 8)}`;
    affiches.set(nom, svg);
    const paresse = /\sloading=/.test(avant + apres) ? '' : ' loading="lazy" decoding="async"';
    return `<img${avant} src="/images/affiches/${nom}.svg"${paresse}${apres}>`;
  });
  return { corps: allege, affiches };
}
