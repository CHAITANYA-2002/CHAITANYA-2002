// The contribution year, drawn as the windows of the Hawa Mahal: one per day.
import { range } from './theme.mjs';
import { text } from './text.mjs';

const CELL = 20.4;
const LEFT = 59;
const TOP = 196;
const ROW = 25;

const level = (n) => (n === 0 ? -1 : n < 4 ? 0 : n < 10 ? 1 : n < 20 ? 2 : 3);

const windowAt = (x, y, n, t) => {
  const l = level(n);
  const lit = l >= 0;
  return `<path d="M${x} ${y + 18}v-9q0-6 7-9 7 3 7 9v9z" fill="${lit ? t.winLit[l] : t.winShut}"${lit && t.night && l > 1 ? ' class="gl"' : ''}/>`;
};

const crown = (cx, base, s, t) => `<g transform="translate(${cx} ${base}) scale(${s})"><path d="M-46 0V-30Q-46-62 0-74 46-62 46-30V0z" fill="${t.wall}" stroke="${t.trim}" stroke-width="3"/><path d="M-16 0v-22q0-14 16-21 16 7 16 21V0z" fill="${t.night ? '#FFC04D' : t.wallDark}"/><path d="M0-74v-18" stroke="${t.night ? '#F6CC5C' : '#C98A1E'}" stroke-width="5"/><circle cy="-84" r="5" fill="${t.night ? '#F6CC5C' : '#C98A1E'}"/></g>`;

export const palaceCss = `.gl{animation:gl 5s ease-in-out infinite}@keyframes gl{50%{opacity:.78}}`;

export function palace(calendar, t) {
  const days = calendar.weeks.flatMap((w, col) => w.contributionDays.map((d) => ({ ...d, col })));
  const month = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleString('en', { month: 'short', timeZone: 'UTC' });
  const labels = calendar.weeks.map((w, col) => ({ col, name: month(w.contributionDays[0].date) }))
    .filter((m, i, all) => i > 0 && m.name !== all[i - 1].name);
  const tiers = [[600, 120, 440], [600, 146, 760], [600, 172, 1040]];
  return `<defs><linearGradient id="s" x2="0" y2="1">${t.sky.map((c, i) => `<stop offset="${[0, 0.55, 1][i]}" stop-color="${c}"/>`).join('')}</linearGradient></defs>
<rect width="1200" height="440" fill="url(#s)"/>
${range(5).map((i) => crown(440 + i * 80, 122, i === 2 ? 0.98 : 0.8, t)).join('')}${[290, 910].map((x) => crown(x, 148, 0.72, t)).join('')}${[140, 1060].map((x) => crown(x, 174, 0.66, t)).join('')}
${tiers.map(([cx, y, w]) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="30" fill="${t.wall}"/><rect x="${cx - w / 2 - 6}" y="${y}" width="${w + 12}" height="5" fill="${t.trim}"/>${range(Math.floor(w / 40)).map((i) => `<circle cx="${cx - w / 2 + 20 + i * 40}" cy="${y + 15}" r="4" fill="${t.trim}" opacity=".75"/>`).join('')}`).join('')}
<rect x="36" y="${TOP - 12}" width="1128" height="${ROW * 7 + 14}" fill="${t.wall}"/><rect x="28" y="${TOP - 14}" width="1144" height="6" fill="${t.trim}"/>
${range(6).map((r) => `<rect x="36" y="${TOP + (r + 1) * ROW - 5}" width="1128" height="1.6" fill="${t.wallLight}"/>`).join('')}
${days.map((d) => windowAt(+(LEFT + d.col * CELL).toFixed(1), TOP + d.weekday * ROW, d.contributionCount, t)).join('')}
<rect y="372" width="1200" height="68" fill="${t.wallDark}"/><rect y="372" width="1200" height="5" fill="${t.trim}"/>
${labels.map((m) => text(m.name, LEFT + m.col * CELL, 397, { size: 17, fill: t.trim })).join('')}
${text(`${calendar.totalContributions} contributions in a year. Every window is one day; it lights up when I ship.`, 600, 427, { size: 22, font: 'bold', fill: '#FFF6E6', anchor: 'middle' })}`;
}
