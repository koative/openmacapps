---
name: "MrEditor"
summary: "A Mac editor for huge logs and CSV files that opens multi-gigabyte text instantly and can follow, filter and diff it."
category: "Developer tools"
tags:
  - text-editor
  - plain-text
  - search
  - inspection
repository: https://github.com/MR-TABATA/MrEditor
website: https://mrktools.app/editor/
license: "MIT"
licenseUrl: https://github.com/MR-TABATA/MrEditor/blob/main/LICENSE
download: https://github.com/MR-TABATA/MrEditor/releases/latest
macos: "13"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/MR-TABATA/MrEditor
  - https://github.com/MR-TABATA/MrEditor/blob/main/LICENSE
  - https://github.com/MR-TABATA/MrEditor/releases
  - https://mrktools.app/editor/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/MR-TABATA/MrEditor/main/art/AppIcon.icns
    credit: "TABATA Hitoshi"
    license: "MIT repository asset; MrEditor name and icon retained by the author"
---

Press ⌥⌘F to follow a growing 10 GB server log while editing it in place, without reloading the whole file. MrEditor targets text you receive from elsewhere, such as logs, CSV exports, dumps, and JSON, instead of source code.

- Maps files with `mmap` and builds a sparse line index, drawing only visible lines so multi-gigabyte files open without loading everything into memory.
- Detects and converts UTF-8, Shift-JIS, and EUC-JP, edits large files through a piece table, and saves atomically through a temporary file.
- Streams regex and multi-term search across the file with live grep filtering, context lines, bookmarks, and ANSI color rendering that strips raw escape sequences.
- Opens remote logs over SSH by fetching only the viewed range, running `grep` and `tail -f` on the server, and overwriting same-length edits in place or rebuilding via a copy.

It skips autocomplete and LSP features. Remote mode depends on `head`, `wc`, `tail`, and `grep` on the server, and does not yet support Structured View, diff, or bookmarks. Side-by-side compare diffs files, open tabs, the clipboard, or an HTTPS URL, with character-level highlights and merge arrows.

Authentication for remote hosts goes through `/usr/bin/ssh`, so no private keys are stored. MrEditor checks for newer versions once a day on launch and opens the download page; you can disable that check in Preferences.
