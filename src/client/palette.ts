import { loadCatalog, appUrl } from './catalog';
import { Finder } from './finder';
import { cycleTheme } from './theme';

const base = import.meta.env.BASE_URL;
let dialog: HTMLDialogElement | undefined;
let finder: Finder;

/** ⌘K: the finder over any page. Built the first time it opens. */
export function openPalette() {
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.className = 'palette';
    dialog.setAttribute('aria-label', 'Find an app');
    dialog.innerHTML = `<div class="palette-field"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg><input type="text" placeholder="An app, a job, or a product" aria-label="Find an app" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><button type="button" class="key">${matchMedia('(pointer: coarse)').matches ? 'Close' : 'esc'}</button></div><div class="finder-list"></div>`;
    document.body.append(dialog);
    const input = dialog.querySelector('input')!;
    finder = new Finder(
      input,
      dialog.querySelector<HTMLElement>('.finder-list')!,
      {
        appLimit: 8,
        actions: () => [
          { label: 'Browse every app', href: `${base}search/` },
          {
            label: 'Scan your Mac',
            hint: 'See what already has an open version',
            href: `${base}scan/`,
          },
          { label: 'What’s new', hint: 'Fresh releases', href: `${base}new/` },
          { label: 'Your kit', href: `${base}kit/` },
          {
            label: 'Compare apps',
            hint: 'Up to four side by side',
            href: `${base}compare/`,
          },
          {
            label: 'Open a random app',
            run: async () => {
              const { apps } = await loadCatalog();
              const pool = apps.filter((app) => app.icon && !app.dormant);
              location.href = appUrl(
                pool[Math.floor(Math.random() * pool.length)].slug,
              );
            },
          },
          { label: 'Add an app', href: `${base}submit/` },
          {
            label: 'Switch appearance',
            hint: 'Automatic, light, dark',
            run: cycleTheme,
          },
        ],
      },
    );
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog!.close();
    });
    dialog
      .querySelector('.key')!
      .addEventListener('click', () => dialog!.close());
  }
  const input = dialog.querySelector('input')!;
  if (dialog.open) return dialog.close();
  input.value = '';
  dialog.showModal();
  input.focus();
  finder.render();
}
