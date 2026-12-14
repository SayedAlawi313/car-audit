# WebView `setDatabaseEnabled` / `setPluginState` deprecation void
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `setDatabaseEnabled` / `setPluginState` deprecation void]**: - **WebView `setDatabaseEnabled` / `setPluginState` deprecation void**: Relying on `setDatabaseEnabled(true)` (WebSQL) or `setPluginState(ON)` silently fails in modern Chromium WebViews; use `setDomStorageEnabled(true)` (LocalStorage/IndexedDB) and HTML5 `<video>`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
