---
name: "App Reviews"
summary: "Notifies you from the status bar when new user reviews arrive for your iPhone apps."
category: "Developer tools"
tags:
  - menu-bar
  - developer-utilities
  - notifications
maintenance: unmaintained
maintenanceNote: "No commits since January 2016 and no release since June 2015, as of 2026-11-06."
repository: "https://github.com/knutigro/AppReviews"
website: "https://knutigro.github.io/apps/app-reviews/"
license: "GPL-3.0"
licenseUrl: "https://github.com/knutigro/AppReviews/blob/develop/LICENSE"
download: "https://github.com/knutigro/AppReviews/releases/latest"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/knutigro/AppReviews"
  - "https://github.com/knutigro/AppReviews/blob/develop/LICENSE"
  - "https://github.com/knutigro/AppReviews/releases/latest"
  - "https://knutigro.github.io/apps/app-reviews/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/knutigro/AppReviews/releases/download/0.0.32/App_Reviews.zip"
    credit: "Knut Inge Grosland (App Reviews)"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Check incoming user reviews for your iPhone apps right from the Mac status bar. The app watches for new reviews and alerts you as they arrive. You can resize the review window to fit your screen and move through entries with keyboard shortcuts. The latest update also added a new icon and fixed a resizing bug inside review cells.

The release is a zip archive signed with a Developer ID but not notarized, so macOS may block first launch, and its source tree still includes Crashlytics and Fabric. Written in Swift, the app is open source under the GPL-3.0 license.

Expect no further maintenance. The repository is not archived, but it has had no commits since January 2016, and the last tagged release dates from June 2015. Because it targets Mac OS X from that era, test compatibility before relying on it for daily release monitoring.
