---
name: "MovieCat"
summary: "Scans folders for movies and TV episodes, matches titles from file names and shows posters, ratings and summaries."
category: "Media"
tags:
  - video
  - metadata
  - files
  - cross-platform
repository: "https://github.com/FredrikBorgstrom/moviecat"
website: "https://moviecat.org"
license: "MIT"
licenseUrl: "https://github.com/FredrikBorgstrom/moviecat/blob/main/LICENSE"
download: "https://github.com/FredrikBorgstrom/moviecat/releases/latest"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/FredrikBorgstrom/moviecat"
  - "https://github.com/FredrikBorgstrom/moviecat/blob/main/LICENSE"
  - "https://github.com/FredrikBorgstrom/moviecat/releases/latest"
  - "https://moviecat.org"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/FredrikBorgstrom/moviecat/main/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_1024.png"
    credit: "Fredrik Borgström"
    license: "MIT; upstream app icon, trademarks retained"
---

Drop a folder of video files into MovieCat to browse your movies and TV shows as a poster grid with ratings, years, and summaries. It parses common release names, falls back to folder names, and groups episodes by show.

- Scans subfolders for `.mkv`, `.mp4`, `.avi`, `.mov`, `.m4v`, and `.iso` files, caching results for fast rescans.
- Searches your home folder and external drives in the direct build, leaving out home videos, tutorials, and phone clips.
- Filters movies, TV, and unrecognised files, lets you fix wrong matches, stores your 1 to 10 rating, and plays files or reveals their folder.
- Shows ratings from WokeGauge, a third-party site, in release builds.

The direct macOS zip is not signed, so first launch needs right-click then Open or `xattr -cr MovieCat.app`. The Mac App Store build is sandboxed and hides automatic drive search, requiring you to pick folders yourself. Direct downloads check a signed update feed every six hours; you can turn checks off in Settings.

No account is needed. Metadata comes from IMDb search suggestions, Cinemeta, and TVmaze. An optional free TMDB key stays in the app data folder on your Mac. Release builds send recognised title IDs to WokeGauge to look up ratings.
