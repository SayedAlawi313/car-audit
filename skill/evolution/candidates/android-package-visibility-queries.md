# PackageManager Queries Declaration API 30+
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[PackageManager Queries Declaration API 30+]**: Calling `PackageManager.resolveActivity()` or `queryIntentActivities()` on API 30+ without `<queries>` in `AndroidManifest.xml` returns `null`/empty even when installed; declare explicit `<queries>` entries for queried intents/packages.
- **Source Context:** Generic Android 11+ package visibility (PR #132)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
