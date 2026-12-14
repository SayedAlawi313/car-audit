# WebView Asset Access
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView Security]**: Enabling `setAllowAssetAccess(true)` on WebViews loading remote web content -> Opens local app assets to cross-origin extraction exploits; disable asset access for external URLs.
- **Source Context:** Generic Android WebSettings security audit
- **Evidence:** Restricting `setAllowAssetAccess` prevents untrusted scripts from reading sensitive local application resources.
