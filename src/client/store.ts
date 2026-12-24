import { macosRank } from '../lib/collections';

/** localStorage that survives private windows and full disks by forgetting instead of throwing. */
export function readJson<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '') ?? fallback;
  } catch {
    return fallback;
  }
}
export function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is off or full: the choice lasts until the page closes.
  }
}

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const cleanSlugs = (value: unknown): string[] =>
  Array.isArray(value)
    ? [
        ...new Set(
          value.filter((item) => typeof item === 'string' && slug.test(item)),
        ),
      ]
    : [];

/* The kit: app slugs the visitor collected, in the order they were added. */
let kit = cleanSlugs(readJson('oma-kit', []));
export const getKit = () => kit;
export function setKit(next: string[]) {
  kit = cleanSlugs(next);
  writeJson('oma-kit', kit);
  document.dispatchEvent(new CustomEvent('kit'));
}
export function toggleKit(app: string) {
  const added = !kit.includes(app);
  setKit(added ? [...kit, app] : kit.filter((item) => item !== app));
  return added;
}
/** "#iina+maccy" in a shared kit link. */
export const parseKit = (hash: string) =>
  cleanSlugs(hash.replace(/^#/, '').split(/[+,]|%20|%2B/i));

/* The visitor's Mac: what the site checks every app's requirements against. */
export type Mac = { macos: string; chip: 'apple-silicon' | 'intel' | '' };
let mac = readJson<Mac | null>('oma-mac', null);
export const getMac = () => mac;
export function setMac(next: Mac | null) {
  mac = next && (next.macos || next.chip) ? next : null;
  writeJson('oma-mac', mac);
  document.dispatchEvent(new CustomEvent('mac'));
}

/** Chromium can report the real macOS version and chip; Safari and Firefox can't, so they are asked. */
export async function detectMac(): Promise<Mac | null> {
  const agent = (
    navigator as Navigator & {
      userAgentData?: {
        platform: string;
        getHighEntropyValues(hints: string[]): Promise<{
          platformVersion?: string;
          architecture?: string;
        }>;
      };
    }
  ).userAgentData;
  if (agent?.platform !== 'macOS') return null;
  try {
    const { platformVersion = '', architecture = '' } =
      await agent.getHighEntropyValues(['platformVersion', 'architecture']);
    const [major, minor] = platformVersion.split('.');
    if (!Number(major)) return null;
    return {
      macos: Number(minor) ? `${major}.${minor}` : major,
      chip: architecture === 'arm' ? 'apple-silicon' : 'intel',
    };
  } catch {
    return null;
  }
}

export type Fit = { runs: boolean | null; reason: string };
/** Whether an app's recorded requirements suit the visitor's Mac; null when either side is unknown. */
export function fits(
  app: { macos?: string; arch: number },
  own: Mac | null = mac,
): Fit {
  if (!own) return { runs: null, reason: '' };
  if (own.chip === 'intel' && app.arch === 1)
    return { runs: false, reason: 'Needs Apple silicon' };
  if (own.macos && app.macos) {
    // "26" with no minor version means some 26 release, so allow every 26.x requirement.
    const have = macosRank(own.macos) + (own.macos.includes('.') ? 0 : 99);
    if (macosRank(app.macos) > have)
      return { runs: false, reason: `Needs macOS ${app.macos}` };
  }
  if (!app.macos && !app.arch) return { runs: null, reason: '' };
  return { runs: true, reason: '' };
}
export const macText = (own: Mac) =>
  [
    own.macos && `macOS ${own.macos}`,
    own.chip && (own.chip === 'intel' ? 'Intel' : 'Apple silicon'),
  ]
    .filter(Boolean)
    .join(', ');
