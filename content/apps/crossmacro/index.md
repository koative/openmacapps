---
name: CrossMacro
summary: "Records mouse and keyboard actions for replay through hotkeys, schedules, window triggers, or text expansion."
category: Productivity
tags:
  - automation
  - mouse
  - keyboard
  - snippets
  - cross-platform
alternativeTo:
  - keyboard-maestro
  - tinytask
repository: https://github.com/alper-han/CrossMacro
website: https://alper-han.github.io/CrossMacro/
license: GPL-3.0-only
licenseUrl: https://github.com/alper-han/CrossMacro/blob/dev/LICENSE
download: https://github.com/alper-han/CrossMacro/releases
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/alper-han/CrossMacro
  - https://github.com/alper-han/CrossMacro/blob/dev/LICENSE
  - https://github.com/alper-han/CrossMacro/releases
  - https://github.com/alper-han/CrossMacro/blob/dev/docs/macos.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/alper-han/CrossMacro/dev/src/CrossMacro.UI/Assets/mouse-icon.png
    credit: CrossMacro contributors
    license: GPL-3.0-only repository asset; project name and icon retained by the project
---

Press F8 to record mouse clicks, movements, scrolling, and keystrokes, then press F9 to replay them and F10 to pause or resume. All three default hotkeys can be changed in Settings. CrossMacro saves recordings as `.macro` files you can edit visually, reordering steps or adding variables, loops, conditions, clipboard actions, and waits for colors, images, or windows.

The macOS DMGs are unsigned and not notarized, so you have to follow the setup guide for Gatekeeper and privacy permissions before recording or replaying. CrossMacro needs macOS 14 or later and ships separate Apple silicon and Intel downloads. Automation also requires an active desktop session rather than a display-less server.

You can trigger macros from global keyboard or mouse shortcuts, schedules set to run once, at intervals, daily, or weekly, or rules that match the focused window. Text expansion turns short abbreviations into saved text or runs a macro. Named profiles keep separate macro libraries, shortcuts, schedules, triggers, expansions, and settings apart.

A CLI with structured JSON output and a local MCP server share the same automation engine. Because MCP lets trusted local agents perform real desktop actions, start in restricted mode and review permissions first. As a GPL-3.0-only alternative to Keyboard Maestro, CrossMacro also runs on Linux and Windows.
