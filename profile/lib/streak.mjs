// Streaks and totals from GitHub's daily contribution counts.
// `days` is every day in date order: [{ date: '2026-12-25', count: 3 }, ...]
export function summarise(days, today) {
  const past = days.filter((d) => d.date <= today);
  const runs = past.reduce((list, day) => {
    if (day.count === 0) return [...list, null];
    const last = list.at(-1);
    return last
      ? [...list.slice(0, -1), { ...last, end: day.date, length: last.length + 1 }]
      : [...list, { start: day.date, end: day.date, length: 1 }];
  }, []);

  // A streak is still alive today even if nothing has been pushed yet today.
  const quietToday = past.at(-1)?.date === today && past.at(-1).count === 0;
  const current = (quietToday ? runs.at(-2) : runs.at(-1)) ?? { start: today, end: today, length: 0 };
  const longest = runs.filter(Boolean).reduce((best, run) => (run.length > best.length ? run : best), { start: today, end: today, length: 0 });
  return {
    total: past.reduce((sum, d) => sum + d.count, 0),
    since: past.find((d) => d.count > 0)?.date ?? today,
    current,
    longest,
  };
}
