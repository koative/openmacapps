# OpenMacApps brand

![The OpenMacApps brand board: app icon, lockups on light and dark, the mark at several sizes, the eleven category colours and the typeface](brand.png)

## The idea

The mark is the rim of a 4 × 4 grid: twelve tiles in the shape of an O. Eleven stand for the categories of the catalog. The twelfth, top right, stays open, because an open catalog always has room for the next app.

The home page is the same idea with real icons: every app in the catalog, sorted by colour around an opening. On an app's own page, its icon sits in the open slot.

## Files

`bun run brand` draws all of them from `src/lib/spectrum.ts` and `design/type.json`. Change those and run it again; never edit the output. Everything in `public/brand/` is served at `https://openmacapps.com/brand/`.

| File | Use |
| --- | --- |
| `mark.svg`, `mark-512.png` | The mark in colour, on light or dark. |
| `app-icon.svg`, `app-icon-1024.png`, `-512`, `-256`, `-128` | macOS-style icon: the mark on an ink body, 824 of 1024 px, with a soft shadow. Use where an app icon is expected. |
| `favicon.svg` | 16 px version on the pixel grid. Use it at 24 px and below. |
| `glyph.svg` | The mark in `currentColor`. |
| `glyph-black.svg`, `glyph-white.svg` | The mark for one-colour printing. |
| `lockup-light.svg`, `lockup-dark.svg` | Mark and name, for light and dark backgrounds. |

`public/` also holds the site icons, the social card (`social-card.png`) and two README badges: `badge.svg` for a row of other badges and `badge-large.svg` (192 × 52) for use on its own. The small one keeps its 171 × 20 size, because other projects embed it.

## Colour

Clockwise from the open slot:

| Category | Colour | Text on it |
| --- | --- | --- |
| Media | `#FB4B3A` | Ink |
| Games | `#FF8424` | Ink |
| Writing | `#FFB000` | Ink |
| Education | `#F4D61C` | Ink |
| Utilities | `#9BD32B` | Ink |
| Privacy & security | `#33BD57` | Ink |
| Internet | `#14C3A8` | Ink |
| Productivity | `#23B5F3` | Ink |
| Developer tools | `#2A62F4` | White |
| AI | `#7648EE` | White |
| Design | `#F25CAE` | Ink |

Ink is `#111214`, the ground is `#F1F2F4`, and in dark mode they are `#F3F4F6` on `#121316`. There is no brand colour beyond these: the interface is ink on a quiet ground, and colour always belongs to a category or to an app.

## Type

[Mona Sans](https://github.com/github/mona-sans), an open-source typeface by GitHub under the SIL Open Font License 1.1, self-hosted. The wordmark is weight 740 at 108% width with -0.022em tracking. The lockups carry it as outlines, so they look the same everywhere.

## Using the mark

- Keep clear space of one tile (21% of the mark) on every side.
- Don't fill the open slot with anything but an app's icon, and don't move it.
- Don't change the order of the colours, rotate the mark or mirror it.
- On a photo or a busy background, use the one-colour glyph or the app icon.
- No Apple logos or "App Store" wording next to the mark. OpenMacApps is independent and not affiliated with Apple.
