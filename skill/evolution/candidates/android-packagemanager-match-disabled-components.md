# PackageManager.getPackageInfo() Omitting MATCH_DISABLED_COMPONENTS

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Include `PackageManager.MATCH_DISABLED_COMPONENTS` when querying `PackageManager` for activities, services, or receivers that may have been disabled at runtime via `setComponentEnabledSetting()`.
- **Source Context:** Android `PackageManager.MATCH_DISABLED_COMPONENTS` (API 24+).
- **Evidence:** Querying `PackageManager` without `MATCH_DISABLED_COMPONENTS` omits components disabled at runtime, causing component-state checks to miss disabled receivers or activities.
