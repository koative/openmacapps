---
name: iCloud Drive
vendor: Apple
website: https://www.apple.com/icloud/
category: Utilities
summary: Apple's file storage in iCloud, which keeps documents and, if you like, the Desktop folder the same on every device you own.
sources:
  - https://support.apple.com/guide/mac-help/store-files-in-icloud-drive-mchle5a61431/mac
  - https://docs.syncthing.net/users/faq.html
  - https://nextcloud.com/install/
  - https://www.seafile.com/en/download/
verified: '2026-12-23'
---

iCloud Drive comes with an Apple Account and is switched on in System Settings. It can take over the Desktop and Documents folders, and the same files open on an iPhone, an iPad, a Windows PC or iCloud.com. Apple's guide lists no app for Linux or Android, and you cannot host the storage yourself.

Your phone decides which replacement fits. Nextcloud and Seafile both have iPhone and Android apps, so files on their servers stay within reach away from the Mac. Syncthing for macOS copies folders directly between computers with no account, but its team plans no iPhone app. Unison UI keeps two Macs, or a Mac and a server, in step over SSH.

Turn off Desktop & Documents Folders in iCloud settings before another app syncs them, since Apple warns that the two can interfere. These apps replace the file storage only. Photos, passwords and iPhone backups stay with iCloud, although Ente Photos, elsewhere in this catalog, backs up a photo library.
