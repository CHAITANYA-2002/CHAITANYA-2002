import { range, seeded } from './theme.mjs';
import { text } from './text.mjs';

const chhatri = (x, y, s, t) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44 0h88v-8h-88z" fill="${t.trim}"/><g fill="${t.wallLight}"><rect x="-38" y="-52" width="9" height="46"/><rect x="-13" y="-52" width="7" height="46"/><rect x="6" y="-52" width="7" height="46"/><rect x="29" y="-52" width="9" height="46"/></g>${t.night ? '<rect x="-30" y="-46" width="60" height="38" fill="#FFC04D" opacity=".35"/>' : ''}<path d="M-50-52h100l-8-10h-84z" fill="${t.trim}"/><path d="M-36-62q-4-34 36-46 40 12 36 46z" fill="${t.wall}"/><path d="M-18-62q-2-28 18-46 20 18 18 46" fill="none" stroke="${t.wallLight}" stroke-width="3"/><path d="M0-106v-20" stroke="${t.night ? '#F6CC5C' : '#C98A1E'}" stroke-width="5"/><circle cy="-116" r="5" fill="${t.night ? '#F6CC5C' : '#C98A1E'}"/></g>`;

const kite = (x, y, s, a, b, n, string) => `<g class="kt k${n}"><path d="M${x} ${y}${string}" fill="none" stroke="#fff" stroke-width="1.3" opacity=".6"/><g transform="translate(${x} ${y}) rotate(18) scale(${s})"><path d="M0-34L27 0 0 34-27 0z" fill="${a}"/><path d="M0-34L27 0H-27z" fill="${b}"/><path d="M0-34V34M-27 0Q0-20 27 0" stroke="#3A1420" stroke-width="1.6" fill="none" opacity=".6"/><path d="M0 34l-8 13h16z" fill="${b}"/></g></g>`;

export const heroCss = `.kt{animation:kt 7s ease-in-out infinite}.k2{animation-duration:9s;animation-delay:-3s}.k3{animation-duration:8s;animation-delay:-5s}@keyframes kt{0%,100%{transform:translate(0,0)}50%{transform:translate(12px,-14px)}}.tw{animation:tw 4s infinite}@keyframes tw{50%{opacity:.25}}`;

const parapet = (t) => `<g fill="${t.wall}">${range(25).map((i) => `<path d="M${i * 48 + 3} 366v-18q0-13 21-22 21 9 21 22v18z"/>`).join('')}<rect y="362" width="1200" height="38"/></g>
${range(25).map((i) => `<path d="M${i * 48 + 24} 340l6 10-6 10-6-10z" fill="${t.trim}" opacity=".85"/>`).join('')}
<rect y="370" width="1200" height="6" fill="${t.trim}"/><rect y="390" width="1200" height="10" fill="${t.wallDark}"/>
${range(50).map((i) => `<path d="M${i * 24 + 3} 376h18l-5 14h-8z" fill="${t.wallLight}"/>`).join('')}`;

export function hero(t) {
  const rnd = seeded(7);
  const lights = seeded(19);
  const stars = t.night ? range(95).filter((i) => rnd(i) * 1200 > 830 || rnd(i + 99) * 210 < 44).map((i) => `<circle ${i % 5 ? '' : `class="tw" style="animation-delay:-${(i % 7) * 0.6}s"`} cx="${(rnd(i) * 1200).toFixed(0)}" cy="${(rnd(i + 99) * 210).toFixed(0)}" r="${(0.8 + rnd(i + 300) * 1.4).toFixed(1)}" fill="#FFF1DC"/>`).join('') : '';
  const orb = t.night
    ? '<circle cx="1090" cy="82" r="80" fill="#FFE9B8" opacity=".09"/><path d="M1106 42a42 42 0 1 0 24 62 36 36 0 0 1-24-62z" fill="#FFE9B8"/>'
    : '<circle cx="1090" cy="86" r="80" fill="#FFF6DC" opacity=".4"/><circle cx="1090" cy="86" r="44" fill="#FFF3CF"/>';
  const houses = range(27).map((i) => { const h = 34 + lights(i) * 48; const x = i * 46 - 10; return `<rect x="${x}" y="${350 - h}" width="48" height="${h + 14}" fill="${t.skyline}"/>${t.night ? range(3).filter((k) => lights(i * 3 + k + 50) > 0.45).map((k) => `<rect x="${x + 9 + k * 12}" y="${362 - h}" width="6" height="9" fill="#FFC04D" opacity=".85"/>`).join('') : ''}`; }).join('');
  return `<defs><linearGradient id="s" x2="0" y2="1">${t.sky.map((c, i) => `<stop offset="${[0, 0.55, 1][i]}" stop-color="${c}"/>`).join('')}</linearGradient></defs>
<rect width="1200" height="400" fill="url(#s)"/>${stars}${orb}
<path d="M0 300q120-60 260-34t250-30 210 10 210-62 270 46v170H0z" fill="${t.hill}"/>
<path d="M800 208h12v-9h9v9h9v-9h9v9h14v-24h30v-10h10v10h10v-10h10v10h22v22h9v-9h9v9h9v-9h9v9h14v110H800z" fill="${t.hill}"/>
<path d="M0 334q200-46 420-20t420-22 360 14v90H0z" fill="${t.hillNear}"/>${houses}
${chhatri(700, 366, 0.72, t)}${chhatri(1120, 368, 1.05, t)}${chhatri(860, 366, 0.72, t)}
${kite(884, 74, 0.95, '#D8362F', '#F6C65B', 1, 'q50 120-22 212')}${kite(700, 196, 0.6, '#1F7A78', '#FFF1DC', 2, 'q26 50 0 96')}${kite(1132, 176, 0.62, '#E0923A', '#7A2D6B', 3, 'q-30 60-14 92')}
${text('Chaitanya Khurana', 56, 132, { size: 82, font: 'sign', fill: t.ink })}
${text('AI Engineer & Data Scientist', 60, 186, { size: 35, font: 'bold', fill: t.ink })}
${text('From client brief to deployed product. Jaipur, India.', 60, 224, { size: 26, fill: t.ink })}
${parapet(t)}`;
}
