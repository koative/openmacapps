/**
 * Draws every brand file from one description of the mark: `bun run brand`.
 * Colours and tile order come from src/lib/spectrum.ts, text outlines from design/type.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { arrange, type Row } from '../src/client/wall-layout';
import { set } from '../src/lib/card';
import { getApps } from '../src/lib/catalog';
import { markCells, spectrum } from '../src/lib/spectrum';
import { sprite, spriteSheet } from '../src/lib/tone';
import { GET as wallData } from '../src/pages/wall.json';

const root = path.resolve(import.meta.dir, '..');
const type = JSON.parse(
  fs.readFileSync(path.join(root, 'design/type.json'), 'utf8'),
) as {
  capHeight: number;
  wordmark: { d: string; width: number };
  headline: { d: string; width: number }[];
};
const INK = '#111214';
const PAPER = '#f3f4f6';
const n = (value: number) => +value.toFixed(3);
const save = (file: string, content: string) =>
  fs.writeFileSync(path.join(root, 'public', file), content);

/** The eleven tiles in a square of `size`; `color` overrides the category colours. */
function tiles(size: number, x = 0, y = 0, color?: string) {
  const tile = size * 0.21;
  const step = (size - tile) / 3;
  return markCells
    .map(
      ([column, row], index) =>
        `<rect x="${n(x + column * step)}" y="${n(y + row * step)}" width="${n(tile)}" height="${n(tile)}" rx="${n(size * 0.054)}" fill="${color ?? spectrum[index].color}"/>`,
    )
    .join('');
}
const svg = (width: number, height: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>\n`;
const png = (source: string, size: number, file: string) =>
  sharp(Buffer.from(source), { density: 72 * Math.max(1, size / 256) })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, 'public', file));

// The mark, alone and in one colour.
const mark = svg(100, 100, tiles(100));
save('brand/mark.svg', mark);
save('brand/glyph.svg', svg(100, 100, tiles(100, 0, 0, 'currentColor')));
save('brand/glyph-black.svg', svg(100, 100, tiles(100, 0, 0, '#000')));
save('brand/glyph-white.svg', svg(100, 100, tiles(100, 0, 0, '#fff')));

// 16 px version: 3 px tiles and 1 px gaps on the pixel grid, one spare pixel left and below.
const smallTiles = (x: number, y: number) =>
  markCells
    .map(
      ([column, row], index) =>
        `<rect x="${x + column * 4}" y="${y + row * 4}" width="3" height="3" rx=".7" fill="${spectrum[index].color}"/>`,
    )
    .join('');
const small = svg(16, 16, smallTiles(1, 0));
save('brand/favicon.svg', small);
save('favicon.svg', small);

// The app icon: a macOS body (824 of 1024 px) in ink with the mark inside.
const squircle = (x: number, y: number, size: number) => {
  // Superellipse |u|^5 + |v|^5 = 1, close to the shape macOS cuts icons to.
  const points = Array.from({ length: 180 }, (_, index) => {
    const angle = (index / 180) * Math.PI * 2;
    const bend = (value: number) =>
      Math.sign(value) * Math.abs(value) ** (2 / 5);
    return `${n(x + (size / 2) * (1 + bend(Math.cos(angle))))} ${n(y + (size / 2) * (1 + bend(Math.sin(angle))))}`;
  });
  return `M${points.join('L')}Z`;
};
const icon = (size: number, body: number, art: number, shadow = false) => {
  const inset = (size - body) / 2;
  const at = (size - art) / 2;
  return svg(
    size,
    size,
    `${shadow ? '<defs><filter id="s" color-interpolation-filters="sRGB" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000" flood-opacity=".3"/></filter></defs>' : ''}<path d="${squircle(inset, inset, body)}" fill="${INK}"${shadow ? ' filter="url(#s)"' : ''}/>${tiles(art, at, at)}`,
  );
};
const appIcon = icon(1024, 824, 500, true);
save('brand/app-icon.svg', appIcon);
const full = (size: number, art: number) =>
  svg(
    size,
    size,
    `<rect width="${size}" height="${size}" fill="${INK}"/>${tiles(art, (size - art) / 2, (size - art) / 2)}`,
  );

// Lockups: mark height 1.6 × cap height, centred on it, gap 0.42 × the mark.
const lockup = (ink: string) => {
  const height = 160;
  const scale = height / 1.6 / type.capHeight;
  const gap = height * 0.42;
  const width = Math.ceil(height + gap + type.wordmark.width * scale);
  const baseline = height / 2 + (type.capHeight * scale) / 2;
  return svg(
    width,
    height,
    `<title>OpenMacApps</title>${tiles(height)}<path transform="translate(${n(height + gap)} ${n(baseline)}) scale(${n(scale)})" fill="${ink}" d="${type.wordmark.d}"/>`,
  );
};
save('brand/lockup-light.svg', lockup(INK));
save('brand/lockup-dark.svg', lockup(PAPER));

// README badges: outlined text, because GitHub shows them as images without web fonts.
// The hairline keeps the ink body visible on dark pages.
const badge = (width: number, height: number, radius: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Listed on OpenMacApps"><title>Listed on OpenMacApps</title><rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="${radius}" fill="${INK}" stroke="#44474f"/>${body}</svg>\n`;
const listedOn = set('Listed on', 'text');
const words = (
  paths: string,
  x: number,
  y: number,
  size: number,
  ink: string,
) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${n(size / 1000)})" fill="${ink}">${paths}</g>`;
const wordmark = `<path d="${type.wordmark.d}"/>`;
// 171 × 20, the size other projects already embed, in a row of other badges.
save(
  'badge.svg',
  badge(
    171,
    20,
    4.5,
    smallTiles(5, 3) +
      words(listedOn.paths, 26, 14, 11, '#b4b8c0') +
      words(wordmark, 164 - type.wordmark.width * 0.0118, 14, 11.8, '#fff'),
  ),
);
// On its own: the mark beside two lines.
save(
  'badge-large.svg',
  badge(
    192,
    52,
    12.5,
    tiles(28, 13, 12) +
      words(listedOn.paths, 54, 20.5, 11.5, '#b4b8c0') +
      words(wordmark, 53.5, 38.5, 17, '#fff'),
  ),
);

