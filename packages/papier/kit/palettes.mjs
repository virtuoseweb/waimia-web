const G = (f) => `https://fonts.googleapis.com/css2?${f.map((x) => 'family=' + x).join('&')}&display=swap`;
const SCH = 'Schibsted+Grotesk:ital,wght@0,400..900;1,400..700';
export const POLICE = {
  savate: { nom: 'Savate', url: G(['Savate:wght@200..900', SCH]), v: { titre: "'Savate',sans-serif", texte: "'Schibsted Grotesk',sans-serif", gr: 750, hl: '.98', ls: '-.012em', ech: 1 } },
  instrument: { nom: 'Instrument Serif', url: G(['Instrument+Serif:ital@0;1', 'Inter+Tight:wght@400..700']), v: { titre: "'Instrument Serif',serif", texte: "'Inter Tight',sans-serif", gr: 400, hl: '.96', ls: '-.02em', ech: 1.1 } },
  schibsted: { nom: 'Schibsted Grotesk', url: G([SCH]), v: { titre: "'Schibsted Grotesk',sans-serif", texte: "'Schibsted Grotesk',sans-serif", gr: 800, hl: '1', ls: '-.022em', ech: .97 } },
  radio: { nom: 'Radio Canada Big', url: G(['Radio+Canada+Big:wght@400..700', 'Radio+Canada:ital,wght@0,300..700;1,300..700']), v: { titre: "'Radio Canada Big',sans-serif", texte: "'Radio Canada',sans-serif", gr: 700, hl: '1', ls: '-.018em', ech: 1 } },
  zalando: { nom: 'Zalando Sans SemiExpanded', url: G(['Zalando+Sans+SemiExpanded:wght@200..900', 'Zalando+Sans:ital,wght@0,200..900;1,200..900']), v: { titre: "'Zalando Sans SemiExpanded',sans-serif", texte: "'Zalando Sans',sans-serif", gr: 750, hl: '1.02', ls: '-.022em', ech: .9 } },
  epunda: { nom: 'Epunda Slab', url: G(['Epunda+Slab:ital,wght@0,300..900;1,300..900', 'Epunda+Sans:ital,wght@0,300..900;1,300..900']), v: { titre: "'Epunda Slab',serif", texte: "'Epunda Sans',sans-serif", gr: 750, hl: '1.02', ls: '-.012em', ech: 1.03 } },
  bitter: { nom: 'Bitter', url: G(['Bitter:ital,wght@0,100..900;1,100..900', SCH]), v: { titre: "'Bitter',serif", texte: "'Schibsted Grotesk',sans-serif", gr: 750, hl: '1.03', ls: '-.018em', ech: .96 } },
  gabarito: { nom: 'Gabarito', url: G(['Gabarito:wght@400..900', 'Reddit+Sans:ital,wght@0,200..900;1,200..900']), v: { titre: "'Gabarito',sans-serif", texte: "'Reddit Sans',sans-serif", gr: 750, hl: '1', ls: '-.008em', ech: 1.04 } },
  reddit: { nom: 'Reddit Sans', url: G(['Reddit+Sans:ital,wght@0,200..900;1,200..900']), v: { titre: "'Reddit Sans',sans-serif", texte: "'Reddit Sans',sans-serif", gr: 800, hl: '1.02', ls: '-.02em', ech: .97 } },
  stack: { nom: 'Stack Sans Headline', url: G(['Stack+Sans+Headline:wght@200..700', 'Stack+Sans+Text:wght@200..700']), v: { titre: "'Stack Sans Headline',sans-serif", texte: "'Stack Sans Text',sans-serif", gr: 700, hl: '1.02', ls: '-.012em', ech: .97 } },
};
const CLAIR = '--t:var(--encre);--t2:var(--encre-2)', FONCE = '--t:var(--sur-champ);--t2:var(--sur-champ-2)';
export const roles = (f, g, sh, su, d) => `--fond:${f};--a-field:${f};--a-ground:${g};--a-shape:${sh};--a-subject:${su};--a-detail:${d}`;
export const claire = CLAIR, foncee = FONCE;
const HAUT = { fonce: '--t-hero:var(--sur-champ);--t-hero-2:var(--sur-champ-2);--ombre-hero:var(--sol)', clair: '--t-hero:var(--encre);--t-hero-2:var(--encre-2);--ombre-hero:var(--encre)' };
const fondsBleu = (surBleu, surClair) => ({ champ: `${FONCE};${roles('#2347A0', '#13245E', '#4A73C9', '#FDFDFB', surBleu)}`, pale: `${CLAIR};${roles('var(--pale)', '#8FB3E0', '#2347A0', '#13245E', surClair)}`, papier: `${CLAIR};${roles('var(--papier)', '#CFDFF1', '#2347A0', '#13245E', surClair)}`, nuit: `${FONCE};${roles('#13245E', '#0D1A48', '#2347A0', '#FDFDFB', surBleu)};--a-shadow:#CFDFF1` });
export const fonds = () => ({ champ: `${FONCE};${roles('var(--champ)', 'var(--nuit)', 'var(--disque)', 'var(--sur-champ)', 'var(--touche-c)')}`, pale: `${CLAIR};${roles('var(--pale)', 'var(--trait)', 'var(--champ)', 'var(--encre)', 'var(--touche)')}`, papier: `${CLAIR};${roles('var(--papier)', 'var(--pale)', 'var(--champ)', 'var(--encre)', 'var(--touche)')}`, nuit: `${FONCE};${roles('var(--nuit)', 'var(--sol)', 'var(--champ)', 'var(--sur-champ)', 'var(--touche-c)')};--a-shadow:var(--pale)` });
const BLEU = {
  papier: '#FDFDFB', pale: '#CFDFF1', champ: '#2347A0', nuit: '#13245E', sol: '#0D1A48', 'touche-c': '#E8472B', etq: '#D63A1E', etqt: '#FFFFFF', surl: '#FFE9D2', encre: '#13245E', 'encre-2': '#3A4877', trait: '#8FB3E0', lien: '#1E3F94', accent: '#D63A1E',
    'sur-champ': '#FDFDFB', 'sur-champ-2': '#DCE7F6', btn: '#FF6B4A', btnt: '#0D1A48', 'btn-p': '#D63A1E', 'btnt-p': '#FFFFFF',
    ciel: '#2347A0', 'ciel-j': '#3860B6', disque: '#4A73C9', 'disque-j': '#FFE9D2', tic: '#CFDFF1', 'tic-j': '#2347A0', aig: '#FDFDFB', 'aig-j': '#13245E',
    bati: '#13245E', corniche: '#0D1A48', fen: '#1C3684', 'fen-j': '#5C86D2', reflet: '#2347A0', 'reflet-j': '#8FB3E0', lum: '#FFE9D2', cone: '#FFF7EC', sujet: '#13245E', feuille: '#FDFDFB', ligne: '#8FB3E0', touche: '#E8472B',
    'sol-s': '#0D1A48', bord: '#4A73C9', loin: '#1B3A8C', 'loin-j': '#2F57AE', etoile: '#CFDFF1', marche: '#0D1A48', porte: '#24459C', velo: '#8FB3E0', 'velo-j': '#FDFDFB', halo: '#8FB3E0', 'sur-sol': '#FDFDFB',
    'a-shadow': '#13245E', 'a-deep': '#2347A0', 'a-mid': '#3E67BE', 'a-soft': '#8FB3E0', 'a-pale': '#CFDFF1', 'a-light': '#FDFDFB', 'a-blue': '#E8472B', 'a-touche': '#E8472B'
};
export const PALETTE = {
  bleu: { nom: 'bleu de travail', suffixe: '', police: 'savate', haut: 'fonce', fonds: fondsBleu('#FF6B4A', '#E8472B'), c: BLEU },
  inter: { nom: 'intermédiaire', suffixe: 'Inter', police: 'savate', haut: 'clair', fonds: { champ: `${FONCE};${roles('var(--champ)', '#7E2F1C', '#C9654A', '#FFFFFF', '#F3D9CC')}`, pale: `${CLAIR};${roles('var(--pale)', '#C4D4E6', '#C85130', '#14296B', '#14296B')}`, papier: `${CLAIR};${roles('var(--papier)', '#E3EBF5', '#75B0D7', '#14296B', '#C85130')}`, nuit: `${FONCE};${roles('#14296B', '#0D1A48', '#2F4FA6', '#FFFFFF', '#E9825F')};--a-shadow:#C4D4E6` }, c: {
    papier: '#FBFBF9', pale: '#E3EBF5', champ: '#B2452A', nuit: '#14296B', sol: '#0D1A48', 'touche-c': '#8CC0E4', surl: '#FFE9D2', encre: '#14296B', 'encre-2': '#3F4E7C', trait: '#A9BDD8', lien: '#14296B', accent: '#C2452A',
    'sur-champ': '#FFFFFF', 'sur-champ-2': '#FFF1EA', btn: '#C2452A', btnt: '#FFFFFF', 'btn-p': '#C2452A', 'btnt-p': '#FFFFFF',
    ciel: '#DCE7F3', 'ciel-j': '#FBFBF9', disque: '#E5B4A2', 'disque-j': '#C85130', tic: '#A8402A', 'tic-j': '#FFE9D2', aig: '#14296B', 'aig-j': '#FFFFFF',
    bati: '#14296B', corniche: '#0D1A48', fen: '#24408F', 'fen-j': '#7FA3D6', reflet: '#2F4FA6', 'reflet-j': '#B9CFEA', lum: '#FFE9D2', cone: '#FFF7EC', sujet: '#14296B', feuille: '#FFFFFF', ligne: '#D98970', touche: '#C94F2E',
    'sol-s': '#14296B', bord: '#C85130', loin: '#C4D4E6', 'loin-j': '#DDE6F0', etoile: '#A9BDD8', marche: '#0D1A48', porte: '#C94F2E', velo: '#C85130', 'velo-j': '#C85130', halo: '#FFE9D2', 'sur-sol': '#FFFFFF',
    'a-shadow': '#14296B', 'a-deep': '#A8402A', 'a-mid': '#C85130', 'a-soft': '#E5A48D', 'a-pale': '#F3D9CC', 'a-light': '#FFFFFF', 'a-blue': '#75B0D7', 'a-touche': '#75B0D7'
  } },
  actuel: { nom: 'actuelle', suffixe: 'Actuel', police: 'instrument', haut: 'clair', fonds: { champ: `${FONCE};${roles('var(--champ)', '#7E2F1C', '#C9654A', '#FFFFFF', '#F3D9CC')}`, pale: `${CLAIR};${roles('var(--pale)', '#E5B4A2', '#C85130', '#1A1814', '#75B0D7')}`, papier: `${CLAIR};${roles('var(--papier)', '#EAD9C8', '#75B0D7', '#1A1814', '#C85130')}`, nuit: `${FONCE};${roles('#1A1814', '#0C0B09', '#8F3A20', '#F7F0E7', '#E9825F')};--a-shadow:#E5B4A2` }, c: {
    papier: '#F6F1E8', pale: '#EFE6D8', champ: '#B2452A', nuit: '#0C0B09', sol: '#1A1814', 'touche-c': '#75B0D7', surl: '#EFDCC9', encre: '#0C0B09', 'encre-2': '#4A443B', trait: '#D9CBB6', lien: '#A63F1F', accent: '#BC4127',
    'sur-champ': '#FFFFFF', 'sur-champ-2': '#FFF1EA', btn: '#C2452A', btnt: '#FFFFFF', 'btn-p': '#C2452A', 'btnt-p': '#FFFFFF',
    ciel: '#F6F1E8', 'ciel-j': '#FBF8F2', disque: '#E5B4A2', 'disque-j': '#C85130', tic: '#C85130', 'tic-j': '#F7E3D3', aig: '#0C0B09', 'aig-j': '#FFFFFF',
    bati: '#C85130', corniche: '#8F3A20', fen: '#D98970', 'fen-j': '#F0C4B0', reflet: '#DF9C86', 'reflet-j': '#F8E1D5', lum: '#F7F0E7', cone: '#FFFFFF', sujet: '#1A1814', feuille: '#FFFFFF', ligne: '#D98970', touche: '#75B0D7',
    'sol-s': '#1A1814', bord: '#C85130', loin: '#EADBC9', 'loin-j': '#F1E7DA', etoile: '#D9B9A6', marche: '#8F3A20', porte: '#1A1814', velo: '#1A1814', 'velo-j': '#1A1814', halo: '#FFFFFF', 'sur-sol': '#F6F1E8',
    'a-shadow': '#100B08', 'a-deep': '#8F3A20', 'a-mid': '#C85130', 'a-soft': '#E5A48D', 'a-pale': '#EED3C4', 'a-light': '#F7F0E7', 'a-blue': '#75B0D7', 'a-touche': '#75B0D7'
  } },
};
PALETTE.anis = { nom: 'bleu et anis', suffixe: 'Anis', police: 'schibsted', haut: 'fonce', c: { ...BLEU, 'touche-c': '#D2EE4A', touche: '#A9CF2A', etq: '#D2EE4A', etqt: '#13245E', surl: '#EEF8C4', accent: '#13245E', btn: '#D2EE4A', btnt: '#13245E', 'btn-p': '#D2EE4A', 'btnt-p': '#13245E', 'btn-b': '#13245E', lum: '#FFF1AE', cone: '#FFFADB', 'disque-j': '#FFF1AE', 'a-blue': '#A9CF2A', 'a-touche': '#A9CF2A' } };
PALETTE.prairie = { nom: 'bleu et prairie', suffixe: 'Prairie', police: 'schibsted', haut: 'fonce', c: { ...BLEU, 'touche-c': '#8FD67F', touche: '#4FA85A', etq: '#2C7A40', etqt: '#FFFFFF', surl: '#DDF1D8', accent: '#2C7A40', btn: '#8FD67F', btnt: '#0D1A48', 'btn-p': '#2C7A40', 'btnt-p': '#FFFFFF', lum: '#FFEFB0', cone: '#FFF9DC', 'disque-j': '#FFEFB0', 'a-blue': '#4FA85A', 'a-touche': '#4FA85A' } };
PALETTE.metiers = { nom: 'bleu, anis et une couleur par métier', suffixe: 'Metiers', police: 'schibsted', haut: 'fonce', c: { ...BLEU, pale: '#E6E9F5', trait: '#A9B6E0', 'touche-c': '#D2EE4A', touche: '#FF7F6B', etq: '#D2EE4A', etqt: '#13245E', surl: '#EEF8C4', accent: '#13245E', btn: '#D2EE4A', btnt: '#13245E', 'btn-p': '#D2EE4A', 'btnt-p': '#13245E', 'btn-b': '#13245E', lum: '#FFE7A3', cone: '#FFF7DC', 'disque-j': '#FFB6A6', 'a-blue': '#FF7F6B', 'a-touche': '#FF7F6B', 'm-auto': '#2347A0', 'm-agents': '#CFC0F6', 'm-apps': '#FFD86E', 'm-conseil': '#0F5A47', 'm-sites': '#FFB6A6' },
  css: '.choix tbody tr:nth-child(2){--champ:#A78FE6}.choix tbody tr:nth-child(3){--champ:#F2B632}',
  arrets: [`${FONCE};${roles('var(--champ)', 'var(--nuit)', 'var(--disque)', 'var(--sur-champ)', 'var(--touche-c)')}`, `${CLAIR};${roles('var(--m-agents)', '#A78FE6', 'var(--champ)', 'var(--encre)', '#FFD86E')}`, `${CLAIR};${roles('var(--m-apps)', '#F2B632', 'var(--champ)', 'var(--encre)', '#FF7F6B')}`, `${FONCE};${roles('var(--m-conseil)', '#0A3D30', '#2F8468', 'var(--sur-champ)', '#FFD86E')};--a-shadow:#CFE9DC`, `${CLAIR};${roles('var(--m-sites)', '#FF8E79', 'var(--champ)', 'var(--encre)', '#FFD86E')}`] };
