---
name: 'Mac Media Key Forwarder'
summary: 'Sends the keyboard play, pause and skip keys straight to Apple Music, Spotify, Cider or other chosen players.'
category: 'Media'
tags:
  - media-controls
  - keyboard
  - music
  - menu-bar
repository: https://github.com/quentinlesceller/macmediakeyforwarder
website: https://github.com/quentinlesceller/macmediakeyforwarder
license: 'Unlicense'
licenseUrl: https://github.com/quentinlesceller/macmediakeyforwarder/blob/master/LICENSE
download: https://github.com/quentinlesceller/macmediakeyforwarder/releases
macos: "26"
notarized: true
freeDownload: true
homebrew: "macmediakeyforwarder"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/quentinlesceller/macmediakeyforwarder
  - https://github.com/quentinlesceller/macmediakeyforwarder/blob/master/LICENSE
  - https://github.com/quentinlesceller/macmediakeyforwarder/releases
  - https://github.com/milgra/macmediakeyforwarder
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/quentinlesceller/macmediakeyforwarder/master/MacMediaKeyForwarder/Assets.xcassets/AppIcon.appiconset/appicon-1.png
    credit: 'Milan Toth (milgra), Quentin Le Sceller and contributors'
    license: 'Unlicense repository asset; project name and icon retained by the authors'
---

Press play, pause, next, or previous on your keyboard and Mac Media Key Forwarder routes the keystroke straight to your chosen player. You can prioritize one player or send events to running players: Apple Music, Spotify, Cider, Spotifast, Pear Desktop, TIDAL, and optionally Radiola.

The menu bar switches the prioritized player or pauses forwarding, while login launch, icon hiding, automatic pause, and the Cider API token live in Settings. If a prioritized Apple Music or Spotify is closed, a media key can launch it, optionally hidden; the other players are never launched for you.

- Apple Music and Spotify use AppleScript, and an optional toggle also sends volume and mute keys to Apple Music.
- Cider and Pear Desktop use local HTTP APIs once enabled inside those apps, with token fields or first-press approval.
- Spotifast 0.12.0 or later works over its private local socket with no extra setup.
- TIDAL is controlled through its menu shortcuts, while Radiola supports play and pause through a recorded Control-Option-Command-P shortcut.

Mac Media Key Forwarder requires macOS 26 or later and ships signed and notarized; older systems need version 3.1.2. It requests Accessibility permission to read media keys and Automation permission for Apple Music and Spotify. Because it listens on an event tap, pause it if you hit trouble changing Safari's search engine or approving third-party kernel extensions.
