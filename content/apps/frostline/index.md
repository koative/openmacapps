---
name: "Frostline"
summary: "Lets snow pile up on top of your open windows and sends a small red snowplow along each one to push it off."
category: "Utilities"
tags:
  - menu-bar
  - snow
  - christmas
  - desktop
  - folder-icons
  - cross-platform
repository: "https://github.com/Yvsleyen00941/Frostline"
website: "https://yorben.me/frostline/"
license: "MIT"
licenseUrl: "https://github.com/Yvsleyen00941/Frostline/blob/main/LICENSE"
download: "https://github.com/Yvsleyen00941/Frostline/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
homebrew: "yvsleyen00941/tap/frostline"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
icon: "./assets/icon.png"
screenshots:
  - src: ./assets/screenshot.png
    alt: "A desktop after a blizzard, with snow on every window, deep drifts along the bottom and four red snowplows pushing the snow off."
    source: https://github.com/Yvsleyen00941/Frostline/blob/main/docs/plows.webp
    credit: Yorben Vander Sleyen
sources:
  - "https://github.com/Yvsleyen00941/Frostline"
  - "https://github.com/Yvsleyen00941/Frostline/blob/main/LICENSE"
  - "https://github.com/Yvsleyen00941/Frostline/releases"
  - "https://yorben.me/frostline/"
  - "https://github.com/Yvsleyen00941/homebrew-tap/blob/main/Casks/frostline.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Yvsleyen00941/Frostline/blob/main/build/icon.png
    credit: Yorben Vander Sleyen
    license: MIT; upstream app icon, trademarks retained
  - path: ./assets/screenshot.png
    source: https://github.com/Yvsleyen00941/Frostline/blob/main/docs/plows.webp
    credit: Yorben Vander Sleyen
    license: MIT
---

Snow falls across your desktop and settles on the top edge of every open window. The drifts grow deeper over time and hang over the front edge. Snow on a window that sits behind another one stays hidden behind it.

The panel behind the snowflake in the menu bar holds the controls:

- Send the plow sends a small red snowplow along each ledge, and it pushes the snow over the end of the window.
- Bury my desktop starts a 20-second blizzard that piles drifts along the bottom of the screen.
- Clear melts the snow, and Snooze pauses it for 15 minutes, an hour or until the next day.
- Sliders set the snowfall, how fast it piles up, the wind and how often the plow comes, from every 15 minutes to every 3 hours.

You can swipe the pointer through a drift to knock it off. A window you fling sheds its snow. The Folders tab gives a folder one of eight winter icons, such as gift wrap or gingerbread, and one click restores the original icon.

Frostline is built with Electron and draws everything with WebGL2, in one transparent layer per display that lets clicks through. It reads the position and size of open windows, not their contents, so it asks for neither Screen Recording nor Accessibility access. The developer says it makes no network requests.

Version 0.1.0 needs macOS 12 or later and comes as separate DMGs for Apple silicon and Intel. Both are ad-hoc signed and not notarized, so the first launch needs Open Anyway in System Settings under Privacy & Security. The same release has a Windows installer and a portable Windows build.
