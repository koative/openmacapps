import { expect, test } from 'bun:test';
import { macosRank } from '../src/lib/collections';
import { formatStars, releasedThisWeek } from '../src/lib/github';

test('formatStars shortens large counts like GitHub', () => {
  expect(formatStars(0)).toBe('0');
  expect(formatStars(9_999)).toBe('9,999');
  expect(formatStars(10_000)).toBe('10k');
  expect(formatStars(47_144)).toBe('47.1k');
  expect(formatStars(123_456)).toBe('123k');
});

test('macosRank orders 10.x below 11 and point releases within a major', () => {
  expect(macosRank('10.15')).toBeLessThan(macosRank('11'));
  expect(macosRank('14')).toBeLessThan(macosRank('14.5'));
  expect(macosRank('14.5')).toBeLessThan(macosRank('15'));
});

test('releasedThisWeek keeps seven days, newest day first, best known first within a day', () => {
  const stats = (date: string | null, stars: number) => ({
    stars,
    archived: false,
    pushed: '2026-12-26',
    release: date ? { tag: 'v1', date } : null,
  });
  const table: Record<string, ReturnType<typeof stats>> = {
    old: stats('2026-12-19', 900),
    first: stats('2026-12-20', 5),
    small: stats('2026-12-25', 10),
    big: stats('2026-12-25', 500),
    none: stats(null, 9_999),
  };
  const apps = [...Object.keys(table), 'unread'].map((slug) => ({ slug }));
  const week = releasedThisWeek(apps, '2026-12-26', (slug) => table[slug]);
  expect(week.map(({ app }) => app.slug)).toEqual(['big', 'small', 'first']);
  expect(releasedThisWeek(apps, '', (slug) => table[slug])).toEqual([]);
});
