// The two widest shops: the portfolio site and the CubicTech studio site.
import { range } from './theme.mjs';
import { flower, jaali } from './facade.mjs';
import { text } from './text.mjs';

const WIDE = 'M34 300V186A21 21 0 0 1 54 156A24 24 0 0 1 84 134A24 24 0 0 1 118 121A30 30 0 0 1 166 119A30 30 0 0 1 214 119A30 30 0 0 1 262 119Q290 117 300 102Q310 117 338 119A30 30 0 0 1 386 119A30 30 0 0 1 434 119A30 30 0 0 1 482 121A24 24 0 0 1 516 134A24 24 0 0 1 546 156A21 21 0 0 1 566 186V300Z';

const frame = (x, y, w, h, fill, art) => `<g transform="translate(${x} ${y})"><path d="M${w / 2} -14L8 0M${w / 2} -14L${w - 8} 0" stroke="#7A5A3A" stroke-width="1.6"/><rect width="${w}" height="${h}" fill="#C08A2B"/><rect x="5" y="5" width="${w - 10}" height="${h - 10}" fill="${fill}"/>${art}</g>`;

const gallery = () => `
${frame(62, 172, 74, 58, '#BFE3DA', '<path d="M23 42l4-14h20l4 14z" fill="#C0322F"/><path d="M18 26c0-14 38-14 38 0v3H45v-5q-8-3-16 0v5H18z" fill="#9C2023"/>')}
${frame(152, 156, 88, 74, '#FBE2B8', '<circle cx="44" cy="37" r="23" fill="#3E9CC0"/><path d="M30 24q12-8 20 0l-3 10-9 4-4 12-7-12zM50 38l12-2-4 14-9 2z" fill="#5FA653"/>')}
${frame(360, 156, 88, 74, '#FFF8EA', '<path d="M14 62V12M14 60h62" stroke="#30365E" stroke-width="2.5" fill="none"/><path class="gr" d="M18 54l14-12 12 5 14-20 14-9" fill="none" stroke="#2F7D4F" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>')}
${frame(464, 172, 74, 58, '#5A1E2C', '<path d="M18 16q19 34 38 0" fill="none" stroke="#F6CC5C" stroke-width="4"/><path d="M37 32l7 9-7 9-7-9z" fill="#1F9A7A" stroke="#F6CC5C" stroke-width="2"/>')}
<rect x="30" y="262" width="540" height="44" fill="#9A6A48"/><path d="M30 262h540" stroke="#7A4A2E" stroke-width="4"/>
<path d="M272 284l26-104M328 284l-26-104M300 184v92" stroke="#6B4022" stroke-width="6" stroke-linecap="round"/><rect x="256" y="166" width="88" height="70" fill="#FFFDF6" stroke="#C08A2B" stroke-width="4"/><path d="M250 238h100" stroke="#6B4022" stroke-width="7" stroke-linecap="round"/>
<g class="sun"><circle cx="318" cy="186" r="9" fill="#E0923A"/></g><path d="M259 233v-19l20-22 16 16 14-12 32 24v13z" fill="#DE8570"/><path d="M259 233v-9q40-12 82 2v7z" fill="#0F6B6B"/>
<path d="M108 286v-18h52v18M104 266h60" stroke="#6B4022" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M452 284l3-20h22l3 20z" fill="#B5633A"/><path d="M466 264q-18-10-16-28 14 8 16 28 0-22 14-30 6 18-14 30z" fill="#3E7A3A"/>`;

const cube = (x, y, s, cls = '', delay = 0) => `<g class="${cls}" style="animation-delay:${delay}s"><g transform="translate(${x} ${y}) scale(${s})"><path d="M0-32L28-16 0 0-28-16z" fill="#F3DCC0"/><path d="M-28-16L0 0V32L-28 16z" fill="#D9AD80"/><path d="M28-16L0 0V32L28 16z" fill="#A9794B"/></g></g>`;

const studio = () => `
<rect x="60" y="150" width="118" height="78" fill="#28407F" stroke="#C08A2B" stroke-width="4"/><g fill="none" stroke="#BFD3F2" stroke-width="2"><path d="M74 164h40v30H74zM122 164h42M122 174h32M122 184h38M74 206h90M74 216h60"/></g>
<rect x="426" y="146" width="112" height="60" fill="#6B4022"/><path d="M426 176h112" stroke="#8A5A36" stroke-width="5"/>${range(7).map((i) => `<rect x="${433 + i * 14}" y="${152 + (i % 3) * 3}" width="10" height="${21 - (i % 3) * 3}" fill="${['#C2543C', '#1F7A78', '#D99A2B', '#30365E'][i % 4]}"/>`).join('')}${range(3).map((i) => cube(446 + i * 34, 194, 0.32)).join('')}
<rect x="30" y="264" width="540" height="42" fill="#6B3D22"/><rect x="30" y="262" width="540" height="7" fill="#A66A3D"/>
${cube(272, 230, 1)}${cube(328, 230, 1)}${cube(300, 214, 1)}${cube(300, 182, 1, 'drop')}
<path d="M88 262l8-44h76l8 44z" fill="#20313A"/><path d="M100 256l6-32h56l6 32z" fill="#BFE3EA"/><path d="M112 234h30M110 242h42M109 250h24" stroke="#28407F" stroke-width="3"/><rect x="78" y="258" width="112" height="6" rx="3" fill="#8E9BA3"/>
<path d="M508 262h-36M490 262v-22l-26-24" stroke="#1D1C12" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M448 222l22-20 10 16-20 14z" fill="#D8362F"/><path d="M450 224l12 9-26 29h-40z" fill="#FFE08A" opacity=".35"/>
<path d="M388 262l3-22h20l3 22z" fill="#FFF8EA"/><path d="M394 240l-4-20M401 240v-24M407 240l5-18" stroke="#C2543C" stroke-width="4" stroke-linecap="round"/>`;

