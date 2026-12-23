import { loadCatalog, type App } from './catalog';
import { arrange, type Order, type Row } from './wall-layout';

type WallData = {
  sprite: { size: number; columns: number };
  categories: string[];
  apps: Row[];
};
type Tile = {
  index: number;
  /** Resting centre. */
  x: number;
  y: number;
  /** Position around the O, 0–1 clockwise from the open slot. */
  turn: number;
  /** Eased size and opacity, and what they are heading for. */
  scale: number;
  alpha: number;
  toScale: number;
  toAlpha: number;
  /** Where the lens drew it last, for hit testing. */
  drawnX: number;
  drawnY: number;
  drawnSize: number;
  /** Set while the icon flies to a new place: angle and distance from the middle, from and to. */
  flight?: { from: [number, number]; to: [number, number]; delay: number };
};
const flightTime = 900;

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * The wall on the home page: every app icon laid out as a colour wheel. Hue runs clockwise
 * from the top right and colour gets stronger towards the edge, as on any wheel; the
 * middle stays open for the finder. The pointer carries a two-dimensional Dock lens.
 */
export class Wall {
  private data?: WallData;
  private sheet?: HTMLImageElement;
  private tiles: Tile[] = [];
  private cell = 20;
  private width = 0;
  private height = 0;
  private lens = { x: 0, y: 0, toX: 0, toY: 0, power: 0, toPower: 0 };
  private frame = 0;
  private started = 0;
  private lap = 0;
  private order: Order = 'colour';
  private flying = 0;
  private middle = { x: 0, y: 0 };
  private hover: Tile | null = null;
  private highlighted: Set<number> | null = null;
  private sharp = new Map<number, HTMLImageElement | null>();
  private apps?: App[];
  private visible = true;
  /** The lens is travelling on its own, so it glides. */
  private touring = false;
  private last = 0;
  private context: CanvasRenderingContext2D;

  constructor(
    private canvas: HTMLCanvasElement,
    private core: HTMLElement,
    private label: HTMLElement,
    private onOpen: (slug: string, event: PointerEvent | MouseEvent) => void,
  ) {
    this.context = canvas.getContext('2d')!;
  }

