---
name: "Lodestar"
summary: "Opens apps, clipboard history, emoji, files and system commands from a keyboard launcher you call with Option-Space."
category: "Productivity"
tags:
  - launcher
  - clipboard-manager
  - keyboard
  - menu-bar
  - productivity
alternativeTo:
  - raycast
  - alfred
  - spotlight
repository: "https://github.com/leoAnimesh/lodestar"
website: "https://leoanimesh.github.io/lodestar"
license: "MIT"
licenseUrl: "https://github.com/leoAnimesh/lodestar/blob/main/LICENSE"
download: "https://github.com/leoAnimesh/lodestar/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/leoAnimesh/lodestar"
  - "https://github.com/leoAnimesh/lodestar/blob/main/LICENSE"
  - "https://github.com/leoAnimesh/lodestar/releases/tag/v0.3.0"
  - "https://leoanimesh.github.io/lodestar"
  - "https://www.raycast.com"
  - "https://www.alfredapp.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/leoAnimesh/lodestar/blob/main/docs/icon.png
    credit: Lodestar contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Lodestar opens a search bar when you press Option-Space. Type a few letters of an app's name and press Return to open it. The apps you use most move up the list over time.

The same bar handles a set of everyday commands.

- Clipboard history keeps text, links, images, colours and files, and pastes the one you pick into the app in front. Pinned items stay at the top.
- Emoji and symbols paste by name, such as "rocket" or the Command key glyph.
- Arithmetic and currency conversion show their answer as you type.
- A colour picker grabs any pixel on screen and keeps a colour history.
- File search covers your home folder, and system commands lock, sleep or restart the Mac and toggle Dark Mode.
- Command-K lists extra actions for a result, among them uninstalling an app with its leftover files.

You can change the hotkey, give commands short aliases or their own shortcuts, and add commands as shell scripts or extensions in any language.

Raycast and Alfred cover the same launcher ground with large extension stores, and some of their features sit behind paid plans. Lodestar is younger, at version 0.3.0, with a smaller built-in set and no store.

It needs macOS 13 or later and the Accessibility permission for pasting. The notarized Universal build runs on Apple silicon and Intel, and update checks against GitHub can be turned off.
