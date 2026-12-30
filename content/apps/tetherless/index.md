---
name: Tetherless
summary: Sends a Mac's internet traffic through an app on your Android phone instead of ordinary tethering.
category: Internet
tags:
  - tethering
  - android
  - proxy
  - command-line
  - menu-bar
repository: https://github.com/seeeeeeong/tetherless
website: https://github.com/seeeeeeong/tetherless
license: Apache-2.0
licenseUrl: https://github.com/seeeeeeong/tetherless/blob/main/LICENSE
download: https://github.com/seeeeeeong/tetherless/releases/latest
freeDownload: true
macos: '14'
arch: both
notarized: false
featured: false
added: '2026-12-30'
verified: '2026-12-30'
sources:
  - https://github.com/seeeeeeong/tetherless
  - https://github.com/seeeeeeong/tetherless/blob/c35cb1a083c8ce7e913e38c4ca862be3638777f7/README.md
  - https://github.com/seeeeeeong/tetherless/blob/c35cb1a083c8ce7e913e38c4ca862be3638777f7/docs/how-it-works.md
  - https://github.com/seeeeeeong/homebrew-tap/blob/main/Formula/tetherless.rb
  - https://github.com/seeeeeeong/tetherless/blob/main/LICENSE
  - https://github.com/seeeeeeong/tetherless/releases/tag/v0.8.2
assets:
  - path: ./assets/overview.webp
    source: https://github.com/seeeeeeong/tetherless/blob/c35cb1a083c8ce7e913e38c4ca862be3638777f7/docs/images/overview.png
    credit: seeeeeeong
    license: Apache-2.0
  - path: ./assets/icon.png
    source: https://github.com/seeeeeeong/tetherless/blob/c35cb1a083c8ce7e913e38c4ca862be3638777f7/macos/Resources/AppIcon.icns
    credit: seeeeeeong
    license: Apache-2.0; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/overview.webp
    alt: The Tetherless app on a phone beside its Mac panel, which shows traffic going from the Mac through the phone to the internet.
    source: https://github.com/seeeeeeong/tetherless/blob/c35cb1a083c8ce7e913e38c4ca862be3638777f7/docs/images/overview.png
    credit: seeeeeeong
icon: ./assets/icon.png
---

Some phone plans include plenty of data for the phone but little for its hotspot. With Tetherless, the Mac joins the hotspot as usual, and an app on the phone makes every connection for it. Android then counts the traffic as that app's data. The phone doesn't need root.

Check your contract first. Using phone data this way may be against your carrier's terms, as the developer says too. How the carrier bills it is up to them, so look at your usage after a short test.

On the Mac this is mostly a command, not an app you drag into Applications. You install it with `brew install seeeeeeong/tap/tetherless` and run `tetherless auto` once. From then on it switches on when you join the hotspot with the phone app open. A menu bar icon shows the state and has a switch.

All traffic goes through, including Git, games and video calls. If the phone app stops, the Mac loses its connection rather than quietly using the hotspot allowance. `tetherless doctor` looks for the cause when something fails.

Setup asks for your password and adds a background service that routes the Mac's traffic with sing-box. Run `tetherless manual` before you uninstall, to remove it. The proxy has no password, so any device on your hotspot could use it. Only IPv4 works.

You need Android 12 or later and the phone app from the release page. The menu bar icon needs macOS 14 or later and is not notarized.
