---
name: "Treewise"
summary: "Browses files with a Windows Explorer style folder tree, tabs, split view, cut and paste, and an address bar for typing paths."
category: "Utilities"
tags:
  - file-manager
  - finder
  - files
  - tabs
  - keyboard-shortcuts
alternativeTo:
  - finder
repository: "https://github.com/mag243/treewise"
website: "https://treewise.m-domain.me"
license: "MPL-2.0"
licenseUrl: "https://github.com/mag243/treewise/blob/main/LICENSE"
download: "https://github.com/mag243/treewise/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
homebrew: "mag243/tap/treewise"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/mag243/treewise"
  - "https://github.com/mag243/treewise/blob/main/LICENSE"
  - "https://github.com/mag243/treewise/releases/tag/v1.3.0"
  - "https://treewise.m-domain.me"
  - "https://github.com/mag243/homebrew-tap/blob/main/Casks/treewise.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/mag243/treewise/blob/main/Apps/TreewiseMac/Resources/Assets.xcassets/AppIcon.appiconset/icon_256.png
    credit: Treewise contributors
    license: MPL-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Treewise is a Mac file manager for people who miss Windows Explorer. A real folder tree runs down the side, Command-X and Command-V cut and paste files, and Command-L opens an address bar where you type a path with tilde, relative paths and folder-name completion. Finder has neither the tree nor Command-X for files. Treewise is written in AppKit and uses macOS window tabs, which tear off and merge as they do in Finder.

Control-Command-Backslash splits a window into two folders, each with its own view and sort order. A second window can open beside the first, each on half the screen, and Option-double-click opens a folder on the other side. Drag-and-drop moves or copies with a visible choice, and a details pane shows a preview with the kind, size and date of the selection. Other parts:

- icon and list views, Quick Look on Space and search in the current folder;
- undo and redo for file operations;
- Open in Terminal, plus your own commands run in the folder;
- name suggestions that rename files from a pattern built on dates, folder names and counters.

Pattern add-ons run in a separate service without network access. The developer says Treewise sends nothing about you or your files, and paid add-ons are planned on top of the free one. Treewise needs macOS 15 or later and is a universal build. Version 1.3.0 is notarized and also installs from the developer's Homebrew tap.
