# WebView `setAllowContentAccess` Internal Provider Hijack
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `setAllowContentAccess` Internal Provider Hijack]**: Leaving `setAllowContentAccess(true)` (default) on untrusted `WebView`s lets web scripts probe `content://` providers -> Explicitly set `webSettings.setAllowContentAccess(false)` unless `content://` rendering is strictly required.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
