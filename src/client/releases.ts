import { loadCatalog } from './catalog';
import { getKit, readJson, writeJson } from './store';

type Release = readonly [tag: string, date: string] | null;
type State = {
  /** The UTC day of the last look; the data changes once a day. */
  day: string;
  /** The release each kit app had when it was added or last marked as updated. */
  seen: Record<string, Release>;
  /** Kit apps with a newer release than that. */
  fresh: string[];
};

/** Compares each app's release with the one on record; an app without a record starts from today's. */
export function newReleases(
  apps: { slug: string; release: Release }[],
  seen: Record<string, Release>,
): Pick<State, 'seen' | 'fresh'> {
  const next: Record<string, Release> = {};
  const fresh: string[] = [];
  for (const { slug, release } of apps) {
    const known = seen[slug] ?? release;
    next[slug] = known;
    // An older date is a fix for an earlier version or a pulled release, not news.
    if (known && release && release[0] !== known[0] && release[1] >= known[1])
      fresh.push(slug);
  }
  return { seen: next, fresh };
}

const key = 'oma-releases';
const read = (): State => ({
  day: '',
  seen: {},
  fresh: [],
  ...readJson<Partial<State>>(key, {}),
});

/** Kit apps with a new release, with the release on record. */
export const kitNews = () => {
  const { seen, fresh } = read();
  return getKit().flatMap((slug) => {
    const from = fresh.includes(slug) && seen[slug];
    return from ? [{ slug, from: from[0] }] : [];
  });
};

/** Looks for new releases once a day, and when the kit has an app without a record. */
export async function checkReleases() {
  const day = new Date().toISOString().slice(0, 10);
  const due = ({ day: last, seen }: State) =>
    last !== day || getKit().some((slug) => !(slug in seen));
  if (!getKit().length || !due(read())) return;
  const { bySlug } = await loadCatalog();
  const apps = getKit().map((slug) => ({
    slug,
    release: bySlug.get(slug)?.release ?? null,
  }));
  writeJson(key, { day, ...newReleases(apps, read().seen) });
  document.dispatchEvent(new CustomEvent('releases'));
}

/** Takes the current releases as the ones the visitor has. */
export async function markUpdated() {
  const { seen, fresh } = read();
  for (const slug of fresh) delete seen[slug];
  writeJson(key, { day: '', seen, fresh: [] });
  await checkReleases();
}
