---
name: "Crisp"
summary: "Controls external monitors from the menu bar with HiDPI scaling, DDC brightness and volume, presets, and input switching."
category: "Utilities"
tags:
  - display
  - menu-bar
  - brightness
  - monitors
alternativeTo:
  - betterdisplay
repository: https://github.com/didriksg/Crisp
website: https://crispmac.app/
license: "MIT"
licenseUrl: https://github.com/didriksg/Crisp/blob/main/LICENSE
download: https://github.com/didriksg/Crisp/releases/latest
macos: "14"
notarized: true
freeDownload: true
homebrew: "crisp"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/didriksg/Crisp
  - https://github.com/didriksg/Crisp/blob/main/LICENSE
  - https://github.com/didriksg/Crisp/releases/latest
  - https://formulae.brew.sh/cask/crisp
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/didriksg/Crisp/main/Crisp/Assets.xcassets/AppIcon.appiconset/icon_256.png
    credit: "Didrik Galteland"
    license: "MIT repository asset; name and icon retained by Didrik Galteland"
---

When an external monitor looks blurry or ignores your keyboard brightness keys, Crisp puts display controls in one menu bar panel. It adds HiDPI scaling at full refresh rates, finer scaling steps, DDC backlight and speaker volume control, software dimming below hardware minimums, and input switching over DDC. Extra Brightness pushes XDR and HDR panels past 100% into HDR headroom. It uses more power. It can also blow out HDR video.

Named presets store resolution, brightness, arrangement, color settings, HDR state, and which physical or virtual displays are active. You can trigger presets and display changes from the menu, Apple Shortcuts, or the bundled crispctl command-line tool while Crisp is running. Additional controls cover RGB or YCbCr color modes, ICC profiles, display rotation and docked built-in toggling on Apple Silicon, and virtual screens from 50 to 144 Hz including 5K.

Every feature is free under the MIT license with no Pro tier or license key, making it a no-cost, open-source alternative to BetterDisplay.

Crisp requires macOS 14 or later, and releases are signed and notarized by Apple. Smooth scaling asks once per monitor for an administrator password to write a display override file, and keyboard brightness or volume routing needs Accessibility permission.
