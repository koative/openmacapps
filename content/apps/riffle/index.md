---
name: Riffle
summary: Switches between windows on every desktop with Option-Tab, live previews and a search that forgives typos.
category: Productivity
tags:
  - app-switcher
  - window-management
  - keyboard
  - search
repository: https://github.com/dorukyksl/riffle
website: https://appriffle.com/
license: GPL-3.0
licenseUrl: https://github.com/dorukyksl/riffle/blob/main/LICENSE
download: https://github.com/dorukyksl/riffle/releases/latest
freeDownload: true
macos: '26'
arch: both
homebrew: dorukyksl/riffle/riffle
featured: false
added: '2026-12-27'
verified: '2026-12-27'
sources:
  - https://github.com/dorukyksl/riffle
  - https://github.com/dorukyksl/riffle/blob/17094e888319ca775a1173cc97bfac59d492f6e3/README.md
  - https://github.com/dorukyksl/riffle/blob/17094e888319ca775a1173cc97bfac59d492f6e3/Sources/Riffle/Platform/PrivateAPI.swift
  - https://github.com/dorukyksl/riffle/blob/main/LICENSE
  - https://github.com/dorukyksl/riffle/releases/tag/v1.1.1
  - https://appriffle.com/help
assets:
  - path: ./assets/deck.webp
    source: https://github.com/dorukyksl/riffle/blob/17094e888319ca775a1173cc97bfac59d492f6e3/docs/deck-dark.png
    credit: dorukyksl
    license: GPL-3.0
  - path: ./assets/search.webp
    source: https://github.com/dorukyksl/riffle/blob/17094e888319ca775a1173cc97bfac59d492f6e3/docs/search.png
    credit: dorukyksl
    license: GPL-3.0
  - path: ./assets/icon.png
    source: https://github.com/dorukyksl/riffle/blob/17094e888319ca775a1173cc97bfac59d492f6e3/Resources/AppIcon.icns
    credit: dorukyksl
    license: GPL-3.0; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/deck.webp
    alt: The Deck layout of Riffle with sample windows, each with its app icon, title and preview.
    source: https://github.com/dorukyksl/riffle/blob/17094e888319ca775a1173cc97bfac59d492f6e3/docs/deck-dark.png
    credit: dorukyksl
  - src: ./assets/search.webp
    alt: Riffle searching for kyoto and finding one of 13 sample windows.
    source: https://github.com/dorukyksl/riffle/blob/17094e888319ca775a1173cc97bfac59d492f6e3/docs/search.png
    credit: dorukyksl
icon: ./assets/icon.png
---

Hold Option, press Tab, and every open window is laid out with its title and a live preview. That includes windows on other desktops, in full screen, minimized or hidden. Let go of the keys to switch. If there are too many to scan, press S and type part of a title; a small typo still finds it.

Five layouts range from large cards to a compact list of titles. You can set up to nine shortcuts, each with its own apps, desktops, order and layout. The key above Tab narrows the list to the app in front. Single letters close, minimize or quit the selected window or app while the panel stays open.

AltTab, also in this catalog, switches windows on macOS 12 and later and has been around since 2018. It keeps window search and the icon and title layouts for its paid Pro version, while Riffle has no paid version. Riffle is much younger, with a repository that dates from October 2026. It only switches windows and doesn't tile or move them.

The Accessibility permission is required. Screen Recording is optional and only draws the previews, so without it you see app icons. Riffle uses private macOS calls, and a feature switches itself off if an update removes the one it needs.

It needs macOS 26 or later, on Apple silicon or Intel. The developer says the download is signed and notarized. A daily update check is its only connection, and you can turn it off.
