---
name: "DingCode"
summary: "Pins a note to anything on screen and copies its position, text and source line for a coding agent."
category: "Developer tools"
tags:
  - coding-agents
  - annotation
  - ocr
  - mcp
  - menu-bar
  - cross-platform
repository: https://github.com/hoverwr-bit/DingCode
website: https://dingcode.dingkit.dev
license: "MIT"
licenseUrl: https://github.com/hoverwr-bit/DingCode/blob/main/LICENSE
download: https://github.com/hoverwr-bit/DingCode/releases/latest
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: hoverwr-bit/tap/dingcode
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/hoverwr-bit/DingCode
  - https://github.com/hoverwr-bit/DingCode/blob/main/LICENSE
  - https://github.com/hoverwr-bit/DingCode/releases/tag/v0.1.4
  - https://dingcode.dingkit.dev
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/7f/1d/8e/7f1d8e87-39fa-43f8-f9bf-6a20b7a575ed/AppIcon-0-0-85-220-0-5-0-2x.png/512x512bb.png
    credit: 刚 王 (DingCode)
    license: Official App Store icon; trademarks retained by the developer, not covered by the MIT code license
icon: ./assets/icon.png
---

DingCode helps you tell a coding agent which button you mean. Press Option-Command-A, click the element, type what is wrong, and the app copies a short prompt that you can paste into any agent.

The prompt holds the click position, the window title and the text around it, read on your Mac. For a web page in development it can add the CSS selector, along with the file and line of a React, Vue or Svelte component. It also tells the agent to keep the change small and to treat text from the screen as data.

- Pins can be marked as a bug, a change or a question.
- They work in browsers, design tools and ordinary Mac apps.
- Screenshots are left out unless you turn them on.
- An MCP server lets agents such as Claude Code or Cursor fetch the list of pins and tick off the finished ones.

The repository and its Mac download are the free Community edition. Drawing arrows and boxes, checking or rolling back what the agent changed, voice notes and team features belong to separate paid editions that are closed source.

DingCode needs the Screen Recording permission to read what is under the pointer. It has no telemetry, and Windows and Linux versions exist.

The Mac app in release 0.1.4 reports itself as 0.1.3. It needs Apple silicon and macOS 14, and carries a developer signature but no notarization, so macOS blocks the first launch until you allow it. The Mac App Store has a copy as well.
