import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { z } from 'zod';
import { basePath } from './site';
import { writingProblems } from './writing';

export const categories = [
  'Productivity',
  'Developer tools',
  'Utilities',
  'Media',
  'Privacy & security',
  'Writing',
  'Design',
  'Internet',
  'Education',
  'Games',
  'AI',
] as const;

const approvedLicenses = new Set([
  'MIT',
  'Apache-2.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'ISC',
  'MPL-2.0',
  'GPL-2.0',
  'GPL-2.0-only',
  'GPL-2.0-or-later',
  'GPL-3.0',
  'GPL-3.0-only',
  'GPL-3.0-or-later',
  'LGPL-2.1',
  'LGPL-2.1-only',
  'LGPL-2.1-or-later',
  'LGPL-3.0',
  'LGPL-3.0-only',
  'LGPL-3.0-or-later',
  'AGPL-3.0',
  'AGPL-3.0-only',
  'AGPL-3.0-or-later',
  'Unlicense',
  'CC0-1.0',
  'Zlib',
  'Vim',
  'PostgreSQL',
]);
// Reviewed restrictions are kept separate from open-source SPDX licenses.
const sourceAvailableLicenses = new Set([
  'Apache-2.0 WITH Commons-Clause',
  'LicenseRef-Mac-Mouse-Fix',
  'FSL-1.1-MIT',
  'CC-BY-NC-4.0',
  'CC-BY-NC-ND-4.0',
  'LicenseRef-PasteBar',
  'LicenseRef-NotchPrompter',
  'LicenseRef-momo-Personal-Use-1.0',
  'PolyForm-Shield-1.0.0',
  // 2026-11-06: standard published licenses that allow personal use.
  'FSL-1.1-ALv2',
  'CC-BY-NC-SA-4.0',
  'PolyForm-Noncommercial-1.0.0',
  'PolyForm-Perimeter-1.0.1',
  'PolyForm-Strict-1.0.0',
  // BSL only when the Additional Use Grant allows ordinary use; check it per app.
  'BUSL-1.1',
  // VeraCrypt: new code Apache-2.0, code inherited from TrueCrypt under its 3.0 license.
  'Apache-2.0 AND LicenseRef-TrueCrypt-3.0',
]);
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const httpsUrl = z.url().refine((value) => {
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      !/\s/.test(value)
    );
  } catch {
    return false;
  }
}, 'Must be an HTTPS URL without credentials');
export const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`);
    return (
      !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
    );
  }, 'Must be a real ISO calendar date, quoted in YAML');
const imagePath = z
  .string()
  .regex(
    /^\.\/assets\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(?:png|jpg|jpeg|webp|gif|avif|svg)$/,
    'Use a local ./assets/ image path without traversal',
  );
const license = z.string().refine((value) => {
  if (sourceAvailableLicenses.has(value)) return true;
  const tokens = value.split(/ (?:AND|OR) /);
  return tokens.every((token) => approvedLicenses.has(token));
}, 'Use an approved SPDX identifier or AND / OR expression; review new licenses before adding them');
const screenshotSchema = z
  .object({
    src: imagePath,
    alt: z.string().trim().min(10),
    source: httpsUrl,
    credit: z.string().trim().min(1),
  })
  .strict();
export const appSchema = z
  .object({
    name: z.string().trim().min(1).max(60),
    summary: z.string().trim().min(15).max(130),
    category: z.enum(categories),
    tags: z
      .array(z.string().regex(slugPattern))
      .min(1)
      .max(10)
      .refine(
        (tags) => new Set(tags).size === tags.length,
        'Tags must be unique',
      ),
    // Proprietary products this app replaces; each id is a content/alternatives/<id>.md file.
    alternativeTo: z
      .array(z.string().regex(slugPattern))
      .default([])
      .refine(
        (ids) => new Set(ids).size === ids.length,
        'alternativeTo entries must be unique',
      ),
    repository: httpsUrl,
    website: httpsUrl,
    license,
    sourceAvailability: z
      .enum(['open-source', 'source-available'])
      .default('open-source'),
    licenseNotes: z.string().trim().min(20).optional(),
    maintenance: z.enum(['unmaintained']).optional(),
    maintenanceNote: z.string().trim().min(10).optional(),
    licenseUrl: httpsUrl,
    // A page readers land on (release or download page), never a file that starts downloading on click.
    download: httpsUrl.refine((value) => {
      const { hostname, pathname } = new URL(value);
      return !(
        pathname.includes('/releases/download/') ||
        hostname === 'raw.githubusercontent.com' ||
        (!pathname.includes('/blob/') &&
          /\.(?:dmg|pkg|zip|tar\.gz|tgz|tar\.xz|tar\.zst|saver|app)$/i.test(
            pathname,
          ))
      );
    }, 'Link to the release or download page, not to a file: use https://github.com/<owner>/<repo>/releases/latest for GitHub releases'),
    // Requirements of the current official download, as checked in the bundle or stated upstream; omit when unknown.
    macos: z
      .string()
      .regex(
        /^(?:10\.\d{1,2}|(?:1[1-9]|2\d)(?:\.\d{1,2})?)$/,
        'Use the minimum macOS version, quoted: "14", "13.5" or "10.15"',
      )
      .optional(),
    arch: z.enum(['apple-silicon', 'intel', 'both']).optional(),
    notarized: z.boolean().optional(),
    // True once the official macOS download has been checked and costs nothing; false when it is paid.
    freeDownload: z.boolean().optional(),
    // Kept by `bun run homebrew`: only casks pointing at this app's repository or website.
    // Third-party tap casks are written in full: owner/tap/token.
    homebrew: z
      .string()
      .regex(
        /^(?:[a-z0-9-]+\/[a-z0-9-]+\/)?[a-z0-9][a-z0-9.+-]*$/,
        'Use a Homebrew cask token (iina) or a tap cask (owner/tap/token)',
      )
      .optional(),
    // Names of the app in Applications, without ".app", when they differ from `name`. Scan reads them.
    bundles: z.array(z.string().trim().min(1).max(60)).min(1).optional(),
    featured: z.boolean().default(false),
    added: isoDate,
    verified: isoDate,
    icon: imagePath.optional(),
    screenshots: z.array(screenshotSchema).default([]),
    sources: z.array(httpsUrl).min(1),
    assets: z
      .array(
        z
          .object({
            path: imagePath,
            source: httpsUrl,
            credit: z.string().trim().min(1),
            license: z.string().trim().min(1),
          })
          .strict(),
      )
      .default([]),
  })
  .strict()
  .superRefine((data, ctx) => {
    const restricted = sourceAvailableLicenses.has(data.license);
    if (restricted !== (data.sourceAvailability === 'source-available')) {
      ctx.addIssue({
        code: 'custom',
        path: ['sourceAvailability'],
        message:
          'Restricted licenses must be labeled source-available; open-source licenses must be labeled open-source',
      });
    }
    if (restricted && !data.licenseNotes) {
      ctx.addIssue({
        code: 'custom',
        path: ['licenseNotes'],
        message: 'Explain the restrictions for source-available apps',
      });
    }
    if (data.maintenance === 'unmaintained' && !data.maintenanceNote) {
      ctx.addIssue({
        code: 'custom',
        path: ['maintenanceNote'],
        message: 'Provide a maintenance note for unmaintained apps',
      });
    }
    if (data.maintenanceNote && !data.maintenance) {
      ctx.addIssue({
        code: 'custom',
        path: ['maintenanceNote'],
        message: 'maintenanceNote requires maintenance: "unmaintained"',
      });
    }
  })
  .refine((data) => data.verified >= data.added, {
    message: 'verified must be on or after added',
    path: ['verified'],
  });

type AppData = z.infer<typeof appSchema>;
export type CatalogApp = Omit<AppData, 'screenshots'> & {
  id: string;
  slug: string;
  body: string;
  iconUrl: string | null;
  notices: { name: string; path: string; url: string }[];
  screenshots: (AppData['screenshots'][number] & { url: string })[];
};
export type App = CatalogApp;

export const catalogDirectory = path.resolve(process.cwd(), 'content/apps');
const env = (
  import.meta as ImportMeta & { env?: { BASE_URL?: string; PROD?: boolean } }
).env;
const defaultBase = env?.BASE_URL ?? basePath;

function assetUrl(slug: string, file: string, base = defaultBase): string {
  return `${base.replace(/\/$/, '')}/catalog/${slug}/${file.replace(/^\.\//, '')}`;
}

/** Splits a Markdown file into parsed YAML frontmatter and its trimmed body. */
export function parseMarkdown(source: string): { data: unknown; body: string } {
  const parts = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(source);
  if (!parts) throw new Error('Expected YAML frontmatter between --- lines');
  return {
    data: parseYaml(parts[1], { uniqueKeys: true }),
    body: parts[2].trim(),
  };
}

/** Duplicate-check key: ignores case, `www.`, `.git`, trailing slashes, query and hash. */
export function normalizeRepository(url: string): string {
  const { hostname, pathname } = new URL(url.toLowerCase());
  return `https://${hostname.replace(/^www\./, '')}${pathname.replace(/\/+$/, '').replace(/\.git$/, '')}`;
}

function ensureContainedFile(folder: string, relative: string): void {
  const root = fs.realpathSync(folder);
  const resolved = path.resolve(root, relative);
  if (!resolved.startsWith(`${root}${path.sep}`) || !fs.existsSync(resolved)) {
    throw new Error(
      `Asset does not exist or escapes its app folder: ${relative}`,
    );
  }
  const real = fs.realpathSync(resolved);
  if (!real.startsWith(`${root}${path.sep}`) || !fs.statSync(real).isFile()) {
    throw new Error(`Asset must be a file inside its app folder: ${relative}`);
  }
}

function walkImages(folder: string, prefix = './assets'): string[] {
  if (!fs.existsSync(folder)) return [];
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const file = `${prefix}/${entry.name}`;
    if (entry.isSymbolicLink())
      throw new Error(`Symbolic links are not allowed in assets: ${file}`);
    if (entry.isDirectory())
      return walkImages(path.join(folder, entry.name), file);
    return /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(entry.name) ? [file] : [];
  });
}

