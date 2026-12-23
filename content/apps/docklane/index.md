---
name: "Docklane"
summary: "Shows live thumbnails of every open window at the screen edge and switches windows with Command-Tab."
category: "Utilities"
tags:
  - "app-switcher"
  - "window-management"
  - "dock"
  - "previews"
  - "menu-bar"
alternativeTo:
  - "dock"
repository: "https://github.com/mertdurukan/docklane"
website: "https://github.com/mertdurukan/docklane"
license: "MIT"
licenseUrl: "https://github.com/mertdurukan/docklane/blob/main/LICENSE"
download: "https://github.com/mertdurukan/docklane/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/mertdurukan/docklane"
  - "https://github.com/mertdurukan/docklane/releases/tag/v0.2.1"
  - "https://github.com/mertdurukan/docklane/blob/main/README.md"
  - "https://github.com/mertdurukan/docklane/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/mertdurukan/docklane/blob/main/Resources/AppIcon.icns", "credit": "Docklane contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Docklane adds a strip of small live windows to one edge of the screen. Each thumbnail is a real window, including those on other desktops and in full screen, and clicking it takes you to exactly that one.

The Dock shows apps, so three browser windows share a single icon there. Docklane shows all three with their contents, along with unread badges and a mark on whichever is playing sound. It runs beside the Dock and does not replace it.

- Command-Tab lists windows in the order you last used them, and you can search, close or minimize from the same view.
- Option-Tab does this for whole desktops, drawn as miniatures.
- Layouts remember which apps were open and where, and return with a shortcut.
- Connecting a display puts windows back where they were with that set of screens.
- A live pin keeps a small copy of one window above everything else.
- Previews of chosen apps can be blurred, which helps when you share your screen.

Shortcuts also move windows into halves and thirds, so a separate window manager may be unnecessary.

It needs Accessibility to control windows and Screen Recording to draw them. The images stay in memory, there are no analytics, and the only network request is the update check you start yourself. Several features rely on private macOS interfaces. If Apple removes one, that feature turns off.

Docklane comes in 11 languages and runs on macOS 14 or later. The universal build is signed and notarized.
