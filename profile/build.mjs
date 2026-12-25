// Draws every picture in the README, once for GitHub's light theme (day)
// and once for the dark theme (night). Run: npm install && npm run build
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { THEMES, svg } from './lib/theme.mjs';
import { shopFront } from './lib/facade.mjs';
import { upperShops } from './lib/shops-upper.mjs';
import { groundShops } from './lib/shops-ground.mjs';
import { landmarks, landmarkFront } from './lib/landmarks.mjs';
import { hero, heroCss } from './lib/hero.mjs';
import { road, roadCss } from './lib/road.mjs';
import { RESULTS_SIZE, results, resultsCss } from './lib/results.mjs';
import { palace, palaceCss } from './lib/palace.mjs';

const out = new URL('./art/', import.meta.url);
mkdirSync(out, { recursive: true });
const calendar = JSON.parse(readFileSync(new URL('./contributions.json', import.meta.url), 'utf8'));
const save = (name, content) => writeFileSync(new URL(name, out), content);
const lampCss = '.lamp{animation:la 6s ease-in-out infinite}@keyframes la{50%{opacity:.6}}';

for (const [name, t] of Object.entries(THEMES)) {
  save(`hero-${name}.svg`, svg(1200, 400, 'Chaitanya Khurana', heroCss, hero(t)));
  save(`road-${name}.svg`, svg(1200, 120, 'The road outside the shops', roadCss, road(t)));
  save(`year-${name}.svg`, svg(1200, 440, 'A year of GitHub contributions as palace windows', palaceCss, palace(calendar, t)));
  save(`results-${name}.svg`, svg(...RESULTS_SIZE, 'Results beside the simplest alternative', resultsCss, results(name)));
  for (const site of landmarks) {
    save(`${site.file}-${name}.svg`, svg(600, 330, site.name, site.css + lampCss, landmarkFront(site, t)));
  }
  for (const shop of [...upperShops, ...groundShops]) {
    save(`${shop.file}-${name}.svg`, svg(300, 330, shop.name, shop.css + lampCss, shopFront(shop, t)));
  }
}