export function loadCatalog(
  directory = catalogDirectory,
  base = defaultBase,
): CatalogApp[] {
  if (!fs.existsSync(directory))
    throw new Error(`Catalog directory is missing: ${directory}`);
  const repositories = new Set<string>();
  // Sorted by name, then slug: several apps share a name, and directory order differs between systems.
  return fs
    .readdirSync(directory, { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith('.'))
    .map((entry): CatalogApp => {
      const slug = entry.name;
      try {
        if (!entry.isDirectory() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
          throw new Error(
            'App entries must be folders with lowercase, hyphen-separated slugs',
          );
        }
        const folder = path.join(directory, slug);
        const index = path.join(folder, 'index.md');
        ensureContainedFile(folder, './index.md');
        const source = fs.readFileSync(index, 'utf8');
        const { data: frontmatter, body } = parseMarkdown(source);
        const data = appSchema.parse(frontmatter);
        if (!body)
          throw new Error(
            'Write an original description below the frontmatter',
          );
        const problems = writingProblems(data, body);
        if (problems.length) throw new Error(problems.join('; '));
        const repository = normalizeRepository(data.repository);
        if (repositories.has(repository))
          throw new Error(`Duplicate repository: ${data.repository}`);
        repositories.add(repository);
        const assetPaths = data.assets.map((asset) => asset.path);
        if (new Set(assetPaths).size !== assetPaths.length)
          throw new Error('Duplicate asset provenance paths');
        const referenced = [
          data.icon,
          ...data.screenshots.map((shot) => shot.src),
        ].filter((file): file is string => !!file);
        for (const file of new Set([
          ...referenced,
          ...walkImages(path.join(folder, 'assets')),
        ])) {
          if (!assetPaths.includes(file))
            throw new Error(`Missing image provenance: ${file}`);
        }
        for (const asset of data.assets)
          ensureContainedFile(folder, asset.path);
        const assetFolder = path.join(folder, 'assets');
        const notices = (
          fs.existsSync(assetFolder) ? fs.readdirSync(assetFolder) : []
        )
          .filter((name) => /\.txt$/i.test(name))
          .sort()
          .map((name) => {
            if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.txt$/i.test(name)) {
              throw new Error(
                `Use a simple filename for license notices: ${name}`,
              );
            }
            const file = `./assets/${name}`;
            ensureContainedFile(folder, file);
            return { name, path: file, url: assetUrl(slug, file, base) };
          });
        return {
          ...data,
          id: slug,
          slug,
          body,
          notices,
          iconUrl: data.icon ? assetUrl(slug, data.icon, base) : null,
          screenshots: data.screenshots.map((shot) => ({
            ...shot,
            url: assetUrl(slug, shot.src, base),
          })),
        };
      } catch (error) {
        throw new Error(
          `[${slug}] ${error instanceof Error ? error.message : String(error)}`,
          { cause: error },
        );
      }
    })
    .sort(
      (a, b) =>
        a.name.localeCompare(b.name, 'en') || a.slug.localeCompare(b.slug),
    );
}

// Every page reads the catalog; a production build loads it once instead of once per page.
// Development and the Bun scripts always reread the folders so edits show up immediately.
let buildCache: CatalogApp[] | undefined;
export function getApps(): CatalogApp[] {
  if (!env?.PROD) return loadCatalog();
  return (buildCache ??= loadCatalog());
}

/** Newest additions first, then by name and slug: the order of the RSS feed, Recently Added and /new/. */
export const newestFirst = (apps: CatalogApp[]) =>
  [...apps].sort(
    (a, b) =>
      b.added.localeCompare(a.added) ||
      a.name.localeCompare(b.name) ||
      a.slug.localeCompare(b.slug),
  );

/** The largest hundred strictly below `n`, for prose like "more than 1,800" or "1,800+" that stays true as the catalog grows. */
export const hundredsBelow = (n: number) =>
  n > 100 ? Math.floor((n - 1) / 100) * 100 : n;