  async start() {
    const base = import.meta.env.BASE_URL;
    const response = await fetch(`${base}wall.json`);
    if (!response.ok) return;
    this.data = (await response.json()) as WallData;
    this.layout();
    this.started = performance.now();
    this.wake();
    const sheet = new Image();
    sheet.decoding = 'async';
    sheet.src = `${base}wall.webp`;
    sheet.decode().then(
      () => {
        this.sheet = sheet;
        this.wake();
      },
      () => {}, // The colours stay when the sheet can't load.
    );
    new ResizeObserver(() => {
      this.layout();
      this.wake();
    }).observe(this.canvas);
    new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (this.visible) this.wake();
    }).observe(this.canvas);
    this.listen();
  }

  /** Lights the given apps and dims the rest; null lights everything. */
  highlight(apps: Set<number> | null) {
    this.highlighted = apps;
    for (const tile of this.tiles) this.aim(tile);
    this.wake();
  }
  highlightCategory(name: string | null) {
    if (!this.data) return;
    const id = name === null ? -1 : this.data.categories.indexOf(name);
    this.highlight(
      id < 0
        ? null
        : new Set(
            this.data.apps.flatMap((row, index) =>
              row[2] === id ? [index] : [],
            ),
          ),
    );
  }

  /** Sends every icon to its place in another order. They circle the opening instead of crossing it. */
  arrange(order: Order) {
    if (order === this.order) return;
    this.order = order;
    this.lap = 0;
    this.lens.toPower = 0;
    this.setHover(null);
    const before = new Map(this.tiles.map((tile) => [tile.index, tile]));
    this.layout();
    if (reduced.matches || !this.tiles.length) return this.wake();
    const polar = (x: number, y: number): [number, number] => {
      const dx = (x - this.middle.x) / this.width;
      const dy = (y - this.middle.y) / this.height;
      return [Math.atan2(dy, dx), Math.hypot(dx, dy)];
    };
    for (const tile of this.tiles) {
      const old = before.get(tile.index);
      if (!old) {
        tile.scale = 0;
        continue;
      }
      const from = polar(old.drawnX, old.drawnY);
      const to = polar(tile.x, tile.y);
      // The short way round.
      to[0] =
        from[0] +
        ((((to[0] - from[0] + Math.PI) % (Math.PI * 2)) + Math.PI * 2) %
          (Math.PI * 2)) -
        Math.PI;
      // A fixed scatter per icon keeps neighbours from moving as one block.
      tile.flight = { from, to, delay: ((tile.index * 7919) % 97) * 4.5 };
    }
    this.flying = performance.now();
    this.wake();
  }

  /** Carries the lens to a random well-known app and hands back its slug once it is there. */
  surprise(): Promise<string | null> {
    const known = this.tiles.filter(
      (tile) => this.data!.apps[tile.index][6] > 300,
    );
    // Without star counts in the build, any app will do.
    const pool = known.length ? known : this.tiles;
    const tile = pool[Math.floor(Math.random() * pool.length)];
    if (!tile) return Promise.resolve(null);
    this.lap = 0;
    const { lens } = this;
    if (lens.power < 0.05)
      [lens.x, lens.y] = [this.width / 2, this.height * 0.06];
    [lens.toX, lens.toY, lens.toPower] = [tile.x, tile.y, 1];
    this.touring = true;
    this.wake();
    return new Promise((resolve) =>
      setTimeout(
        () => {
          this.touring = false;
          lens.toPower = 0;
          this.setHover(null);
          this.wake();
          resolve(this.data!.apps[tile.index][0]);
        },
        reduced.matches ? 0 : 1500,
      ),
    );
  }

  private aim(tile: Tile) {
    const lit = !this.highlighted || this.highlighted.has(tile.index);
    tile.toScale = lit ? (this.highlighted ? 1.12 : 1) : 0.42;
    tile.toAlpha = lit ? 1 : 0.22;
  }

  private layout() {
    if (!this.data) return;
    const { width, height } = this.canvas.getBoundingClientRect();
    if (!width || !height) return;
    const ratio = Math.min(2, devicePixelRatio || 1);
    this.width = width;
    this.height = height;
    this.canvas.width = Math.round(width * ratio);
    this.canvas.height = Math.round(height * ratio);
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.context.imageSmoothingQuality = 'high';

    const box = this.core.getBoundingClientRect();
    const own = this.canvas.getBoundingClientRect();
    const pad = width < 700 ? 14 : 34;
    const hole = {
      left: box.left - own.left - pad,
      right: box.right - own.left + pad,
      top: box.top - own.top - pad,
      bottom: box.bottom - own.top + pad,
    };
    this.middle = {
      x: (hole.left + hole.right) / 2,
      y: (hole.top + hole.bottom) / 2,
    };
    const { size, places } = arrange(
      this.data.apps,
      width,
      height,
      hole,
      this.order,
    );
    const previous = new Map(this.tiles.map((tile) => [tile.index, tile]));
    const tiles = places.map(({ index, x, y, turn }) => {
      const old = previous.get(index);
      const tile: Tile = {
        index,
        x,
        y,
        turn,
        scale: old?.scale ?? 0,
        alpha: old?.alpha ?? 1,
        toScale: 1,
        toAlpha: 1,
        drawnX: x,
        drawnY: y,
        drawnSize: 0,
      };
      this.aim(tile);
      return tile;
    });
    this.tiles = tiles;
    this.cell = size;
    if (reduced.matches)
      for (const tile of tiles)
        [tile.scale, tile.alpha] = [tile.toScale, tile.toAlpha];
  }

  private wake() {
    if (!this.frame && this.visible)
      this.frame = requestAnimationFrame((time) => this.draw(time));
  }

  private draw(time: number) {
    this.frame = 0;
    if (!this.data) return;
    const elapsed = Math.min(50, time - (this.last || time));
    this.last = time;
    const ease = (rate: number) =>
      reduced.matches ? 1 : 1 - Math.exp((-elapsed * rate) / 1000);
    const { lens, context, cell } = this;
    const age = time - this.started;
    let busy = false;

    // Until someone points at the wall, one slow lap shows what pointing does.
    const lapping = this.lap > 0 && !this.highlighted && !document.hidden;
    if (lapping) {
      const lapTime = 15_000;
      const part = (time - this.lap) / lapTime;
      if (part >= 1) {
        this.lap = 0;
        lens.toPower = 0;
        this.setHover(null);
      } else {
        const angle = part * Math.PI * 2 - Math.PI / 4;
        const box = this.core.getBoundingClientRect();
        const own = this.canvas.getBoundingClientRect();
        const cx = box.left - own.left + box.width / 2;
        const cy = box.top - own.top + box.height / 2;
        // Halfway between the opening and the edge, following a rounded rectangle.
        const rx = (box.width / 2 + this.width / 2) / 2 + 20;
        const ry = (box.height / 2 + this.height / 2) / 2 + 24;
        const bend = (v: number) => Math.sign(v) * Math.abs(v) ** 0.6;
        lens.toX = cx + rx * bend(Math.cos(angle));
        lens.toY = cy + ry * bend(Math.sin(angle));
        lens.toPower = 0.85;
        busy = true;
      }
    }

    const follow = ease(lapping || this.touring ? 6 : 24);
    lens.x += (lens.toX - lens.x) * follow;
    lens.y += (lens.toY - lens.y) * follow;
    lens.power += (lens.toPower - lens.power) * ease(9);
    if (
      Math.abs(lens.toX - lens.x) + Math.abs(lens.toY - lens.y) > 0.1 ||
      Math.abs(lens.toPower - lens.power) > 0.002
    )
      busy = true;

    context.clearRect(0, 0, this.width, this.height);
    const reach = Math.max(150, Math.min(270, cell * 11));
    const push = 2.6 * cell * lens.power;
    const rest = cell * 0.88;
    const sprite = this.data.sprite;
    const front: [Tile, number, number, number][] = [];
    for (const tile of this.tiles) {
      // The entrance sweeps clockwise from the open slot, once.
      if (!reduced.matches && age < 1600) {
        busy = true;
        if (age < tile.turn * 850) {
          tile.drawnSize = 0;
          continue;
        }
      }
      const move = ease(11);
      if (
        Math.abs(tile.toScale - tile.scale) > 0.004 ||
        Math.abs(tile.toAlpha - tile.alpha) > 0.004
      ) {
        tile.scale += (tile.toScale - tile.scale) * move;
        tile.alpha += (tile.toAlpha - tile.alpha) * move;
        busy = true;
      }
      let { x, y } = tile;
      let size = rest * tile.scale;
      if (tile.flight) {
        const { from, to, delay } = tile.flight;
        const part = Math.min(
          1,
          Math.max(0, (time - this.flying - delay) / flightTime),
        );
        if (part === 1) tile.flight = undefined;
        else {
          busy = true;
          const eased =
            part < 0.5 ? 8 * part ** 4 : 1 - (-2 * part + 2) ** 4 / 2;
          const angle = from[0] + (to[0] - from[0]) * eased;
          const radius = from[1] + (to[1] - from[1]) * eased;
          x = this.middle.x + Math.cos(angle) * radius * this.width;
          y = this.middle.y + Math.sin(angle) * radius * this.height;
        }
      }
      const dx = x - lens.x;
      const dy = y - lens.y;
      const distance = Math.hypot(dx, dy);
      if (push > 0.05 && distance < reach) {
        // Neighbours step aside by most of the growth at once, and the wide rest of the
        // lens takes up the slack, so the grid closes up again without crowding.
        const near = Math.exp(-distance / cell);
        const fade = 1 - distance / reach;
        const shift = push * (1 - near) * fade ** 1.5;
        const across = distance > 0.01 ? 1 + shift / distance : 1 + push / cell;
        const along =
          1 +
          push *
            ((near / cell) * fade ** 1.5 -
              ((1 - near) * 1.5 * fade ** 0.5) / reach);
        x = lens.x + dx * across;
        y = lens.y + dy * across;
        size *= along ** 0.65 * across ** 0.35;
        tile.drawnX = x;
        tile.drawnY = y;
        tile.drawnSize = size;
        front.push([tile, x, y, size]);
        continue;
      }
      tile.drawnX = x;
      tile.drawnY = y;
      tile.drawnSize = size;
      this.paint(tile, x, y, size, sprite);
    }
    front.sort((a, b) => a[3] - b[3]);
    for (const [tile, x, y, size] of front)
      this.paint(tile, x, y, size, sprite);
    if (lens.power > 0.3 && lens.toPower)
      this.setHover(this.at(lens.x, lens.y));
    context.globalAlpha = 1;

    if (
      !reduced.matches &&
      !this.lap &&
      age > 1700 &&
      age < 1900 &&
      !lens.toPower
    )
      this.lap = time;
    if (busy) this.wake();
    else this.last = 0;
  }

  private paint(
    tile: Tile,
    x: number,
    y: number,
    size: number,
    sprite: { size: number; columns: number },
  ) {
    if (size < 0.5) return;
    const { context } = this;
    context.globalAlpha = tile.alpha;
    const left = x - size / 2;
    const top = y - size / 2;
    const row = this.data!.apps[tile.index];
    if (this.sheet) {
      const large = size > 40 && this.sharp.get(tile.index);
      if (large) context.drawImage(large, left, top, size, size);
      else
        context.drawImage(
          this.sheet,
          (tile.index % sprite.columns) * sprite.size,
          Math.floor(tile.index / sprite.columns) * sprite.size,
          sprite.size,
          sprite.size,
          left,
          top,
          size,
          size,
        );
      if (size > 40 && !this.sharp.has(tile.index)) this.sharpen(tile.index);
      return;
    }
    context.fillStyle = `#${row[3]}`;
    context.beginPath();
    context.roundRect(left, top, size, size, size * 0.225);
    context.fill();
  }

  /** Icons under the lens outgrow the 48 px sheet, so those few load their own file. */
  private sharpen(index: number) {
    if (!this.apps) {
      loadCatalog().then(
        (catalog) => (this.apps = catalog.apps),
        () => {},
      );
      return;
    }
    this.sharp.set(index, null);
    const image = new Image();
    image.src = this.apps[index].icon;
    image.decode().then(
      () => {
        this.sharp.set(index, image);
        this.wake();
      },
      () => {},
    );
  }

  private at(x: number, y: number): Tile | null {
    let best: Tile | null = null;
    let bestDistance = Infinity;
    for (const tile of this.tiles) {
      const distance = Math.hypot(tile.drawnX - x, tile.drawnY - y);
      if (distance < bestDistance && distance < tile.drawnSize * 0.75 + 3)
        [best, bestDistance] = [tile, distance];
    }
    return best;
  }

  private setHover(tile: Tile | null) {
    if (tile) {
      const half = tile.drawnSize / 2;
      const below = tile.drawnY - half < 46;
      this.label.toggleAttribute('data-below', below);
      const x = Math.min(this.width - 90, Math.max(90, tile.drawnX));
      const y = below ? tile.drawnY + half + 8 : tile.drawnY - half - 8;
      this.label.style.transform = `translate(${x}px, ${y}px)`;
    }
    if (tile?.index === this.hover?.index) return;
    this.hover = tile;
    this.label.hidden = !tile;
    if (tile)
      this.label.firstElementChild!.textContent =
        this.data!.apps[tile.index][1];
  }

  private listen() {
    const point = (event: PointerEvent) => {
      const own = this.canvas.getBoundingClientRect();
      this.lap = 0;
      const { lens } = this;
      lens.toX = event.clientX - own.left;
      lens.toY = event.clientY - own.top;
      // The lens opens where the pointer is instead of flying over from its last spot.
      if (lens.power < 0.05) [lens.x, lens.y] = [lens.toX, lens.toY];
      lens.toPower = 1;
      this.wake();
    };
    const leave = () => {
      this.lens.toPower = 0;
      this.setHover(null);
      this.wake();
    };
    this.canvas.addEventListener('pointerenter', point);
    this.canvas.addEventListener('pointermove', point);
    this.canvas.addEventListener('pointerdown', point);
    this.canvas.addEventListener('pointerleave', leave);
    this.canvas.addEventListener('pointercancel', leave);
    this.canvas.addEventListener('click', (event) => {
      const own = this.canvas.getBoundingClientRect();
      const tile = this.at(event.clientX - own.left, event.clientY - own.top);
      if (!tile) return;
      leave();
      this.onOpen(this.data!.apps[tile.index][0], event);
    });
    // Moving onto the finder ends the tour as well.
    this.core.addEventListener('pointerenter', () => {
      if (this.lap) {
        this.lap = 0;
        leave();
      }
    });
  }
}
