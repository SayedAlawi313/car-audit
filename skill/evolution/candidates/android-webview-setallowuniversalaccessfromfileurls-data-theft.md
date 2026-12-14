# WebView `setAllowUniversalAccessFromFileURLs` Data Theft
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `setAllowUniversalAccessFromFileURLs` Data Theft]**: Enabling `setAllowUniversalAccessFromFileURLs(true)` lets `file://` JavaScript bypass Same-Origin Policy on older Android versions and exfiltrate private sandbox files -> Keep universal file access disabled and serve local assets via `WebViewAssetLoader`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
