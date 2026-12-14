# WorkManager `UNMETERED` cellular starvation
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[WorkManager `UNMETERED` cellular starvation]**: - **WorkManager `UNMETERED` cellular starvation**: Requiring `NetworkType.UNMETERED` for critical syncs starves cellular-only users for days/weeks; default to `NetworkType.CONNECTED` for text/JSON syncs and reserve `UNMETERED` for large media with a user override.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
