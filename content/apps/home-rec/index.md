---
name: "Home Rec"
summary: "Records whatever your Mac is playing to WAV, FLAC or M4A in one click, with no drivers, routing or account."
category: "Media"
tags:
  - audio
  - native
  - system-audio
  - lossless
repository: "https://github.com/melissa-pereira-deel/home-rec"
website: "https://www.homerec.app"
license: "Apache-2.0"
licenseUrl: "https://github.com/melissa-pereira-deel/home-rec/blob/main/LICENSE"
download: "https://github.com/melissa-pereira-deel/home-rec/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/melissa-pereira-deel/home-rec"
  - "https://github.com/melissa-pereira-deel/home-rec/blob/main/LICENSE"
  - "https://github.com/melissa-pereira-deel/home-rec/releases"
  - "https://www.homerec.app"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/melissa-pereira-deel/home-rec/main/HomeRec/HomeRec/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Melissa de Britto"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Press Start recording to capture everything your Mac plays, one running app, or a microphone without installing a virtual audio driver. Audio converts to stereo 48 kHz before encoding, and the app remembers your chosen source.

- Save lossless WAV (16-bit PCM) or FLAC (24-bit), or smaller lossy AAC files in an M4A container at 44.1 kHz and 256 kbps.
- Close the main window while recording continues from the menu bar, complete with a live waveform.
- Drag the latest filename into Finder or an editor to copy the take, or hover for duration and size.
- Set a save folder with Save to; if an external drive disappears, Desktop is shown until the folder returns.
- Check for interrupted takes with Recover Recordings in the menu bar.

Each take accepts one source. You cannot mix a microphone with system audio. WAV recordings cap at about six hours at these settings, so switch to FLAC or M4A for longer sessions. MP3 export is not available, and an interrupted FLAC may need recovery before playback.

macOS 15 or later is required on Apple silicon or Intel. System and app capture need Screen Recording permission even though no video is saved, while microphones need Microphone permission. The developer says there is no analytics, and recordings stay on your Mac. The signed, notarized app uses Sparkle to check for signed updates, waiting until an active recording ends.
