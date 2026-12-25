import { esc, iconHtml, loadCatalog, type App } from './catalog';
import { appRow } from './rows';
import { match, readList, type Found } from './scan-match';
import { say } from './site';

const base = import.meta.env.BASE_URL;
const $ = <T extends HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const area = $<HTMLTextAreaElement>('#app-list');
const drop = $('#drop');
const status = $('#scan-status');
const result = $('#result');
const example = [
  '1Password',
  'Bartender 5',
  'CleanMyMac',
  'Discord',
  'Ghostty',
  'IINA',
  'LocalSend',
  'Maccy',
  'Notion',
  'OBS',
  'Raycast',
  'Rectangle',
  'Slack',
  'Spotify',
  'Stats',
  'Zed',
];

type Score = {
  open: App[];
  closed: Extract<Found, { kind: 'closed' }>[];
  other: string[];
  percent: number;
};
let score: Score | undefined;

async function scan() {
  const lines = readList(area.value);
  if (!lines.length) {
    result.hidden = true;
    status.textContent = area.value.trim()
      ? 'No app names in there. Put one on each line, like IINA.app.'
      : '';
    return;
  }
  status.textContent = 'Comparing…';
  let catalog;
  try {
    catalog = await loadCatalog();
  } catch {
    status.textContent =
      'The app list didn’t load. Check your connection, then paste again.';
    return;
  }
  const found = match(lines, catalog);
  const open = found.flatMap((item) =>
    item.kind === 'open' ? [item.app] : [],
  );
  const closed = found.filter((item) => item.kind === 'closed');
  const other = found.flatMap((item) =>
    item.kind === 'unknown' ? [item.name] : [],
  );
  if (!found.length) {
    result.hidden = true;
    status.textContent =
      'Only Apple’s own apps in that list. Paste the names of apps you installed.';
    return;
  }
  const percent = Math.round((open.length / found.length) * 100);
  score = { open, closed, other, percent };
  status.textContent = `${found.length} apps compared. Apple’s own apps are left out.`;

  $('#score').textContent = `${percent}% open`;
  $('#score-text').textContent = [
    `${open.length} of ${found.length} apps on this Mac ${open.length === 1 ? 'publishes its' : 'publish their'} source.`,
    closed.length
      ? `${closed.length} more ${closed.length === 1 ? 'has' : 'have'} an open replacement, which would take you to ${Math.round(((open.length + closed.length) / found.length) * 100)}%.`
      : '',
  ]
    .filter(Boolean)
    .join(' ');
  ring(score);

  $('#closed').hidden = !closed.length;
  $('#closed-title').textContent = `${closed.length} you could replace`;
  $('#closed-list').innerHTML = closed
    .map(({ name, product, apps }) => {
      const entry = catalog.alternatives[product];
      return `<li><div><h3><s>${esc(name)}</s></h3><a class="more" href="${base}alternatives/${entry.slug}/">Compare all ${entry.count}</a></div><div class="app-grid" data-apps>${apps
        .slice(0, 3)
        .map((app) => appRow(app))
        .join('')}</div></li>`;
    })
    .join('');
  $('#open').hidden = !open.length;
  $('#open-title').textContent = `${open.length} already open`;
  $('#open-list').innerHTML = open.map((app) => appRow(app)).join('');
  $('#unknown').hidden = !other.length;
  $('#unknown-title').textContent = `${other.length} we don’t know`;
  // No links: an address with the name in it would reach the visit counter.
  $('#unknown-list').innerHTML = other
    .map((name) => `<span class="chip">${esc(name)}</span>`)
    .join('');
  result.hidden = false;
}

/** The mark drawn with this Mac's apps: open ones in place, the rest as empty outlines. */
function ring({ open, closed, other, percent }: Score) {
  const total = open.length + closed.length + other.length;
  // The rim of an n × n grid has 4n − 4 cells, one of which stays free.
  const side = Math.min(11, Math.max(4, Math.ceil((total + 5) / 4)));
  const rim: number[] = [];
  for (let row = 1; row < side; row++) rim.push(row * side + side - 1);
  for (let column = side - 2; column >= 0; column--)
    rim.push((side - 1) * side + column);
  for (let row = side - 2; row >= 0; row--) rim.push(row * side);
  for (let column = 1; column < side - 1; column++) rim.push(column);
  const filled = Math.min(
    open.length,
    Math.round((open.length / total) * rim.length),
  );
  const cells = Array.from({ length: side * side }, () => '<span></span>');
  rim.forEach((cell, index) => {
    cells[cell] =
      index < filled
        ? iconHtml(open[index], 56, true)
        : '<span class="shut"></span>';
  });
  const box = $('#ring');
  box.style.setProperty('--side', String(side));
  box.innerHTML = `${cells.join('')}<div class="ring-core"><b>${percent}%</b><span>open</span></div>`;
}

