import {
  ago,
  appUrl,
  archText,
  brewCommand,
  esc,
  iconHtml,
  licenseText,
  loadCatalog,
  stars,
  type App,
} from './catalog';
import { fits, getKit, getMac, macText, toggleKit } from './store';

let dialog: HTMLDialogElement | undefined;
let sequence: string[] = [];
let current = '';

const row = (term: string, value: string) =>
  value ? `<div><dt>${term}</dt><dd>${value}</dd></div>` : '';

function markup(app: App): string {
  const mac = getMac();
  const fit = fits(app, mac);
  const at = sequence.indexOf(app.slug);
  const kept = getKit().includes(app.slug);
  return `<div class="look" style="--field:${app.color};--on-field:${app.ink}">
  <div class="look-head">
    ${iconHtml(app, 112, true)}
    <div>
      <h2>${esc(app.name)}</h2>
      <p>${esc(app.summary)}</p>
    </div>
    <button type="button" class="look-close" data-close aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
  </div>
  ${app.shot ? `<img class="look-shot" src="${esc(app.shot[0])}" alt="${esc(app.shot[1])}">` : ''}
  <dl class="look-facts">
    ${row('License', esc(licenseText(app)))}
    ${row('Needs', esc([app.macos && `macOS ${app.macos}`, archText(app.arch)].filter(Boolean).join(', ')))}
    ${row('GitHub stars', stars(app.stars))}
    ${row('Last release', app.release ? `${esc(app.release[0])}, ${ago(app.release[1])}` : '')}
    ${row('Apple notarized', app.notarized === undefined ? '' : app.notarized ? 'Yes' : 'No')}
    ${mac && fit.runs !== null ? row('Your Mac', fit.runs ? `Runs on ${esc(macText(mac))}` : esc(fit.reason)) : ''}
  </dl>
  <div class="look-actions">
    <a class="button" href="${appUrl(app.slug)}">Open page</a>
    <a class="button button-quiet" href="${esc(app.download)}">Download</a>
    ${app.brew ? `<button type="button" class="button button-quiet" data-copy="${esc(brewCommand([app.brew]))}">Copy brew command</button>` : ''}
    <button type="button" class="button button-quiet" data-look-kit aria-pressed="${kept}">${kept ? 'In your kit' : 'Add to kit'}</button>
    ${
      sequence.length > 1
        ? `<span class="look-step"><button type="button" data-step="-1" aria-label="Previous app"${at < 1 ? ' disabled' : ''}>←</button><button type="button" data-step="1" aria-label="Next app"${at < 0 || at === sequence.length - 1 ? ' disabled' : ''}>→</button></span>`
        : ''
    }
  </div>
</div>`;
}

async function show(slug: string) {
  const { bySlug } = await loadCatalog();
  const app = bySlug.get(slug);
  if (!app || !dialog) return;
  current = slug;
  dialog.setAttribute('aria-label', app.name);
  dialog.innerHTML = markup(app);
}
function step(by: number) {
  const next = sequence[sequence.indexOf(current) + by];
  if (next)
    show(next).then(() =>
      dialog!
        .querySelector<HTMLElement>(`[data-step="${by}"]:not(:disabled)`)
        ?.focus(),
    );
}

/** Finder's Quick Look for apps: a peek without leaving the page. `list` is what ← and → walk through. */
export async function quickLook(slug: string, list: string[] = []) {
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.className = 'quicklook';
    document.body.append(dialog);
    dialog.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      if (target === dialog || target.closest('[data-close]')) dialog!.close();
      const by = target.closest<HTMLElement>('[data-step]')?.dataset.step;
      if (by) step(Number(by));
      const kit = target.closest('[data-look-kit]');
      if (kit) {
        const added = toggleKit(current);
        kit.setAttribute('aria-pressed', String(added));
        kit.textContent = added ? 'In your kit' : 'Add to kit';
      }
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') step(-1);
      else if (event.key === 'ArrowRight') step(1);
      else if (
        event.key === ' ' &&
        !(event.target as Element).closest('button, a')
      ) {
        event.preventDefault();
        dialog!.close();
      }
    });
  }
  sequence = list;
  await show(slug);
  if (!dialog.open) dialog.showModal();
}
