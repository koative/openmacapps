// Loaded up front: an iPhone shows the keyboard only for a field focused during the tap itself.
import { openPalette } from './palette';
import { checkReleases, kitNews } from './releases';
import {
  detectMac,
  fits,
  getKit,
  getMac,
  macText,
  setMac,
  toggleKit,
  type Mac,
} from './store';
import { cycleTheme, theme } from './theme';

/* A short confirmation at the bottom of the window, read out by screen readers. */
const toast = document.querySelector<HTMLElement>('#toast')!;
let toastTimer: ReturnType<typeof setTimeout>;
export function say(message: string) {
  toast.textContent = message;
  toast.dataset.on = '';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => delete toast.dataset.on, 2200);
}

/* Kit buttons and the count in the header. */
export function syncKit() {
  const kit = getKit();
  const news = kitNews().length;
  for (const button of document.querySelectorAll<HTMLElement>('[data-kit]')) {
    const kept = kit.includes(button.dataset.kit!);
    button.setAttribute('aria-pressed', String(kept));
    if ('kitLabel' in button.dataset)
      button.textContent = kept ? 'In your kit' : 'Add to kit';
  }
  for (const count of document.querySelectorAll<HTMLElement>(
    '[data-kit-count]',
  )) {
    count.textContent = String(kit.length);
    count.hidden = !kit.length;
    count.toggleAttribute('data-news', !!news);
    count.title = news
      ? `${news} new ${news === 1 ? 'release' : 'releases'} in your kit`
      : '';
  }
}
document.addEventListener('releases', syncKit);
document.addEventListener('kit', () => {
  syncKit();
  checkReleases().catch(() => {});
});
syncKit();
// After the page itself: the catalog is a large file, and most visits need it for nothing else.
addEventListener('load', () =>
  setTimeout(() => checkReleases().catch(() => {}), 1500),
);

/* Requirements checked against the visitor's Mac, wherever a page states them. */
const archBits: Record<string, number> = {
  both: 3,
  'apple-silicon': 1,
  intel: 2,
};
export function syncMac() {
  const mac = getMac();
  for (const element of document.querySelectorAll<HTMLElement>('[data-app]')) {
    const fit = fits(
      {
        macos: element.dataset.macos,
        arch: archBits[element.dataset.arch ?? ''] ?? 0,
      },
      mac,
    );
    if (fit.runs === false) element.dataset.misfit = '';
    else delete element.dataset.misfit;
    const note = element.querySelector('[data-fit]');
    if (note) note.textContent = fit.reason;
  }
  for (const element of document.querySelectorAll<HTMLElement>(
    '[data-mac-check]',
  )) {
    const arch = archBits[element.dataset.arch ?? ''] ?? 0;
    const fit = fits({ macos: element.dataset.macos, arch }, mac);
    const text = element.querySelector('[data-mac-text]')!;
    element.dataset.state =
      fit.runs === null ? 'unknown' : fit.runs ? 'yes' : 'no';
    text.textContent = !mac
      ? 'Does it run on your Mac?'
      : fit.runs === null
        ? `Requirements not recorded. Your Mac: ${macText(mac)}`
        : fit.runs
          ? `Runs on your Mac (${macText(mac)})`
          : `${fit.reason}. Your Mac: ${macText(mac)}`;
    element.querySelector('[data-mac-edit]')!.textContent = mac
      ? 'Change'
      : 'Tell us which Mac';
  }
}
document.addEventListener('mac', syncMac);
syncMac();
if (getMac() === null) detectMac().then((mac) => mac && setMac(mac));

/* The "which Mac" panel. */
const macDialog = document.querySelector<HTMLDialogElement>('#mac-dialog')!;
const macForm = macDialog.querySelector('form')!;
export function askMac() {
  const mac = getMac();
  (macForm.elements.namedItem('macos') as HTMLSelectElement).value =
    mac?.macos.split('.')[0] === '10'
      ? '10.15'
      : (mac?.macos.split('.')[0] ?? '');
  (macForm.elements.namedItem('chip') as RadioNodeList).value = mac?.chip ?? '';
  macDialog.showModal();
}
macDialog.addEventListener('click', (event) => {
  const target = event.target as Element;
  if (target === macDialog || target.closest('[data-close-sheet]'))
    macDialog.close();
});
macForm.addEventListener('submit', () => {
  const data = new FormData(macForm);
  setMac({
    macos: String(data.get('macos') ?? ''),
    chip: String(data.get('chip') ?? '') as Mac['chip'],
  });
});

