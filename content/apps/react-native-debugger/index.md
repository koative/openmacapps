---
name: "React Native Debugger"
summary: "Standalone React Native debugger with React Inspector and Redux DevTools; it only supports the old Remote Debugger."
category: "Developer tools"
tags:
  - debugging
  - react-native
  - redux
repository: "https://github.com/jhen0409/react-native-debugger"
website: "https://github.com/jhen0409/react-native-debugger"
license: "MIT"
licenseUrl: "https://github.com/jhen0409/react-native-debugger/blob/master/LICENSE.md"
download: "https://github.com/jhen0409/react-native-debugger/releases"
arch: both
freeDownload: true
homebrew: "react-native-debugger"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "No release since July 2023."
sources:
  - "https://github.com/jhen0409/react-native-debugger"
  - "https://github.com/jhen0409/react-native-debugger/blob/master/LICENSE.md"
  - "https://github.com/jhen0409/react-native-debugger/releases"
  - "https://github.com/jhen0409/react-native-debugger/blob/master/docs/getting-started.md"
  - "https://github.com/jhen0409/react-native-debugger/blob/master/docs/debugger-integration.md"
  - "https://github.com/jhen0409/react-native-debugger/blob/master/docs/network-inspect-of-chrome-devtools.md"
  - "https://github.com/jhen0409/react-native-debugger/releases/tag/v0.14.0"
---

Open React Native Debugger, switch on Debug JS Remotely in your app's developer menu, and its JavaScript runs under a debugger window on your Mac. It connects to the packager on port 8081 by default; open a new window to use another port.

That window keeps the Chrome developer tools tabs for console, sources and memory, and adds:

- React Inspector for walking the component tree
- Redux DevTools, with the same API as the browser extension
- Apollo Client DevTools
- Network inspection of `fetch` and `XMLHttpRequest` calls, once you enable it

Settings such as default ports, window size and network inspection live in a `.rndebuggerrc` file in your home folder. On macOS, an `rndebugger://` link can open the app from a script or the packager.

The catch is age. The README says only the old Remote Debugger is supported, so Hermes, JSI and the New Architecture are not covered. Support for them was discussed for a version 0.15 that has not been released. The compatibility table pairs version 0.11 and later with React Native 0.62 or newer.

The last release, 0.14.0, dates from July 2023. It runs on Electron 25 and ships a universal build for Apple silicon and Intel. Choose it for an existing project that still debugs remotely, not for a new one.