const loadImage = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
};
/** A 1200 × 630 card with the score and the open apps' icons; the names of closed apps stay off it. */
async function saveCard({ open, percent }: Score) {
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [1200, 630];
  const context = canvas.getContext('2d')!;
  context.fillStyle = '#111214';
  context.fillRect(0, 0, 1200, 630);
  context.fillStyle = '#f3f4f6';
  await document.fonts.load('760 150px "Mona Sans"');
  context.font = '760 168px "Mona Sans", system-ui, sans-serif';
  context.letterSpacing = '-7px';
  context.fillText(`${percent}% open`, 72, 236);
  context.letterSpacing = '0px';
  context.font = '500 34px "Mona Sans", system-ui, sans-serif';
  context.fillStyle = '#b4b8c1';
  context.fillText(
    `${open.length} open ${open.length === 1 ? 'app' : 'apps'} on my Mac. How open is yours?`,
    78,
    302,
  );
  const icons = (
    await Promise.allSettled(
      open
        .filter((app) => app.icon)
        .slice(0, 22)
        .map((app) => loadImage(app.icon)),
    )
  ).flatMap((item) => (item.status === 'fulfilled' ? [item.value] : []));
  icons.forEach((icon, index) =>
    context.drawImage(
      icon,
      72 + (index % 11) * 96,
      358 + Math.floor(index / 11) * 96,
      82,
      82,
    ),
  );
  const mark = await loadImage(`${base}brand/mark.svg`);
  context.drawImage(mark, 1036, 72, 92, 92);
  context.fillStyle = '#f3f4f6';
  context.font = '640 30px "Mona Sans", system-ui, sans-serif';
  context.fillText('openmacapps.com/scan', 78, 584);
  const blob = await new Promise<Blob | null>((done) =>
    canvas.toBlob(done, 'image/png'),
  );
  if (!blob) throw new Error('The browser returned no image');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'how-open-is-my-mac.png';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

let typing: ReturnType<typeof setTimeout>;
area.addEventListener('input', () => {
  clearTimeout(typing);
  typing = setTimeout(scan, 250);
});
const reveal = () =>
  scan().then(() => {
    if (!result.hidden)
      result.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
  });
$('#paste').addEventListener('click', async () => {
  try {
    const text = await navigator.clipboard.readText();
    if (text.trim()) area.value = text;
  } catch {
    // The browser keeps the clipboard to itself: the visitor pastes by hand.
    area.focus();
    if (!area.value.trim()) {
      say('Press ⌘V to paste the list');
      return;
    }
  }
  reveal();
});
$('#example').addEventListener('click', () => {
  area.value = example.map((name) => `${name}.app`).join('\n');
  reveal();
});
$('#save-card').addEventListener('click', () => {
  if (score)
    saveCard(score).catch(() => say('Your browser couldn’t make the image.'));
});

/* Dropping apps, or the whole Applications folder: only the names are read. */
for (const type of ['dragenter', 'dragover'])
  drop.addEventListener(type, (event) => {
    event.preventDefault();
    drop.dataset.over = '';
  });
drop.addEventListener('dragleave', (event) => {
  if (!drop.contains(event.relatedTarget as Node)) delete drop.dataset.over;
});
drop.addEventListener('drop', async (event) => {
  event.preventDefault();
  delete drop.dataset.over;
  const text = event.dataTransfer?.getData('text/plain');
  const entries = [...(event.dataTransfer?.items ?? [])]
    .map((item) => item.webkitGetAsEntry?.())
    .filter((entry) => !!entry);
  const names: string[] = [];
  for (const entry of entries) {
    // Safari hands over an app as a folder called "Zed.app.zip".
    const name = entry.name.replace(/\.app\.zip$/i, '.app');
    if (entry.isDirectory && !/\.app$/i.test(name)) {
      const reader = (entry as FileSystemDirectoryEntry).createReader();
      // readEntries hands out at most 100 at a time.
      for (;;) {
        const batch = await new Promise<FileSystemEntry[]>((done) =>
          reader.readEntries(done, () => done([])),
        );
        if (!batch.length) break;
        names.push(...batch.map((item) => item.name));
      }
    } else names.push(name);
  }
  if (!names.length && !text) return;
  area.value = names.length ? names.join('\n') : text!;
  reveal();
});
