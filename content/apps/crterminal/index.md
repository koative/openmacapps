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
arch: apple-silicon
macos: "26"
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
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

When you keep dozens of shell sessions open, a horizontal tab bar gets cramped fast. CRTerminal (also called crterm) puts sessions in a vertical tab rail with live titles, previews, and bell badges, rendered on Metal with CoreText glyph shaping.

As a replacement for Terminal, it lets you jump across sessions with ⌘K or search command history with ⌘⇧K and ⌘⌥K. Shell integration for zsh loads automatically, and every app shortcut can be rebound in Settings.

- Splits and tear-off windows: split right with ⌘D or down with ⌘⇧D, close panes with ⌘W, or drag a session into its own window.
- Navigation and links: step with ⌘⇧] and ⌘⇧[ or jump with ⌘1 to ⌘9, ⌥-click to move the cursor, and ⌘-click paths or URLs.
- Finder integration: drop a folder on the Dock icon to open a shell there, or drop a script to run it and keep its exit status visible.
- Appearance: Auto theme follows macOS light and dark schedules, alongside optional CRT mode and Degauss.

CRTerminal requires macOS 26 (Tahoe) or later on Apple silicon. Releases are signed, notarized, and update in place through Sparkle, or you can install via Homebrew. When a program inside crterm needs the microphone, such as Claude Code's `/voice`, macOS asks once, and that answer covers all programs you run there. The developer says crterm itself records nothing.
