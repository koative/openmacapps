import { categories, getApps } from '../lib/catalog';
import { githubStats } from '../lib/github';
import { allTones, field, sprite } from '../lib/tone';

/** What the wall needs to place and name every icon, one row per app in catalog order. */
export async function GET() {
  const apps = getApps();
  const tones = await allTones(apps);
  return new Response(
    JSON.stringify({
      sprite,
      categories,
      apps: apps.map((app, index) => {
        const tone = tones[index];
        const neutral = tone.share < 0.12;
        return [
          app.slug,
          app.name,
          categories.indexOf(app.category),
          field(tone).color.slice(1),
          neutral ? -1 : Math.round(tone.h),
          Math.round(
            (neutral ? tone.l : tone.c * Math.sqrt(tone.share)) * 1000,
          ),
          githubStats(app.slug)?.stars ?? 0,
          app.icon ? 1 : 0,
          Date.parse(app.added) / 86_400_000,
        ];
      }),
    }),
    { headers: { 'Content-Type': 'application/json' } },
  );
}
