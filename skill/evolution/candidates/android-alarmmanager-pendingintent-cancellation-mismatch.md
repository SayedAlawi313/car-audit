# `AlarmManager` `PendingIntent` cancellation mismatch
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[`AlarmManager` `PendingIntent` cancellation mismatch]**: - **`AlarmManager` `PendingIntent` cancellation mismatch**: Recreating a `PendingIntent` with a slightly different `Intent` action, class, or data URI fails `Intent.filterEquals()` and leaves the alarm active; centralize `PendingIntent` creation in one factory and verify with `FLAG_NO_CREATE`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
