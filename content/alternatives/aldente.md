---
name: AlDente
vendor: AppHouseKitchen
website: https://apphousekitchen.com/aldente-overview/
category: Utilities
summary: Stops a MacBook's battery from charging past a percentage you set, and pauses charging when it gets hot.
sources:
  - https://apphousekitchen.com/aldente-overview/
  - https://apphousekitchen.com/aldente-overview/pricing/
  - https://github.com/AppHouseKitchen/AlDente-Battery_Care_and_Monitoring
  - https://support.apple.com/en-us/102338
verified: '2026-12-23'
---

AlDente was open source once, and its old code is still on GitHub. The developers now state there that the current app is proprietary and closed source. It limits how far a MacBook charges, can let the level drift within a range and pauses when the battery is hot.

First check whether you need an app at all. On Apple silicon, macOS 26.4 and later have a built-in charge limit between 80 and 100%. Healthy Battery works with that limit and adds history and scheduled actions.

To stay lower, Kombucha stops at an upper limit, resumes at a lower one and pauses at 40 °C. It does not support macOS 27 yet. ChargeWatch can hold a level below 80% and shows where the power goes. Battery simply holds 80%, and other levels need its command-line tool. Ampere fixes its range at 40 to 60% unless you buy a license.

All five need Apple silicon. AlDente also supports most Intel MacBooks, and no app here replaces it on those.
