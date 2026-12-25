import { range } from './theme.mjs';

const steam = (x, d) => `<path class="st" style="animation-delay:${d}s" d="M${x} 196q-10-12 0-23t0-23" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
const envelope = (d, x) => `<g class="e" style="animation-delay:${d}s"><g transform="translate(${x} 200)"><rect width="42" height="28" rx="2" fill="#FFF8EA" stroke="#C9A77A" stroke-width="1.5"/><path d="M0 1l21 16L42 1" fill="none" stroke="#C9A77A" stroke-width="2.5"/><circle cx="33" cy="21" r="8" fill="#2F7D4F"/><path d="M29 21l3 3 5-6" fill="none" stroke="#fff" stroke-width="2.4"/></g></g>`;
const spark = (x, y, d) => `<path class="k" style="transform-origin:${x}px ${y}px;animation-delay:${d}s" d="M${x} ${y - 11}q2 9 11 11-9 2-11 11-2-9-11-11 9-2 11-11z" fill="#FFF6D0"/>`;

export const groundShops = [
  {
    file: 'rasoi', name: 'Rasoi', trade: 'office canteen system', board: '#A63A1E', awning: true,
    wallDay: '#FBE6BE', wallNight: '#D9A25C',
    css: `.st{animation:st 3.2s ease-in-out infinite;opacity:.7}@keyframes st{0%{opacity:0;transform:translateY(14px)}45%{opacity:.85}100%{opacity:0;transform:translateY(-16px)}}`,
    scene: () => `<path d="M44 152h212" stroke="#6B4022" stroke-width="5"/>
${[60, 82, 104].map((x, i) => `<path d="M${x} 152v${32 + i * 4}" stroke="#7C858C" stroke-width="4"/><ellipse cx="${x}" cy="${190 + i * 4}" rx="9" ry="7" fill="#9AA5AC"/>`).join('')}
<g><rect x="208" y="156" width="36" height="54" fill="#FFFDF6"/><path d="M208 210l6 5 6-5 6 5 6-5 6 5 6-5" fill="#FFFDF6"/><path d="M214 167h24M214 176h18M214 185h24M214 194h12" stroke="#8A6A4A" stroke-width="3"/></g>
${steam(134, -3)}${steam(156, -2)}${steam(178, -1)}
<rect x="30" y="262" width="240" height="44" fill="#8E9BA3"/><rect x="30" y="260" width="240" height="7" fill="#C5CFD4"/>
<path d="M106 212h100v34q0 16-18 16h-64q-18 0-18-16z" fill="#C77B34"/><path d="M106 224h100" stroke="#E7A860" stroke-width="5"/><ellipse cx="156" cy="211" rx="54" ry="9" fill="#E7A860"/><ellipse cx="156" cy="211" rx="45" ry="6" fill="#B2431F"/><path d="M98 222h10M204 222h10" stroke="#8C4F1C" stroke-width="7" stroke-linecap="round"/>
${range(6).map((i) => `<ellipse cx="64" cy="${258 - i * 5}" rx="24" ry="5" fill="${i % 2 ? '#fff' : '#DDE5E8'}" stroke="#8FA0A8"/>`).join('')}
<path d="M224 260l4-24h22l4 24z" fill="#B5633A"/><path d="M228 236h22" stroke="#7A3B1D" stroke-width="4"/>`,
  },
  {
    file: 'flowops', name: 'FlowOps', trade: 'outreach you sign off', board: '#8E1F24', awning: true,
    wallDay: '#CFE0EC', wallNight: '#8FA3B8',
    css: `.e{animation:e 6s linear infinite;opacity:0}@keyframes e{0%{opacity:0;transform:translate(-34px,14px) rotate(0)}12%{opacity:1}75%{opacity:1}100%{opacity:0;transform:translate(2px,-66px) rotate(4deg)}}`,
    scene: () => `<g fill="#8A5A36"><rect x="44" y="150" width="80" height="94"/></g>${range(12).map((i) => `<rect x="${49 + (i % 3) * 25}" y="${155 + Math.floor(i / 3) * 22}" width="20" height="17" fill="#4E2F1B"/>${i % 4 !== 1 ? `<rect x="${52 + (i % 3) * 25}" y="${160 + Math.floor(i / 3) * 22}" width="14" height="12" fill="${i % 3 ? '#FFF8EA' : '#F2D9A0'}"/>` : ''}`).join('')}
