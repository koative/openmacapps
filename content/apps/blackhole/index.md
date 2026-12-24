---
name: "BlackHole"
summary: "A virtual audio loopback driver for routing sound from one Mac application into another."
category: "Media"
tags: ["audio", "recording", "streaming", "routing"]
alternativeTo: ["voicemeeter"]
repository: "https://github.com/ExistentialAudio/BlackHole"
website: "https://existential.audio/blackhole/"
license: "GPL-3.0"
licenseUrl: "https://github.com/ExistentialAudio/BlackHole/blob/master/LICENSE"
download: "https://existential.audio/blackhole/"
freeDownload: true
homebrew: "blackhole-2ch"
featured: false
added: "2026-10-17"
verified: "2026-12-24"
sources: ["https://github.com/ExistentialAudio/BlackHole", "https://github.com/ExistentialAudio/BlackHole/blob/master/LICENSE", "https://existential.audio/blackhole/", "https://vb-audio.com/Voicemeeter/"]
icon: "./assets/icon.png"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "BlackHole selected in the macOS Audio Devices window, showing 16 channel output volume controls."
    source: "https://github.com/ExistentialAudio/BlackHole/blob/fd80bb03a7e64de91f95698acff67168d28ab195/Images/audio-midi-setup.png"
    credit: "BlackHole contributors"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/ExistentialAudio/BlackHole/master/BlackHole/BlackHole.icns", "credit": "Existential Audio Inc.", "license": "Trademark of Existential Audio Inc.; branding is reserved and not covered by the GPL-3.0 code license"}, {"path": "./assets/screenshot.webp", "source": "https://github.com/ExistentialAudio/BlackHole/blob/fd80bb03a7e64de91f95698acff67168d28ab195/Images/audio-midi-setup.png", "credit": "BlackHole contributors", "license": "GPL-3.0 (repository license); upstream README screenshot, trademarks retained"}]
---

BlackHole adds a virtual audio device that shows up as both an output and an input. Set one app's output to BlackHole, pick it as the input in another, and the second app can record or process the first one's sound. To hear the audio while capturing it, build a Multi-Output Device in Audio MIDI Setup that includes your speakers.

There is no window and nothing in the Applications folder. It is a driver that you select in Audio MIDI Setup, Sound settings or your recording software. It needs no kernel extension.

Versions with 2, 16 and 64 channels are available as Homebrew casks, and the source can also build 128 or 256. The project states zero added driver latency, sample rates up to 768 kHz, macOS 10.10 or later, and support for Apple silicon and Intel. Restart after installing.

Voicemeeter, a Windows program, is a mixer with its own controls. BlackHole only passes audio between apps, so mixing and monitoring happen elsewhere. macOS also cannot change the volume of a Multi-Output Device, and some apps, including Apple Podcasts and Messages, do not work with one.

The official site offers its installer for a donation. Without one, it sends you to the project's Discord or to Homebrew. Using the code in a project that is not GPL-3.0 requires a separate license from Existential Audio.
