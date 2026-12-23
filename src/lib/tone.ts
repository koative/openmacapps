import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import type { CatalogApp } from './catalog';
import { spectrum } from './spectrum';

/** An app's colour, read from its own icon: OKLCH lightness, chroma, hue, and how much of the icon is coloured. */
export type Tone = { l: number; c: number; h: number; share: number };

const linear = (value: number) => {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const gamma = (c: number) =>
  c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;

/** sRGB bytes to OKLCH (hue in degrees). */
function toOklch(red: number, green: number, blue: number) {
  const [r, g, b] = [linear(red), linear(green), linear(blue)];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {
    l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    c: Math.hypot(a, bb),
    h: ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360,
  };
}

/** OKLCH to linear sRGB; channels leave 0–1 when the colour is out of gamut. */
function toLinear(l: number, c: number, h: number): [number, number, number] {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ];
}

/** Reduces chroma until the colour fits sRGB, so the contrast we compute is the contrast shown. */
function fit(l: number, c: number, h: number): [number, number, number] {
  let chroma = c;
  let rgb = toLinear(l, chroma, h);
  while (chroma > 0 && rgb.some((v) => v < -0.0005 || v > 1.0005)) {
    chroma -= 0.004;
    rgb = toLinear(l, Math.max(0, chroma), h);
  }
  return rgb.map((v) => Math.min(1, Math.max(0, v))) as [
    number,
    number,
    number,
  ];
}
const luminance = ([r, g, b]: number[]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const hex = (rgb: number[]) =>
  `#${rgb
    .map((v) =>
      Math.round(gamma(v) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;

const INK = 0.0056; // luminance of #111214, the dark ink used on colour fields
/** WCAG contrast of a field against white and against ink. */
const contrast = (field: number) => ({
  white: 1.05 / (field + 0.05),
  ink: (field + 0.05) / (INK + 0.05),
});

/** The page field for an app: its own hue at a strength that keeps text at 5:1 or better. */
export function field(tone: Tone): { color: string; ink: 'white' | 'ink' } {
  // Icons with next to no colour get graphite rather than a guessed hue.
  if (tone.share < 0.12) {
    const l = tone.l > 0.72 ? 0.9 : 0.27;
    return {
      color: hex(fit(l, 0.004, 260)),
      ink: l > 0.5 ? 'ink' : 'white',
    };
  }
  // Yellows only look like themselves when they are light, so they never carry white text.
  const yellow = tone.h > 48 && tone.h < 118;
  let l = Math.min(0.86, Math.max(yellow ? 0.76 : 0.42, tone.l));
  const c = Math.min(0.23, Math.max(0.09, tone.c * 1.1));
  // White text on mid-tones, ink once the colour itself is light; then move away from the text.
  const dark = l < 0.66;
  for (let step = 0; step < 40; step++) {
    const rgb = fit(l, c, tone.h);
    const ratio = contrast(luminance(rgb));
    if ((dark ? ratio.white : ratio.ink) >= 5)
      return { color: hex(rgb), ink: dark ? 'white' : 'ink' };
    l += dark ? -0.01 : 0.01;
  }
  return { color: '#2a2b2f', ink: 'white' };
}

const cacheFile = path.resolve(process.cwd(), 'node_modules/.cache/tones.json');
let cache: Record<string, Tone> | undefined;
const loadCache = () =>
  (cache ??= fs.existsSync(cacheFile)
    ? JSON.parse(fs.readFileSync(cacheFile, 'utf8'))
    : {})!;
/** An app without artwork borrows its category's colour. */
const categoryFallback = (app: CatalogApp): Tone => {
  const { color } = spectrum.find((entry) => entry.category === app.category)!;
  const channel = (at: number) => parseInt(color.slice(at, at + 2), 16);
  return { ...toOklch(channel(1), channel(3), channel(5)), share: 1 };
};
const iconFile = (app: CatalogApp) =>
  path.resolve(process.cwd(), 'content/apps', app.slug, app.icon!);

/** The strongest hue in the icon, weighted by chroma. */
export async function toneOf(app: CatalogApp): Promise<Tone> {
  if (!app.icon) return categoryFallback(app);
  const file = iconFile(app);
  const { size, mtimeMs } = fs.statSync(file);
  const key = `${app.slug}:${size}:${Math.round(mtimeMs)}`;
  const known = loadCache()[key];
  if (known) return known;
  const pixels = await sharp(file, { limitInputPixels: false })
    .resize(64, 64, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .ensureAlpha()
    .raw()
    .toBuffer();
  const weight = new Float64Array(36);
  const light = new Float64Array(36);
  const chroma = new Float64Array(36);
  const hue = new Float64Array(36);
  let opaque = 0;
  let coloured = 0;
  let allLight = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 128) continue;
    const { l, c, h } = toOklch(pixels[i], pixels[i + 1], pixels[i + 2]);
    opaque++;
    allLight += l;
    if (c < 0.045) continue;
    coloured++;
    const bin = Math.floor(h / 10) % 36;
    weight[bin] += c;
    light[bin] += c * l;
    chroma[bin] += c * c;
    hue[bin] += c * h;
  }
  let best = 0;
  let bestWeight = 0;
  for (let bin = 0; bin < 36; bin++) {
    const total =
      weight[bin] + 0.6 * (weight[(bin + 1) % 36] + weight[(bin + 35) % 36]);
    if (total > bestWeight) [best, bestWeight] = [bin, total];
  }
  const share = opaque ? coloured / opaque : 0;
  const round = (n: number) => Math.round(n * 1000) / 1000;
  const tone: Tone =
    share < 0.12 || !weight[best]
      ? {
          l: round(opaque ? allLight / opaque : 0.5),
          c: 0,
          h: 260,
          share: round(share),
        }
      : {
          l: round(light[best] / weight[best]),
          c: round(chroma[best] / weight[best]),
          h: round(hue[best] / weight[best]),
          share: round(share),
        };
  loadCache()[key] = tone;
  return tone;
}

/** Runs `task` over `items`, `width` at a time. */
async function pool<T, R>(
  items: T[],
  width: number,
  task: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: width }, async () => {
      while (next < items.length) {
        const index = next++;
        results[index] = await task(items[index], index);
      }
    }),
  );
  return results;
}

export async function allTones(apps: CatalogApp[]): Promise<Tone[]> {
  const tones = await pool(apps, 12, toneOf);
  fs.mkdirSync(path.dirname(cacheFile), { recursive: true });
  fs.writeFileSync(cacheFile, JSON.stringify(cache ?? {}));
  return tones;
}

/** Sprite geometry shared by the sheet and the wall that draws it. */
export const sprite = { size: 48, columns: 48 };

/** Every icon on one sheet, in the order of `apps`. Apps without an icon leave their cell empty. */
export async function spriteSheet(apps: CatalogApp[]): Promise<Buffer> {
  const { size, columns } = sprite;
  // Drawing 2,000 icons takes about 20 seconds, so the sheet is kept until an icon changes.
  const key = createHash('sha1');
  for (const app of apps) {
    const stat = app.icon ? fs.statSync(iconFile(app)) : null;
    key.update(`${app.slug}:${stat?.size}:${stat?.mtimeMs}\n`);
  }
  const cached = path.join(
    path.dirname(cacheFile),
    `wall-${key.digest('hex').slice(0, 16)}.webp`,
  );
  if (fs.existsSync(cached)) return fs.readFileSync(cached);
  const cells = await pool(apps, 12, async (app, index) => {
    if (!app.icon) return null;
    const input = await sharp(iconFile(app), { limitInputPixels: false })
      // Icon files carry different amounts of empty margin; trimming it makes them one size.
      .resize(160, 160, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .ensureAlpha()
      .png()
      .toBuffer();
    const trimmed = await sharp(input)
      .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 40 })
      .toBuffer()
      .catch(() => input);
    return {
      input: await sharp(trimmed)
        // One clear pixel all round keeps neighbours from bleeding in when scaled.
        .resize(size - 2, size - 2, {
          fit: 'contain',
          background: { r: 0, g: 0, b: 0, alpha: 0 },
        })
        .png()
        .toBuffer(),
      left: (index % columns) * size + 1,
      top: Math.floor(index / columns) * size + 1,
    };
  });
  const sheet = await sharp({
    create: {
      width: columns * size,
      height: Math.ceil(apps.length / columns) * size,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite(cells.filter((cell) => cell !== null))
    .webp({ quality: 68, alphaQuality: 80, effort: 5 })
    .toBuffer();
  fs.mkdirSync(path.dirname(cached), { recursive: true });
  fs.writeFileSync(cached, sheet);
  return sheet;
}
