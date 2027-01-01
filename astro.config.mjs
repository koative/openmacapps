import { defineConfig } from 'astro/config';
import { site, basePath } from './src/lib/site.ts';

/** Apps whose folder was renamed: old name → new name. Their earlier addresses keep working. */
const renamed = {
  'ai-novel-writer': 'pagekin',
  'beam-tv': 'rimokon',
  'mechvibes-dx': 'mechvibes',
  mframes: 'mreview',
  openbucket: 'bucketdeck',
  shotmap: 'cliparray',
  tusk: 'ramen',
};

export default defineConfig({
  site: new URL(site.url).origin,
  base: basePath,
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  redirects: Object.fromEntries(
    Object.entries(renamed).map(([from, to]) => [
      `/apps/${from}/`,
      `${basePath}apps/${to}/`,
    ]),
  ),
});