${envelope(-1, 216)}${envelope(-3, 213)}${envelope(-5, 219)}
<rect x="30" y="284" width="240" height="22" fill="#A08468"/>
<path d="M136 204q0-26 34-26t34 26z" fill="#D8362F"/><rect x="132" y="202" width="76" height="9" rx="3" fill="#A32420"/><rect x="139" y="211" width="62" height="76" fill="#D8362F"/><rect x="149" y="220" width="42" height="7" rx="3" fill="#3A0D0D"/><rect x="151" y="235" width="38" height="24" fill="#FFF1DC"/><path d="M156 242h28M156 249h20" stroke="#A32420" stroke-width="3"/><rect x="134" y="284" width="72" height="16" fill="#2B2024"/>`,
  },
  {
    file: 'manidoro', name: "Mani D'Oro", trade: 'gold jewellery store', board: '#1D1C12', awning: true, size: 34,
    wallDay: '#4A3A2A', wallNight: '#3A2A1E',
    css: `.k{animation:k 3.4s infinite;transform:scale(0)}@keyframes k{0%,60%,100%{transform:scale(0) rotate(0)}30%{transform:scale(1) rotate(45deg)}}`,
    scene: () => `<rect x="30" y="100" width="240" height="205" fill="#231E14"/><path d="M50 264V170q0-22 22-22h156q22 0 22 22v94z" fill="#5A1E2C"/>
<path d="M132 160h36v22q0 14 26 22 22 8 22 44v14H84v-14q0-36 22-44 26-8 26-22z" fill="#F1E2C8"/><path d="M132 178q18 12 36 0v6q0 5-3 9-15 8-30 0-3-4-3-9z" fill="#D9C3A0"/>
<path d="M112 203q38 62 76 0" fill="none" stroke="#E9B53A" stroke-width="5"/>${range(9).map((i) => { const a = (i / 8) * 2 - 1; return `<circle cx="${150 + a * 36}" cy="${235 - a * a * 27}" r="5.5" fill="#F6CC5C" stroke="#A8761A" stroke-width="1.4"/>`; }).join('')}<path d="M150 240l11 13-11 16-11-16z" fill="#1F9A7A" stroke="#F6CC5C" stroke-width="3"/>
<rect x="30" y="268" width="240" height="38" fill="#7B4A2B"/><rect x="30" y="266" width="240" height="6" fill="#D9A441"/>
${[66, 234].map((x) => `<path d="M${x - 17} 266v-13h34v13z" fill="#1D1C12"/><circle cx="${x}" cy="243" r="10" fill="none" stroke="#F6CC5C" stroke-width="4"/><path d="M${x - 6} 230h12l-6 8z" fill="#E8475A"/>`).join('')}
${spark(174, 222, 0)}${spark(66, 226, 1.1)}${spark(236, 224, 1.9)}${spark(126, 226, 2.6)}`,
  },
  {
    file: 'humorah', name: 'Humorah', trade: 'one photo, a new room', board: '#3C5A2E', awning: true,
    wallDay: '#EFE3D2', wallNight: '#CFA878',
    css: `.so{animation:so 9s infinite}@keyframes so{0%,28%{fill:#C2543C}33%,61%{fill:#1F7A78}66%,95%{fill:#D99A2B}100%{fill:#C2543C}}.wa{animation:wa 9s infinite}@keyframes wa{0%,28%{fill:#E9D8BF}33%,61%{fill:#E8B9A6}66%,95%{fill:#A9C4B4}100%{fill:#E9D8BF}}`,
    scene: (t) => `<rect class="wa" x="30" y="100" width="240" height="180" fill="#E9D8BF"/><rect x="30" y="272" width="240" height="34" fill="#A9744A"/><ellipse cx="150" cy="286" rx="92" ry="11" fill="#F3E3C6" opacity=".8"/>
<rect x="60" y="148" width="58" height="50" fill="${t.night ? '#1B2350' : '#9FD3E0'}" stroke="#fff" stroke-width="5"/><path d="M89 148v50M60 173h58" stroke="#fff" stroke-width="3.5"/>
<rect x="140" y="150" width="46" height="38" fill="#fff" stroke="#6B4022" stroke-width="4"/><path d="M145 183l12-17 9 10 6-7 9 14z" fill="#3C5A2E"/><circle cx="172" cy="161" r="4" fill="#E0923A"/>
<g class="so" fill="#C2543C"><rect x="88" y="212" width="112" height="44" rx="12"/><rect x="74" y="230" width="26" height="42" rx="10"/><rect x="188" y="230" width="26" height="42" rx="10"/><rect x="92" y="240" width="104" height="30" rx="6"/></g><path d="M144 242v26M94 250h100" stroke="#000" opacity=".16" stroke-width="3"/><path d="M84 272v10M204 272v10" stroke="#4E2F1B" stroke-width="6"/>
<path d="M236 280v-88" stroke="#4E2F1B" stroke-width="4"/><path d="M220 196l7-26h18l7 26z" fill="#F6CC5C"/><path d="M222 281h28" stroke="#4E2F1B" stroke-width="6" stroke-linecap="round"/>
<path d="M44 282l3-22h18l3 22z" fill="#B5633A"/><path d="M56 260q-18-14-14-34 14 10 14 34 0-26 12-38 8 22-12 38z" fill="#3E7A3A"/>`,
  },
];
