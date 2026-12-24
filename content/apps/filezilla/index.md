---
name: "FileZilla Client"
summary: "A long-running FTP, FTPS and SFTP client with a two-pane file view, a site manager and a transfer queue."
category: "Internet"
tags:
  - file-transfer
  - ftp
  - sftp
  - cross-platform
alternativeTo:
  - winscp
  - transmit
repository: https://svn.filezilla-project.org/svn/FileZilla3/
website: https://filezilla-project.org
license: "GPL-3.0-or-later"
licenseUrl: https://filezilla-project.org/license.php
download: https://filezilla-project.org/download.php?platform=osx
macos: "10.13"
arch: both
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://filezilla-project.org/client_features.php
  - https://filezilla-project.org/sourcecode.php
  - https://filezilla-project.org/license.php
  - https://svn.filezilla-project.org/svn/FileZilla3/trunk/COPYING
  - https://filezilla-project.org/download.php?platform=osx
  - https://filezilla-project.org/download.php?platform=macos-arm64
  - https://filezilla-project.org/versions.php
assets:
  - path: ./assets/icon.png
    source: https://svn.filezilla-project.org/svn/FileZilla3/trunk/src/interface/resources/FileZilla.icns
    credit: "FileZilla project"
    license: "GPL-3.0-or-later; the FileZilla name and logo are trademarks of the FileZilla project"
---

Local folders sit on one side, the server on the other, and you drag files between them over FTP, FTPS or SFTP. Each connection opens in its own tab. The site manager remembers servers, and the queue resumes interrupted transfers, takes files over 4 GB and respects the speed limits you set.

It covers the same ground as WinSCP, which only runs on Windows. FileZilla has builds for macOS, Windows and Linux, so instructions written for one system mostly work on the others.

- Compare two directories, or browse the local and remote side in step.
- Search files on the server and filter what the lists show by name.
- Open a remote file in your editor and upload the change.
- Connect through HTTP, SOCKS5 or FTP proxies.

The Mac app needs macOS 10.13.2 or newer and comes as separate downloads for Apple silicon and Intel. FileZilla Pro is a separate, paid edition that adds cloud storage such as S3, Google Drive and WebDAV; the free client does not connect to those. The project's website shows ads and sponsor links, so make sure you click the client download itself.
