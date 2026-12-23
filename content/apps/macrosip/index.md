---
name: "MacroSIP"
summary: "Makes and takes SIP phone calls with several accounts, transfer, conferencing, recording and contacts, modelled on MicroSIP."
category: "Internet"
tags:
  - voip
  - calls
  - messaging
  - menu-bar
alternativeTo:
  - skype
repository: "https://github.com/HSMM/MacroSIP"
website: "https://hsmm.github.io/MacroSIP/wiki/"
license: "GPL-2.0"
licenseUrl: "https://github.com/HSMM/MacroSIP/blob/main/LICENSE"
download: "https://github.com/HSMM/MacroSIP/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/HSMM/MacroSIP"
  - "https://github.com/HSMM/MacroSIP/blob/main/LICENSE"
  - "https://github.com/HSMM/MacroSIP/releases/tag/26.3.2"
  - "https://hsmm.github.io/MacroSIP/wiki/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/HSMM/MacroSIP/releases/download/26.3.2/MacroSIP-26.3.2.dmg
    credit: MacroSIP contributors
    license: GPL-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MacroSIP turns the Mac into a desk phone for a SIP account from your office PBX or VoIP provider. You dial from a small window or the menu bar icon, and incoming calls ring in a call window with a notification. The layout follows MicroSIP, the Windows softphone, and it imports MicroSIP settings with a preview. Skype, retired by Microsoft in May 2025, tied phone calls to its own credit. MacroSIP dials through any SIP account you already have.

Up to four calls run at once. You hold, mute, send DTMF tones, transfer blind or attended, and merge calls into a local conference.

- Several SIP accounts registered together over UDP, TCP or TLS, with SRTP, STUN, ICE and IPv6.
- Auto-answer, call waiting, Do Not Disturb and rules that reject unknown or anonymous callers.
- Call recording, a call log with playback, and contacts with presence.
- Optional text messages over SIP MESSAGE, off until you turn them on.
- Global hotkeys, and `sip:` and `tel:` links that open in the app.

A call-quality indicator reads RTCP and warns when the connection is poor. Account passwords go into the Keychain. The interface comes in English and Russian.

The call engine is PJSIP 2.17 under a Swift and SwiftUI interface. MacroSIP needs macOS 14 or later, and version 26.3.2 is a Universal build for Apple silicon and Intel. It is ad-hoc signed and not notarized, so the first launch has to be allowed in System Settings.
