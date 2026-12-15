# Candidate: PendingIntent Background Activity Start Mode on Android 14+
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Launching an `Activity` via `PendingIntent` from a background context on Android 14+ (API 34+) is silently blocked by default unless the creator or sender opts in via `ActivityOptions.setPendingIntentBackgroundActivityStartMode()`. Pass `ActivityOptions` with `MODE_BACKGROUND_ACTIVITY_START_ALLOWED` (or `MODE_BACKGROUND_ACTIVITY_START_ALLOW_IF_VISIBLE` on API 35+) when background-to-foreground handoff is intentionally required.
Source Context: Generic Android notification and background `PendingIntent` activity launch audit
Evidence: On `targetSdk >= 34`, `PendingIntent.send()` from a background service or broadcast receiver drops the activity start with a system log warning unless `setPendingIntentBackgroundActivityStartMode(...)` is explicitly set.
