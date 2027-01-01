---
name: Watch Me Sleep
summary: Puts the Mac to sleep after a timer, or when you fall asleep during a show.
category: Utilities
tags:
  - sleep-timer
  - sleep
  - camera
  - menu-bar
repository: https://github.com/wiltodelta/watch-me-sleep
website: https://wiltodelta.com/projects/watch-me-sleep/
license: Apache-2.0
licenseUrl: https://github.com/wiltodelta/watch-me-sleep/blob/main/LICENSE
download: https://github.com/wiltodelta/watch-me-sleep/releases/latest
freeDownload: true
macos: '15'
arch: apple-silicon
homebrew: wiltodelta/tap/watch-me-sleep
featured: false
added: '2026-12-30'
verified: '2026-12-30'
sources:
  - https://github.com/wiltodelta/watch-me-sleep
  - https://github.com/wiltodelta/watch-me-sleep/blob/1ab4c8eeb1917cafc56646c7cc1e5ae59dfbf089/README.md
  - https://github.com/wiltodelta/watch-me-sleep/blob/1ab4c8eeb1917cafc56646c7cc1e5ae59dfbf089/docs/usage.md
  - https://github.com/wiltodelta/watch-me-sleep/blob/1ab4c8eeb1917cafc56646c7cc1e5ae59dfbf089/docs/eye-detection.md
  - https://github.com/wiltodelta/watch-me-sleep/blob/main/LICENSE
  - https://github.com/wiltodelta/watch-me-sleep/releases/tag/v3.7.14
  - https://wiltodelta.com/projects/watch-me-sleep/
assets:
  - path: ./assets/timer.webp
    source: https://github.com/wiltodelta/watch-me-sleep/blob/1ab4c8eeb1917cafc56646c7cc1e5ae59dfbf089/screenshots/manual-timer.png
    credit: Victor Kuznetsov
    license: Apache-2.0
  - path: ./assets/warning.webp
    source: https://github.com/wiltodelta/watch-me-sleep/blob/2a0b5c8aab8411e6ee63245978907141461d2623/screenshots/sleep-warning.png
    credit: Victor Kuznetsov
    license: Apache-2.0
  - path: ./assets/icon.png
    source: https://wiltodelta.com/brand/watch-me-sleep.svg
    credit: Victor Kuznetsov
    license: Apache-2.0; upstream app icon rendered from SVG to PNG, trademarks retained
screenshots:
  - src: ./assets/timer.webp
    alt: The Watch Me Sleep panel with the night watch at the top and timer presets from 15 minutes to 6 hours.
    source: https://github.com/wiltodelta/watch-me-sleep/blob/1ab4c8eeb1917cafc56646c7cc1e5ae59dfbf089/screenshots/manual-timer.png
    credit: Victor Kuznetsov
  - src: ./assets/warning.webp
    alt: The final countdown with buttons to add 30 minutes or put the Mac to sleep now.
    source: https://github.com/wiltodelta/watch-me-sleep/blob/2a0b5c8aab8411e6ee63245978907141461d2623/screenshots/sleep-warning.png
    credit: Victor Kuznetsov
icon: ./assets/icon.png
---

If you tend to fall asleep in front of a show, this stops it for you. Set a timer from 15 minutes to 12 hours, and the Mac goes to sleep when it runs out. The countdown sits in the menu bar, where you can add time or stop it.

The night watch does it without a timer. You choose your bedtime hours, and a Mac nobody touches gets a timer after 20 minutes. While something is playing, it asks after two hours whether you are still watching.

With the camera turned on, it can look for closed eyes instead. This is optional and off until you enable it. The pictures are analyzed on the Mac, and nothing is recorded or uploaded. It can be wrong: a dark room or a hidden face also starts the five-minute countdown. If your eyes are open at the last check, the countdown stops.

A warning appears on every display in the final minute, over full-screen video too, while the volume fades. Touching the mouse or keyboard cancels a night watch timer, and gives one you set yourself another 30 minutes.

If an app keeps your Mac awake for a download, only the display turns off. If the same app plays audio, your Mac can go to sleep and interrupt the download.

There is no account and no analytics. The only connection is the update check. Watch Me Sleep needs macOS 15 or later on Apple silicon, and the developer says it is signed and notarized.
