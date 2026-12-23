const name = 'OpenMacApps';

/** Publishing identity shared by Astro, generated files, and maintenance scripts. */
export const site = {
  name,
  title: `Open-source Mac apps: a curated macOS catalog — ${name}`,
  description:
    'Open-source Mac apps, and open replacements for the closed ones you use. Every listing links its license, source code and official download.',
  url: 'https://openmacapps.com/',
  repository: 'https://github.com/koative/openmacapps',
  /** The page ground in each appearance: `--ground` in global.css. */
  themeColor: { light: '#f1f2f4', dark: '#121316' },
  backgroundColor: '#f1f2f4',
};

export const basePath = new URL(site.url).pathname;
export const absoluteUrl = (path = '') => new URL(path, site.url).href;

/** Prevent content from terminating an inline JSON-LD script element. */
export const serializeJsonLd = (value: unknown) =>
  JSON.stringify(value).replace(/</g, '\\u003c');
