# `START_STICKY` null `Intent` loop crash
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[`START_STICKY` null `Intent` loop crash]**: - **`START_STICKY` null `Intent` loop crash**: Returning `Service.START_STICKY` restarts the service with a `null` `Intent` after OS memory kill, throwing `NullPointerException` if `intent.action` is read unchecked; use null-safe `intent?.action` or `START_REDELIVER_INTENT`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
