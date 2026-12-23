---
name: "OBS Studio"
summary: "Mixes window captures, cameras, images and audio into scenes you record to a file or stream live."
category: "Media"
tags: ["streaming", "screen-recording", "cross-platform", "screen-recorder"]
alternativeTo:
  - medal
  - snap-camera
repository: "https://github.com/obsproject/obs-studio"
website: "https://obsproject.com"
license: "GPL-2.0-or-later"
licenseUrl: "https://github.com/obsproject/obs-studio/blob/master/COPYING"
download: "https://github.com/obsproject/obs-studio/releases"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "obs"
featured: false
added: "2026-10-17"
verified: "2026-11-08"
sources: ["https://github.com/obsproject/obs-studio", "https://github.com/obsproject/obs-studio/blob/master/COPYING", "https://github.com/obsproject/obs-studio/blob/master/README.rst", "https://obsproject.com", "https://obsproject.com/download", "https://github.com/obsproject/obs-studio/releases/tag/33.0.1"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/obsproject/obs-studio/master/frontend/cmake/macos/Assets.xcassets/AppIcon.appiconset/icon_256x256.png", "credit": "OBS Studio contributors", "license": "GPL-2.0; upstream project asset, trademarks retained"}]
---

OBS Studio records and streams whatever you arrange in a scene. You stack sources such as a window capture, a webcam, a capture card, an image, text or a browser window, then record the result to a file or broadcast it live.

- You can keep as many scenes as you like and switch between them with transitions, including your own stinger video.
- The audio mixer gives each source its own filters, for example gain, a noise gate or noise suppression, and accepts VST plugins.
- Hotkeys cover nearly every action: changing scenes, starting or stopping a stream or recording, muting a source and push to talk.
- Studio Mode shows the next scene in a preview so you can adjust it before viewers see it.
- The interface is built from docks that you can rearrange or pop out into separate windows.

Multiview puts eight scenes on screen at once, so you can watch them all and cue or cut to one with a click or a double click. When the built-in features run out, native plugins and Lua or Python scripts can work with your existing sources. Medal, a clip recorder for Windows, can save the last 30 seconds of a game as soon as it is running; in OBS Studio you enable the Replay Buffer in the output settings and start it yourself.

The Mac download comes as two disk images, one for Apple silicon and one for Intel. Version 33.0.1 needs macOS 13 or later, and the app is notarized by Apple. OBS Studio is free, licensed under the GPL version 2 or any later version.
