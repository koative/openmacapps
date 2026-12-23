const order = ['auto', 'light', 'dark'] as const;
const names = { auto: 'Automatic', light: 'Light', dark: 'Dark' };
type Theme = (typeof order)[number];

export const theme = (): Theme =>
  (document.documentElement.dataset.theme as Theme) ?? 'auto';

/** Automatic → Light → Dark. The head script in Layout.astro restores the choice before first paint. */
export function cycleTheme() {
  const next = order[(order.indexOf(theme()) + 1) % order.length];
  if (next === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = next;
  try {
    if (next === 'auto') localStorage.removeItem('oma-theme');
    else localStorage.setItem('oma-theme', next);
  } catch {
    // Storage is off: the choice lasts for this page.
  }
  document.dispatchEvent(new CustomEvent('theme', { detail: names[next] }));
}
