---
name: "Veil"
summary: "Freezes the whole screen over, except the one or two apps you are working in."
category: "Productivity"
tags:
  - focus
  - distraction-free
  - menu-bar
  - keyboard-shortcuts
repository: "https://github.com/Yvsleyen00941/Veil"
website: "https://yorben.me/veil/"
license: "MIT"
licenseUrl: "https://github.com/Yvsleyen00941/Veil/blob/main/LICENSE"
download: "https://github.com/Yvsleyen00941/Veil/releases/latest"
macos: "26"
arch: both
notarized: false
homebrew: "yvsleyen00941/tap/veil"
freeDownload: true
featured: false
added: "2026-12-02"
verified: "2026-12-02"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Yvsleyen00941/Veil"
  - "https://github.com/Yvsleyen00941/Veil/blob/main/LICENSE"
  - "https://github.com/Yvsleyen00941/Veil/releases"
  - "https://yorben.me/veil/"
  - "https://github.com/Yvsleyen00941/homebrew-tap/blob/main/Casks/veil.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Yvsleyen00941/Veil/blob/main/Veil/Assets.xcassets/AppIcon.appiconset/icon_256x256@1x.png
    credit: Yorben Vander Sleyen
    license: MIT; upstream app icon, trademarks retained
---

Press ⌥Space and Veil freezes the screen: ice grows in from the edges and covers everything except the app you were working in. The ice is made from your blurred wallpaper, so frozen windows, Dock icons and widgets do not show through it.

A small menu at the top of the screen then offers a second app, open ones first, followed by apps you usually use with the first. Pick one by clicking it or pressing 1 to 4. Two is the limit, and no setting raises it. When you click a frozen window or ⌘-Tab to a third app, that app stays frozen and the menu asks which of your two it should replace. Esc keeps the pair you have.

Every window of a clear app stays clear, so two documents in Preview are both readable. Veil never moves or resizes a window; drag a clear one and its opening in the ice follows. The menu bar and the Dock freeze too, and each thaws when you push the pointer against its edge of the screen. Press ⌥Space again to melt the ice. If another app already owns that shortcut, Veil uses ⌃⌥Space.

It asks for neither Accessibility nor Screen Recording access. The developer says it has no network access and no tracking. The frost comes from Rime, the same developer's PDF reader, which keeps a single page clear instead.

Veil needs macOS 26 or later on Apple silicon or Intel. Version 0.1.0 is ad-hoc signed and not notarized, so the first launch needs Open Anyway in System Settings under Privacy & Security. There is no settings window yet, so the shortcut cannot be changed.
