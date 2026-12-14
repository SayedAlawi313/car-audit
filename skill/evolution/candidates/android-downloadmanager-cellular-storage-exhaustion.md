# DownloadManager Cellular & Storage Exhaustion
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[DownloadManager Cellular & Storage Exhaustion]**: Enqueueing large `DownloadManager.Request` payloads without `.setAllowedOverMetered(false)` or checking `StatFs` available space drains cellular data and fails late with `ERROR_INSUFFICIENT_SPACE` -> Gate large downloads on unmetered networks and verify `StatFs.availableBytes >= payloadSize * 1.5` before enqueueing.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
