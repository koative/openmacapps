---
name: "Cam"
summary: "Browses the web in a Liquid Glass window tinted by the page, with ad blocking and an optional on-device AI helper."
category: "Internet"
tags:
  - browser
  - privacy
  - local-ai
  - vertical-tabs
  - workspaces
alternativeTo: ["google-chrome", "arc"]
repository: "https://github.com/cam-browser/cam-browser"
website: "https://cam-browser.github.io"
license: "MPL-2.0"
licenseUrl: "https://github.com/cam-browser/cam-browser/blob/main/LICENSE"
download: "https://github.com/cam-browser/cam-browser/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-16"
verified: "2026-12-17"
sources:
  - "https://github.com/cam-browser/cam-browser"
  - "https://github.com/cam-browser/cam-browser/blob/main/LICENSE"
  - "https://github.com/cam-browser/cam-browser/releases/tag/v0.2.3"
  - "https://cam-browser.github.io"
  - "https://github.com/cam-browser/cam-browser/blob/main/PRIVACY.md"
screenshots:
  - src: ./assets/start-page.png
    alt: The Cam start page, a clear glass card with favourites over the desktop picture.
    source: https://github.com/cam-browser/cam-browser/blob/main/docs/start-page.png
    credit: Cam contributors
  - src: ./assets/sidebar.png
    alt: Cam with tabs in a vertical sidebar, the glass tinted blue by the page.
    source: https://github.com/cam-browser/cam-browser/blob/main/docs/sidebar.png
    credit: Cam contributors
  - src: ./assets/topbar.png
    alt: Cam with tabs across the top bar, the glass tinted orange by the page.
    source: https://github.com/cam-browser/cam-browser/blob/main/docs/topbar.png
    credit: Cam contributors
assets:
  - path: ./assets/icon.png
    source: https://github.com/cam-browser/cam-browser/blob/main/icon/AppIcon-1024.png
    credit: Cam contributors
    license: MPL-2.0; upstream app icon, trademarks retained
  - path: ./assets/start-page.png
    source: https://github.com/cam-browser/cam-browser/blob/main/docs/start-page.png
    credit: Cam contributors
    license: MPL-2.0
  - path: ./assets/sidebar.png
    source: https://github.com/cam-browser/cam-browser/blob/main/docs/sidebar.png
    credit: Cam contributors
    license: MPL-2.0
  - path: ./assets/topbar.png
    source: https://github.com/cam-browser/cam-browser/blob/main/docs/topbar.png
    credit: Cam contributors
    license: MPL-2.0
icon: ./assets/icon.png
---

Open a page in Cam and the window around it turns to Liquid Glass, tinted by the colour of the page you are reading. A slider moves the glass from frosted to fully clear. Tabs sit in a sidebar or in a bar across the top.

Cam is written in Swift and draws pages with the WebKit engine that ships with macOS. It does not bundle Chromium or Electron, and the app is about 3.8 MB. The name is Turkish for glass.

Privacy features are on from the start:

- A content blocker stops common ad and tracker hosts.
- Cookie banners are rejected automatically, never accepted.
- Tracking parameters are removed from links, and pages receive the Global Privacy Control signal.
- Saved passwords sit in an encrypted vault, and Cam asks for Touch ID before it fills one.
- Tabs you have not looked at for a while go to sleep and release their memory.

Spark, the built-in AI helper, is optional and free. By default it uses Apple Intelligence on the Mac, so questions about the page stay on the device. You can point it at Claude, an OpenAI-compatible service or a local model instead. Bookmarks and history import from Safari, Chrome, Arc, Brave, Edge, Vivaldi and Firefox.

Unlike Chrome, Cam has no account sync, and the developer says it sends no telemetry. Like Arc, it keeps tabs in spaces with pinned tabs and folders, and it adds Split View and Peek.

Cam needs macOS 26 or later on an Apple silicon Mac. The download is not notarized, so the first launch is blocked: open System Settings, go to Privacy & Security and choose Open Anyway. Some Chrome extensions do not work, and there is no tab sync with iPhone. It is an early release: version 0.2.3 has no warning list for phishing sites and no independent security audit. An optional agent-control port on 127.0.0.1, off by default, lets local programs that read its token drive your tabs. Updates are manual; the in-app route runs an install script that checks a checksum from the same release but not a signature.
