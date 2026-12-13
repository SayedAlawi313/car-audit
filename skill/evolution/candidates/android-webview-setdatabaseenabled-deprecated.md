# WebSettings.setDatabaseEnabled(true) Deprecated in Favor of domStorageEnabled

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `webSettings.domStorageEnabled = true` (`localStorage` or IndexedDB) instead of the deprecated `setDatabaseEnabled(true)` (WebSQL) on `WebView`.
- **Source Context:** Android `WebSettings.setDatabaseEnabled()` (deprecated in API 24+).
- **Evidence:** `WebSettings.databaseEnabled` (WebSQL) is deprecated and ignored on modern Android.
