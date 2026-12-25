const POSES = {
  assis: ['M-15 0C-20 -14 -16 -28 -9 -36C-13 -41 -14 -48 -12.5 -58L-5.5 -53Q0 -54.5 5.5 -53L12.5 -58C14 -48 13 -41 9 -36C16 -28 20 -14 15 0Z', 'M13 -3C24 -1 33 -5 32 -15C31.5 -20 27 -21 26 -17', 5, [[-4.4, -45.5], [4.4, -45.5]], '13px -3px'],
  marche: ['M-30 -24C-26 -31 -14 -31 -4 -29C6 -27 14 -28 20 -33L21 -42L26 -37.5L31 -42.5L33 -35C37 -33 39.5 -30 38 -27C35 -25 31 -24 29 -22C27 -17 25 -14 24 -10L27 0H21.5L17 -9L12 0H6.5L10 -13C2 -11 -8 -12 -15 -14L-15 -8L-10 0H-15.5L-22 -9L-26 0H-31.5L-28 -13C-31 -16 -32 -20 -30 -24Z', 'M-28 -23C-38 -26 -40 -38 -34 -46C-32 -49 -29 -48 -30 -45', 4.6, [[32, -31.5]], '-28px -23px'],
  couche: ['M-32 0C-36 -10 -30 -20 -18 -21C-6 -22 4 -21 12 -19C10 -24 11 -29 12 -35L18 -31Q22 -32 26 -31L32 -35C33 -28 34 -22 30 -17C33 -12 34 -6 33 0Z', 'M-30 -3C-38 -1 -40 6 -38 14C-37 19 -33 19 -33 15', 4.6, [[18.6, -24.5], [26, -24.5]], '-30px -3px'],
  saut: ['M-38 -6C-34 -14 -26 -22 -14 -26C-4 -29 6 -32 14 -38L13 -47L19 -43L25 -48.5L27 -40C31 -38 33 -35 31.5 -32C29 -30 25 -29.5 23 -28C28 -24 33 -21 39 -20C41 -19.5 41 -16.5 38 -16.5C30 -16.5 22 -19 15 -22C16 -17 19 -13 24 -10C25.5 -8.5 23.5 -6 21 -7C13 -10 7 -14 4 -18C-6 -13 -14 -11 -20 -8C-26 -5 -33 -1 -40 2C-42.5 3 -44 0.5 -42 -1C-40 -2.5 -39 -4 -38 -6Z', 'M-33 -13C-42 -14 -50 -20 -52 -29', 4.6, [[25.5, -37]], '-33px -13px'],
};
export const chat = ({ x = 0, y = 0, e = 1, sens = 1, pose = 'assis' } = {}) => { const [corps, queue, ep, yeux, o] = POSES[pose];
  return `<g transform="translate(${x} ${y}) scale(${+(e * sens).toFixed(3)} ${e})"><g class="chat"><path class="ch-q" style="transform-origin:${o}" d="${queue}" stroke-width="${ep}"/><path class="ch-c" d="${corps}"/><g class="ch-y">${yeux.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.5"/>`).join('')}</g></g></g>`; };
export const cssChat = `
.ch-c{fill:var(--chat,var(--avant))}.ch-q{fill:none;stroke:var(--chat,var(--avant));stroke-linecap:round;stroke-linejoin:round}.ch-y{fill:var(--lum)}
@media (prefers-reduced-motion:no-preference){.ch-q{animation:queue 1.1s ease-in-out 1.6s 6 alternate}@keyframes queue{to{transform:rotate(-13deg)}}.ch-y{animation:clin 3.4s steps(1) 2s 2}@keyframes clin{0%,100%{opacity:1}46%{opacity:0}50%{opacity:1}}}
`;
