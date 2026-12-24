---
name: "Music Decoy"
summary: "Stops macOS from launching the Music app when you press Play, by quietly standing in for it in the background."
category: "Utilities"
tags:
  - music
  - media-controls
  - keyboard
repository: https://github.com/FuzzyIdeas/MusicDecoy
website: https://lowtechguys.com/musicdecoy
license: "GPL-3.0"
licenseUrl: https://github.com/FuzzyIdeas/MusicDecoy/blob/main/LICENSE
download: https://github.com/FuzzyIdeas/MusicDecoy/releases/latest
homebrew: "music-decoy"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/FuzzyIdeas/MusicDecoy
  - https://github.com/FuzzyIdeas/MusicDecoy/blob/main/LICENSE
  - https://github.com/FuzzyIdeas/MusicDecoy/releases
  - https://lowtechguys.com/musicdecoy
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/FuzzyIdeas/MusicDecoy/main/Music/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "The Low Tech Guys (Alin Panaitiu)"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Press Play on your keyboard when nothing is playing, and Music Decoy catches the signal before macOS can open Apple's Music app. It registers the same bundle identifier as Music, `com.apple.Music`, so the `rcd` daemon routes the media key to the decoy instead. The app sits idle with no Dock icon or menu bar icon, using 0% CPU.

- Stops the Music app from launching on Play presses and blocks manual launches while active.
- Launches another player such as Spotify when you press Play after you set `mediaAppPath` with `defaults write com.lowtechguys.MusicDecoy mediaAppPath /Applications/Spotify.app`.
- Resets that redirect to idle behavior when you run `defaults delete com.lowtechguys.MusicDecoy mediaAppPath`.
- Quits through Activity Monitor or by running `killall 'Music Decoy'` in Terminal, since it has no visible controls.
- Pairs with the project's `Music.shortcut`, which quits the decoy and launches Music after a brief pause and fits in your Dock.

Because it holds the `com.apple.Music` identifier, Apple's Music app cannot open at all while Music Decoy runs. Use the Shortcut or quit the process first whenever you want to play Music.

The release includes the ScriptingBridge definitions VLC looks for in Music so VLC keeps working alongside it. You can also install the app through Homebrew with `brew install --cask music-decoy`.
