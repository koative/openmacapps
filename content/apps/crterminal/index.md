---
name: "CRTerminal"
summary: "Terminal emulator with a vertical tab rail, search across sessions and command history, splits and an optional CRT look."
category: "Developer tools"
tags:
  - terminal
  - terminal-emulator
  - customization
alternativeTo:
  - terminal
repository: "https://github.com/mbcltd/CRTerminal"
website: "https://crterm.ai"
license: "Apache-2.0"
licenseUrl: "https://github.com/mbcltd/CRTerminal/blob/main/LICENSE"
download: "https://github.com/mbcltd/CRTerminal/releases/latest"
macos: "26"
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/mbcltd/CRTerminal"
  - "https://github.com/mbcltd/CRTerminal/blob/main/LICENSE"
  - "https://github.com/mbcltd/CRTerminal/releases"
  - "https://crterm.ai"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/mbcltd/CRTerminal/main/CRTerminal/Assets.xcassets/AppIcon.appiconset/icon_512x512-2x.png"
    credit: "Morgan Brown Consultancy Ltd"
    license: "Apache-2.0; upstream app icon (resized), trademarks retained"
---

CRTerminal (the README calls it crterm) is a terminal emulator with a vertical tab rail showing live titles and bell badges, a search palette over every session, and command history search that works with zsh shell integration. Apple's Terminal keeps its tabs across the top and has no search over all of them. Sessions can be split or torn off into their own windows, and links and paths can be opened with ⌘-click. An optional CRT mode and retro themes change the look. It is for developers who keep many sessions open and want a fast, keyboard-driven terminal. Rendering runs on Metal.

It requires macOS 26 (Tahoe) or later on Apple silicon; the README lists no Intel build. The release is signed and notarised, and it updates itself through Sparkle. The code is licensed under Apache 2.0, and the README gives no extra terms.
