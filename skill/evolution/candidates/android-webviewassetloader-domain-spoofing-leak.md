# WebViewAssetLoader Domain Spoofing Leak
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebViewAssetLoader Domain Spoofing Leak]**: Configuring `WebViewAssetLoader` with your live production domain merges local assets into the production origin, exposing `document.cookie` and `localStorage` to local scripts -> Use `appassets.androidplatform.net` or a dedicated non-resolvable subdomain.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
