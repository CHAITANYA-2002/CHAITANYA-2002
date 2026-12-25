// Three results, each beside the simplest alternative. Sources: the README of
// credit-decision-engine, and ipo-listing-predictor and the AML blog in imarticus.
import { rupees, text } from './text.mjs';

export const RESULTS_SIZE = [900, 560];

const LOOK = {
  day: { surface: '#FFFDF8', edge: '#E4D9CC', ink: '#2A1A1E', soft: '#6A585C', bar: '#C2512E', base: '#B9AFA6', rule: '#EBE2D7' },
  night: { surface: '#161B22', edge: '#30363D', ink: '#F0F6FC', soft: '#A5AFBA', bar: '#D9663D', base: '#5B6570', rule: '#262D36' },
};

const ROWS = [
  { title: ['Loan defaulters', 'caught'], note: ['Synthetic borrowers,', 'same precision'], max: 100,
    bars: [['My gradient-boosted model', 81, '81%'], ['Logistic regression', 59, '59%']] },
  { money: true, title: ['IPO backtest,', 'expected profit'], note: ['202 IPOs, 2024 to 2026,', 'one lot each'], max: 38000,
    bars: [["Following my model's calls", 30588, '30,588'], ['Applying to every IPO', 24506, '24,506']] },
  { title: ['Where laundering', 'hides'], note: ['5.08 million synthetic', 'payments'], max: 100,
    bars: [['ACH share of laundering', 87, '87%'], ['ACH share of all payments', 12, '12%']] },
];

const BAR_X = 330;
const BAR_W = 460;

const bar = (y, w, fill, delay) => `<path class="b" style="animation-delay:${delay}s" d="M${BAR_X} ${y}h${w - 4}a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-${w - 4}z" fill="${fill}"/>`;

export const resultsCss = `.b{transform-origin:${BAR_X}px 0;animation:b 1.1s cubic-bezier(.2,.7,.2,1) backwards}@keyframes b{from{transform:scaleX(0)}}`;

export function results(mode) {
  const c = LOOK[mode];
  const rows = ROWS.map((row, r) => {
    const top = 24 + r * 178;
    const marks = row.bars.map(([label, value, shown], i) => {
      const y = top + 24 + i * 66;
      const w = Math.round((value / row.max) * BAR_W);
      return `${text(label, BAR_X, y + 4, { size: 22, fill: c.soft })}${bar(y + 14, w, i ? c.base : c.bar, (r * 0.15 + i * 0.1).toFixed(2))}${(row.money ? rupees : text)(shown, BAR_X + w + 12, y + 33, { size: 27, font: 'bold', fill: c.ink })}`;
    }).join('');
    const divider = r ? `<path d="M36 ${top - 10}H864" stroke="${c.rule}"/>` : '';
    return `${divider}${row.title.map((t, i) => text(t, 36, top + 38 + i * 31, { size: 28, font: 'bold', fill: c.ink })).join('')}${row.note.map((t, i) => text(t, 36, top + 101 + i * 25, { size: 20, fill: c.soft })).join('')}${marks}`;
  }).join('\n');
  return `<rect x="1" y="1" width="898" height="558" rx="14" fill="${c.surface}" stroke="${c.edge}" stroke-width="2"/>\n${rows}`;
}
