---
name: "Proxy Audio Device"
summary: "A virtual audio driver that forwards all output to another device, so macOS volume keys work with audio interfaces."
category: "Utilities"
tags:
  - audio
  - volume
  - routing
repository: https://github.com/briankendall/proxy-audio-device
website: https://github.com/briankendall/proxy-audio-device
license: "Unlicense"
licenseUrl: https://github.com/briankendall/proxy-audio-device/blob/master/LICENSE
download: https://github.com/briankendall/proxy-audio-device/releases
homebrew: "proxy-audio-device"
bundles: ['Proxy Audio Device Settings']
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/briankendall/proxy-audio-device
  - https://github.com/briankendall/proxy-audio-device/blob/master/LICENSE
  - https://github.com/briankendall/proxy-audio-device/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/briankendall/proxy-audio-device/blob/master/ProxyAudioDeviceSettings/Assets.xcassets/AppIcon.appiconset/icon_512x512.png
    credit: "Brian Kendall"
    license: "Unlicense; upstream project asset, trademarks retained"
---

When an external audio interface ignores your Mac's volume keys and menu bar slider, Proxy Audio Device puts a virtual output in front so system controls work again.

The driver handles two channels and a single proxy device, with more channels and extra devices listed only as possible future work. Setting the audio buffer too small causes pops, crackles, or distortion, so raise the buffer size in the settings app if you hear artifacts.

Proxy Audio Device installs as a Core Audio HAL plug-in. You can install it with Homebrew or MacPorts, or move the driver bundle into `/Library/Audio/Plug-Ins/HAL` with `sudo`, set ownership to `root:wheel`, and restart Core Audio or reboot. Removing it manually means deleting the driver bundle from /Library/Audio/Plug-Ins/HAL with sudo rm -rf and restarting Core Audio or rebooting.

Run the Proxy Audio Device Settings app to name the virtual output, pick the target hardware device, adjust buffer size, or hide the device when its target is unavailable. You can also build the driver and settings app from the Xcode project.
