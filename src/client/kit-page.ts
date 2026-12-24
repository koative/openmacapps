import {
  ago,
  brewCommand,
  commandParts,
  esc,
  iconHtml,
  loadCatalog,
  trustNote,
  type App,
  type Catalog,
} from './catalog';
import { kitNews, markUpdated } from './releases';
import { appRow } from './rows';
import { say, syncKit } from './site';
import { getKit, parseKit, setKit } from './store';

const $ = <T extends HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
let catalog: Catalog;
let brewfile = '';
const lede = $('#kit-lede').textContent!;

// A link with apps after the # shows that kit; without one the page shows the visitor's own.
const shared = () => parseKit(location.hash);

function render() {
  if (!catalog) return;
  const visiting = shared();
  const apps = (visiting.length ? visiting : getKit()).flatMap(
    (slug) => catalog.bySlug.get(slug) ?? [],
  );
  const starter = catalog.kits.find(
    (kit) => kit.apps.join('+') === visiting.join('+'),
  );
  $('#kit-title').textContent = !visiting.length
    ? 'Your kit'
    : (starter?.name ?? 'A shared kit');
  $('#kit-lede').textContent = apps.length
    ? `${apps.length} open ${apps.length === 1 ? 'app' : 'apps'}. ${visiting.length ? 'Install them as they are, or add them to your own kit.' : 'Install them together, or send the setup to someone as a link.'}`
    : lede;
  $('#kit-actions').hidden = !!visiting.length || !apps.length;
  $('#shared-actions').hidden = !visiting.length;
  $('#out').hidden = !apps.length;
  $('#kit-apps').innerHTML =
    apps.map((app) => appRow(app)).join('') ||
    '<p class="muted" style="padding:0 12px">Nothing here yet. Press + on any app to add it.</p>';
  output(apps);
  news(!!visiting.length);
  syncKit();
}

function news(visiting: boolean) {
  const updates = visiting
    ? []
    : kitNews().flatMap(({ slug, from }) => {
        const app = catalog.bySlug.get(slug);
        return app?.release ? [{ app, from, release: app.release }] : [];
      });
  $('#releases').hidden = !updates.length;
  $('#releases-title').textContent =
    `${updates.length} ${updates.length === 1 ? 'app has' : 'apps have'} a new release`;
  $('#releases-list').innerHTML = updates
    .map(
      ({ app, from, release: [tag, date] }) =>
        `<li><a href="${esc(`${app.repository}/releases/tag/${encodeURIComponent(tag)}`)}">${iconHtml(app, 34)}<span><b>${esc(app.name)}</b><small>${esc(from)} to ${esc(tag)}, ${ago(date)}</small></span></a></li>`,
    )
    .join('');
}

function output(apps: App[]) {
  const casks = apps.filter((app) => app.brew);
  const manual = apps.filter((app) => !app.brew);
  $('#brew').hidden = !casks.length;
  $('#manual').hidden = !manual.length;
  if (casks.length) {
    const command = brewCommand(casks.map((app) => app.brew));
    $('#brew-title').textContent =
      casks.length === apps.length
        ? 'One command installs all of it'
        : `One command installs ${casks.length} of ${apps.length}`;
    $('#brew-command').innerHTML = commandParts(command)
      .map((part, i) => (i % 2 ? part : `<span>${esc(part)}</span>`))
      .join('');
    $('#brew-note').innerHTML = trustNote(command);
    $('#brew-copy').dataset.copy = command;
    const taps = [
      ...new Set(
        casks
          .filter((app) => app.brew.includes('/'))
          .map((app) => app.brew.split('/').slice(0, 2).join('/')),
      ),
    ];
    brewfile = [
      '# From https://openmacapps.com/kit/ — install with: brew bundle',
      ...taps.map((tap) => `tap "${tap}"`),
      ...casks.map((app) => `cask "${app.brew}"`),
      ...manual.map((app) => `# ${app.name}: ${app.download}`),
      '',
    ].join('\n');
  }
  $('#manual-title').textContent = casks.length
    ? `Download the other ${manual.length === 1 ? 'one' : manual.length}`
    : `Download ${manual.length === 1 ? 'it' : `all ${manual.length}`} from the project`;
  $('#manual-list').innerHTML = manual
    .map(
      (app) =>
        `<li><a href="${esc(app.download)}">${iconHtml(app, 34)}<span><b>${esc(app.name)}</b><small>${esc(new URL(app.download).hostname.replace(/^www\./, ''))}</small></span></a></li>`,
    )
    .join('');
}

$('#share').addEventListener('click', async () => {
  const url = `${location.origin}${location.pathname}#${getKit().join('+')}`;
  try {
    await navigator.clipboard.writeText(url);
    say('Link copied');
  } catch {
    location.hash = getKit().join('+');
    say('Copying was blocked. The link is in the address bar.');
  }
});
let emptied: string[] = [];
$('#clear').addEventListener('click', () => {
  // Emptying is undone with one click for as long as the page is open.
  emptied = getKit();
  setKit([]);
  const undo = document.createElement('button');
  undo.type = 'button';
  undo.className = 'button button-quiet button-small';
  undo.style.margin = '12px';
  undo.textContent = `Put ${emptied.length} back`;
  undo.addEventListener('click', () => setKit(emptied));
  $('#kit-apps').append(undo);
});
$('#keep').addEventListener('click', () => {
  const before = getKit().length;
  setKit([...getKit(), ...shared()]);
  const added = getKit().length - before;
  say(added ? `${added} added to your kit` : 'Your kit already has these');
});
$('#own').addEventListener('click', (event) => {
  event.preventDefault();
  history.pushState(null, '', location.pathname);
  render();
});
$('#releases-done').addEventListener('click', async () => {
  await markUpdated();
  $('#kit-title').focus();
  say('Marked as updated');
});
$('#brewfile').addEventListener('click', () => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([brewfile], { type: 'text/plain' }));
  link.download = 'Brewfile';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
});
addEventListener('hashchange', () => {
  render();
  scrollTo({ top: 0 });
});
addEventListener('popstate', render);
document.addEventListener('kit', render);
document.addEventListener('releases', render);

loadCatalog().then(
  (loaded) => {
    catalog = loaded;
    render();
  },
  () => {
    $('#kit-lede').textContent =
      'The app list didn’t load. Check your connection and reload the page.';
  },
);
