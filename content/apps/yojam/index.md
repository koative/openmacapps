---
name: "Yojam"
summary: "A browser picker that routes each clicked link to the right browser, profile or app using your own rules."
category: "Utilities"
tags:
  - browser
  - links
  - menu-bar
  - automation
  - privacy
repository: https://github.com/fluffypony/yojam
website: https://yoj.am
license: "BSD-3-Clause"
licenseUrl: https://github.com/fluffypony/yojam/blob/main/LICENSE
download: https://github.com/fluffypony/yojam/releases
freeDownload: true
homebrew: "yojam"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/fluffypony/yojam
  - https://github.com/fluffypony/yojam/blob/main/LICENSE
  - https://github.com/fluffypony/yojam/releases
  - https://yoj.am
  - https://formulae.brew.sh/cask/yojam
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/fluffypony/yojam/main/Sources/Yojam/Resources/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Riccardo Spagni"
    license: "BSD-3-Clause (repository license); upstream project asset"
---

Click a link in Slack and Yojam sends it to the right browser, profile, or app, or shows a picker. Hold Shift until the picker appears to choose by hand.

- Match links by domain, URL prefix, regex, or source app, then send them to a browser, named profile, private window, specific display, or container.
- Strip common tracking parameters like `utm_source`, `fbclid`, and `gclid` before the target opens, except on `mailto:` links.
- Transform URLs with regex find-and-replace rules, globally or per browser.
- Receive links from Handoff, AirDrop, Finder shortcut files, the Share menu, Services, `yojam://` URLs, and browser extensions.
- Sync rules across Macs with iCloud, or edit the live JSON file at `~/Library/Application Support/Yojam/config.json`.

Yojam runs in the menu bar with no Dock icon and requires macOS 14 or later. For sign-in windows using `ASWebAuthenticationSession`, Yojam only forwards the first URL, so apps relying solely on the session callback can hang after you log in. In Firefox, keep the optional Always Route mode off because returning a link to Firefox can loop. The Chrome extension routes via toolbar, context menu, or Option+Shift+Y, and its store listing is awaiting Google review.

Yojam checks yoj.am every hour for updates via Sparkle, while Firefox users update the browser extension separately. Clipboard monitoring is optional. The privacy policy covers local URL handling, saved history, and optional network requests. Yojam is also on Homebrew, and it imports setups from Bumpr, Choosy, or Finicky on first launch.
