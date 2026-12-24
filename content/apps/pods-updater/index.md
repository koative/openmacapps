---
name: "Pods Updater"
summary: "Mac app that lists newer or older CocoaPods releases for the versions pinned in a Podfile, so you can update them."
category: "Developer tools"
tags:
  - cocoapods
  - dependency-management
  - xcode
repository: "https://github.com/kizitonwose/PodsUpdater"
website: "https://github.com/kizitonwose/PodsUpdater"
license: "MIT"
licenseUrl: "https://github.com/kizitonwose/PodsUpdater/blob/master/LICENSE.md"
download: "https://github.com/kizitonwose/PodsUpdater/releases/latest"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "No commit since March 2019 (checked 2026-11-06)."
icon: "./assets/icon.png"
sources:
  - "https://github.com/kizitonwose/PodsUpdater"
  - "https://github.com/kizitonwose/PodsUpdater/blob/master/LICENSE.md"
  - "https://github.com/kizitonwose/PodsUpdater/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/kizitonwose/PodsUpdater/master/Pods%20Updater/Assets.xcassets/AppIcon.appiconset/icon_512%402x.png"
    credit: "Kizito Nwose"
    license: "MIT; upstream app icon, trademarks retained"
---

When you want to move a CocoaPods dependency to a specific release, Pods Updater reads your Podfile and lists available versions. Running `pod outdated` hides intermediate updates because it prints only the newest version of each pod.

- Run Find Versions after selecting a Podfile to list releases for declared pods.
- Switch between newer releases and all versions, including older ones, without a full search.
- Click the refresh button to check versions again for the current Podfile.
- Use Make Compatible to read exact installed versions from Podfile.lock and save a rewritten Podfile when yours omits versions or uses operators.
- Get a notification if a search finishes while the app is behind other windows.

Each pod must specify an exact version, such as `pod 'RxSwift', '4.1.1'`, before searches work. The local repository update warning interval is 4 hours, changed from 10 minutes. You can download the app zip from GitHub releases or build it in Xcode. The last push was in March 2019.
