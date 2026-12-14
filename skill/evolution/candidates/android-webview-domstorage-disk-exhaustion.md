# WebView DOM Storage Disk Exhaustion
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView DOM Storage Disk Exhaustion]**: Enabling `domStorageEnabled = true` for arbitrary browsing accumulates per-origin SQLite/LocalStorage files up to gigabytes; enforce quota limits or periodically prune with `WebStorage.getInstance().deleteAllData()`.
- **Source Context:** Generic Android WebView storage management (PR #100)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
