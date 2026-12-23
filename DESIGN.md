---
name: OpenMacApps
description: "Spectrum: a quiet monochrome interface where all colour comes from the apps and their categories, in light and dark."
colors:
  ground-light: "#f1f2f4"
  ground-dark: "#121316"
  raised-light: "#ffffff"
  raised-dark: "#1c1d21"
  sunken-light: "#e6e8eb"
  sunken-dark: "#0c0d0f"
  hover-light: "#e4e6ea"
  hover-dark: "#26282d"
  ink-light: "#111214"
  ink-dark: "#f3f4f6"
  ink-2-light: "#585b63"
  ink-2-dark: "#a4a8b1"
  line-light: "rgb(17 18 20 / 0.12)"
  line-dark: "rgb(255 255 255 / 0.13)"
  caution-light: "#a33a00"
  caution-dark: "#ffab5e"
  good-light: "#12722f"
  good-dark: "#5fd881"
  cat-media: "#fb4b3a"
  cat-games: "#ff8424"
  cat-writing: "#ffb000"
  cat-education: "#f4d61c"
  cat-utilities: "#9bd32b"
  cat-privacy-security: "#33bd57"
  cat-internet: "#14c3a8"
  cat-productivity: "#23b5f3"
  cat-developer-tools: "#2a62f4"
  cat-ai: "#7648ee"
  cat-design: "#f25cae"
typography:
  display:
    fontFamily: "'Mona Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(38px, 5vw, 68px)"
    fontWeight: 760
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Mona Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(25px, 2.6vw, 36px)"
    fontWeight: 720
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Mona Sans', system-ui, -apple-system, sans-serif"
    fontSize: "18px"
    fontWeight: 680
    lineHeight: 1.25
  body:
    fontFamily: "'Mona Sans', system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  code:
    fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace"
    fontSize: "14px"
rounded:
  control: "12px"
  tile: "16px"
  poster: "28px"
spacing:
  gutter: "clamp(18px, 3.4vw, 48px)"
  page: "1360px"
---

# Spectrum

## The idea

A catalog of open apps should show the apps. The interface is ink on a quiet ground with no colour of its own. Every colour on a page belongs to a category or was read from an app's icon.

That gives each page its own look for free: IINA's page is blue, Maccy's is pink, Games is orange. Nobody picks those colours by eye; `src/lib/tone.ts` reads them and keeps text on them at 5:1 or better.

## Signatures

- **The wall.** Home opens on every icon in the catalog, laid out as a colour wheel around the finder. A lens follows the pointer, typing lights the matches, and pointing at a category lights its apps. Color, Stars and Newest send the icons flying around the opening to a new order, and Surprise me carries the lens to a random app and opens it. It is a canvas, hidden from assistive technology; the finder and the category links beside it do the same jobs.
- **The open slot.** The mark is an O with one free place. The same shape returns as the ring on Scan, the twelfth category tile that asks for a new app, and the 404 page.
- **The share card.** An app's card is its own colour field, icon and name; an alternatives card strikes the closed product and shows the open icons. A link looks like the page it opens.
- **The strike.** The name of a closed product is crossed out in Media red when you are about to replace it: on Home, in search results and on Scan. Nothing else uses that line.
- **The colour field.** App and category pages open on a full-width field in their colour. The rest of the page returns to the quiet ground.

## Rules

- Colour never decorates the interface. Buttons are ink, or the field's text colour on a field.
- Text on a field uses `--on-field`, never a fixed colour.
- Orange text (`--caution`) means a restriction: source available, unmaintained, won't run on your Mac. Green text (`--good`) means a check that passed. Both always come with words.
- One heading level per job: `h1` names the page, `h2` a section, `h3` an app or product. No small label above a heading.
- Lists of apps are rows on the ground, not cards. White (`--raised`) is for things you act on: fields, panels, the hovered row.
- Comparing beats describing. Where apps do the same job, show a table that sorts by stars, release date and macOS version.
- Say what is not known. A missing record is a dash or "not recorded", never a cross.

## Motion

One curve, `cubic-bezier(0.16, 1, 0.3, 1)`. The wall sweeps in clockwise once; after that, things move only when the visitor moves. An app's icon travels from the list to its page through a view transition. With reduced motion, the wall is still and everything changes at once.

## Layout

- The page is at most 1360 px wide with a fluid gutter. Fields and bands run edge to edge.
- Header on desktop; on phones a floating, fully rounded ink bar with Home, Browse, Find, Scan and Kit.
- Browse keeps its filters in a rail at 1080 px and up, and in a sheet below that.
- Every control is at least 36 px high with a pointer, 44 px on touch in the tab bar and sheets.

## Keys

`/` focuses the page's search, `⌘K` opens the palette anywhere, `Space` on an app row opens Quick Look, and the arrow keys walk through results.
