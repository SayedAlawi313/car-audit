# API 34+ FGS type omission crash
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[API 34+ FGS type omission crash]**: - **API 34+ FGS type omission crash**: Calling `ServiceCompat.startForeground(id, notification, 0)` without passing the exact `ServiceInfo.FOREGROUND_SERVICE_TYPE_*` on `targetSdk >= 34` throws `InvalidForegroundServiceTypeException`; pass the matching type flag explicitly.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
