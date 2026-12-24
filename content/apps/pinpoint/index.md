---
name: "Pinpoint"
summary: "Menu bar screenshot tool that adds numbered markers and copies an annotated image with a prompt for AI agents."
category: "Productivity"
tags:
  - screenshots
  - annotation
  - coding-agents
  - menu-bar
repository: "https://github.com/croustibat/Pinpoint"
website: "https://pinpoint-ashy.vercel.app"
license: "MIT"
licenseUrl: "https://github.com/croustibat/Pinpoint/blob/main/LICENSE"
download: "https://github.com/croustibat/Pinpoint/releases"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/croustibat/Pinpoint"
  - "https://github.com/croustibat/Pinpoint/blob/main/LICENSE"
  - "https://github.com/croustibat/Pinpoint/releases/tag/v0.7.3"
  - "https://pinpoint-ashy.vercel.app"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/croustibat/Pinpoint/main/Pinpoint/Assets.xcassets/AppIcon.appiconset/icon_1024.png"
    credit: "Baptiste Bouillot"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Command-Shift-1 to dim the screen, drag a rectangle, and press Return to confirm before placing numbered markers on the shot. Hold Space while selecting to capture a single window, or press Option-Shift-A to annotate an image from your clipboard.

Copy your work to get an annotated PNG plus Markdown or JSON with each marker's coordinates and note. Pinpoint also writes those files to a fixed folder in Application Support so coding agents can read them from disk.

- Redact secrets with Command-4 to black them out and strip them from exported text and accessibility data; Command-5 blurs an area instead.
- Pull text under each marker with on-device Vision OCR, and optionally include macOS accessibility roles, labels, and container paths.
- Embed the legend and instructions in the PNG for chat tools that drop clipboard text, or apply Bug, Review, or Implement presets.
- Review older screenshots in the Shelf, or trigger captures from agents through the bundled CLI, MCP server, and URL scheme.

Pinpoint requires macOS 15 or later on Apple silicon or Intel and is notarized. Screen Recording permission is mandatory for captures; Accessibility is optional and only adds element metadata. The developer states that captures, OCR, and accessibility reads stay on your Mac, and the handoff archive retains only the 10 most recent captures.
