---
name: "WordCraft"
summary: "Writes and formats .docx documents under a ribbon interface, with styles, references, track changes and mail merge."
category: "Writing"
tags:
  - word-processor
  - docx
  - documents
  - office
alternativeTo:
  - microsoft-word
repository: "https://github.com/storytold/wordcraft"
website: "https://getartcraft.com/apps/wordcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/wordcraft/blob/main/LICENSE-APACHE"
download: "https://github.com/storytold/wordcraft/releases/latest"
macos: "11"
arch: both
notarized: true
homebrew: "wordcraft"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/wordcraft"
  - "https://github.com/storytold/wordcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/wordcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/wordcraft/blob/main/ROADMAP.md"
  - "https://github.com/storytold/wordcraft/releases/tag/v0.20.0"
  - "https://getartcraft.com/apps/wordcraft"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "WordCraft editing a studio handbook, with the ribbon toolbar and a heading navigation pane."
    source: "https://github.com/storytold/wordcraft/blob/e737c4cdd0c628e72edffba04243a0e3121b040a/docs/images/hero.png"
    credit: "WordCraft contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/wordcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.wordcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/storytold/wordcraft/blob/e737c4cdd0c628e72edffba04243a0e3121b040a/docs/images/hero.png"
    credit: "WordCraft contributors"
    license: "MIT OR Apache-2.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

WordCraft edits .docx files under a ribbon of tabs and groups, with a Styles gallery that previews each style on your text. You type, format and save straight back to .docx. The keyboard habits carry over too: Return continues a list, Tab demotes it, F4 repeats the last action and F7 starts the spelling check.

Long documents are where it goes past a plain text editor. It handles:

- tables with merged cells, banded styles and header rows repeated on every page
- footnotes, endnotes, captions, cross-references, an index and a table of contents
- citations and bibliographies in APA, MLA, Chicago and IEEE styles
- comments in margin balloons, tracked changes and document comparison
- mail merge from a CSV file, plus envelopes and labels

Besides .docx, it opens legacy .doc files and reads and writes .odt, .rtf, HTML, Markdown, LaTeX and plain text. PDF export keeps the text selectable, with working links and bookmarks. Spelling and grammar run offline, in English and Polish. The interface comes in more than 25 languages and follows the system setting.

Microsoft Word is the model for the ribbon and the shortcuts. WordCraft is a clean-room rewrite, built from the published file format and from watching how documents behave, so it opens Word files without any Microsoft software. Pagination can still drift from Word's on complex files. It is an alpha: charts and SmartArt do not yet survive a round trip, and its developers put it at about 60 percent ready for real work.

The Mac build is a universal disk image for Apple silicon and Intel Macs on macOS 11 or later, signed and notarized. A separate command-line download converts between the supported formats, and an MCP server lets AI agents run the same 422 commands as the ribbon.
