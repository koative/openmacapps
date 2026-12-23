import { licenseInShort } from '../lib/licenses';
import {
  ago,
  appUrl,
  archText,
  esc,
  iconHtml,
  loadCatalog,
  stars,
  type App,
  type Catalog,
} from './catalog';
import { Finder } from './finder';
import { say } from './site';
import { fits, getKit, getMac, macText, parseKit, setKit } from './store';

const $ = <T extends HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const most = 4;
const input = $<HTMLInputElement>('#compare-input');
const results = $('#compare-results');
const title = $('#compare-title').textContent!;
const pageTitle = document.title;
let catalog: Catalog | undefined;
let apps: App[] = [];

const unknown = '<span class="muted">Not recorded</span>';
/** Each row: its name and what it says about an app, as markup. */
const rows: [string, (app: App) => string][] = [
  ['What it does', (app) => esc(app.summary)],
  [
    'Your Mac',
    (app) => {
      const mac = getMac();
      const fit = fits(app, mac);
      return !mac || fit.runs === null
        ? ''
        : fit.runs
          ? `Runs on ${esc(macText(mac))}`
          : `<span class="caution">${esc(fit.reason)}</span>`;
    },
  ],
  ['macOS', (app) => (app.macos ? `${esc(app.macos)} or later` : unknown)],
  ['Chip', (app) => archText(app.arch) || unknown],
  [
    'License',
    (app) =>
      `${esc(app.license)}<small>${esc(app.restricted ? 'Source available, with extra restrictions. Its page explains them.' : licenseInShort(app.license))}</small>`,
  ],
  [
    'Last release',
    (app) =>
      app.release
        ? `${ago(app.release[1])}<small>${esc(app.release[0])}</small>`
        : unknown,
  ],
  [
    'Last change to the code',
    (app) =>
      app.dormant
        ? '<span class="caution">Unmaintained</span>'
        : app.pushed
          ? ago(app.pushed)
          : unknown,
  ],
  ['GitHub stars', (app) => stars(app.stars) || unknown],
  [
    'Notarized by Apple',
    (app) =>
      app.notarized === undefined ? unknown : app.notarized ? 'Yes' : 'No',
  ],
  [
    'Homebrew',
    (app) =>
      app.brew ? `<code>${esc(app.brew.split('/').pop()!)}</code>` : 'No cask',
  ],
  [
    'Replaces',
    (app) =>
      app.replaces
        .slice(0, 6)
        .map((id) => esc(catalog!.alternatives[id].name))
        .join(', ') || '<span class="muted">Nothing listed</span>',
  ],
];

function render() {
  if (!catalog) return;
  apps = parseKit(location.hash)
    .flatMap((slug) => catalog!.bySlug.get(slug) ?? [])
    .slice(0, most);
  const names = apps.map((app) => app.name).join(' vs ');
  $('#compare-title').textContent = names || title;
  document.title = names
    ? `${names}: open-source Mac apps compared`
    : pageTitle;
  $('#compare-lede').hidden = apps.length > 0;
  $('#compare-ideas').hidden = apps.length > 0;
  $('#compare-link').hidden = $('#compare-kit').hidden = apps.length < 2;
  $('#compare-form').hidden = apps.length >= most;
  $('#versus').innerHTML = apps.length
    ? `<table class="versus" style="--columns:${apps.length}"><thead><tr><td></td>${apps
        .map(
          (app) =>
            `<th scope="col" style="--field:${app.color};--on-field:${app.ink}"><a href="${appUrl(app.slug)}">${iconHtml(app, 72, true)}<span>${esc(app.name)}</span></a><button type="button" data-remove="${app.slug}" aria-label="Remove ${esc(app.name)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></th>`,
        )
        .join('')}</tr></thead><tbody>${rows
        .map(([name, cell]) => {
          const cells = apps.map(cell);
          if (cells.every((text) => !text)) return '';
          const same = cells.length > 1 && new Set(cells).size === 1;
          return `<tr${same ? ' class="same"' : ''}><th scope="row">${name}</th>${cells.map((text) => `<td>${text || unknown}</td>`).join('')}</tr>`;
        })
        .join('')}</tbody></table>`
    : '';
}
function show(slugs: string[]) {
  const hash = slugs.length ? `#${slugs.join('+')}` : location.pathname;
  history.replaceState(null, '', hash);
  render();
}

new Finder(input, results, {
  pick: (slug) => {
    if (!apps.some((app) => app.slug === slug))
      show([...apps.map((app) => app.slug), slug]);
    input.value = '';
    results.hidden = true;
    input.focus();
  },
});
$('#compare-form').addEventListener('submit', (event) =>
  event.preventDefault(),
);
document.addEventListener('pointerdown', (event) => {
  if (!input.form!.contains(event.target as Node)) results.hidden = true;
});
$('#versus').addEventListener('click', (event) => {
  const slug = (event.target as Element).closest<HTMLElement>('[data-remove]')
    ?.dataset.remove;
  if (!slug) return;
  show(apps.map((app) => app.slug).filter((item) => item !== slug));
  input.focus();
});
$('#compare-link').addEventListener('click', () =>
  navigator.clipboard.writeText(location.href).then(
    () => say('Link copied'),
    () => say('Copying was blocked. The link is in the address bar.'),
  ),
);
$('#compare-kit').addEventListener('click', () => {
  const before = getKit().length;
  setKit([...getKit(), ...apps.map((app) => app.slug)]);
  const added = getKit().length - before;
  say(added ? `${added} added to your kit` : 'Your kit already has these');
});
addEventListener('hashchange', () => {
  render();
  scrollTo({ top: 0 });
});
document.addEventListener('mac', render);
// A shared link already names its apps, so the suggestions don't flash by first.
$('#compare-ideas').hidden = location.hash.length > 1;
loadCatalog().then(
  (loaded) => {
    catalog = loaded;
    render();
  },
  () => {
    $('#compare-lede').textContent =
      'The app list didn’t load. Check your connection and reload the page.';
  },
);
