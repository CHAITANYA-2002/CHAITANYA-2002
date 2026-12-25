import assert from 'node:assert/strict';
import test from 'node:test';
import { summarise } from '../lib/streak.mjs';

const days = (counts, first = 1) => counts.map((count, i) => ({ date: `2026-12-${String(first + i).padStart(2, '0')}`, count }));

test('adds up every day and finds the first active one', () => {
  const s = summarise(days([0, 2, 3]), '2026-12-03');
  assert.equal(s.total, 5);
  assert.equal(s.since, '2026-12-02');
});

test('a quiet today does not end the current streak', () => {
  const s = summarise(days([0, 1, 1, 0]), '2026-12-04');
  assert.deepEqual(s.current, { start: '2026-12-02', end: '2026-12-03', length: 2 });
});

test('a full quiet day ends the current streak', () => {
  assert.equal(summarise(days([1, 1, 0, 0]), '2026-12-04').current.length, 0);
});

test('keeps the longest run, and the earlier one when two are equal', () => {
  const s = summarise(days([1, 1, 1, 0, 1, 1, 1, 0, 1]), '2026-12-09');
  assert.deepEqual(s.longest, { start: '2026-12-01', end: '2026-12-03', length: 3 });
  assert.equal(s.current.length, 1);
});

test('ignores days after today, which GitHub includes in the current year', () => {
  const s = summarise(days([1, 1, 0, 0]), '2026-12-02');
  assert.equal(s.current.length, 2);
});

test('copes with no contributions at all', () => {
  const s = summarise(days([0, 0]), '2026-12-02');
  assert.equal(s.total + s.current.length + s.longest.length, 0);
});
