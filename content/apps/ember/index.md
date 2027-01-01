---
name: Ember
summary: Shows which app is heating up the Mac or filling its memory, with a glow in that app's window.
category: Utilities
tags:
  - system-monitor
  - memory
  - energy
  - menu-bar
repository: https://github.com/Yvsleyen00941/Ember
website: https://yorben.me/ember/
license: MIT
licenseUrl: https://github.com/Yvsleyen00941/Ember/blob/main/LICENSE
download: https://github.com/Yvsleyen00941/Ember/releases/latest
freeDownload: true
macos: '14'
arch: apple-silicon
homebrew: yvsleyen00941/tap/ember
notarized: false
featured: false
added: '2027-01-02'
verified: '2027-01-02'
sources:
  - https://github.com/Yvsleyen00941/Ember
  - https://github.com/Yvsleyen00941/Ember/blob/000ca105e82a78aa5a0abc72cd58ab347f23650d/README.md
  - https://github.com/Yvsleyen00941/Ember/blob/000ca105e82a78aa5a0abc72cd58ab347f23650d/PRIVACY.md
  - https://github.com/Yvsleyen00941/Ember/blob/main/LICENSE
  - https://github.com/Yvsleyen00941/Ember/releases/tag/v0.1.0
  - https://yorben.me/ember/
assets:
  - path: ./assets/heat.webp
    source: https://github.com/Yvsleyen00941/Ember/blob/000ca105e82a78aa5a0abc72cd58ab347f23650d/docs/heat.webp
    credit: Yorben Vander Sleyen
    license: MIT
  - path: ./assets/card.webp
    source: https://github.com/Yvsleyen00941/Ember/blob/000ca105e82a78aa5a0abc72cd58ab347f23650d/docs/card.webp
    credit: Yorben Vander Sleyen
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/Yvsleyen00941/Ember/blob/000ca105e82a78aa5a0abc72cd58ab347f23650d/docs/icon.png
    credit: Yorben Vander Sleyen
    license: MIT; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/heat.webp
    alt: Warm light along the bottom of a browser window, with a label that reads Browser 7.8 W.
    source: https://github.com/Yvsleyen00941/Ember/blob/000ca105e82a78aa5a0abc72cd58ab347f23650d/docs/heat.webp
    credit: Yorben Vander Sleyen
  - src: ./assets/card.webp
    alt: The Ember card for a browser that runs hot, with the buttons Quit Browser and Not now.
    source: https://github.com/Yvsleyen00941/Ember/blob/000ca105e82a78aa5a0abc72cd58ab347f23650d/docs/card.webp
    credit: Yorben Vander Sleyen
icon: ./assets/icon.png
---

Your Mac gets warm, and you would normally open Activity Monitor to find out why. Ember points at the cause instead. A light rises for a few seconds along the bottom of the app's own window, warm for heat and violet for memory.

Click the label to read what is going on. From there you can quit the app or silence it for an hour. Ember quits apps the normal way, so you still get the question about unsaved work.

It tries not to get in the way:

- A short burst of work doesn't count, and neither does memory that is merely full.
- It waits until you stop typing.
- It stays away from films, games and presentations.

The menu bar icon lists the three apps that use the most memory and the three that use the most power. Ember does not read temperatures. It measures the energy each app uses, so a hot room or a blocked vent won't show up.

It needs no permissions. The developer says it never goes online and can't see what is inside a window.

This is the first public version, built with the help of AI. It needs macOS 14 or later on Apple silicon. It is not notarized, so macOS blocks the first launch until you choose Open Anyway.
