# Foreground service `stopForeground` boolean flag deprecation
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[Foreground service `stopForeground` boolean flag deprecation]**: - **Foreground service `stopForeground` boolean flag deprecation**: Calling deprecated `stopForeground(true/false)` on API 33+ causes inconsistent notification detachment/removal; migrate to `ServiceCompat.stopForeground(service, STOP_FOREGROUND_REMOVE)` or `STOP_FOREGROUND_DETACH`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
