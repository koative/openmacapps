import { site } from '../lib/site';
import { appUrl, esc, loadCatalog } from './catalog';
import {
  checkRepo,
  macRelease,
  readRepo,
  record,
  slugOf,
  type Check,
  type Found,
} from './repo-check';

const $ = <T extends HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const form = $<HTMLFormElement>('#submit-form');
const input = $<HTMLInputElement>('#repo');
const status = $('#submit-status');
const fields = $<HTMLFormElement>('#draft-fields');
const field = (name: string) =>
  fields.elements.namedItem(name) as HTMLInputElement;
const formLink = `<a href="${site.repository}/issues/new?template=app.yml">Open the blank form</a>`;
let found: Found | undefined;

const icons = {
  yes: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Yes"><path d="M20 6 9 17l-5-5"/></svg>',
  no: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Missing"><path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3M12 9v4M12 17h.01"/></svg>',
  none: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" role="img" aria-label="Note"><path d="M5 12h14"/></svg>',
};
const line = ({ state, text, note }: Check) =>
  `<li class="${state}">${icons[state]}<span>${esc(text)}<small>${esc(note)}</small></span></li>`;

/** A public GitHub address; null when it doesn't exist. */
async function ask<T>(path: string): Promise<T | null> {
  const response = await fetch(`https://api.github.com/repos/${path}`, {
    headers: { accept: 'application/vnd.github+json' },
  });
  if (response.status === 404) return null;
  if (response.status === 403 || response.status === 429)
    throw new Error(
      'GitHub limits how often one address may ask. Try again in an hour.',
    );
  if (!response.ok)
    throw new Error(`GitHub answered with an error (${response.status}).`);
  return response.json();
}

async function check(name: string) {
  $('#submit-result').hidden = true;
  found = undefined;
  status.textContent = 'Asking GitHub…';
  const repo = await ask<Found['repo']>(name);
  if (!repo) {
    status.textContent = `GitHub has no public repository called ${name}. Check the spelling.`;
    return;
  }
  const [releases, license, catalog] = await Promise.all([
    ask<Found['releases']>(`${repo.full_name}/releases?per_page=10`),
    ask<{ html_url: string }>(`${repo.full_name}/license`),
    loadCatalog(),
  ]);
  const key = (url: string) => url.toLowerCase().replace(/\/$/, '');
  const listed = catalog.apps.find(
    (app) => key(app.repository) === key(repo.html_url),
  );
  if (listed) {
    status.innerHTML = `<a href="${appUrl(listed.slug)}">${esc(listed.name)}</a> is already listed. Its page has a badge for your README and a link to correct the listing.`;
    return;
  }
  found = {
    repo,
    releases: releases ?? [],
    licenseUrl: license?.html_url ?? '',
  };
  const checks = checkRepo(found);
  const open = checks.filter(({ state }) => state !== 'yes').length;
  status.textContent = '';
  $('#ready-title').textContent = open
    ? `${open === 1 ? 'One thing' : `${open} things`} to look at`
    : 'Looks ready';
  $('#submit-checks').innerHTML = checks.map(line).join('');
  field('name').value = repo.name;
  field('summary').value = (repo.description ?? '').slice(0, 130);
  $('#submit-result').hidden = false;
  draft();
}

// A button, not a link: Google Analytics records the address of every outside link that is clicked.
let suggestion = '';
$('#send').addEventListener('click', () => location.assign(suggestion));

function draft() {
  if (!found) return;
  const { repo } = found;
  const values = {
    name: field('name').value.trim() || repo.name,
    category: field('category').value,
    summary: field('summary').value.trim(),
  };
  $('#summary-left').textContent = `${130 - values.summary.length} left`;
  const text = record(found, values, new Date().toISOString().slice(0, 10));
  $('#record').textContent = text;
  $('#record-copy').dataset.copy = text;
  $('#record-path').textContent =
    `content/apps/${slugOf(values.name)}/index.md`;
  const query = new URLSearchParams({
    template: 'app.yml',
    title: `App suggestion: ${values.name}`,
    name: values.name,
    repository: repo.html_url,
    license: found.licenseUrl,
    download: macRelease(found.releases)
      ? `${repo.html_url}/releases/latest`
      : (repo.homepage ?? ''),
    why: values.summary && `${values.summary}\n\nCategory: ${values.category}`,
  });
  suggestion = `${site.repository}/issues/new?${query}`;
}
fields.addEventListener('input', draft);
fields.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = readRepo(input.value);
  if (!name) {
    status.innerHTML = `That isn’t a GitHub repository. For other hosts, use the form. ${formLink}`;
    return;
  }
  check(name).catch((error: Error) => {
    const text =
      error instanceof TypeError
        ? 'GitHub didn’t answer. Check your connection and try again.'
        : error.message;
    status.innerHTML = `${esc(text)} ${formLink}`;
  });
});
