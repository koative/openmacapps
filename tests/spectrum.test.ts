import { expect, test } from 'bun:test';
import { newReleases } from '../src/client/releases.ts';
import { score, terms, type App, type Catalog } from '../src/client/catalog.ts';
import { match, normalize, readList } from '../src/client/scan-match.ts';
import { arrange, type Row } from '../src/client/wall-layout.ts';
import { field } from '../src/lib/tone.ts';

const app = (over: Partial<App>): App =>
  ({
    slug: over.name!.toLowerCase(),
    nameKey: over.name!.toLowerCase(),
    text: '',
    tags: [],
    replaces: [],
    stars: 0,
    brew: '',
    bundles: [],
    ...over,
  }) as App;

test('an app known for a job outranks one that only carries the word in its name', () => {
  const words = terms('clipboard');
  const known = app({
    name: 'Maccy',
    text: 'clipboard',
    tags: ['clipboard'],
    stars: 22_800,
  });
  const namesake = app({ name: 'Batch Clipboard', stars: 40 });
  const sideFeature = app({
    name: 'Toolkit',
    text: 'clipboard history',
    tags: ['menu-bar', 'audio', 'windows', 'clipboard'],
    stars: 22_800,
  });
  expect(score(known, words)).toBeGreaterThan(score(namesake, words));
  expect(score(known, words)).toBeGreaterThan(score(sideFeature, words));
  expect(score(app({ name: 'IINA' }), words)).toBe(0);
});

test('a folder listing becomes product names', () => {
  expect(normalize('Adobe Photoshop 2026.app')).toBe('adobe photoshop');
  expect(normalize('/Applications/Bartender 5.app/')).toBe('bartender');
  expect(normalize('zoom.us.app')).toBe('zoom');
  expect(normalize('1Password.app')).toBe('1password');
  expect(normalize('Final Cut Pro.app')).toBe('final cut pro');
  expect(readList('.DS_Store\nIINA.app\r\nIINA.app\n\n/Applications:')).toEqual(
    ['IINA.app'],
  );
  // eza, a common stand-in for ls, quotes names with spaces.
  expect(
    readList(
      `'Brave Browser.app'\n"Bob's App.app"\nStats.app\n'Pasted 2026-12-01.textClipping'`,
    ),
  ).toEqual(['Brave Browser.app', "Bob's App.app", 'Stats.app']);
  expect(normalize('Keynote Creator Studio.app')).toBe('keynote');
  expect(normalize('scilab-2027.0.0.app')).toBe('scilab');
});

test('an app is recognized by its bundle name, the better known one first', () => {
  const catalog = {
    alternatives: [],
    apps: [
      app({ name: 'Zen', stars: 1 }),
      app({ name: 'Zen Browser', bundles: ['Zen'], stars: 2 }),
    ],
  } as unknown as Catalog;
  expect(match(['Zen.app'], catalog)).toMatchObject([
    { name: 'Zen', kind: 'open', app: { name: 'Zen Browser' } },
  ]);
  // Finder shows macOS's own apps in the same folder, some under a joined-up file name.
  expect(
    match(
      ['Developer.app', 'FindMy.app', 'VoiceMemos.app', 'Siri AI.app'],
      catalog,
    ),
  ).toEqual([]);
});

test('scanned names are sorted into open, closed and unknown', () => {
  const catalog = {
    alternatives: [
      { slug: 'photoshop', name: 'Adobe Photoshop', count: 1 },
      { slug: 'notion', name: 'Notion', count: 1 },
    ],
    apps: [
      app({ name: 'OBS Studio', brew: 'obs' }),
      app({ name: 'GIMP', replaces: [0] }),
    ],
  } as unknown as Catalog;
  const found = match(
    ['OBS.app', 'Adobe Photoshop 2026.app', 'Safari.app', 'Mystery.app'],
    catalog,
  );
  expect(found.map(({ kind }) => kind)).toEqual(['open', 'closed', 'unknown']);
  expect(found[1]).toMatchObject({ product: 0, apps: [{ name: 'GIMP' }] });
});

test('the wall places every icon once and keeps the opening clear', () => {
  const rows = Array.from({ length: 900 }, (_, i): Row => [
    `a${i}`,
    '',
    0,
    '000',
    i % 4 ? i % 360 : -1,
    i,
    i,
    1,
    900 - i,
  ]);
  const hole = { left: 400, right: 800, top: 200, bottom: 500 };
  const { places } = arrange(rows, 1200, 700, hole);
  expect(places.length).toBe(900);
  expect(new Set(places.map(({ index }) => index)).size).toBe(900);
  expect(new Set(places.map(({ x, y }) => `${x}:${y}`)).size).toBe(900);
  expect(
    places.some(({ x, y }) => x > 480 && x < 720 && y > 260 && y < 440),
  ).toBe(false);
  // Whatever room is left over, the four corners hold an icon.
  for (const [width, height] of [
    [1200, 700],
    [1230, 760],
    [1700, 900],
  ]) {
    const wall = arrange(rows, width, height, hole);
    const xs = wall.places.map(({ x }) => x);
    const ys = wall.places.map(({ y }) => y);
    const at = new Set(wall.places.map(({ x, y }) => `${x}:${y}`));
    for (const x of [Math.min(...xs), Math.max(...xs)])
      for (const y of [Math.min(...ys), Math.max(...ys)])
        expect(at.has(`${x}:${y}`)).toBe(true);
  }
  // Ranked orders start at the opening: most stars, then latest added.
  expect(arrange(rows, 1200, 700, hole, 'stars').places[0].index).toBe(899);
  expect(arrange(rows, 1200, 700, hole, 'newest').places[0].index).toBe(0);
  // A small wall keeps the newest apps, not the most starred ones.
  const small = arrange(
    rows,
    390,
    420,
    { left: 40, right: 350, top: 0, bottom: 260 },
    'newest',
  ).places.map(({ index }) => index);
  expect(small.length).toBeLessThan(900);
  expect(Math.max(...small)).toBe(small.length - 1);
});

test('text on every colour field keeps 5:1 contrast', () => {
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5]
      .map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  for (let h = 0; h < 360; h += 15)
    for (const l of [0.3, 0.5, 0.65, 0.8, 0.95]) {
      const { color, ink } = field({ l, c: 0.18, h, share: 1 });
      const [a, b] = [
        luminance(color),
        luminance(ink === 'ink' ? '#111214' : '#ffffff'),
      ];
      expect(
        (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
      ).toBeGreaterThanOrEqual(4.9);
    }
});

test('a kit reports newer releases and starts quietly for a new app', () => {
  const v1 = ['v1', '2026-12-01'] as const;
  const v2 = ['v2', '2026-12-10'] as const;
  const apps = [
    { slug: 'updated', release: v2 },
    { slug: 'same', release: v1 },
    { slug: 'just-added', release: v2 },
    { slug: 'pulled-back', release: v1 },
    { slug: 'release-gone', release: null },
    { slug: 'no-releases', release: null },
  ];
  const seen = {
    updated: v1,
    same: v1,
    'pulled-back': v2,
    'release-gone': v1,
    'left-the-kit': v1,
  };
  const first = newReleases(apps, seen);
  expect(first.fresh).toEqual(['updated']);
  expect(first.seen).toEqual({
    updated: v1,
    same: v1,
    'just-added': v2,
    'pulled-back': v2,
    'release-gone': v1,
    'no-releases': null,
  });
  // The news stays until the visitor marks it.
  expect(newReleases(apps, first.seen).fresh).toEqual(['updated']);
});
