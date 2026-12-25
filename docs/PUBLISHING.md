# Publishing OpenMacApps

The public repository is [koative/openmacapps](https://github.com/koative/openmacapps). The site is served at <https://openmacapps.com/>. Pushes to `main` run the Bun checks and deploy the static Astro build through GitHub Actions.

## Site identity and SEO

`src/lib/site.ts` owns the site name, default title, description, repository URL, public URL, and theme colours. Astro's base path, catalog asset fallback, generated README links, sitemap, robots output, web app manifest, RSS feed, and link checker derive their address and name from it, so a rename is one edit there.

Each page has a canonical URL without filter parameters, Open Graph and Twitter metadata, and a share image. Home, Browse, What's new, Scan, Kit, Compare, Add an app, the category and collection pages, About, and every app page are in the sitemap. App pages have descriptive titles and factual `SoftwareApplication` and breadcrumb structured data. We do not invent prices, review scores, or release dates: only an app whose official download was checked as free (`freeDownload: true`) gets an `Offer` with price `0`, and unchecked or paid apps get no `offers`. This markup does not guarantee a Google rich result. The 404 page is marked `noindex` and excluded from the sitemap.

Links to listed apps (website, repository, download, license and sources) are ordinary followed links, because each one has been checked. On an alternatives page, the link to the proprietary product's own website carries `rel="nofollow"`: it is a reference for readers, not an endorsement. Tag links that open a filtered search carry it too, because crawlers see those as copies of Browse. App pages offer developers a "Listed on OpenMacApps" README badge (`public/badge.svg`) that links back to their listing.

`public/social-card.png` is the 1200 × 630 default sharing image; app and alternatives pages have their own `card.jpg`, drawn at build time. The default shows the wall of icons around the headline. `bun run brand` draws it from the catalog, so run it again after a large batch of new apps.

`src/layouts/Layout.astro` counts visits with Google Analytics (`G-STMPK8XQY6`) on every page, only when the host is `openmacapps.com`, so local previews and forks send nothing. Google's script is added after `load`, when the browser is idle. Advertising features are off, and in the EEA, the UK and Switzerland it sets no cookies. The privacy section of the About page describes this, so change the two together.

Google Analytics reads the address and title of every page, every history change and the address of every outside link that is clicked. Words typed into the site's search may reach it. A visitor's own list may not, so:

- Scan shows the apps it does not know as text, not as search links.
- Kit and Compare keep the chosen apps after the `#`, which Google Analytics drops, and out of the page title, which it reads.
- The "Suggest it on GitHub" control on Add an app is a button, because its address holds the draft.
- Code that rewrites the address calls `History.prototype.replaceState`, so typing in the search does not count as page views.

## Installable app and offline support

`/manifest.webmanifest` comes from `src/pages/manifest.webmanifest.ts`. Its name, description and colours come from `site.ts`, and its start URL and scope come from Astro's base path. It has Browse, Scan and Kit shortcuts. `site.themeColor` and `site.backgroundColor` hold the page ground (`--ground` in `src/styles/global.css`). The manifest and the light and dark `theme-color` meta tags in `Layout.astro` read them, so update them when the ground changes.

`bun run brand` (`scripts/brand.ts`) draws the icons in `public/` and everything in `public/brand/` from one description of the mark (see [BRAND.md](BRAND.md)). `icon-maskable-512.png` keeps the mark inside the 80% safe zone, and `apple-touch-icon.png` is a full square because iOS applies its own mask. After a change, bump `CACHE` in `public/sw.js` so the precached icons refresh. The brand board `docs/brand.png` is a 1440 × 1080 screenshot of `design/brand-board.html`, and `docs/preview*.webp` are 1440 × 900 screenshots of the home page at device scale 2.

`public/sw.js` is registered only in production builds. It precaches `/offline/` and the icons. Page navigations go to the network first and fall back to the last cached copy of that page, then to the offline page. Hashed `/_astro/` assets are served cache-first. Other origins (Google Analytics, Homebrew, GitHub) and non-GET requests bypass it. Bump `CACHE` in `sw.js` when the precache list, a precached file or the strategy changes; activation deletes older caches. The offline page is `noindex` and stays out of the sitemap.

## RSS feed

`/feed.xml` (`src/pages/feed.xml.ts`) is an RSS 2.0 feed of the 50 most recently added apps. Apps are sorted by `added`, newest first, then by name. Each item has the app name, its absolute product URL as link and permalink GUID, the summary, the category, and `added` as the publication date. Every page links it with `<link rel="alternate" type="application/rss+xml">`.

## llms.txt

`/llms.txt` (`src/pages/llms.txt.ts`) describes the site for language models in the [llmstxt.org](https://llmstxt.org/) format: a summary, how listings are verified, then links to the key pages, every category, alternatives and topic page, and the data files. `/llms-full.txt` (`src/pages/llms-full.txt.ts`) shares the header and lists every app on one line, grouped by category, with its summary, license and download host. Both are built from the catalog, so counts stay current; `bun run check:links` checks their links. Neither is in the sitemap.

## Custom domain

The site is served at the root of `openmacapps.com`, registered at Cloudflare on 2026-10-29:

- Cloudflare zone `openmacapps.com` has four **A** records for `@` (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`), four **AAAA** records for `@` (`2606:50c0:8000::153` to `2606:50c0:8003::153`) and a **CNAME** `www` → `koative.github.io`, all **DNS only** (gray cloud). GitHub redirects `www` to the apex.
- Repository **Settings → Pages → Custom domain** is `openmacapps.com`. The Actions publishing method uses this setting, not a `CNAME` file.
- `site.url` in `src/lib/site.ts` is `https://openmacapps.com/`, so the base path is `/`.

**Enforce HTTPS** is on: GitHub's certificate covers `openmacapps.com` and `www.openmacapps.com`, and plain `http://` requests get a 301 redirect to HTTPS (checked 2026-10-29).

The catalog's earlier address, a subdomain in the `koative.com` Cloudflare zone, answers with a permanent redirect so old links and search results carry over: its DNS record is proxied (orange cloud), and a zone **Redirect Rule** sends a 301 to `concat("https://openmacapps.com", http.request.uri.path)` with the query string preserved. GitHub Pages serves one custom domain per repository, so it cannot do this redirect itself. Add `openmacapps.com` in Google Search Console and use the Change of Address tool from the old property.

To change the hostname again, update the Pages setting and DNS records, change `site.url`, update the README's hand-written links and the repository homepage, run `bun run sync` to regenerate catalog links, then run the validation and build checks before deploying.

The generated `/robots.txt` is served at the hostname root and points to `https://openmacapps.com/sitemap.xml`. The sitemap is also linked from every page's HTML. Verify the domain in Google Search Console and submit `/sitemap.xml`; this requires access to the domain or Search Console account.

GitHub redirects renamed repository URLs, so links that use the repository's earlier name still work; `site.repository` in `src/lib/site.ts` and the README use the current name.

References: [GitHub custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), [repository renaming](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository), [Google structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).
