---
name: "clipM"
summary: "Keeps a history of what you copy and opens it on Option-Command-V, with search, previews and snippet folders."
category: "Productivity"
tags:
  - clipboard
  - clipboard-manager
  - snippets
  - search
  - menu-bar
alternativeTo:
  - paste
repository: "https://github.com/Frazer/clipM"
website: "https://frazer.github.io/clipM/"
license: "MIT"
licenseUrl: "https://github.com/Frazer/clipM/blob/master/LICENSE"
download: "https://github.com/Frazer/clipM/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "frazer/clipm/clipm"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Frazer/clipM"
  - "https://github.com/Frazer/clipM/blob/master/LICENSE"
  - "https://github.com/Frazer/clipM/releases/tag/v1.0.6"
  - "https://frazer.github.io/clipM/"
  - "https://github.com/naotaka/ClipMenu"
  - "https://apps.apple.com/app/id6818600547"
  - "https://github.com/Frazer/homebrew-clipm/blob/main/Casks/clipm.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Frazer/clipM/releases/download/v1.0.6/clipM-1.0.6.dmg
    credit: clipM contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

clipM remembers what you copy and puts it back on Option-Command-V. Copy ten things from one document, switch to the other, and paste them one by one from the menu. Older clips stay in the history for days.

Press `/` in the menu and type to filter the history. Tab after the slash, or the image button, limits the search to screenshots and other images. Resting on a clip shows a preview of the text, picture or document beside the menu before you paste it.

- Snippet folders hold reusable text such as addresses, phone numbers and boilerplate, in the same menu as the history.
- Actions change a clip before it is pasted, such as upper or lower case and URL decoding, and you can add your own.

The app continues ClipMenu, Naotaka Morimoto's long-running clipboard manager, through Juan Cavallotti's Apple silicon port, with search and previews added.

Paste keeps a visual timeline of clips and syncs it across devices. clipM keeps to a menu on one Mac, with search and snippets.

Version 1.0.6 needs macOS 14 or later and is a universal build, signed and notarized. The direct download presses Command-V for you through Accessibility. The Mac App Store edition cannot, so you press it yourself after picking a clip.
