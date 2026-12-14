# Custom Tabs `ActivityNotFoundException` crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Custom Tabs `ActivityNotFoundException` crash]**: - **Custom Tabs `ActivityNotFoundException` crash**: Calling `CustomTabsIntent.launchUrl()` or `ACTION_VIEW` for `http/https` without catching `ActivityNotFoundException` crashes on Android TV/Wear/Automotive/minimal AOSP builds without a browser; wrap in `try-catch` with a graceful fallback.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
