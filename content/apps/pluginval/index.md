---
name: "pluginval"
summary: "Tracktion’s tester that loads VST, VST3 and Audio Unit plugins and runs stability and compatibility checks on them."
category: "Developer tools"
tags:
  - audio
  - plugins
  - testing
  - cross-platform
repository: https://github.com/Tracktion/pluginval
website: https://www.tracktion.com/develop/pluginval
license: "GPL-3.0"
licenseUrl: https://github.com/Tracktion/pluginval/blob/develop/LICENSE
download: https://github.com/Tracktion/pluginval/releases
homebrew: "pluginval"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Tracktion/pluginval
  - https://github.com/Tracktion/pluginval/blob/develop/LICENSE
  - https://github.com/Tracktion/pluginval/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/Tracktion/pluginval/blob/develop/source/binarydata/icon.png
    credit: "Tracktion Corporation"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Scan your audio plugin folders or drag a single plugin into pluginval to catch crashes and host-compatibility bugs before shipping or reporting an issue. It runs each VST, VST3, Audio Unit, or LV2 plugin in a separate process, so a bad plugin cannot crash the tester.

If you build pluginval yourself from source, VST2 testing is disabled out of the box because JUCE no longer includes the VST2 SDK. To enable VST2 testing locally, pass your VST2 SDK path via VST2_SDK_DIR when configuring CMake. Prebuilt release binaries include VST2 support already. Also, embedding pluginval as a CMake target inside an existing plugin project works only with JUCE 8 and 9.

In GUI mode, you pick a plugin, press Test Selected, and inspect the output in the Console tab to share with a developer. In headless mode, you pass a plugin path and an optional strictness level from 1 to 10 on the command line. Level 5 is the common baseline for host compatibility, while higher levels run slower checks such as parameter fuzzing and repeated state restores. The command exits with 0 when all tests pass and 1 on any failure for CI automation.

It limits auval stress tests to 20 seconds instead of 600 and adds a CMake module for CTest. Building from source downloads JUCE and other dependencies during configuration.