await Promise.all([
  png(mark, 512, 'brand/mark-512.png'),
  ...[128, 256, 512, 1024].map((size) =>
    png(appIcon, size, `brand/app-icon-${size}.png`),
  ),
  png(full(180, 112), 180, 'apple-touch-icon.png'),
  png(icon(512, 512, 312), 192, 'icon-192.png'),
  png(icon(512, 512, 312), 512, 'icon-512.png'),
  // Launchers crop maskable icons to a circle of 80%.
  png(full(512, 262), 512, 'icon-maskable-512.png'),
]);

/** The social card: the wall of icons around the headline, 1200 × 630. */
async function socialCard() {
  const [width, height] = [1200, 630];
  const { apps } = (await (await wallData()).json()) as { apps: Row[] };
  const hole = { left: 250, right: 950, top: 118, bottom: 512 };
  const { size, places } = arrange(apps, width, height, hole);
  const sheet = sharp(Buffer.from(await spriteSheet(getApps())));
  const { data, info } = await sheet
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const drawn = Math.round(size * 0.88);
  const layers = await Promise.all(
    places.map(async ({ index, x, y }) => ({
      input: await sharp(data, {
        raw: { width: info.width, height: info.height, channels: 4 },
      })
        .extract({
          left: (index % sprite.columns) * sprite.size,
          top: Math.floor(index / sprite.columns) * sprite.size,
          width: sprite.size,
          height: sprite.size,
        })
        .resize(drawn, drawn)
        .png()
        .toBuffer(),
      left: Math.max(0, Math.min(width - drawn, Math.round(x - drawn / 2))),
      top: Math.max(0, Math.min(height - drawn, Math.round(y - drawn / 2))),
    })),
  );
  const line = 78;
  const scale = 84 / 1000;
  const text = type.headline
    .map(
      ({ d, width: length }, index) =>
        `<path transform="translate(${n(600 - (length * scale) / 2)} ${218 + index * line}) scale(${scale})" fill="${INK}" d="${d}"/>`,
    )
    .join('');
  const name = 30 / type.capHeight;
  const nameWidth = 48 + 16 + type.wordmark.width * name;
  const left = 600 - nameWidth / 2;
  const overlay = svg(
    width,
    height,
    `${text}${tiles(48, left, 430)}<path transform="translate(${n(left + 64)} ${454 + 15}) scale(${n(name)})" fill="${INK}" d="${type.wordmark.d}"/>`,
  );
  await sharp({
    create: { width, height, channels: 3, background: '#f1f2f4' },
  })
    .composite([...layers, { input: Buffer.from(overlay), left: 0, top: 0 }])
    .png({ palette: true, quality: 92, effort: 10 })
    .toFile(path.join(root, 'public/social-card.png'));
}
await socialCard();
console.log('Brand files written to public/ and public/brand/.');
