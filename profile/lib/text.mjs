// Text is drawn as outlines, so the pictures look the same on every machine
// and need no font files (GitHub blocks fonts inside images).
import { readFileSync } from 'node:fs';
import opentype from 'opentype.js';

const load = (path) => {
  const file = readFileSync(new URL(`../node_modules/@fontsource/${path}`, import.meta.url));
  return opentype.parse(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength));
};

const FONTS = {
  sign: load('yatra-one/files/yatra-one-latin-400-normal.woff'),
  body: load('mukta/files/mukta-latin-500-normal.woff'),
  bold: load('mukta/files/mukta-latin-700-normal.woff'),
};

// The rupee sign lives in Mukta's extended file, so it is drawn from there.
const RUPEE = '\u20B9';
const extended = load('mukta/files/mukta-latin-ext-700-normal.woff');

export const measure = (value, size, font = 'body') => FONTS[font].getAdvanceWidth(value, size);

export function rupees(amount, x, y, { size, fill }) {
  const sign = `<path fill="${fill}" d="${extended.getPath(RUPEE, x, y, size).toPathData(1)}"/>`;
  return sign + text(amount, x + extended.getAdvanceWidth(RUPEE, size) + 1, y, { size, font: 'bold', fill });
}

export function text(value, x, y, { size = 20, font = 'body', fill = '#000', anchor = 'start', extra = '' } = {}) {
  const missing = [...value].filter((c) => c !== ' ' && FONTS[font].charToGlyphIndex(c) === 0);
  if (missing.length) throw new Error(`Font "${font}" cannot draw: ${missing.join(' ')}`);
  const width = measure(value, size, font);
  const start = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
  return `<path fill="${fill}" ${extra} d="${FONTS[font].getPath(value, start, y, size).toPathData(1)}"/>`;
}
