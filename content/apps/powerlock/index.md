---
name: "PowerLock"
summary: "Keeps a MacBook unlocked and running with the lid closed while it is plugged in, and restores normal sleep on battery."
category: "Utilities"
tags:
  - keep-awake
  - sleep
  - power
  - battery
  - menu-bar
alternativeTo:
  - amphetamine
repository: "https://github.com/pandengyao/PowerLock"
website: "https://github.com/pandengyao/PowerLock"
license: "MIT"
licenseUrl: "https://github.com/pandengyao/PowerLock/blob/main/LICENSE"
download: "https://github.com/pandengyao/PowerLock/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
homebrew: "pandengyao/tap/powerlock"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/pandengyao/PowerLock"
  - "https://github.com/pandengyao/PowerLock/blob/main/README.en.md"
  - "https://github.com/pandengyao/PowerLock/blob/main/LICENSE"
  - "https://github.com/pandengyao/PowerLock/releases/tag/v1.3.3"
  - "https://github.com/pandengyao/homebrew-tap/blob/main/Casks/powerlock.rb"
  - "https://apps.apple.com/app/amphetamine/id937984704"
assets:
  - path: ./assets/icon.png
    source: https://github.com/pandengyao/PowerLock/blob/main/Resources/AppIcon.icns
    credit: PowerLock contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

PowerLock switches your MacBook's sleep behaviour by power source. While the charger is connected, the display stays on, the screen saver does not start and the screen never locks itself. You can close the lid and builds, downloads, coding agents or an SSH session keep running, with no external display attached.

Unplug it and the normal sleep settings come back. If the lid is already shut when you pull the cable, the Mac goes to sleep at once instead of staying awake in a bag.

An optional mode keeps the Mac awake with the lid closed on battery too. It is off by default, and when on it stops by itself below a battery floor of 20 percent, in Low Power Mode, or when a timer runs out. A menu bar icon shows whether it is active, and the same menu turns it off or uninstalls it.

Amphetamine keeps a Mac awake through sessions and triggers you set up, and needs a separate helper for its closed-lid fail-safe. PowerLock has no sessions to start. It follows the charger.

The first activation asks for an administrator account to install a background helper. The Universal build runs on Apple silicon and Intel Macs with macOS 13 or later. It is ad hoc signed and not notarized, so macOS blocks the first launch until you choose Open Anyway in Privacy & Security. The interface is in English and Simplified Chinese and follows the system language.
