import type { App, Catalog } from './catalog';

/** One line of the visitor's list, and what the catalog knows about it. */
export type Found =
  | { name: string; kind: 'open'; app: App }
  | { name: string; kind: 'closed'; product: number; apps: App[] }
  | { name: string; kind: 'unknown' };

/** Closed products whose bundle name differs from their name; open apps record theirs in `bundles`. */
const aliases: Record<string, string> = {
  'zoom.us': 'zoom',
  iterm: 'iterm2',
  'setapp clean my mac': 'cleanmymac',
  'adobe acrobat dc': 'adobe acrobat',
  'adobe acrobat reader': 'adobe acrobat',
  'microsoft remote desktop': 'windows app',
  'tableplus setapp': 'tableplus',
  docker: 'docker desktop',
  'clean shot x': 'cleanshot x',
  parallels: 'parallels desktop',
  code: 'visual studio code',
  '4k video downloader': '4k video downloader plus',
  'clockify desktop': 'clockify',
  'cyberghost vpn': 'cyberghost',
  gitkraken: 'gitkraken desktop',
  herd: 'laravel herd',
  messenger: 'facebook messenger',
};
const key = (name: string) =>
  name.toLowerCase().replace(/[^\p{L}\p{N}+]/gu, '');

/**
 * Ships with macOS or comes free from Apple, so it is not a choice to judge. Finder lists
 * these next to your own apps; compared by key, because the file is called FindMy.app.
 */
const apple = new Set(
  'apple configurator,developer,safari,garageband,imovie,keynote,numbers,pages,utilities,xcode,testflight,app store,automator,books,calculator,calendar,chess,clock,contacts,dictionary,facetime,find my,font book,freeform,home,image capture,launchpad,apps,mail,maps,messages,mission control,music,news,notes,passwords,phone,photo booth,photos,podcasts,preview,quicktime player,reminders,shortcuts,siri,stickies,stocks,system settings,system preferences,textedit,time machine,tips,tv,voice memos,weather,iphone mirroring,games,journal,magnifier,image playground,siri ai,activity monitor,airport utility,audio midi setup,bluetooth file exchange,boot camp assistant,colorsync utility,console,digital color meter,disk utility,feedback assistant,grapher,keychain access,migration assistant,print center,screen sharing,screenshot,script editor,system information,terminal,voiceover utility'
    .split(',')
    .map(key),
);

/** "/Applications/Bartender 5.app/" → "Bartender 5". */
const bundleName = (line: string) =>
  line
    .trim()
    .replace(/\/+$/, '')
    .replace(/^.*\//, '')
    .replace(/\.app$/i, '');

/** "Adobe Photoshop 2026.app" → "adobe photoshop": lower case, no version, no edition. */
export function normalize(line: string): string {
  const name = bundleName(line)
    .toLowerCase()
    .replace(/[_\s]+/g, ' ')
    .trim();
  const known = aliases[name];
  if (known) return known;
  const plain = name
    .replace(/\s*\((?:beta|setapp|trial)\)$/, '')
    .replace(/[\s-]+(?:setapp|beta|classic|cc|dc|creator studio)$/, '')
    .replace(/(?:[\s-]+|(?<=[a-z]))v?(?:20\d\d|\d{1,2})(?:\.\d+)*$/, '')
    .trim();
  return aliases[plain] ?? (plain || name);
}

/**
 * Folder listings carry more than apps: headings, hidden files and loose documents are
 * dropped. Tools that stand in for `ls`, such as eza, put names with spaces in quotes.
 */
export const readList = (text: string) => [
  ...new Set(
    text
      .split(/[\r\n]+/)
      .map((line) => line.trim().replace(/^(['"])(.*)\1$/, '$2'))
      .filter(
        (line) =>
          line &&
          !/^\.|:$|\.(?:textclipping|webloc|dmg|pkg|zip|pdf|txt|png|jpe?g)$/i.test(
            line,
          ),
      ),
  ),
];

export function match(lines: string[], catalog: Catalog): Found[] {
  const open = new Map<string, App>();
  const add = (name: string, app: App) => {
    // When two apps share a name, the better-known one is the likelier guess.
    const known = open.get(name);
    if (!known || app.stars > known.stars) open.set(name, app);
  };
  // OBS Studio installs as "OBS": casks are named after the bundle, so they fill the gaps.
  for (const app of catalog.apps)
    if (app.brew) add(key(app.brew.replace(/^.*\//, '')), app);
  const casks = new Map(open);
  open.clear();
  for (const app of catalog.apps)
    for (const name of [app.name, ...app.bundles]) add(key(name), app);
  for (const [name, app] of casks) if (!open.has(name)) open.set(name, app);
  const products = new Map<string, number>();
  catalog.alternatives.forEach(({ name }, index) => {
    products.set(key(name), index);
    // "Adobe Photoshop" is installed under that name; "Photoshop" is what people call it.
    products.set(key(name.replace(/^(?:adobe|microsoft|google) /i, '')), index);
    products.set(key(name.replace(/ x$/i, '')), index);
  });
  return lines.flatMap((line): Found[] => {
    const plain = normalize(line);
    if (!plain || apple.has(key(plain))) return [];
    const name = bundleName(line);
    const exact = key(name);
    const loose = key(plain);
    const bare = key(plain.replace(/^(?:adobe|microsoft|google) /, ''));
    // Products go first: "Fork" in Applications is the well-known one, not an open namesake.
    const product =
      products.get(exact) ?? products.get(loose) ?? products.get(bare);
    const app = open.get(exact) ?? open.get(loose);
    if (product !== undefined)
      return [
        {
          name,
          kind: 'closed',
          product,
          apps: catalog.apps
            .filter((item) => item.replaces.includes(product))
            .sort((a, b) => b.stars - a.stars),
        },
      ];
    if (app) return [{ name, kind: 'open', app }];
    return [{ name, kind: 'unknown' }];
  });
}
