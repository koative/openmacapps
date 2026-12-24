---
name: "ZeroBrane Studio"
summary: "A lightweight Lua IDE with code completion, a remote debugger, live coding and support for many Lua engines."
category: "Developer tools"
tags:
  - ide
  - debugging
  - code-editor
  - cross-platform
repository: https://github.com/pkulchenko/ZeroBraneStudio
website: https://studio.zerobrane.com
license: "MIT"
licenseUrl: https://github.com/pkulchenko/ZeroBraneStudio/blob/master/LICENSE
download: https://studio.zerobrane.com/download
freeDownload: true
homebrew: "zerobranestudio"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/pkulchenko/ZeroBraneStudio
  - https://github.com/pkulchenko/ZeroBraneStudio/blob/master/LICENSE
  - https://studio.zerobrane.com/download
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/pkulchenko/ZeroBraneStudio/master/zbstudio/res/icons/256x256/apps/zbstudio.png
    credit: "Paul Kulchenko"
    license: "MIT repository asset; trademarks retained"
---

Pass a folder or file name to `zbstudio` from Terminal to open a Lua project, jump to a line, or override settings for that session. ZeroBrane Studio is a Lua IDE written in Lua for Lua 5.1 through 5.4, LuaJIT, and engines including LÖVE, Gideros, Corona, Cocos2d-x, OpenResty, and Redis.

It ships with luasocket, luafilesystem, lpeg, and luasec compiled for supported Lua versions. You get an auto-refreshing project view, fuzzy file and symbol search, go to definition, multi-cursor editing, and multi-file find and replace with preview and undo.

- Local and remote debugging for Lua interpreters and supported game or server engines.
- Live coding with Lua, LÖVE, Gideros, Moai, Corona SDK, and GSL-shell.
- Scope-aware variable indicators, code completion, and static analysis for errors and typos.
- Extensions through Lua packages in `packages/`, translations in `cfg/i18n/`, and settings in `cfg/`.

Command-line overrides passed with `-cfg` last only for the current session. Only one instance runs by default, and a second launch forwards its paths to the open window. You can run a release snapshot or cloned repository via `./zbstudio.sh` without compiling, though `build/` includes scripts to build required libraries.
