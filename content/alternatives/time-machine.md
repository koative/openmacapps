---
name: Time Machine
vendor: Apple
website: https://support.apple.com/en-us/104984
category: Utilities
summary: The backup feature in macOS, which saves hourly, daily and weekly copies of a Mac to an external or network disk.
sources:
  - https://support.apple.com/en-us/104984
  - https://support.apple.com/en-us/102423
verified: '2026-12-23'
---

Connect a disk, and Time Machine keeps hourly backups for a day, daily ones for a month and weekly ones for as long as there is room. It can restore single files or a whole Mac. The backup has to go to an external disk, another Mac or a network drive that supports it. Apple lists no cloud storage or SSH server among the choices.

That is the gap Vorta, Arco, KopiaUI and Keelhaven fill. They save encrypted snapshots on a schedule to disks and remote servers, and KopiaUI and Keelhaven also write to S3-compatible cloud storage. mBACKUP and RsyncUI take a simpler route and copy folders with rsync, so the copy opens in Finder. mBACKUP catches up on runs missed while the Mac was off. RsyncUI runs its schedules only while it is open.

nodh copies a folder to a drive, checks every file against its checksum and lets you search the copy while the drive is unplugged, but it does not encrypt anything.

None of them rebuilds a complete Mac, because they cover only the folders you choose. Keep Time Machine for full restores and use one of these for a second copy elsewhere.
