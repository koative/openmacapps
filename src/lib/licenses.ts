/** What a license asks of you, in one sentence. Combined and unusual licenses return ''. */
const rules: [RegExp, string][] = [
  [
    /^AGPL-/,
    'Use, change and share it. A changed version you share, or run for others over a network, must stay open under this license.',
  ],
  [
    /^LGPL-/,
    'Use, change and share it. Changes to its own code stay open; a program that only links to it can have any license.',
  ],
  [
    /^GPL-/,
    'Use, change and share it. A changed version you share must stay open under this license.',
  ],
  [
    /^MPL-2\.0$/,
    'Use, change and share it. Files you change stay open; the rest of your project can have any license.',
  ],
  [
    /^Apache-2\.0$/,
    'Use, change and share it, also in closed products, if you keep its notices. Includes a patent grant.',
  ],
  [
    /^(?:MIT|ISC|Zlib|BSD-[23]-Clause)$/,
    'Use, change and share it, also in closed products, if you keep the copyright notice.',
  ],
  [
    /^(?:Unlicense|CC0-1\.0|0BSD|WTFPL)$/,
    'Use, change and share it for anything, without conditions.',
  ],
];
export const licenseInShort = (spdx: string) =>
  / (?:AND|OR|WITH) /.test(spdx)
    ? ''
    : (rules.find(([pattern]) => pattern.test(spdx))?.[1] ?? '');
