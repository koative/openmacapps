import fs from 'node:fs';
import path from 'node:path';

export type GithubStats = {
  stars: number;
  archived: boolean;
  /** Date of the last push to any branch, YYYY-MM-DD. */
  pushed: string;
  release: { tag: string; date: string } | null;
};

/** Written by `bun run github` (scripts/github.ts) before a deploy; absent in most local builds. */
export const githubFile = path.resolve(process.cwd(), 'public/github.json');

let cache:
  { fetched: string; apps: Record<string, GithubStats> } | null | undefined;
function load() {
  if (cache === undefined)
    cache = fs.existsSync(githubFile)
      ? JSON.parse(fs.readFileSync(githubFile, 'utf8'))
      : null;
  return cache;
}

/** The day the numbers were read, YYYY-MM-DD. */
export const githubFetched = () => load()?.fetched;

export const githubStats = (slug: string): GithubStats | undefined =>
  load()?.apps[slug];

/** Apps whose latest release came out in the last seven days: newest day first, best known first within a day. */
export function releasedThisWeek<T extends { slug: string }>(
  apps: T[],
  fetched = githubFetched(),
  statsOf: (slug: string) => GithubStats | undefined = githubStats,
) {
  if (!fetched) return [];
  const since = new Date(Date.parse(fetched) - 6 * 86_400_000)
    .toISOString()
    .slice(0, 10);
  return apps
    .flatMap((app) => {
      const stats = statsOf(app.slug);
      return stats?.release && stats.release.date >= since
        ? [{ app, stars: stats.stars, release: stats.release }]
        : [];
    })
    .sort(
      (a, b) =>
        b.release.date.localeCompare(a.release.date) || b.stars - a.stars,
    );
}

/** "12,345" below 10,000 and "12.3k" above, as GitHub shows it. */
export const formatStars = (stars: number) =>
  stars < 10_000
    ? stars.toLocaleString('en-US')
    : `${(stars / 1000).toFixed(stars < 100_000 ? 1 : 0).replace(/\.0$/, '')}k`;
