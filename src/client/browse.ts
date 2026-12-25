import {
  loadCatalog,
  macosRank,
  score,
  terms,
  type App,
  type Catalog,
} from './catalog';
import { appRow } from './rows';
import { askMac } from './site';
import { fits, getMac, macText } from './store';

const $ = <T extends HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const form = $<HTMLFormElement>('#browse');
const search = $<HTMLInputElement>('#search');
const sort = $<HTMLSelectElement>('#sort');
const grid = $('#results');
const count = $('#result-count');
const empty = $('#empty');
const active = $('#active-filters');
const filters = $('#filters');
const PAGE = 48;

let catalog: Catalog;
let matches: App[] = [];
let shown = 0;

type Filters = {
  q: string;
  category: string;
  source: string;
  tag: string;
  macos: string;
  chip: string;
  must: string[];
  sort: string;
};
const single = [
  'q',
  'category',
  'source',
  'tag',
  'macos',
  'chip',
  'sort',
] as const;
const read = (): Filters => {
  const data = new FormData(form);
  return {
    ...(Object.fromEntries(
      single.map((key) => [key, String(data.get(key) ?? '').trim()]),
    ) as Record<(typeof single)[number], string>),
    must: data.getAll('must').map(String),
  };
};

const quarter = new Date(Date.now() - 91 * 86_400_000)
  .toISOString()
  .slice(0, 10);
const musts: Record<string, (app: App) => boolean> = {
  mac: (app) => fits(app).runs === true,
  brew: (app) => !!app.brew,
  notarized: (app) => app.notarized === true,
  active: (app) => (app.release?.[1] ?? '') >= quarter,
  shots: (app) => !!app.shot,
};
const mustNames: Record<string, string> = {
  mac: 'Runs on my Mac',
  brew: 'Homebrew',
  notarized: 'Notarized',
  active: 'Updated this quarter',
  shots: 'Screenshot',
};
// A major version covers its point releases: "14" keeps apps that need 14.5.
const macosLimit = (version: string) =>
  macosRank(version) + (version.includes('.') ? 0 : 99);

/** Every filter as its own test, so counts can leave one out. */
function tests(by: Filters): Record<string, ((app: App) => boolean) | null> {
  const words = terms(by.q);
  return {
    q: words.length ? (app) => score(app, words) > 0 : null,
    category: by.category ? (app) => app.category === by.category : null,
    source: by.source
      ? (app) => app.restricted === (by.source === 'source-available')
      : null,
    tag: by.tag ? (app) => app.tags.includes(by.tag) : null,
    macos: by.macos
      ? (app) => !!app.macos && macosRank(app.macos) <= macosLimit(by.macos)
      : null,
    // Intel builds run on Apple silicon through Rosetta 2.
    chip: by.chip
      ? (app) => (by.chip === 'intel' ? !!(app.arch & 2) : !!app.arch)
      : null,
    ...Object.fromEntries(
      by.must.map((name) => [`must:${name}`, musts[name] ?? null]),
    ),
  };
}

function order(list: App[], by: Filters): App[] {
  const words = terms(by.q);
  const name = (a: App, b: App) => a.index - b.index;
  const compare: Record<string, (a: App, b: App) => number> = {
    stars: (a, b) => b.stars - a.stars || name(a, b),
    updated: (a, b) =>
      (b.release?.[1] ?? '').localeCompare(a.release?.[1] ?? '') ||
      b.stars - a.stars,
    newest: (a, b) => b.added.localeCompare(a.added) || name(a, b),
    name,
  };
  if (compare[by.sort]) return list.sort(compare[by.sort]);
  if (!words.length) return list.sort(compare.stars);
  const points = new Map(list.map((app) => [app, score(app, words)]));
  return list.sort((a, b) => points.get(b)! - points.get(a)! || name(a, b));
}

