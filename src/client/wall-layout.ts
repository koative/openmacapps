export type Row = [
  slug: string,
  name: string,
  category: number,
  color: string,
  hue: number,
  strength: number,
  stars: number,
  icon: 0 | 1,
  /** Days since 1970 on which the app joined the catalog. */
  added: number,
];
/** What decides an icon's place: its colour, or a rank that puts the first apps around the opening. */
export type Order = 'colour' | 'stars' | 'newest';
type Hole = { left: number; right: number; top: number; bottom: number };
type Place = {
  index: number;
  x: number;
  y: number;
  /** Position around the O, 0–1 clockwise from the open slot. */
  turn: number;
};

/**
 * Lays every icon out as a colour wheel around an opening: hue runs clockwise from
 * the top right and colour gets stronger towards the edge. Returns the cell size and
 * a place for each app that fits. The other orders fill the same cells outwards, by rank.
 */
export function arrange(
  rows: Row[],
  width: number,
  height: number,
  hole: Hole,
  order: Order = 'colour',
): { size: number; places: Place[] } {
  const cx = (hole.left + hole.right) / 2;
  const cy = (hole.top + hole.bottom) / 2;
  // Largest cell that still leaves room for every app; small screens keep a floor
  // of 22 px and show the most-starred apps that fit.
  const floor = width < 700 ? 22 : 17;
  const cellsAt = (size: number) => {
    const columns = Math.floor(width / size);
    const lines = Math.floor(height / size);
    const offsetX = (width - columns * size) / 2;
    const offsetY = (height - lines * size) / 2;
    const cells: { x: number; y: number; rim: number }[] = [];
    for (let line = 0; line < lines; line++)
      for (let column = 0; column < columns; column++) {
        const x = offsetX + (column + 0.5) * size;
        const y = offsetY + (line + 0.5) * size;
        // A superellipse, the shape of an app icon, keeps the middle open.
        const u = Math.abs(x - cx) / ((hole.right - hole.left) / 2 + size / 2);
        const v = Math.abs(y - cy) / ((hole.bottom - hole.top) / 2 + size / 2);
        const rim = u ** 5 + v ** 5;
        if (rim > 1) cells.push({ x, y, rim });
      }
    return cells;
  };
  const drawn = rows.filter((row) => row[7]).length;
  let size = 64;
  while (size > floor && cellsAt(size).length < drawn) size -= 0.5;
  const cells = cellsAt(size);
  // Apps without artwork stay off the wall; a letter would pass for an icon here.
  let chosen = rows.flatMap((row, index) => (row[7] ? [index] : []));
  const rank = (index: number) =>
    order === 'newest'
      ? rows[index][8] * 1e7 + Math.min(rows[index][6], 9e6)
      : rows[index][6];
  if (cells.length < chosen.length || order !== 'colour')
    chosen = chosen.sort((a, b) => rank(b) - rank(a)).slice(0, cells.length);

  // Polar position of each cell; angles start at the top right, where the mark is open.
  const polar = cells.map(({ x, y, rim }) => {
    const dx = (x - cx) / (width / 2);
    const dy = (y - cy) / (height / 2);
    return {
      x,
      y,
      rim,
      turn:
        ((Math.atan2(dy, dx) + Math.PI / 4 + Math.PI * 2) % (Math.PI * 2)) /
        (Math.PI * 2),
      radius: Math.hypot(dx, dy),
    };
  });
  // Spare cells go from around the opening, so the corners are full at every window size.
  const kept = polar.sort((a, b) => b.rim - a.rim).slice(0, chosen.length);
  if (order !== 'colour') {
    // Nearness to the opening's edge, so the first apps ring the finder evenly.
    const near = ({ x, y }: { x: number; y: number }) =>
      Math.max(
        Math.abs(x - cx) - (hole.right - hole.left) / 2,
        Math.abs(y - cy) - (hole.bottom - hole.top) / 2,
      );
    return {
      size,
      places: kept
        .sort((a, b) => near(a) - near(b) || a.turn - b.turn)
        .map(({ x, y, turn }, index) => ({ index: chosen[index], x, y, turn })),
    };
  }
  kept.sort((a, b) => a.turn - b.turn);
  const hueFrom = (hue: number) => (hue - 12 + 360) % 360;
  const coloured = chosen
    .filter((index) => rows[index][4] >= 0)
    .sort((a, b) => hueFrom(rows[a][4]) - hueFrom(rows[b][4]));
  const neutral = chosen
    .filter((index) => rows[index][4] < 0)
    .sort((a, b) => rows[a][5] - rows[b][5]);
  // Interleave the greys so each sector gets the same mix of dark and light.
  const sectors = Math.max(24, Math.round(width / 16));
  // A prime stride visits every grey once, unless the count is a multiple of it.
  const stride = neutral.length % 37 ? 37 : 41;
  const places: Place[] = [];
  let usedColour = 0;
  let usedNeutral = 0;
  for (let sector = 0; sector < sectors; sector++) {
    const from = Math.round((sector * kept.length) / sectors);
    const to = Math.round(((sector + 1) * kept.length) / sectors);
    const slice = kept.slice(from, to).sort((a, b) => a.radius - b.radius);
    const colourTo = Math.round((to * coloured.length) / chosen.length);
    const vivid = coloured
      .slice(usedColour, colourTo)
      .sort((a, b) => rows[a][5] - rows[b][5]);
    usedColour = colourTo;
    const greys: number[] = [];
    while (greys.length + vivid.length < slice.length)
      greys.push(neutral[(usedNeutral++ * stride) % neutral.length]);
    [...greys, ...vivid].forEach((index, place) => {
      const { x, y, turn } = slice[place];
      places.push({ index, x, y, turn });
    });
  }
  return { size, places };
}
