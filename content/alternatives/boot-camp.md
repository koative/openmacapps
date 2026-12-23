---
name: Boot Camp
vendor: Apple
website: https://support.apple.com/guide/bootcamp-assistant/welcome/mac
category: Utilities
summary: Apple's way to install Windows 10 on an Intel Mac and choose between Windows and macOS when it starts up.
sources:
  - https://support.apple.com/guide/bootcamp-assistant/welcome/mac
  - https://support.apple.com/en-us/102622
  - https://support.microsoft.com/en-us/windows/experience/platform-variants/options-for-using-windows-11-with-mac-computers-with-apple-m1-m2-and-m3-chips
verified: '2026-12-23'
---

Boot Camp Assistant puts Windows 10 on an Intel Mac next to macOS, and you switch by restarting. It requires an Intel processor, so it is not an option on any Mac with Apple silicon.

Two other routes lead to Windows programs on those Macs. The first is a virtual machine, which runs Windows 11 for Arm in a window while macOS stays open. UTM does this on macOS 12 or later, and Hypervisaur can install Windows unattended. SwiftVM and TESSERaCT need macOS 27. You supply the Windows license, and Microsoft warns that some games and DirectX 12 apps may not work there. On an Intel Mac, VirtualBox runs ordinary Windows the same way.

The second route skips Windows. Whisky, Highball and DropExe translate Windows programs through Wine, with games as the main use. Games with kernel anti-cheat do not run.

No app here starts the Mac in Windows itself, so none gives a game the whole machine as Boot Camp does.