const cubicMark = `<g transform="translate(168 37) scale(.62)"><path fill="#F5F5F7" d="M0 2 28 18 28 29.5 10 19.21 10 32.21 28 42.5 28 54 0 38z"/><path fill="#D9AD80" d="M28 18 56 2 56 13.5 47 18.64 47 43.14 37 48.86 37 24.36 28 29.5z"/></g>`;

export const landmarks = [
  {
    file: 'portfolio', name: 'chaitanyakhurana.com', trade: 'my portfolio: every project, with its story', board: '#4A2459', size: 40, nameX: 300, mark: '',
    wallDay: '#F1DFC6', wallNight: '#C79A6C', scene: gallery,
    css: '.gr{stroke-dasharray:90;animation:gr 7s ease-out infinite}@keyframes gr{0%{stroke-dashoffset:90}35%,100%{stroke-dashoffset:0}}.sun{animation:sun 8s ease-in-out infinite}@keyframes sun{50%{transform:translateY(9px)}}',
  },
  {
    file: 'cubictech', name: 'CubicTech', trade: 'my studio: websites, web apps and AI automation', board: '#121214', size: 40, nameX: 316, mark: cubicMark,
    wallDay: '#DCE6DF', wallNight: '#A79B82', scene: studio,
    css: '.drop{animation:drop 5s cubic-bezier(.3,0,.4,1) infinite}@keyframes drop{0%{transform:translateY(-90px);opacity:0}14%{opacity:1}26%,88%{transform:none;opacity:1}100%{transform:none;opacity:0}}',
  },
];

export function landmarkFront(site, t) {
  const wall = t.night ? site.wallNight : site.wallDay;
  const lamps = [24, 576];
  return `<defs><clipPath id="a"><path d="${WIDE}"/></clipPath><radialGradient id="g" cx=".5" cy=".25" r=".8"><stop offset="0" stop-color="#FFD98A" stop-opacity=".3"/><stop offset=".55" stop-color="#FFC04D" stop-opacity=".06"/><stop offset="1" stop-color="#3B1020" stop-opacity=".3"/></radialGradient></defs>
<rect width="600" height="330" fill="${t.wall}"/><rect width="600" height="7" fill="${t.trim}"/><rect y="7" width="600" height="17" fill="${t.wallDark}"/>${range(20).map((i) => flower(i * 30 + 15, 15.5, 8, t.trim)).join('')}
<rect width="10" height="330" fill="${t.wallLight}"/><rect x="590" width="10" height="330" fill="${t.wallLight}"/><path d="M10 24V330M590 24V330" stroke="${t.wallDark}" stroke-width="2"/>
<path d="${WIDE}" fill="${wall}" stroke="${t.trim}" stroke-width="9" stroke-linejoin="round"/>
<g clip-path="url(#a)"><rect x="30" y="100" width="540" height="205" fill="${wall}"/>${site.scene()}${t.night ? '<rect x="30" y="100" width="540" height="205" fill="url(#g)"/>' : '<path d="M30 100h540v34H30z" fill="#000" opacity=".1"/>'}</g>
<rect x="18" y="32" width="564" height="66" rx="4" fill="${t.wallDark}"/><rect x="18" y="29" width="564" height="66" rx="4" fill="${site.board}"/><rect x="23" y="34" width="554" height="56" rx="2" fill="none" stroke="#FFF1DC" stroke-width="1.6" opacity=".75"/>${site.mark}
${text(site.name, site.nameX, 65, { size: site.size, font: 'sign', fill: '#FFF6E6', anchor: 'middle' })}${text(site.trade, 300, 85, { size: 17.5, fill: '#FFE3B0', anchor: 'middle' })}
${lamps.map((x) => `${t.night ? `<circle class="lamp" cx="${x}" cy="112" r="18" fill="#FFC34D" opacity=".28"/>` : ''}<path d="M${x} 96v9" stroke="${t.trim}" stroke-width="2"/><circle cx="${x}" cy="111" r="6" fill="${t.night ? '#FFE08A' : '#F7EBD8'}"/>`).join('')}
${jaali(t, 600)}`;
}
