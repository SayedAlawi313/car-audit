# WebView `setSavePassword` Plaintext Leak
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `setSavePassword` Plaintext Leak]**: Calling deprecated `webSettings.setSavePassword(true)` stores credentials in an unencrypted SQLite DB on older APIs -> Never enable `setSavePassword(true)`; rely on Android Autofill instead.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
