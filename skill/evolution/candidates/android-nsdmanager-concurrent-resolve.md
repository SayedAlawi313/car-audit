# NsdManager Concurrent resolveService Serialization
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[NsdManager Concurrent resolveService Serialization]**: Calling `NsdManager.resolveService()` concurrently for multiple discovered mDNS services on Android < 13 throws `FAILURE_ALREADY_ACTIVE`; serialize `resolveService()` calls through a single-item queue or mutex.
- **Source Context:** Generic Android NsdManager mDNS discovery (PR #135)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
