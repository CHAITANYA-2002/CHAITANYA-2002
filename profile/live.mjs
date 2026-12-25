// Draws the pictures that change: the year, stats, languages and streak.
// The hourly job in .github/workflows/profile-stats.yml runs this and
// publishes the result to the `output` branch, which the README shows.
import { mkdirSync, writeFileSync } from 'node:fs';
import { CARD_SIZE, STREAK_SIZE, languagesCard, statsCard, streakCard, streakCss } from './lib/cards.mjs';
import { readProfile } from './lib/github.mjs';
import { palace, palaceCss } from './lib/palace.mjs';
import { summarise } from './lib/streak.mjs';
import { THEMES, svg } from './lib/theme.mjs';

const login = process.env.PROFILE_LOGIN ?? 'CHAITANYA-2002';
const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error('Set GITHUB_TOKEN to read from GitHub');

const profile = await readProfile(login, token);
const today = profile.calendar.weeks.at(-1).contributionDays.at(-1).date;
const streak = summarise(profile.days, today);

const out = new URL('./live/', import.meta.url);
mkdirSync(out, { recursive: true });
const save = (name, content) => writeFileSync(new URL(name, out), content);

for (const [name, theme] of Object.entries(THEMES)) {
  save(`year-${name}.svg`, svg(1200, 440, `${profile.calendar.totalContributions} contributions in a year`, palaceCss, palace(profile.calendar, theme)));
  save(`stats-${name}.svg`, svg(...CARD_SIZE, 'GitHub stats', '', statsCard(profile, name)));
  save(`languages-${name}.svg`, svg(...CARD_SIZE, 'Most used languages', '', languagesCard(profile, name)));
  save(`streak-${name}.svg`, svg(...STREAK_SIZE, 'Contribution streak', streakCss, streakCard(streak, name)));
}

const { total, current, longest } = streak;
process.stdout.write(`${JSON.stringify({ year: profile.calendar.totalContributions, commits: profile.commits, pullRequests: profile.pullRequests, merged: profile.merged, total, current, longest, today })}\n`);