PALETTE.bordeaux = { nom: 'bordeaux, ciel et beurre', suffixe: 'Bordeaux', police: 'schibsted', haut: 'fonce', c: {
  papier: '#FEFEFD', pale: '#D3E6F5', champ: '#741A38', nuit: '#4A0D22', sol: '#2E0614', 'touche-c': '#FFDF7E', touche: '#F0B93A', etq: '#FFDF7E', etqt: '#4A0D22', surl: '#FFF1C4', encre: '#3C0A1C', 'encre-2': '#6B4351', trait: '#93BCDC', lien: '#8A1C42', accent: '#8A1C42',
  'sur-champ': '#FEFEFD', 'sur-champ-2': '#F6DEE5', btn: '#FFDF7E', btnt: '#3C0A1C', 'btn-p': '#741A38', 'btnt-p': '#FFFFFF',
  ciel: '#5E1230', 'ciel-j': '#A93A5C', disque: '#8E2F50', 'disque-j': '#FFE9A6', tic: '#F2C9D5', 'tic-j': '#741A38', aig: '#FEFEFD', 'aig-j': '#3C0A1C',
  bati: '#3A0A1C', corniche: '#2E0614', fen: '#581631', 'fen-j': '#C7738D', reflet: '#6E2040', 'reflet-j': '#E3A7B9', lum: '#FFE9A6', cone: '#FFF8DF', sujet: '#3A0A1C', feuille: '#FEFEFD', ligne: '#93BCDC',
  'sol-s': '#2E0614', bord: '#A93A5C', loin: '#4C0E26', 'loin-j': '#8F2D4C', etoile: '#F2C9D5', marche: '#2E0614', porte: '#741A38', velo: '#93BCDC', 'velo-j': '#FEFEFD', halo: '#D3E6F5', 'sur-sol': '#FEFEFD',
  'a-shadow': '#3C0A1C', 'a-deep': '#741A38', 'a-mid': '#A93A5C', 'a-soft': '#93BCDC', 'a-pale': '#D3E6F5', 'a-light': '#FEFEFD', 'a-blue': '#F0B93A', 'a-touche': '#F0B93A' } };
