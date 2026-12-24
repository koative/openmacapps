---
name: "PinShell"
summary: "Pins local HTML overlays or menu bar popovers on top, with click-through mode and MCP or CLI control."
category: "Productivity"
tags:
  - overlay
  - screen-recording
  - streaming
  - html
  - menu-bar
repository: "https://github.com/niyongsheng/PinShell"
website: "https://github.com/niyongsheng/PinShell"
license: "Apache-2.0"
licenseUrl: "https://github.com/niyongsheng/PinShell/blob/main/LICENSE"
download: "https://github.com/niyongsheng/PinShell/releases"
arch: both
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/niyongsheng/PinShell"
  - "https://github.com/niyongsheng/PinShell/blob/main/LICENSE"
  - "https://github.com/niyongsheng/PinShell/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/niyongsheng/PinShell/main/Resources/PinShell.icns"
    credit: "PinShell contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Display local HTML, CSS, and JavaScript files in a floating panel across every Space, or anchor them below the menu bar icon as a popover. PinShell wraps WKWebView in a lightweight shell to keep dashboards, timers, or AI agent panels above other apps.

Press Control-Option-T to toggle click-through mode and pass mouse events underneath, or hold Command to drag a desktop overlay. Press Control-Option-C to open the console for editing templates, shortcuts, and MCP setup.

- Drive windows, evaluate JavaScript, and exchange events from agents using the MCP server and CLI over a local control socket.
- Install templates from the online library or custom HTTPS sources; only the workday calendar is bundled initially.
- Opt into system stats or macOS notifications through HTML metadata tags inside your template.
- Switch between Desktop Overlay and Menu Bar Popover modes; popovers disable click-through, Command-dragging, and resizing.

PinShell needs macOS 13 or later on Apple silicon or Intel. Releases are ad-hoc signed and not notarized, so Gatekeeper may block the installer until you allow it in System Settings or clear quarantine. Only local file URLs load, and update checks contact GitHub Releases.
