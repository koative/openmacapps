import {
  brewCommand,
  commandParts,
  macosRank,
  trustNote,
} from '../lib/collections';

const base = import.meta.env.BASE_URL;

export type App = {
  index: number;
  slug: string;
  name: string;
  summary: string;
  category: string;
  tags: string[];
  /** Products it replaces, as indexes into `Catalog.alternatives`. */
  replaces: number[];
  license: string;
  restricted: boolean;
  dormant: boolean;
  notarized: boolean | undefined;
  featured: boolean;
  free: boolean;
  macos: string;
  /** Bit 1: Apple silicon, bit 2: Intel. 0 when unknown. */
  arch: number;
  brew: string;
  /** Names in Applications that differ from `name`. */
  bundles: string[];
  stars: number;
  release: [tag: string, date: string] | null;
  pushed: string;
  added: string;
  icon: string;
  color: string;
  ink: string;
  repository: string;
  download: string;
  shot: [src: string, alt: string] | null;
  /** Lower-case text the finder matches. */
  nameKey: string;
  text: string;
};
export type Catalog = {
  categories: string[];
  tags: string[];
  alternatives: { slug: string; name: string; count: number }[];
  topics: { slug: string; title: string; count: number }[];
  kits: { id: string; name: string; apps: string[] }[];
  apps: App[];
  bySlug: Map<string, App>;
};

let pending: Promise<Catalog> | undefined;
/** The whole catalog, fetched once, the first time something needs it. */
export const loadCatalog = () =>
  (pending ??= fetch(`${base}apps.json`)
    .then((response) => {
      if (!response.ok) throw new Error(`apps.json: ${response.status}`);
      return response.json();
    })
    .then(read)
    .catch((error) => {
      pending = undefined;
      throw error;
    }));

// The row layout is written by src/pages/apps.json.ts.
function read(data: any): Catalog {
  const alternatives = data.alternatives.map(
    ([slug, name, count]: [string, string, number]) => ({ slug, name, count }),
  );
  const apps: App[] = data.apps.map((row: any[], index: number) => {
    const flags: number = row[7];
    const tags = row[4].map((tag: number) => data.tags[tag]);
    const category = data.categories[row[3]];
    const app: App = {
      index,
      slug: row[0],
      name: row[1],
      summary: row[2],
      category,
      tags,
      replaces: row[5],
      license: row[6],
      restricted: !!(flags & 1),
      dormant: !!(flags & 2),
      notarized: flags & 4 ? true : flags & 8 ? false : undefined,
      featured: !!(flags & 16),
      free: !!(flags & 64),
      macos: row[8],
      arch: row[9],
      brew: row[10],
      stars: row[11],
      release: row[12] || null,
      pushed: row[13],
      added: row[14],
      icon: row[15],
      color: row[16],
      ink: flags & 32 ? '#111214' : '#ffffff',
      repository: row[17],
      download: row[18] || `${row[17]}/releases/latest`,
      shot: row[19] || null,
      bundles: row[20] || [],
      nameKey: row[1].toLowerCase(),
      text: '',
    };
    app.text = [
      app.summary,
      category,
      tags.join(' ').replaceAll('-', ' '),
      tags.join(' '),
      row[5].map((id: number) => alternatives[id].name).join(' '),
      app.license,
    ]
      .join(' ')
      .toLowerCase();
    return app;
  });
  return {
    categories: data.categories,
    tags: data.tags,
    alternatives,
    topics: data.topics.map(
      ([slug, title, count]: [string, string, number]) => ({
        slug,
        title,
        count,
      }),
    ),
    kits: data.kits.map(([id, name, slugs]: [string, string, string[]]) => ({
      id,
      name,
      apps: slugs,
    })),
    apps,
    bySlug: new Map(apps.map((app) => [app.slug, app])),
  };
}

export const terms = (query: string) =>
  query.trim().toLowerCase().split(/\s+/).filter(Boolean);

/**
 * How well an app answers a query; 0 is no match. A name match leads, but an app
 * that thousands use for the job beats a stranger that merely has the word in its name.
 */
export function score(app: App, words: string[]): number {
  let total = 0;
  for (const word of words) {
    const at = app.nameKey.indexOf(word);
    if (at === 0) total += app.nameKey.length === word.length ? 120 : 80;
    else if (at > 0) total += /[\s-]/.test(app.nameKey[at - 1]) ? 38 : 30;
    else if (app.text.includes(` ${word}`) || app.text.startsWith(word))
      total += 14;
    else if (app.text.includes(word)) total += 6;
    else return 0;
    // Tags run from the main job to side features, so an early one says more.
    const tag = app.tags.findIndex((item) => item.includes(word));
    if (tag >= 0) total += Math.max(0, 16 - tag * 5);
  }
  return total + Math.log10(Math.max(app.stars, 0) + 1) * 12;
}

export function searchApps(apps: App[], query: string): App[] {
  const words = terms(query);
  if (!words.length) return [];
  return apps
    .map((app) => ({ app, points: score(app, words) }))
    .filter((hit) => hit.points > 0)
    .sort((a, b) => b.points - a.points || a.app.index - b.app.index)
    .map((hit) => hit.app);
}

/** Proprietary products whose name starts a word of the query's text. */
export const searchProducts = (catalog: Catalog, query: string) => {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return catalog.alternatives
    .filter(({ name }) => {
      const key = name.toLowerCase();
      return key.startsWith(q) || key.includes(` ${q}`);
    })
    .sort((a, b) => a.name.length - b.name.length);
};
export const searchTopics = (catalog: Catalog, query: string) => {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return catalog.topics.filter(({ title }) => title.toLowerCase().includes(q));
};

export const appUrl = (slug: string) => `${base}apps/${slug}/`;
export const licenseText = (app: App) =>
  app.dormant
    ? 'Unmaintained'
    : app.restricted
      ? 'Source available'
      : app.license.replaceAll('-only', '').replaceAll('-or-later', '+');
export const archText = (arch: number) =>
  ['', 'Apple silicon', 'Intel', 'Any Mac'][arch];
export const stars = (count: number) =>
  count < 0
    ? ''
    : count < 1000
      ? String(count)
      : `${(count / 1000).toFixed(count < 9950 ? 1 : 0).replace(/\.0$/, '')}k`;

/** "today", "3 days ago", "in Mar 2024": as coarse as the dates we hold. */
export function ago(date: string): string {
  const days = Math.max(
    0,
    Math.floor((Date.now() - Date.parse(`${date}T00:00:00Z`)) / 86_400_000),
  );
  if (days === 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 14) return `${days} days ago`;
  if (days < 60) return `${Math.round(days / 7)} weeks ago`;
  if (days < 365) return `${Math.round(days / 30.4)} months ago`;
  const years = Math.floor(days / 365);
  return `${years} ${years === 1 ? 'year' : 'years'} ago`;
}

export { brewCommand, commandParts, macosRank, trustNote };

/** Escapes text for the few places that build markup from catalog strings. */
export const esc = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        char
      ]!,
  );

export const iconHtml = (app: App, size: number, eager = false) =>
  app.icon
    ? `<img class="app-icon" src="${esc(app.icon)}" alt="" width="${size}" height="${size}" decoding="async"${eager ? '' : ' loading="lazy"'}>`
    : `<span class="app-icon icon-fallback" style="--size:${size}px;--tile:${app.color};--on-tile:${app.ink}" aria-hidden="true">${esc([...app.name][0])}</span>`;
