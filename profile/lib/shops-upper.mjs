import { range } from './theme.mjs';
import { text } from './text.mjs';

const books = (y, colors) => {
  const widths = [13, 17, 11, 15, 19, 12, 16];
  let x = 40;
  return range(16).map((i) => {
    const w = widths[(i + y) % 7];
    const h = 32 + ((i * 7 + y) % 9);
    const book = `<rect x="${x}" y="${y - h}" width="${w - 2}" height="${h}" fill="${colors[(i + y) % colors.length]}"/><rect x="${x}" y="${y - h + 6}" width="${w - 2}" height="3" fill="#F4D58A" opacity=".8"/>`;
    x += w;
    return book;
  }).join('');
};

export const upperShops = [
  {
    file: 'aria', name: 'Aria', trade: 'clinic front desk', board: '#0F6B6B',
    wallDay: '#BFE3DA', wallNight: '#7FB5A6',
    css: `.ph{transform-origin:150px 225px;animation:r 2.6s infinite}@keyframes r{0%,40%,100%{transform:rotate(0)}5%,15%,25%{transform:rotate(-7deg)}10%,20%,30%{transform:rotate(7deg)}}
.w{animation:w 2.6s infinite;opacity:0}.w2{animation-delay:.18s}@keyframes w{0%,45%,100%{opacity:0}8%,30%{opacity:1}}`,
    scene: () => `<g transform="translate(62 148)"><rect width="44" height="44" rx="5" fill="#fff"/><path d="M18 9h8v9h9v8h-9v9h-8v-9H9v-8h9z" fill="#D8434E"/></g>
<rect x="194" y="150" width="50" height="38" rx="4" fill="#20313A"/>${text('12', 219, 178, { size: 25, font: 'bold', fill: '#FFC65A', anchor: 'middle' })}
<rect x="30" y="256" width="240" height="50" fill="#8A5136"/><rect x="30" y="256" width="240" height="7" fill="#B67449"/>
<g fill="none" stroke="#0F6B6B" stroke-width="5" stroke-linecap="round"><g class="w"><path d="M97 228q-9-14 0-28M203 228q9-14 0-28"/></g><g class="w w2"><path d="M84 234q-13-20 0-40M216 234q13-20 0-40"/></g></g>
<path d="M112 256l10-34h56l10 34z" fill="#C0322F"/><circle cx="150" cy="239" r="11" fill="#FFF1DC"/><circle cx="150" cy="239" r="4.5" fill="#C0322F"/>
<g class="ph"><path d="M104 214c0-28 92-28 92 0v5h-24v-9c-10-5-34-5-44 0v9h-24z" fill="#9C2023"/></g>`,
  },
  {
    file: 'briefcase', name: 'Briefcase', trade: 'private legal review', board: '#5B2333',
    wallDay: '#E8D3AE', wallNight: '#B98E5E',
    css: `.s{transform-origin:150px 170px;animation:s 5s ease-in-out infinite}@keyframes s{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}`,
    scene: () => `${books(176, ['#7A1F2B', '#1F4E5F', '#3E5B34', '#8A5A22'])}<rect x="30" y="176" width="240" height="6" fill="#6B4022"/>
${books(228, ['#1F4E5F', '#8A5A22', '#7A1F2B', '#30365E'])}<rect x="30" y="228" width="240" height="6" fill="#6B4022"/>
<rect x="30" y="268" width="240" height="40" fill="#6B3D22"/><rect x="30" y="266" width="240" height="7" fill="#965A32"/>
<path d="M84 217q0-13 13-13h24q13 0 13 13" fill="none" stroke="#3B1D10" stroke-width="7"/><rect x="58" y="214" width="102" height="53" rx="6" fill="#9A5428"/><path d="M58 236h102" stroke="#6E3818" stroke-width="3"/><rect x="101" y="229" width="16" height="13" rx="2" fill="#F2C35A"/>
<path d="M212 266v-92" stroke="#C08A2B" stroke-width="6"/><path d="M192 266h40" stroke="#C08A2B" stroke-width="8" stroke-linecap="round"/><circle cx="212" cy="172" r="6" fill="#E2AE45"/>
<g class="s" style="transform-origin:212px 180px"><path d="M178 182h68" stroke="#E2AE45" stroke-width="5" stroke-linecap="round"/><path d="M180 183l-13 30h26zM244 183l-13 30h26z" fill="none" stroke="#E2AE45" stroke-width="2"/><path d="M164 213h32q-4 12-16 12t-16-12zM228 213h32q-4 12-16 12t-16-12z" fill="#E2AE45"/></g>`,
  },
  {
    file: 'roam', name: 'Superfox Roam', trade: 'holidays, planned by AI', board: '#28407F', size: 30,
    wallDay: '#FBE2B8', wallNight: '#D39A5E',
    css: `.m{animation:m 9s linear infinite}@keyframes m{to{transform:translateX(-120px)}}.p{transform-origin:150px 200px;animation:p 7s linear infinite}@keyframes p{to{transform:rotate(360deg)}}`,
    scene: () => `<defs><clipPath id="gl"><circle cx="150" cy="202" r="42"/></clipPath></defs>
<rect x="30" y="266" width="240" height="40" fill="#7B4A2B"/><rect x="30" y="264" width="240" height="6" fill="#A66A3D"/>
<path d="M126 264h48l-10-13h-28z" fill="#8A5A22"/><path d="M150 252v-8" stroke="#8A5A22" stroke-width="7"/>
<circle cx="150" cy="202" r="42" fill="#3E9CC0"/><g clip-path="url(#gl)" fill="#5FA653"><g class="m">${[0, 120, 240].map((o) => `<g transform="translate(${100 + o} 160)"><path d="M8 14q18-10 34 2l-4 16-12 6 2 18-10 12-8-22-8-14z"/><path d="M62 12q22-8 36 6l-8 14-14 2 8 20-14 8-6-24-8-10z"/><path d="M86 62l16-4 6 12-16 6z"/></g>`).join('')}</g></g>
<circle cx="150" cy="202" r="42" fill="none" stroke="#28407F" stroke-width="3" opacity=".35"/><path d="M150 156a46 46 0 0 1 0 92" fill="none" stroke="#C08A2B" stroke-width="5"/>
<circle cx="150" cy="202" r="62" fill="none" stroke="#B4432F" stroke-width="2.5" stroke-dasharray="3 9"/>
<g class="p" style="transform-origin:150px 202px"><path transform="translate(150 140)" d="M16 0Q16-4 8-4H2L-8-15h-6l5 11h-7l-4-5h-4l3 9-3 9h4l4-5h7l-5 11h6L2 4h6q8 0 8-4z" fill="#B4432F"/></g>
<path d="M58 236v-8h16v8" fill="none" stroke="#5B2333" stroke-width="4"/><rect x="46" y="235" width="42" height="30" rx="4" fill="#C2543C"/><path d="M56 235v30M78 235v30" stroke="#7D2D20" stroke-width="3"/>
<path d="M222 224v-9h16v9" fill="none" stroke="#17324F" stroke-width="4"/><rect x="212" y="223" width="38" height="42" rx="4" fill="#2C7A78"/><path d="M212 236h38M212 251h38" stroke="#17514F" stroke-width="3"/>`,
  },
  {
    file: 'accrova', name: 'Accrova', trade: 'revenue and customers', board: '#7A4A10',
    wallDay: '#D9E3C4', wallNight: '#A8A262',
    css: `.c{transform-origin:0 236px;animation:c 8s ease-out infinite}@keyframes c{0%{transform:scaleY(.15)}14%,92%{transform:none}100%{transform:scaleY(.15)}}`,
    scene: () => `<g stroke="#4E6B3C" stroke-width="5" opacity=".35">${range(11).map((i) => `<path d="M${40 + i * 22} 120v136"/>`).join('')}</g>
<rect x="30" y="262" width="240" height="44" fill="#7B4A2B"/><rect x="30" y="260" width="240" height="7" fill="#A66A3D"/>
<path d="M138 246h24v14h-24z" fill="#2B2024"/><path d="M118 261h64" stroke="#2B2024" stroke-width="6" stroke-linecap="round"/>
<rect x="76" y="148" width="148" height="100" rx="7" fill="#2B2024"/><rect x="83" y="155" width="134" height="86" rx="2" fill="#FFF8EA"/>
<path d="M91 166h44M91 176h28" stroke="#30365E" stroke-width="4.5" stroke-linecap="round"/><rect x="178" y="162" width="31" height="15" rx="7.5" fill="#2F7D4F"/><path d="M186 172l5-5 4 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
${[16, 21, 19, 27, 33, 40, 47].map((h, i) => `<rect class="c" style="animation-delay:${(i * 0.09 - 6).toFixed(2)}s" x="${92 + i * 17}" y="${236 - h}" width="12" height="${h}" rx="1.5" fill="${i === 6 ? '#C2512E' : '#5E9C76'}"/>`).join('')}
${[[52, 4], [244, 6]].map(([x, n]) => range(n).map((i) => `<ellipse cx="${x}" cy="${257 - i * 7}" rx="12" ry="5" fill="#F2B632" stroke="#A66B12" stroke-width="1.5"/>`).join('')).join('')}`,
  },
];
