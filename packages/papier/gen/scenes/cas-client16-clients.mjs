const B = (k) => `/_blob/local-${k}`;
export const CLIENTS = {
  amploi: { adr: 'amploi.fr', url: 'https://amploi.fr', loin: 'beauvais', envois: [['cliente', 'bac'], ['parle', 'page'], ['souris', 'blocs']],
    mur: { img: B('amploi-mur'), w: 1440, h: 843, btn: [44, 634, 203, 44] },
    tel: { img: B('amploi-tel'), w: 390, h: 4846, btn: [24, 476, 342, 44] },
    form: { img: B('amploi-form'), w: 1100, h: 1074 },
    page: { img: B('amploi-accueil'), w: 1440, h: 3210, pts: [[600, 700], [900, 1100], [1518, 1700], [1930, 2410], [2620, 3110]] },
    pageTel: { img: B('amploi-tel'), w: 390, h: 4846, pts: [[470, 526], [950, 1350], [1560, 2340], [2520, 3690], [3790, 4846]] } },
  'sprinkable-airess': { adr: 'airess.net/blog', url: 'https://airess.net/blog/', envois: [['feu', 'tete'], ['temoin', 'devidoir'], ['pompier', 'palier']],
    mur: { img: B('airess'), w: 1440, h: 900 }, page: { img: B('airess'), w: 1440, h: 900 } },
  balzeo: { adr: 'balzeo.com', url: 'https://balzeo.com', mur: { img: B('balzeo-page'), w: 1200, h: 10122 }, tel: { img: B('balzeo'), w: 640, h: 1690 }, page: { img: B('balzeo-page'), w: 1200, h: 10122 }, pageTel: { img: B('balzeo'), w: 640, h: 1690 } },
  createca: { adr: 'createca.vercel.app', url: 'https://createca.vercel.app/', mur: { img: B('createca'), w: 1440, h: 900 }, page: { img: B('createca'), w: 1440, h: 900 } },
};
const lu = (M) => { const t = JSON.stringify(M?.sections || ''), img = (/"img":"(\/images\/cases\/[^"]+)"/.exec(t) || [])[1], url = (/\[(?:Visiter|Ouvrir)[^\]]*\]\((https?:[^)]+)\)/.exec(t) || [])[1], c = img && { img, w: 1440, h: 900 }; return { ...(c ? { mur: c, page: c } : {}), ...(url ? { url, adr: url.replace(/^https?:\/\/(?:www\.)?|\/$/g, '') } : {}) }; };
export const clientDe = (page, M) => CLIENTS[page?.slug] || lu(M);
