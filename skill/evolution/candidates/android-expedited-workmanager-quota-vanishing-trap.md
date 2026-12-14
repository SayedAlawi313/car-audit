# Expedited `WorkManager` quota vanishing trap
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Expedited `WorkManager` quota vanishing trap]**: - **Expedited `WorkManager` quota vanishing trap**: Enqueueing `setExpedited(OutOfQuotaPolicy.DROP_WORK_REQUEST)` in restricted App Standby Buckets silently drops critical work when quota runs out; use `OutOfQuotaPolicy.RUN_AS_NON_EXPEDITED_WORK_REQUEST` so tasks fall back cleanly.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
