import { categories, getApps } from '../lib/catalog';
import { collections } from '../lib/collections';
import { githubStats } from '../lib/github';
import { getAlternatives, getTopics } from '../lib/guides';
import { appImage } from '../lib/images';
import { allTones, field } from '../lib/tone';

/**
 * The search index behind Browse, the finder, Quick Look, kits and Scan, loaded on
 * first use. src/client/catalog.ts reads it; keep the two row layouts in step.
 */
export async function GET() {
  const apps = getApps();
  const tones = await allTones(apps);
  const tags = [...new Set(apps.flatMap((app) => app.tags))].sort();
  const tagIndex = new Map(tags.map((tag, index) => [tag, index]));
  const alternatives = getAlternatives();
  const alternativeIndex = new Map(
    alternatives.map((entry, index) => [entry.slug, index]),
  );
  const rows = await Promise.all(
    apps.map(async (app, index) => {
      const github = githubStats(app.slug);
      const { color, ink } = field(tones[index]);
      const icon =
        app.icon && app.iconUrl
          ? (await appImage(app.slug, app.icon, app.iconUrl, [128])).src
          : '';
      const shot = app.screenshots[0];
      return [
        app.slug,
        app.name,
        app.summary,
        categories.indexOf(app.category),
        app.tags.map((tag) => tagIndex.get(tag)),
        app.alternativeTo.map((slug) => alternativeIndex.get(slug)),
        app.license,
        (app.sourceAvailability === 'source-available' ? 1 : 0) |
          (app.maintenance === 'unmaintained' || github?.archived ? 2 : 0) |
          (app.notarized === true ? 4 : 0) |
          (app.notarized === false ? 8 : 0) |
          (app.featured ? 16 : 0) |
          (ink === 'ink' ? 32 : 0) |
          (app.freeDownload ? 64 : 0),
        app.macos ?? '',
        app.arch === 'both' ? 3 : app.arch === 'intel' ? 2 : app.arch ? 1 : 0,
        app.homebrew ?? '',
        github?.stars ?? -1,
        github?.release ? [github.release.tag, github.release.date] : 0,
        github?.pushed ?? '',
        app.added,
        icon,
        color,
        app.repository,
        // Most downloads are the repository's latest release; only the others are spelled out.
        app.download === `${app.repository}/releases/latest`
          ? ''
          : app.download,
        shot
          ? [
              (await appImage(app.slug, shot.src, shot.url, [800])).src,
              shot.alt,
            ]
          : 0,
        app.bundles ?? 0,
      ];
    }),
  );
  return new Response(
    JSON.stringify({
      categories,
      tags,
      alternatives: alternatives.map((entry) => [
        entry.slug,
        entry.name,
        entry.apps.length,
      ]),
      topics: getTopics().map((topic) => [
        topic.slug,
        topic.title,
        topic.apps.length,
      ]),
      kits: collections.map((kit) => [kit.id, kit.name, Object.keys(kit.apps)]),
      apps: rows,
    }),
    { headers: { 'Content-Type': 'application/json' } },
  );
}
