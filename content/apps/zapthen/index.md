---
name: "Zapthen"
summary: "Shows actions above selected text, keeps a clipboard history and opens a launcher panel when you hold the right mouse button."
category: "Productivity"
tags:
  - menu-bar
  - clipboard
  - launcher
  - translation
  - breaks
  - mcp
alternativeTo:
  - popclip
repository: "https://github.com/depthsky2016/zapthen"
website: "https://zapthen.com"
license: "MIT"
licenseUrl: "https://github.com/depthsky2016/zapthen/blob/main/LICENSE"
download: "https://github.com/depthsky2016/zapthen/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "gatheon-apps/tap/zapthen"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/depthsky2016/zapthen"
  - "https://github.com/depthsky2016/zapthen/blob/main/LICENSE"
  - "https://github.com/depthsky2016/zapthen/blob/main/TRADEMARK.md"
  - "https://github.com/depthsky2016/zapthen/releases/tag/v0.70.7"
  - "https://zapthen.com"
  - "https://github.com/gatheon-apps/homebrew-tap/blob/main/Casks/zapthen.rb"
  - "https://www.popclip.app/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/depthsky2016/zapthen/blob/main/App/Assets.xcassets/AppIcon.appiconset/icon_256x256@1x.png
    credit: Gatheon
    license: Trademark of Gatheon; not covered by the MIT code license
icon: ./assets/icon.png
---

Zapthen puts small tools where your pointer already is. Select text in any app and a bar appears above it, with the action it judges most likely first: Translate for foreign text, for example. Hold the right mouse button for a third of a second, or press Option-Space, and a panel opens next to the pointer to find apps, do arithmetic or jump to a System Settings pane. Like PopClip, it puts a bar of actions above selected text, and Zapthen also folds a clipboard history, a launcher and break reminders into the same app.

Other parts cover jobs that usually take separate apps:

- a searchable history of copied text, links and images, with recent items pasted into any field;
- on-device translation through the system translator, plus dictionary lookup;
- a menu bar control that hides other icons behind one button, on macOS 27;
- reminders to stand up, drink water and rest your eyes, which stay quiet during meetings and videos.

Small tools come as packs of one JavaScript file each, and AI actions use a service you configure. A bundled MCP helper lets Claude Code or Claude Desktop search your clipboard history. The developer says text leaves the Mac only for actions that need the network, and the official build sends anonymous usage events, which Settings can turn off.

The interface comes in eight languages, including English, Chinese, Japanese, Korean, German, French and Spanish. Zapthen needs macOS 26 or later, and version 0.70.7 contains an Apple silicon build. It is notarized and updates itself. The name and icon are trademarks outside the MIT license.
