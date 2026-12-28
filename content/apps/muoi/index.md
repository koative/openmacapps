---
name: Muỗi
summary: Opens apps, files and notes from the keyboard, and shows which app is using the most CPU.
category: Productivity
tags:
  - launcher
  - keyboard
  - clipboard-history
  - system-monitor
  - notes
repository: https://github.com/louishuyng/muoi
website: https://muoi.app
license: MIT
licenseUrl: https://github.com/louishuyng/muoi/blob/main/LICENSE
download: https://github.com/louishuyng/muoi/releases/latest
freeDownload: true
macos: '15'
arch: apple-silicon
bundles:
  - Muoi
homebrew: louishuyng/muoi/muoi
alternativeTo:
  - raycast
featured: false
added: '2026-12-28'
verified: '2026-12-28'
sources:
  - https://github.com/louishuyng/muoi
  - https://github.com/louishuyng/muoi/blob/d8f009a975e86e13e1b3fb0fbf1f18a16ea871f1/README.md
  - https://github.com/louishuyng/muoi/blob/d8f009a975e86e13e1b3fb0fbf1f18a16ea871f1/docs/privacy.md
  - https://github.com/louishuyng/muoi/blob/d8f009a975e86e13e1b3fb0fbf1f18a16ea871f1/SECURITY.md
  - https://github.com/louishuyng/muoi/blob/main/LICENSE
  - https://github.com/louishuyng/muoi/releases/tag/v1.1.4
assets:
  - path: ./assets/search.webp
    source: https://github.com/louishuyng/muoi/blob/d8f009a975e86e13e1b3fb0fbf1f18a16ea871f1/docs/media/readme-app-still.webp
    credit: Louis Huy Nguyen
    license: MIT
  - path: ./assets/monitor.webp
    source: https://github.com/louishuyng/muoi/blob/d8f009a975e86e13e1b3fb0fbf1f18a16ea871f1/docs/media/steps/monitor-list.webp
    credit: Louis Huy Nguyen
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/louishuyng/muoi/blob/d8f009a975e86e13e1b3fb0fbf1f18a16ea871f1/docs/media/icon.png
    credit: Louis Huy Nguyen
    license: MIT; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/search.webp
    alt: Muỗi's search panel with matches for the letters not, from the Notes app to settings and a note.
    source: https://github.com/louishuyng/muoi/blob/d8f009a975e86e13e1b3fb0fbf1f18a16ea871f1/docs/media/readme-app-still.webp
    credit: Louis Huy Nguyen
  - src: ./assets/monitor.webp
    alt: The monitor in Muỗi with Safari at the top of the list and its CPU and memory use on the right.
    source: https://github.com/louishuyng/muoi/blob/d8f009a975e86e13e1b3fb0fbf1f18a16ea871f1/docs/media/steps/monitor-list.webp
    credit: Louis Huy Nguyen
icon: ./assets/icon.png
---

Press a shortcut, type a few letters and hit Return to open an app, a file, a note or a link. When the Mac feels slow, Option-M lists the running apps with the busiest at the top, next to their memory and disk use. You can force quit from there, and Muỗi asks twice first.

The same panel calculates, converts units, finds emoji and pastes saved snippets. Notes are Markdown files in a folder you choose. File search goes by name only, in the places you allow. You can rewrite selected text or ask a question with your own ChatGPT plan, and questions also work with a Claude API key.

Raycast does more: it manages windows, and its store has thousands of extensions where Muỗi's opened with three. Muỗi's own code is open, though, and it can import quick links, snippets and scripts from Raycast.

Things to know before you rely on it:

- The project dates from December 2026 and is written in Blood, a programming language that is still pre-alpha.
- Clipboard history is off until you turn it on. It is saved without encryption.
- Snippets that fill in while you type are off too. With them on, Muỗi hears your keys in other apps, except in password fields and the apps you exclude.
- It checks GitHub for a new version every 15 minutes and installs it by itself, unless you turn that off.

Muỗi has no analytics. It needs macOS 15 or later on Apple silicon.