function tally(by: Filters) {
  const all = tests(by);
  const without = (key: string) =>
    Object.entries(all).flatMap(([name, test]) =>
      test && name !== key ? [test] : [],
    );
  const count = (
    rest: ((app: App) => boolean)[],
    extra: (app: App) => boolean,
  ) =>
    catalog.apps.reduce(
      (sum, app) => sum + Number(extra(app) && rest.every((test) => test(app))),
      0,
    );
  const byCategory = without('category');
  const bySource = without('source');
  for (const cell of document.querySelectorAll<HTMLElement>('[data-tally]')) {
    const at = cell.dataset.tally!.indexOf(':');
    const kind = cell.dataset.tally!.slice(0, at);
    const value = cell.dataset.tally!.slice(at + 1);
    const total =
      kind === 'category'
        ? count(byCategory, (app) => !value || app.category === value)
        : kind === 'source'
          ? count(
              bySource,
              (app) =>
                !value || app.restricted === (value === 'source-available'),
            )
          : value === 'mac' && !getMac()
            ? -1
            : count(without(`must:${value}`), musts[value]);
    cell.textContent = total < 0 ? '' : total.toLocaleString('en-US');
  }
}

function more() {
  if (shown >= matches.length) return;
  const next = matches.slice(shown, shown + PAGE);
  grid.insertAdjacentHTML(
    'beforeend',
    next.map((app) => appRow(app, sort.value === 'updated')).join(''),
  );
  shown += next.length;
}

function chips(by: Filters) {
  const items: [key: string, value: string, label: string][] = [
    ...(['category', 'tag'] as const).flatMap((key) =>
      by[key]
        ? [
            [key, by[key], by[key].replaceAll('-', ' ')] as [
              string,
              string,
              string,
            ],
          ]
        : [],
    ),
    ...(by.source
      ? [
          [
            'source',
            by.source,
            by.source === 'open-source' ? 'Open source' : 'Source available',
          ] as [string, string, string],
        ]
      : []),
    ...(by.macos
      ? [['macos', by.macos, `macOS ${by.macos}`] as [string, string, string]]
      : []),
    ...(by.chip
      ? [
          [
            'chip',
            by.chip,
            by.chip === 'intel' ? 'Intel' : 'Apple silicon',
          ] as [string, string, string],
        ]
      : []),
    ...by.must.map(
      (name) =>
        ['must', name, mustNames[name] ?? name] as [string, string, string],
    ),
  ];
  active.replaceChildren(
    ...items.map(([key, value, label]) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      chip.setAttribute('aria-label', `Remove filter: ${label}`);
      chip.textContent = `${label} ×`;
      chip.addEventListener('click', () => {
        clearField(key, value);
        update('push');
      });
      return chip;
    }),
  );
  const badge = $('#filter-count');
  badge.textContent = String(items.length);
  badge.hidden = !items.length;
}
function clearField(key: string, value: string) {
  const field = form.elements.namedItem(key);
  if (key === 'must')
    for (const box of form.querySelectorAll<HTMLInputElement>('[name=must]')) {
      if (box.value === value) box.checked = false;
    }
  else if (field) (field as RadioNodeList | HTMLSelectElement).value = '';
}

function update(history_: 'push' | 'replace' | false = 'replace') {
  if (!catalog) return;
  const by = read();
  const active = Object.values(tests(by)).filter((test) => test !== null);
  matches = order(
    catalog.apps.filter((app) => active.every((test) => test(app))),
    by,
  );
  shown = 0;
  grid.replaceChildren();
  more();
  const narrowed = matches.length !== catalog.apps.length;
  count.textContent = `${matches.length.toLocaleString('en-US')} ${narrowed ? (matches.length === 1 ? 'app fits' : 'apps fit') : 'apps'}`;
  empty.hidden = matches.length > 0;
  if (!matches.length)
    $('#empty-text').textContent = by.q
      ? `No app matches “${by.q}” with these filters. Try the job it does, or drop a filter.`
      : 'Drop a filter to see more.';
  chips(by);
  tally(by);
  const mac = getMac();
  const line = $('#mac-line');
  line.hidden = !mac;
  if (mac) line.firstElementChild!.textContent = macText(mac);
  if (!history_) return;
  const url = new URL(location.href);
  url.search = '';
  for (const key of single) if (by[key]) url.searchParams.set(key, by[key]);
  for (const name of by.must) url.searchParams.append('must', name);
  if (history_ === 'push' && url.href !== location.href)
    history.pushState(null, '', url);
  // Google Analytics counts a view for each history.replaceState; the prototype's own is not watched.
  else History.prototype.replaceState.call(history, history.state, '', url);
}

