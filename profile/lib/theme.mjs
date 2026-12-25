export const THEMES = {
  day: {
    night: false,
    sky: ['#7FC4D6', '#CDE7E2', '#FBE3C8'],
    ink: '#3A1420', inkSoft: '#6B3440',
    hill: '#B9B3A6', hillNear: '#D3A08F', skyline: '#D98A78',
    wall: '#DE8570', wallDark: '#C76A57', wallLight: '#EBA08B', trim: '#FFF4E6',
    floor: '#B9826B', road: '#8C7F7C', roadEdge: '#D9BFA9', roadLine: '#F4E7D6',
    winShut: '#B65A4A', winLit: ['#F2B469', '#F7C23E', '#FFE07A', '#FFF8D6'],
  },
  night: {
    night: true,
    sky: ['#0E1230', '#2A2257', '#7A3E63'],
    ink: '#FFF1DC', inkSoft: '#E6C9C6',
    hill: '#241F4A', hillNear: '#33244F', skyline: '#472A55',
    wall: '#7C3B4C', wallDark: '#5C2A3D', wallLight: '#96505C', trim: '#E9C9B4',
    floor: '#4A2436', road: '#1E1A30', roadEdge: '#4B2F43', roadLine: '#5A4C68',
    winShut: '#4F2236', winLit: ['#A8622F', '#E0923A', '#FFC04D', '#FFE6A0'],
  },
};

export const svg = (w, h, title, css, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}">
<title>${title}</title>
<style>${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${body}
</svg>
`;

export const range = (n) => Array.from({ length: n }, (_, i) => i);

// Repeatable "random" numbers, so a rebuild draws the same sky.
export const seeded = (seed) => (i) => {
  const v = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
