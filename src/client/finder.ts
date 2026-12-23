import {
  appUrl,
  esc,
  iconHtml,
  licenseText,
  loadCatalog,
  searchApps,
  searchProducts,
  searchTopics,
  type App,
  type Catalog,
} from './catalog';

const base = import.meta.env.BASE_URL;

export type Action = {
  label: string;
  hint?: string;
  href?: string;
  run?: () => void;
};
type Options = {
  /** Rows offered before anything is typed. */
  actions?: () => Action[];
  /** Called with the apps a query matches (null when the field is empty). */
  onMatches?: (apps: App[] | null) => void;
  appLimit?: number;
  /** Hands over the chosen app's slug instead of opening its page; only apps are offered then. */
  pick?: (slug: string) => void;
};

let ids = 0;

/** One search box over products, apps and topics: the hero field and the ⌘K panel both use it. */
export class Finder {
  private catalog?: Catalog;
  private rows: HTMLElement[] = [];
  private active = -1;
  private id = `finder-${++ids}`;
  private actions: Action[] = [];
  /** Enter came before the app list did; it counts once the results are in. */
  private enterEarly = false;

  constructor(
    private input: HTMLInputElement,
    private list: HTMLElement,
    private options: Options = {},
  ) {
    list.id ||= this.id;
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-controls', list.id);
    input.setAttribute('aria-expanded', 'false');
    list.setAttribute('role', 'listbox');
    input.addEventListener('focus', () => this.load(), { once: true });
    input.addEventListener('input', () => {
      this.enterEarly = false;
      this.render();
    });
    input.addEventListener('keydown', (event) => this.key(event));
    list.addEventListener('pointermove', (event) => {
      const row = (event.target as Element).closest<HTMLElement>(
        '[role=option]',
      );
      if (row) this.select(this.rows.indexOf(row), false);
    });
    list.addEventListener('click', (event) => {
      const row = (event.target as Element).closest<HTMLElement>(
        '[data-action]',
      );
      if (row) this.actions[Number(row.dataset.action)].run?.();
      const app = (event.target as Element).closest<HTMLElement>('[data-pick]');
      if (app && options.pick) {
        event.preventDefault();
        options.pick(app.dataset.pick!);
      }
    });
  }

  private async load() {
    try {
      this.catalog = await loadCatalog();
    } catch {
      this.list.innerHTML = `<p class="finder-note">The app list didn’t load. Check your connection, then type again.</p>`;
      this.show(true);
      this.input.addEventListener('input', () => this.load(), { once: true });
      return;
    }
    this.render();
    if (this.enterEarly) this.rows[this.active]?.click();
    this.enterEarly = false;
  }

