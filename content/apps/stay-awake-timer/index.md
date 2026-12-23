---
name: "Stay Awake Timer"
summary: "Keeps the Mac awake for a set time and shows the remaining minutes and seconds in the menu bar."
category: "Utilities"
tags:
  - keep-awake
  - sleep
  - timer
  - menu-bar
alternativeTo:
  - amphetamine
repository: "https://github.com/sailjkeee/stay-awake-timer"
website: "https://github.com/sailjkeee/stay-awake-timer"
license: "Apache-2.0"
licenseUrl: "https://github.com/sailjkeee/stay-awake-timer/blob/main/LICENSE"
download: "https://github.com/sailjkeee/stay-awake-timer/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/sailjkeee/stay-awake-timer"
  - "https://github.com/sailjkeee/stay-awake-timer/blob/main/LICENSE"
  - "https://github.com/sailjkeee/stay-awake-timer/releases/tag/v1.1.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/sailjkeee/stay-awake-timer/blob/main/Resources/AppIcon.png
    credit: Stay Awake Timer contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Stay Awake Timer stops the Mac from going to sleep while a download, export or long build finishes. Click the stopwatch in the menu bar, choose how long and press Start. The time left stays visible in the menu bar down to the second, and when it reaches zero the Mac may sleep as usual.

There are buttons for 15 minutes, 30 minutes, one hour and two hours. A custom length such as 1 hour and 20 minutes can be typed in. Clicking the stopwatch again shows the time at which the session ends and a Stop button.

That is the whole app. Amphetamine can also keep a Mac awake while a certain program runs or when a trigger fires, and this timer knows only the clock. In return there is nothing to configure and no way to leave the Mac awake forever by mistake.

It pauses idle sleep and nothing more. The screen can still turn off, closing the lid still puts a laptop to sleep, and so does choosing Sleep from the Apple menu. If an external drive or a presentation needs the display on, another tool is required. The power settings in macOS are left as they are, since the app uses the standard request that ends by itself when time is up.

No account, permission or network connection is involved. Version 1.1.0 contains builds for Apple silicon and Intel in one download and needs macOS 14 or later. It is ad-hoc signed and not notarized, so macOS may block the first launch until you allow it in Privacy & Security. The interface follows the system language in English or Russian.
