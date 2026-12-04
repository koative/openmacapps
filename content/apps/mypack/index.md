---
name: "MyPack"
summary: "Turns a website or a local HTML project into a standalone desktop app with its own icon, window and sign-in."
category: "Internet"
tags:
  - web-apps
  - web-wrapper
  - browser
  - mcp
  - cross-platform
repository: "https://github.com/sinhong2011/mypack"
website: "https://mypack.pages.dev"
license: "Apache-2.0"
licenseUrl: "https://github.com/sinhong2011/mypack/blob/main/LICENSE"
download: "https://github.com/sinhong2011/mypack/releases/latest"
macos: "12"
arch: both
notarized: true
homebrew: "sinhong2011/tap/mypack"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/sinhong2011/mypack"
  - "https://github.com/sinhong2011/mypack/blob/main/LICENSE"
  - "https://github.com/sinhong2011/mypack/releases/tag/v0.8.0"
  - "https://github.com/sinhong2011/mypack/blob/main/ARCHITECTURE.md"
  - "https://mypack.pages.dev"
  - "https://github.com/sinhong2011/homebrew-tap/blob/main/Casks/mypack.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/sinhong2011/mypack/blob/main/assets/AppIcon-macOS-1024.png
    credit: MyPack contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MyPack makes a desktop app out of a website. You paste an address, check the name and icon it fetched, pick a window style and press Build. A few seconds later the new app is installed and open, with its own Dock icon and a sign-in kept apart from your browser. A local HTML file, a folder with an `index.html`, or a Vite, Astro or Next export works as a source too.

Nothing is compiled on your Mac. MyPack copies a small prebuilt runtime, downloaded once from a signed registry, adds the app's name, icon and settings, and signs the result. The apps it makes use the system WebView and keep working if you uninstall MyPack.

- The apps show web notifications and Dock badges, answer media keys and can open in a normal, compact, sidebar or menu bar window.
- Each can have tabs, content blocking, its own CSS and JavaScript, a proxy and a user agent.
- A library lists everything you made, with update, repair and uninstall, and syncs through a shared folder such as iCloud Drive.
- Group apps put several sites in one window with a side rail.
- Pake `pake.json` configurations can be brought in.

A headless command-line tool and a built-in MCP server let Claude Code, Codex and other agents create and build apps. MyPack itself has no chat or language model. The interface is available in English, Traditional and Simplified Chinese, Cantonese, Spanish, French and Japanese.

The Mac app is a Universal build for Apple silicon and Intel on macOS 12 or later, signed with a Developer ID and notarized. Windows and Linux builds are marked experimental.