  render() {
    const query = this.input.value.trim();
    if (!query) {
      this.options.onMatches?.(null);
      this.actions = this.options.actions?.() ?? [];
      this.list.innerHTML = this.actions.length
        ? `<div role="group" aria-label="Go to">${this.actions
            .map((action, index) =>
              this.row(
                action.href,
                `<span class="finder-name">${esc(action.label)}</span>${action.hint ? `<span class="finder-hint">${esc(action.hint)}</span>` : ''}`,
                action.href ? undefined : index,
              ),
            )
            .join('')}</div>`
        : '';
      this.collect(false);
      return;
    }
    if (!this.catalog) {
      this.load();
      return;
    }
    const { catalog } = this;
    const only = !!this.options.pick;
    const products = only ? [] : searchProducts(catalog, query).slice(0, 3);
    const found = searchApps(catalog.apps, query);
    const topics = only ? [] : searchTopics(catalog, query).slice(0, 2);
    // A product match lights the apps that replace it, which is what the visitor is after.
    const productIds = new Set(
      products.map((product) => catalog.alternatives.indexOf(product)),
    );
    const replacing = productIds.size
      ? catalog.apps.filter((app) =>
          app.replaces.some((id) => productIds.has(id)),
        )
      : [];
    this.options.onMatches?.(
      replacing.length ? [...new Set([...replacing, ...found])] : found,
    );
    const sections: string[] = [];
    if (products.length)
      sections.push(
        this.group(
          'Replace',
          products.map((product) => {
            const id = catalog.alternatives.indexOf(product);
            const icons = catalog.apps
              .filter((app) => app.replaces.includes(id) && app.icon)
              .sort((a, b) => b.stars - a.stars)
              .slice(0, 4);
            return this.row(
              `${base}alternatives/${product.slug}/`,
              `<span class="finder-name"><s>${esc(product.name)}</s></span><span class="finder-stack">${icons.map((app) => iconHtml(app, 24, true)).join('')}</span><span class="finder-hint">${product.count} open ${product.count === 1 ? 'app' : 'apps'}</span>`,
            );
          }),
        ),
      );
    if (found.length)
      sections.push(
        this.group(
          'Apps',
          found
            .slice(0, this.options.appLimit ?? 6)
            .map((app) =>
              this.row(
                appUrl(app.slug),
                `${iconHtml(app, 32, true)}<span class="finder-text"><span class="finder-name">${esc(app.name)}</span><span class="finder-summary">${esc(app.summary)}</span></span><span class="finder-hint">${esc(licenseText(app))}</span>`,
                undefined,
                app.slug,
              ),
            ),
        ),
      );
    if (topics.length)
      sections.push(
        this.group(
          'Topics',
          topics.map((topic) =>
            this.row(
              `${base}topics/${topic.slug}/`,
              `<span class="finder-name">${esc(topic.title)}</span><span class="finder-hint">${topic.count} apps</span>`,
            ),
          ),
        ),
      );
    if (!only && found.length > (this.options.appLimit ?? 6))
      sections.push(
        this.group('', [
          this.row(
            `${base}search/?q=${encodeURIComponent(query)}`,
            `<span class="finder-name">See all ${found.length.toLocaleString('en-US')} results</span>`,
          ),
        ]),
      );
    this.list.innerHTML =
      sections.join('') ||
      `<p class="finder-note">Nothing matches “${esc(query)}”. Try the job it does, like “screenshots”, or <a href="${base}submit/">suggest the app</a>.</p>`;
    this.collect(true);
  }

  private group(label: string, rows: string[]) {
    return `<div role="group"${label ? ` aria-label="${label}"` : ''}>${label ? `<div class="finder-label" aria-hidden="true">${label}</div>` : ''}${rows.join('')}</div>`;
  }
  private row(
    href: string | undefined,
    content: string,
    action?: number,
    app?: string,
  ) {
    return href
      ? `<a role="option" tabindex="-1" aria-selected="false" class="finder-row" href="${esc(href)}"${app ? ` data-pick="${app}"` : ''}>${content}</a>`
      : `<div role="option" aria-selected="false" class="finder-row" data-action="${action}">${content}</div>`;
  }
  private collect(select: boolean) {
    this.rows = [...this.list.querySelectorAll<HTMLElement>('[role=option]')];
    this.rows.forEach((row, index) => (row.id = `${this.id}-${index}`));
    this.active = -1;
    this.show(this.list.childElementCount > 0);
    if (select) this.select(0);
    else this.input.removeAttribute('aria-activedescendant');
    this.list.scrollTop = 0;
  }
  private select(index: number, scroll = true) {
    if (index === this.active || !this.rows[index]) return;
    this.rows[this.active]?.setAttribute('aria-selected', 'false');
    this.active = index;
    this.rows[index].setAttribute('aria-selected', 'true');
    this.input.setAttribute('aria-activedescendant', this.rows[index].id);
    if (scroll) this.rows[index].scrollIntoView({ block: 'nearest' });
  }
  show(open: boolean) {
    this.list.hidden = !open;
    this.input.setAttribute('aria-expanded', String(open));
  }
  private key(event: KeyboardEvent) {
    if (event.isComposing) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!this.rows.length) return;
      event.preventDefault();
      this.show(true);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      this.select((this.active + step + this.rows.length) % this.rows.length);
    } else if (event.key === 'Enter') {
      const row = this.rows[this.active];
      if (!row) {
        this.enterEarly = !this.catalog && !!this.input.value.trim();
        if (this.enterEarly) event.preventDefault();
        return;
      }
      event.preventDefault();
      if (row instanceof HTMLAnchorElement && (event.metaKey || event.ctrlKey))
        window.open(row.href, '_blank', 'noopener');
      else row.click();
    } else if (event.key === 'Escape' && this.input.value) {
      event.preventDefault();
      event.stopPropagation();
      this.input.value = '';
      this.render();
    }
  }
}