function fromUrl() {
  const params = new URLSearchParams(location.search);
  search.value = params.get('q') ?? '';
  for (const key of ['category', 'source'] as const) {
    const wanted = params.get(key) ?? '';
    const options = [
      ...form.querySelectorAll<HTMLInputElement>(`[name=${key}]`),
    ];
    (options.find((option) => option.value === wanted) ?? options[0]).checked =
      true;
  }
  for (const key of ['tag', 'macos', 'chip', 'sort'] as const) {
    const select = form.elements.namedItem(key) as HTMLSelectElement;
    select.value = params.get(key) ?? '';
    if (select.selectedIndex < 0) select.value = '';
  }
  const must = params.getAll('must');
  for (const box of form.querySelectorAll<HTMLInputElement>('[name=must]'))
    box.checked = must.includes(box.value);
}

form.addEventListener('submit', (event) => event.preventDefault());
search.addEventListener('input', () => update());
form.addEventListener('change', (event) => {
  const target = event.target as HTMLInputElement;
  if (target === search) return;
  // "Run on my Mac" needs to know the Mac; ask, and drop the filter if nobody answers.
  if (target.value === 'mac' && target.checked && !getMac()) {
    askMac();
    $<HTMLDialogElement>('#mac-dialog').addEventListener(
      'close',
      () => {
        if (!getMac()) target.checked = false;
        update('push');
      },
      { once: true },
    );
    return;
  }
  update('push');
});
$('#reset').addEventListener('click', () => {
  form.reset();
  update('push');
  search.focus();
});
addEventListener('popstate', () => {
  fromUrl();
  update(false);
});
document.addEventListener('mac', () => update(false));

const close = () => delete filters.dataset.open;
$('#filter-open').addEventListener('click', (event) => {
  event.stopPropagation();
  filters.dataset.open = '';
  filters.querySelector<HTMLElement>('input')?.focus({ preventScroll: true });
});
$('#filters-done').addEventListener('click', close);
document.addEventListener('click', (event) => {
  if ('open' in filters.dataset && !filters.contains(event.target as Node))
    close();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') close();
  // Arrow keys walk the results, from the search field too.
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  const target = event.target as HTMLElement;
  const inGrid = target.closest('.app-row');
  if (!inGrid && target !== search) return;
  const links = [...grid.querySelectorAll<HTMLElement>('.app-row-link')];
  const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
  const at = links.indexOf(
    inGrid?.querySelector<HTMLElement>('.app-row-link') as HTMLElement,
  );
  const next =
    at < 0
      ? event.key === 'ArrowDown'
        ? 0
        : -1
      : at + (event.key === 'ArrowDown' ? columns : -columns);
  if (event.key === 'ArrowUp' && next < 0) search.focus();
  links[next]?.focus();
  if (links[next] || next < 0) event.preventDefault();
});

new IntersectionObserver(
  (entries) =>
    entries.some((entry) => entry.isIntersecting) && catalog && more(),
  { rootMargin: '900px' },
).observe($('#sentinel'));

fromUrl();
loadCatalog().then(
  (loaded) => {
    catalog = loaded;
    update('replace');
  },
  () => {
    count.textContent =
      'The app list didn’t load. Check your connection and reload the page.';
  },
);
