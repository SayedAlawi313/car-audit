# WebView DOM Storage Disabled by Default
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView DOM Storage Disabled by Default]**: Modern Single Page Applications (SPAs) fail to load in `WebView` rendering a blank white screen because DOM Storage (localStorage) is disabled by default -> Explicitly call `WebSettings.setDomStorageEnabled(true)` for web apps requiring client-side storage.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** Console Error: Uncaught DOMException: Failed to read the 'localStorage' property from 'Window': Access is denied.
