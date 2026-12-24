import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import letters from '../../design/letters.json';
import type { CatalogApp } from './catalog';
import { sourceCount, type Alternative } from './guides';
import { githubStats } from './github';
import { site } from './site';
import { markCells, spectrum } from './spectrum';
import { field, toneOf } from './tone';

const width = 1200;
const height = 630;
const edge = 76;
const ink = '#111214';
const paper = '#f3f4f6';

type Style = 'name' | 'text';
const tracking = { name: -28, text: -6 };
const alphabet = letters as unknown as Record<
  Style,
  { glyphs: Record<string, [number, string]>; kern: Record<string, number> }
>;

/** Width of a line and its drawing at 1000 units per em. Characters the font lacks are skipped. */
export function set(line: string, style: Style) {
  const { glyphs, kern } = alphabet[style];
  let x = 0;
  let previous = '';
  let paths = '';
  for (const char of line.normalize('NFC')) {
    const glyph = glyphs[char];
    if (!glyph) continue;
    x += (kern[previous + char] ?? 0) + (previous ? tracking[style] : 0);
    if (glyph[1])
      paths += `<path transform="translate(${x})" d="${glyph[1]}"/>`;
    x += glyph[0];
    previous = char;
  }
  return { width: x, paths };
}
function wrap(text: string, style: Style, size: number, room: number) {
  const lines: string[] = [];
  for (const word of text.split(/\s+/)) {
    const longer = lines.length ? `${lines.at(-1)} ${word}` : word;
    if (lines.length && (set(longer, style).width * size) / 1000 <= room)
      lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  return lines;
}
const draw = (
  line: string,
  style: Style,
  size: number,
  x: number,
  y: number,
  fill: string,
) =>
  `<g transform="translate(${x} ${y}) scale(${size / 1000})" fill="${fill}">${set(line, style).paths}</g>`;

/** The largest size at which the text fits the room in the given number of lines. */
function fitName(text: string, room: number, largest: number, count = 2) {
  for (let size = largest; size > 44; size -= 4) {
    const lines = wrap(text, 'name', size, room);
    if (
      lines.length <= count &&
      lines.every((line) => (set(line, 'name').width * size) / 1000 <= room)
    )
      return { size, lines };
  }
  return { size: 44, lines: wrap(text, 'name', 44, room).slice(0, 2) };
}
/** At most `count` lines; a longer text ends in an ellipsis. */
function clamp(lines: string[], count: number) {
  return lines.length <= count
    ? lines
    : [
        ...lines.slice(0, count - 1),
        `${lines[count - 1].replace(/[\s,.;:]+$/, '')}…`,
      ];
}

function signature(color: string, note: string, mark?: string) {
  const y = height - edge - 40;
  const tiles = markCells
    .map(
      ([column, row], index) =>
        `<rect x="${edge + column * 10.5}" y="${y + row * 10.5}" width="8.5" height="8.5" rx="2.2" fill="${mark ?? spectrum[index].color}"/>`,
    )
    .join('');
  const address = new URL(site.url).hostname;
  const right = set(note, 'text').width * 0.026;
  return `${tiles}${draw(address, 'text', 26, edge + 58, y + 29, color)}${draw(note, 'text', 26, width - edge - right, y + 29, color)}`;
}

type Placed = { app: CatalogApp; size: number; left: number; top: number };
const cache = path.resolve('node_modules/.cache/cards');

/** Draws a card, or takes it from the cache when neither its text nor its icons changed. */
async function render(background: string, body: string, icons: Placed[]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${background}"/>${body}</svg>`;
  const files = icons.map(({ app }) =>
    fs.readFileSync(path.resolve('content/apps', app.slug, app.icon!)),
  );
  const hash = createHash('sha1').update(svg);
  icons.forEach(({ size, left, top }, index) =>
    hash.update(`${size} ${left} ${top}`).update(files[index]),
  );
  const cached = path.join(cache, `${hash.digest('hex')}.jpg`);
  if (fs.existsSync(cached)) return fs.readFileSync(cached);
  const layers = await Promise.all(
    icons.map(async ({ size, left, top }, index) => ({
      input: await sharp(files[index], { density: 300 })
        .resize(size, size, {
          fit: 'contain',
          background: { r: 0, g: 0, b: 0, alpha: 0 },
        })
        .png({ compressionLevel: 1 })
        .toBuffer(),
      left,
      top,
    })),
  );
  const jpeg = await sharp(Buffer.from(svg))
    .composite(layers)
    .flatten({ background })
    .jpeg({ quality: 78, chromaSubsampling: '4:4:4' })
    .toBuffer();
  fs.mkdirSync(cache, { recursive: true });
  fs.writeFileSync(cached, jpeg);
  return jpeg;
}

/**
 * Astro writes one file at a time, so an endpoint draws all its cards on the first
 * request, eight at once, and hands them out as they are asked for.
 */
export function deck<T>(items: T[], draw: (item: T) => Promise<Buffer>) {
  let drawn: Map<T, Promise<Buffer>> | undefined;
  return async (item: T) => {
    if (import.meta.env?.DEV) return jpegResponse(await draw(item));
    if (!drawn) {
      drawn = new Map();
      const lanes: Promise<unknown>[] = Array(8).fill(Promise.resolve());
      items.forEach((entry, index) => {
        const next = lanes[index % 8].then(() => draw(entry));
        next.catch(() => {}); // Reported when its page asks for it.
        lanes[index % 8] = next.catch(() => {});
        drawn!.set(entry, next);
      });
    }
    return jpegResponse(await drawn.get(item)!);
  };
}
const jpegResponse = (jpeg: Buffer) =>
  new Response(new Uint8Array(jpeg), {
    headers: { 'Content-Type': 'image/jpeg' },
  });

/** Share image of an app page: its name on its own colour, 1200 × 630. */
export async function appCard(app: CatalogApp) {
  const { color, ink: tone } = field(await toneOf(app));
  const text = tone === 'ink' ? ink : '#ffffff';
  const size = 300;
  const room = app.icon ? width - edge * 3 - size : width - edge * 2;
  const name = fitName(app.name, room, 116);
  const summary = clamp(wrap(app.summary, 'text', 33, room - 20), 3);
  const leading = name.size * 1.02;
  const block = name.lines.length * leading + 24 + summary.length * 44;
  let y = Math.max(edge, (height - 90 - block) / 2) + name.size * 0.76;
  const middle = (height - 90) / 2 + 12;
  let body = '';
  for (const line of name.lines) {
    body += draw(line, 'name', name.size, edge - name.size * 0.03, y, text);
    y += leading;
  }
  y += 24 - name.size * 0.76 + 34;
  for (const line of summary) {
    body += draw(line, 'text', 33, edge, y, text);
    y += 44;
  }
  body += signature(text, app.license.length > 28 ? '' : app.license, text);
  return render(
    color,
    body,
    app.icon
      ? [
          {
            app,
            size,
            left: width - edge - size,
            top: Math.round(middle - size / 2),
          },
        ]
      : [],
  );
}

/** Share image of an alternatives page: the closed product struck out above its open replacements. */
export function alternativeCard(entry: Alternative) {
  const stars = (app: CatalogApp) => githubStats(app.slug)?.stars ?? 0;
  const shown = entry.apps
    .filter((app) => app.icon)
    .sort((a, b) => stars(b) - stars(a))
    .slice(0, 7);
  const name = fitName(entry.name, width - edge * 2, 128, 1);
  const leading = name.size * 1.02;
  let y = 96 + name.size * 0.76;
  let body = '';
  for (const line of name.lines) {
    const length = (set(line, 'name').width * name.size) / 1000;
    body += draw(line, 'name', name.size, edge - name.size * 0.03, y, paper);
    const strike = y - name.size * 0.3;
    body += `<rect x="${edge - 10}" y="${strike}" width="${length + 20}" height="${Math.max(7, name.size * 0.085)}" rx="4" fill="${spectrum[0].color}"/>`;
    y += leading;
  }
  y += 30 - name.size * 0.76 + 34;
  body += draw(
    `${sourceCount(entry.apps, 'alternatives')} for Mac`,
    'text',
    38,
    edge,
    y,
    paper,
  );
  body += signature(paper, '');
  const size = 118;
  const top = Math.round(y + 44);
  return render(
    ink,
    body,
    shown.map((app, index) => ({
      app,
      size,
      left: edge + index * (size + 28),
      top,
    })),
  );
}
