---
name: "Web"
summary: "An experimental WebKit browser with a quick-lookup Glance panel and an optional local AI assistant."
category: "Internet"
tags:
  - browser
  - local-ai
  - vertical-tabs
repository: https://github.com/nuance-dev/Web
website: https://github.com/nuance-dev/Web
license: "MIT"
licenseUrl: https://github.com/nuance-dev/Web/blob/main/LICENSE
download: https://github.com/nuance-dev/Web/releases/latest
macos: "26.5"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/nuance-dev/Web
  - https://github.com/nuance-dev/Web/blob/main/LICENSE
  - https://github.com/nuance-dev/Web/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/nuance-dev/Web/releases/download/v0.1.3/Web-0.1.3-arm64.zip
    credit: "Nuanced"
    license: "MIT; icon extracted unmodified from the official 0.1.3 release bundle (Web.app/Contents/Resources/AppIcon.icns)"
---

Browse the web with WebKit, and press `⌃⌥Space` to open Glance, a quick-lookup panel in the screen corner that you can pin or turn into a tab. For distraction-free reading, `⇧⌘B` enters Focus Mode and hides the controls until you press `⌘L` for the address field. Tabs sit in a sidebar, along the top, or hidden, and `⌘K` opens a command palette for tabs and actions. Pinned tabs, private tabs, and optional session restore are included.

Press `⇧⌘A` to ask the assistant to summarize or answer questions about the active page. Page reading runs on request and excludes forms, drafts, hidden content, and private pages. You can run models locally on your Mac through MLX, or connect a provider API key or compatible custom server. Sharing pages with an external API starts off by default.

The release is a development preview for Apple silicon Macs running macOS 26.5 or later, and the GitHub archive is Developer ID signed and notarized by Apple. Small local models can make mistakes. Cloud completions, full account sign-in, and wider browser compatibility need more testing. Building from source needs Xcode with the macOS 26.5 SDK and the Metal toolchain, with ad-hoc signing available locally.
