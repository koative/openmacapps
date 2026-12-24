---
name: "86Box"
summary: "A low-level emulator of IBM PCs and compatibles from 1981 into the late 1990s, for running DOS, early Windows and OS/2."
category: "Developer tools"
tags:
  - emulation
  - retro
  - dos
  - virtual-machines
  - cross-platform
repository: https://github.com/86Box/86Box
website: https://86box.net
license: "GPL-2.0"
licenseUrl: https://github.com/86Box/86Box/blob/master/COPYING
download: https://github.com/86Box/86Box/releases
macos: "10.14"
arch: both
homebrew: "86box"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/86Box/86Box
  - https://github.com/86Box/86Box/blob/master/COPYING
  - https://86box.readthedocs.io/en/latest/usage/gettingstarted.html
  - https://github.com/86Box/86Box/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/86Box/86Box/blob/master/src/mac/icons/release/86Box.icns
    credit: "86Box contributors"
    license: "GPL-2.0; upstream project asset, trademarks retained"
---

You assemble vintage x86 PC hardware in software to run operating systems and programs that expect real period parts. 86Box emulates machines at the hardware level. It spans the 1981 IBM PC 5150, Micro Channel PS/2 systems, and PCI machines up to Mendocino-era Celeron processors. That covers MS-DOS, older Windows releases, OS/2, many Linux distributions, BeOS, and NEXTSTEP.

A built-in manager tracks several virtual machines in one place. If you prefer managing folders directly from the terminal, the `--vmpath` or `-P` command-line flag points 86Box at a specific machine directory.

- Period peripherals: pick from video adapters, sound cards, network adapters, hard disk controllers, and SCSI adapters when configuring each guest.
- MIDI synthesis: route MIDI audio through FluidSynth or emulated Roland synthesizers.
- Optional third-party components: 86Box can optionally use munt, FluidSynth, and Ghostscript, each under its own license.
- Separate Mac front end: MacBox offers a macOS-only third-party manager alongside the included one.

You need macOS 10.14 Mojave or newer and at least 4 GB of RAM. Your Mac also needs a 64-bit Intel Core 2 or ARMv8 processor or newer. The macOS release arrives as one zip covering both Intel and Apple silicon Macs. Most emulation runs on one thread, so instructions per clock matter more than core count. Speeds vary with your Mac and the guest setup you pick.
