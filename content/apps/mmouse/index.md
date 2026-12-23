---
name: "mMOUSE"
summary: "Sets up each mouse from the menu bar: scrolling, pointer, buttons and gestures, with profiles per mouse and per application."
category: "Utilities"
tags: ["mouse", "menu-bar", "scrolling", "buttons", "logitech", "automation"]
alternativeTo:
  - logitech-g-hub
  - logitech-options
repository: "https://github.com/starbudweiser/mMOUSE"
website: "https://github.com/starbudweiser/mMOUSE"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mMOUSE/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mMOUSE/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-17"
verified: "2026-12-17"
sources: ["https://github.com/starbudweiser/mMOUSE", "https://github.com/starbudweiser/mMOUSE/blob/main/LICENSE", "https://github.com/starbudweiser/mMOUSE/releases/tag/v1.4.2", "https://github.com/starbudweiser/mMOUSE/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mMOUSE Buttons tab in dark mode, with a thumb-rest mouse drawn from the side and from above, six numbered buttons, a table of short, long and double-click assignments and an editor for the wheel click.", "source": "https://github.com/starbudweiser/mMOUSE/blob/openmacapps/docs/screenshot.png", "credit": "mMOUSE authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mMOUSE/blob/openmacapps/docs/screenshot.png", "credit": "mMOUSE authors", "license": "MIT (mMOUSE repository)"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mMOUSE/releases/download/v1.4.2/mMOUSE.zip", "credit": "mMOUSE authors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

mMOUSE sets up mice on macOS from the menu bar. Scrolling can follow the system, lines, pixels or a smooth mode with three presets and four sliders, with the direction reversed per axis and modifier keys that turn the wheel into horizontal scrolling, zoom, precise or fast. Trackpads are left alone. The pointer has speed and sensitivity settings and can drop acceleration, and macOS values are restored when mMOUSE stops.

Detect a button records what each control really sends, whether a mouse button, a keystroke, a horizontal wheel or a media command, so the list matches your model. Each control can then have a short press, a long press, a double click or a held action, with modifiers, or a drag in four directions, two buttons pressed together or a held button plus the wheel. Actions cover pages, Mission Control and desktops, media, brightness, another mouse button, a keyboard shortcut, a script file or a macOS Shortcut. The left button is never remapped.

Each mouse keeps its own settings, and an application profile replaces only what you change in it. A profile can also be limited to one mouse or one display. A schematic of the mouse puts a numbered marker on each detected control. For Logitech mice connected over Bluetooth or cable, mMOUSE can write sensor resolution, high-resolution wheel, buttons handed to it and read the battery level, only when you choose a value. Mice behind a Unifying or Bolt receiver are not supported yet. It can also stop Logi Options+ and bring it back, so the two do not act on the same buttons, and it imports LinearMouse settings without importing shell commands. Unlike Logi Options+ or G HUB, it works with mice from any brand.

macOS asks for the Accessibility permission. Mouse identification and pointer settings rely on private macOS interfaces that a system update could break. The release is universal, requires macOS 14 and is notarized. It is inspired by LinearMouse, shares no code with it and is not affiliated with its authors. The interface is in French, English, Spanish and Italian.
