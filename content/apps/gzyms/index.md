---
name: "Gzyms"
summary: "Replaces macOS banners with a status bar that queues, ranks and snoozes notifications for developers."
category: "Productivity"
tags:
  - "menu-bar"
  - "notifications"
  - "developer-utilities"
  - "system-monitoring"
  - "customization"
repository: "https://github.com/zalewskigrzegorz/gzyms"
website: "https://gzyms.dev"
license: "MIT"
licenseUrl: "https://github.com/zalewskigrzegorz/gzyms/blob/main/LICENSE"
download: "https://github.com/zalewskigrzegorz/gzyms/releases/latest"
freeDownload: true
macos: "26"
arch: "apple-silicon"
notarized: true
homebrew: "zalewskigrzegorz/tap/gzyms"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/zalewskigrzegorz/gzyms"
  - "https://github.com/zalewskigrzegorz/gzyms/releases/tag/v0.6.0"
  - "https://gzyms.dev"
  - "https://github.com/zalewskigrzegorz/gzyms/blob/main/README.md"
  - "https://github.com/zalewskigrzegorz/gzyms/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/zalewskigrzegorz/gzyms/releases/download/v0.6.0/Gzyms-0.6.0.zip", "credit": "Gzyms contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Five notifications arrive at once and Gzyms shows one. The others wait in order, and any you skip collect in a list under the app's icon. The bar sits at the top of the screen and takes over from the macOS banners.

Importance has five levels. An info message fades after six seconds, a critical one stays until you act, and the highest turns the whole screen red. Rules per app decide whether something deserves a banner, a sound or only a count.

- Snoozed items return as reminders that stay put.
- Meetings with a link hold a banner where you check camera and microphone before joining.
- GitHub pull requests, failed checks and waiting coding agents have their own spots on the bar.
- A log watcher raises a banner when a line matches.
- Small scripts in any language can add more items, and `gzyms notify` sends from Terminal.
- Control-Option-M mutes the microphone in every app.

Files can wait under the notch, and 105 themes change the look. If you use the HyprMac tiling manager, its workspaces appear on the bar as well.

The permissions are broad. Gzyms needs Full Disk Access to read other apps' notifications, and Accessibility to press their buttons and hide the originals. It has no telemetry. Alerts you miss can be forwarded to ntfy, Pushover or a webhook, which sends their text to that service.

This is an early release with rough edges. It requires an Apple silicon Mac with macOS 26, and the build is signed and notarized.
