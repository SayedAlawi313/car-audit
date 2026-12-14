# OverrideActivityTransition Replaces OverridePendingTransition
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[OverrideActivityTransition Replaces OverridePendingTransition]**: Calling deprecated `Activity.overridePendingTransition()` on Android 14+ (API 34) interferes with predictive back animations and is ignored for certain transition types -> Use `overrideActivityTransition(OVERRIDE_TRANSITION_OPEN / OVERRIDE_TRANSITION_CLOSE, enterAnim, exitAnim)` on API 34+ and fall back to `overridePendingTransition()` only on API 33 and below.
- **Source Context:** Generic Android Activity transition animation audit
- **Evidence:** `overridePendingTransition()` is deprecated in API 34 and does not support predictive back gesture previews.