/* Quick Look: Space on the app under the pointer or with focus. */
let pointed: HTMLElement | null = null;
let pointedAt = 0;
document.addEventListener(
  'pointermove',
  (event) => {
    pointed = (event.target as Element).closest?.<HTMLElement>('[data-app]');
    pointedAt = event.timeStamp;
  },
  { passive: true },
);
const typing = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
export async function look(slug: string, list: string[]) {
  const { quickLook } = await import('./quicklook');
  await quickLook(slug, list);
}
const siblings = (element: HTMLElement) => [
  ...new Set(
    [
      ...(
        element.closest('[data-apps]') ?? element.ownerDocument
      ).querySelectorAll<HTMLElement>('[data-app]'),
    ]
      .filter((item) => item.offsetParent)
      .map((item) => item.dataset.app!),
  ),
];

document.addEventListener('keydown', async (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openPalette();
    return;
  }
  if (event.metaKey || event.ctrlKey || event.altKey || typing(event.target))
    return;
  if (event.key === '/') {
    event.preventDefault();
    const field =
      document.querySelector<HTMLInputElement>('[data-main-search]');
    if (field?.offsetParent) field.focus();
    else openPalette();
  } else if (event.key === ' ' && !document.querySelector('dialog[open]')) {
    const focused = document.activeElement;
    if (focused?.closest('button, summary')) return;
    // A pointer that has rested for a while is reading, and Space should scroll the page.
    const target =
      focused?.closest<HTMLElement>('[data-app]') ??
      (event.timeStamp - pointedAt < 4000 ? pointed : null);
    if (!target) return;
    event.preventDefault();
    look(target.dataset.app!, siblings(target));
  }
});

/* One click handler for every kit, copy, palette, theme and Mac button. */
document.addEventListener('click', async (event) => {
  const target = event.target as Element;
  const kit = target.closest<HTMLElement>('[data-kit]');
  if (kit) {
    event.preventDefault();
    const added = toggleKit(kit.dataset.kit!);
    say(
      added
        ? `Added to your kit (${getKit().length})`
        : 'Removed from your kit',
    );
    return;
  }
  const copy = target.closest<HTMLElement>('[data-copy]');
  if (copy) {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy!);
      say('Copied');
      copy.dataset.copied = '';
      setTimeout(() => delete copy.dataset.copied, 1600);
    } catch {
      say('Your browser blocked copying. Select the text and copy it instead.');
    }
    return;
  }
  if (target.closest('[data-palette]')) {
    openPalette();
    return;
  }
  if (target.closest('[data-theme-toggle]')) {
    cycleTheme();
    return;
  }
  if (target.closest('[data-mac-edit]')) {
    askMac();
    return;
  }
  const peek = target.closest<HTMLElement>('[data-peek]');
  if (peek) {
    const owner = peek.closest<HTMLElement>('[data-app]')!;
    look(owner.dataset.app!, siblings(owner));
    return;
  }
  // Name only the clicked app's icon, so it alone travels into the product page's header.
  const link = target.closest('a');
  const icon = link?.querySelector<HTMLElement>('.app-icon');
  if (link && icon && link.pathname.includes('/apps/')) {
    for (const other of document.querySelectorAll<HTMLElement>('.app-icon'))
      other.style.removeProperty('view-transition-name');
    icon.style.setProperty('view-transition-name', 'app-icon');
  }
});

document.addEventListener('theme', (event) => {
  say(`Appearance: ${(event as CustomEvent<string>).detail}`);
  syncTheme();
});
function syncTheme() {
  for (const button of document.querySelectorAll<HTMLElement>(
    '[data-theme-toggle]',
  ))
    button.dataset.now = theme();
}
syncTheme();

/* Horizontal galleries get arrow buttons only when there is more to see. */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
for (const gallery of document.querySelectorAll<HTMLElement>(
  '[data-gallery]',
)) {
  const track = gallery.querySelector<HTMLElement>('[data-track]')!;
  const buttons = [
    ...gallery.querySelectorAll<HTMLButtonElement>('[data-page]'),
  ];
  const sync = () => {
    const room = track.scrollWidth - track.clientWidth;
    for (const button of buttons) {
      button.hidden = room <= 1;
      button.disabled =
        button.dataset.page === '-1'
          ? track.scrollLeft <= 1
          : track.scrollLeft >= room - 1;
    }
  };
  for (const button of buttons)
    button.addEventListener('click', () =>
      track.scrollBy({
        left: Number(button.dataset.page) * track.clientWidth * 0.85,
        behavior: calm.matches ? 'instant' : 'smooth',
      }),
    );
  track.addEventListener('scroll', sync, { passive: true });
  new ResizeObserver(sync).observe(track);
}

// Offline fallback; development stays uncached so edits show immediately.
if (import.meta.env.PROD && 'serviceWorker' in navigator)
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`);