PALETTE.sapin = { nom: 'sapin, lilas et maïs', suffixe: 'Sapin', police: 'schibsted', haut: 'fonce', c: {
  papier: '#FEFEFD', pale: '#E6DFFA', champ: '#0F5442', nuit: '#0A382C', sol: '#06241C', 'touche-c': '#FFD35C', touche: '#F2B02E', etq: '#FFD35C', etqt: '#0A382C', surl: '#FFF0C2', encre: '#08291F', 'encre-2': '#41574F', trait: '#B7A5EA', lien: '#0F5442', accent: '#0F5442',
  'sur-champ': '#FEFEFD', 'sur-champ-2': '#DCEDE5', btn: '#FFD35C', btnt: '#08291F', 'btn-p': '#0F5442', 'btnt-p': '#FFFFFF',
  ciel: '#0F4A3B', 'ciel-j': '#28705A', disque: '#2A6B56', 'disque-j': '#FFE08A', tic: '#CFE3DA', 'tic-j': '#0F5442', aig: '#FEFEFD', 'aig-j': '#08291F',
  bati: '#08291F', corniche: '#06241C', fen: '#134839', 'fen-j': '#8E7BD0', reflet: '#1C5D4A', 'reflet-j': '#C9BCF1', lum: '#FFE39A', cone: '#FFF7DC', sujet: '#08291F', feuille: '#FEFEFD', ligne: '#B7A5EA',
  'sol-s': '#06241C', bord: '#3E8E73', loin: '#0C3E31', 'loin-j': '#22674F', etoile: '#CFE3DA', marche: '#06241C', porte: '#0F5442', velo: '#B7A5EA', 'velo-j': '#FEFEFD', halo: '#E6DFFA', 'sur-sol': '#FEFEFD',
  'a-shadow': '#08291F', 'a-deep': '#0F5442', 'a-mid': '#2C7A60', 'a-soft': '#B7A5EA', 'a-pale': '#E6DFFA', 'a-light': '#FEFEFD', 'a-blue': '#F2B02E', 'a-touche': '#F2B02E' } };
const chaine = (o) => Object.entries(o).map(([k, x]) => `--${k}:${x}`).join(';');
export const choisir = (palette = 'bleu', police) => {
  const p = PALETTE[palette]; if (!p) throw new Error(`palette inconnue : ${palette} (${Object.keys(PALETTE).join(', ')})`);
  const clePolice = police || p.police, q = POLICE[clePolice]; if (!q) throw new Error(`police inconnue : ${clePolice} (${Object.keys(POLICE).join(', ')})`);
  return { cle: palette, clePolice, vars: `${chaine(q.v)};${chaine(p.c)}`, police: q.url, hero: HAUT[p.haut], fonds: p.fonds || fonds(), arrets: p.arrets, css: p.css || '', suffixe: p.suffixe, nom: p.nom, nomPolice: q.nom };
};
