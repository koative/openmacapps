---
name: "Native Screen"
summary: "Records the screen, camera and audio, then edits demos on a multi-track timeline with automatic zooms and local captions."
category: "Media"
tags:
  - screen-recorder
  - screen-recording
  - video-editor
  - transcription
  - mcp
  - cross-platform
alternativeTo:
  - screen-studio
  - descript
repository: https://github.com/maitrungduc1410/NativeScreen
website: https://nativescreen.app/
license: "MIT"
licenseUrl: https://github.com/maitrungduc1410/NativeScreen/blob/master/LICENSE
download: https://github.com/maitrungduc1410/NativeScreen/releases/latest
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/maitrungduc1410/NativeScreen", "https://github.com/maitrungduc1410/NativeScreen/blob/master/LICENSE", "https://github.com/maitrungduc1410/NativeScreen/blob/master/README.md", "https://github.com/maitrungduc1410/NativeScreen/releases/tag/v1.0.12", "https://nativescreen.app/", "https://apps.apple.com/app/native-screen/id6834245341", "https://screen.studio/"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/maitrungduc1410/NativeScreen/blob/master/macos/NativeScreen/Assets.xcassets/AppIcon.appiconset/icon_512.png
    credit: Native Screen contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Native Screen records a display, a window or a selected area, then opens the take in an editor built for product demos. Camera, microphone and system audio land on separate tracks, and you can draw arrows and boxes on screen while recording.

The editor is a timeline with as many tracks as you need for zooms, blur masks, annotations, captions and keyboard shortcuts.

- Zooms follow your clicks and typing, and the cursor path is smoothed with optional motion blur.
- Bursts of typing are detected and can be sped up in one click.
- Blur masks can pick out emails, keys and faces automatically.
- Captions are made on the device, and editing the transcript cuts the video, including filler words and long pauses.
- Backgrounds, padding, device frames and aspect ratios for vertical video wrap the recording.

Exports go to MP4, ProRes or GIF from 720p up to 4K, or straight to the clipboard. Claude, Codex, Cursor and other MCP clients can drive recording and editing, but only in the GitHub build; the Mac App Store copy runs in the sandbox and leaves that out.

The 1.0.12 disk image is a Universal app for Apple silicon and Intel, needs macOS 14 or later, and is signed and notarized. A Windows version is built from the same repository.

Screen Studio is the closed Mac app this most resembles, with the same automatic zooms and smoothed cursor. Native Screen is MIT licensed, adds transcript editing and a multi-track timeline, and runs on Windows too.
