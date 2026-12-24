---
name: "Vagrant Manager"
summary: "Lists and manages Vagrant virtual machines from the menu bar."
category: "Developer tools"
tags:
  - virtual-machines
  - virtualization
  - menu-bar
repository: "https://github.com/lanayotech/vagrant-manager"
website: "https://github.com/lanayotech/vagrant-manager"
license: "MIT"
licenseUrl: "https://github.com/lanayotech/vagrant-manager/blob/develop/LICENSE.md"
maintenance: "unmaintained"
maintenanceNote: "No release since December 2019 (checked November 2026)."
download: "https://github.com/lanayotech/vagrant-manager/releases"
arch: intel
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/lanayotech/vagrant-manager"
  - "https://github.com/lanayotech/vagrant-manager/blob/develop/LICENSE.md"
  - "https://github.com/lanayotech/vagrant-manager/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/lanayotech/vagrant-manager/releases/download/2.7.1/vagrant-manager-2.7.1.dmg"
    credit: "Lanayo Technology"
    license: "MIT; upstream app icon, trademarks retained"
---

Check and control multiple Vagrant virtual machines from one status bar menu instead of switching between project folders. Vagrant Manager automatically finds most machines once you initialize them with `vagrant init`.

If a machine is not detected, create a manual bookmark that points to its Vagrantfile. Bookmarking any machine you already see also keeps it listed in the menu after you destroy it, so you can track it across rebuilds.

- Needs VirtualBox and Vagrant installed, with both `VBoxManage` and `vagrant` available on your PATH.
- Requires `prlctl` on your PATH if you manage machines with Parallels.
- Supports Dark Mode.

The app targets OS X 10.8 Mountain Lion or later and runs on Intel Macs only. It is released under the MIT license. Its latest release shipped in December 2019, and the last repository push was in May 2020, with no updates since. The download is not notarized, so macOS blocks the first launch until you allow it in System Settings. Apple silicon Macs run this Intel app through Rosetta 2.
