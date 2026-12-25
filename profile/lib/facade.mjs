import { range } from './theme.mjs';
import { text } from './text.mjs';

export const ARCH = 'M34 300V186A21 21 0 0 1 54 156A24 24 0 0 1 84 134A24 24 0 0 1 118 121Q142 119 150 102Q158 119 182 121A24 24 0 0 1 216 134A24 24 0 0 1 246 156A21 21 0 0 1 266 186V300Z';

export const flower = (x, y, r, fill) => `<g transform="translate(${x} ${y})" fill="${fill}">${range(6)
  .map((i) => `<ellipse cy="${-r * 0.6}" rx="${r * 0.26}" ry="${r * 0.46}" transform="rotate(${i * 60})"/>`).join('')}<circle r="${r * 0.2}"/></g>`;

export const jaali = (t, w = 300) => `<rect y="286" width="${w}" height="44" fill="${t.wallDark}"/><rect y="286" width="${w}" height="5" fill="${t.trim}"/><rect y="323" width="${w}" height="7" fill="${t.trim}" opacity=".85"/>
${range(w / 20).map((i) => `<path d="M${i * 20 + 10} 294l8 13-8 13-8-13z" fill="none" stroke="${t.trim}" stroke-width="2" opacity=".7"/>`).join('')}`;

const steps = (t) => `<rect y="300" width="300" height="30" fill="${t.floor}"/><rect x="22" y="300" width="256" height="13" fill="${t.trim}" opacity="${t.night ? 0.45 : 0.8}"/><rect x="10" y="315" width="280" height="15" fill="${t.trim}" opacity="${t.night ? 0.28 : 0.55}"/>`;

const awning = (color, t) => `<g transform="translate(26 96)">${range(8).map((i) =>
  `<path d="M${i * 31} 0h31v20a15.5 12 0 0 1-31 0z" fill="${i % 2 ? t.trim : color}"/>`).join('')}<rect width="248" height="5" fill="#000" opacity=".18"/></g>`;

export function shopFront(shop, t) {
  const wall = t.night ? shop.wallNight : shop.wallDay;
  return `<defs><clipPath id="a"><path d="${ARCH}"/></clipPath>
<radialGradient id="g" cx=".5" cy=".25" r=".85"><stop offset="0" stop-color="#FFD98A" stop-opacity=".3"/><stop offset=".55" stop-color="#FFC04D" stop-opacity=".06"/><stop offset="1" stop-color="#3B1020" stop-opacity=".3"/></radialGradient></defs>
<rect width="300" height="330" fill="${t.wall}"/>
<rect width="300" height="7" fill="${t.trim}"/><rect y="7" width="300" height="17" fill="${t.wallDark}"/>
${range(10).map((i) => flower(i * 30 + 15, 15.5, 8, t.trim)).join('')}
<rect width="10" height="330" fill="${t.wallLight}"/><rect x="290" width="10" height="330" fill="${t.wallLight}"/>
<path d="M10 24V330M290 24V330" stroke="${t.wallDark}" stroke-width="2"/>
<path d="${ARCH}" fill="${wall}" stroke="${t.trim}" stroke-width="9" stroke-linejoin="round"/>
<g clip-path="url(#a)"><rect x="30" y="100" width="240" height="205" fill="${wall}"/>${shop.scene(t)}
${t.night ? '<rect x="30" y="100" width="240" height="205" fill="url(#g)"/>' : '<path d="M30 100h240v34H30z" fill="#000" opacity=".12"/>'}</g>
${shop.awning ? awning(shop.board, t) : ''}
<rect x="18" y="32" width="264" height="66" rx="4" fill="${t.wallDark}"/>
<rect x="18" y="29" width="264" height="66" rx="4" fill="${shop.board}"/><rect x="23" y="34" width="254" height="56" rx="2" fill="none" stroke="#FFF1DC" stroke-width="1.6" opacity=".75"/>
${text(shop.name, 150, 65, { size: shop.size ?? 36, font: 'sign', fill: '#FFF6E6', anchor: 'middle' })}
${text(shop.trade, 150, 84, { size: 16.5, font: 'body', fill: '#FFE3B0', anchor: 'middle' })}
${t.night ? `<g class="lamp"><circle cx="24" cy="112" r="18" fill="#FFC34D" opacity=".28"/><circle cx="276" cy="112" r="18" fill="#FFC34D" opacity=".28"/></g>` : ''}
<path d="M24 96v9M276 96v9" stroke="${t.trim}" stroke-width="2"/><circle cx="24" cy="111" r="6" fill="${t.night ? '#FFE08A' : '#F7EBD8'}"/><circle cx="276" cy="111" r="6" fill="${t.night ? '#FFE08A' : '#F7EBD8'}"/>
${shop.awning ? steps(t) : jaali(t)}`;
}
