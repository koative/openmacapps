---
name: "Tether"
summary: "Mirrors and controls iOS simulators, iPhones, Android devices and emulators, by hand or by a coding agent."
category: "Developer tools"
tags:
  - ios
  - android
  - simulators
  - screen-mirroring
  - testing
  - mcp
  - coding-agents
alternativeTo:
  - vysor
repository: "https://github.com/ldakhoa/tether"
website: "https://tethercli.space/"
license: "GPL-3.0"
licenseUrl: "https://github.com/ldakhoa/tether/blob/main/LICENSE"
download: "https://github.com/ldakhoa/tether/releases/latest"
freeDownload: true
macos: "26"
arch: apple-silicon
notarized: true
homebrew: "ldakhoa/tether/tether"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/ldakhoa/tether"
  - "https://github.com/ldakhoa/tether/blob/main/LICENSE"
  - "https://github.com/ldakhoa/tether/releases/tag/v0.7.0"
  - "https://github.com/ldakhoa/tether/blob/main/docs/devices.md"
  - "https://tethercli.space/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/ldakhoa/tether/releases/download/v0.7.0/Tether-0.7.0.dmg"
    credit: "Khoa Le"
    license: "GPL-3.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Pick a simulator, an emulator or a connected phone in the sidebar and its screen appears in the window. You click, swipe and type in the mirror, and requests, logs and crashes show up beside it while you reproduce a problem.

Tether is built for app developers who share the device with a coding agent. Turn on its MCP server and Claude Code, Codex or Cursor can read the screen, tap by label, take screenshots and follow network traffic. Each tool call is listed in a tab, you can take over at any point, and by default Tether asks before an agent installs an app or deletes a simulator. You can also pin a note to a button and send the marked screenshot to the agent.

What works depends on the device. Simulators can fake a Face ID scan or a push notification. Android emulators can save a snapshot, slow the network or simulate a call. Real iPhones can be mirrored and controlled, but their live logs are not available.

Vysor also mirrors Android phones and iPhones. It stops at the screen and input, whereas Tether adds simulators, debugging and scripts. A command-line tool repeats a test in CI, and a part called Fleet shares the devices attached to several Macs.

Simulators, builds and iPhone control need Xcode, and a real iPhone needs Developer Mode. Android needs Google's platform tools and USB debugging. The first time an agent types on a simulator, Tether switches off password AutoFill there.

The app is notarized and runs on Apple silicon with macOS 26 or later.
