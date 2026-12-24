---
name: "PinTerm"
summary: "Keeps small floating terminal windows on top that run a real shell through Ghostty from the menu bar."
category: "Developer tools"
tags:
  - terminal
  - menu-bar
  - widgets
  - ghostty
repository: "https://github.com/taotao7/PinTerm"
website: "https://github.com/taotao7/PinTerm"
license: "MIT"
licenseUrl: "https://github.com/taotao7/PinTerm/blob/main/LICENSE"
download: "https://github.com/taotao7/PinTerm/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/taotao7/PinTerm"
  - "https://github.com/taotao7/PinTerm/blob/main/LICENSE"
  - "https://github.com/taotao7/PinTerm/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/taotao7/PinTerm/releases/download/v0.4.2/PinTerm-0.4.2-macos-arm64.zip
    credit: PinTerm contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Keep a live shell, log stream, or dev server floating over other apps inside borderless windows managed from the menu bar. Each window runs its own pseudo-terminal using Ghostty's libghostty engine with no Dock icon.

By default, PinTerm inherits your local Ghostty configuration and switches light or dark themes with macOS appearance. You can override the config globally or per window. It also skips tmux commands in Ghostty config files by default, though not in shell scripts or explicit window commands.

- Create custom windows with Command-N or launch presets for btop, htop, and cal; those tools must already be installed.
- Hold Command-Shift and drag inside a terminal to move it, or drag any edge or corner without modifiers to resize.
- Adjust always-on-top state, font size (8 to 48), and background opacity per window, or set corner radius (0 to 48 points) globally in Settings, without restarting sessions.
- Update a window's directory, command, or Ghostty config later; PinTerm checks the paths and confirms before restarting it.

PinTerm requires Apple silicon and macOS 13 or later, with App Sandbox disabled for local shells. Releases are ad-hoc signed and not notarized, so first launch may need approval in System Settings. When restoration on launch is enabled, restarting reopens saved windows and reruns their commands without preserving processes or scrollback; detached background daemons may survive after you quit.
