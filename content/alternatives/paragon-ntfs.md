---
name: Paragon NTFS for Mac
vendor: Paragon Software
website: https://www.paragon-software.com/home/ntfs-mac/
category: Utilities
summary: A driver that lets a Mac write to disks formatted with NTFS, the Windows file system, and format or check them.
sources:
  - https://www.paragon-software.com/home/ntfs-mac/
  - https://support.apple.com/guide/disk-utility/file-system-formats-dsku19ed921c/mac
  - https://github.com/ixiehao/ezNTFS
  - https://github.com/khr898/ntfsmac
verified: '2026-12-23'
---

A Mac can open files on an NTFS disk from a Windows PC but cannot change them. Paragon's driver, sold as Microsoft NTFS for Mac, adds writing, along with tools to format and verify NTFS volumes.

Two open-source apps also give a Mac write access. ezNTFS works on Apple silicon and Intel, using macFUSE and the NTFS-3G driver. It can mount a chosen disk each time you connect it, and its Copy & Verify command compares every copied file with the original. ntfsmac is for Apple silicon only and needs no kernel extension, because a small Linux virtual machine opens the disk. The same route covers ext4 disks and BitLocker volumes.

Expect more setup than with Paragon: neither app is notarized, and both install a helper with administrator rights. Neither offers to format a disk as NTFS. If a drive only carries files between a Mac and a PC, formatting it as ExFAT in Disk Utility avoids the problem, since both systems can write to it.
