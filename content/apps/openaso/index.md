---
name: "OpenASO"
summary: "Tracks App Store keyword rankings, competitor results, ratings and reviews for the apps you monitor."
category: "Productivity"
tags:
  - monitoring
  - data-analysis
  - mcp
repository: "https://github.com/hubab1/OpenASO"
website: "https://openaso.thirdtechapps.com/"
license: "MIT"
licenseUrl: "https://github.com/hubab1/OpenASO/blob/main/LICENSE"
download: "https://github.com/hubab1/OpenASO/releases"
macos: "15"
arch: both
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/hubab1/OpenASO"
  - "https://github.com/hubab1/OpenASO/blob/main/LICENSE"
  - "https://github.com/hubab1/OpenASO/releases"
  - "https://openaso.thirdtechapps.com/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/hubab1/OpenASO/releases/download/v0.4.6/OpenASO-0.4.6.dmg"
    credit: "OpenASO contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Monitor an app across App Store storefronts by recording keyword rankings, inspecting competing results, and following ratings and reviews over time. You can import keyword lists, run manual or daily refreshes, stop a manual refresh without losing saved results, and export keywords, history, and ratings as CSV.

Built-in MCP tools let AI agents run keyword discovery, audit metadata targeting, compare drafts against character limits, and save local release baselines. None of those tools publish changes to the App Store. OpenASO requires macOS 15.0 or later. Building from source needs Xcode 17 or later with Swift 6.2. The build is notarized, so macOS opens it normally.

App, keyword, rating, and review data stay on your Mac in SwiftData, and the app queries public App Store endpoints. Apple Ads API and App Store Connect credentials are optional overall and only needed for private account-backed popularity and metadata features. An optional Web Access mode signs in through an in-app WebKit window or a pasted browser cookie header. Anonymous usage analytics are on by default. You can turn off anonymous usage analytics in Settings. The developer says the analytics exclude identifying details, apps, keywords, reviews, credentials, search text, and countries.
