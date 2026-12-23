export type Repo = {
  full_name: string;
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  archived: boolean;
  fork: boolean;
  private?: boolean;
  pushed_at: string;
  license: { spdx_id: string } | null;
};
export type Release = {
  tag_name: string;
  draft: boolean;
  published_at: string;
  assets: { name: string }[];
};
export type Found = {
  repo: Repo;
  releases: Release[];
  /** Address of the license file, when GitHub found one. */
  licenseUrl: string;
};
export type Check = {
  state: 'yes' | 'no' | 'none';
  text: string;
  note: string;
};

/** "https://github.com/owner/app/issues" or "owner/app" → "owner/app". */
export function readRepo(text: string): string | null {
  const [, owner, name] =
    text
      .trim()
      .match(
        /^(?:(?:https?:\/\/)?(?:www\.)?github\.com\/|git@github\.com:)?([\w-]+)\/([\w.-]+)/i,
      ) ?? [];
  return owner && name ? `${owner}/${name.replace(/\.git$/, '')}` : null;
}

const other =
  /win(?:dows|32|64|-|_|\b)|linux|\.deb$|\.rpm$|appimage|android|\.apk$|\.ipa$|sha\d|\.sig$|\.asc$|source|src/i;
/** Whether a release file looks like a Mac app. */
export const isMacBuild = (name: string) =>
  /\.(?:dmg|pkg)$/i.test(name) ||
  (/\.(?:zip|tar\.gz|tgz|tar\.xz)$/i.test(name) &&
    /mac|osx|darwin|\.app\.|universal/i.test(name) &&
    !other.test(name.replace(/darwin/gi, 'mac')));

export const macRelease = (releases: Release[]) =>
  releases.find(
    (release) =>
      !release.draft && release.assets.some(({ name }) => isMacBuild(name)),
  );

export function checkRepo({ repo, releases, licenseUrl }: Found): Check[] {
  const build = macRelease(releases);
  const file = build?.assets.find(({ name }) => isMacBuild(name))?.name;
  const spdx = repo.license?.spdx_id;
  const months = Math.floor(
    (Date.now() - Date.parse(repo.pushed_at)) / (30.4 * 86_400_000),
  );
  return [
    licenseUrl
      ? spdx && spdx !== 'NOASSERTION'
        ? {
            state: 'yes',
            text: `License file found: ${spdx}`,
            note: 'We read the file itself before listing',
          }
        : {
            state: 'none',
            text: 'License file found, but GitHub can’t name it',
            note: 'Common with added notes. We read the file itself',
          }
      : {
          state: 'no',
          text: 'No license file found',
          note: 'Without one nobody may reuse the code. Add a LICENSE file first',
        },
    file
      ? /\.(?:dmg|pkg)$|\.app\./i.test(file)
        ? {
            state: 'yes',
            text: `Mac download in ${build!.tag_name}`,
            note: file,
          }
        : {
            state: 'none',
            text: `Mac archive in ${build!.tag_name}`,
            note: `${file}. Check that it holds an app with a window: command-line tools stay out`,
          }
      : releases.length
        ? {
            state: 'no',
            text: 'No Mac build in the recent releases',
            note: 'Attach a .dmg, .pkg or zipped app, or send the link to your own download page',
          }
        : {
            state: 'no',
            text: 'No releases yet',
            note: 'Publish a release with a built app, or send the link to your own download page',
          },
    repo.archived
      ? {
          state: 'no',
          text: 'The repository is archived',
          note: 'It can be listed, with an Unmaintained label',
        }
      : months >= 24
        ? {
            state: 'no',
            text: `No changes for ${Math.floor(months / 12)} years`,
            note: 'It can be listed, with an Unmaintained label',
          }
        : {
            state: 'yes',
            text: 'Active',
            note:
              months < 1
                ? 'Changed this month'
                : `Changed ${months} ${months === 1 ? 'month' : 'months'} ago`,
          },
    repo.fork
      ? {
          state: 'none',
          text: 'This is a fork',
          note: 'Say what it does that the original doesn’t',
        }
      : {
          state: 'yes',
          text: 'Original repository',
          note: repo.full_name,
        },
  ];
}

export const slugOf = (name: string) =>
  name
    .replace(/([a-z\d])([A-Z][a-z])/g, '$1-$2')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z\d]+/g, '-')
    .replace(/^-|-$/g, '');

/** A content/apps/<slug>/index.md with everything GitHub could tell filled in. */
export function record(
  { repo, releases, licenseUrl }: Found,
  fields: { name: string; category: string; summary: string },
  today: string,
): string {
  const quote = (text: string) => JSON.stringify(text);
  const build = macRelease(releases);
  const spdx = repo.license?.spdx_id;
  const website = repo.homepage?.startsWith('https://')
    ? repo.homepage
    : repo.html_url;
  return `---
name: ${quote(fields.name)}
summary: ${quote(fields.summary)}
category: ${quote(fields.category)}
tags: ["menu-bar"] # one to ten, reuse existing tags
repository: ${quote(repo.html_url)}
website: ${quote(website)}
license: ${quote(spdx && spdx !== 'NOASSERTION' ? spdx : 'SPDX id here')}
licenseUrl: ${quote(licenseUrl || `${repo.html_url}/blob/main/LICENSE`)}
download: ${quote(build ? `${repo.html_url}/releases/latest` : website)}
featured: false
added: ${quote(today)}
verified: ${quote(today)}
sources: [${[repo.html_url, licenseUrl, build && `${repo.html_url}/releases`]
    .filter(Boolean)
    .map((url) => quote(url as string))
    .join(', ')}]
assets: []
screenshots: []
---

Describe what the app does here, in 150 to 300 words of your own.
`;
}
