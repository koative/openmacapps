---
name: "OpenMac"
summary: "Local HTTP server that exposes macOS OCR, translation, page capture, face detection, barcode reading and speech as JSON."
category: "Developer tools"
tags:
  - ocr
  - translation
  - local-first
repository: "https://github.com/echosoar/openmac"
website: "https://github.com/echosoar/openmac"
license: "MIT"
licenseUrl: "https://github.com/echosoar/openmac/blob/main/LICENSE"
download: "https://github.com/echosoar/openmac/releases/latest"
macos: "13"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/echosoar/openmac"
  - "https://github.com/echosoar/openmac/blob/main/LICENSE"
  - "https://github.com/echosoar/openmac/releases/tag/v0.4"
  - "https://github.com/echosoar/openmac/releases/tag/v0.5"
  - "https://github.com/echosoar/openmac/blob/main/Sources/openmac/OpenMacServer_macOS.swift"
  - "https://github.com/echosoar/openmac/blob/main/openmac.xcodeproj/project.pbxproj"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/echosoar/openmac/main/Assets.xcassets%20%20%20%20.xcassets/AppIcon.appiconset/AppIcon1024.png"
    credit: "OpenMac contributors (echosoar)"
    license: "MIT; upstream app icon, trademarks retained"
---

Send OpenMac an image, a URL or a line of text over HTTP and it answers in JSON, using macOS frameworks to do the work. It listens on port 8080 by default, so a shell script or any language with an HTTP client can call it.

- OCR returns the recognized text as one string and line by line.
- Translation uses Apple's Translation framework and needs macOS 15 or later.
- Face detection gives bounding boxes and landmarks, and can draw them on the image.
- Barcode reading decodes QR codes and other symbologies.
- Background removal returns a transparent PNG on macOS 14 or later.
- Speech synthesis returns WAV audio.
- Page fetching loads a URL in headless WebKit and returns the rendered HTML.

A search endpoint also combines results from engines such as Bing, Google, DuckDuckGo and Brave. Those queries leave your Mac, as do requests for any URL you pass in.

Treat the network exposure seriously. The source code opens the port on all network interfaces and the server asks for no password. Image endpoints also accept a path to a file on your Mac, so anyone who can reach the port could read text from your images. Run it only on networks you trust, or block incoming connections with a firewall.

The Xcode project targets macOS 13 or later. The app comes as a zip file kept in the repository.
