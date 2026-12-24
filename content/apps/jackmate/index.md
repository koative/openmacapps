---
name: "JackMate"
summary: "Starts and configures the JACK audio server on macOS, with a visual patchbay and saved studio sessions."
category: "Media"
tags:
  - audio
  - menu-bar
  - native
repository: "https://github.com/zinc75/JackMate"
website: "https://jackmate.app"
license: "MIT"
licenseUrl: "https://github.com/zinc75/JackMate/blob/main/LICENSE"
download: "https://github.com/zinc75/JackMate/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/zinc75/JackMate"
  - "https://github.com/zinc75/JackMate/blob/main/LICENSE"
  - "https://github.com/zinc75/JackMate/releases"
  - "https://jackmate.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/zinc75/JackMate/releases/download/v2.1.1/JackMate-2.1.1-Installer.dmg
    credit: JackMate contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

When you want to run the JACK audio server without typing flags, you start `jackd` or `jackdmp` from a window or the menu bar. You set the sample rate, buffer size, I/O devices, clock drift, and channels while copying the exact generated command. The interface switches between setup and a visual patchbay based on server state.

JACK2 is not bundled. You must install `libjack` separately via Homebrew or a `.pkg` installer. JackMate runs on macOS 15 or later on Intel and Apple silicon, and it is signed and notarized by Apple.

In the patchbay, you drag ports to connect clients, right-click to disconnect, run bulk Connect-All, or apply automatic layout. Transport controls cover play, pause, stop, seek, BPM, and timebase master status. Studio presets save server settings, connections, node positions, and CLI commands, relaunching sessions on demand. An experimental CoreMIDI mode adds MIDI ports. Stopping JACK 1.9.22 takes longer with CoreMIDI enabled.

Routing native macOS apps such as Safari or Music into JACK relies on JackMoebius, a separate driver with a 14-day free trial and a one-time purchase. JackMate 2.1 requires JackMoebius 1.1.0 or newer for that bridge, including per-app volumes and studio recall. If the server hangs on exit, JackMate forces it to stop after three seconds.
