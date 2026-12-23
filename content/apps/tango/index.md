---
name: "Tango"
summary: "Builds interactive app prototypes from a graph of patches, with a live preview on the Mac or an iPhone."
category: "Design"
tags:
  - prototyping
  - ui-design
  - animation
  - ios
  - mcp
repository: https://github.com/heyadam/tango
website: https://github.com/heyadam/tango
license: "MIT"
licenseUrl: https://github.com/heyadam/tango/blob/main/LICENSE
download: https://github.com/heyadam/tango/releases/latest
macos: "27"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/heyadam/tango
  - https://github.com/heyadam/tango/blob/main/LICENSE
  - https://github.com/heyadam/tango/releases/tag/v0.6
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/heyadam/tango/releases/download/v0.6/Tango-0.6.dmg
    credit: Tango contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tango is for working out how a screen should move before anyone writes the app. You place views, then connect them to gestures, springs and state with cables, and a Viewer plays the result while you edit.

Every view is a patch in the graph, next to the patches that give it behavior. A tap can feed a state, the state a spring, and the spring the size and position of a card. Change one value and the motion changes with it.

- Patches also cover network requests, WebSockets, video, Metal shaders and 3D scenes.
- An iOS design library is included for offline use, and you can add your own from disk or GitHub.
- Thirteen example files show patterns such as a sticky header, pinch to zoom and a card that opens.

AI is optional. You can use an API key, a Claude or Codex sign-in, or a model running on your Mac. Coding agents can also edit the open document through a local MCP server.

A prototype can be mirrored to an iPhone, but that needs a companion player which you build yourself from the source in Xcode.

The system requirement is steep: version 0.6 needs macOS 27 and a Mac with Apple silicon. The build is signed, notarized and updates itself. As a version below 1.0, expect the file format and features to keep changing.
