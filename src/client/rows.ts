import {
  ago,
  appUrl,
  esc,
  iconHtml,
  licenseText,
  stars,
  type App,
} from './catalog';
import { fits, getKit } from './store';

const plus =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const check =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

/** The browser's copy of src/components/AppRow.astro; keep the two alike. */
export function appRow(app: App, showRelease = false): string {
  const fit = fits(app);
  const archs = ['', 'apple-silicon', 'intel', 'both'][app.arch];
  const caution = app.dormant || app.restricted;
  return `<article class="app-row" data-app="${app.slug}"${app.macos ? ` data-macos="${esc(app.macos)}"` : ''}${archs ? ` data-arch="${archs}"` : ''}${fit.runs === false ? ' data-misfit' : ''}>
<a class="app-row-link" href="${appUrl(app.slug)}">${iconHtml(app, 56)}<div class="app-row-text"><h3>${esc(app.name)}</h3><p class="app-row-summary">${esc(app.summary)}</p><p class="app-row-meta">${app.stars >= 10 ? `<span aria-label="${app.stars} GitHub stars">★ ${stars(app.stars)}</span>` : ''}${showRelease && app.release ? `<span>Released ${ago(app.release[1])}</span>` : ''}<span${caution ? ' class="caution"' : ''}>${esc(licenseText(app))}</span><span class="caution" data-fit>${esc(fit.reason)}</span></p></div></a>
<button class="kit-toggle" type="button" data-kit="${app.slug}" aria-pressed="${getKit().includes(app.slug)}" aria-label="${esc(app.name)} in your kit" title="Add to your kit">${plus}${check}</button></article>`;
}
