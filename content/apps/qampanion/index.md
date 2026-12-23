---
name: "Qampanion"
summary: "Records and runs regression tests for iOS, Android and Mac apps by comparing what appears on the screen."
category: "Developer tools"
tags:
  - testing
  - ios
  - android
  - automation
  - screenshots
  - mcp
  - simulators
repository: "https://github.com/qampanion/qampanion"
website: "https://qampanion.com"
license: "GPL-3.0-only"
licenseUrl: "https://github.com/qampanion/qampanion/blob/main/LICENSE"
download: "https://github.com/qampanion/qampanion/releases/latest"
macos: "26"
arch: both
notarized: true
freeDownload: true
homebrew: "qampanion/tap/qampanion"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/qampanion/qampanion"
  - "https://github.com/qampanion/qampanion/blob/main/LICENSE"
  - "https://github.com/qampanion/qampanion/releases/tag/v0.0.81"
  - "https://qampanion.com"
  - "https://github.com/qampanion/qampanion/blob/main/TRADEMARKS.md"
  - "https://qampanion.com/docs/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/qampanion/qampanion/blob/main/Qampanion/Resources/Assets.xcassets/AppIcon.appiconset/512-mac.png
    credit: Qampanion
    license: Qampanion icon, all rights reserved; not covered by the GPL-3.0-only code license
icon: ./assets/icon.png
---

Import an `.app` or `.apk` into Qampanion, list the steps a user would take, and it repeats them on a simulator, an emulator or a real device. Before each step it can compare the screen with a picture you approved earlier.

You build tests in a visual editor, without writing code for ordinary steps. An action can tap, press, swipe, type, wait or check that something is visible, either at a point on the screen or on an element found by its text or ID. Script and network request steps cover the rest. Thresholds and excluded areas stop a clock or an advert from failing a comparison.

A full run removes the old build, installs the new one and plays every step. Test plans group several cases, and the reports stay on your Mac.

- A command-line tool runs the same projects, for example from a build script.
- An MCP server lets a coding agent write and run tests.
- Self-healing asks an AI model to repair a failed step. It is off by default, needs your own OpenAI-compatible API, and sends that step's data to it.

Testing a Mac app works differently. Qampanion takes over your pointer and keyboard while the test runs, and needs the Screen Recording and Accessibility permissions.

iOS and Android tests require extra tools, which the app can install. The documentation asks for an Apple silicon Mac, although the app itself is a universal build. Version 0.0.81 needs macOS 26 or later and is notarized by Apple. The name and icon are outside the GPL license.
