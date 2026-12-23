---
name: "DevPulse"
summary: "Shows which projects and apps use your memory, and ends orphaned developer processes."
category: "Developer tools"
tags:
  - menu-bar
  - developer-utilities
  - monitoring
  - processes
  - cleanup
  - source-available
repository: "https://github.com/Gdewilde/devpulse"
website: "https://devpulse.sh"
license: "BUSL-1.1"
sourceAvailability: source-available
licenseNotes: "Business Source License 1.1. Its Additional Use Grant allows production use, modification and passing on binaries, as long as every copy stays under the same license. Each version changes to MPL 2.0 four years after it is first published."
licenseUrl: "https://github.com/Gdewilde/devpulse/blob/main/LICENSE"
download: "https://github.com/Gdewilde/devpulse/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/Gdewilde/devpulse"
  - "https://github.com/Gdewilde/devpulse/blob/main/LICENSE"
  - "https://github.com/Gdewilde/devpulse/releases/tag/v1.7.0"
  - "https://github.com/Gdewilde/devpulse/blob/v1.7.0/README.md"
  - "https://devpulse.sh"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/Gdewilde/devpulse/blob/main/DevPulse/Resources/AppIcon.icns"
    credit: "DevPulse"
    license: "BUSL-1.1; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

DevPulse sits in the menu bar and answers why a developer's Mac is short of memory. It groups processes by the project that started them and folds the dozens of helpers of a browser into one line. Node servers, language servers and build tools that outlived their editor are listed as zombies, with a button to end them.

Read this before you install it: an agent inside the app checks every five minutes and ends orphaned processes by itself. A switch in the panel turns that off.

- Docker appears with the memory it reserves next to the memory its containers use.
- Chrome is split into tabs, renderers and extensions.
- A port list shows which project holds a port and can free it.
- Disk use of `node_modules` folders, package caches and model files can be cleaned up.
- A list of AI models shows which would fit in memory right now, and loaded Ollama models can be unloaded.

After a week of readings it gives an opinion on whether you need a Mac with more memory. The same data is available from a `devpulse` command with JSON output, meant for scripts and coding agents. The project says that everything stays on the Mac; the app itself asks GitHub for new versions at launch.

The source is public under the Business Source License, which is not an open-source license. Each version changes to MPL 2.0 four years after its release.

The current download is version 1.7.0 from May 2026, and the README on the main branch describes newer features that are not in it. It is a universal build for macOS 14 or later, ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it.
