---
name: "Home Assistant"
summary: "The official Home Assistant companion app for Mac, with your dashboards, notifications and Mac sensors."
category: "Utilities"
tags: ["smart-home", "home-assistant", "notifications"]
repository: "https://github.com/home-assistant/iOS"
website: "https://companion.home-assistant.io"
license: "Apache-2.0"
licenseUrl: "https://github.com/home-assistant/iOS/blob/main/LICENSE.md"
download: "https://apps.apple.com/us/app/home-assistant/id1099568401"
macos: "13.3"
homebrew: "home-assistant"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/home-assistant/iOS", "https://github.com/home-assistant/iOS/blob/main/LICENSE.md", "https://apps.apple.com/us/app/home-assistant/id1099568401", "https://github.com/home-assistant/iOS/releases", "https://companion.home-assistant.io/docs/getting_started/", "https://companion.home-assistant.io/docs/core/sensors"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/home-assistant/iOS/blob/main/Sources/App/Resources/Assets.xcassets/AppIcon.appiconset/1024-mac.png", "credit": "Home Assistant", "license": "Apache-2.0 code license; Home Assistant name and logo are trademarks, rights retained"}]
---

Connect your Mac to a Home Assistant server to view your dashboards, run widget actions, and chat with Assist as responses stream in. Built from the shared Apple platforms repository, the app receives notifications and reports Mac sensors such as Focus status and available storage back to your server. A calendar widget displays events, and the disconnected screen has a redesigned server picker.

The app requires macOS 13.3 or later and depends on a Home Assistant server to function. If you use Home Assistant Cloud, it is now called Home Assistant Link.

You can get the app from the App Store or download `home-assistant-mac.zip` from GitHub releases; Mac Developer ID builds are also attached to every `master` build. The repository is licensed under Apache-2.0. Building from source requires Xcode 27.0 or later, Ruby with Bundler, Swift Package Manager, and your own Apple Developer team ID for entitlements.
