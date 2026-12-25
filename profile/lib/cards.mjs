// The stats, languages and streak cards, in the colours of the originals.
import { measure, text } from './text.mjs';

const LOOK = {
  day: { title: '#0969DA', ink: '#1F2328', soft: '#59636E', ring: '#0AA5C2', number: '#0969DA', streak: '#8250DF', date: '#1A7F64', rule: '#D1D9E0', panel: '#F6F8FA', edge: '#D1D9E0' },
  night: { title: '#00D9FF', ink: '#FFFFFF', soft: '#9DA7B3', ring: '#00D9FF', number: '#70A5FD', streak: '#BF91F3', date: '#38BDAE', rule: '#3D444D', panel: '#0D1117', edge: '#30363D' },
};

const number = (n) => n.toLocaleString('en-US');
const day = (iso, withYear) => new Date(`${iso}T00:00:00Z`).toLocaleString('en-US', { month: 'short', day: 'numeric', ...(withYear ? { year: 'numeric' } : {}), timeZone: 'UTC' });
const span = (run) => {
  if (run.length === 0) return 'Next push starts one';
  if (run.start === run.end) return day(run.start);
  const sameYear = run.start.slice(0, 4) === run.end.slice(0, 4);
  return `${day(run.start, !sameYear)} - ${day(run.end, true)}`;
};
const panel = (w, h, c) => `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12" fill="${c.panel}" stroke="${c.edge}" stroke-width="2"/>`;

const ICONS = [
  '<circle cx="0" cy="0" r="9"/><path d="M0-5v5l4 3"/>',
  '<circle cx="-5" cy="-6" r="3"/><circle cx="-5" cy="7" r="3"/><circle cx="6" cy="7" r="3"/><path d="M-5-3v7M6 4v-7q0-3-3-3h-3"/>',
  '<circle cx="-5" cy="-6" r="3"/><circle cx="-5" cy="7" r="3"/><circle cx="7" cy="2" r="3"/><path d="M-5-3v7M-5-3q1 5 9 5"/>',
  '<circle cx="-5" cy="-5" r="3"/><circle cx="5" cy="5" r="3"/><path d="M6-7L-6 7"/>',
];

export const CARD_SIZE = [460, 236];
export const STREAK_SIZE = [920, 250];

export function statsCard(profile, mode) {
  const c = LOOK[mode];
  const rate = profile.pullRequests ? (profile.merged / profile.pullRequests) * 100 : 0;
  const rows = [
    ['Commits in the last year', number(profile.commits)],
    ['Pull requests', number(profile.pullRequests)],
    ['Pull requests merged', number(profile.merged)],
    ['Merge rate', `${Number(rate.toFixed(2))}%`],
  ];
  return `${panel(...CARD_SIZE, c)}${text("Chaitanya's GitHub Stats", 28, 46, { size: 25, font: 'bold', fill: c.title })}
${rows.map(([label, value], i) => {
    const y = 88 + i * 37;
    return `<g transform="translate(40 ${y - 7})" fill="none" stroke="${c.title}" stroke-width="2" stroke-linecap="round">${ICONS[i]}</g>${text(label, 64, y, { size: 21, fill: c.ink })}${text(value, 432, y, { size: 23, font: 'bold', fill: c.ink, anchor: 'end' })}`;
  }).join('\n')}`;
}

export function languagesCard(profile, mode) {
  const c = LOOK[mode];
  const width = 404;
  const bars = profile.languages.reduce((list, l) => {
    const x = list.at(-1) ? list.at(-1).x + list.at(-1).w : 28;
    return [...list, { x, w: (l.share / 100) * width, color: l.color }];
  }, []);
  return `${panel(...CARD_SIZE, c)}${text('Most Used Languages', 28, 46, { size: 25, font: 'bold', fill: c.title })}
<clipPath id="r"><rect x="28" y="66" width="${width}" height="12" rx="6"/></clipPath><g clip-path="url(#r)">${bars.map((b) => `<rect x="${b.x.toFixed(1)}" y="66" width="${Math.max(b.w - 2, 1).toFixed(1)}" height="12" fill="${b.color}"/>`).join('')}</g>
${profile.languages.map((l, i) => {
    const x = 28 + (i % 2) * 214;
    const y = 118 + Math.floor(i / 2) * 40;
    const name = measure(l.name, 18) > 124 ? l.name.replace(' Notebook', '') : l.name;
    return `<circle cx="${x + 7}" cy="${y - 6}" r="7" fill="${l.color}"/>${text(name, x + 22, y, { size: 18, fill: c.ink })}${text(`${l.share.toFixed(1)}%`, x + 190, y, { size: 18, font: 'bold', fill: c.ink, anchor: 'end' })}`;
  }).join('\n')}`;
}

export const streakCss = '.f{transform-origin:460px 44px;animation:f 2.4s ease-in-out infinite}@keyframes f{50%{transform:scale(1.12)}}';

export function streakCard(streak, mode) {
  const c = LOOK[mode];
  const column = (x, value, label, dates) => `${text(value, x, 112, { size: 56, font: 'bold', fill: c.number, anchor: 'middle' })}${text(label, x, 156, { size: 24, fill: c.ink, anchor: 'middle' })}${text(dates, x, 190, { size: 19, fill: c.date, anchor: 'middle' })}`;
  return `${panel(...STREAK_SIZE, c)}<path d="M306 44V206M614 44V206" stroke="${c.rule}" stroke-width="2"/>
${column(156, number(streak.total), 'Total Contributions', `${day(streak.since, true)} - Today`)}
<circle cx="460" cy="96" r="52" fill="none" stroke="${c.ring}" stroke-width="7"/><circle cx="460" cy="44" r="20" fill="${c.panel}"/>
<g class="f"><path d="M460 24q15 13 13 27-2 13-13 13t-13-13q0-9 7-14 1 6 4 7 4-8 2-20z" fill="${c.ring}"/></g>
${text(number(streak.current.length), 460, 113, { size: 46, font: 'bold', fill: c.streak, anchor: 'middle' })}${text('Current Streak', 460, 184, { size: 24, font: 'bold', fill: c.ring, anchor: 'middle' })}${text(span(streak.current), 460, 214, { size: 19, fill: c.date, anchor: 'middle' })}
${column(764, number(streak.longest.length), 'Longest Streak', span(streak.longest))}`;
}
