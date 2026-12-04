---
name: "DeckCraft"
summary: "Builds slide decks with themes, shapes, charts and animations, opens and saves .pptx files, and presents them full screen."
category: "Productivity"
tags:
  - presentations
  - slides
  - pptx
  - office
alternativeTo:
  - microsoft-powerpoint
repository: "https://github.com/storytold/deckcraft"
website: "https://getartcraft.com/apps/deckcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/deckcraft/blob/main/LICENSE-APACHE"
download: "https://github.com/storytold/deckcraft/releases/latest"
macos: "11"
arch: both
notarized: true
homebrew: "deckcraft"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/deckcraft"
  - "https://github.com/storytold/deckcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/deckcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/deckcraft/blob/main/ROADMAP.md"
  - "https://github.com/storytold/deckcraft/releases/tag/v0.20.0"
  - "https://getartcraft.com/apps/deckcraft"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/deckcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.deckcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DeckCraft builds slide decks, saves them as .pptx and plays them full screen. Decks from PowerPoint 97 to 2003 in .ppt, .pot or .pps open as well. Those are import only, so Save asks for a new name.

A new slide starts from one of eleven layouts on a slide master, whose placeholders pass their position and formatting down. Eight original themes set the colours and fonts. On the canvas there are more than 150 preset shapes with adjustment handles, connectors that stay glued when a shape moves, and union, intersect and subtract for merging shapes. Pictures, tables, charts, basic SmartArt, audio and video all go onto slides.

For giving the talk:

- transitions, Morph among them
- entrance, emphasis, exit and motion-path animations, with text revealed one paragraph at a time
- presenter view with your notes, the next slide, a timer and a pen
- rehearsed timings that record how long each slide stays up

Export covers PDF slides, notes pages and handouts with selectable text, PNG or JPEG images, an outline and an animated GIF of the deck. AutoRecover keeps unsaved work.

Microsoft PowerPoint is the program it follows, down to the ribbon. DeckCraft shares no code with it: it is a clean-room rewrite from the published file format, so it opens PowerPoint decks directly, though a deck that leans on features DeckCraft lacks may not look the same. It is an alpha, about 55 percent ready for real work by its developers' estimate.

The Mac download is one universal disk image for Apple silicon and Intel, signed and notarized, and runs on macOS 11 or later. A separate command-line tool renders slides to images and exposes more than 200 commands to scripts and to AI agents over MCP.
