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

Open your Home Assistant dashboards in their own Mac window and control your home without a browser tab. The app receives the notifications your automations send, and you can chat with the Assist voice assistant.

It also works in the other direction. The app can report details about the Mac back to your server as sensors, such as the active network connection, the free storage or whether a Focus mode is on. An automation can react to them, for example by dimming the lights when you start a Focus. Not every sensor is enabled at the start.

There are widgets that run actions, and a customizable toolbar to which you can add buttons for your own entities.

You need a Home Assistant server of your own, because the app does nothing by itself. It requires macOS 13.3 or later.

The app is free on the Mac App Store. Matching builds are attached to the GitHub releases, and there is a `home-assistant` Homebrew cask. It is built from the same Apache-2.0 project as the iPhone and iPad apps.
