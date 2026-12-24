# How OpenMacApps is maintained

## Source of truth

`content/apps/<slug>/index.md` owns an application. Its YAML frontmatter carries facts and provenance; its body carries original editorial copy. Assets live in the same folder, never at a hotlinked third-party URL at runtime. Git history provides review and rollback.

`content/alternatives/<id>.md` describes a proprietary product and `content/topics/<slug>.md` a kind of tool; neither lists apps. `src/lib/guides.ts` builds their pages from the app records: an alternatives page gathers the apps whose `alternativeTo` names it, a topic page the apps carrying any of its tags. Validation rejects unknown ids, missing tags, and pages too thin to publish (fewer than two alternatives or three topic apps).

Pages never show the original image files. `src/lib/images.ts` hands every catalog icon and screenshot to Astro's image service at build time, which writes resized WebP copies to `_astro/`: icons at twice their displayed size (128 or 256 px), screenshots as `srcset` pairs. The originals are still copied to `public/catalog/` for `catalog.json`, social cards and the full-size screenshot links.

Astro builds static pages: Home (`/`), Browse (`/search/`), What's new (`/new/`), Scan (`/scan/`), Kit (`/kit/`), Compare (`/compare/`), Add an app (`/submit/`), a page per category (`/categories/<slug>/`) and starter kit (`/collections/<id>/`, defined in `src/lib/collections.ts`), and a page per app (`/apps/<slug>/`). There is no database, authentication, remote search service, or runtime GitHub API dependency.

The browser side is plain TypeScript in `src/client/`, with no framework:

- `apps.json` (`src/pages/apps.json.ts`) is the search index. Browse, the finder, the ⌘K palette, Quick Look, Scan, Kit, Compare and Add an app load it on first use through `src/client/catalog.ts`; the two files share one row layout and change together.
- `wall.json` and `wall.webp` feed the wall on the home page: where each icon goes, and all icons on one sheet. `src/client/wall-layout.ts` places them by colour, stars or date added, and `scripts/brand.ts` reuses it for the social card.
- `src/lib/tone.ts` reads one colour from each icon and turns it into a page colour whose text keeps at least 5:1 contrast.
- `src/client/store.ts` keeps the visitor's kit and Mac in `localStorage`. Nothing a visitor enters is sent to us.
- `src/client/releases.ts` tells a visitor which apps in their kit have a new release. The browser keeps the release each app had when it was added and compares it once a day with `apps.json`.
- `src/client/repo-check.ts` holds the rules of Add an app: what counts as a Mac build, what is missing, and the drafted record. The visitor's browser asks the public GitHub API itself, so no token or server is involved and GitHub's hourly limit per address applies.
- `src/lib/card.ts` draws the 1200 × 630 share image of every app and alternatives page (`card.jpg`). Its letters are outlines in `design/letters.json`, made from Mona Sans by `uv run design/outline.py`, because image libraries ignore a font that is not installed. Finished cards are kept in `node_modules/.cache/cards`.
- `src/lib/licenses.ts` says in one sentence what a license asks. Combined and unusual licenses get no sentence.

Reading works without JavaScript: every app, category, alternatives and topic page is complete HTML, and Browse lists all apps in a `<noscript>` block. Filters live in the URL, and older `/?category=…` style links redirect to them.

The icon colours and the sheet are cached in `node_modules/.cache` until an icon changes, because drawing them takes about 25 seconds.

## Why folders instead of a database or one JSON file?

- A contributor can add one folder without changing site code.
- Descriptions stay pleasant to write and review in Markdown.
- App images and their attribution move or disappear with the entry.
- File-level diffs isolate changes and reduce merge conflicts.
- Validated metadata generates consistent site pages, README and category lists.

A database would be justified later by authenticated editing or moderation queues. A read API can be generated from the same content without changing authorship.

## Editing flow

1. Find the project's current official repository and its actual license file.
2. Check that it ships a macOS application and has a reviewed source license and is classified accurately.
3. Add an app folder following CONTRIBUTING.md, with original description text.
4. Record each image's upstream URL, credit, and applicable license. Official app icons may be used under reserved trademark or non-commercial terms, recorded honestly (see CONTRIBUTING.md); omit other images where rights or provenance are unclear.
5. Run validation and sync, inspect the site, and include the generated README and `catalog/` diff in the pull request.
6. CI validates content and builds. A merge to main publishes the static site.

## Maintenance

The verification date means a curator checked the listed evidence on that date; it is not a live health or security badge. Recheck licenses before changing that date. Repositories and licenses can change. Do not automatically rewrite editorial or licensing facts from API guesses.

An app whose current license becomes restrictive needs an editorial re-review: classify it as source available with clear license notes, or remove it if its source is no longer published. The schema prevents restricted identifiers from being labeled open source. Missing screenshots do not disqualify a useful app. Expand coverage through independent review rather than weakening its evidence rules.

## Bun toolchain

`package.json` pins Bun through `packageManager`; CI reads that version with `oven-sh/setup-bun`. The text `bun.lock` is the only dependency lockfile, installed with `bun install --frozen-lockfile`. Catalog scripts run as TypeScript directly on Bun. Tests import `bun:test`. Astro and Prettier are explicitly launched through Bun; `bunfig.toml` also selects Bun for executable scripts. Standard `node:` module imports use Bun’s compatibility APIs and do not require a separate Node runtime.

The deployed output is static HTML, CSS, JavaScript and assets, so GitHub Pages does not need a server runtime.
