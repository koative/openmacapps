import { test } from 'bun:test';
import assert from 'node:assert/strict';
import { getApps } from '../src/lib/catalog.ts';
import { relatedApps, relatedShelves } from '../src/lib/related.ts';

const app = (slug: string, tags: string[] = [], category = 'Utilities') => ({
  slug,
  tags,
  category: category as 'Utilities',
});
// Thirty apps that tie on category alone, named in alphabetical order.
const ties = Array.from({ length: 30 }, (_, index) =>
  app(`app-${String(index).padStart(2, '0')}`),
);

test('shared tags rank before category-only matches, unrelated apps never show', () => {
  const current = app('current', ['menu-bar']);
  const tagged = app('zz-tagged', ['menu-bar'], 'Productivity');
  const unrelated = app('unrelated', ['games'], 'Games');
  const shelf = relatedApps(current, [...ties, unrelated, tagged, current]);
  assert.equal(shelf[0], tagged);
  assert.equal(shelf.length, 12);
  assert.ok(!shelf.includes(unrelated) && !shelf.includes(current));
});

test('ties break the same way on every build, not alphabetically', () => {
  const current = app('current');
  const shelf = relatedApps(current, ties).map((other) => other.slug);
  assert.deepEqual(
    relatedApps(current, [...ties].reverse()).map((other) => other.slug),
    shelf,
  );
  assert.notDeepEqual(
    shelf,
    ties.slice(0, 12).map((other) => other.slug),
  );
  // Another page draws its own sample from the same tie.
  assert.notDeepEqual(
    relatedApps(app('other-page'), ties).map((other) => other.slug),
    shelf,
  );
});

test('every app page is linked from at least three other app pages', () => {
  const apps = getApps();
  const shelves = relatedShelves(apps);
  const links = new Map(apps.map(({ slug }) => [slug, 0]));
  for (const app of apps) {
    const shelf = shelves.get(app.slug)!;
    assert.ok(shelf.length <= 9 && !shelf.includes(app), app.slug);
    assert.equal(new Set(shelf).size, shelf.length, `${app.slug} repeats`);
    for (const { slug } of shelf) links.set(slug, links.get(slug)! + 1);
  }
  for (const [slug, count] of links) assert.ok(count >= 3, `${slug}: ${count}`);
  // Nearly every place still goes to the closest apps; every 25th page shows it.
  const sample = apps.filter((_, index) => index % 25 === 0);
  const kept = sample.flatMap((app) => {
    const closest = relatedApps(app, apps, 9);
    return shelves.get(app.slug)!.filter((other) => closest.includes(other));
  });
  assert.ok(kept.length / (sample.length * 9) > 0.9, `${kept.length} kept`);
}, 20_000);
