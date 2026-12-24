---
name: "Amiberry"
summary: "An Amiga emulator built on the WinUAE core, with JIT compilation, WHDLoad game launching, CRT shaders and bezels."
category: "Games"
tags:
  - emulation
  - retro-games
  - amiga
  - cross-platform
repository: https://github.com/BlitterStudio/amiberry
website: https://amiberry.com
license: "GPL-3.0"
licenseUrl: https://github.com/BlitterStudio/amiberry/blob/master/LICENSE
download: https://github.com/BlitterStudio/amiberry/releases/latest
arch: both
homebrew: "amiberry"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/BlitterStudio/amiberry
  - https://github.com/BlitterStudio/amiberry/blob/master/LICENSE
  - https://github.com/BlitterStudio/amiberry/releases
  - https://amiberry.com
  - https://github.com/BlitterStudio/amiberry/wiki/Quick-start-guide
  - https://github.com/BlitterStudio/amiberry/wiki/FAQ
assets:
  - path: ./assets/icon.png
    source: https://github.com/BlitterStudio/amiberry/blob/master/data/icon.icns
    credit: "BlitterStudio and Amiberry contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Amiberry runs Amiga games and software on a modern computer, using the emulation core from WinUAE. You pick or build a machine configuration, attach floppy images or hard files, and start it. WHDLoad game archives can be launched directly, with hardware settings taken from a game database.

On ARM64 and x86-64 hosts, its own just-in-time compilers speed up the emulated processor. The desktop interface works with a mouse or a gamepad. CRT shaders and monitor bezels imitate an old screen, and controller mappings can be read from RetroArch configuration files.

You need Kickstart ROM files to run it, for example from Amiga Forever. They are not part of the download.

On the Mac you can drag the app from a disk image or install it with Homebrew, and one universal build covers Apple silicon and Intel. The same project also releases builds for Linux, Windows, FreeBSD and Haiku. Android, iPhone and iPad versions are still in testing, with access tied to Ko-fi membership.

If you use a physical audio CD, insert it before starting Amiberry. Attaching a raw hard disk makes macOS ask for authorization, though ordinary HDF images do not need it.
