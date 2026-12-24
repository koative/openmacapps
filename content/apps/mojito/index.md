---
name: "Mojito"
summary: "Types :emoji:, ::symbol::, or :::gif::: shortcodes in most macOS apps to insert emoji, symbols, and GIFs."
category: "Productivity"
tags:
  - keyboard
  - keyboard-shortcuts
  - messaging
repository: "https://github.com/wr/mojito"
website: "https://mojito.wells.ee"
license: "AGPL-3.0"
licenseUrl: "https://github.com/wr/mojito/blob/main/LICENSE"
download: "https://github.com/wr/mojito/releases/latest"
macos: "14"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/wr/mojito"
  - "https://github.com/wr/mojito/blob/main/LICENSE"
  - "https://github.com/wr/mojito/releases/tag/v1.10.1"
  - "https://mojito.wells.ee"
assets:
  - path: ./assets/icon.png
    source: https://github.com/wr/mojito/releases/download/v1.10.1/Mojito.dmg
    credit: Mojito contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Typing a colon and a short name brings up a picker for emoji, symbols, or GIFs right where your cursor sits. One colon searches Slack and GitHub emoji shortcodes, two colons find symbols like arrows and currency signs, and three colons search GIFs from KLIPY. Type `:?` for your favorite and most-used emoji. Arrow keys move through matches, Return or Tab inserts, and Esc dismisses. You can also set a default skin tone, add custom aliases, and convert emoticons like `:D`, `<3`, or `->`.

Mojito skips apps that already handle their own shortcodes, including Slack, Discord, Notion, and GitHub. It also stays out of terminals and code editors by default. You can change that exclusion list in Settings.

It requires macOS 14 or later and can be installed via Homebrew with `brew install --cask wr/tap/mojito`. On first launch, Mojito guides you through granting Accessibility and Input Monitoring permissions. From then on, it updates itself.

The developer says keystrokes stay on your Mac, are never logged or uploaded, and password fields are ignored. Typing `:::` sends only your search words and country to KLIPY. Mojito also sends a small anonymous daily ping, plus usage counts you can disable in Settings, and publishes the dataset publicly. The app is free and open source under AGPL-3.0.
